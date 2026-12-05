import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Delete,
  Eye,
  EyeOff,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Turtle,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { SentenceOrderItem } from '../../types';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import { shuffleArray } from './quizHelpers';

interface SentenceOrderQuestionProps {
  item: SentenceOrderItem;
  isLast: boolean;
  onAnswer: (isCorrect: boolean, userSentence: string) => void;
  onNext: () => void;
}

interface ChipToken {
  uid: number;
  text: string;
}

const END_PUNCT_REGEX = /[。？！.?!]+$/;

function normalizeSentenceCompare(text: string): string {
  return text.replace(/[\s。？！，、,.?!；;：:]/g, '');
}

/**
 * Strip sentence-final punctuation from the last chunk so it doesn't give away
 * which chip belongs at the end, and display that punctuation at the end of the answer slot.
 */
function prepareTokens(chunks: readonly string[]): {
  tokens: ChipToken[];
  trailingPunct: string;
  fullCorrectSentence: string;
} {
  let trailingPunct = '';
  const cleanedTexts: string[] = [];

  chunks.forEach((chunk, idx) => {
    const trimmed = chunk.trim();
    if (!trimmed) return;

    if (idx === chunks.length - 1) {
      const match = trimmed.match(END_PUNCT_REGEX);
      if (match) {
        trailingPunct = match[0];
        const withoutPunct = trimmed.slice(0, trimmed.length - trailingPunct.length).trim();
        if (withoutPunct.length > 0) {
          cleanedTexts.push(withoutPunct);
        }
        return;
      }
    }
    cleanedTexts.push(trimmed);
  });

  const tokens: ChipToken[] = cleanedTexts.map((text, uid) => ({ uid, text }));
  const fullCorrectSentence = chunks.join('');
  return { tokens, trailingPunct, fullCorrectSentence };
}

function scrambleTokens(tokens: readonly ChipToken[]): ChipToken[] {
  if (tokens.length <= 1) return [...tokens];
  const targetNormalized = normalizeSentenceCompare(tokens.map((t) => t.text).join(''));

  for (let attempt = 0; attempt < 12; attempt++) {
    const shuffled = shuffleArray(tokens);
    const candidateNormalized = normalizeSentenceCompare(shuffled.map((t) => t.text).join(''));
    if (candidateNormalized !== targetNormalized) {
      return shuffled;
    }
  }

  // Deterministic swap fallback
  const fallback = [...tokens];
  [fallback[0], fallback[1]] = [fallback[1], fallback[0]];
  return fallback;
}

export default function SentenceOrderQuestion({
  item,
  isLast,
  onAnswer,
  onNext,
}: SentenceOrderQuestionProps) {
  const { tokens, trailingPunct, fullCorrectSentence } = useMemo(
    () => prepareTokens(item.chunks),
    [item.chunks]
  );

  const [bank, setBank] = useState<ChipToken[]>([]);
  const [placed, setPlaced] = useState<ChipToken[]>([]);
  const [showMeaningHint, setShowMeaningHint] = useState(false);
  const [showPinyinHint, setShowPinyinHint] = useState(false);
  const [showGrammarHint, setShowGrammarHint] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [userSentenceDisplay, setUserSentenceDisplay] = useState('');

  // Reset and scramble whenever sentence item changes
  useEffect(() => {
    setBank(scrambleTokens(tokens));
    setPlaced([]);
    setShowMeaningHint(false);
    setShowPinyinHint(false);
    setShowGrammarHint(false);
    setSubmitted(false);
    setIsCorrect(false);
    setUserSentenceDisplay('');
    return () => {
      stopSpeaking();
    };
  }, [item.id, tokens]);

  const handlePickFromBank = (chip: ChipToken) => {
    if (submitted) return;
    setBank((prev) => prev.filter((c) => c.uid !== chip.uid));
    setPlaced((prev) => [...prev, chip]);
  };

  const handleRemoveFromPlaced = (chip: ChipToken) => {
    if (submitted) return;
    setPlaced((prev) => prev.filter((c) => c.uid !== chip.uid));
    setBank((prev) => [...prev, chip]);
  };

  const handleUndoLast = useCallback(() => {
    if (submitted) return;
    setPlaced((prev) => {
      if (prev.length === 0) return prev;
      const last = prev[prev.length - 1];
      setBank((b) => [...b, last]);
      return prev.slice(0, -1);
    });
  }, [submitted]);

  const handleClearAll = () => {
    if (submitted || placed.length === 0) return;
    setBank((prev) => [...prev, ...placed]);
    setPlaced([]);
  };

  const allPlaced = bank.length === 0 && placed.length > 0;

  const handleSubmit = useCallback(() => {
    if (submitted || !allPlaced) return;
    const assembled = placed.map((c) => c.text).join('') + trailingPunct;
    const correct =
      normalizeSentenceCompare(assembled) === normalizeSentenceCompare(fullCorrectSentence);
    setSubmitted(true);
    setIsCorrect(correct);
    setUserSentenceDisplay(assembled);
    onAnswer(correct, assembled);
  }, [submitted, allPlaced, placed, trailingPunct, fullCorrectSentence, onAnswer]);

  const handleSkip = () => {
    if (submitted) return;
    setSubmitted(true);
    setIsCorrect(false);
    setUserSentenceDisplay('(Bỏ qua)');
    onAnswer(false, '(Bỏ qua)');
  };

  // Keyboard shortcuts: Enter submits when ready (or advances after submit), Backspace undoes last chip
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (!submitted) {
        if (e.key === 'Enter' && allPlaced) {
          e.preventDefault();
          handleSubmit();
        } else if (e.key === 'Backspace' && placed.length > 0) {
          e.preventDefault();
          handleUndoLast();
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [submitted, allPlaced, placed.length, handleSubmit, handleUndoLast, onNext]);

  return (
    <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-7">
      {/* Header */}
      <div className="flex flex-col items-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full bg-[#C83E37]/10 px-3 py-1 text-xs font-bold text-[#C83E37]">
            Sắp xếp câu · 连词成句 (HSK {item.level})
          </span>
          <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#78716C]">
            {tokens.length} mảnh từ
          </span>
        </div>

        <p className="mt-3 text-sm text-[#57534E]">
          Nhấn lần lượt các mảnh từ bên dưới để ghép thành câu tiếng Trung đúng trật tự ngữ pháp.
        </p>

        {/* Optional Hint Toggles (before submission) */}
        {!submitted && (
          <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setShowMeaningHint((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                showMeaningHint
                  ? 'border-[#D97706]/40 bg-[#D97706]/10 text-[#B45309]'
                  : 'border-[#E7E5E4] bg-[#FAF8F5] text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#1C1917]'
              }`}
            >
              {showMeaningHint ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{showMeaningHint ? 'Ẩn nghĩa tiếng Việt' : 'Gợi ý nghĩa'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPinyinHint((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                showPinyinHint
                  ? 'border-[#D97706]/40 bg-[#D97706]/10 text-[#B45309]'
                  : 'border-[#E7E5E4] bg-[#FAF8F5] text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#1C1917]'
              }`}
            >
              {showPinyinHint ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{showPinyinHint ? 'Ẩn Pinyin' : 'Gợi ý Pinyin'}</span>
            </button>

            {item.grammarHintVi && (
              <button
                type="button"
                onClick={() => setShowGrammarHint((v) => !v)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  showGrammarHint
                    ? 'border-[#D97706]/40 bg-[#D97706]/10 text-[#B45309]'
                    : 'border-[#E7E5E4] bg-[#FAF8F5] text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#1C1917]'
                }`}
              >
                <Lightbulb className="h-3.5 w-3.5" />
                <span>{showGrammarHint ? 'Ẩn gợi ý ngữ pháp' : 'Gợi ý ngữ pháp'}</span>
              </button>
            )}
          </div>
        )}

        {/* Active Hints Display */}
        {!submitted && (showMeaningHint || showPinyinHint || (showGrammarHint && item.grammarHintVi)) && (
          <div className="mt-3 w-full max-w-xl space-y-1 rounded-xl border border-[#D97706]/25 bg-[#D97706]/[0.05] px-4 py-2.5 text-center">
            {showMeaningHint && (
              <p className="text-sm font-medium text-[#1C1917]">
                <span className="text-xs font-semibold text-[#B45309]">Nghĩa: </span>
                {item.meaningVi}
              </p>
            )}
            {showPinyinHint && (
              <p className="text-xs font-medium text-[#C83E37]">{item.pinyin}</p>
            )}
            {showGrammarHint && item.grammarHintVi && (
              <p className="text-xs text-[#57534E]">
                <span className="font-semibold text-[#B45309]">Ngữ pháp: </span>
                {item.grammarHintVi}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Assembled Sentence Answer Zone */}
      <div className="mx-auto mt-6 max-w-2xl">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#78716C]">
          <span>Câu bạn ghép ({placed.length}/{tokens.length})</span>
          {!submitted && placed.length > 0 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleUndoLast}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[#57534E] transition hover:bg-[#FAF8F5] hover:text-[#1C1917]"
                title="Bỏ mảnh cuối cùng (Backspace)"
              >
                <Delete className="h-3.5 w-3.5" />
                <span>Lùi lại</span>
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[#C83E37] transition hover:bg-[#C83E37]/[0.06]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Xoá hết</span>
              </button>
            </div>
          )}
        </div>

        <div
          className={`flex min-h-[84px] flex-wrap items-center gap-2 rounded-2xl border-2 p-4 transition-all ${
            submitted
              ? isCorrect
                ? 'border-[#15803D] bg-[#15803D]/[0.05]'
                : 'border-[#C83E37] bg-[#C83E37]/[0.05]'
              : 'border-dashed border-[#D6D3D1] bg-[#FAF8F5]'
          }`}
        >
          {placed.length === 0 ? (
            <span className="w-full text-center text-sm text-[#A8A29E]">
              Nhấn vào các mảnh từ bên dưới theo đúng thứ tự câu...
            </span>
          ) : (
            <>
              {placed.map((chip, idx) => (
                <button
                  key={chip.uid}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleRemoveFromPlaced(chip)}
                  title={submitted ? undefined : 'Nhấn để bỏ mảnh này khỏi câu'}
                  className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3.5 py-2 font-kai text-xl font-bold transition-all sm:text-2xl ${
                    submitted
                      ? isCorrect
                        ? 'border-[#15803D]/40 bg-white text-[#15803D] cursor-default'
                        : 'border-[#C83E37]/40 bg-white text-[#C83E37] cursor-default'
                      : 'cursor-pointer border-[#C83E37] bg-white text-[#1C1917] shadow-xs hover:bg-[#C83E37]/[0.06]'
                  }`}
                >
                  <span className="font-sans text-[10px] font-bold text-[#A8A29E]">
                    {idx + 1}
                  </span>
                  <span>{chip.text}</span>
                </button>
              ))}
              {trailingPunct && (
                <span className="font-kai text-2xl font-bold text-[#78716C] select-none">
                  {trailingPunct}
                </span>
              )}
            </>
          )}
        </div>
      </div>

      {/* Scrambled Word Bank */}
      {!submitted && (
        <div className="mx-auto mt-5 max-w-2xl">
          <p className="mb-2 text-xs font-semibold text-[#78716C]">Các mảnh từ cần sắp xếp</p>
          <div className="flex min-h-[72px] flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-[#E7E5E4] bg-white p-4">
            {bank.length === 0 ? (
              <span className="text-xs font-medium text-[#15803D]">
                Đã chọn đủ tất cả các mảnh — nhấn &quot;Kiểm tra&quot; để nộp bài!
              </span>
            ) : (
              bank.map((chip) => (
                <button
                  key={chip.uid}
                  type="button"
                  onClick={() => handlePickFromBank(chip)}
                  className="cursor-pointer rounded-xl border-2 border-[#E7E5E4] bg-[#FAF8F5] px-4 py-2.5 font-kai text-xl font-bold text-[#1C1917] shadow-2xs transition hover:-translate-y-0.5 hover:border-[#C83E37] hover:bg-white hover:shadow-xs active:translate-y-0 sm:text-2xl"
                >
                  {chip.text}
                </button>
              ))
            )}
          </div>

          {/* Submit / Skip Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              disabled={!allPlaced}
              onClick={handleSubmit}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C83E37] px-6 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#A9322C] disabled:cursor-not-allowed disabled:bg-[#D6D3D1] disabled:text-[#78716C]"
            >
              <Check className="h-4 w-4" />
              <span>Kiểm tra (Enter)</span>
            </button>

            <button
              type="button"
              onClick={handleSkip}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-4 py-2.5 text-sm font-medium text-[#57534E] transition hover:border-[#D6D3D1] hover:bg-[#FAF8F5] hover:text-[#1C1917]"
            >
              <HelpCircle className="h-4 w-4" />
              <span>Không biết / Xem đáp án</span>
            </button>
          </div>
        </div>
      )}

      {/* Post-Submission Rich Feedback */}
      {submitted && (
        <div
          className={`mt-6 rounded-2xl border-2 p-5 transition-all ${
            isCorrect
              ? 'border-[#15803D]/30 bg-[#15803D]/[0.04]'
              : 'border-[#C83E37]/30 bg-[#C83E37]/[0.04]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {isCorrect ? (
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#15803D]" />
              ) : (
                <XCircle className="h-6 w-6 shrink-0 text-[#C83E37]" />
              )}
              <div>
                <p
                  className={`text-base font-bold ${
                    isCorrect ? 'text-[#15803D]' : 'text-[#C83E37]'
                  }`}
                >
                  {isCorrect ? 'Chính xác! Trật tự câu hoàn hảo!' : 'Chưa đúng thứ tự rồi!'}
                </p>
                {!isCorrect && userSentenceDisplay && (
                  <p className="text-xs text-[#57534E]">
                    Câu bạn ghép:{' '}
                    <span className="font-kai text-sm font-semibold text-[#1C1917]">
                      {userSentenceDisplay}
                    </span>
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onNext}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C83E37] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A9322C]"
            >
              <span>{isLast ? 'Xem kết quả' : 'Câu tiếp theo'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Correct Sentence Detail Card */}
          <div className="mt-4 rounded-xl border border-[#E7E5E4] bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#78716C]">
                  Đáp án chuẩn (HSK {item.level})
                </p>
                <p className="font-kai text-2xl font-bold text-[#1C1917] sm:text-3xl">
                  {fullCorrectSentence}
                </p>
                <p className="text-sm font-semibold text-[#C83E37]">{item.pinyin}</p>
                <p className="text-sm text-[#1C1917]">{item.meaningVi}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => speakChinese(fullCorrectSentence)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#1C1917] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                >
                  <Volume2 className="h-4 w-4 text-[#C83E37]" />
                  <span>Nghe câu</span>
                </button>
                <button
                  type="button"
                  onClick={() => speakChinese(fullCorrectSentence, 0.7)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-medium text-[#57534E] transition hover:border-[#D97706]/50 hover:text-[#B45309]"
                  title="Nghe chậm 0.7x"
                >
                  <Turtle className="h-4 w-4" />
                  <span>0.7x</span>
                </button>
              </div>
            </div>

            {item.grammarHintVi && (
              <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#D97706]/20 bg-[#D97706]/[0.05] p-3 text-xs text-[#57534E]">
                <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]" />
                <div>
                  <span className="font-bold text-[#B45309]">Điểm ngữ pháp cần nhớ: </span>
                  <span className="text-[#1C1917]">{item.grammarHintVi}</span>
                </div>
              </div>
            )}
          </div>

          <p className="mt-2.5 text-right text-xs text-[#78716C]">
            Nhấn <kbd className="rounded border border-[#D6D3D1] bg-white px-1.5 py-0.5 font-mono text-[11px]">Enter</kbd> để tiếp tục
          </p>
        </div>
      )}
    </div>
  );
}
