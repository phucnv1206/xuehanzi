import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Headphones,
  HelpCircle,
  Layers,
  Mic,
  PenTool,
  RotateCcw,
  Send,
  SkipForward,
  Sparkles,
  Square,
  Trophy,
  Turtle,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useAnimatedVisibility } from '../../hooks/useAnimatedVisibility';
import { useProgressStore } from '../../store/useProgressStore';
import type { AppPage, HskLevel, ListeningDialogueLine } from '../../types';
import { loadHanziCharData } from '../../utils/hanziLoader';
import { matchPinyin } from '../../utils/pinyin';
import { speakChinese, speakChineseTracked, stopSpeaking } from '../../utils/tts';
import AssessmentSpeakingCard, {
  type AssessmentSpeakingResult,
} from './AssessmentSpeakingCard';
import {
  buildPromotionExam,
  computeExamSkillBreakdown,
  type ExamSkillSection,
  type ExamStrokeWriteQuestion,
  type PromotionExamBundle,
} from './examGenerator';

export interface HskPromotionExamModalProps {
  isOpen: boolean;
  level: HskLevel;
  onClose: () => void;
  onNavigate?: (page: AppPage) => void;
}

type ExamPhase = 'intro' | 'active' | 'result';

const OPTION_LABELS = ['A', 'B', 'C', 'D'];
const STROKE_BOARD_SIZE = 236;

interface SectionMeta {
  id: ExamSkillSection;
  stepNum: number;
  labelVi: string;
  shortLabelVi: string;
  descVi: string;
  targetPage: AppPage;
  ctaLabelVi: string;
  icon: typeof Headphones;
}

const SECTIONS_META: SectionMeta[] = [
  {
    id: 'listening',
    stepNum: 1,
    labelVi: 'Nghe hiểu',
    shortLabelVi: 'Nghe',
    descVi: '4 câu hỏi hội thoại chuẩn HSK 3.0',
    targetPage: 'listening',
    ctaLabelVi: 'Luyện nghe',
    icon: Headphones,
  },
  {
    id: 'vocab',
    stepNum: 2,
    labelVi: 'Từ vựng',
    shortLabelVi: 'Từ vựng',
    descVi: '4 câu nghĩa từ & điền từ ngữ cảnh',
    targetPage: 'vocab',
    ctaLabelVi: 'Từ vựng',
    icon: BookOpen,
  },
  {
    id: 'grammar',
    stepNum: 3,
    labelVi: 'Ngữ pháp & Câu',
    shortLabelVi: 'Ngữ pháp',
    descVi: '4 câu cấu trúc & trật tự câu',
    targetPage: 'grammar',
    ctaLabelVi: 'Ngữ pháp',
    icon: Layers,
  },
  {
    id: 'writing',
    stepNum: 4,
    labelVi: 'Viết & Hán tự',
    shortLabelVi: 'Viết',
    descVi: '2 câu viết nét Khải thư + 2 câu gõ Pinyin',
    targetPage: 'writing',
    ctaLabelVi: 'Luyện viết',
    icon: PenTool,
  },
  {
    id: 'speaking',
    stepNum: 5,
    labelVi: 'Kỹ năng Nói',
    shortLabelVi: 'Nói',
    descVi: '2 câu đọc phát âm (từ/câu HSK 1–2; câu & đoạn văn HSK 3–9)',
    targetPage: 'speaking',
    ctaLabelVi: 'Luyện nói',
    icon: Mic,
  },
];

function formatDuration(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// ---------------------------------------------------------------------------
// Offline HanziWriter Stroke Canvas (StrictMode-Safe)
// ---------------------------------------------------------------------------

interface ExamStrokeCanvasProps {
  question: ExamStrokeWriteQuestion;
  answered: boolean;
  onComplete: (passed: boolean, noteVi: string) => void;
}

function ExamStrokeCanvas({ question, answered, onComplete }: ExamStrokeCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const mistakesRef = useRef(0);
  const doneCallbackRef = useRef(onComplete);
  doneCallbackRef.current = onComplete;

  const [mistakes, setMistakes] = useState(0);
  const [strokeProgress, setStrokeProgress] = useState<{ done: number; total: number } | null>(
    null,
  );
  const [showOutline, setShowOutline] = useState(false);
  const showOutlineRef = useRef(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [resetNonce, setResetNonce] = useState(0);

  useEffect(() => {
    mistakesRef.current = 0;
    setMistakes(0);
    setStrokeProgress(null);
    showOutlineRef.current = false;
    setShowOutline(false);
    setLoadError(false);
    setIsLoading(true);
    setResetNonce(0);
  }, [question.id]);

  // StrictMode-safe HanziWriter lifecycle: always clear container + guard with `cancelled`
  useEffect(() => {
    if (answered) return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    container.innerHTML = '';
    writerRef.current = null;
    setIsLoading(true);
    setLoadError(false);
    setStrokeProgress(null);

    try {
      const writer = HanziWriter.create(container, question.char, {
        width: STROKE_BOARD_SIZE,
        height: STROKE_BOARD_SIZE,
        padding: 14,
        charDataLoader: (ch, onDataComplete, onDataError) =>
          loadHanziCharData(ch, onDataComplete as never, onDataError),
        showOutline: showOutlineRef.current,
        showCharacter: false,
        strokeColor: '#1C1917',
        outlineColor: '#D6D3D1',
        drawingColor: '#C83E37',
        highlightColor: '#D97706',
        drawingWidth: 18,
        showHintAfterMisses: 3,
        highlightOnComplete: true,
        onLoadCharDataSuccess: (data) => {
          if (cancelled) return;
          setIsLoading(false);
          const payload = data as { strokes?: unknown[] } | null;
          if (payload && Array.isArray(payload.strokes)) {
            setStrokeProgress({ done: 0, total: payload.strokes.length });
          }
        },
        onLoadCharDataError: () => {
          if (cancelled) return;
          setIsLoading(false);
          setLoadError(true);
        },
      });

      writerRef.current = writer;

      writer.quiz({
        onMistake: () => {
          if (cancelled) return;
          mistakesRef.current += 1;
          setMistakes(mistakesRef.current);
        },
        onCorrectStroke: (strokeData) => {
          if (cancelled) return;
          const done = strokeData.strokeNum + 1;
          setStrokeProgress((prev) => ({
            done,
            total: prev?.total ?? done + strokeData.strokesRemaining,
          }));
        },
        onComplete: () => {
          if (cancelled) return;
          const finalMistakes = mistakesRef.current;
          const passed = finalMistakes <= question.maxAllowedMistakes;
          const note = passed
            ? finalMistakes === 0
              ? `Xuất sắc! Viết chuẩn chữ「${question.char}」không sai nét nào.`
              : `Đạt yêu cầu! Hoàn thành chữ「${question.char}」với ${finalMistakes} lần lệch nét.`
            : `Hoàn thành chữ「${question.char}」nhưng lệch ${finalMistakes} nét (giới hạn ${question.maxAllowedMistakes} lỗi).`;
          doneCallbackRef.current(passed, note);
        },
      });
    } catch {
      if (!cancelled) {
        setIsLoading(false);
        setLoadError(true);
      }
    }

    return () => {
      cancelled = true;
      writerRef.current = null;
      container.innerHTML = '';
    };
  }, [question.char, question.id, question.maxAllowedMistakes, answered, resetNonce]);

  const handleToggleOutline = () => {
    const next = !showOutline;
    showOutlineRef.current = next;
    setShowOutline(next);
    if (writerRef.current) {
      if (next) {
        writerRef.current.showOutline();
      } else {
        writerRef.current.hideOutline();
      }
    }
  };

  const handleReset = () => {
    mistakesRef.current = 0;
    setMistakes(0);
    setResetNonce((n) => n + 1);
  };

  const handleSkip = () => {
    if (answered) return;
    doneCallbackRef.current(
      false,
      `Đã bỏ qua câu viết nét — Chữ đúng là「${question.char}」(Hán-Việt: ${question.hanViet}, Bộ thủ: ${question.radical}).`,
    );
  };

  return (
    <div className="space-y-4">
      {/* Metadata Hint Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA]">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E2DA] font-semibold text-stone-700">
            Hán-Việt: <strong className="text-[#C83E37]">{question.hanViet}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E2DA] font-semibold text-stone-700">
            Bộ thủ: <strong>{question.radical}</strong>
          </span>
          {strokeProgress && (
            <span className="px-2.5 py-1 rounded-lg bg-white border border-[#E7E2DA] font-semibold text-stone-700">
              Tiến độ: {strokeProgress.done}/{strokeProgress.total} nét
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
              mistakes > question.maxAllowedMistakes
                ? 'bg-[#C83E37]/12 text-[#C83E37]'
                : 'bg-stone-200/70 text-stone-700'
            }`}
          >
            Lệch nét: {mistakes}/{question.maxAllowedMistakes}
          </span>
          <button
            type="button"
            onClick={() => speakChinese(question.sourceWord.hanzi)}
            className="p-2 rounded-lg bg-white border border-[#E7E2DA] text-stone-600 hover:text-[#C83E37] cursor-pointer"
            aria-label="Phát âm từ"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Canvas or Post-Answer Reference Card */}
      {!answered ? (
        <div className="flex flex-col items-center gap-3.5">
          <div
            className="relative rounded-2xl border-2 border-[#E7E2DA] bg-[#FAF8F5] overflow-hidden shadow-inner select-none"
            style={{ width: STROKE_BOARD_SIZE, height: STROKE_BOARD_SIZE }}
          >
            {/* Tianzige Grid SVG */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <line x1="50" y1="0" x2="50" y2="100" stroke="#E7E2DA" strokeDasharray="3 3" strokeWidth="0.8" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="#E7E2DA" strokeDasharray="3 3" strokeWidth="0.8" />
              <line x1="0" y1="0" x2="100" y2="100" stroke="#E7E2DA" strokeDasharray="2 4" strokeWidth="0.6" />
              <line x1="100" y1="0" x2="0" y2="100" stroke="#E7E2DA" strokeDasharray="2 4" strokeWidth="0.6" />
            </svg>

            <div ref={containerRef} className="relative z-10 w-full h-full" />

            {isLoading && !loadError && (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#FAF8F5]/80 text-xs font-semibold text-stone-500">
                Đang tải dữ liệu nét chữ...
              </div>
            )}

            {loadError && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4 text-center bg-[#FAF8F5]/95 gap-2">
                <AlertTriangle className="w-6 h-6 text-[#D97706]" />
                <p className="text-xs text-stone-600">
                  Không tải được khung nét chữ này. Bạn có thể bỏ qua hoặc thử lại.
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleToggleOutline}
              className="px-3 py-2 rounded-xl bg-white border border-[#E7E2DA] hover:border-stone-400 text-xs font-semibold text-stone-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              {showOutline ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {showOutline ? 'Ẩn bóng mờ' : 'Gợi ý bóng mờ'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-2 rounded-xl bg-white border border-[#E7E2DA] hover:border-stone-400 text-xs font-semibold text-stone-700 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Viết lại
            </button>
            <button
              type="button"
              onClick={handleSkip}
              className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-semibold text-stone-600 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              Bỏ qua / Xem đáp án
            </button>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-white border border-[#E7E2DA] flex items-center justify-center font-kai text-4xl font-bold text-stone-900 shrink-0">
            {question.char}
          </div>
          <div className="text-xs sm:text-sm space-y-1">
            <div className="font-bold text-stone-900">
              {question.sourceWord.hanzi} ({question.sourceWord.pinyin}) —{' '}
              {question.sourceWord.meaningVi}
            </div>
            <div className="text-stone-600">
              Hán-Việt: <strong>{question.hanViet}</strong> · Bộ thủ:{' '}
              <strong>{question.radical}</strong> · Cấu tạo: {question.components}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main HSK Promotion Exam Modal
// ---------------------------------------------------------------------------

export default function HskPromotionExamModal({
  isOpen,
  level,
  onClose,
  onNavigate,
}: HskPromotionExamModalProps) {
  const { recordHskExamAttempt, setTargetHskLevel, isHskLevelPassed } = useProgressStore();
  const { shouldRender, isClosing } = useAnimatedVisibility(isOpen, 200);

  const [phase, setPhase] = useState<ExamPhase>('intro');
  const [exam, setExam] = useState<PromotionExamBundle | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [skippedIds, setSkippedIds] = useState<Record<string, boolean>>({});
  const [speakingAccuracies, setSpeakingAccuracies] = useState<Record<string, number>>({});
  const [selectedMcqOption, setSelectedMcqOption] = useState<number | null>(null);
  const [typingInput, setTypingInput] = useState('');
  const [currentFeedback, setCurrentFeedback] = useState<{
    isCorrect: boolean;
    isSkipped?: boolean;
    messageVi: string;
  } | null>(null);

  const [elapsedSec, setElapsedSec] = useState(0);
  const [playCount, setPlayCount] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);
  const [showTranscript, setShowTranscript] = useState(false);

  const cancelPlaybackRef = useRef<(() => void) | null>(null);
  const pauseTimerRef = useRef<number | null>(null);
  const recordedAttemptRef = useRef(false);
  const typingInputRef = useRef<HTMLInputElement | null>(null);

  const stopAllAudio = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
    if (cancelPlaybackRef.current) {
      cancelPlaybackRef.current();
      cancelPlaybackRef.current = null;
    }
    stopSpeaking();
    setIsPlayingAudio(false);
    setActiveLineIdx(null);
  }, []);

  // Reset modal to Intro whenever opened or target level changes
  useEffect(() => {
    if (isOpen) {
      stopAllAudio();
      setPhase('intro');
      setExam(null);
      setCurrentIndex(0);
      setResults({});
      setSkippedIds({});
      setSpeakingAccuracies({});
      setSelectedMcqOption(null);
      setTypingInput('');
      setCurrentFeedback(null);
      setElapsedSec(0);
      setPlayCount(0);
      setShowTranscript(false);
      recordedAttemptRef.current = false;
    } else {
      stopAllAudio();
      window.xuehanziSpeech?.cancel().catch(() => {});
    }
    return () => {
      stopAllAudio();
      window.xuehanziSpeech?.cancel().catch(() => {});
    };
  }, [isOpen, level, stopAllAudio]);

  // Stop audio on phase or question change
  useEffect(() => {
    stopAllAudio();
    setPlayCount(0);
    setShowTranscript(false);
  }, [phase, currentIndex, stopAllAudio]);

  // Live exam timer during active phase
  useEffect(() => {
    if (!isOpen || phase !== 'active') return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isOpen, phase]);

  // Auto-focus typing input when reaching a pinyin-typing question
  const currentQuestion = exam?.questions[currentIndex] ?? null;
  useEffect(() => {
    if (
      phase === 'active' &&
      currentQuestion?.section === 'writing' &&
      currentQuestion.subKind === 'pinyin-typing' &&
      !currentFeedback
    ) {
      window.setTimeout(() => typingInputRef.current?.focus(), 60);
    }
  }, [phase, currentQuestion, currentFeedback]);

  const startNewExam = useCallback(() => {
    stopAllAudio();
    window.xuehanziSpeech?.cancel().catch(() => {});
    const fresh = buildPromotionExam(level);
    setExam(fresh);
    setCurrentIndex(0);
    setResults({});
    setSkippedIds({});
    setSpeakingAccuracies({});
    setSelectedMcqOption(null);
    setTypingInput('');
    setCurrentFeedback(null);
    setElapsedSec(0);
    setPlayCount(0);
    setShowTranscript(false);
    recordedAttemptRef.current = false;
    setPhase('active');
  }, [level, stopAllAudio]);

  const isCurrentAnswered = currentQuestion ? currentQuestion.id in results : false;

  const summary = useMemo(() => {
    if (!exam || phase !== 'result') return null;
    return computeExamSkillBreakdown(
      exam.questions,
      results,
      skippedIds,
      speakingAccuracies,
    );
  }, [exam, phase, results, skippedIds, speakingAccuracies]);

  // Persist exam attempt EXACTLY ONCE when entering result phase
  useEffect(() => {
    if (phase !== 'result' || !summary || recordedAttemptRef.current) return;
    recordedAttemptRef.current = true;
    recordHskExamAttempt({
      level,
      score: summary.score,
      total: summary.total,
      accuracy: summary.accuracy,
      passed: summary.passed,
      skills: summary.skills,
      durationSec: elapsedSec,
    });
  }, [phase, summary, level, elapsedSec, recordHskExamAttempt]);

  const playListeningAudio = useCallback(
    (slow = false) => {
      if (!currentQuestion || currentQuestion.section !== 'listening') return;
      stopAllAudio();
      setPlayCount((c) => c + 1);

      const baseRate = currentQuestion.audioSpeed || 0.9;
      const rate = slow ? Math.max(0.65, Number((baseRate * 0.78).toFixed(2))) : baseRate;

      if (currentQuestion.audioLines && currentQuestion.audioLines.length > 0) {
        const lines: ListeningDialogueLine[] = currentQuestion.audioLines;
        let cancelled = false;
        setIsPlayingAudio(true);

        const playLine = (idx: number) => {
          if (cancelled || idx >= lines.length) {
            setIsPlayingAudio(false);
            setActiveLineIdx(null);
            cancelPlaybackRef.current = null;
            return;
          }
          setActiveLineIdx(idx);
          const cancelCurr = speakChineseTracked(
            lines[idx].zh,
            rate,
            () => {
              if (cancelled) return;
              pauseTimerRef.current = window.setTimeout(() => playLine(idx + 1), 360);
            },
            () => {
              if (cancelled) return;
              pauseTimerRef.current = window.setTimeout(() => playLine(idx + 1), 300);
            },
          );
          cancelPlaybackRef.current = () => {
            cancelled = true;
            cancelCurr();
          };
        };

        playLine(0);
      } else if (currentQuestion.audioText) {
        setIsPlayingAudio(true);
        const cancelCurr = speakChineseTracked(
          currentQuestion.audioText,
          rate,
          () => {
            setIsPlayingAudio(false);
            cancelPlaybackRef.current = null;
          },
          () => {
            setIsPlayingAudio(false);
            cancelPlaybackRef.current = null;
          },
        );
        cancelPlaybackRef.current = cancelCurr;
      }
    },
    [currentQuestion, stopAllAudio],
  );

  const handleSelectMcq = useCallback(
    (optIdx: number) => {
      if (!currentQuestion || isCurrentAnswered) return;
      if (
        currentQuestion.section !== 'listening' &&
        currentQuestion.section !== 'vocab' &&
        currentQuestion.section !== 'grammar'
      ) {
        return;
      }
      const isCorrect = optIdx === currentQuestion.correctIndex;
      setSelectedMcqOption(optIdx);
      setResults((prev) => ({ ...prev, [currentQuestion.id]: isCorrect }));
      setCurrentFeedback({
        isCorrect,
        messageVi: currentQuestion.explanationVi,
      });
    },
    [currentQuestion, isCurrentAnswered],
  );

  const handleStrokeComplete = useCallback(
    (passed: boolean, noteVi: string) => {
      if (!currentQuestion || currentQuestion.section !== 'writing') return;
      setResults((prev) => ({ ...prev, [currentQuestion.id]: passed }));
      setCurrentFeedback({ isCorrect: passed, messageVi: noteVi });
    },
    [currentQuestion],
  );

  const handleSpeakingComplete = useCallback(
    (res: AssessmentSpeakingResult) => {
      if (!currentQuestion || currentQuestion.section !== 'speaking') return;
      setResults((prev) => ({ ...prev, [currentQuestion.id]: res.passed }));
      if (res.skipped) {
        setSkippedIds((prev) => ({ ...prev, [currentQuestion.id]: true }));
      } else {
        setSpeakingAccuracies((prev) => ({ ...prev, [currentQuestion.id]: res.accuracy }));
      }
      setCurrentFeedback({
        isCorrect: res.passed,
        isSkipped: res.skipped,
        messageVi: res.noteVi,
      });
    },
    [currentQuestion],
  );

  const handleTypingSubmit = useCallback(
    (skip = false) => {
      if (
        !currentQuestion ||
        currentQuestion.section !== 'writing' ||
        currentQuestion.subKind !== 'pinyin-typing' ||
        isCurrentAnswered
      ) {
        return;
      }

      const trimmed = typingInput.trim();
      if (!skip && !trimmed) return;

      const normalizedHanziInput = trimmed.replace(/\s+/g, '');
      const isHanziMatch = normalizedHanziInput === currentQuestion.word.hanzi.trim();
      const isPinyinMatch = matchPinyin(trimmed, currentQuestion.word.pinyin, false);
      const isCorrect = !skip && (isPinyinMatch || isHanziMatch);

      setResults((prev) => ({ ...prev, [currentQuestion.id]: isCorrect }));
      setCurrentFeedback({
        isCorrect,
        messageVi: skip
          ? `Đã bỏ qua — ${currentQuestion.explanationVi}`
          : currentQuestion.explanationVi,
      });
    },
    [currentQuestion, isCurrentAnswered, typingInput],
  );

  const handleNextQuestion = useCallback(() => {
    if (!exam) return;
    stopAllAudio();
    if (currentIndex + 1 < exam.questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelectedMcqOption(null);
      setTypingInput('');
      setCurrentFeedback(null);
    } else {
      setPhase('result');
    }
  }, [exam, currentIndex, stopAllAudio]);

  // Escape key closes modal cleanly
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        stopAllAudio();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, stopAllAudio]);

  if (!shouldRender) return null;

  const alreadyPassed = isHskLevelPassed(level);
  const nextLevel = level < 9 ? ((level + 1) as HskLevel) : null;

  const handleCloseClean = () => {
    stopAllAudio();
    onClose();
  };

  const handlePromoteNextLevel = () => {
    stopAllAudio();
    if (nextLevel) {
      setTargetHskLevel(nextLevel);
    }
    onClose();
  };

  const handleJumpToSkill = (page: AppPage) => {
    stopAllAudio();
    onClose();
    onNavigate?.(page);
  };

  const currentSectionOrder = currentQuestion
    ? SECTIONS_META.findIndex((s) => s.id === currentQuestion.section)
    : 0;

  const currentSectionTotal =
    exam && currentQuestion
      ? exam.questions.filter((q) => q.section === currentQuestion.section).length
      : 4;

  const progressPct =
    exam && exam.questions.length > 0
      ? Math.round(((currentIndex + (isCurrentAnswered ? 1 : 0)) / exam.questions.length) * 100)
      : 0;

  const weakestSkills = summary
    ? SECTIONS_META.map((sec) => {
        const stat = summary.skills[sec.id];
        const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : null;
        return { ...sec, stat, pct };
      })
        .filter((item): item is typeof item & { pct: number } => item.pct !== null && item.pct < 75)
        .sort((a, b) => a.pct - b.pct)
    : [];

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 backdrop-blur-xs p-3 sm:p-4 ${
        isClosing ? 'xhz-backdrop-out pointer-events-none' : 'xhz-backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="hsk-promotion-exam-title"
    >
      <div
        className={`w-full max-w-3xl max-h-[92vh] bg-white rounded-3xl border border-[#E7E2DA] shadow-2xl flex flex-col overflow-hidden ${
          isClosing ? 'xhz-modal-pop-out' : 'xhz-modal-pop-in'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#FAF8F5] border-b border-[#E7E2DA] space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-2xl bg-[#C83E37]/10 border border-[#C83E37]/20 flex items-center justify-center text-[#C83E37] shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2
                    id="hsk-promotion-exam-title"
                    className="text-base sm:text-lg font-bold text-stone-900 truncate"
                  >
                    Bài thi đánh giá &amp; Lên cấp HSK {level}
                  </h2>
                  {alreadyPassed && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#15803D]/12 text-[#15803D]">
                      <CheckCircle2 className="w-3 h-3" />
                      Đã vượt qua
                    </span>
                  )}
                </div>
                <p className="text-xs text-stone-500">
                  {phase === 'intro' && '5 kỹ năng toàn diện · 18 câu hỏi · Ngưỡng đạt ≥ 75%'}
                  {phase === 'active' &&
                    exam &&
                    `Câu ${currentIndex + 1}/${exam.questions.length} · Phần ${currentSectionOrder + 1}: ${SECTIONS_META[currentSectionOrder]?.labelVi}`}
                  {phase === 'result' && `Tổng kết bài thi HSK ${level} · Thời gian ${formatDuration(elapsedSec)}`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {phase === 'active' && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E7E2DA] text-xs font-bold text-stone-700 tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#D97706]" />
                  {formatDuration(elapsedSec)}
                </div>
              )}
              <button
                type="button"
                onClick={handleCloseClean}
                className="p-2 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-stone-200/60 transition-colors cursor-pointer"
                aria-label="Đóng bài thi"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Active Exam Stepper + Overall Progress Bar */}
          {phase === 'active' && (
            <div className="space-y-2.5">
              <div className="grid grid-cols-5 gap-1.5">
                {SECTIONS_META.map((sec, idx) => {
                  const Icon = sec.icon;
                  const isDone = idx < currentSectionOrder;
                  const isCurrent = idx === currentSectionOrder;
                  return (
                    <div
                      key={sec.id}
                      className={`px-2 py-1.5 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1 transition-colors ${
                        isCurrent
                          ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                          : isDone
                            ? 'bg-[#15803D]/10 text-[#15803D] border-[#15803D]/25'
                            : 'bg-white text-stone-500 border-[#E7E2DA]'
                      }`}
                    >
                      {isDone ? (
                        <Check className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span className="truncate">
                        {sec.stepNum}. {sec.shortLabelVi}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="h-1.5 rounded-full bg-stone-200/80 overflow-hidden">
                <div
                  className="h-full rounded-full bg-[#C83E37] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {/* ==================== PHASE 1: INTRO ==================== */}
          {phase === 'intro' && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#C83E37]/8 via-[#FAF8F5] to-[#D97706]/10 border border-[#E7E2DA] space-y-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#E7E2DA] text-xs font-bold text-[#C83E37]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Đánh giá năng lực 5 kỹ năng HSK {level}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-stone-900">
                  {nextLevel
                    ? `Vượt qua ≥ 75% để thăng cấp lên HSK ${nextLevel}!`
                    : 'Chinh phục bài thi tổng hợp đỉnh cao HSK 9!'}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Đề thi được tổng hợp ngẫu nhiên từ kho Hội thoại, Từ vựng, Ngữ pháp, Viết chữ
                  Khải thư và Kỹ năng Nói chuẩn HSK 3.0 cấp {level}. Đạt từ{' '}
                  <strong>≥ 75% số câu tính điểm</strong> sẽ mở khóa huy hiệu{' '}
                  <strong>&ldquo;Đã vượt qua HSK {level}&rdquo;</strong>.
                </p>
              </div>

              {/* 5 Sections Overview Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SECTIONS_META.map((sec) => {
                  const Icon = sec.icon;
                  return (
                    <div
                      key={sec.id}
                      className={`p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] flex items-start gap-3 ${
                        sec.id === 'speaking' ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#E7E2DA] flex items-center justify-center text-[#C83E37] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-stone-900">
                          Phần {sec.stepNum} · {sec.labelVi}
                        </div>
                        <p className="text-xs text-stone-600 mt-0.5">{sec.descVi}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Exam Notes */}
              <div className="p-4 rounded-2xl bg-white border border-[#E7E2DA] flex items-start gap-3 text-xs text-stone-600">
                <Clock className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                <div className="space-y-1 leading-relaxed">
                  <div className="font-bold text-stone-800">Lưu ý trước khi làm bài</div>
                  <p>
                    • Đồng hồ sẽ tự động ghi nhận thời gian hoàn thành (không giới hạn cứng để bạn
                    tập trung viết nét Hán tự và phát âm chính xác).
                  </p>
                  <p>
                    • Phần Viết chữ Khải thư hoạt động 100% offline; bạn có thể bật gợi ý bóng mờ
                    hoặc bỏ qua nếu gặp chữ khó.
                  </p>
                  <p>
                    • Phần Nói chấm phát âm hoàn toàn offline bằng Whisper. Nếu bạn đang không có
                    micro hoặc chưa cài đặt, có thể chọn <strong>Bỏ qua câu nói</strong> mà không
                    bị tính điểm trừ.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* ==================== PHASE 2: ACTIVE EXAM ==================== */}
          {phase === 'active' && currentQuestion && (
            <div className="space-y-4">
              {/* Question Header Tag */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-[#C83E37]/10 text-[#C83E37]">
                  {SECTIONS_META[currentSectionOrder]?.labelVi} · Câu{' '}
                  {currentQuestion.indexInSection + 1}/{currentSectionTotal}
                </span>
                {currentQuestion.section === 'listening' && (
                  <span className="text-xs font-semibold text-stone-500">
                    Chuẩn thi HSK {level}: nghe {currentQuestion.playLimitHint} lần · Đã nghe:{' '}
                    {playCount}
                  </span>
                )}
              </div>

              {/* Question Prompt */}
              <div className="text-base font-semibold text-stone-900 leading-relaxed">
                {currentQuestion.promptVi}
              </div>

              {/* -------- SECTION 1: LISTENING -------- */}
              {currentQuestion.section === 'listening' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-3">
                    {currentQuestion.trackTitleVi && (
                      <div className="text-xs font-semibold text-stone-500">
                        Chủ đề: {currentQuestion.trackTitleVi}
                      </div>
                    )}
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => (isPlayingAudio ? stopAllAudio() : playListeningAudio(false))}
                        className={`px-4 py-2.5 rounded-xl font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer ${
                          isPlayingAudio
                            ? 'bg-stone-800 text-white hover:bg-stone-900'
                            : 'bg-[#C83E37] text-white hover:bg-[#A9322C]'
                        }`}
                      >
                        {isPlayingAudio ? (
                          <>
                            <Square className="w-4 h-4 fill-current" />
                            Dừng phát
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-4 h-4" />
                            {playCount > 0 ? 'Nghe lại đoạn âm thanh' : 'Phát âm thanh'}
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => playListeningAudio(true)}
                        className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E2DA] hover:border-stone-400 text-stone-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Turtle className="w-4 h-4 text-[#D97706]" />
                        Nghe chậm
                      </button>

                      {currentQuestion.audioLines && activeLineIdx !== null && (
                        <span className="text-xs font-semibold text-[#C83E37] ml-auto">
                          Đang đọc câu {activeLineIdx + 1}/{currentQuestion.audioLines.length} (
                          {currentQuestion.audioLines[activeLineIdx]?.speakerLabel})
                        </span>
                      )}
                    </div>

                    {isCurrentAnswered && currentQuestion.transcript && (
                      <div className="pt-2.5 border-t border-[#E7E2DA] space-y-2">
                        <button
                          type="button"
                          onClick={() => setShowTranscript((v) => !v)}
                          className="text-xs font-bold text-[#C83E37] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          {showTranscript ? (
                            <>
                              <EyeOff className="w-3.5 h-3.5" />
                              Ẩn kịch bản hội thoại
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              Xem kịch bản đầy đủ ({currentQuestion.transcript.length} câu)
                            </>
                          )}
                        </button>
                        {showTranscript && (
                          <div className="space-y-1.5">
                            {currentQuestion.transcript.map((line, lineIdx) => (
                              <div
                                key={lineIdx}
                                className="flex items-start justify-between gap-2 text-xs bg-white rounded-xl px-3 py-2 border border-[#E7E2DA]"
                              >
                                <div>
                                  <span className="font-bold text-[#C83E37] mr-1.5">
                                    {line.speakerLabel}:
                                  </span>
                                  <span className="font-kai text-sm text-stone-900">{line.zh}</span>
                                  <div className="text-stone-500 mt-0.5">
                                    {line.pinyin} — {line.vi}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => speakChinese(line.zh, currentQuestion.audioSpeed)}
                                  className="p-1.5 rounded-lg text-stone-500 hover:text-[#C83E37] hover:bg-[#C83E37]/10 shrink-0 cursor-pointer"
                                  aria-label="Nghe lại câu này"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Listening Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentQuestion.options.map((opt, idx) => {
                      const isSelected = selectedMcqOption === idx;
                      const isCorrectOpt = idx === currentQuestion.correctIndex;
                      let cardClass =
                        'border-[#E7E2DA] bg-white hover:bg-[#FAF8F5] hover:border-stone-400 text-stone-800';
                      if (isCurrentAnswered) {
                        if (isCorrectOpt) {
                          cardClass =
                            'border-[#15803D] bg-[#15803D]/8 text-stone-900 ring-1 ring-[#15803D]/30';
                        } else if (isSelected && !isCorrectOpt) {
                          cardClass =
                            'border-[#C83E37] bg-[#C83E37]/8 text-stone-900 ring-1 ring-[#C83E37]/30';
                        } else {
                          cardClass = 'border-[#E7E2DA] bg-stone-50/70 text-stone-400 opacity-75';
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isCurrentAnswered}
                          onClick={() => handleSelectMcq(idx)}
                          className={`text-left px-4 py-3.5 rounded-2xl border transition-all flex items-center gap-3 ${cardClass} ${
                            isCurrentAnswered ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                              isCurrentAnswered && isCorrectOpt
                                ? 'bg-[#15803D] text-white'
                                : isCurrentAnswered && isSelected
                                  ? 'bg-[#C83E37] text-white'
                                  : 'bg-[#FAF8F5] border border-[#E7E2DA] text-stone-600'
                            }`}
                          >
                            {OPTION_LABELS[idx]}
                          </span>
                          <span className="text-sm font-medium leading-snug">{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* -------- SECTION 2: VOCAB & SECTION 3: GRAMMAR -------- */}
              {(currentQuestion.section === 'vocab' || currentQuestion.section === 'grammar') && (
                <div className="space-y-4">
                  {/* Context Box */}
                  {currentQuestion.section === 'vocab' && currentQuestion.displayZh && (
                    <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] flex items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="font-kai text-2xl sm:text-3xl font-bold text-stone-900 tracking-wide">
                          {currentQuestion.displayZh}
                        </div>
                        {currentQuestion.displayVi && (
                          <div className="text-xs sm:text-sm text-stone-600">
                            {currentQuestion.displayVi}
                          </div>
                        )}
                      </div>
                      {currentQuestion.subKind === 'hanzi-to-vi' && (
                        <button
                          type="button"
                          onClick={() => speakChinese(currentQuestion.word.hanzi)}
                          className="p-2.5 rounded-xl bg-white border border-[#E7E2DA] text-stone-600 hover:text-[#C83E37] shrink-0 cursor-pointer"
                          aria-label="Phát âm từ vựng"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}

                  {currentQuestion.section === 'grammar' &&
                    (currentQuestion.sentenceZh || currentQuestion.hintVi) && (
                      <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-1">
                        {currentQuestion.sentenceZh && (
                          <div className="font-kai text-xl sm:text-2xl font-bold text-stone-900">
                            {currentQuestion.sentenceZh}
                          </div>
                        )}
                        {currentQuestion.hintVi && (
                          <div className="text-xs text-stone-500">{currentQuestion.hintVi}</div>
                        )}
                      </div>
                    )}

                  {/* 4 Options with Post-Answer Audio Replay on Chinese Options */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {currentQuestion.options.map((opt, idx) => {
                      const isSelected = selectedMcqOption === idx;
                      const isCorrectOpt = idx === currentQuestion.correctIndex;
                      let cardClass =
                        'border-[#E7E2DA] bg-white hover:bg-[#FAF8F5] hover:border-stone-400 text-stone-800';
                      if (isCurrentAnswered) {
                        if (isCorrectOpt) {
                          cardClass =
                            'border-[#15803D] bg-[#15803D]/8 text-stone-900 ring-1 ring-[#15803D]/30';
                        } else if (isSelected && !isCorrectOpt) {
                          cardClass =
                            'border-[#C83E37] bg-[#C83E37]/8 text-stone-900 ring-1 ring-[#C83E37]/30';
                        } else {
                          cardClass = 'border-[#E7E2DA] bg-stone-50/70 text-stone-400 opacity-75';
                        }
                      }

                      return (
                        <div
                          key={idx}
                          className={`rounded-2xl border transition-all flex items-center ${cardClass}`}
                        >
                          <button
                            type="button"
                            disabled={isCurrentAnswered}
                            onClick={() => handleSelectMcq(idx)}
                            className={`flex-1 text-left px-4 py-3.5 flex items-center gap-3 ${
                              isCurrentAnswered ? 'cursor-default' : 'cursor-pointer'
                            }`}
                          >
                            <span
                              className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                                isCurrentAnswered && isCorrectOpt
                                  ? 'bg-[#15803D] text-white'
                                  : isCurrentAnswered && isSelected
                                    ? 'bg-[#C83E37] text-white'
                                    : 'bg-[#FAF8F5] border border-[#E7E2DA] text-stone-600'
                              }`}
                            >
                              {OPTION_LABELS[idx]}
                            </span>
                            <span
                              className={`leading-snug ${
                                currentQuestion.optionsAreChinese
                                  ? 'font-kai text-lg font-semibold'
                                  : 'text-sm font-medium'
                              }`}
                            >
                              {opt}
                            </span>
                          </button>

                          {isCurrentAnswered && currentQuestion.optionsAreChinese && (
                            <button
                              type="button"
                              onClick={() => speakChinese(opt)}
                              className="mr-2.5 p-1.5 rounded-lg text-stone-500 hover:text-[#C83E37] hover:bg-[#C83E37]/10 shrink-0 cursor-pointer"
                              aria-label={`Phát âm ${opt}`}
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* -------- SECTION 4: WRITING (Stroke Write + Pinyin Typing) -------- */}
              {currentQuestion.section === 'writing' &&
                currentQuestion.subKind === 'stroke-write' && (
                  <ExamStrokeCanvas
                    question={currentQuestion}
                    answered={isCurrentAnswered}
                    onComplete={handleStrokeComplete}
                  />
                )}

              {currentQuestion.section === 'writing' &&
                currentQuestion.subKind === 'pinyin-typing' && (
                  <div className="space-y-4">
                    <div className="p-5 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] flex items-center justify-between gap-4">
                      {currentQuestion.mode === 'hanzi-to-pinyin' ? (
                        <div>
                          <div className="font-kai text-4xl font-bold text-stone-900">
                            {currentQuestion.word.hanzi}
                          </div>
                          <div className="text-sm text-stone-600 mt-1">
                            Nghĩa: <strong>{currentQuestion.word.meaningVi}</strong> (
                            {currentQuestion.word.pos})
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="text-xs font-semibold uppercase tracking-wide text-stone-500">
                            Nghĩa tiếng Việt ({currentQuestion.word.pos})
                          </div>
                          <div className="text-xl sm:text-2xl font-bold text-stone-900 mt-0.5">
                            {currentQuestion.word.meaningVi}
                          </div>
                          <div className="text-xs text-stone-500 mt-1">
                            Gợi ý độ dài: {currentQuestion.word.hanzi.length} chữ Hán
                          </div>
                        </div>
                      )}

                      <button
                        type="button"
                        onClick={() => speakChinese(currentQuestion.word.hanzi)}
                        className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E2DA] hover:border-[#C83E37] text-stone-700 hover:text-[#C83E37] text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        Nghe phát âm
                      </button>
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleTypingSubmit(false);
                      }}
                      className="flex flex-col sm:flex-row gap-2.5"
                    >
                      <input
                        ref={typingInputRef}
                        type="text"
                        disabled={isCurrentAnswered}
                        value={typingInput}
                        onChange={(e) => setTypingInput(e.target.value)}
                        placeholder={
                          currentQuestion.mode === 'hanzi-to-pinyin'
                            ? 'Ví dụ: ni hao, ni3 hao3, hoặc nǐ hǎo...'
                            : 'Gõ chữ Hán hoặc Pinyin (vd: 学习 hoặc xuexi)...'
                        }
                        className="flex-1 px-4 py-3 rounded-xl border border-[#E7E2DA] bg-white text-sm text-stone-900 focus:outline-none focus:border-[#C83E37] focus:ring-2 focus:ring-[#C83E37]/15 disabled:bg-stone-100"
                      />
                      {!isCurrentAnswered && (
                        <div className="flex items-center gap-2">
                          <button
                            type="submit"
                            disabled={!typingInput.trim()}
                            className="px-4 py-3 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] disabled:opacity-40 text-white text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <Send className="w-4 h-4" />
                            Kiểm tra
                          </button>
                          <button
                            type="button"
                            onClick={() => handleTypingSubmit(true)}
                            className="px-3.5 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600 text-xs font-semibold cursor-pointer"
                          >
                            Bỏ qua
                          </button>
                        </div>
                      )}
                    </form>
                  </div>
                )}

              {/* -------- SECTION 5: SPEAKING (Whisper Offline Scoring) -------- */}
              {currentQuestion.section === 'speaking' && (
                <AssessmentSpeakingCard
                  questionId={currentQuestion.id}
                  zh={currentQuestion.zh}
                  pinyin={currentQuestion.pinyin}
                  vi={currentQuestion.vi}
                  level={currentQuestion.level}
                  promptType={currentQuestion.promptType}
                  passageTitleVi={currentQuestion.passageTitleVi}
                  passThresholdPct={currentQuestion.passThresholdPct}
                  answered={isCurrentAnswered}
                  onComplete={handleSpeakingComplete}
                />
              )}

              {/* Feedback Banner */}
              {currentFeedback && (
                <div
                  className={`p-4 rounded-2xl border flex items-start gap-3 ${
                    currentFeedback.isSkipped
                      ? 'bg-stone-100 border-[#E7E2DA]'
                      : currentFeedback.isCorrect
                        ? 'bg-[#15803D]/8 border-[#15803D]/25'
                        : 'bg-[#C83E37]/8 border-[#C83E37]/25'
                  }`}
                >
                  {currentFeedback.isSkipped ? (
                    <SkipForward className="w-5 h-5 text-stone-500 shrink-0 mt-0.5" />
                  ) : currentFeedback.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#C83E37] shrink-0 mt-0.5" />
                  )}
                  <div className="text-xs sm:text-sm leading-relaxed text-stone-800">
                    <div className="font-bold mb-0.5">
                      {currentFeedback.isSkipped
                        ? 'Đã bỏ qua (không tính điểm trừ)'
                        : currentFeedback.isCorrect
                          ? 'Chính xác!'
                          : 'Chưa đạt câu này'}
                    </div>
                    <p className="text-stone-700">{currentFeedback.messageVi}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ==================== PHASE 3: RESULT ==================== */}
          {phase === 'result' && summary && (
            <div className="space-y-5">
              {/* Pass / Fail Hero Banner */}
              {summary.passed ? (
                <div className="p-6 rounded-2xl bg-gradient-to-br from-[#15803D]/12 via-[#FAF8F5] to-[#D97706]/12 border border-[#15803D]/30 text-center space-y-3">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-[#15803D] text-white flex items-center justify-center shadow-md">
                    <Trophy className="w-7 h-7" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#15803D]/12 text-[#15803D] text-xs font-extrabold">
                    <Award className="w-3.5 h-3.5" />
                    Đã vượt qua HSK {level}
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-stone-900">
                    {summary.score}/{summary.total}{' '}
                    <span className="text-[#15803D]">({summary.accuracy}%)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 max-w-lg mx-auto leading-relaxed">
                    {nextLevel
                      ? `Chúc mừng bạn đã xuất sắc chinh phục bài thi 5 kỹ năng HSK ${level}! Bạn đã đủ điều kiện thăng cấp lên HSK ${nextLevel}.`
                      : 'Phi thường! Bạn đã vượt qua bài thi đánh giá tổng hợp 5 kỹ năng cấp độ cao nhất HSK 9 (Tinh thông) của chuẩn HSK 3.0!'}
                  </p>
                  {summary.skippedSpeakingCount > 0 && (
                    <p className="text-[11px] font-medium text-stone-500">
                      (Đã bỏ qua {summary.skippedSpeakingCount} câu nói — không tính điểm trừ; điểm tính trên {summary.total} câu đã làm)
                    </p>
                  )}

                  {nextLevel && (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={handlePromoteNextLevel}
                        className="px-6 py-3 rounded-2xl bg-[#15803D] hover:bg-[#166534] text-white text-sm sm:text-base font-bold shadow-md transition-colors inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4" />
                        Chuyển lên trình độ HSK {nextLevel} ngay!
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-6 rounded-2xl bg-gradient-to-br from-[#D97706]/10 via-[#FAF8F5] to-[#C83E37]/8 border border-[#D97706]/30 text-center space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D97706]/15 text-[#D97706] text-xs font-bold">
                    Chưa đạt ngưỡng 75% (Cần tối thiểu {Math.ceil(summary.total * 0.75)}/{summary.total} câu)
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-stone-900">
                    {summary.score}/{summary.total}{' '}
                    <span className="text-[#C83E37]">({summary.accuracy}%)</span>
                  </div>
                  <p className="text-xs sm:text-sm text-stone-700 max-w-lg mx-auto leading-relaxed">
                    Bạn đã rất gần mục tiêu rồi! Hãy ôn tập kỹ các kỹ năng dưới 75% bên dưới rồi thử
                    lại một bộ đề HSK {level} mới nhé.
                  </p>
                  {summary.skippedSpeakingCount > 0 && (
                    <p className="text-[11px] font-medium text-stone-500">
                      (Đã bỏ qua {summary.skippedSpeakingCount} câu nói — không tính điểm trừ; điểm tính trên {summary.total} câu đã làm)
                    </p>
                  )}
                </div>
              )}

              {/* 5 Individual Skill Progress Bars */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wide text-stone-500">
                  <span>Điểm chi tiết 5 kỹ năng</span>
                  <span>Thời gian: {formatDuration(elapsedSec)}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SECTIONS_META.map((sec) => {
                    const Icon = sec.icon;
                    const stat = summary.skills[sec.id];
                    const isSpeakingSkippedAll =
                      sec.id === 'speaking' && stat.total === 0 && summary.skills.speaking.skipped > 0;
                    const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
                    const barColor = isSpeakingSkippedAll
                      ? 'bg-stone-300'
                      : pct >= 75
                        ? 'bg-[#15803D]'
                        : pct >= 50
                          ? 'bg-[#D97706]'
                          : 'bg-[#C83E37]';
                    const textColor = isSpeakingSkippedAll
                      ? 'text-stone-500'
                      : pct >= 75
                        ? 'text-[#15803D]'
                        : pct >= 50
                          ? 'text-[#D97706]'
                          : 'text-[#C83E37]';

                    return (
                      <div
                        key={sec.id}
                        className={`p-3.5 rounded-xl bg-white border border-[#E7E2DA] space-y-2 ${
                          sec.id === 'speaking' ? 'sm:col-span-2' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <div className="flex items-center gap-2 text-sm font-bold text-stone-800">
                            <Icon className="w-4 h-4 text-[#C83E37]" />
                            {sec.labelVi}
                          </div>
                          {isSpeakingSkippedAll ? (
                            <span className="text-xs font-semibold text-stone-500">
                              Đã bỏ qua ({summary.skills.speaking.skipped}/{summary.skills.speaking.planned} câu · không trừ điểm)
                            </span>
                          ) : (
                            <span className={`text-xs font-extrabold ${textColor}`}>
                              {stat.correct}/{stat.total} ({pct}%)
                              {sec.id === 'speaking' &&
                                summary.skills.speaking.avgAccuracy !== null &&
                                ` · Phát âm TB ${summary.skills.speaking.avgAccuracy}%`}
                              {sec.id === 'speaking' &&
                                summary.skills.speaking.skipped > 0 &&
                                ` · Bỏ qua ${summary.skills.speaking.skipped}`}
                            </span>
                          )}
                        </div>
                        <div className="h-2 rounded-full bg-stone-200/80 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                            style={{ width: `${isSpeakingSkippedAll ? 0 : pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Constructive Diagnosis & Direct Skill Jump Buttons when Not Passed */}
              {!summary.passed && weakestSkills.length > 0 && (
                <div className="p-4 rounded-2xl bg-white border border-[#E7E2DA] space-y-3">
                  <div className="text-sm font-bold text-stone-900">
                    Gợi ý ôn luyện trọng tâm trước khi thi lại
                  </div>
                  <p className="text-xs text-stone-600">
                    Kỹ năng cần ưu tiên cải thiện:{' '}
                    <strong className="text-[#C83E37]">
                      {weakestSkills.map((s) => `${s.labelVi} (${s.pct}%)`).join(', ')}
                    </strong>
                    .
                  </p>
                  {onNavigate && (
                    <div className="flex flex-wrap gap-2">
                      {weakestSkills.map((sec) => {
                        const Icon = sec.icon;
                        return (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => handleJumpToSkill(sec.targetPage)}
                            className="px-3.5 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#C83E37]/8 border border-[#E7E2DA] hover:border-[#C83E37]/40 text-xs font-semibold text-stone-800 hover:text-[#C83E37] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                          >
                            <Icon className="w-3.5 h-3.5" />
                            Ôn {sec.ctaLabelVi} ngay
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#E7E2DA] flex flex-wrap items-center justify-between gap-3">
          {phase === 'intro' && (
            <>
              <button
                type="button"
                onClick={handleCloseClean}
                className="px-4 py-2 rounded-xl text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 transition-colors cursor-pointer"
              >
                Để sau
              </button>
              <button
                type="button"
                onClick={startNewExam}
                className="px-6 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-bold shadow-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                Bắt đầu thi ngay
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {phase === 'active' && exam && (
            <>
              <button
                type="button"
                onClick={handleCloseClean}
                className="px-4 py-2 rounded-xl text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 transition-colors cursor-pointer"
              >
                Thoát bài thi
              </button>
              <button
                type="button"
                disabled={!isCurrentAnswered}
                onClick={handleNextQuestion}
                className="px-5 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {currentIndex + 1 < exam.questions.length
                  ? 'Câu tiếp theo'
                  : 'Hoàn thành & Chấm điểm'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {phase === 'result' && (
            <>
              <button
                type="button"
                onClick={startNewExam}
                className="px-4 py-2.5 rounded-xl bg-white border border-[#E7E2DA] hover:border-stone-400 text-stone-700 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Thi lại đề mới
              </button>
              <button
                type="button"
                onClick={handleCloseClean}
                className="px-5 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-900 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Đóng
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
