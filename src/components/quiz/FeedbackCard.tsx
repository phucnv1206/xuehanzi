import { ArrowRight, CheckCircle2, Volume2, XCircle } from 'lucide-react';
import type { VocabWord } from '../../types';
import { speakChinese } from '../../utils/tts';
import { formatWordBadge } from './quizHelpers';

interface FeedbackCardProps {
  word: VocabWord;
  isCorrect: boolean;
  userAnswerLabel?: string;
  note?: string;
  isLast: boolean;
  onNext: () => void;
}

export default function FeedbackCard({
  word,
  isCorrect,
  userAnswerLabel,
  note,
  isLast,
  onNext,
}: FeedbackCardProps) {
  return (
    <div
      className={`mt-5 rounded-2xl border-2 p-5 transition-all ${
        isCorrect
          ? 'border-[#15803D]/30 bg-[#15803D]/[0.04]'
          : 'border-[#C83E37]/30 bg-[#C83E37]/[0.04]'
      }`}
    >
      {/* Result Header */}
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
              {isCorrect ? 'Chính xác!' : 'Chưa đúng rồi!'}
            </p>
            {userAnswerLabel && !isCorrect && (
              <p className="text-xs text-[#57534E]">
                Bạn đã trả lời: <span className="font-medium text-[#1C1917]">{userAnswerLabel}</span>
              </p>
            )}
            {note && <p className="text-xs text-[#57534E]">{note}</p>}
          </div>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C83E37] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#A9322C] focus:outline-none focus:ring-2 focus:ring-[#C83E37]/40"
        >
          <span>{isLast ? 'Xem kết quả' : 'Câu tiếp theo'}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Full Vocab Detail Card */}
      <div className="mt-4 rounded-xl border border-[#E7E5E4] bg-white p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="font-kai text-3xl font-bold text-[#1C1917]">{word.hanzi}</span>
            <span className="text-base font-semibold text-[#C83E37]">{word.pinyin}</span>
            <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-medium text-[#57534E] border border-[#E7E5E4]">
              {word.pos}
            </span>
            <span className="rounded-full bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-medium text-[#78716C] border border-[#E7E5E4]">
              {formatWordBadge(word)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => speakChinese(word.hanzi)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1.5 text-xs font-medium text-[#1C1917] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
            title="Phát âm từ này"
          >
            <Volume2 className="h-4 w-4" />
            <span>Nghe từ</span>
          </button>
        </div>

        <p className="mt-2 text-sm font-medium text-[#1C1917]">{word.meaningVi}</p>

        {word.example && word.example.hanzi && (
          <div className="mt-3 flex items-start justify-between gap-3 rounded-lg bg-[#FAF8F5] p-3 border border-[#F0ECE6]">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#78716C]">
                Ví dụ
              </p>
              <p className="font-kai text-base text-[#1C1917]">{word.example.hanzi}</p>
              <p className="text-xs text-[#C83E37]/90">{word.example.pinyin}</p>
              <p className="text-xs text-[#57534E]">{word.example.meaningVi}</p>
            </div>
            <button
              type="button"
              onClick={() => speakChinese(word.example.hanzi)}
              className="shrink-0 cursor-pointer rounded-lg p-2 text-[#78716C] transition hover:bg-white hover:text-[#C83E37]"
              title="Nghe câu ví dụ"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <p className="mt-2.5 text-right text-xs text-[#78716C]">
        Nhấn <kbd className="rounded border border-[#D6D3D1] bg-white px-1.5 py-0.5 font-mono text-[11px]">Enter</kbd> để tiếp tục
      </p>
    </div>
  );
}
