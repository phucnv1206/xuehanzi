import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, HelpCircle, Volume2 } from 'lucide-react';
import type { VocabWord } from '../../types';
import { matchPinyin, numberedToToneMarks } from '../../utils/pinyin';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import FeedbackCard from './FeedbackCard';

interface PinyinInputQuestionProps {
  word: VocabWord;
  strictTones: boolean;
  isLast: boolean;
  onAnswer: (isCorrect: boolean, userAnswerLabel: string) => void;
  onNext: () => void;
}

export default function PinyinInputQuestion({
  word,
  strictTones,
  isLast,
  onAnswer,
  onNext,
}: PinyinInputQuestionProps) {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [submittedLabel, setSubmittedLabel] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setInput('');
    setSubmitted(false);
    setIsCorrect(false);
    setSubmittedLabel('');
    const t = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
    return () => {
      window.clearTimeout(t);
      stopSpeaking();
    };
  }, [word.id]);

  // Press Enter to move to next question AFTER answer has been submitted
  useEffect(() => {
    if (!submitted) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [submitted, onNext]);

  const trimmed = input.trim();
  const hasToneNumbers = /[1-5]/.test(trimmed);
  const tonePreview = hasToneNumbers ? numberedToToneMarks(trimmed) : '';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitted || !trimmed) return;

    const correct = matchPinyin(trimmed, word.pinyin, strictTones);
    const displayAns = tonePreview && tonePreview !== trimmed ? `${trimmed} (${tonePreview})` : trimmed;
    setSubmitted(true);
    setIsCorrect(correct);
    setSubmittedLabel(displayAns);
    inputRef.current?.blur();
    onAnswer(correct, displayAns);
  };

  const handleSkip = () => {
    if (submitted) return;
    setSubmitted(true);
    setIsCorrect(false);
    setSubmittedLabel('(Bỏ qua)');
    onAnswer(false, '(Bỏ qua)');
  };

  return (
    <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-7">
      {/* Word Prompt */}
      <div className="flex flex-col items-center text-center">
        <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#78716C]">
          Nhập Pinyin của từ sau
        </span>

        <div className="mt-4 flex items-center gap-3">
          <p className="font-kai text-5xl font-bold tracking-wide text-[#1C1917] sm:text-6xl">
            {word.hanzi}
          </p>
          <button
            type="button"
            onClick={() => speakChinese(word.hanzi)}
            className="cursor-pointer rounded-full border border-[#E7E5E4] bg-[#FAF8F5] p-2.5 text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
            title="Nghe phát âm gợi ý"
          >
            <Volume2 className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-3 text-lg font-semibold text-[#1C1917]">{word.meaningVi}</p>
        <p className="mt-1 text-xs text-[#78716C]">
          {word.pos} · HSK {word.level}
        </p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="mx-auto mt-6 max-w-lg space-y-3">
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={input}
            disabled={submitted}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              strictTones
                ? 'Nhập Pinyin kèm thanh điệu (vd: ni3 hao3 hoặc nǐ hǎo)...'
                : 'Nhập Pinyin (vd: ni3 hao3, nǐ hǎo hoặc ni hao)...'
            }
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className={`w-full rounded-xl border-2 px-4 py-3.5 text-center text-lg font-semibold tracking-wide transition focus:outline-none ${
              submitted
                ? isCorrect
                  ? 'border-[#15803D] bg-[#15803D]/[0.06] text-[#15803D]'
                  : 'border-[#C83E37] bg-[#C83E37]/[0.06] text-[#C83E37]'
                : 'border-[#D6D3D1] bg-[#FAF8F5] text-[#1C1917] focus:border-[#C83E37] focus:bg-white focus:ring-2 focus:ring-[#C83E37]/15'
            }`}
          />
        </div>

        {/* Live Tone Preview when typing numbers like ni3 hao3 */}
        {!submitted && tonePreview && (
          <div className="flex items-center justify-center gap-2 text-xs text-[#57534E]">
            <span>Chuyển thanh điệu:</span>
            <span className="rounded-md bg-[#FAF8F5] px-2 py-0.5 font-semibold text-[#C83E37] border border-[#E7E5E4]">
              {tonePreview}
            </span>
          </div>
        )}

        {/* Mode Hint */}
        {!submitted && (
          <p className="text-center text-xs text-[#78716C]">
            {strictTones
              ? 'Chế độ chặt: yêu cầu đúng thanh điệu (có thể gõ số 1–4 sau âm tiết, vd: zhong1 guo2).'
              : 'Chế độ linh hoạt: chấp nhận có dấu, gõ số thanh điệu (ni3 hao3) hoặc không dấu.'}
          </p>
        )}

        {/* Action Buttons */}
        {!submitted && (
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="submit"
              disabled={!trimmed}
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
        )}
      </form>

      {/* Feedback Card */}
      {submitted && (
        <FeedbackCard
          word={word}
          isCorrect={isCorrect}
          userAnswerLabel={submittedLabel}
          note={
            isCorrect
              ? `Đáp án chuẩn: ${word.pinyin}`
              : `Đáp án đúng là: ${word.pinyin}`
          }
          isLast={isLast}
          onNext={onNext}
        />
      )}
    </div>
  );
}
