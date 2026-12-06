import { useMemo, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  Layers,
  Lightbulb,
  Network,
  PenTool,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type { AppPage, CharInfo, HskLevel, WordStatus } from '../types';
import { getRadicalGroups, getSpecialNotesForWord } from '../data';
import { useProgressStore } from '../store/useProgressStore';
import { speakChinese } from '../utils/tts';
import RadicalExplorerSidebar from '../components/radicals/RadicalExplorerSidebar';
import RadicalWordCard from '../components/radicals/RadicalWordCard';
import SpecialNotesCard from '../components/radicals/SpecialNotesCard';
import { normalizeSearchText } from '../components/writing/utils';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../components/layout/PageTransition';

type LevelFilter = 'all' | HskLevel;
type StatusFilter = 'all' | 'unmastered' | 'learning' | 'mastered';

interface RadicalsPageProps {
  onPracticeWriting: (wordId: string) => void;
  onNavigate: (page: AppPage, wordId?: string) => void;
  embedded?: boolean;
}

const LEVEL_TABS: { key: LevelFilter; label: string }[] = [
  { key: 'all', label: 'Tất cả HSK' },
  { key: 1, label: 'HSK 1' },
  { key: 2, label: 'HSK 2' },
  { key: 3, label: 'HSK 3' },
  { key: 4, label: 'HSK 4' },
  { key: 5, label: 'HSK 5' },
  { key: 6, label: 'HSK 6' },
  { key: 7, label: 'HSK 7' },
  { key: 8, label: 'HSK 8' },
  { key: 9, label: 'HSK 9' },
];

const STATUS_TABS: { key: StatusFilter; label: string }[] = [
  { key: 'all', label: 'Tất cả' },
  { key: 'unmastered', label: 'Chưa thuộc' },
  { key: 'learning', label: 'Đang học' },
  { key: 'mastered', label: 'Đã thuộc' },
];

const WORDS_PAGE_SIZE = 36;

export default function RadicalsPage({
  onPracticeWriting,
  onNavigate,
  embedded = false,
}: RadicalsPageProps) {
  const { getWordStatus } = useProgressStore();

  const radicalGroups = useMemo(() => getRadicalGroups(), []);

  const [selectedKey, setSelectedKey] = useState<string>(
    () => radicalGroups[0]?.key ?? '',
  );
  const [selectedChar, setSelectedChar] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [wordQuery, setWordQuery] = useState('');
  const [visibleWordsCount, setVisibleWordsCount] = useState(WORDS_PAGE_SIZE);
  const [mobileExplorerOpen, setMobileExplorerOpen] = useState(false);

  const activeGroup = useMemo(() => {
    return (
      radicalGroups.find((g) => g.key === selectedKey) ??
      radicalGroups[0] ??
      null
    );
  }, [radicalGroups, selectedKey]);

  const handleSelectGroup = (key: string) => {
    setSelectedKey(key);
    setSelectedChar(null);
    setLevelFilter('all');
    setStatusFilter('all');
    setWordQuery('');
    setVisibleWordsCount(WORDS_PAGE_SIZE);
    setMobileExplorerOpen(false);
  };

  // Precompute how many words in this radical contain each character
  const charWordCountMap = useMemo(() => {
    const map: Record<string, number> = {};
    if (!activeGroup) return map;
    for (const ch of activeGroup.chars) {
      map[ch.char] = activeGroup.words.filter((w) =>
        w.hanzi.includes(ch.char),
      ).length;
    }
    return map;
  }, [activeGroup]);

  const selectedCharInfo: CharInfo | null = useMemo(() => {
    if (!activeGroup || !selectedChar) return null;
    return activeGroup.chars.find((c) => c.char === selectedChar) ?? null;
  }, [activeGroup, selectedChar]);

  const selectedCharNotes = useMemo(() => {
    if (!selectedChar) return [];
    return getSpecialNotesForWord(selectedChar);
  }, [selectedChar]);

  // Live mastery stats for active radical group
  const groupStats = useMemo(() => {
    if (!activeGroup) {
      return { total: 0, mastered: 0, learning: 0, pct: 0 };
    }
    let mastered = 0;
    let learning = 0;
    for (const w of activeGroup.words) {
      const st = getWordStatus(w.id);
      if (st === 'mastered') mastered += 1;
      else if (st === 'learning') learning += 1;
    }
    const total = activeGroup.words.length;
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
    return { total, mastered, learning, pct };
  }, [activeGroup, getWordStatus]);

  // Filtered associated words
  const filteredWords = useMemo(() => {
    if (!activeGroup) return [];
    const q = normalizeSearchText(wordQuery);

    return activeGroup.words.filter((word) => {
      if (selectedChar && !word.hanzi.includes(selectedChar)) return false;
      if (levelFilter !== 'all' && word.level !== levelFilter) return false;

      const st: WordStatus = getWordStatus(word.id);
      if (statusFilter === 'unmastered' && st === 'mastered') return false;
      if (statusFilter === 'learning' && st !== 'learning') return false;
      if (statusFilter === 'mastered' && st !== 'mastered') return false;

      if (!q) return true;
      if (word.hanzi.includes(wordQuery.trim())) return true;
      if (normalizeSearchText(word.pinyin).includes(q)) return true;
      if (normalizeSearchText(word.meaningVi).includes(q)) return true;
      return false;
    });
  }, [
    activeGroup,
    selectedChar,
    levelFilter,
    statusFilter,
    wordQuery,
    getWordStatus,
  ]);

  const visibleWords = filteredWords.slice(0, visibleWordsCount);
  const hasMoreWords = filteredWords.length > visibleWordsCount;

  const activeGroupIndex = useMemo(
    () => (activeGroup ? radicalGroups.findIndex((g) => g.key === activeGroup.key) : 0),
    [radicalGroups, activeGroup],
  );
  const groupDirection = useTransitionDirection(
    activeGroupIndex >= 0 ? activeGroupIndex : 0,
  );

  const filterOrder =
    Math.max(0, LEVEL_TABS.findIndex((t) => t.key === levelFilter)) * 10 +
    Math.max(0, STATUS_TABS.findIndex((t) => t.key === statusFilter));
  const wordListDirection = useTransitionDirection(filterOrder);

  const handlePracticeChar = (ch: string) => {
    if (!activeGroup) return;
    // Prefer an exact 1-char HSK word match, otherwise first word containing this char
    const exactWord = activeGroup.words.find((w) => w.hanzi === ch);
    const containingWord =
      exactWord ?? activeGroup.words.find((w) => w.hanzi.includes(ch));
    if (containingWord) {
      onPracticeWriting(containingWord.id);
    } else {
      onNavigate('writing');
    }
  };

  if (!activeGroup) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <p className="text-sm text-stone-500">
          Chưa có dữ liệu nhóm bộ thủ để hiển thị.
        </p>
      </div>
    );
  }

  return (
    <div className={embedded ? '' : 'mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8'}>
      {/* Page Header */}
      {!embedded ? (
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-[#1C1917] sm:text-2xl">
              Học Bộ thủ &amp; Liên tưởng chùm từ vựng
            </h1>
            <p className="mt-0.5 text-sm text-stone-500">
              Học 1 bộ thủ — nhớ sâu hàng chục chữ Hán &amp; từ vựng HSK 1–9 cùng gốc nghĩa
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileExplorerOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD2] bg-white px-3 py-2 text-xs font-semibold text-[#1C1917] shadow-2xs hover:bg-[#FAF8F5] lg:hidden"
            >
              <BookOpen className="h-4 w-4 text-[#C83E37]" />
              {mobileExplorerOpen ? 'Ẩn danh sách bộ thủ' : 'Chọn bộ thủ khác'}
            </button>

            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD2] bg-white px-3 py-2 text-xs font-semibold text-[#1C1917] shadow-2xs transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
            >
              <ClipboardCheck className="h-4 w-4 text-[#C83E37]" />
              Kiểm tra từ vựng
            </button>
          </div>
        </div>
      ) : (
        <div className="mb-4 flex items-center justify-end gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileExplorerOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD2] bg-white px-3 py-2 text-xs font-semibold text-[#1C1917] shadow-2xs hover:bg-[#FAF8F5]"
          >
            <BookOpen className="h-4 w-4 text-[#C83E37]" />
            {mobileExplorerOpen ? 'Ẩn danh sách bộ thủ' : 'Chọn bộ thủ khác'}
          </button>
        </div>
      )}

      {/* Main 2-column layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[320px_1fr] lg:items-start">
        {/* Left: Radical Explorer */}
        <div data-tour="tour-radicals-sidebar" className={mobileExplorerOpen ? 'block' : 'hidden lg:block'}>
          <RadicalExplorerSidebar
            groups={radicalGroups}
            selectedKey={activeGroup.key}
            onSelectGroup={handleSelectGroup}
          />
        </div>

        {/* Right: Associative Learning Workspace */}
        <SubViewTransition
          transitionKey={activeGroup.key}
          direction={groupDirection}
          className="min-w-0 space-y-4"
        >
          {/* Radical Hero Card */}
          <section className="rounded-2xl border border-[#E7E0D6] bg-white p-5 shadow-xs">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                {/* Large Seal-style Radical Glyph */}
                <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-[#C83E37]/30 bg-[#FAF8F5] shadow-inner">
                  <span
                    className="font-kai text-5xl font-bold leading-none text-[#C83E37]"
                    lang="zh-Hans"
                  >
                    {activeGroup.symbol}
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#C83E37]/10 px-2.5 py-0.5 text-xs font-bold text-[#C83E37]">
                      <Network className="h-3.5 w-3.5" />
                      Bộ {activeGroup.nameVi}
                    </span>
                    {activeGroup.variants.length > 1 && (
                      <span className="rounded-md bg-[#FAF8F5] px-2 py-0.5 text-xs font-medium text-stone-600 ring-1 ring-[#E7E0D6]">
                        Biến thể:{' '}
                        <strong className="font-kai text-sm text-[#1C1917]">
                          {activeGroup.variants.join(' · ')}
                        </strong>
                      </span>
                    )}
                  </div>

                  <h2 className="mt-1.5 text-lg font-bold text-[#1C1917] sm:text-xl">
                    Ý nghĩa gốc: {activeGroup.meaningVi}
                  </h2>

                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    Các chữ mang bộ{' '}
                    <strong className="font-kai text-sm text-[#1C1917]">
                      {activeGroup.symbol}
                    </strong>{' '}
                    ({activeGroup.nameVi}) thường liên quan trực tiếp hoặc ẩn dụ đến{' '}
                    <span className="font-semibold text-[#1C1917]">
                      {activeGroup.meaningVi}
                    </span>
                    . Học gộp theo chùm bộ thủ giúp bạn đoán nghĩa từ mới nhanh gấp nhiều lần!
                  </p>
                </div>
              </div>

              {/* Group Mastery Summary Box */}
              <div className="shrink-0 rounded-xl border border-[#EFE9E1] bg-[#FAF8F5] px-4 py-3 sm:min-w-[190px]">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-semibold text-stone-600">Tiến độ bộ này</span>
                  <span className="font-bold text-[#15803D]">{groupStats.pct}%</span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#E7E0D6]">
                  <div
                    className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                    style={{ width: `${groupStats.pct}%` }}
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500">
                  <span>
                    <strong className="text-[#15803D]">{groupStats.mastered}</strong> đã thuộc
                  </span>
                  <span>
                    <strong className="text-[#D97706]">{groupStats.learning}</strong> đang học
                  </span>
                  <span>
                    <strong className="text-[#1C1917]">{groupStats.total}</strong> từ
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Character Association Network (Chữ Hán cùng bộ thủ) */}
          <section data-tour="tour-radicals-notes" className="rounded-2xl border border-[#E7E0D6] bg-white p-4 sm:p-5 shadow-xs">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#1C1917]">
                  <Sparkles className="h-4 w-4 text-[#C83E37]" />
                  Mạng lưới {activeGroup.chars.length} chữ Hán cùng bộ{' '}
                  <span className="font-kai text-base text-[#C83E37]">
                    {activeGroup.symbol}
                  </span>
                </h3>
                <p className="text-xs text-stone-500">
                  Bấm vào bất kỳ chữ Hán nào để xem chiết tự &amp; lọc chùm từ vựng chứa chữ đó
                </p>
              </div>

              {selectedChar && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedChar(null);
                    setVisibleWordsCount(WORDS_PAGE_SIZE);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#C83E37]/30 bg-[#C83E37]/8 px-2.5 py-1 text-xs font-semibold text-[#C83E37] transition hover:bg-[#C83E37] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Tất cả chữ trong bộ
                </button>
              )}
            </div>

            {/* Clickable character chips */}
            <div className="flex flex-wrap gap-2">
              {activeGroup.chars.map((ch) => {
                const isSelected = selectedChar === ch.char;
                const count = charWordCountMap[ch.char] ?? 0;

                return (
                  <button
                    key={ch.char}
                    type="button"
                    onClick={() => {
                      setSelectedChar((prev) =>
                        prev === ch.char ? null : ch.char,
                      );
                      setVisibleWordsCount(WORDS_PAGE_SIZE);
                    }}
                    className={`group flex items-center gap-2 rounded-xl border px-2.5 py-1.5 text-left transition ${
                      isSelected
                        ? 'border-[#C83E37] bg-[#C83E37] text-white shadow-xs'
                        : 'border-[#E7E0D6] bg-[#FAF8F5] text-[#1C1917] hover:border-[#C83E37]/50 hover:bg-white'
                    }`}
                  >
                    <span className="font-kai text-xl font-bold leading-none" lang="zh-Hans">
                      {ch.char}
                    </span>
                    <div className="leading-tight">
                      <div
                        className={`text-[10px] font-bold tracking-wide ${
                          isSelected ? 'text-white/95' : 'text-[#C83E37]'
                        }`}
                      >
                        {ch.hanViet}
                      </div>
                      <div
                        className={`text-[10px] ${
                          isSelected ? 'text-white/80' : 'text-stone-400'
                        }`}
                      >
                        {count} từ
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Spotlight detail card when a character chip is selected */}
            <SubViewTransition
              transitionKey={selectedCharInfo ? selectedCharInfo.char : 'none'}
              direction={selectedCharInfo ? 'forward' : 'backward'}
            >
              {selectedCharInfo && (
                <div className="mt-4 rounded-xl border border-[#C83E37]/30 bg-[#FAF8F5] p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#C83E37]/25 bg-white shadow-2xs">
                      <span
                        className="font-kai text-3xl font-bold text-[#C83E37]"
                        lang="zh-Hans"
                      >
                        {selectedCharInfo.char}
                      </span>
                    </div>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#C83E37]/12 px-2 py-0.5 text-xs font-bold text-[#C83E37]">
                          Hán-Việt: {selectedCharInfo.hanViet}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-0.5 text-xs font-medium text-stone-700 ring-1 ring-[#E7E0D6]">
                          <Layers className="h-3 w-3 text-[#D97706]" />
                          <span className="font-kai" lang="zh-Hans">
                            {selectedCharInfo.components}
                          </span>
                        </span>
                      </div>
                      <p className="flex items-start gap-1.5 text-xs leading-relaxed text-stone-700">
                        <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                        <span>{selectedCharInfo.mnemonicVi}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => speakChinese(selectedCharInfo.char)}
                      title="Nghe phát âm chữ này"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E5DDD2] bg-white text-[#C83E37] hover:bg-[#C83E37] hover:text-white"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePracticeChar(selectedCharInfo.char)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#C83E37] px-3 py-2 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#A9322C]"
                    >
                      <PenTool className="h-3.5 w-3.5" />
                      Tập viết chữ 「{selectedCharInfo.char}」
                    </button>
                  </div>
                </div>

                {selectedCharNotes.length > 0 && (
                  <div className="mt-3">
                    <SpecialNotesCard notes={selectedCharNotes} />
                  </div>
                )}
              </div>
              )}
            </SubViewTransition>
          </section>

          {/* Associated Vocabulary Cluster (Chùm từ vựng HSK 1–4 liên tưởng) */}
          <section data-tour="tour-radicals-grid" className="rounded-2xl border border-[#E7E0D6] bg-white p-4 sm:p-5 shadow-xs">
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#1C1917]">
                  Chùm từ vựng HSK 1–4 liên tưởng
                  {selectedChar && (
                    <span className="ml-1.5 rounded-md bg-[#C83E37]/10 px-2 py-0.5 text-xs font-bold text-[#C83E37]">
                      chứa chữ 「{selectedChar}」
                    </span>
                  )}
                </h3>
                <p className="text-xs text-stone-500">
                  Hiển thị <strong className="text-[#1C1917]">{filteredWords.length}</strong> từ phù hợp — tự động lưu tiến độ học
                </p>
              </div>
            </div>

            {/* Filter controls */}
            <div className="mb-4 space-y-2.5 rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {/* HSK level pills */}
                <div className="flex flex-wrap gap-1">
                  {LEVEL_TABS.map((tab) => {
                    const active = levelFilter === tab.key;
                    return (
                      <button
                        key={String(tab.key)}
                        type="button"
                        onClick={() => {
                          setLevelFilter(tab.key);
                          setVisibleWordsCount(WORDS_PAGE_SIZE);
                        }}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          active
                            ? 'bg-[#1C1917] text-white'
                            : 'bg-white text-stone-600 ring-1 ring-[#E7E0D6] hover:bg-stone-100'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Status pills */}
                <div className="flex flex-wrap gap-1">
                  {STATUS_TABS.map((tab) => {
                    const active = statusFilter === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => {
                          setStatusFilter(tab.key);
                          setVisibleWordsCount(WORDS_PAGE_SIZE);
                        }}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                          active
                            ? 'bg-[#C83E37]/12 font-semibold text-[#C83E37] ring-1 ring-[#C83E37]/30'
                            : 'bg-white text-stone-600 ring-1 ring-[#E7E0D6] hover:bg-stone-100'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Search within cluster */}
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="text"
                  value={wordQuery}
                  onChange={(e) => {
                    setWordQuery(e.target.value);
                    setVisibleWordsCount(WORDS_PAGE_SIZE);
                  }}
                  placeholder={`Tìm nhanh trong chùm từ bộ ${activeGroup.nameVi}...`}
                  className="w-full rounded-xl border border-[#DDD5C9] bg-white py-1.5 pl-9 pr-8 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#C83E37] focus:outline-none focus:ring-2 focus:ring-[#C83E37]/15"
                />
                {wordQuery && (
                  <button
                    type="button"
                    onClick={() => setWordQuery('')}
                    aria-label="Xóa tìm kiếm"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-stone-400 hover:bg-stone-200/70 hover:text-stone-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Word Cards List */}
            <SubViewTransition
              transitionKey={`${selectedChar ?? 'all'}-${levelFilter}-${statusFilter}`}
              direction={wordListDirection}
            >
              {visibleWords.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#DFD7CB] bg-[#FAF8F5]/60 px-4 py-10 text-center">
                <p className="text-sm font-medium text-stone-600">
                  Không có từ nào khớp bộ lọc hiện tại
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedChar(null);
                    setLevelFilter('all');
                    setStatusFilter('all');
                    setWordQuery('');
                  }}
                  className="mt-2 text-xs font-semibold text-[#C83E37] hover:underline"
                >
                  Đặt lại bộ lọc
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {visibleWords.map((word) => (
                  <RadicalWordCard
                    key={word.id}
                    word={word}
                    highlightChar={selectedChar}
                    onPracticeWriting={onPracticeWriting}
                  />
                ))}

                {hasMoreWords && (
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleWordsCount((prev) => prev + WORDS_PAGE_SIZE)
                    }
                    className="w-full rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] py-2.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-200/70 hover:text-[#1C1917]"
                  >
                    Xem thêm ({filteredWords.length - visibleWordsCount} từ còn lại)
                  </button>
                )}
              </div>
            )}
            </SubViewTransition>
          </section>
        </SubViewTransition>
      </div>
    </div>
  );
}
