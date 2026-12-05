import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  AlertTriangle,
  Check,
  Eye,
  EyeOff,
  HelpCircle,
  RotateCcw,
  Turtle,
  Volume2,
} from 'lucide-react';
import type { VocabWord } from '../../types';
import { loadHanziCharData } from '../../utils/hanziLoader';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import FeedbackCard from './FeedbackCard';
import { extractCjkChars } from './quizHelpers';

interface WritingRecallQuestionProps {
  word: VocabWord;
  isLast: boolean;
  onAnswer: (isCorrect: boolean, userAnswerLabel: string, mistakes?: number) => void;
  onNext: () => void;
}

const BOARD_SIZE = 280;

export default function WritingRecallQuestion({
  word,
  isLast,
  onAnswer,
  onNext,
}: WritingRecallQuestionProps) {
  const chars = useMemo(() => extractCjkChars(word.hanzi), [word.hanzi]);

  const [charIdx, setCharIdx] = useState(0);
  const [completedChars, setCompletedChars] = useState<string[]>([]);
  const [strokeProgress, setStrokeProgress] = useState<{ done: number; total: number } | null>(
    null
  );
  const [totalMistakes, setTotalMistakes] = useState(0);
  const [showOutline, setShowOutline] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isLoadingChar, setIsLoadingChar] = useState(true);
  const [resetNonce, setResetNonce] = useState(0);

  const [finished, setFinished] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [resultNote, setResultNote] = useState<string | undefined>(undefined);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const totalMistakesRef = useRef(0);
  const usedOutlineRef = useRef(false);
  const advanceTimerRef = useRef<number | null>(null);

  const currentChar = chars[charIdx] ?? '';

  // Reset all state when word changes & auto-play audio
  useEffect(() => {
    setCharIdx(0);
    setCompletedChars([]);
    setStrokeProgress(null);
    setTotalMistakes(0);
    totalMistakesRef.current = 0;
    setShowOutline(false);
    usedOutlineRef.current = false;
    setLoadError(false);
    setIsLoadingChar(true);
    setResetNonce(0);
    setFinished(false);
    setIsCorrect(false);
    setResultNote(undefined);

    const speakTimer = window.setTimeout(() => {
      speakChinese(word.hanzi);
    }, 150);

    return () => {
      window.clearTimeout(speakTimer);
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
      stopSpeaking();
    };
  }, [word.id, word.hanzi]);

  const finalizeWord = useCallback(
    (skipped: boolean, finalMistakes: number) => {
      setFinished(true);
      const maxAllowedMistakes = Math.max(3, chars.length * 3);
      const passed = !skipped && finalMistakes <= maxAllowedMistakes;
      setIsCorrect(passed);

      let note: string;
      if (skipped) {
        note = 'Đã xem đáp án (bỏ qua).';
      } else if (passed) {
        note =
          finalMistakes === 0
            ? 'Hoàn hảo! Không sai nét nào.'
            : `Hoàn thành với ${finalMistakes} lần lệch nét${usedOutlineRef.current ? ' (có bật bóng mờ)' : ''}.`;
      } else {
        note = `Sai nét ${finalMistakes} lần (vượt quá mức ${maxAllowedMistakes} lỗi cho phép).`;
      }

      setResultNote(note);
      onAnswer(
        passed,
        skipped ? '(Bỏ qua)' : `Viết xong (${finalMistakes} lỗi nét)`,
        finalMistakes
      );
    },
    [chars.length, onAnswer]
  );

  // StrictMode-safe HanziWriter initialization
  useEffect(() => {
    if (finished || !currentChar) return;
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    container.innerHTML = '';
    writerRef.current = null;
    setLoadError(false);
    setIsLoadingChar(true);
    setStrokeProgress(null);

    try {
      const writer = HanziWriter.create(container, currentChar, {
        width: BOARD_SIZE,
        height: BOARD_SIZE,
        padding: 16,
        charDataLoader: (ch, onComplete, onError) =>
          loadHanziCharData(ch, onComplete as never, onError),
        showOutline: showOutline,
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
          setIsLoadingChar(false);
          const charData = data as { strokes?: unknown[] } | null;
          if (charData && Array.isArray(charData.strokes)) {
            setStrokeProgress({ done: 0, total: charData.strokes.length });
          }
        },
        onLoadCharDataError: () => {
          if (cancelled) return;
          setIsLoadingChar(false);
          setLoadError(true);
        },
      });

      writerRef.current = writer;

      writer.quiz({
        onMistake: () => {
          if (cancelled) return;
          totalMistakesRef.current += 1;
          setTotalMistakes(totalMistakesRef.current);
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
          setCompletedChars((prev) => [...prev, currentChar]);

          if (charIdx + 1 < chars.length) {
            advanceTimerRef.current = window.setTimeout(() => {
              if (!cancelled) {
                setCharIdx((idx) => idx + 1);
                setShowOutline(false);
              }
            }, 520);
          } else {
            advanceTimerRef.current = window.setTimeout(() => {
              if (!cancelled) {
                finalizeWord(false, totalMistakesRef.current);
              }
            }, 420);
          }
        },
      });
    } catch {
      if (!cancelled) {
        setIsLoadingChar(false);
        setLoadError(true);
      }
    }

    return () => {
      cancelled = true;
      if (advanceTimerRef.current !== null) {
        window.clearTimeout(advanceTimerRef.current);
      }
      if (writerRef.current) {
        try {
          writerRef.current.cancelQuiz();
        } catch {
          // ignore cleanup errors
        }
        writerRef.current = null;
      }
      container.innerHTML = '';
    };
    // Intentionally exclude showOutline so toggling outline doesn't reset the active stroke progress
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [word.id, currentChar, charIdx, resetNonce, finished, chars.length, finalizeWord]);

  // Toggle outline dynamically on existing writer instance
  const handleToggleOutline = () => {
    const next = !showOutline;
    setShowOutline(next);
    if (next) {
      usedOutlineRef.current = true;
      writerRef.current?.showOutline();
    } else {
      writerRef.current?.hideOutline();
    }
  };

  // Enter key advances after question is finished
  useEffect(() => {
    if (!finished) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finished, onNext]);

  const handleSkip = () => {
    if (finished) return;
    finalizeWord(true, totalMistakesRef.current);
  };

  return (
    <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-7">
      {/* Hidden-Hanzi Prompt: Meaning + Audio */}
      <div className="flex flex-col items-center text-center">
        <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#78716C]">
          Nghe &amp; nhìn nghĩa — viết lại đúng chữ Hán
        </span>

        <p className="mt-4 max-w-xl text-2xl font-bold text-[#1C1917] sm:text-3xl">
          {word.meaningVi}
        </p>
        <p className="mt-1 text-xs text-[#78716C]">
          {word.pos} · HSK {word.level} · Gồm {chars.length} chữ Hán
        </p>

        {/* Audio buttons */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => speakChinese(word.hanzi)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C83E37] px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-[#A9322C]"
          >
            <Volume2 className="h-4 w-4" />
            <span>Nghe phát âm</span>
          </button>
          <button
            type="button"
            onClick={() => speakChinese(word.hanzi, 0.7)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#1C1917] transition hover:border-[#D97706]/50 hover:text-[#B45309]"
          >
            <Turtle className="h-4 w-4" />
            <span>Nghe chậm 0.7x</span>
          </button>
        </div>

        {/* Character Slots Indicator */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {chars.map((ch, idx) => {
            const isDone = idx < completedChars.length;
            const isCurrent = !finished && idx === charIdx;
            return (
              <div
                key={`${word.id}-slot-${idx}`}
                className={`relative flex h-12 w-12 items-center justify-center rounded-xl border-2 text-2xl font-bold transition-all ${
                  isDone
                    ? 'border-[#15803D] bg-[#15803D]/10 text-[#15803D]'
                    : isCurrent
                      ? 'border-[#C83E37] bg-[#C83E37]/[0.06] text-[#C83E37] ring-2 ring-[#C83E37]/20'
                      : 'border-[#E7E5E4] bg-[#FAF8F5] text-[#A8A29E]'
                }`}
              >
                <span className="font-kai">{isDone || finished ? ch : '?'}</span>
                {isDone && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#15803D] text-white">
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Writing Board Area */}
      {!finished && (
        <div className="mt-6 flex flex-col items-center">
          {/* Status bar above board */}
          <div className="mb-3 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-[#57534E]">
            <span>
              Đang viết chữ <strong className="text-[#1C1917]">{charIdx + 1}/{chars.length}</strong>
            </span>
            {strokeProgress && (
              <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 border border-[#E7E5E4]">
                Nét: <strong className="text-[#15803D]">{strokeProgress.done}</strong>/{strokeProgress.total}
              </span>
            )}
            <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 border border-[#E7E5E4]">
              Lệch nét: <strong className={totalMistakes > 0 ? 'text-[#C83E37]' : 'text-[#1C1917]'}>{totalMistakes}</strong>
            </span>
          </div>

          {/* Square 米字格 Writing Box */}
          <div
            className="relative overflow-hidden rounded-2xl border-2 border-[#D6D3D1] bg-[#FAF8F5] shadow-inner select-none touch-none"
            style={{ width: BOARD_SIZE, height: BOARD_SIZE }}
          >
            {/* 米字格 SVG background grid */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <line x1="50" y1="0" x2="50" y2="100" stroke="#E2DCD3" strokeWidth="0.6" strokeDasharray="3 3" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="#E2DCD3" strokeWidth="0.6" strokeDasharray="3 3" />
              <line x1="0" y1="0" x2="100" y2="100" stroke="#ECE6DE" strokeWidth="0.5" strokeDasharray="3 3" />
              <line x1="100" y1="0" x2="0" y2="100" stroke="#ECE6DE" strokeWidth="0.5" strokeDasharray="3 3" />
            </svg>

            {/* HanziWriter target container */}
            <div ref={containerRef} className="relative z-10 h-full w-full cursor-crosshair" />

            {/* Loading Overlay */}
            {isLoadingChar && !loadError && (
              <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-[#FAF8F5]/75 text-xs font-medium text-[#78716C]">
                Đang tải dữ liệu nét viết...
              </div>
            )}

            {/* Error Fallback Overlay */}
            {loadError && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-[#FAF8F5]/95 p-4 text-center">
                <AlertTriangle className="h-7 w-7 text-[#D97706]" />
                <p className="text-xs font-semibold text-[#1C1917]">
                  Không tải được dữ liệu nét cho chữ này
                </p>
                <p className="text-[11px] text-[#78716C]">
                  Kiểm tra kết nối mạng hoặc nhấn &quot;Bỏ qua&quot; để xem đáp án.
                </p>
              </div>
            )}
          </div>

          <p className="mt-2.5 text-center text-xs text-[#78716C]">
            Viết từng nét bằng chuột hoặc ngón tay. Sau 3 lần lệch nét, hệ thống sẽ gợi ý nét tiếp theo.
          </p>

          {/* Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleOutline}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                showOutline
                  ? 'border-[#D97706] bg-[#D97706]/10 text-[#B45309]'
                  : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#D6D3D1] hover:text-[#1C1917]'
              }`}
            >
              {showOutline ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              <span>{showOutline ? 'Ẩn bóng mờ' : 'Hiện bóng mờ gợi ý'}</span>
            </button>

            <button
              type="button"
              onClick={() => setResetNonce((n) => n + 1)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#57534E] transition hover:border-[#D6D3D1] hover:bg-[#FAF8F5] hover:text-[#1C1917]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Viết lại chữ này</span>
            </button>

            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#C83E37] transition hover:border-[#C83E37]/40 hover:bg-[#C83E37]/[0.04]"
            >
              <HelpCircle className="h-4 w-4" />
              <span>Bỏ qua / Xem đáp án</span>
            </button>
          </div>
        </div>
      )}

      {/* Rich Feedback Card */}
      {finished && (
        <FeedbackCard
          word={word}
          isCorrect={isCorrect}
          note={resultNote}
          isLast={isLast}
          onNext={onNext}
        />
      )}
    </div>
  );
}
