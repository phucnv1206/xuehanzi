import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookText,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type { AppPage, HskLevel } from '../types';
import { GRAMMAR_POINTS, getGrammarByLevel } from '../data';
import { useProgressStore } from '../store/useProgressStore';
import { speakChinese } from '../utils/tts';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../components/layout/PageTransition';

interface GrammarPageProps {
  onNavigate?: (page: AppPage, wordId?: string) => void;
}

const HSK_LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const LEVEL_BADGE: Record<HskLevel, string> = {
  1: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  2: 'bg-sky-50 text-sky-700 border-sky-200',
  3: 'bg-amber-50 text-amber-700 border-amber-200',
  4: 'bg-rose-50 text-[#C83E37] border-rose-200',
  5: 'bg-violet-50 text-violet-700 border-violet-200',
  6: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  7: 'bg-teal-50 text-teal-700 border-teal-200',
  8: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
  9: 'bg-stone-100 text-stone-800 border-stone-300',
};

export default function GrammarPage({ onNavigate }: GrammarPageProps) {
  const {
    isGrammarMastered,
    toggleGrammarMastered,
    masteredGrammarIds,
    targetHskLevel,
  } = useProgressStore();

  const [selectedLevel, setSelectedLevel] = useState<HskLevel | 'all'>(
    targetHskLevel ?? 'all',
  );
  const prevTargetLevelRef = useRef<HskLevel | null>(targetHskLevel);

  useEffect(() => {
    if (prevTargetLevelRef.current !== targetHskLevel) {
      prevTargetLevelRef.current = targetHskLevel;
      if (targetHskLevel !== null) {
        setSelectedLevel(targetHskLevel);
      }
    }
  }, [targetHskLevel]);
  const [masteryFilter, setMasteryFilter] = useState<
    'all' | 'unmastered' | 'mastered'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');

  const scopePoints = useMemo(() => {
    return selectedLevel === 'all'
      ? GRAMMAR_POINTS
      : getGrammarByLevel(selectedLevel);
  }, [selectedLevel]);

  const filteredPoints = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return scopePoints.filter((gp) => {
      const mastered = isGrammarMastered(gp.id);
      if (masteryFilter === 'mastered' && !mastered) return false;
      if (masteryFilter === 'unmastered' && mastered) return false;
      if (!q) return true;

      if (gp.title.toLowerCase().includes(q)) return true;
      if (gp.pattern.toLowerCase().includes(q)) return true;
      if (gp.explanationVi.toLowerCase().includes(q)) return true;
      if (gp.notesVi && gp.notesVi.toLowerCase().includes(q)) return true;
      if (
        gp.examples.some(
          (ex) =>
            ex.hanzi.includes(q) ||
            ex.pinyin.toLowerCase().includes(q) ||
            ex.meaningVi.toLowerCase().includes(q),
        )
      ) {
        return true;
      }
      return false;
    });
  }, [scopePoints, masteryFilter, searchQuery, isGrammarMastered]);

  const scopeMasteredCount = useMemo(() => {
    return scopePoints.filter((gp) => isGrammarMastered(gp.id)).length;
  }, [scopePoints, isGrammarMastered]);

  const totalMastered = masteredGrammarIds.length;
  const totalCount = GRAMMAR_POINTS.length;
  const scopePct =
    scopePoints.length > 0
      ? Math.round((scopeMasteredCount / scopePoints.length) * 100)
      : 0;

  const filterOrder =
    (selectedLevel === 'all' ? 0 : selectedLevel) * 10 +
    (masteryFilter === 'all' ? 0 : masteryFilter === 'unmastered' ? 1 : 2);
  const listDirection = useTransitionDirection(filterOrder);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 text-[#C83E37] text-xs font-semibold border border-red-100 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tổng hợp chuẩn HSK 3.0 (Cấp 1–9) · AllSet Grammar Wiki</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight">
            Ngữ pháp cốt lõi HSK 1–9
          </h1>
          <p className="mt-1.5 inline-block rounded-xl border border-[#E7E2DA] bg-white/70 px-3 py-1.5 text-sm text-stone-600 leading-relaxed">
            {totalCount} cấu trúc trọng điểm kèm công thức, lỗi người Việt hay
            nhầm và ví dụ có phát âm chuẩn
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <div data-tour="tour-grammar-stats" className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-[#15803D]">
            Đã nắm vững: {totalMastered} / {totalCount}
          </div>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Luyện ghép câu</span>
            </button>
          )}
        </div>
      </div>

      {/* Filters & Progress */}
      <div data-tour="tour-grammar-filters" className="bg-white rounded-2xl border border-[#E7E2DA] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Level Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedLevel('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                selectedLevel === 'all'
                  ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                  : 'bg-[#FAF8F5] text-stone-700 border-[#E7E2DA] hover:bg-stone-100'
              }`}
            >
              Tất cả ({GRAMMAR_POINTS.length})
            </button>
            {HSK_LEVELS.map((lvl) => {
              const count = getGrammarByLevel(lvl).length;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    selectedLevel === lvl
                      ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                      : 'bg-[#FAF8F5] text-stone-700 border-[#E7E2DA] hover:bg-stone-100'
                  }`}
                >
                  HSK {lvl} <span className="opacity-80">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm cấu trúc (VD: 把, 被, 比, 越来越)..."
              className="w-full pl-10 pr-9 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] text-sm text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#C83E37]/25 focus:border-[#C83E37]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Xoá tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Status Filter + Progress Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#F0ECE6]">
          <div className="inline-flex items-center gap-1 bg-[#FAF8F5] p-1 rounded-xl border border-[#E7E2DA] self-start">
            {(
              [
                { value: 'all', label: 'Tất cả' },
                { value: 'unmastered', label: 'Chưa nắm' },
                { value: 'mastered', label: 'Đã nắm vững' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setMasteryFilter(opt.value)}
                className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  masteryFilter === opt.value
                    ? 'bg-white text-[#1C1917] shadow-xs ring-1 ring-[#E7E2DA]'
                    : 'text-stone-500 hover:text-[#1C1917]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-[#15803D] font-semibold">
              Đã nắm: {scopeMasteredCount}/{scopePoints.length} ({scopePct}%)
            </span>
            <span className="text-stone-500">
              Hiển thị: {filteredPoints.length} điểm ngữ pháp
            </span>
          </div>
        </div>

        <div className="h-2 w-full rounded-full bg-[#F0ECE6] overflow-hidden">
          <div
            className="h-full bg-[#15803D] transition-all duration-500"
            style={{ width: `${scopePct}%` }}
          />
        </div>
      </div>

      {/* Grammar Cards */}
      <SubViewTransition
        transitionKey={`${selectedLevel}-${masteryFilter}`}
        direction={listDirection}
      >
        {filteredPoints.length === 0 ? (
        <div data-tour="tour-grammar-list" className="bg-white rounded-2xl border border-[#E7E2DA] p-12 text-center">
          <BookText className="w-10 h-10 text-stone-300 mx-auto mb-3" />
          <p className="text-stone-600 font-medium">
            Không tìm thấy điểm ngữ pháp phù hợp.
          </p>
          <p className="text-xs text-stone-400 mt-1">
            Thử đổi cấp độ HSK hoặc xoá từ khoá tìm kiếm.
          </p>
        </div>
      ) : (
        <div data-tour="tour-grammar-list" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredPoints.map((gp) => {
            const mastered = isGrammarMastered(gp.id);
            return (
              <article
                key={gp.id}
                className={`bg-white rounded-2xl border border-[#E7E2DA] p-5 flex flex-col justify-between gap-4 transition-shadow hover:shadow-sm ${
                  mastered ? 'border-l-4 border-l-[#15803D]' : ''
                }`}
              >
                <div className="space-y-3.5">
                  {/* Card Top Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-md border ${LEVEL_BADGE[gp.level]}`}
                        >
                          HSK {gp.level}
                          {gp.lesson ? ` · Bài ${gp.lesson}` : ''}
                        </span>
                      </div>
                      <h2 className="text-lg font-bold text-[#1C1917] leading-snug">
                        {gp.title}
                      </h2>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleGrammarMastered(gp.id)}
                      className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        mastered
                          ? 'bg-[#15803D] text-white border-[#15803D] shadow-xs'
                          : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:border-[#15803D] hover:text-[#15803D]'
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
                          <span>Đánh dấu đã nắm</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Formula Callout */}
                  <div className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] border-l-4 border-l-[#C83E37]">
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-stone-400 mb-0.5">
                      Công thức
                    </p>
                    <p className="text-sm font-semibold text-[#1C1917] leading-relaxed">
                      {gp.pattern}
                    </p>
                  </div>

                  {/* Explanation */}
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {gp.explanationVi}
                  </p>

                  {/* Notes / Common Mistakes */}
                  {gp.notesVi && (
                    <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs text-amber-950">
                      <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold text-[#B45309]">
                          Lưu ý cho người Việt:{' '}
                        </span>
                        <span className="leading-relaxed">{gp.notesVi}</span>
                      </div>
                    </div>
                  )}

                  {/* Examples */}
                  <div className="space-y-2 pt-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
                      Ví dụ minh hoạ
                    </p>
                    {gp.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] flex items-start justify-between gap-2.5"
                      >
                        <div className="space-y-0.5 min-w-0">
                          <p className="font-kai text-lg text-[#1C1917] leading-snug">
                            {ex.hanzi}
                          </p>
                          <p className="text-xs font-medium text-[#C83E37]">
                            {ex.pinyin}
                          </p>
                          <p className="text-xs text-stone-600">
                            {ex.meaningVi}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakChinese(ex.hanzi, 0.85)}
                          title="Nghe phát âm câu ví dụ"
                          className="shrink-0 w-8 h-8 rounded-lg bg-white hover:bg-red-50 text-stone-500 hover:text-[#C83E37] border border-[#E7E2DA] flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
      </SubViewTransition>
    </div>
  );
}
