import { useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Search,
  Sparkles,
} from 'lucide-react';
import type { HskLevel, ReadingPassage } from '../../types';

export type ReadStatusFilter = 'all' | 'unread' | 'read';

interface ReadingLibraryProps {
  passages: readonly ReadingPassage[];
  readPassageIds: readonly string[];
  isPassageRead: (id: string) => boolean;
  levelFilter: HskLevel | 'all';
  categoryFilter: string;
  readFilter: ReadStatusFilter;
  searchQuery: string;
  onChangeLevelFilter: (lvl: HskLevel | 'all') => void;
  onChangeCategoryFilter: (cat: string) => void;
  onChangeReadFilter: (status: ReadStatusFilter) => void;
  onChangeSearchQuery: (q: string) => void;
  onOpenPassage: (passageId: string) => void;
}

const DEFAULT_CATEGORIES = [
  'Tất cả',
  'Đời sống',
  'Ẩm thực',
  'Hội thoại',
  'Công sở',
  'Du lịch',
  'Văn hóa',
];

const HSK_LEVELS: HskLevel[] = [1, 2, 3, 4];

export default function ReadingLibrary({
  passages,
  readPassageIds,
  isPassageRead,
  levelFilter,
  categoryFilter,
  readFilter,
  searchQuery,
  onChangeLevelFilter,
  onChangeCategoryFilter,
  onChangeReadFilter,
  onChangeSearchQuery,
  onOpenPassage,
}: ReadingLibraryProps) {
  const totalCount = passages.length;
  const readSet = useMemo(() => new Set(readPassageIds), [readPassageIds]);
  const readCount = useMemo(
    () => passages.filter((p) => readSet.has(p.id)).length,
    [passages, readSet]
  );
  const progressPercent = totalCount > 0 ? Math.round((readCount / totalCount) * 100) : 0;

  const categories = useMemo(() => {
    const set = new Set<string>(DEFAULT_CATEGORIES);
    for (const p of passages) {
      if (p.category?.trim()) set.add(p.category.trim());
    }
    return Array.from(set);
  }, [passages]);

  const levelStats = useMemo(() => {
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

  const filteredPassages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return passages.filter((p) => {
      if (levelFilter !== 'all' && p.level !== levelFilter) return false;
      if (categoryFilter !== 'Tất cả' && p.category !== categoryFilter) return false;
      const done = isPassageRead(p.id);
      if (readFilter === 'read' && !done) return false;
      if (readFilter === 'unread' && done) return false;

      if (q) {
        const hay = `${p.titleZh} ${p.titlePinyin} ${p.titleVi} ${p.summaryVi} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [passages, levelFilter, categoryFilter, readFilter, searchQuery, isPassageRead]);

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
              Tự đọc bài văn đời sống thực tế — chạm vào bất kỳ từ nào để tra nghĩa, âm Hán-Việt,
              nghe phát âm và lưu từ vựng ngay lập tức.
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
                    {levelStats[lvl].read}/{levelStats[lvl].total}
                  </strong>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="rounded-2xl border border-[#E7E5E4] bg-white p-4 shadow-xs sm:p-5 space-y-4">
        {/* Top Row: HSK Tabs + Search */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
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
              Tất cả ({totalCount})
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
                HSK {lvl} ({levelStats[lvl].total})
              </button>
            ))}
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

        {/* Bottom Row: Category Pills + Read Status */}
        <div className="flex flex-col gap-3 border-t border-[#F0ECE6] pt-3.5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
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
      </section>

      {/* Passage Grid */}
      {filteredPassages.length === 0 ? (
        <div className="rounded-2xl border border-[#E7E5E4] bg-white p-10 text-center">
          <BookOpen className="mx-auto h-10 w-10 text-[#D6D3D1]" />
          <p className="mt-3 text-sm font-bold text-[#1C1917]">
            Không tìm thấy bài đọc phù hợp
          </p>
          <p className="mt-1 text-xs text-[#78716C]">
            Thử đổi cấp độ HSK, chủ đề hoặc xoá từ khoá tìm kiếm.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredPassages.map((passage) => {
            const done = isPassageRead(passage.id);
            const hasDailyLifeVocab = passage.keyVocab.some((v) => v.isDailyLife);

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
                  <p className="mt-1 text-sm font-bold text-[#1C1917]">{passage.titleVi}</p>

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
      )}
    </div>
  );
}
