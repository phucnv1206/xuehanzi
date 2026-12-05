import { useEffect, useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { ReadingQuestion } from '../../types';

interface ReadingComprehensionProps {
  passageId: string;
  questions: ReadingQuestion[];
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function ReadingComprehension({
  passageId,
  questions,
}: ReadingComprehensionProps) {
  const [selectedMap, setSelectedMap] = useState<Record<number, number>>({});

  // Reset answers whenever switching to a different passage
  useEffect(() => {
    setSelectedMap({});
  }, [passageId]);

  if (questions.length === 0) return null;

  const answeredCount = Object.keys(selectedMap).length;
  const correctCount = questions.reduce((acc, q, idx) => {
    return acc + (selectedMap[idx] === q.correctIndex ? 1 : 0);
  }, 0);
  const allAnswered = answeredCount === questions.length;

  const handleSelect = (qIdx: number, optIdx: number) => {
    if (selectedMap[qIdx] !== undefined) return;
    setSelectedMap((prev) => ({ ...prev, [qIdx]: optIdx }));
  };

  return (
    <section className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#C83E37]/10 text-[#C83E37]">
            <HelpCircle className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#1C1917]">
              Câu hỏi đọc hiểu ({questions.length} câu)
            </h2>
            <p className="text-xs text-[#78716C]">
              Kiểm tra nhanh mức độ nắm bắt nội dung bài đọc vừa rồi.
            </p>
          </div>
        </div>

        {answeredCount > 0 && (
          <div className="flex items-center gap-2.5">
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                allAnswered && correctCount === questions.length
                  ? 'bg-[#15803D]/15 text-[#15803D]'
                  : 'bg-[#FAF8F5] text-[#1C1917] border border-[#E7E5E4]'
              }`}
            >
              Đúng {correctCount} / {questions.length}
            </span>
            <button
              type="button"
              onClick={() => setSelectedMap({})}
              className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-1 text-xs font-semibold text-[#57534E] transition hover:text-[#C83E37]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Làm lại</span>
            </button>
          </div>
        )}
      </div>

      <div className="space-y-5">
        {questions.map((q, qIdx) => {
          const picked = selectedMap[qIdx];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={`${passageId}-q-${qIdx}`}
              className="rounded-xl border border-[#F0ECE6] bg-[#FAF8F5]/70 p-4"
            >
              <p className="text-sm font-bold text-[#1C1917]">
                <span className="mr-2 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#C83E37] text-[11px] font-bold text-white">
                  {qIdx + 1}
                </span>
                {q.questionVi}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isThisPicked = picked === optIdx;
                  const isThisCorrect = optIdx === q.correctIndex;
                  const letter = OPTION_LETTERS[optIdx] ?? String(optIdx + 1);

                  let btnStyle =
                    'border-[#E7E5E4] bg-white hover:border-[#C83E37]/50 cursor-pointer';
                  if (isAnswered) {
                    if (isThisCorrect) {
                      btnStyle = 'border-[#15803D] bg-[#15803D]/[0.08] cursor-default';
                    } else if (isThisPicked && !isThisCorrect) {
                      btnStyle = 'border-[#C83E37] bg-[#C83E37]/[0.08] cursor-default';
                    } else {
                      btnStyle = 'border-[#E7E5E4] bg-white/60 opacity-60 cursor-default';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelect(qIdx, optIdx)}
                      className={`flex items-center gap-2.5 rounded-xl border-2 px-3.5 py-2.5 text-left text-sm transition ${btnStyle}`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-bold ${
                          isAnswered && isThisCorrect
                            ? 'bg-[#15803D] text-white'
                            : isAnswered && isThisPicked && !isThisCorrect
                              ? 'bg-[#C83E37] text-white'
                              : 'border border-[#D6D3D1] bg-[#FAF8F5] text-[#57534E]'
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="flex-1 font-medium text-[#1C1917]">{opt}</span>
                      {isAnswered && isThisCorrect && (
                        <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#15803D]" />
                      )}
                      {isAnswered && isThisPicked && !isThisCorrect && (
                        <XCircle className="h-4.5 w-4.5 shrink-0 text-[#C83E37]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`mt-3 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                    isCorrect
                      ? 'border-[#15803D]/25 bg-[#15803D]/[0.05] text-[#15803D]'
                      : 'border-[#C83E37]/25 bg-[#C83E37]/[0.05] text-[#C83E37]'
                  }`}
                >
                  <strong className="mr-1.5">{isCorrect ? 'Chính xác!' : 'Chưa đúng.'}</strong>
                  <span className="text-[#1C1917]">{q.explanationVi}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
