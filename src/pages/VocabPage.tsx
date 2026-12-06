import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  Brain,
  Briefcase,
  Check,
  CheckCheck,
  ClipboardCheck,
  Coffee,
  Film,
  Heart,
  Home,
  Landmark,
  Layers,
  List,
  MessageCircle,
  Network,
  Search,
  Shirt,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Train,
  Utensils,
  X,
} from 'lucide-react';
import type {
  AppPage,
  DailyLifeThemeId,
  HskLevel,
  SrsRating,
  WordStatus,
} from '../types';
import {
  DAILY_LIFE_THEMES,
  DAILY_LIFE_WORDS,
  HSK30_ALL_WORDS,
  getHsk30LessonCount,
  getHsk30WordsByLevel,
  getWordHanViet,
} from '../data';
import { useProgressStore } from '../store/useProgressStore';
import { stripPinyinTones } from '../utils/pinyin';
import VocabListView, {
  type VocabDisplayItem,
} from '../components/vocab/VocabListView';
import VocabFlashcardView from '../components/vocab/VocabFlashcardView';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../components/layout/PageTransition';

const RadicalsPage = lazy(() => import('./RadicalsPage'));
const VocabSpeakingModal = lazy(
  () => import('../components/vocab/VocabSpeakingModal'),
);

type VocabSourceMode = 'hsk30' | 'daily-life' | 'radicals';

interface VocabPageProps {
  onPracticeWriting: (wordId: string) => void;
  onStartQuiz: () => void;
  onNavigate?: (page: AppPage, wordId?: string) => void;
  initialSrsMode?: boolean;
  onConsumeInitialSrs?: () => void;
  initialSource?: VocabSourceMode | null;
  onConsumeInitialSource?: () => void;
}

const HSK_LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const DAILY_LIFE_LEVELS: HskLevel[] = [1, 2, 3, 4];

const STATUS_FILTERS: { value: 'all' | WordStatus; label: string }[] = [
  { value: 'all', label: 'Tất cả' },
  { value: 'new', label: 'Chưa học' },
  { value: 'learning', label: 'Đang học' },
  { value: 'mastered', label: 'Đã thuộc' },
];

const DAILY_THEME_ICONS: Record<string, typeof Coffee> = {
  Utensils,
  ShoppingBag,
  MessageCircle,
  Briefcase,
  Train,
  Smartphone,
  Sparkles,
  Home,
  Heart,
  Shirt,
  Film,
  Landmark,
};

function DailyThemeIcon({
  name,
  className = 'w-3.5 h-3.5 shrink-0',
}: {
  name: string;
  className?: string;
}) {
  const Icon = DAILY_THEME_ICONS[name];
  if (Icon) {
    return <Icon className={className} />;
  }
  return <Coffee className={className} />;
}

export default function VocabPage({
  onPracticeWriting,
  onStartQuiz,
  onNavigate,
  initialSrsMode = false,
  onConsumeInitialSrs,
  initialSource = null,
  onConsumeInitialSource,
}: VocabPageProps) {
  const {
    targetHskLevel,
    getWordStatus,
    getWordProgress,
    setWordStatus,
    bulkSetStatus,
    rateSrsWord,
    getDueWordIds,
  } = useProgressStore();

  const [sourceMode, setSourceMode] = useState<VocabSourceMode>(
    initialSource ?? 'hsk30',
  );
  const [selectedLevel, setSelectedLevel] = useState<HskLevel | 'all'>(
    initialSrsMode || initialSource === 'daily-life'
      ? 'all'
      : (targetHskLevel ?? 'all'),
  );
  const prevTargetLevelRef = useRef<HskLevel | null>(targetHskLevel);
  const [selectedLesson, setSelectedLesson] = useState<number | 'all'>('all');
  const [selectedTheme, setSelectedTheme] = useState<DailyLifeThemeId | 'all'>(
    'all',
  );
  const [statusFilter, setStatusFilter] = useState<'all' | WordStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'flashcard'>(
    initialSrsMode ? 'flashcard' : 'list',
  );
  const [srsMode, setSrsMode] = useState<boolean>(initialSrsMode);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [speakingWord, setSpeakingWord] = useState<VocabDisplayItem | null>(
    null,
  );

  useEffect(() => {
    if (initialSrsMode) {
      setSourceMode('hsk30');
      setSelectedLevel('all');
      setSelectedLesson('all');
      setStatusFilter('all');
      setViewMode('flashcard');
      setSrsMode(true);
      onConsumeInitialSrs?.();
    }
  }, [initialSrsMode, onConsumeInitialSrs]);

  useEffect(() => {
    if (initialSource) {
      setSourceMode(initialSource);
      setSelectedLesson('all');
      setStatusFilter('all');
      setSrsMode(false);
      setViewMode('list');
      if (initialSource === 'daily-life') {
        setSelectedLevel('all');
        setSelectedTheme('all');
      } else {
        setSelectedLevel(targetHskLevel ?? 'all');
      }
      onConsumeInitialSource?.();
    }
  }, [initialSource, onConsumeInitialSource, targetHskLevel]);

  useEffect(() => {
    if (prevTargetLevelRef.current !== targetHskLevel) {
      prevTargetLevelRef.current = targetHskLevel;
      if (targetHskLevel !== null && !srsMode && sourceMode === 'hsk30') {
        setSelectedLevel(targetHskLevel);
      }
    }
  }, [targetHskLevel, srsMode, sourceMode]);

  const themeMetaMap = useMemo(() => {
    const map = new Map<DailyLifeThemeId, (typeof DAILY_LIFE_THEMES)[number]>();
    for (const t of DAILY_LIFE_THEMES) {
      map.set(t.id, t);
    }
    return map;
  }, []);

  const dailyLifeDisplayWords = useMemo<VocabDisplayItem[]>(() => {
    return DAILY_LIFE_WORDS.map((w) => ({
      id: w.id,
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      meaningVi: w.meaningVi,
      pos: w.pos,
      level: w.level,
      lesson: 0,
      example: w.example,
      isDailyLife: true,
      themeNameVi: themeMetaMap.get(w.theme)?.nameVi,
      usageNoteVi: w.usageNoteVi,
    }));
  }, [themeMetaMap]);

  const dailyLifeCountByTheme = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const w of DAILY_LIFE_WORDS) {
      counts[w.theme] = (counts[w.theme] ?? 0) + 1;
    }
    return counts;
  }, []);

  const hsk30LessonGroups = useMemo(() => {
    if (sourceMode !== 'hsk30' || selectedLevel === 'all') return [];
    const totalGroups = getHsk30LessonCount(selectedLevel);
    const levelWords = getHsk30WordsByLevel(selectedLevel) ?? [];
    const counts = new Map<number, number>();
    for (const w of levelWords) {
      counts.set(w.lesson, (counts.get(w.lesson) ?? 0) + 1);
    }
    return Array.from({ length: totalGroups }, (_, idx) => {
      const lesson = idx + 1;
      return { lesson, count: counts.get(lesson) ?? 0 };
    });
  }, [sourceMode, selectedLevel]);

  useEffect(() => {
    setSelectedLesson('all');
  }, [selectedLevel, sourceMode]);

  useEffect(() => {
    if (!savedNotice) return;
    const timer = window.setTimeout(() => setSavedNotice(null), 1800);
    return () => window.clearTimeout(timer);
  }, [savedNotice]);

  // Scope words for progress bar & bulk mark
  const scopeWords = useMemo<VocabDisplayItem[]>(() => {
    if (sourceMode === 'radicals') {
      return [];
    }
    if (sourceMode === 'daily-life') {
      return dailyLifeDisplayWords.filter((item, idx) => {
        const raw = DAILY_LIFE_WORDS[idx];
        if (selectedTheme !== 'all' && raw.theme !== selectedTheme) {
          return false;
        }
        if (selectedLevel !== 'all' && item.level !== selectedLevel) {
          return false;
        }
        return true;
      });
    }

    const base =
      selectedLevel === 'all'
        ? HSK30_ALL_WORDS
        : (getHsk30WordsByLevel(selectedLevel) ?? []);
    if (selectedLevel !== 'all' && selectedLesson !== 'all') {
      return base.filter((w) => w.lesson === selectedLesson);
    }
    return base;
  }, [
    sourceMode,
    dailyLifeDisplayWords,
    selectedTheme,
    selectedLevel,
    selectedLesson,
  ]);

  // Due SRS words inside current scope
  const dueWordIdSet = useMemo(() => {
    const dueIds = getDueWordIds(scopeWords.map((w) => w.id));
    return new Set(dueIds);
  }, [scopeWords, getDueWordIds]);

  const allDueCount = useMemo(() => {
    const allIds = [
      ...HSK30_ALL_WORDS.map((w) => w.id),
      ...DAILY_LIFE_WORDS.map((w) => w.id),
    ];
    return getDueWordIds(allIds).length;
  }, [getDueWordIds]);

  // Filtered words (Scope + Status + Search)
  const filteredWords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const qNoTone = q ? stripPinyinTones(q).toLowerCase() : '';

    return scopeWords.filter((word) => {
      if (statusFilter !== 'all' && getWordStatus(word.id) !== statusFilter) {
        return false;
      }
      if (!q) return true;

      if (word.hanzi.includes(q)) return true;
      if (word.meaningVi.toLowerCase().includes(q)) return true;
      if (word.pinyin.toLowerCase().includes(q)) return true;
      if (word.usageNoteVi && word.usageNoteVi.toLowerCase().includes(q)) {
        return true;
      }
      const hv = getWordHanViet(word.hanzi);
      if (hv && hv.toLowerCase().includes(q)) return true;
      if (
        qNoTone &&
        stripPinyinTones(word.pinyin).toLowerCase().includes(qNoTone)
      ) {
        return true;
      }
      return false;
    });
  }, [scopeWords, statusFilter, searchQuery, getWordStatus]);

  // Flashcard deck: either SRS due words or all filtered words
  const flashcardWords = useMemo(() => {
    if (!srsMode) return filteredWords;
    return filteredWords.filter((w) => dueWordIdSet.has(w.id));
  }, [srsMode, filteredWords, dueWordIdSet]);

  // Scope progress stats
  const scopeStats = useMemo(() => {
    let mastered = 0;
    let learning = 0;
    for (const w of scopeWords) {
      const st = getWordStatus(w.id);
      if (st === 'mastered') mastered += 1;
      else if (st === 'learning') learning += 1;
    }
    const total = scopeWords.length;
    const masteredPct = total > 0 ? Math.round((mastered / total) * 100) : 0;
    const learningPct = total > 0 ? Math.round((learning / total) * 100) : 0;
    return { total, mastered, learning, masteredPct, learningPct };
  }, [scopeWords, getWordStatus]);

  const currentThemeMeta = useMemo(() => {
    if (sourceMode !== 'daily-life' || selectedTheme === 'all') return null;
    return themeMetaMap.get(selectedTheme) ?? null;
  }, [sourceMode, selectedTheme, themeMetaMap]);

  const handleStatusChange = (wordId: string, status: WordStatus) => {
    setWordStatus(wordId, status);
    setSavedNotice('Đã lưu');
  };

  const handleRateSrs = (wordId: string, rating: SrsRating) => {
    rateSrsWord(wordId, rating);
    const labelMap: Record<SrsRating, string> = {
      again: 'Đã lưu · Ôn lại sau 1 phút',
      hard: 'Đã lưu · Lên lịch ôn lại sớm',
      good: 'Đã lưu · Đã dãn lịch ôn tập',
      easy: 'Đã lưu · Đánh dấu đã thuộc',
    };
    setSavedNotice(labelMap[rating]);
  };

  const handleBulkMastered = () => {
    const targetWords = filteredWords.length > 0 ? filteredWords : scopeWords;
    if (targetWords.length === 0) return;
    const ids = targetWords.map((w) => w.id);
    bulkSetStatus(ids, 'mastered');
    setSavedNotice(`Đã lưu · Đánh dấu ${ids.length} từ đã thuộc`);
  };

  const handleToggleSrsQuick = () => {
    if (!srsMode) {
      setViewMode('flashcard');
      setSrsMode(true);
    } else {
      setSrsMode(false);
    }
  };

  const handleSwitchSource = (next: VocabSourceMode) => {
    setSourceMode(next);
    setSearchQuery('');
    setStatusFilter('all');
    setSelectedLesson('all');
    setSrsMode(false);
    if (next === 'daily-life') {
      setSelectedLevel('all');
      setSelectedTheme('all');
    } else if (next === 'hsk30') {
      setSelectedLevel(targetHskLevel ?? 1);
    }
  };

  const allScopeMastered =
    scopeStats.total > 0 && scopeStats.mastered === scopeStats.total;

  const vocabOrder =
    (sourceMode === 'hsk30' ? 0 : sourceMode === 'daily-life' ? 1 : 2) * 10000 +
    (viewMode === 'list' ? 0 : srsMode ? 2 : 1) * 1000 +
    (selectedLevel === 'all' ? 0 : selectedLevel) * 50 +
    (selectedTheme === 'all'
      ? 0
      : Math.max(0, DAILY_LIFE_THEMES.findIndex((t) => t.id === selectedTheme)) + 1);
  const vocabDirection = useTransitionDirection(vocabOrder);

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight">
            {sourceMode === 'hsk30'
              ? 'Kho từ vựng HSK 3.0 (Cấp 1–9)'
              : sourceMode === 'daily-life'
                ? 'Từ vựng Đời sống Thực chiến'
                : 'Bộ thủ & Chiết tự Liên tưởng'}
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            {sourceMode === 'hsk30'
              ? `Chuẩn mới HSK 3.0 (${HSK30_ALL_WORDS.length.toLocaleString('vi-VN')} từ cấp 1–9) · Chia nhóm 25 từ · Hán-Việt · Chiết tự · SRS`
              : sourceMode === 'daily-life'
                ? `${DAILY_LIFE_WORDS.length} từ & khẩu ngữ hiện đại người Trung Quốc dùng hằng ngày kèm cách dùng thực tế`
                : 'Học 1 bộ thủ — nhớ sâu hàng chục chữ Hán & từ vựng HSK 1–9 cùng gốc nghĩa kèm 61 chữ đa âm, đa nghĩa'}
          </p>
        </div>

        {sourceMode !== 'radicals' ? (
          <div data-tour="tour-vocab-modes" className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
            {savedNotice && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-[#15803D] border border-emerald-200">
                <Check className="w-3.5 h-3.5" />
                {savedNotice}
              </span>
            )}

            {/* Quick SRS Review Button */}
            <button
              type="button"
              onClick={handleToggleSrsQuick}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                srsMode && viewMode === 'flashcard'
                  ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                  : 'bg-white text-[#C83E37] border-[#C83E37]/30 hover:bg-red-50'
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              <span>Ôn SRS ({allDueCount})</span>
            </button>

            {/* List vs Flashcard Toggle */}
            <div className="inline-flex items-center bg-[#F5F1EB] p-1 rounded-xl border border-[#E7E2DA]">
              <button
                type="button"
                onClick={() => {
                  setViewMode('list');
                  setSrsMode(false);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-white text-[#C83E37] shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1917]'
                }`}
              >
                <List className="w-4 h-4" />
                <span>Danh sách</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('flashcard')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  viewMode === 'flashcard'
                    ? 'bg-white text-[#C83E37] shadow-xs'
                    : 'text-stone-600 hover:text-[#1C1917]'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Thẻ ghi nhớ</span>
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD2] bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1917] shadow-2xs transition hover:border-[#C83E37]/40 hover:text-[#C83E37] cursor-pointer self-start sm:self-auto"
          >
            <ClipboardCheck className="h-4 w-4 text-[#C83E37]" />
            Kiểm tra từ vựng
          </button>
        )}
      </div>

      {/* Top Source Switcher: HSK 3.0 Chuẩn mới vs Đời sống vs Bộ thủ */}
      <div data-tour="tour-vocab-source" className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => handleSwitchSource('hsk30')}
          className={`flex items-center justify-between gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            sourceMode === 'hsk30'
              ? 'bg-white border-indigo-600 ring-2 ring-indigo-600/15 shadow-xs'
              : 'bg-white/70 border-[#E7E2DA] hover:bg-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                sourceMode === 'hsk30'
                  ? 'bg-indigo-600 text-white'
                  : 'bg-indigo-50 text-indigo-600 border border-indigo-200/80'
              }`}
            >
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 flex-wrap">
                <p className="text-sm font-bold text-[#1C1917]">
                  HSK 3.0 Mới ({HSK30_ALL_WORDS.length.toLocaleString('vi-VN')})
                </p>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                  MỚI
                </span>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                Trọn bộ Cấp 1–9 chuẩn mới · Chia nhóm 25 từ
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleSwitchSource('daily-life')}
          className={`flex items-center justify-between gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            sourceMode === 'daily-life'
              ? 'bg-white border-teal-600 ring-2 ring-teal-600/15 shadow-xs'
              : 'bg-white/70 border-[#E7E2DA] hover:bg-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                sourceMode === 'daily-life'
                  ? 'bg-teal-600 text-white'
                  : 'bg-teal-50 text-teal-600 border border-teal-200/80'
              }`}
            >
              <Coffee className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#1C1917]">
                Đời sống ({DAILY_LIFE_WORDS.length})
              </p>
              <p className="text-xs text-stone-500 mt-0.5">
                {DAILY_LIFE_THEMES.length} chủ đề giao tiếp thực chiến hằng ngày
              </p>
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => handleSwitchSource('radicals')}
          className={`flex items-center justify-between gap-3 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
            sourceMode === 'radicals'
              ? 'bg-white border-[#C83E37] ring-2 ring-[#C83E37]/15 shadow-xs'
              : 'bg-white/70 border-[#E7E2DA] hover:bg-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                sourceMode === 'radicals'
                  ? 'bg-[#C83E37] text-white'
                  : 'bg-red-50 text-[#C83E37] border border-red-200/80'
              }`}
            >
              <Network className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#1C1917]">
                Bộ thủ liên tưởng
              </p>
              <p className="text-xs text-stone-500 mt-0.5">
                Chiết tự 3.026 chữ theo bộ thủ & 61 chữ đa âm
              </p>
            </div>
          </div>
        </button>
      </div>

      {sourceMode === 'radicals' ? (
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-20 text-sm text-stone-500">
              Đang tải bảng bộ thủ...
            </div>
          }
        >
          <RadicalsPage
            embedded
            onPracticeWriting={onPracticeWriting}
            onNavigate={(page, wordId) => {
              if (onNavigate) {
                onNavigate(page, wordId);
              } else if (page === 'quiz') {
                onStartQuiz();
              }
            }}
          />
        </Suspense>
      ) : (
        <>
          {/* Filter Bar Card */}
      <div data-tour="tour-vocab-filters" className="bg-white rounded-2xl border border-[#E7E2DA] p-4 sm:p-5 space-y-4">
        {/* Daily Life Theme Filter Pills */}
        {sourceMode === 'daily-life' && (
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
              Chọn chủ đề đời sống
            </p>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSelectedTheme('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  selectedTheme === 'all'
                    ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                    : 'bg-[#FAF8F5] text-stone-700 border-[#E7E2DA] hover:bg-stone-100'
                }`}
              >
                Tất cả chủ đề ({DAILY_LIFE_WORDS.length})
              </button>
              {DAILY_LIFE_THEMES.map((theme) => {
                const active = selectedTheme === theme.id;
                const count = dailyLifeCountByTheme[theme.id] ?? 0;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedTheme(theme.id)}
                    title={theme.descriptionVi}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                        : 'bg-[#FAF8F5] text-stone-700 border-[#E7E2DA] hover:bg-stone-100'
                    }`}
                  >
                    <DailyThemeIcon name={theme.iconName} />
                    <span>{theme.nameVi}</span>
                    <span className="opacity-75">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Level Tabs + Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* HSK Level Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedLevel('all')}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                selectedLevel === 'all'
                  ? sourceMode === 'hsk30'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                  : 'bg-[#FAF8F5] text-stone-700 border-[#E7E2DA] hover:bg-stone-100'
              }`}
            >
              {sourceMode === 'hsk30'
                ? `Tất cả (${HSK30_ALL_WORDS.length.toLocaleString('vi-VN')})`
                : 'Mọi độ khó'}
            </button>
            {(sourceMode === 'daily-life' ? DAILY_LIFE_LEVELS : HSK_LEVELS).map((lvl) => {
              const count =
                sourceMode === 'hsk30'
                  ? (getHsk30WordsByLevel(lvl) ?? []).length
                  : DAILY_LIFE_WORDS.filter(
                      (w) =>
                        w.level === lvl &&
                        (selectedTheme === 'all' ||
                          w.theme === selectedTheme),
                    ).length;
              const active = selectedLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? sourceMode === 'hsk30'
                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                        : 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                      : 'bg-[#FAF8F5] text-stone-700 border-[#E7E2DA] hover:bg-stone-100'
                  }`}
                >
                  {sourceMode === 'daily-life' ? `~HSK ${lvl}` : `HSK ${lvl}`}{' '}
                  <span className="opacity-80">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm Hán tự, Pinyin, Hán-Việt, nghĩa..."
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

        {/* Unit Dropdown (HSK 3.0 mode) + Status Filter */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-[#F0ECE6]">
          <div className="flex flex-wrap items-center gap-2.5">
            {sourceMode === 'hsk30' && selectedLevel !== 'all' && (
              <select
                value={selectedLesson === 'all' ? 'all' : String(selectedLesson)}
                onChange={(e) =>
                  setSelectedLesson(
                    e.target.value === 'all' ? 'all' : Number(e.target.value),
                  )
                }
                aria-label="Chọn nhóm từ HSK 3.0"
                className="px-3 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] text-xs sm:text-sm font-medium text-[#1C1917] focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 max-w-full sm:max-w-sm"
              >
                <option value="all">
                  Tất cả nhóm ({hsk30LessonGroups.length} nhóm)
                </option>
                {hsk30LessonGroups.map((g) => (
                  <option key={`hsk30-${selectedLevel}-${g.lesson}`} value={g.lesson}>
                    Nhóm {g.lesson} ({g.count} từ)
                  </option>
                ))}
              </select>
            )}

            {/* Status Filter Pills */}
            <div className="inline-flex flex-wrap items-center gap-1 bg-[#FAF8F5] p-1 rounded-xl border border-[#E7E2DA]">
              {STATUS_FILTERS.map((sf) => (
                <button
                  key={sf.value}
                  type="button"
                  onClick={() => setStatusFilter(sf.value)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    statusFilter === sf.value
                      ? 'bg-white text-[#1C1917] shadow-xs ring-1 ring-[#E7E2DA]'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  {sf.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={filteredWords.length === 0 || allScopeMastered}
              onClick={handleBulkMastered}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-50 hover:bg-[#15803D] text-[#15803D] hover:text-white border border-emerald-200 hover:border-[#15803D] transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              <CheckCheck className="w-4 h-4" />
              <span>
                {sourceMode === 'hsk30' && selectedLesson !== 'all'
                  ? 'Đánh dấu cả nhóm đã thuộc'
                  : 'Đánh dấu danh sách đã thuộc'}
              </span>
            </button>

            <button
              type="button"
              onClick={onStartQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#FAF8F5] hover:bg-[#C83E37] text-[#C83E37] hover:text-white border border-[#C83E37]/30 transition-colors cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4" />
              <span>Kiểm tra ngay</span>
            </button>
          </div>
        </div>

        {/* Scope Progress Bar */}
        <div className="pt-2 border-t border-[#F0ECE6] space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="font-medium text-stone-700">
              {currentThemeMeta ? (
                <span className="inline-flex items-center gap-1.5 flex-wrap">
                  <DailyThemeIcon
                    name={currentThemeMeta.iconName}
                    className="w-4 h-4 text-teal-600 shrink-0"
                  />
                  <strong className="text-[#1C1917]">
                    {currentThemeMeta.nameVi}
                  </strong>{' '}
                  <span className="text-stone-500">
                    — {currentThemeMeta.descriptionVi}
                  </span>
                </span>
              ) : sourceMode === 'daily-life' ? (
                <span>
                  Tiến độ bộ {DAILY_LIFE_WORDS.length} từ vựng Đời sống thực chiến
                </span>
              ) : sourceMode === 'hsk30' ? (
                selectedLevel === 'all' ? (
                  <span>
                    Tiến độ toàn bộ HSK 3.0 Mới (Cấp 1–9 ·{' '}
                    {HSK30_ALL_WORDS.length.toLocaleString('vi-VN')} từ)
                  </span>
                ) : selectedLesson !== 'all' ? (
                  <span>
                    Tiến độ HSK 3.0 Cấp {selectedLevel} · Nhóm {selectedLesson}
                  </span>
                ) : (
                  <span>Tiến độ HSK 3.0 · Cấp {selectedLevel}</span>
                )
              ) : (
                <span>Tiến độ từ vựng Đời sống</span>
              )}
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="text-[#15803D] font-semibold">
                Đã thuộc: {scopeStats.mastered}/{scopeStats.total} (
                {scopeStats.masteredPct}%)
              </span>
              <span className="text-[#D97706] font-medium">
                Đang học: {scopeStats.learning}
              </span>
              <span className="text-stone-500">
                Đang hiện: {filteredWords.length} từ
              </span>
            </div>
          </div>

          <div className="h-2 w-full rounded-full bg-[#F0ECE6] overflow-hidden flex">
            <div
              className="h-full bg-[#15803D] transition-all duration-500"
              style={{ width: `${scopeStats.masteredPct}%` }}
            />
            <div
              className="h-full bg-[#D97706] transition-all duration-500"
              style={{ width: `${scopeStats.learningPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main List or Flashcard View */}
      <div data-tour="tour-vocab-list">
        <SubViewTransition
          transitionKey={`${sourceMode}-${selectedLevel}-${selectedTheme}-${selectedLesson}-${statusFilter}-${viewMode}-${srsMode ? 'srs' : 'std'}`}
          direction={vocabDirection}
        >
          {viewMode === 'list' ? (
            <VocabListView
              words={filteredWords}
              getWordStatus={getWordStatus}
              onStatusChange={handleStatusChange}
              onPracticeWriting={onPracticeWriting}
              onPracticeSpeaking={setSpeakingWord}
            />
          ) : (
            <VocabFlashcardView
              words={flashcardWords}
              getWordStatus={getWordStatus}
              getWordProgress={getWordProgress}
              onStatusChange={handleStatusChange}
              onRateSrs={handleRateSrs}
              onPracticeWriting={onPracticeWriting}
              onPracticeSpeaking={setSpeakingWord}
              srsMode={srsMode}
              dueCount={dueWordIdSet.size}
              onToggleSrsMode={() => setSrsMode((v) => !v)}
            />
          )}
        </SubViewTransition>
      </div>
        </>
      )}

      {speakingWord && (
        <Suspense fallback={null}>
          <VocabSpeakingModal
            word={speakingWord}
            onClose={() => setSpeakingWord(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
