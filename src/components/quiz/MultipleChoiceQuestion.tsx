import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Turtle, Volume2, XCircle } from 'lucide-react';
import type { VocabWord } from '../../types';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import FeedbackCard from './FeedbackCard';
import type { WrongAnswerExplanation } from './fillBlankLogic';

interface MultipleChoiceQuestionProps {
  mode: 'hanzi-to-vi' | 'vi-to-hanzi' | 'listening';
  word: VocabWord;
  options: VocabWord[];
  showPinyin: boolean;
  isLast: boolean;
  onAnswer: (isCorrect: boolean, userAnswerLabel: string) => void;
  onNext: () => void;
}

export default function MultipleChoiceQuestion({
  mode,
  word,
  options,
  showPinyin,
  isLast,
  onAnswer,
  onNext,
}: MultipleChoiceQuestionProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isSpeakingSlow, setIsSpeakingSlow] = useState(false);

  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === word.id;

  // Reset state & auto-play audio for listening mode on question change
  useEffect(() => {
    setSelectedId(null);
    setIsSpeakingSlow(false);

    if (mode === 'listening') {
      const timer = window.setTimeout(() => {
        speakChinese(word.hanzi);
      }, 150);
      return () => {
        window.clearTimeout(timer);
        stopSpeaking();
      };
    }

    return () => {
      stopSpeaking();
    };
  }, [word.id, word.hanzi, mode]);

  const handleSelect = useCallback(
    (option: VocabWord) => {
      if (selectedId !== null) return;
      setSelectedId(option.id);
      const correct = option.id === word.id;
      const label =
        mode === 'vi-to-hanzi'
          ? `${option.hanzi} (${option.pinyin})`
          : mode === 'listening'
            ? `${option.hanzi} — ${option.meaningVi}`
            : option.meaningVi;
      onAnswer(correct, label);
    },
    [selectedId, word.id, mode, onAnswer]
  );

  // Keyboard shortcuts: 1-4 to pick option, Enter to go next, R to replay audio
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (!isAnswered) {
        if (e.key >= '1' && e.key <= '4') {
          const idx = Number(e.key) - 1;
          if (options[idx]) {
            e.preventDefault();
            handleSelect(options[idx]);
          }
        } else if ((e.key === 'r' || e.key === 'R') && mode === 'listening') {
          e.preventDefault();
          speakChinese(word.hanzi);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnswered, options, handleSelect, onNext, mode, word.hanzi]);

  const selectedOption = options.find((o) => o.id === selectedId);
  const selectedLabel = selectedOption
    ? mode === 'vi-to-hanzi'
      ? `${selectedOption.hanzi} (${selectedOption.pinyin})`
      : selectedOption.meaningVi
    : undefined;

  const wrongExplanation = useMemo<WrongAnswerExplanation | undefined>(() => {
    if (!isAnswered || isCorrect || !selectedOption) return undefined;

    const samePos = selectedOption.pos.trim() === word.pos.trim();
    const posNote = samePos
      ? ''
      : ` Ngoài ra, từ bạn chọn thuộc từ loại ${selectedOption.pos}, khác với ${word.pos} của từ cần tìm.`;

    let whyWrongVi: string;
    if (mode === 'hanzi-to-vi') {
      whyWrongVi = `Bạn đã chọn nghĩa "${selectedOption.meaningVi}", nhưng đó là nghĩa của 「${selectedOption.hanzi}」 (${selectedOption.pinyin} · ${selectedOption.pos}), không phải của 「${word.hanzi}」.${posNote}`;
    } else if (mode === 'vi-to-hanzi') {
      whyWrongVi = `Từ bạn chọn 「${selectedOption.hanzi}」 (${selectedOption.pinyin} · ${selectedOption.pos}) có nghĩa là "${selectedOption.meaningVi}", không khớp với nghĩa "${word.meaningVi}".${posNote}`;
    } else {
      whyWrongVi = `Âm bạn vừa nghe là 「${word.hanzi}」 (${word.pinyin}), trong khi 「${selectedOption.hanzi}」 đọc là ${selectedOption.pinyin} (${selectedOption.pos}) và có nghĩa là "${selectedOption.meaningVi}".${posNote}`;
    }

    return {
      titleVi: 'Vì sao đáp án bạn chọn chưa đúng?',
      whyWrongVi,
      whyCorrectVi: `Đáp án đúng là 「${word.hanzi}」 (${word.pinyin} · ${word.pos}) — nghĩa là "${word.meaningVi}".`,
    };
  }, [isAnswered, isCorrect, selectedOption, word, mode]);

  return (
    <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-7">
      {/* Prompt Area */}
      <div className="mb-6 flex flex-col items-center text-center">
        {mode === 'hanzi-to-vi' && (
          <>
            <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#78716C] border border-[#E7E5E4]">
              Chọn nghĩa tiếng Việt đúng
            </span>
            <div className="mt-4 flex items-center gap-3">
              <p className="font-kai text-5xl font-bold tracking-wide text-[#1C1917] sm:text-6xl">
                {word.hanzi}
              </p>
              <button
                type="button"
                onClick={() => speakChinese(word.hanzi)}
                className="cursor-pointer rounded-full border border-[#E7E5E4] bg-[#FAF8F5] p-2.5 text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                title="Nghe phát âm"
              >
                <Volume2 className="h-5 w-5" />
              </button>
            </div>
            {(showPinyin || isAnswered) && (
              <p className="mt-2 text-lg font-semibold text-[#C83E37]">{word.pinyin}</p>
            )}
            <p className="mt-1 text-xs text-[#78716C]">
              {word.pos} · HSK {word.level}
            </p>
          </>
        )}

        {mode === 'vi-to-hanzi' && (
          <>
            <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#78716C] border border-[#E7E5E4]">
              Chọn chữ Hán tương ứng
            </span>
            <p className="mt-4 max-w-xl text-2xl font-bold text-[#1C1917] sm:text-3xl">
              {word.meaningVi}
            </p>
            <p className="mt-2 text-xs font-medium text-[#78716C]">
              {word.pos} · HSK {word.level}
            </p>
          </>
        )}

        {mode === 'listening' && (
          <>
            <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-xs font-semibold text-[#78716C] border border-[#E7E5E4]">
              Nghe phát âm và chọn từ đúng
            </span>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsSpeakingSlow(false);
                  speakChinese(word.hanzi);
                }}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#C83E37] px-6 py-4 text-base font-bold text-white shadow-sm transition hover:bg-[#A9322C] active:scale-[0.98]"
              >
                <Volume2 className="h-6 w-6" />
                <span>Nghe lại</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsSpeakingSlow(true);
                  speakChinese(word.hanzi, 0.7);
                }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-2xl border-2 px-5 py-3.5 text-sm font-semibold transition ${
                  isSpeakingSlow
                    ? 'border-[#D97706] bg-[#D97706]/10 text-[#B45309]'
                    : 'border-[#E7E5E4] bg-[#FAF8F5] text-[#1C1917] hover:border-[#D97706]/50'
                }`}
              >
                <Turtle className="h-5 w-5" />
                <span>Nghe chậm (0.7x)</span>
              </button>
            </div>

            <p className="mt-2.5 text-xs text-[#78716C]">
              Phím tắt: nhấn <kbd className="rounded border border-[#D6D3D1] bg-[#FAF8F5] px-1.5 py-0.5 font-mono text-[11px]">R</kbd> để nghe lại
            </p>
          </>
        )}
      </div>

      {/* 4 Answer Options */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((opt, idx) => {
          const isThisSelected = selectedId === opt.id;
          const isThisCorrect = opt.id === word.id;
          const hasChinese = /[\u4e00-\u9fff]/.test(opt.hanzi);

          let cardClass =
            'border-[#E7E5E4] bg-[#FAF8F5]/60 hover:border-[#C83E37]/50 hover:bg-white cursor-pointer';
          if (isAnswered) {
            if (isThisCorrect) {
              cardClass = 'border-[#15803D] bg-[#15803D]/[0.08] cursor-default';
            } else if (isThisSelected && !isThisCorrect) {
              cardClass = 'border-[#C83E37] bg-[#C83E37]/[0.08] cursor-default';
            } else {
              cardClass = 'border-[#E7E5E4] bg-[#FAF8F5]/40 opacity-60 cursor-default';
            }
          }

          return (
            <div
              key={opt.id}
              className={`group relative flex items-stretch rounded-xl border-2 transition-all ${cardClass}`}
            >
              <button
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelect(opt)}
                className={`flex min-w-0 flex-1 items-center gap-3.5 p-4 text-left ${
                  isAnswered ? 'cursor-default' : 'cursor-pointer'
                }`}
              >
                {/* Shortcut Key Number */}
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    isAnswered && isThisCorrect
                      ? 'bg-[#15803D] text-white'
                      : isAnswered && isThisSelected && !isThisCorrect
                        ? 'bg-[#C83E37] text-white'
                        : 'border border-[#D6D3D1] bg-white text-[#57534E] group-hover:border-[#C83E37] group-hover:text-[#C83E37]'
                  }`}
                >
                  {idx + 1}
                </span>

                {/* Option Body */}
                <div className="min-w-0 flex-1">
                  {mode === 'hanzi-to-vi' && (
                    <>
                      <p className="text-base font-semibold text-[#1C1917]">{opt.meaningVi}</p>
                      {isAnswered && (
                        <p className="mt-0.5 text-xs text-[#78716C]">
                          <span className="font-kai text-sm text-[#1C1917]">{opt.hanzi}</span> ·{' '}
                          {opt.pinyin}
                        </p>
                      )}
                    </>
                  )}

                  {mode === 'vi-to-hanzi' && (
                    <>
                      <p className="font-kai text-3xl font-bold text-[#1C1917]">{opt.hanzi}</p>
                      {isAnswered && (
                        <p className="mt-1 text-xs text-[#57534E]">
                          <span className="font-semibold text-[#C83E37]">{opt.pinyin}</span> —{' '}
                          {opt.meaningVi}
                        </p>
                      )}
                    </>
                  )}

                  {mode === 'listening' && (
                    <>
                      <p className="font-kai text-2xl font-bold text-[#1C1917]">{opt.hanzi}</p>
                      <p className="mt-0.5 text-xs text-[#57534E]">{opt.meaningVi}</p>
                      {isAnswered && (
                        <p className="mt-0.5 text-xs font-semibold text-[#C83E37]">{opt.pinyin}</p>
                      )}
                    </>
                  )}
                </div>
              </button>

              {/* Post-answer speaker & status icons */}
              {isAnswered && (hasChinese || isThisCorrect || isThisSelected) && (
                <div className="flex shrink-0 items-center gap-2 pr-4">
                  {hasChinese && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakChinese(opt.hanzi);
                      }}
                      title="Nghe phát âm"
                      aria-label={`Nghe phát âm ${opt.hanzi}`}
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E7E5E4] bg-white text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37] active:scale-95"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  )}
                  {isThisCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#15803D]" />
                  )}
                  {isThisSelected && !isThisCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-[#C83E37]" />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!isAnswered && (
        <p className="mt-4 text-center text-xs text-[#78716C]">
          Mẹo: Nhấn phím <kbd className="rounded border border-[#D6D3D1] bg-[#FAF8F5] px-1.5 py-0.5 font-mono text-[11px]">1</kbd>–
          <kbd className="rounded border border-[#D6D3D1] bg-[#FAF8F5] px-1.5 py-0.5 font-mono text-[11px]">4</kbd> để chọn nhanh đáp án
        </p>
      )}

      {/* Rich Feedback Card */}
      {isAnswered && (
        <FeedbackCard
          word={word}
          isCorrect={isCorrect}
          userAnswerLabel={selectedLabel}
          wrongExplanation={wrongExplanation}
          isLast={isLast}
          onNext={onNext}
        />
      )}
    </div>
  );
}
