import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookText,
  CheckCircle2,
  Circle,
  Volume2,
} from 'lucide-react';
import type { GrammarPoint } from '../../types';
import { useProgressStore } from '../../store/useProgressStore';
import { speakChinese } from '../../utils/tts';

interface LessonGrammarTabProps {
  grammarPoints: GrammarPoint[];
  onPrevStep: () => void;
  onNextStep: () => void;
}

export default function LessonGrammarTab({
  grammarPoints,
  onPrevStep,
  onNextStep,
}: LessonGrammarTabProps) {
  const { isGrammarMastered, toggleGrammarMastered } = useProgressStore();

  const masteredCount = grammarPoints.filter((gp) =>
    isGrammarMastered(gp.id),
  ).length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
            <BookText className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#1C1917]">
              Ngữ pháp trọng điểm ({grammarPoints.length} cấu trúc)
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
              Nắm chắc công thức, tránh lỗi người Việt hay nhầm trước khi đọc
              bài khóa.
            </p>
          </div>
        </div>

        <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#15803D] self-start sm:self-auto">
          Đã nắm vững: {masteredCount}/{grammarPoints.length}
        </div>
      </div>

      {/* Grammar Cards */}
      {grammarPoints.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E7E2DA] p-8 text-center text-stone-500 text-sm">
          Bài học này chưa gắn điểm ngữ pháp riêng.
        </div>
      ) : (
        <div className="space-y-4">
          {grammarPoints.map((gp, idx) => {
            const mastered = isGrammarMastered(gp.id);
            return (
              <article
                key={gp.id}
                className={`bg-white rounded-2xl border transition-colors p-5 space-y-4 ${
                  mastered ? 'border-emerald-200' : 'border-[#E7E2DA]'
                }`}
              >
                {/* Title + Mastered Toggle */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[#F5F1EB] text-[#C83E37] text-xs font-bold">
                        {idx + 1}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-[#1C1917]">
                        {gp.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleGrammarMastered(gp.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer shrink-0 self-start ${
                      mastered
                        ? 'bg-emerald-50 text-[#15803D] border-emerald-200 hover:bg-emerald-100'
                        : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:border-stone-300'
                    }`}
                  >
                    {mastered ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Đã nắm vững</span>
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5" />
                        <span>Đánh dấu đã hiểu</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Pattern Formula */}
                <div className="rounded-xl bg-[#FAF8F5] border-l-4 border-[#C83E37] px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 mb-1">
                    Công thức
                  </p>
                  <p className="text-sm sm:text-base font-bold text-[#1C1917] font-mono">
                    {gp.pattern}
                  </p>
                </div>

                {/* Explanation */}
                <p className="text-sm text-stone-700 leading-relaxed">
                  {gp.explanationVi}
                </p>

                {/* Common Mistake Warning */}
                {gp.notesVi && (
                  <div className="rounded-xl bg-amber-50/80 border border-amber-200 px-4 py-3 flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-amber-900 leading-relaxed">
                      <span className="font-semibold">Lưu ý: </span>
                      {gp.notesVi}
                    </div>
                  </div>
                )}

                {/* Examples */}
                {gp.examples.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                      Ví dụ minh họa
                    </p>
                    <div className="space-y-2">
                      {gp.examples.map((ex, exIdx) => (
                        <div
                          key={exIdx}
                          className="rounded-xl bg-[#FAF8F5] border border-[#E7E2DA]/80 px-3.5 py-2.5 flex items-start justify-between gap-3"
                        >
                          <div className="space-y-0.5">
                            <p className="text-sm sm:text-base font-medium text-[#1C1917]">
                              {ex.hanzi}
                            </p>
                            <p className="text-xs text-[#C83E37]">
                              {ex.pinyin}
                            </p>
                            <p className="text-xs text-stone-600">
                              {ex.meaningVi}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakChinese(ex.hanzi)}
                            title="Nghe ví dụ"
                            className="w-8 h-8 rounded-lg bg-white border border-[#E7E2DA] hover:border-[#C83E37] text-stone-500 hover:text-[#C83E37] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between pt-2">
        <button
          type="button"
          onClick={onPrevStep}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E7E2DA] hover:bg-[#F5F1EB] text-stone-700 text-sm font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại: Từ vựng</span>
        </button>

        <button
          type="button"
          onClick={onNextStep}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <span>Tiếp tục: Bài khóa hội thoại</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
