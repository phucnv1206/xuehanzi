import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  HelpCircle,
  Keyboard,
  Library,
  Lock,
  MessageSquare,
  Radio,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import type { AppPage, HskLevel, ListeningMode } from '../types';
import { LISTENING_TRACKS, READING_PASSAGES } from '../data';
import { COURSE_LESSONS } from '../data/courseLessons';
import { useProgressStore } from '../store/useProgressStore';
import { stopSpeaking } from '../utils/tts';
import ListeningDialogueQuiz from '../components/listening/ListeningDialogueQuiz';
import ListeningDictation from '../components/listening/ListeningDictation';
import ListeningPodcastPlayer from '../components/listening/ListeningPodcastPlayer';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../components/layout/PageTransition';
import {
  convertCourseLessonToTrack,
  convertReadingPassageToTrack,
  wrapStandardListeningTracks,
  type ExtendedListeningTrack,
} from '../components/listening/listeningHelpers';

type TrackSourceTab = 'standard' | 'extended';
type ExtendedSubFilter = 'all' | 'course' | 'reading';
type CompletionFilter = 'all' | 'todo' | 'done';

const HSK_LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const PAGE_SIZE = 12;

const MODE_META: {
  id: ListeningMode;
  label: string;
  shortLabel: string;
  desc: string;
  icon: typeof Headphones;
}[] = [
  {
    id: 'dialogue-quiz',
    label: 'Nghe hội thoại & Câu hỏi HSK',
    shortLabel: 'Hội thoại HSK',
    desc: 'Nghe tuần tự A/B chuẩn đề thi, giới hạn lượt nghe & mở kịch bản sau khi nộp',
    icon: MessageSquare,
  },
  {
    id: 'dictation',
    label: 'Nghe chép chính tả & Điền từ',
    shortLabel: 'Nghe chép',
    desc: 'Chọn mảnh ghép (HSK 1–4) hoặc tự gõ Hán tự / Pinyin kèm chấm lỗi tức thì',
    icon: Keyboard,
  },
  {
    id: 'podcast',
    label: 'Podcast & Shadowing',
    shortLabel: 'Podcast',
    desc: 'Phụ đề 4 cấp độ (Ẩn → Pinyin → Hán → Đầy đủ) & lặp câu A–B nhại giọng',
    icon: Radio,
  },
];

export default function ListeningPage({
  onNavigate: _onNavigate,
}: {
  onNavigate?: (page: AppPage) => void;
}) {
  const {
    effectiveHskLevel,
    targetHskLevel,
    completedListeningIds,
    isListeningCompleted,
    markListeningCompleted,
  } = useProgressStore();

  const [activeMode, setActiveMode] = useState<ListeningMode>('dialogue-quiz');
  const [sourceTab, setSourceTab] = useState<TrackSourceTab>('standard');
  const [extendedSubFilter, setExtendedSubFilter] =
    useState<ExtendedSubFilter>('all');
  const [levelFilter, setLevelFilter] = useState<HskLevel | 'all'>(
    () => targetHskLevel ?? 'all',
  );
  const [completionFilter, setCompletionFilter] =
    useState<CompletionFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);

  // Sync default level filter whenever user changes their targetHskLevel
  useEffect(() => {
    setLevelFilter(targetHskLevel ?? 'all');
  }, [targetHskLevel]);

  // Always stop TTS on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  // Build standard & extended track pools lazily via useMemo
  const standardTracks = useMemo<ExtendedListeningTrack[]>(
    () => wrapStandardListeningTracks(LISTENING_TRACKS),
    [],
  );

  const extendedTracks = useMemo<ExtendedListeningTrack[]>(() => {
    const fromCourses = COURSE_LESSONS.filter((l) => l.dialogue.length > 0).map(
      convertCourseLessonToTrack,
    );
    const fromReadings = READING_PASSAGES.filter(
      (p) => p.sentences.length > 0,
    ).map(convertReadingPassageToTrack);
    return [...fromCourses, ...fromReadings];
  }, []);

  const allTracksMap = useMemo(() => {
    const map = new Map<string, ExtendedListeningTrack>();
    for (const t of standardTracks) map.set(t.id, t);
    for (const t of extendedTracks) map.set(t.id, t);
    return map;
  }, [standardTracks, extendedTracks]);

  const completedSet = useMemo(
    () => new Set(completedListeningIds),
    [completedListeningIds],
  );

  const standardCompletedCount = useMemo(
    () => standardTracks.filter((t) => completedSet.has(t.id)).length,
    [standardTracks, completedSet],
  );

  const standardProgressPct =
    standardTracks.length > 0
      ? Math.round((standardCompletedCount / standardTracks.length) * 100)
      : 0;

  const currentSourcePool = useMemo(() => {
    if (sourceTab === 'standard') return standardTracks;
    if (extendedSubFilter === 'course') {
      return extendedTracks.filter((t) => t.sourceKind === 'course-dialogue');
    }
    if (extendedSubFilter === 'reading') {
      return extendedTracks.filter((t) => t.sourceKind === 'reading-passage');
    }
    return extendedTracks;
  }, [sourceTab, extendedSubFilter, standardTracks, extendedTracks]);

  const levelCounts = useMemo(() => {
    const counts: Record<HskLevel, { total: number; done: number }> = {
      1: { total: 0, done: 0 },
      2: { total: 0, done: 0 },
      3: { total: 0, done: 0 },
      4: { total: 0, done: 0 },
      5: { total: 0, done: 0 },
      6: { total: 0, done: 0 },
      7: { total: 0, done: 0 },
      8: { total: 0, done: 0 },
      9: { total: 0, done: 0 },
    };
    for (const t of currentSourcePool) {
      counts[t.level].total += 1;
      if (completedSet.has(t.id)) {
        counts[t.level].done += 1;
      }
    }
    return counts;
  }, [currentSourcePool, completedSet]);

  const filteredTracks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return currentSourcePool.filter((t) => {
      if (levelFilter !== 'all' && t.level !== levelFilter) return false;
      const done = isListeningCompleted(t.id);
      if (completionFilter === 'done' && !done) return false;
      if (completionFilter === 'todo' && done) return false;

      if (q) {
        const hay =
          `${t.titleZh} ${t.titlePinyin} ${t.titleVi} ${t.summaryVi} ${t.category} ${t.sourceBadge}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    currentSourcePool,
    levelFilter,
    completionFilter,
    searchQuery,
    isListeningCompleted,
  ]);

  // Reset pagination whenever filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [sourceTab, extendedSubFilter, levelFilter, completionFilter, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredTracks.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const pagedTracks = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredTracks.slice(start, start + PAGE_SIZE);
  }, [filteredTracks, safePage]);

  const activeTrack = activeTrackId
    ? allTracksMap.get(activeTrackId) ?? null
    : null;

  const activeIndexInFiltered = useMemo(() => {
    if (!activeTrackId) return -1;
    return filteredTracks.findIndex((t) => t.id === activeTrackId);
  }, [activeTrackId, filteredTracks]);

  const handleOpenTrack = (
    track: ExtendedListeningTrack,
    preferredMode?: ListeningMode,
  ) => {
    stopSpeaking();
    const targetMode =
      preferredMode ??
      (track.sourceKind === 'course-dialogue' && activeMode === 'dialogue-quiz'
        ? 'podcast'
        : activeMode);
    setActiveMode(targetMode);
    setActiveTrackId(track.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwitchMode = (mode: ListeningMode) => {
    stopSpeaking();
    setActiveMode(mode);
  };

  const handleBackToLibrary = () => {
    stopSpeaking();
    setActiveTrackId(null);
  };

  const handleNextTrack = () => {
    stopSpeaking();
    if (filteredTracks.length <= 1) return;
    const nextIdx =
      activeIndexInFiltered >= 0
        ? (activeIndexInFiltered + 1) % filteredTracks.length
        : 0;
    const next = filteredTracks[nextIdx];
    if (next) {
      setActiveTrackId(next.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const roomDirection = useTransitionDirection(
    activeTrack ? activeIndexInFiltered + 1 : 0,
  );
  const modeIndex = MODE_META.findIndex((m) => m.id === activeMode);
  const modeDirection = useTransitionDirection(modeIndex >= 0 ? modeIndex : 0);
  const libraryOrder =
    (sourceTab === 'standard' ? 0 : 1) * 10000 +
    (levelFilter === 'all' ? 0 : levelFilter) * 500 +
    (extendedSubFilter === 'all' ? 0 : extendedSubFilter === 'course' ? 1 : 2) *
      100 +
    (completionFilter === 'all' ? 0 : completionFilter === 'todo' ? 1 : 2) * 20 +
    safePage;
  const libraryDirection = useTransitionDirection(libraryOrder);

  return (
    <SubViewTransition
      transitionKey={activeTrack ? `track-${activeTrack.id}` : 'listening-library'}
      direction={roomDirection}
    >
      {activeTrack ? (
        <div className="mx-auto max-w-5xl space-y-5 pb-12">
          {/* Top Room Navigation & Mode Switcher */}
          <div className="rounded-2xl border border-[#E7E2DA] bg-white p-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBackToLibrary}
                className="inline-flex items-center gap-2 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] px-3.5 py-2 text-xs font-bold text-[#44403C] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
              >
                <ArrowLeft className="h-4 w-4" />
                Quay lại thư viện nghe
              </button>

              {/* 3-Mode Switcher inside Track Room */}
              <div
                data-tour="tour-listening-modes"
                className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-1"
              >
                {MODE_META.map((m) => {
                  const Icon = m.icon;
                  const selected = activeMode === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => handleSwitchMode(m.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                        selected
                          ? 'bg-[#C83E37] text-white shadow-xs'
                          : 'text-[#57534E] hover:bg-white hover:text-[#1C1917]'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {m.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Active Listening Mode Component */}
          <SubViewTransition
            transitionKey={`${activeTrack.id}-${activeMode}`}
            direction={modeDirection}
          >
            {activeMode === 'dialogue-quiz' && (
              <ListeningDialogueQuiz
                track={activeTrack}
                isCompleted={isListeningCompleted(activeTrack.id)}
                onCompleted={markListeningCompleted}
                onSwitchMode={handleSwitchMode}
                onNextTrack={
                  filteredTracks.length > 1 ? handleNextTrack : undefined
                }
              />
            )}

            {activeMode === 'dictation' && (
              <ListeningDictation
                track={activeTrack}
                isCompleted={isListeningCompleted(activeTrack.id)}
                onCompleted={markListeningCompleted}
                onNextTrack={
                  filteredTracks.length > 1 ? handleNextTrack : undefined
                }
              />
            )}

            {activeMode === 'podcast' && (
              <ListeningPodcastPlayer
                track={activeTrack}
                isCompleted={isListeningCompleted(activeTrack.id)}
                onCompleted={markListeningCompleted}
                onNextTrack={
                  filteredTracks.length > 1 ? handleNextTrack : undefined
                }
              />
            )}
          </SubViewTransition>
        </div>
      ) : (
        <div className="mx-auto max-w-6xl space-y-6 pb-12">
      {/* Hero Header Card */}
      <div className="rounded-3xl border border-[#E7E2DA] bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C83E37]/20 bg-[#C83E37]/8 px-3 py-1 text-xs font-bold text-[#C83E37]">
              <Headphones className="h-3.5 w-3.5" />
              Luyện nghe HSK 3.0 · Cấp 1–9
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#1C1917] sm:text-3xl">
              Phòng Luyện Nghe Toàn Diện
            </h1>
            <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
              Rèn phản xạ tiếng Trung tự nhiên với{' '}
              <strong>{standardTracks.length} bài nghe chuẩn HSK 3.0</strong>{' '}
              (đầy đủ câu hỏi + kịch bản) và{' '}
              <strong>
                {extendedTracks.length} hội thoại bài khóa & bài đọc mở rộng
              </strong>{' '}
              qua 3 chế độ chuyên sâu.
            </p>
          </div>

          {/* Progress Summary Box */}
          <div className="min-w-[230px] rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-[#57534E]">
              <span>Tiến độ bài nghe chuẩn HSK</span>
              <span className="font-bold text-[#C83E37]">
                {standardProgressPct}%
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E7E2DA]">
              <div
                className="h-full rounded-full bg-[#15803D] transition-all duration-500"
                style={{ width: `${standardProgressPct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-[#78716C]">
              <span>
                Đã hoàn thành:{' '}
                <strong className="text-[#1C1917]">
                  {standardCompletedCount}/{standardTracks.length}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#C83E37]">
                <Target className="h-3.5 w-3.5" />
                Mục tiêu HSK {effectiveHskLevel}
              </span>
            </div>
          </div>
        </div>

        {/* 3 Listening Modes Selector (data-tour="tour-listening-modes") */}
        <div
          data-tour="tour-listening-modes"
          className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3"
        >
          {MODE_META.map((m) => {
            const Icon = m.icon;
            const selected = activeMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => handleSwitchMode(m.id)}
                className={`group rounded-2xl border p-4 text-left transition xhz-card-lift ${
                  selected
                    ? 'border-[#C83E37] bg-[#C83E37]/6 ring-1 ring-[#C83E37]/25'
                    : 'border-[#E7E2DA] bg-[#FAF8F5] hover:border-[#C83E37]/40 hover:bg-white'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
                      selected
                        ? 'bg-[#C83E37] text-white'
                        : 'bg-white text-[#C83E37] border border-[#E7E2DA]'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  {selected && (
                    <span className="rounded-full bg-[#C83E37] px-2.5 py-0.5 text-[10px] font-bold text-white">
                      Đang chọn
                    </span>
                  )}
                </div>
                <div className="mt-2.5 text-sm font-bold text-[#1C1917]">
                  {m.label}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#78716C]">
                  {m.desc}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Source Switcher + HSK 1-9 Level Filter + Search */}
      <div className="space-y-4 rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-xs">
        {/* Track Source Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-1">
            <button
              type="button"
              onClick={() => setSourceTab('standard')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                sourceTab === 'standard'
                  ? 'bg-[#C83E37] text-white shadow-xs'
                  : 'text-[#57534E] hover:bg-white hover:text-[#1C1917]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Bài nghe chuẩn HSK ({standardTracks.length} bài)
            </button>
            <button
              type="button"
              onClick={() => setSourceTab('extended')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                sourceTab === 'extended'
                  ? 'bg-[#C83E37] text-white shadow-xs'
                  : 'text-[#57534E] hover:bg-white hover:text-[#1C1917]'
              }`}
            >
              <Library className="h-3.5 w-3.5" />
              Bài khóa & Bài đọc mở rộng ({extendedTracks.length} bài)
            </button>
          </div>

          {/* Search & Completion Status */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#A8A29E]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tiêu đề, chủ đề, Hán tự..."
                className="w-56 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] py-2 pr-3 pl-9 text-xs text-[#1C1917] outline-none transition focus:border-[#C83E37] focus:bg-white sm:w-64"
              />
            </div>

            <div className="inline-flex rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-0.5 text-xs">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'todo', label: 'Chưa nghe' },
                  { id: 'done', label: 'Đã xong' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCompletionFilter(item.id)}
                  className={`rounded-lg px-2.5 py-1.5 font-semibold transition ${
                    completionFilter === item.id
                      ? 'bg-white text-[#C83E37] shadow-xs'
                      : 'text-[#78716C] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sub-filter when in Extended Source */}
        {sourceTab === 'extended' && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] px-3.5 py-2.5 text-xs">
            <span className="text-[#57534E]">
              Nguồn mở rộng phù hợp tuyệt vời cho{' '}
              <strong>Nghe chép chính tả</strong> và{' '}
              <strong>Podcast & Shadowing</strong>:
            </span>
            <div className="inline-flex items-center gap-1">
              {(
                [
                  { id: 'all', label: 'Tất cả nguồn mở rộng' },
                  { id: 'course', label: 'Hội thoại Bài khóa' },
                  { id: 'reading', label: 'Bài đọc HSK 1–9' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setExtendedSubFilter(f.id)}
                  className={`rounded-lg px-2.5 py-1 font-semibold transition ${
                    extendedSubFilter === f.id
                      ? 'bg-[#C83E37] text-white'
                      : 'bg-white text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* HSK 1-9 Level Filter Bar (data-tour="tour-listening-levels") */}
        <div
          data-tour="tour-listening-levels"
          className="flex flex-wrap items-center gap-1.5 pt-1"
        >
          <button
            type="button"
            onClick={() => setLevelFilter('all')}
            className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
              levelFilter === 'all'
                ? 'border-[#C83E37] bg-[#C83E37] text-white shadow-xs'
                : 'border-[#E7E2DA] bg-[#FAF8F5] text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#1C1917]'
            }`}
          >
            Tất cả ({currentSourcePool.length})
          </button>

          {HSK_LEVELS.map((lvl) => {
            const stat = levelCounts[lvl];
            const isSelected = levelFilter === lvl;
            const isTarget = effectiveHskLevel === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setLevelFilter(lvl)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  isSelected
                    ? 'border-[#C83E37] bg-[#C83E37] text-white shadow-xs'
                    : isTarget
                      ? 'border-[#C83E37]/45 bg-[#C83E37]/8 text-[#C83E37] hover:bg-[#C83E37]/14'
                      : 'border-[#E7E2DA] bg-[#FAF8F5] text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#1C1917]'
                }`}
              >
                <span>HSK {lvl}</span>
                <span
                  className={`text-[10px] font-semibold ${
                    isSelected ? 'text-white/85' : 'text-[#78716C]'
                  }`}
                >
                  ({stat.done}/{stat.total})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Track Library Grid (data-tour="tour-listening-list") */}
      <div data-tour="tour-listening-list" className="space-y-4">
        <SubViewTransition
          transitionKey={`${sourceTab}-${extendedSubFilter}-${levelFilter}-${completionFilter}-${safePage}`}
          direction={libraryDirection}
          className="space-y-4"
        >
        <div className="flex items-center justify-between text-xs text-[#78716C]">
          <span>
            Hiển thị{' '}
            <strong className="text-[#1C1917]">{filteredTracks.length}</strong>{' '}
            bài nghe
            {levelFilter !== 'all' ? ` · HSK ${levelFilter}` : ''}
          </span>
          <span>
            Chế độ mở mặc định:{' '}
            <strong className="text-[#C83E37]">
              {MODE_META.find((m) => m.id === activeMode)?.shortLabel}
            </strong>
          </span>
        </div>

        {pagedTracks.length === 0 ? (
          <div className="rounded-2xl border border-[#E7E2DA] bg-white p-10 text-center">
            <Headphones className="mx-auto h-10 w-10 text-[#D6D3D1]" />
            <h3 className="mt-3 text-base font-bold text-[#1C1917]">
              Không tìm thấy bài nghe phù hợp
            </h3>
            <p className="mt-1 text-xs text-[#78716C]">
              Hãy thử chọn cấp độ HSK khác hoặc xóa từ khóa tìm kiếm.
            </p>
            <button
              type="button"
              onClick={() => {
                setLevelFilter('all');
                setCompletionFilter('all');
                setSearchQuery('');
              }}
              className="mt-4 rounded-xl bg-[#C83E37] px-4 py-2 text-xs font-bold text-white hover:bg-[#A9322C]"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pagedTracks.map((track) => {
              const done = isListeningCompleted(track.id);
              return (
                <div
                  key={track.id}
                  onClick={() => handleOpenTrack(track)}
                  className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-xs transition xhz-card-lift hover:border-[#C83E37]/45"
                >
                  <div>
                    {/* Badges row */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[#C83E37] px-2.5 py-0.5 text-[11px] font-bold text-white">
                          HSK {track.level}
                        </span>
                        <span className="rounded-full border border-[#E7E2DA] bg-[#FAF8F5] px-2 py-0.5 text-[11px] font-medium text-[#57534E]">
                          {track.category}
                        </span>
                      </div>

                      {done ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D]/12 px-2 py-0.5 text-[11px] font-bold text-[#15803D]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Xong
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#D97706]/10 px-2 py-0.5 text-[10px] font-semibold text-[#B45309]">
                          <Lock className="h-3 w-3" />
                          {track.playLimitHint} lần
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3 className="mt-3 text-base font-bold text-[#1C1917] transition group-hover:text-[#C83E37]">
                      {track.titleVi}
                    </h3>
                    <div className="font-kai mt-0.5 text-sm text-[#78716C]">
                      {track.titleZh}
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#78716C]">
                      {track.summaryVi}
                    </p>
                  </div>

                  {/* Metadata & Quick Mode Launchers */}
                  <div className="mt-4 border-t border-[#E7E2DA] pt-3">
                    <div className="flex items-center justify-between text-[11px] text-[#78716C]">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5" />
                          {track.lines.length} câu thoại
                        </span>
                        {track.questions.length > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <HelpCircle className="h-3.5 w-3.5" />
                            {track.questions.length} câu hỏi
                          </span>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 font-bold text-[#C83E37]">
                        Bắt đầu
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                      </span>
                    </div>

                    {/* Quick 3-mode pills */}
                    <div
                      className="mt-2.5 flex flex-wrap gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {track.questions.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            handleOpenTrack(track, 'dialogue-quiz')
                          }
                          className="rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-2 py-1 text-[11px] font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                        >
                          Hội thoại
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleOpenTrack(track, 'dictation')}
                        className="rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-2 py-1 text-[11px] font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                      >
                        Nghe chép
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenTrack(track, 'podcast')}
                        className="rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-2 py-1 text-[11px] font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                      >
                        Podcast
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination for larger extended catalog */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-2">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E7E2DA] bg-white px-3 py-2 text-xs font-semibold text-[#44403C] hover:border-[#C83E37]/40 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
              Trang trước
            </button>
            <span className="px-3 text-xs font-semibold text-[#57534E]">
              Trang {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E7E2DA] bg-white px-3 py-2 text-xs font-semibold text-[#44403C] hover:border-[#C83E37]/40 disabled:opacity-40"
            >
              Trang sau
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
        </SubViewTransition>
      </div>
        </div>
      )}
    </SubViewTransition>
  );
}
