import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  PenTool,
  CheckCircle2,
  Clock,
  Circle,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import type { HskLevel, HskStandard, VocabWord, WordStatus } from '../../types';
import {
  ALL_WORDS,
  HSK30_ALL_WORDS,
  getHsk30LessonCount,
  getHsk30WordsByLesson,
  getHsk30WordsByLevel,
  getLessonsByLevel,
  getWordsByLesson,
  getWordsByLevel,
} from '../../data';
import { useProgressStore } from '../../store/useProgressStore';
import { extractHanziChars, normalizeSearchText } from './utils';

type LevelFilter = 'all' | HskLevel;
type StatusFilter = 'all' | 'unmastered' | 'learning' | 'mastered';

interface WordPickerSidebarProps {
  selectedWordId: string | null;
  customText: string | null;
  initialLevel?: HskLevel;
  onSelectWord: (word: VocabWord) => void;
  onSelectCustomText: (text: string) => void;
  onClearCustomText: () => void;
}

const STATUS_TABS: { key: StatusFilter; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'unmastered', label: 'Chưa thuộc' },
  { key: 'learning', label: 'Đang học' },
  { key: 'mastered', label: 'Đã thuộc' },
];

const LEVEL_TABS: { key: LevelFilter; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 1, label: 'HSK 1' },
  { key: 2, label: 'HSK 2' },
  { key: 3, label: 'HSK 3' },
  { key: 4, label: 'HSK 4' },
];

const PAGE_SIZE = 80;

export default function WordPickerSidebar({
  selectedWordId,
  customText,
  initialLevel = 1,
  onSelectWord,
  onSelectCustomText,
  onClearCustomText,
}: WordPickerSidebarProps) {
  const { getWordStatus, getWordProgress } = useProgressStore();

  const [standard, setStandard] = useState<HskStandard>(() =>
    selectedWordId?.startsWith('hsk30-') ? '3.0' : '2.0',
  );
  const [levelFilter, setLevelFilter] = useState<LevelFilter>(initialLevel);
  const [lessonFilter, setLessonFilter] = useState<number | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Sync standard automatically if caller navigates directly to an HSK 3.0 word
  useEffect(() => {
    if (!selectedWordId) return;
    if (selectedWordId.startsWith('hsk30-')) {
      setStandard('3.0');
    } else if (/^hsk[1-4]-/.test(selectedWordId)) {
      setStandard('2.0');
    }
  }, [selectedWordId]);

  // Custom character input state
  const [customInput, setCustomInput] = useState('');
  const [customError, setCustomError] = useState<string | null>(null);

  const lessons = useMemo(() => {
    if (standard !== '2.0' || levelFilter === 'all') return [];
    return getLessonsByLevel(levelFilter);
  }, [standard, levelFilter]);

  const hsk30UnitCount = useMemo(() => {
    if (standard !== '3.0' || levelFilter === 'all') return 0;
    return getHsk30LessonCount(levelFilter);
  }, [standard, levelFilter]);

  const filteredWords = useMemo(() => {
    let base: VocabWord[];
    if (standard === '3.0') {
      if (levelFilter !== 'all' && lessonFilter !== 'all') {
        base = getHsk30WordsByLesson(levelFilter, lessonFilter);
      } else if (levelFilter !== 'all') {
        base = getHsk30WordsByLevel(levelFilter);
      } else {
        base = HSK30_ALL_WORDS;
      }
    } else {
      if (levelFilter !== 'all' && lessonFilter !== 'all') {
        base = getWordsByLesson(levelFilter, lessonFilter);
      } else if (levelFilter !== 'all') {
        base = getWordsByLevel(levelFilter);
      } else {
        base = ALL_WORDS;
      }
    }

    const q = normalizeSearchText(searchQuery);

    return base.filter((word) => {
      const status: WordStatus = getWordStatus(word.id);
      if (statusFilter === 'unmastered' && status === 'mastered') return false;
      if (statusFilter === 'learning' && status !== 'learning') return false;
      if (statusFilter === 'mastered' && status !== 'mastered') return false;

      if (!q) return true;

      if (word.hanzi.includes(searchQuery.trim())) return true;
      if (normalizeSearchText(word.pinyin).includes(q)) return true;
      if (normalizeSearchText(word.meaningVi).includes(q)) return true;
      return false;
    });
  }, [
    standard,
    levelFilter,
    lessonFilter,
    statusFilter,
    searchQuery,
    getWordStatus,
  ]);

  const handleStandardChange = (next: HskStandard) => {
    if (next === standard) return;
    setStandard(next);
    setLessonFilter('all');
    setVisibleCount(PAGE_SIZE);
  };

  const handleLevelChange = (next: LevelFilter) => {
    setLevelFilter(next);
    setLessonFilter('all');
    setVisibleCount(PAGE_SIZE);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const chars = extractHanziChars(customInput);
    if (chars.length === 0) {
      setCustomError('Hãy nhập ít nhất 1 chữ Hán (ví dụ: 永, 书法, 你好).');
      return;
    }
    setCustomError(null);
    onSelectCustomText(chars.join(''));
  };

  const visibleWords = filteredWords.slice(0, visibleCount);
  const hasMore = filteredWords.length > visibleCount;

  return (
    <aside className="flex flex-col rounded-2xl border border-[#E7E0D6] bg-white shadow-xs lg:h-[calc(100vh-7.5rem)] lg:sticky lg:top-20">
      {/* Custom character input box */}
      <div className="border-b border-[#EFE9E1] bg-[#FAF8F5]/70 p-3.5 rounded-t-2xl">
        <label
          htmlFor="custom-hanzi-input"
          className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#C83E37]" />
          Hoặc nhập chữ bất kỳ để tập viết
        </label>
        <form onSubmit={handleCustomSubmit} className="flex gap-1.5">
          <input
            id="custom-hanzi-input"
            type="text"
            value={customInput}
            onChange={(e) => {
              setCustomInput(e.target.value);
              if (customError) setCustomError(null);
            }}
            placeholder="Ví dụ: 永, 书法, 快乐..."
            className="min-w-0 flex-1 rounded-xl border border-[#DDD5C9] bg-white px-3 py-1.5 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#C83E37] focus:outline-none focus:ring-2 focus:ring-[#C83E37]/15"
          />
          <button
            type="submit"
            className="shrink-0 rounded-xl bg-[#C83E37] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#A9322C] active:scale-[0.98]"
          >
            Tập viết
          </button>
        </form>
        {customError && (
          <p className="mt-1.5 text-[11px] text-[#C83E37]">{customError}</p>
        )}
        {customText && (
          <div className="mt-2 flex items-center justify-between rounded-lg border border-[#C83E37]/25 bg-[#C83E37]/5 px-2.5 py-1.5 text-xs">
            <span className="truncate font-medium text-[#C83E37]">
              Đang tập chữ tự nhập:{' '}
              <strong className="font-kai text-sm">{customText}</strong>
            </span>
            <button
              type="button"
              onClick={onClearCustomText}
              className="ml-2 inline-flex shrink-0 items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium text-stone-600 hover:bg-white hover:text-[#1C1917]"
            >
              <RotateCcw className="h-3 w-3" />
              HSK
            </button>
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="space-y-2.5 border-b border-[#EFE9E1] p-3.5">
        {/* Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Tìm Hán tự, Pinyin, nghĩa Việt..."
            className="w-full rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] py-2 pl-9 pr-8 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#C83E37] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C83E37]/15"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Xóa tìm kiếm"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-stone-400 hover:bg-stone-200/70 hover:text-stone-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* HSK Standard Switcher (2.0 vs 3.0) */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-[#FAF8F5] p-1 ring-1 ring-[#EAE3D9]">
          <button
            type="button"
            onClick={() => handleStandardChange('2.0')}
            className={`rounded-lg px-2 py-1 text-xs font-semibold transition ${
              standard === '2.0'
                ? 'bg-white text-[#1C1917] shadow-2xs ring-1 ring-[#E5DDD2]'
                : 'text-stone-500 hover:text-[#1C1917]'
            }`}
          >
            HSK 2.0 <span className="font-normal opacity-75">(1.200)</span>
          </button>
          <button
            type="button"
            onClick={() => handleStandardChange('3.0')}
            className={`rounded-lg px-2 py-1 text-xs font-semibold transition ${
              standard === '3.0'
                ? 'bg-[#C83E37] text-white shadow-2xs'
                : 'text-stone-500 hover:text-[#1C1917]'
            }`}
          >
            HSK 3.0 <span className="font-normal opacity-85">(3.181)</span>
          </button>
        </div>

        {/* HSK Level pills */}
        <div className="flex flex-wrap gap-1">
          {LEVEL_TABS.map((tab) => {
            const active = levelFilter === tab.key;
            return (
              <button
                key={String(tab.key)}
                type="button"
                onClick={() => handleLevelChange(tab.key)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#FAF8F5] text-stone-600 hover:bg-stone-200/70'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Lesson / Unit dropdown (when a single HSK level is active) */}
        {standard === '2.0' && levelFilter !== 'all' && lessons.length > 0 && (
          <select
            value={lessonFilter}
            onChange={(e) => {
              const val = e.target.value;
              setLessonFilter(val === 'all' ? 'all' : Number(val));
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Chọn bài học"
            className="w-full rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-medium text-[#1C1917] focus:border-[#C83E37] focus:bg-white focus:outline-none"
          >
            <option value="all">
              Tất cả các bài HSK {levelFilter} ({lessons.length} bài)
            </option>
            {lessons.map((l) => (
              <option key={l.lesson} value={l.lesson}>
                Bài {l.lesson}: {l.titleZh} — {l.titleVi}
              </option>
            ))}
          </select>
        )}

        {standard === '3.0' && levelFilter !== 'all' && hsk30UnitCount > 0 && (
          <select
            value={lessonFilter}
            onChange={(e) => {
              const val = e.target.value;
              setLessonFilter(val === 'all' ? 'all' : Number(val));
              setVisibleCount(PAGE_SIZE);
            }}
            aria-label="Chọn nhóm từ HSK 3.0"
            className="w-full rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-medium text-[#1C1917] focus:border-[#C83E37] focus:bg-white focus:outline-none"
          >
            <option value="all">
              Tất cả nhóm HSK 3.0 cấp {levelFilter} ({hsk30UnitCount} nhóm)
            </option>
            {Array.from({ length: hsk30UnitCount }, (_, i) => i + 1).map(
              (unit) => (
                <option key={unit} value={unit}>
                  Nhóm {unit} (25 từ)
                </option>
              ),
            )}
          </select>
        )}

        {/* Status pills */}
        <div className="grid grid-cols-4 gap-1">
          {STATUS_TABS.map((tab) => {
            const active = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.key);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`rounded-lg px-1.5 py-1 text-[11px] font-medium transition ${
                  active
                    ? 'bg-[#C83E37]/12 text-[#C83E37] ring-1 ring-[#C83E37]/30'
                    : 'bg-[#FAF8F5] text-stone-600 hover:bg-stone-200/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-[11px] text-stone-500">
          <span>
            Tìm thấy <strong className="text-[#1C1917]">{filteredWords.length}</strong> từ
          </span>
          {(searchQuery || statusFilter !== 'all' || lessonFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('all');
                setLessonFilter('all');
              }}
              className="font-medium text-[#C83E37] hover:underline"
            >
              Đặt lại bộ lọc
            </button>
          )}
        </div>
      </div>

      {/* Scrollable word list */}
      <div className="max-h-72 flex-1 overflow-y-auto p-2 lg:max-h-none">
        {visibleWords.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-10 text-center">
            <p className="text-sm font-medium text-stone-600">
              Không tìm thấy từ phù hợp
            </p>
            <p className="mt-1 text-xs text-stone-400">
              Thử đổi bộ lọc trạng thái hoặc nhập chữ bất kỳ ở ô phía trên.
            </p>
          </div>
        ) : (
          <ul className="space-y-1">
            {visibleWords.map((word) => {
              const isSelected = !customText && word.id === selectedWordId;
              const status = getWordStatus(word.id);
              const progress = getWordProgress(word.id);

              return (
                <li key={word.id}>
                  <button
                    type="button"
                    onClick={() => onSelectWord(word)}
                    className={`group flex w-full items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition ${
                      isSelected
                        ? 'border-[#C83E37] bg-[#C83E37]/[0.06] shadow-2xs'
                        : 'border-transparent hover:border-[#EAE3D9] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {/* Hanzi */}
                    <span
                      className={`font-kai shrink-0 text-xl font-semibold leading-none ${
                        isSelected ? 'text-[#C83E37]' : 'text-[#1C1917]'
                      }`}
                      lang="zh-Hans"
                    >
                      {word.hanzi}
                    </span>

                    {/* Pinyin + Meaning */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-xs font-medium text-stone-600">
                          {word.pinyin}
                        </span>
                        <span
                          className={`shrink-0 rounded px-1 py-0.5 text-[10px] font-medium ${
                            standard === '3.0'
                              ? 'bg-[#C83E37]/10 text-[#C83E37]'
                              : 'bg-stone-100 text-stone-500'
                          }`}
                        >
                          {standard === '3.0'
                            ? `3.0·H${word.level}·N${word.lesson}`
                            : `H${word.level}·B${word.lesson}`}
                        </span>
                      </div>
                      <p className="truncate text-xs text-stone-500">
                        {word.meaningVi}
                      </p>
                    </div>

                    {/* Status & Practice indicator */}
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      {status === 'mastered' ? (
                        <CheckCircle2
                          className="h-4 w-4 text-[#15803D]"
                          aria-label="Đã thuộc"
                        />
                      ) : status === 'learning' ? (
                        <Clock
                          className="h-4 w-4 text-[#D97706]"
                          aria-label="Đang học"
                        />
                      ) : (
                        <Circle
                          className="h-3.5 w-3.5 text-stone-300"
                          aria-label="Chưa học"
                        />
                      )}
                      {progress.writingPracticedCount > 0 && (
                        <span
                          title={`Đã luyện viết ${progress.writingPracticedCount} lần`}
                          className="inline-flex items-center gap-0.5 text-[10px] font-medium text-stone-400"
                        >
                          <PenTool className="h-2.5 w-2.5" />
                          {progress.writingPracticedCount}
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {hasMore && (
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="mt-2 w-full rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] py-2 text-xs font-semibold text-stone-600 transition hover:bg-stone-200/60 hover:text-[#1C1917]"
          >
            Xem thêm ({filteredWords.length - visibleCount} từ còn lại)
          </button>
        )}
      </div>
    </aside>
  );
}
