import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Volume2, XCircle } from 'lucide-react';
import type { VocabWord } from '../../types';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import FeedbackCard from './FeedbackCard';
import { explainFillBlankChoice, type WrongAnswerExplanation } from './fillBlankLogic';
import { buildClozeSentence } from './quizHelpers';

interface FillBlankQuestionProps {
  word: VocabWord;
  options: VocabWord[];
  showPinyin: boolean;
  isLast: boolean;
  onAnswer: (isCorrect: boolean, userAnswerLabel: string) => void;
  onNext: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function FillBlankQuestion({
  word,
  options,
  showPinyin,
  isLast,
  onAnswer,
  onNext,
}: FillBlankQuestionProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showTranslationHint, setShowTranslationHint] = useState(false);

  const isAnswered = selectedId !== null;
  const isCorrect = selectedId === word.id;

  const cloze = useMemo(
    () => buildClozeSentence(word.example?.hanzi ?? '', word.hanzi),
    [word.example?.hanzi, word.hanzi]
  );

  // Reset state on question change
  useEffect(() => {
    setSelectedId(null);
    setShowTranslationHint(false);
    return () => {
      stopSpeaking();
    };
  }, [word.id]);

  const handleSelect = useCallback(
    (option: VocabWord) => {
      if (selectedId !== null) return;
      setSelectedId(option.id);
      const correct = option.id === word.id;
      onAnswer(correct, `${option.hanzi} (${option.pinyin}) — ${option.meaningVi}`);
    },
    [selectedId, word.id, onAnswer]
  );

  // Keyboard shortcuts: 1-4 or A-D to select option, Enter to go next
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (!isAnswered) {
        const keyUpper = e.key.toUpperCase();
        let idx = -1;
        if (e.key >= '1' && e.key <= '4') {
          idx = Number(e.key) - 1;
        } else {
          idx = OPTION_LETTERS.indexOf(keyUpper as (typeof OPTION_LETTERS)[number]);
        }

        if (idx >= 0 && options[idx]) {
          e.preventDefault();
          handleSelect(options[idx]);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnswered, options, handleSelect, onNext]);

  const selectedOption = options.find((o) => o.id === selectedId);
  const selectedLabel = selectedOption
    ? `${selectedOption.hanzi} (${selectedOption.pinyin})`
    : undefined;

  const wrongExplanation = useMemo<WrongAnswerExplanation | undefined>(() => {
    if (!isAnswered || isCorrect || !selectedOption) return undefined;
    return explainFillBlankChoice(word, selectedOption, cloze);
  }, [isAnswered, isCorrect, selectedOption, word, cloze]);

  return (
    <div className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-7">
      {/* Header Badge & Prompt Sentence */}
      <div className="flex flex-col items-center text-center">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-full bg-[#C83E37]/10 px-3 py-1 text-xs font-bold text-[#C83E37]">
            Đọc hiểu HSK {word.level} · Điền từ vào chỗ trống
          </span>
          {isAnswered && (
            <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#78716C]">
              Từ loại: {word.pos}
            </span>
          )}
        </div>

        {/* Cloze Sentence Box */}
        <div className="mt-5 w-full max-w-2xl rounded-2xl border border-[#EAE4DC] bg-[#FAF8F5] px-5 py-6 sm:px-7">
          <p className="font-kai text-2xl leading-relaxed font-semibold text-[#1C1917] sm:text-3xl sm:leading-relaxed">
            {cloze ? (
              <>
                <span>{cloze.before}</span>
                {isAnswered ? (
                  <span className="mx-1 inline-block rounded-lg border-2 border-[#15803D] bg-[#15803D]/10 px-2.5 py-0.5 font-bold text-[#15803D]">
                    {cloze.matched}
                  </span>
                ) : (
                  <span className="mx-1.5 inline-block rounded-lg border-b-2 border-dashed border-[#C83E37] bg-white px-3 py-0.5 text-xl font-bold text-[#C83E37] sm:text-2xl">
                    （ ____ ）
                  </span>
                )}
                <span>{cloze.after}</span>
              </>
            ) : (
              <span>{word.example?.hanzi}</span>
            )}
          </p>

          {/* Revealed full sentence Pinyin + translation + audio AFTER answering */}
          {isAnswered && (
            <div className="mt-4 space-y-1 border-t border-[#E7E5E4] pt-3.5 text-center">
              <p className="text-sm font-medium text-[#C83E37]">{word.example.pinyin}</p>
              <p className="text-sm text-[#57534E]">{word.example.meaningVi}</p>
              <div className="pt-1.5">
                <button
                  type="button"
                  onClick={() => speakChinese(word.example.hanzi)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                >
                  <Volume2 className="h-4 w-4 text-[#C83E37]" />
                  <span>Nghe cả câu</span>
                </button>
              </div>
            </div>
          )}

          {/* Optional Vietnamese Hint BEFORE answering */}
          {!isAnswered && (
            <div className="mt-4 flex flex-col items-center">
              <button
                type="button"
                onClick={() => setShowTranslationHint((v) => !v)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  showTranslationHint
                    ? 'border-[#D97706]/40 bg-[#D97706]/10 text-[#B45309]'
                    : 'border-[#E7E5E4] bg-white text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#1C1917]'
                }`}
              >
                {showTranslationHint ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
                <span>{showTranslationHint ? 'Ẩn gợi ý dịch' : 'Hiện gợi ý dịch'}</span>
              </button>

              {showTranslationHint && (
                <p className="mt-2.5 text-sm italic text-[#57534E]">
                  &ldquo;{word.example.meaningVi}&rdquo;
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 4 HSK Options (A, B, C, D) */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {options.map((opt, idx) => {
          const isThisSelected = selectedId === opt.id;
          const isThisCorrect = opt.id === word.id;
          const letter = OPTION_LETTERS[idx] ?? String(idx + 1);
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
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                    isAnswered && isThisCorrect
                      ? 'bg-[#15803D] text-white'
                      : isAnswered && isThisSelected && !isThisCorrect
                        ? 'bg-[#C83E37] text-white'
                        : 'border border-[#D6D3D1] bg-white text-[#57534E] group-hover:border-[#C83E37] group-hover:text-[#C83E37]'
                  }`}
                >
                  {letter}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-kai text-2xl font-bold text-[#1C1917] sm:text-3xl">
                      {opt.hanzi}
                    </span>
                    {(showPinyin || isAnswered) && (
                      <span className="text-xs font-semibold text-[#C83E37]">{opt.pinyin}</span>
                    )}
                  </div>
                  {isAnswered && (
                    <p className="mt-1 text-xs text-[#57534E]">
                      {opt.meaningVi} · <span className="text-[#78716C]">{opt.pos}</span>
                    </p>
                  )}
                </div>
              </button>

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
          Mẹo: Nhấn phím <kbd className="rounded border border-[#D6D3D1] bg-[#FAF8F5] px-1.5 py-0.5 font-mono text-[11px]">A</kbd>–
          <kbd className="rounded border border-[#D6D3D1] bg-[#FAF8F5] px-1.5 py-0.5 font-mono text-[11px]">D</kbd> hoặc{' '}
          <kbd className="rounded border border-[#D6D3D1] bg-[#FAF8F5] px-1.5 py-0.5 font-mono text-[11px]">1</kbd>–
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
