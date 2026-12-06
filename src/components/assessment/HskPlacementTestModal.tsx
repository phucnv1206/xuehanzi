import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Headphones,
  Layers,
  Mic,
  Minus,
  Plus,
  RotateCcw,
  SkipForward,
  Square,
  Turtle,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import { useAnimatedVisibility } from '../../hooks/useAnimatedVisibility';
import type { HskLevel, ListeningDialogueLine } from '../../types';
import { speakChinese, speakChineseTracked, stopSpeaking } from '../../utils/tts';
import AssessmentSpeakingCard, {
  type AssessmentSpeakingResult,
} from './AssessmentSpeakingCard';
import {
  buildPlacementTestQuestions,
  evaluatePlacementLevel,
  type PlacementAnswerRecord,
  type PlacementQuestion,
  type PlacementSkill,
} from './examGenerator';

export interface HskPlacementTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCompleteLevel: (level: HskLevel) => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'];

const SKILL_META: Record<PlacementSkill, { labelVi: string; icon: typeof Headphones }> = {
  listening: { labelVi: 'Nghe hiểu', icon: Headphones },
  vocab: { labelVi: 'Từ vựng', icon: BookOpen },
  grammar: { labelVi: 'Ngữ pháp', icon: Layers },
  speaking: { labelVi: 'Kỹ năng Nói', icon: Mic },
};

export default function HskPlacementTestModal({
  isOpen,
  onClose,
  onCompleteLevel,
}: HskPlacementTestModalProps) {
  const { shouldRender, isClosing } = useAnimatedVisibility(isOpen, 200);

  const [questions, setQuestions] = useState<PlacementQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [speakingFeedback, setSpeakingFeedback] = useState<{
    isCorrect: boolean;
    isSkipped: boolean;
    messageVi: string;
  } | null>(null);
  const [answers, setAnswers] = useState<PlacementAnswerRecord[]>([]);
  const [phase, setPhase] = useState<'active' | 'result'>('active');
  const [chosenLevel, setChosenLevel] = useState<HskLevel>(1);

  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);

  const cancelPlaybackRef = useRef<(() => void) | null>(null);
  const pauseTimerRef = useRef<number | null>(null);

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

  const startFreshTest = useCallback(() => {
    stopAllAudio();
    window.xuehanziSpeech?.cancel().catch(() => {});
    const generated = buildPlacementTestQuestions();
    setQuestions(generated);
    setCurrentIndex(0);
    setSelectedOption(null);
    setSpeakingFeedback(null);
    setAnswers([]);
    setPhase('active');
  }, [stopAllAudio]);

  useEffect(() => {
    if (isOpen) {
      startFreshTest();
    } else {
      stopAllAudio();
      window.xuehanziSpeech?.cancel().catch(() => {});
    }
    return () => {
      stopAllAudio();
      window.xuehanziSpeech?.cancel().catch(() => {});
    };
  }, [isOpen, startFreshTest, stopAllAudio]);

  // Stop audio whenever question or phase changes
  useEffect(() => {
    stopAllAudio();
  }, [currentIndex, phase, stopAllAudio]);

  const currentQuestion = questions[currentIndex];
  const isSpeakingQuestion = currentQuestion?.skill === 'speaking';
  const isAnswered = isSpeakingQuestion ? speakingFeedback !== null : selectedOption !== null;

  const evaluation = useMemo(() => {
    if (phase !== 'result') return null;
    return evaluatePlacementLevel(answers);
  }, [phase, answers]);

  useEffect(() => {
    if (evaluation) {
      setChosenLevel(evaluation.recommendedLevel);
    }
  }, [evaluation]);

  const playQuestionAudio = useCallback(
    (slow = false) => {
      if (!currentQuestion) return;
      stopAllAudio();

      const baseRate = currentQuestion.audioSpeed ?? 0.9;
      const rate = slow ? Math.max(0.65, Number((baseRate * 0.78).toFixed(2))) : baseRate;

      if (currentQuestion.audioLines && currentQuestion.audioLines.length > 0) {
        const lines: ListeningDialogueLine[] = currentQuestion.audioLines;
        let cancelled = false;
        setIsPlayingAudio(true);

        const playLineAt = (idx: number) => {
          if (cancelled || idx >= lines.length) {
            setIsPlayingAudio(false);
            setActiveLineIdx(null);
            cancelPlaybackRef.current = null;
            return;
          }
          setActiveLineIdx(idx);
          const cancelCurrent = speakChineseTracked(
            lines[idx].zh,
            rate,
            () => {
              if (cancelled) return;
              pauseTimerRef.current = window.setTimeout(() => {
                playLineAt(idx + 1);
              }, 360);
            },
            () => {
              if (cancelled) return;
              pauseTimerRef.current = window.setTimeout(() => {
                playLineAt(idx + 1);
              }, 300);
            },
          );
          cancelPlaybackRef.current = () => {
            cancelled = true;
            cancelCurrent();
          };
        };

        playLineAt(0);
      } else if (currentQuestion.audioText) {
        setIsPlayingAudio(true);
        const cancelCurrent = speakChineseTracked(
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
        cancelPlaybackRef.current = cancelCurrent;
      }
    },
    [currentQuestion, stopAllAudio],
  );

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      if (!currentQuestion || currentQuestion.skill === 'speaking' || selectedOption !== null) {
        return;
      }
      setSelectedOption(optionIdx);
      const record: PlacementAnswerRecord = {
        questionId: currentQuestion.id,
        tier: currentQuestion.tier,
        skill: currentQuestion.skill,
        selectedIndex: optionIdx,
        correctIndex: currentQuestion.correctIndex,
        isCorrect: optionIdx === currentQuestion.correctIndex,
      };
      setAnswers((prev) => [...prev, record]);
    },
    [currentQuestion, selectedOption],
  );

  const handleSpeakingComplete = useCallback(
    (res: AssessmentSpeakingResult) => {
      if (!currentQuestion || currentQuestion.skill !== 'speaking') return;
      setSpeakingFeedback({
        isCorrect: res.passed,
        isSkipped: res.skipped,
        messageVi: res.noteVi,
      });
      const record: PlacementAnswerRecord = {
        questionId: currentQuestion.id,
        tier: currentQuestion.tier,
        skill: 'speaking',
        selectedIndex: res.skipped ? -1 : res.passed ? 0 : 1,
        correctIndex: 0,
        isCorrect: res.passed,
        skipped: res.skipped,
        speakingAccuracy: res.skipped ? undefined : res.accuracy,
      };
      setAnswers((prev) => {
        if (prev.some((item) => item.questionId === currentQuestion.id)) return prev;
        return [...prev, record];
      });
    },
    [currentQuestion],
  );

  const handleSkipRemainingSpeaking = useCallback(() => {
    stopAllAudio();
    window.xuehanziSpeech?.cancel().catch(() => {});
    setAnswers((prev) => {
      const answeredIds = new Set(prev.map((a) => a.questionId));
      const skippedRecords: PlacementAnswerRecord[] = questions
        .filter((q) => q.skill === 'speaking' && !answeredIds.has(q.id))
        .map((q) => ({
          questionId: q.id,
          tier: q.tier,
          skill: 'speaking',
          selectedIndex: -1,
          correctIndex: 0,
          isCorrect: false,
          skipped: true,
        }));
      return [...prev, ...skippedRecords];
    });
    setSpeakingFeedback(null);
    setPhase('result');
  }, [questions, stopAllAudio]);

  const handleNext = useCallback(() => {
    stopAllAudio();
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((idx) => idx + 1);
      setSelectedOption(null);
      setSpeakingFeedback(null);
    } else {
      setPhase('result');
    }
  }, [currentIndex, questions.length, stopAllAudio]);

  // Keyboard shortcuts: Escape to close, 1-4 to pick MCQ option, Enter to advance
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        stopAllAudio();
        onClose();
        return;
      }
      if (phase !== 'active' || !currentQuestion) return;

      if (
        currentQuestion.skill !== 'speaking' &&
        selectedOption === null &&
        ['1', '2', '3', '4'].includes(event.key)
      ) {
        const idx = Number(event.key) - 1;
        if (idx >= 0 && idx < currentQuestion.options.length) {
          event.preventDefault();
          handleSelectOption(idx);
        }
      } else if (isAnswered && event.key === 'Enter') {
        event.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isOpen,
    phase,
    currentQuestion,
    selectedOption,
    isAnswered,
    handleSelectOption,
    handleNext,
    onClose,
    stopAllAudio,
  ]);

  if (!shouldRender) return null;

  const progressPct =
    questions.length > 0
      ? Math.round(((currentIndex + (isAnswered ? 1 : 0)) / questions.length) * 100)
      : 0;

  const handleCloseClean = () => {
    stopAllAudio();
    onClose();
  };

  const handleApplyLevel = () => {
    stopAllAudio();
    onCompleteLevel(chosenLevel);
  };

  const adjustLevel = (delta: -1 | 1) => {
    setChosenLevel((prev) => {
      const next = prev + delta;
      if (next < 1) return 1;
      if (next > 9) return 9;
      return next as HskLevel;
    });
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-stone-950/55 backdrop-blur-xs p-3 sm:p-4 ${
        isClosing ? 'xhz-backdrop-out pointer-events-none' : 'xhz-backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="hsk-placement-title"
    >
      <div
        className={`w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl border border-[#E7E2DA] shadow-2xl flex flex-col overflow-hidden ${
          isClosing ? 'xhz-modal-pop-out' : 'xhz-modal-pop-in'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#FAF8F5] border-b border-[#E7E2DA]">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#C83E37]/10 border border-[#C83E37]/20 flex items-center justify-center text-[#C83E37] shrink-0">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h2 id="hsk-placement-title" className="text-base sm:text-lg font-bold text-stone-900">
                  Test xếp lớp nhanh HSK 3.0 (16 câu · 4 kỹ năng)
                </h2>
                <p className="text-xs text-stone-500">
                  {phase === 'active'
                    ? isSpeakingQuestion
                      ? `Câu ${currentIndex + 1} / ${questions.length} · Phần 2: Đánh giá kỹ năng Nói (có thể bỏ qua)`
                      : `Câu ${currentIndex + 1} / ${questions.length} · Phần 1: Nghe, Từ vựng & Ngữ pháp (4 bậc HSK 1–9)`
                    : 'Kết quả phân tích & đề xuất trình độ học phù hợp'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCloseClean}
              className="p-2 rounded-xl text-stone-500 hover:text-stone-800 hover:bg-stone-200/60 transition-colors cursor-pointer"
              aria-label="Đóng bài test xếp lớp"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {phase === 'active' && (
            <div className="mt-3.5 h-2 rounded-full bg-stone-200/80 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#C83E37] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {phase === 'active' && currentQuestion && (
            <div className="space-y-4">
              {/* Stage 2 Speaking Banner with 1-click skip-all option */}
              {isSpeakingQuestion && (
                <div className="p-3.5 rounded-2xl bg-[#C83E37]/6 border border-[#C83E37]/20 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2 text-xs text-stone-700">
                    <Mic className="w-4 h-4 text-[#C83E37] shrink-0" />
                    <span>
                      <strong>Phần 2 · Đánh giá kỹ năng Nói</strong> — Đọc 4 mức độ HSK 1–9 để
                      tăng độ chính xác khi xếp lớp.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSkipRemainingSpeaking}
                    className="px-3 py-1.5 rounded-xl bg-white border border-[#E7E2DA] hover:border-stone-400 text-xs font-semibold text-stone-700 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5 text-stone-500" />
                    Bỏ qua phần Nói &amp; Xem kết quả
                  </button>
                </div>
              )}

              {/* Tier + Skill Badges */}
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-[#C83E37]/10 text-[#C83E37]">
                    Bậc {currentQuestion.tierLabel}
                  </span>
                  {(() => {
                    const meta = SKILL_META[currentQuestion.skill];
                    const Icon = meta.icon;
                    return (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FAF8F5] border border-[#E7E2DA] text-stone-700">
                        <Icon className="w-3.5 h-3.5 text-[#D97706]" />
                        {meta.labelVi}
                      </span>
                    );
                  })()}
                </div>
                <span className="text-[11px] text-stone-400">
                  {isSpeakingQuestion
                    ? 'Đọc vào micro hoặc bỏ qua · Enter câu tiếp'
                    : 'Phím tắt: 1–4 chọn · Enter câu tiếp'}
                </span>
              </div>

              {/* Question Prompt */}
              <div className="text-base font-semibold text-stone-900 leading-relaxed">
                {currentQuestion.promptVi}
              </div>

              {/* Listening Audio Player Card */}
              {currentQuestion.skill === 'listening' && (
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => (isPlayingAudio ? stopAllAudio() : playQuestionAudio(false))}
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
                          Nghe đoạn âm thanh
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => playQuestionAudio(true)}
                      className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E7E2DA] hover:border-stone-400 text-stone-700 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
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

                  {/* Post-answer dialogue transcript preview */}
                  {isAnswered && currentQuestion.audioLines && (
                    <div className="pt-2.5 border-t border-[#E7E2DA] space-y-1.5">
                      <div className="text-[11px] font-bold uppercase tracking-wide text-stone-500">
                        Kịch bản hội thoại
                      </div>
                      {currentQuestion.audioLines.map((line, lineIdx) => (
                        <div
                          key={lineIdx}
                          className="flex items-start justify-between gap-2 text-xs bg-white/80 rounded-xl px-3 py-2 border border-[#E7E2DA]/70"
                        >
                          <div className="space-y-0.5">
                            <span className="font-bold text-[#C83E37] mr-1.5">
                              {line.speakerLabel}:
                            </span>
                            <span className="font-kai text-sm text-stone-900">{line.zh}</span>
                            <div className="text-stone-500">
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

              {/* Context Chinese Card (for Vocab / Grammar) */}
              {currentQuestion.contextZh && (
                <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] flex items-center justify-between gap-3">
                  <div>
                    <div className="font-kai text-2xl sm:text-3xl font-bold text-stone-900 tracking-wide">
                      {currentQuestion.contextZh}
                    </div>
                    {currentQuestion.contextPinyin && (
                      <div className="text-xs text-stone-500 mt-1">
                        {currentQuestion.contextPinyin}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakChinese(currentQuestion.contextZh ?? '')}
                    className="p-2.5 rounded-xl bg-white border border-[#E7E2DA] text-stone-600 hover:text-[#C83E37] hover:border-[#C83E37]/40 transition-colors shrink-0 cursor-pointer"
                    aria-label="Phát âm tiếng Trung"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Speaking Assessment Card */}
              {currentQuestion.skill === 'speaking' && currentQuestion.speakingZh && (
                <AssessmentSpeakingCard
                  questionId={currentQuestion.id}
                  zh={currentQuestion.speakingZh}
                  pinyin={currentQuestion.speakingPinyin ?? ''}
                  vi={currentQuestion.speakingVi ?? ''}
                  level={currentQuestion.level}
                  promptType={currentQuestion.speakingType ?? 'sentence'}
                  passageTitleVi={currentQuestion.speakingPassageTitleVi}
                  passThresholdPct={currentQuestion.speakingPassThresholdPct ?? 70}
                  answered={isAnswered}
                  onComplete={handleSpeakingComplete}
                />
              )}

              {/* 4 Options (Listening / Vocab / Grammar) */}
              {currentQuestion.skill !== 'speaking' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrectOpt = idx === currentQuestion.correctIndex;
                    let cardClass =
                      'border-[#E7E2DA] bg-white hover:bg-[#FAF8F5] hover:border-stone-400 text-stone-800';
                    if (isAnswered) {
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
                        className={`relative rounded-2xl border transition-all flex items-center ${cardClass}`}
                      >
                        <button
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(idx)}
                          className={`flex-1 text-left px-4 py-3.5 flex items-center gap-3 ${
                            isAnswered ? 'cursor-default' : 'cursor-pointer'
                          }`}
                        >
                          <span
                            className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 ${
                              isAnswered && isCorrectOpt
                                ? 'bg-[#15803D] text-white'
                                : isAnswered && isSelected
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

                        {/* Post-answer TTS replay on Chinese option cards */}
                        {isAnswered && currentQuestion.optionsAreChinese && (
                          <button
                            type="button"
                            onClick={() => speakChinese(opt)}
                            className="mr-2.5 p-1.5 rounded-lg text-stone-500 hover:text-[#C83E37] hover:bg-[#C83E37]/10 transition-colors shrink-0 cursor-pointer"
                            aria-label={`Phát âm ${opt}`}
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Instant Explanation Box */}
              {isAnswered && currentQuestion.skill === 'speaking' && speakingFeedback && (
                <div
                  className={`p-4 rounded-2xl border flex items-start gap-3 ${
                    speakingFeedback.isSkipped
                      ? 'bg-stone-100 border-[#E7E2DA] text-stone-800'
                      : speakingFeedback.isCorrect
                        ? 'bg-[#15803D]/8 border-[#15803D]/25 text-stone-800'
                        : 'bg-[#C83E37]/8 border-[#C83E37]/25 text-stone-800'
                  }`}
                >
                  {speakingFeedback.isSkipped ? (
                    <SkipForward className="w-5 h-5 text-stone-500 shrink-0 mt-0.5" />
                  ) : speakingFeedback.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#C83E37] shrink-0 mt-0.5" />
                  )}
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <div className="font-bold mb-0.5">
                      {speakingFeedback.isSkipped
                        ? 'Đã bỏ qua (không tính điểm trừ)'
                        : speakingFeedback.isCorrect
                          ? 'Phát âm đạt yêu cầu!'
                          : 'Cần luyện thêm câu này'}
                    </div>
                    <p className="text-stone-700">{speakingFeedback.messageVi}</p>
                  </div>
                </div>
              )}

              {isAnswered && currentQuestion.skill !== 'speaking' && (
                <div
                  className={`p-4 rounded-2xl border flex items-start gap-3 ${
                    selectedOption === currentQuestion.correctIndex
                      ? 'bg-[#15803D]/8 border-[#15803D]/25 text-stone-800'
                      : 'bg-[#C83E37]/8 border-[#C83E37]/25 text-stone-800'
                  }`}
                >
                  {selectedOption === currentQuestion.correctIndex ? (
                    <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#C83E37] shrink-0 mt-0.5" />
                  )}
                  <div className="text-xs sm:text-sm leading-relaxed">
                    <div className="font-bold mb-0.5">
                      {selectedOption === currentQuestion.correctIndex
                        ? 'Chính xác!'
                        : `Chưa đúng — Đáp án đúng là ${OPTION_LABELS[currentQuestion.correctIndex]}`}
                    </div>
                    <p className="text-stone-700">{currentQuestion.explanationVi}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Result Screen */}
          {phase === 'result' && evaluation && (
            <div className="space-y-5">
              {/* Highlight Recommendation Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-[#C83E37]/10 via-[#FAF8F5] to-[#D97706]/10 border border-[#C83E37]/25 text-center space-y-2.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E7E2DA] text-xs font-bold text-[#C83E37]">
                  <Award className="w-3.5 h-3.5" />
                  Kết quả xếp lớp nhanh
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-stone-900">
                  Đề xuất: <span className="text-[#C83E37]">HSK {evaluation.recommendedLevel}</span>
                </div>
                <div className="text-sm font-semibold text-stone-600">
                  Đúng {evaluation.totalCorrect}/{evaluation.totalQuestions} câu ({evaluation.accuracy}
                  %)
                </div>
                {evaluation.skippedSpeakingCount > 0 && (
                  <div className="text-[11px] font-medium text-stone-500">
                    (Đã bỏ qua {evaluation.skippedSpeakingCount} câu nói — không tính điểm trừ)
                  </div>
                )}
                <p className="text-xs sm:text-sm text-stone-700 max-w-lg mx-auto leading-relaxed">
                  {evaluation.summaryVi}
                </p>
              </div>

              {/* Per-Skill Accuracy Breakdown */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-3">
                <div className="text-xs font-bold uppercase tracking-wide text-stone-500">
                  Phân tích theo kỹ năng
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {evaluation.skillBreakdown.map((item) => {
                    const meta = SKILL_META[item.skill];
                    const Icon = meta.icon;
                    const isSkippedAll = item.total === 0 && item.skipped > 0;
                    const pct = item.accuracy ?? 0;
                    const barColor = isSkippedAll
                      ? 'bg-stone-300'
                      : pct >= 70
                        ? 'bg-[#15803D]'
                        : pct >= 40
                          ? 'bg-[#D97706]'
                          : 'bg-[#C83E37]';

                    return (
                      <div
                        key={item.skill}
                        className="p-3 rounded-xl bg-white border border-[#E7E2DA] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2 text-xs font-bold">
                          <span className="inline-flex items-center gap-1.5 text-stone-800">
                            <Icon className="w-3.5 h-3.5 text-[#C83E37]" />
                            {item.labelVi}
                          </span>
                          {isSkippedAll ? (
                            <span className="text-stone-500 font-semibold">Đã bỏ qua</span>
                          ) : (
                            <span className="text-stone-600">
                              {item.correct}/{item.total} ({pct}%)
                              {item.skill === 'speaking' &&
                                typeof item.avgSpeakingAccuracy === 'number' &&
                                ` · TB ${item.avgSpeakingAccuracy}%`}
                            </span>
                          )}
                        </div>
                        <div className="h-2 rounded-full bg-stone-200/80 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                            style={{ width: `${isSkippedAll ? 0 : pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tier-by-Tier Accuracy Breakdown */}
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-3">
                <div className="text-xs font-bold uppercase tracking-wide text-stone-500">
                  Độ chính xác theo từng bậc HSK
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {evaluation.tierBreakdown.map((tier) => {
                    const barColor =
                      tier.accuracy >= 67
                        ? 'bg-[#15803D]'
                        : tier.accuracy >= 34
                          ? 'bg-[#D97706]'
                          : 'bg-[#C83E37]';
                    return (
                      <div
                        key={tier.tier}
                        className="p-3 rounded-xl bg-white border border-[#E7E2DA] space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span className="text-stone-800">{tier.label}</span>
                          <span className="text-stone-600">
                            {tier.correct}/{tier.total} ({tier.accuracy}%)
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-stone-200/80 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                            style={{ width: `${tier.accuracy}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Optional Manual +/-1 Adjustment */}
              <div className="p-4 rounded-2xl bg-white border border-[#E7E2DA] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-stone-900">
                    Tùy chỉnh cấp độ áp dụng (nếu muốn)
                  </div>
                  <p className="text-xs text-stone-500">
                    Bạn có thể tăng hoặc giảm ±1 cấp so với đề xuất trước khi bắt đầu học.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => adjustLevel(-1)}
                    disabled={chosenLevel <= 1}
                    className="w-9 h-9 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] hover:border-stone-400 disabled:opacity-40 flex items-center justify-center text-stone-700 cursor-pointer"
                    aria-label="Giảm 1 cấp HSK"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="min-w-[82px] text-center px-3 py-1.5 rounded-xl bg-[#C83E37]/10 text-[#C83E37] font-extrabold text-sm">
                    HSK {chosenLevel}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustLevel(1)}
                    disabled={chosenLevel >= 9}
                    className="w-9 h-9 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] hover:border-stone-400 disabled:opacity-40 flex items-center justify-center text-stone-700 cursor-pointer"
                    aria-label="Tăng 1 cấp HSK"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#FAF8F5] border-t border-[#E7E2DA] flex flex-wrap items-center justify-between gap-3">
          {phase === 'active' ? (
            <>
              <button
                type="button"
                onClick={handleCloseClean}
                className="px-4 py-2 rounded-xl text-sm font-medium text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 transition-colors cursor-pointer"
              >
                Thoát bài test
              </button>
              <button
                type="button"
                disabled={!isAnswered}
                onClick={handleNext}
                className="px-5 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold shadow-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                {currentIndex + 1 < questions.length ? 'Câu tiếp theo' : 'Xem kết quả xếp lớp'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={startFreshTest}
                className="px-4 py-2.5 rounded-xl bg-white border border-[#E7E2DA] hover:border-stone-400 text-stone-700 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Làm lại đề khác
              </button>
              <button
                type="button"
                onClick={handleApplyLevel}
                className="px-5 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-semibold shadow-sm transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                Áp dụng trình độ HSK {chosenLevel} &amp; Bắt đầu học
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
