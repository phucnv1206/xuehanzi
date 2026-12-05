import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  HelpCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import type { HskLevel, ReadingPassage } from '../../types';

export type ReadStatusFilter = 'all' | 'unread' | 'read';
export type ReadingStandardFilter = 'all' | '2.0' | '3.0';

interface ReadingLibraryProps {
  passages: readonly ReadingPassage[];
  readPassageIds: readonly string[];
  isPassageRead: (id: string) => boolean;
  standardFilter: ReadingStandardFilter;
  levelFilter: HskLevel | 'all';
  categoryFilter: string;
  readFilter: ReadStatusFilter;
  searchQuery: string;
  onChangeStandardFilter: (std: ReadingStandardFilter) => void;
  onChangeLevelFilter: (lvl: HskLevel | 'all') => void;
  onChangeCategoryFilter: (cat: string) => void;
  onChangeReadFilter: (status: ReadStatusFilter) => void;
  onChangeSearchQuery: (q: string) => void;
  onOpenPassage: (passageId: string) => void;
}

const CANONICAL_CATEGORIES = [
  'Đời sống',
  'Ẩm thực',
  'Hội thoại',
  'Công sở',
  'Du lịch',
  'Văn hóa',
  'Công nghệ',
  'Sức khỏe',
  'Giáo dục',
  'Kinh doanh',
  'Môi trường',
  'Thể thao',
];

const HSK_LEVELS: HskLevel[] = [1, 2, 3, 4];
const PAGE_SIZE = 18;

function getPassageStandard(p: ReadingPassage): '2.0' | '3.0' {
  return p.standard ?? '2.0';
}

export default function ReadingLibrary({
  passages,
  readPassageIds,
  isPassageRead,
  standardFilter,
  levelFilter,
  categoryFilter,
  readFilter,
  searchQuery,
  onChangeStandardFilter,
  onChangeLevelFilter,
  onChangeCategoryFilter,
  onChangeReadFilter,
  onChangeSearchQuery,
  onOpenPassage,
}: ReadingLibraryProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalCount = passages.length;
  const readSet = useMemo(() => new Set(readPassageIds), [readPassageIds]);
  const readCount = useMemo(
    () => passages.filter((p) => readSet.has(p.id)).length,
    [passages, readSet],
  );
  const progressPercent =
    totalCount > 0 ? Math.round((readCount / totalCount) * 100) : 0;

  const standardCounts = useMemo(() => {
    let hsk20 = 0;
    let hsk30 = 0;
    for (const p of passages) {
      if (getPassageStandard(p) === '3.0') hsk30 += 1;
      else hsk20 += 1;
    }
    return { all: passages.length, '2.0': hsk20, '3.0': hsk30 };
  }, [passages]);

  const overallLevelStats = useMemo(() => {
    const map: Record<HskLevel, { total: number; read: number }> = {
      1: { total: 0, read: 0 },
      2: { total: 0, read: 0 },
      3: { total: 0, read: 0 },
      4: { total: 0, read: 0 },
    };
    for (const p of passages) {
      map[p.level].total += 1;
      if (readSet.has(p.id)) map[p.level].read += 1;
    }
    return map;
  }, [passages, readSet]);

  const standardScopedPassages = useMemo(() => {
    if (standardFilter === 'all') return passages;
    return passages.filter((p) => getPassageStandard(p) === standardFilter);
  }, [passages, standardFilter]);

  const scopedLevelCounts = useMemo(() => {
    const map: Record<HskLevel, number> = { 1: 0, 2: 0, 3: 0, 4: 0 };
    for (const p of standardScopedPassages) {
      map[p.level] += 1;
    }
    return map;
  }, [standardScopedPassages]);

  const categories = useMemo(() => {
    const present = new Set<string>();
    for (const p of standardScopedPassages) {
      if (p.category?.trim()) present.add(p.category.trim());
    }
    const ordered: string[] = ['Tất cả'];
    for (const cat of CANONICAL_CATEGORIES) {
      if (present.has(cat)) {
        ordered.push(cat);
        present.delete(cat);
      }
    }
    for (const extra of present) {
      ordered.push(extra);
    }
    return ordered;
  }, [standardScopedPassages]);

  const filteredPassages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return standardScopedPassages.filter((p) => {
      if (levelFilter !== 'all' && p.level !== levelFilter) return false;
      if (categoryFilter !== 'Tất cả' && p.category !== categoryFilter)
        return false;
      const done = isPassageRead(p.id);
      if (readFilter === 'read' && !done) return false;
      if (readFilter === 'unread' && done) return false;

      if (q) {
        const hay =
          `${p.titleZh} ${p.titlePinyin} ${p.titleVi} ${p.summaryVi} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    standardScopedPassages,
    levelFilter,
    categoryFilter,
    readFilter,
    searchQuery,
    isPassageRead,
  ]);

  // Reset to page 1 whenever any filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [standardFilter, levelFilter, categoryFilter, readFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPassages.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const visiblePassages = useMemo(
    () => filteredPassages.slice(startIndex, startIndex + PAGE_SIZE),
    [filteredPassages, startIndex],
  );

  const handlePageChange = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6">
      {/* Header + Reading Progress Card */}
      <section className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#C83E37]/10 px-3 py-1 text-xs font-bold text-[#C83E37]">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Phòng tự đọc tiếng Trung phân cấp HSK 1–4</span>
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl">
              Luyện đọc đoạn văn ngắn
            </h1>
            <p className="mt-1 text-sm text-[#57534E]">
              Tự đọc {totalCount} bài văn thực tế đa chủ đề (HSK 2.0 &amp; HSK 3.0) — chạm vào
              bất kỳ từ nào để tra nghĩa, âm Hán-Việt, nghe phát âm và lưu từ vựng ngay lập tức.
            </p>
          </div>

          {/* Progress Box */}
          <div className="min-w-[240px] rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] p-4">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-[#57534E]">Tiến độ đọc</span>
              <span className="font-bold text-[#15803D]">
                Đã đọc {readCount} / {totalCount} bài ({progressPercent}%)
              </span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#EAE4DC]">
              <div
                className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-semibold text-[#78716C]">
              {HSK_LEVELS.map((lvl) => (
                <span
                  key={lvl}
                  className="rounded-md border border-[#E7E5E4] bg-white px-2 py-0.5"
                >
                  HSK {lvl}:{' '}
                  <strong className="text-[#1C1917]">
                    {overallLevelStats[lvl].read}/{overallLevelStats[lvl].total}
                  </strong>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="rounded-2xl border border-[#E7E5E4] bg-white p-4 shadow-xs sm:p-5 space-y-4">
        {/* Row 1: Standard Switcher + Search */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] p-1">
            <button
              type="button"
              onClick={() => onChangeStandardFilter('all')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                standardFilter === 'all'
                  ? 'bg-white text-[#C83E37] shadow-2xs ring-1 ring-[#E7E2DA]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Tất cả ({standardCounts.all})
            </button>
            <button
              type="button"
              onClick={() => onChangeStandardFilter('2.0')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                standardFilter === '2.0'
                  ? 'bg-white text-[#1C1917] shadow-2xs ring-1 ring-[#E7E2DA]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              HSK 2.0 ({standardCounts['2.0']})
            </button>
            <button
              type="button"
              onClick={() => onChangeStandardFilter('3.0')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                standardFilter === '3.0'
                  ? 'bg-violet-600 text-white shadow-2xs'
                  : 'text-violet-700 hover:bg-violet-50'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>HSK 3.0 Mới ({standardCounts['3.0']})</span>
            </button>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A8A29E]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onChangeSearchQuery(e.target.value)}
              placeholder="Tìm tiêu đề, chủ đề bài đọc..."
              className="w-full rounded-xl border border-[#D6D3D1] bg-[#FAF8F5] py-2 pr-3 pl-9 text-xs font-medium text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#C83E37] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C83E37]/15"
            />
          </div>
        </div>

        {/* Row 2: HSK Level Tabs + Read Status */}
        <div className="flex flex-col gap-3 border-t border-[#F0ECE6] pt-3.5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeLevelFilter('all')}
              className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                levelFilter === 'all'
                  ? 'bg-[#C83E37] text-white shadow-xs'
                  : 'border border-[#E7E5E4] bg-[#FAF8F5] text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#1C1917]'
              }`}
            >
              Mọi cấp ({standardScopedPassages.length})
            </button>
            {HSK_LEVELS.map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => onChangeLevelFilter(lvl)}
                className={`cursor-pointer rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  levelFilter === lvl
                    ? 'bg-[#C83E37] text-white shadow-xs'
                    : 'border border-[#E7E5E4] bg-[#FAF8F5] text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#1C1917]'
                }`}
              >
                HSK {lvl} ({scopedLevelCounts[lvl]})
              </button>
            ))}
          </div>

          <div className="inline-flex self-start rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] p-1 text-xs font-semibold">
            {(
              [
                { value: 'all', label: 'Tất cả' },
                { value: 'unread', label: 'Chưa đọc' },
                { value: 'read', label: 'Đã đọc' },
              ] as { value: ReadStatusFilter; label: string }[]
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChangeReadFilter(opt.value)}
                className={`cursor-pointer rounded-lg px-3 py-1 transition ${
                  readFilter === opt.value
                    ? 'bg-white text-[#C83E37] shadow-2xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Row 3: Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-[#F0ECE6] pt-3.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onChangeCategoryFilter(cat)}
              className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition ${
                categoryFilter === cat
                  ? 'bg-[#1C1917] text-white'
                  : 'border border-[#E7E5E4] bg-[#FAF8F5] text-[#57534E] hover:border-[#1C1917]/30 hover:text-[#1C1917]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Passage Grid */}
      {filteredPassages.length === 0 ? (
        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-10 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-[#D6D3D1]" />
          <p className="mt-3 text-sm font-bold text-[#1C1917]">
            Không tìm thấy bài đọc phù hợp
          </p>
          <p className="mt-1 text-xs text-[#78716C]">
            Thử đổi chuẩn HSK, cấp độ, chủ đề hoặc xoá từ khoá tìm kiếm.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {visiblePassages.map((passage) => {
              const done = isPassageRead(passage.id);
              const isHsk30 = getPassageStandard(passage) === '3.0';
              const hasDailyLifeVocab = passage.keyVocab.some(
                (v) => v.isDailyLife,
              );

              return (
                <button
                  key={passage.id}
                  type="button"
                  onClick={() => onOpenPassage(passage.id)}
                  className={`group flex cursor-pointer flex-col justify-between rounded-2xl border-2 bg-white p-5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md ${
                    done
                      ? 'border-[#15803D]/30 hover:border-[#15803D]'
                      : 'border-[#E7E5E4] hover:border-[#C83E37]/60'
                  }`}
                >
                  <div>
                    {/* Top Badges */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[#C83E37]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#C83E37]">
                          HSK {passage.level}
                        </span>
                        {isHsk30 ? (
                          <span className="rounded-full border border-violet-200 bg-violet-50 px-2 py-0.5 text-[10px] font-bold text-violet-700">
                            HSK 3.0 Mới
                          </span>
                        ) : (
                          <span className="rounded-full border border-[#E7E5E4] bg-stone-50 px-2 py-0.5 text-[10px] font-semibold text-stone-500">
                            HSK 2.0
                          </span>
                        )}
                        <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#57534E]">
                          {passage.category}
                        </span>
                        {hasDailyLifeVocab && (
                          <span
                            className="inline-flex items-center gap-0.5 rounded-full bg-[#D97706]/15 px-2 py-0.5 text-[10px] font-bold text-[#B45309]"
                            title="Có từ vựng đời sống thực tế"
                          >
                            <Sparkles className="h-2.5 w-2.5" />
                            <span>Đời sống</span>
                          </span>
                        )}
                      </div>

                      {done && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#15803D]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Đã đọc</span>
                        </span>
                      )}
                    </div>

                    {/* Titles */}
                    <h2 className="mt-3 font-kai text-2xl font-bold text-[#1C1917] transition-colors group-hover:text-[#C83E37]">
                      {passage.titleZh}
                    </h2>
                    <p className="mt-0.5 text-xs font-medium text-[#C83E37]/85">
                      {passage.titlePinyin}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#1C1917]">
                      {passage.titleVi}
                    </p>

                    {/* Summary */}
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#57534E]">
                      {passage.summaryVi}
                    </p>
                  </div>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between border-t border-[#F0ECE6] pt-3 text-[11px] font-medium text-[#78716C]">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {passage.estimatedMin} phút
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" />
                        {passage.keyVocab.length} từ
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <HelpCircle className="h-3.5 w-3.5" />
                        {passage.questions.length} câu hỏi
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 font-bold text-[#C83E37] transition-transform group-hover:translate-x-0.5">
                      <span>Đọc</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Client-Side Pagination */}
          {totalPages > 1 && (
            <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#E7E5E4] bg-white px-4 py-3 sm:flex-row">
              <p className="text-xs font-medium text-[#78716C]">
                Hiển thị{' '}
                <strong className="text-[#1C1917]">
                  {startIndex + 1}–
                  {Math.min(startIndex + PAGE_SIZE, filteredPassages.length)}
                </strong>{' '}
                / {filteredPassages.length} bài đọc
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => handlePageChange(safePage - 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#1C1917] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Trước</span>
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                    (pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        className={`h-8 min-w-8 rounded-xl px-2 text-xs font-bold transition cursor-pointer ${
                          pageNum === safePage
                            ? 'bg-[#C83E37] text-white shadow-xs'
                            : 'border border-[#E7E5E4] bg-[#FAF8F5] text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#1C1917]'
                        }`}
                      >
                        {pageNum}
                      </button>
                    ),
                  )}
                </div>

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#1C1917] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
                >
                  <span>Sau</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
