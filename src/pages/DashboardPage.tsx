import { useMemo } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  BookOpenText,
  BookText,
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Flame,
  GraduationCap,
  Headphones,
  PenTool,
  Sparkles,
  Target,
  Trophy,
  Volume2,
} from 'lucide-react';
import type { AppPage, HskLevel, QuizMode, VocabWord } from '../types';
import {
  DAILY_LIFE_WORDS,
  GRAMMAR_POINTS,
  HSK30_ALL_WORDS,
  LISTENING_TRACKS,
  READING_PASSAGES,
  getHsk30WordsByLevel,
  getListeningTracksByLevel,
  getReadingByLevel,
} from '../data';
import { getCourseLessonsByLevel } from '../data/courseLessons';
import { useProgressStore } from '../store/useProgressStore';
import { speakChinese } from '../utils/tts';
import { StatusBadge } from '../components/vocab/StatusPills';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../components/layout/PageTransition';

interface DashboardPageProps {
  onNavigate: (page: AppPage, wordId?: string) => void;
  onStartSrsReview?: () => void;
  onOpenHsk30Vocab?: () => void;
  onOpenDailyLifeVocab?: () => void;
  onOpenLevelSetup?: () => void;
  onOpenPlacementTest?: () => void;
  onOpenPromotionExam?: (level: HskLevel) => void;
}

const HSK_LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const HSK_TIER_LABELS: Record<HskLevel, string> = {
  1: 'Sơ cấp 1 · Nền tảng',
  2: 'Sơ cấp 2 · Giao tiếp cơ bản',
  3: 'Sơ cấp 3 · Sơ trung cấp',
  4: 'Trung cấp 4 · Trung cấp',
  5: 'Trung cấp 5 · Trung cao cấp',
  6: 'Trung cấp 6 · Thành thạo trung cấp',
  7: 'Cao cấp 7 · Chuyên sâu',
  8: 'Cao cấp 8 · Học thuật',
  9: 'Cao cấp 9 · Tinh thông',
};

const QUIZ_MODE_LABELS: Record<QuizMode, string> = {
  'hanzi-to-vi': 'Hán tự → Việt',
  'vi-to-hanzi': 'Việt → Hán tự',
  listening: 'Nghe hiểu',
  'pinyin-input': 'Gõ Pinyin',
  matching: 'Ghép thẻ',
  'writing-recall': 'Viết nhớ chữ',
  'fill-blank': 'Điền từ vào câu',
  'sentence-order': 'Sắp xếp câu',
  'speaking-read': 'Luyện nói · Đọc to',
  'speaking-vi-zh': 'Việt → Nói tiếng Trung',
  mixed: 'Tổng hợp',
};

function formatRelativeDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDuration(sec: number): string {
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}p ${s}s`;
}

export default function DashboardPage({
  onNavigate,
  onStartSrsReview,
  onOpenHsk30Vocab,
  onOpenDailyLifeVocab,
  onOpenLevelSetup,
  onOpenPlacementTest,
  onOpenPromotionExam,
}: DashboardPageProps) {
  const {
    progress,
    quizHistory,
    streakDays,
    masteredGrammarIds,
    readPassageIds,
    completedLessonIds,
    effectiveHskLevel,
    passedHskLevels,
    completedListeningIds,
    hskExamHistory,
    isLessonCompleted,
    isListeningCompleted,
    isPassageRead,
    getWordStatus,
    getDueWordIds,
    toggleMastered,
  } = useProgressStore();

  const overallStats = useMemo(() => {
    const total = HSK30_ALL_WORDS.length;
    let mastered = 0;
    let learning = 0;
    let practicedWriting = 0;

    for (const word of HSK30_ALL_WORDS) {
      const p = progress[word.id];
      if (!p) continue;
      if (p.status === 'mastered') mastered += 1;
      else if (p.status === 'learning') learning += 1;
      if (p.writingPracticedCount > 0) practicedWriting += 1;
    }

    const masteredPct = total > 0 ? Math.round((mastered / total) * 100) : 0;
    return {
      total,
      mastered,
      learning,
      remaining: Math.max(0, total - mastered - learning),
      practicedWriting,
      masteredPct,
    };
  }, [progress]);

  const dailyLifeStats = useMemo(() => {
    let mastered = 0;
    for (const w of DAILY_LIFE_WORDS) {
      if (progress[w.id]?.status === 'mastered') mastered += 1;
    }
    return { mastered, total: DAILY_LIFE_WORDS.length };
  }, [progress]);

  const readingStats = useMemo(() => {
    return {
      read: readPassageIds.length,
      total: READING_PASSAGES.length,
    };
  }, [readPassageIds]);

  const listeningStats = useMemo(() => {
    return {
      completed: completedListeningIds.length,
      total: LISTENING_TRACKS.length,
    };
  }, [completedListeningIds]);

  const personalizedPlan = useMemo(() => {
    const level = effectiveHskLevel;

    // 1. Next uncompleted Course Lesson at effectiveHskLevel
    const levelLessons = getCourseLessonsByLevel(level);
    const completedLessonsInLevel = levelLessons.filter((l) =>
      isLessonCompleted(l.id),
    ).length;
    const nextLesson =
      levelLessons.find((l) => !isLessonCompleted(l.id)) ?? null;

    // 2. Vocab mastery & remaining words at effectiveHskLevel
    const levelWords = getHsk30WordsByLevel(level) ?? [];
    let masteredWords = 0;
    let learningWords = 0;
    for (const w of levelWords) {
      const st = getWordStatus(w.id);
      if (st === 'mastered') masteredWords += 1;
      else if (st === 'learning') learningWords += 1;
    }
    const totalWords = levelWords.length;
    const remainingWords = Math.max(0, totalWords - masteredWords);
    const vocabPct =
      totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0;

    // 3. Next uncompleted Listening track at effectiveHskLevel
    const levelTracks = getListeningTracksByLevel(level);
    const completedTracksInLevel = levelTracks.filter((t) =>
      isListeningCompleted(t.id),
    ).length;
    const nextTrack =
      levelTracks.find((t) => !isListeningCompleted(t.id)) ?? null;

    // 4. Next unread Reading passage at effectiveHskLevel
    const levelReadings = getReadingByLevel(level);
    const readInLevel = levelReadings.filter((p) => isPassageRead(p.id)).length;
    const nextReading =
      levelReadings.find((p) => !isPassageRead(p.id)) ?? null;

    return {
      level,
      lessons: {
        completed: completedLessonsInLevel,
        total: levelLessons.length,
        next: nextLesson,
      },
      vocab: {
        mastered: masteredWords,
        learning: learningWords,
        remaining: remainingWords,
        total: totalWords,
        pct: vocabPct,
      },
      listening: {
        completed: completedTracksInLevel,
        total: levelTracks.length,
        next: nextTrack,
      },
      reading: {
        read: readInLevel,
        total: levelReadings.length,
        next: nextReading,
      },
    };
  }, [
    effectiveHskLevel,
    isLessonCompleted,
    getWordStatus,
    isListeningCompleted,
    isPassageRead,
  ]);

  const latestExam = hskExamHistory[0] ?? null;

  const dueSrsCount = useMemo(() => {
    const allIds = [
      ...HSK30_ALL_WORDS.map((w) => w.id),
      ...DAILY_LIFE_WORDS.map((w) => w.id),
    ];
    return getDueWordIds(allIds).length;
  }, [getDueWordIds]);

  const grammarStats = useMemo(() => {
    const total = GRAMMAR_POINTS.length;
    const mastered = masteredGrammarIds.length;
    const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
    return { total, mastered, pct };
  }, [masteredGrammarIds]);

  const levelStats = useMemo(() => {
    return HSK_LEVELS.map((level) => {
      const words = getHsk30WordsByLevel(level) ?? [];
      let mastered = 0;
      let learning = 0;
      for (const w of words) {
        const st = getWordStatus(w.id);
        if (st === 'mastered') mastered += 1;
        else if (st === 'learning') learning += 1;
      }
      const total = words.length;
      const units = Math.ceil(total / 25);
      const masteredPct = total > 0 ? Math.round((mastered / total) * 100) : 0;
      const learningPct = total > 0 ? Math.round((learning / total) * 100) : 0;
      return {
        level,
        total,
        units,
        mastered,
        learning,
        masteredPct,
        learningPct,
      };
    });
  }, [getWordStatus]);

  // Weak or currently learning words to review
  const reviewWords = useMemo(() => {
    const scored: { word: VocabWord; priority: number; wrongCount: number }[] =
      [];

    for (const word of HSK30_ALL_WORDS) {
      const p = progress[word.id];
      if (!p) continue;
      if (p.status === 'learning' || p.wrongCount > p.correctCount) {
        const priority =
          (p.wrongCount - p.correctCount) * 3 +
          (p.status === 'learning' ? 5 : 0);
        scored.push({ word, priority, wrongCount: p.wrongCount });
      }
    }

    scored.sort((a, b) => b.priority - a.priority);
    return scored.slice(0, 8);
  }, [progress]);

  const recentQuizzes = quizHistory.slice(0, 6);

  // SVG progress ring geometry
  const ringRadius = 50;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference * (1 - overallStats.masteredPct / 100);
  const roadmapDirection = useTransitionDirection(effectiveHskLevel);

  return (
    <div className="space-y-6">
      {/* Hero Summary Card */}
      <section className="bg-white rounded-3xl border border-[#E7E2DA] p-6 sm:p-8 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#C83E37] text-xs font-semibold border border-red-100">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                HSK 3.0 (Cấp 1–9) · Bài học · Đời sống · Luyện đọc · Ngữ pháp · SRS
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight">
              Chào mừng bạn trở lại với{' '}
              <span className="text-[#C83E37]">XueHanzi</span>
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Luyện nhớ {overallStats.total.toLocaleString('vi-VN')} từ HSK 3.0 (Cấp 1–9)
              &amp; {dailyLifeStats.total} từ đời sống thực chiến, học theo lộ trình Bài khóa,
              tự đọc {readingStats.total} đoạn văn phân cấp, học {grammarStats.total}{' '}
              điểm ngữ pháp, tập viết Khải &amp; Hành thư và 11 chế độ thi chuẩn HSK.
            </p>

            {/* Key KPI pills */}
            <div data-tour="tour-dash-kpi" className="xhz-stagger flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('lessons')}
                className="xhz-card-lift px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200/80 hover:border-indigo-400 text-left cursor-pointer"
              >
                <p className="text-[11px] font-medium text-indigo-700">
                  Bài học hoàn thành
                </p>
                <p className="text-lg font-bold text-indigo-700">
                  {completedLessonIds.length} bài
                </p>
              </button>
              <button
                type="button"
                onClick={() =>
                  onOpenHsk30Vocab ? onOpenHsk30Vocab() : onNavigate('vocab')
                }
                className="xhz-card-lift px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200/80 hover:border-emerald-400 text-left cursor-pointer"
              >
                <p className="text-[11px] font-medium text-emerald-700">
                  HSK 3.0 đã thuộc
                </p>
                <p className="text-lg font-bold text-[#15803D]">
                  {overallStats.mastered}{' '}
                  <span className="text-xs font-medium opacity-75">
                    / {overallStats.total.toLocaleString('vi-VN')}
                  </span>
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  onOpenDailyLifeVocab
                    ? onOpenDailyLifeVocab()
                    : onNavigate('vocab')
                }
                className="xhz-card-lift px-3.5 py-2 rounded-xl bg-teal-50 border border-teal-200/80 hover:border-teal-400 text-left cursor-pointer"
              >
                <p className="text-[11px] font-medium text-teal-700">
                  Từ đời sống đã thuộc
                </p>
                <p className="text-lg font-bold text-teal-700">
                  {dailyLifeStats.mastered}{' '}
                  <span className="text-xs font-medium opacity-75">
                    / {dailyLifeStats.total}
                  </span>
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('listening')}
                className="xhz-card-lift px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200/80 hover:border-rose-400 text-left cursor-pointer"
              >
                <p className="text-[11px] font-medium text-[#C83E37]">
                  Bài nghe hoàn thành
                </p>
                <p className="text-lg font-bold text-[#C83E37]">
                  {listeningStats.completed}{' '}
                  <span className="text-xs font-medium opacity-75">
                    / {listeningStats.total}
                  </span>
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('reading')}
                className="xhz-card-lift px-3.5 py-2 rounded-xl bg-violet-50 border border-violet-200/80 hover:border-violet-400 text-left cursor-pointer"
              >
                <p className="text-[11px] font-medium text-violet-700">
                  Bài đọc hoàn thành
                </p>
                <p className="text-lg font-bold text-violet-700">
                  {readingStats.read}{' '}
                  <span className="text-xs font-medium opacity-75">
                    / {readingStats.total}
                  </span>
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('grammar')}
                className="xhz-card-lift px-3.5 py-2 rounded-xl bg-sky-50 border border-sky-200/80 hover:border-sky-400 text-left cursor-pointer"
              >
                <p className="text-[11px] font-medium text-sky-700">
                  Ngữ pháp đã nắm
                </p>
                <p className="text-lg font-bold text-sky-700">
                  {grammarStats.mastered}{' '}
                  <span className="text-xs font-medium opacity-75">
                    / {grammarStats.total}
                  </span>
                </p>
              </button>

              <div className="xhz-card-lift px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200/80">
                <p className="text-[11px] font-medium text-amber-700">
                  Đang học
                </p>
                <p className="text-lg font-bold text-[#D97706]">
                  {overallStats.learning}
                </p>
              </div>

              <div className="xhz-card-lift px-3.5 py-2 rounded-xl bg-orange-50 border border-orange-200/80">
                <p className="text-[11px] font-medium text-orange-700">
                  Chuỗi học
                </p>
                <p className="text-lg font-bold text-orange-600 inline-flex items-center gap-1">
                  <Flame className="w-4 h-4 fill-orange-500" />
                  {streakDays} ngày
                </p>
              </div>
            </div>
          </div>

          {/* Progress Ring */}
          <div className="flex items-center justify-center shrink-0">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r={ringRadius}
                  fill="none"
                  stroke="#F0ECE6"
                  strokeWidth="10"
                />
                <circle
                  cx="60"
                  cy="60"
                  r={ringRadius}
                  fill="none"
                  stroke="#15803D"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                  className="transition-all duration-700"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-bold text-[#1C1917]">
                  {overallStats.masteredPct}%
                </span>
                <span className="text-[11px] font-medium text-stone-500">
                  HSK 1–9
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personalized HSK Level Roadmap Card */}
      <section className="bg-white rounded-3xl border border-[#E7E2DA] p-5 sm:p-6 shadow-xs space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-[#C83E37] text-xs font-bold border border-red-200">
                <Target className="w-3.5 h-3.5" />
                <span>Mục tiêu hiện tại · HSK {effectiveHskLevel}</span>
              </span>
              <span className="text-xs font-medium text-stone-500">
                {HSK_TIER_LABELS[effectiveHskLevel]}
              </span>
              {passedHskLevels.map((lv) => (
                <span
                  key={lv}
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#15803D] border border-emerald-200 text-[11px] font-bold"
                >
                  <Trophy className="w-3 h-3" />
                  <span>HSK {lv} ✓</span>
                </span>
              ))}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#1C1917] tracking-tight">
              Lộ trình cá nhân hóa · HSK {effectiveHskLevel}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenPromotionExam?.(effectiveHskLevel)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <Award className="w-4 h-4 shrink-0" />
              <span>Thi đánh giá &amp; Lên cấp HSK {effectiveHskLevel}</span>
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenLevelSetup
                  ? onOpenLevelSetup()
                  : onOpenPlacementTest?.()
              }
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-stone-100 text-[#1C1917] border border-[#E7E2DA] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Compass className="w-4 h-4 text-[#C83E37] shrink-0" />
              <span>Đổi trình độ / Test xếp lớp</span>
            </button>
          </div>
        </div>

        {/* 4 Tailored Recommendation Cards for effectiveHskLevel */}
        <SubViewTransition
          transitionKey={`roadmap-hsk-${effectiveHskLevel}`}
          direction={roadmapDirection}
        >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* 1. Next Course Lesson */}
          <button
            type="button"
            onClick={() => onNavigate('lessons')}
            className="xhz-card-lift group rounded-2xl bg-[#FAF8F5] hover:bg-white border border-[#E7E2DA] hover:border-[#C83E37] p-4 text-left cursor-pointer flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-indigo-700">
                  Bài học HSK {effectiveHskLevel}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-stone-500">
                {personalizedPlan.lessons.completed}/{personalizedPlan.lessons.total}
              </span>
            </div>
            <div className="space-y-1">
              {personalizedPlan.lessons.next ? (
                <>
                  <p className="text-xs font-bold text-[#1C1917] line-clamp-1">
                    Bài {personalizedPlan.lessons.next.lessonNumber}:{' '}
                    {personalizedPlan.lessons.next.titleVi}
                  </p>
                  <p className="font-kai text-sm text-[#C83E37] line-clamp-1">
                    {personalizedPlan.lessons.next.titleZh}
                  </p>
                </>
              ) : (
                <p className="text-xs font-semibold text-[#15803D]">
                  Đã hoàn thành toàn bộ {personalizedPlan.lessons.total} bài HSK{' '}
                  {effectiveHskLevel}!
                </p>
              )}
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#C83E37]">
              <span>
                {personalizedPlan.lessons.next ? 'Học bài tiếp theo' : 'Ôn lại bài học'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

          {/* 2. Vocabulary Mastery */}
          <button
            type="button"
            onClick={() =>
              onOpenHsk30Vocab ? onOpenHsk30Vocab() : onNavigate('vocab')
            }
            className="xhz-card-lift group rounded-2xl bg-[#FAF8F5] hover:bg-white border border-[#E7E2DA] hover:border-[#C83E37] p-4 text-left cursor-pointer flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-[#15803D] flex items-center justify-center shrink-0">
                  <BookOpen className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#15803D]">
                  Từ vựng HSK {effectiveHskLevel}
                </span>
              </div>
              <span className="text-[11px] font-bold text-[#15803D]">
                {personalizedPlan.vocab.pct}%
              </span>
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-bold text-[#1C1917]">
                Đã thuộc {personalizedPlan.vocab.mastered.toLocaleString('vi-VN')}/
                {personalizedPlan.vocab.total.toLocaleString('vi-VN')} từ
              </p>
              <div className="h-1.5 w-full rounded-full bg-[#E7E2DA] overflow-hidden">
                <div
                  className="h-full bg-[#15803D] transition-all duration-500"
                  style={{ width: `${personalizedPlan.vocab.pct}%` }}
                />
              </div>
              <p className="text-[11px] text-stone-500">
                Còn {personalizedPlan.vocab.remaining.toLocaleString('vi-VN')} từ cần chinh phục
              </p>
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#C83E37]">
              <span>Mở kho từ HSK {effectiveHskLevel}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

          {/* 3. Next Listening Track */}
          <button
            type="button"
            onClick={() => onNavigate('listening')}
            className="xhz-card-lift group rounded-2xl bg-[#FAF8F5] hover:bg-white border border-[#E7E2DA] hover:border-[#C83E37] p-4 text-left cursor-pointer flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-rose-50 text-[#C83E37] flex items-center justify-center shrink-0">
                  <Headphones className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-[#C83E37]">
                  Luyện nghe HSK {effectiveHskLevel}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-stone-500">
                {personalizedPlan.listening.completed}/{personalizedPlan.listening.total}
              </span>
            </div>
            <div className="space-y-1">
              {personalizedPlan.listening.next ? (
                <>
                  <p className="text-xs font-bold text-[#1C1917] line-clamp-1">
                    {personalizedPlan.listening.next.titleVi}
                  </p>
                  <p className="font-kai text-sm text-[#C83E37] line-clamp-1">
                    {personalizedPlan.listening.next.titleZh}
                  </p>
                </>
              ) : (
                <p className="text-xs font-semibold text-[#15803D]">
                  Đã hoàn thành {personalizedPlan.listening.total}/
                  {personalizedPlan.listening.total} bài nghe HSK{' '}
                  {effectiveHskLevel}!
                </p>
              )}
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#C83E37]">
              <span>
                {personalizedPlan.listening.next
                  ? 'Luyện bài nghe tiếp'
                  : 'Nghe lại & Shadowing'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>

          {/* 4. Next Reading Passage */}
          <button
            type="button"
            onClick={() => onNavigate('reading')}
            className="xhz-card-lift group rounded-2xl bg-[#FAF8F5] hover:bg-white border border-[#E7E2DA] hover:border-[#C83E37] p-4 text-left cursor-pointer flex flex-col justify-between gap-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-violet-50 text-violet-700 flex items-center justify-center shrink-0">
                  <BookOpenText className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-violet-700">
                  Luyện đọc HSK {effectiveHskLevel}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-stone-500">
                {personalizedPlan.reading.read}/{personalizedPlan.reading.total}
              </span>
            </div>
            <div className="space-y-1">
              {personalizedPlan.reading.next ? (
                <>
                  <p className="text-xs font-bold text-[#1C1917] line-clamp-1">
                    {personalizedPlan.reading.next.titleVi}
                  </p>
                  <p className="font-kai text-sm text-violet-700 line-clamp-1">
                    {personalizedPlan.reading.next.titleZh}
                  </p>
                </>
              ) : (
                <p className="text-xs font-semibold text-[#15803D]">
                  Đã đọc hết {personalizedPlan.reading.total} bài HSK{' '}
                  {effectiveHskLevel}!
                </p>
              )}
            </div>
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#C83E37]">
              <span>
                {personalizedPlan.reading.next
                  ? 'Đọc bài tiếp theo'
                  : 'Mở kho bài đọc'}
              </span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </button>
        </div>
        </SubViewTransition>

        {/* Latest HSK Promotion Exam Result Summary */}
        {latestExam && (
          <div className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="font-bold text-[#1C1917]">
                Lần thi đánh giá gần nhất: HSK {latestExam.level}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full font-bold border ${
                  latestExam.passed
                    ? 'bg-emerald-50 text-[#15803D] border-emerald-200'
                    : 'bg-amber-50 text-[#D97706] border-amber-200'
                }`}
              >
                {latestExam.passed
                  ? latestExam.promotedTo
                    ? `Đậu · Lên HSK ${latestExam.promotedTo}`
                    : `Đậu HSK ${latestExam.level}`
                  : 'Chưa đạt (cần ≥75%)'}
              </span>
              <span className="font-semibold text-[#1C1917]">
                {latestExam.score}/{latestExam.total} ({Math.round(latestExam.accuracy)}%)
              </span>
              <span className="text-stone-500">
                · {formatDuration(latestExam.durationSec)} ·{' '}
                {formatRelativeDate(latestExam.timestamp)}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="px-2 py-0.5 rounded-lg bg-white border border-[#E7E2DA] text-stone-700 font-medium">
                Nghe: {latestExam.skills.listening.correct}/{latestExam.skills.listening.total}
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-white border border-[#E7E2DA] text-stone-700 font-medium">
                Từ vựng: {latestExam.skills.vocab.correct}/{latestExam.skills.vocab.total}
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-white border border-[#E7E2DA] text-stone-700 font-medium">
                Ngữ pháp: {latestExam.skills.grammar.correct}/{latestExam.skills.grammar.total}
              </span>
              <span className="px-2 py-0.5 rounded-lg bg-white border border-[#E7E2DA] text-stone-700 font-medium">
                Viết: {latestExam.skills.writing.correct}/{latestExam.skills.writing.total}
              </span>
            </div>
          </div>
        )}
      </section>

      {/* SRS Due Today Banner Card */}
      <section className="bg-gradient-to-r from-[#FFF7F5] via-white to-[#FAF8F5] rounded-2xl border border-[#E7D8D4] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#C83E37] text-white flex items-center justify-center shrink-0 shadow-xs">
            <Brain className="w-6 h-6" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-bold text-[#1C1917]">
                Từ cần ôn hôm nay (SRS)
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-50 text-[#C83E37] border border-red-200">
                {dueSrsCount} từ đến hạn
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              {dueSrsCount > 0
                ? 'Ôn tập lặp lại ngắt quãng ngay để khóa chặt trí nhớ dài hạn trước khi quên.'
                : 'Tuyệt vời! Hiện chưa có từ nào quá hạn. Đánh dấu từ "Đang học" hoặc luyện thẻ ghi nhớ để xây dựng lịch ôn SRS.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() =>
            onStartSrsReview ? onStartSrsReview() : onNavigate('vocab')
          }
          className="shrink-0 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <span>{dueSrsCount > 0 ? 'Bắt đầu ôn SRS ngay' : 'Mở Thẻ SRS'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Quick Action Cards */}
      <section data-tour="tour-dash-actions" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <button
          type="button"
          onClick={() => onNavigate('lessons')}
          className="xhz-card-lift group bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#C83E37] p-5 text-left cursor-pointer flex flex-col justify-between gap-4"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#C83E37] group-hover:translate-x-0.5 transition-all" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#1C1917]">Bài học HSK</h2>
            <p className="text-xs text-stone-500 mt-1">
              Lộ trình bài khóa HSK 3.0 cấp 1–9: Từ vựng, Ngữ pháp, Hội thoại &amp;
              Kiểm tra cuối bài.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('vocab')}
          className="xhz-card-lift group bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#C83E37] p-5 text-left cursor-pointer flex flex-col justify-between gap-4"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-red-50 text-[#C83E37] flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#C83E37] group-hover:translate-x-0.5 transition-all" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#1C1917]">Học từ mới</h2>
            <p className="text-xs text-stone-500 mt-1">
              {overallStats.total.toLocaleString('vi-VN')} từ HSK 3.0 &amp;{' '}
              {dailyLifeStats.total} từ đời sống kèm Hán-Việt, chiết tự và SRS.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('reading')}
          className="xhz-card-lift group bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#C83E37] p-5 text-left cursor-pointer flex flex-col justify-between gap-4"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-violet-50 text-violet-700 flex items-center justify-center">
              <BookOpenText className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#C83E37] group-hover:translate-x-0.5 transition-all" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#1C1917]">
              Luyện đọc đoạn văn ngắn
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              {readingStats.total} bài đọc HSK 1–9 tương tác: bấm tra từ ngay,
              nghe đọc &amp; trả lời câu hỏi.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('grammar')}
          className="xhz-card-lift group bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#C83E37] p-5 text-left cursor-pointer flex flex-col justify-between gap-4"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <BookText className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#C83E37] group-hover:translate-x-0.5 transition-all" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#1C1917]">
              Ngữ pháp HSK ({grammarStats.mastered}/{grammarStats.total})
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              {grammarStats.total} mẫu câu cốt lõi HSK 1–9 với công thức &amp;
              lưu ý lỗi hay gặp.
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('writing')}
          className="xhz-card-lift group bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#C83E37] p-5 text-left cursor-pointer flex flex-col justify-between gap-4"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-[#D97706] flex items-center justify-center">
              <PenTool className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#C83E37] group-hover:translate-x-0.5 transition-all" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#1C1917]">
              Luyện viết chữ
            </h2>
            <p className="text-xs text-stone-500 mt-1">
              Chấm nét chuẩn Khải thư (楷书) và cẩm nang bút lông Hành thư
              (行书).
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('quiz')}
          className="xhz-card-lift group bg-white rounded-2xl border border-[#E7E2DA] hover:border-[#C83E37] p-5 text-left cursor-pointer flex flex-col justify-between gap-4"
        >
          <div className="flex items-start justify-between">
            <div className="w-11 h-11 rounded-xl bg-emerald-50 text-[#15803D] flex items-center justify-center">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-[#C83E37] group-hover:translate-x-0.5 transition-all" />
          </div>
          <div>
            <h2 className="text-base font-bold text-[#1C1917]">Làm bài test</h2>
            <p className="text-xs text-stone-500 mt-1">
              11 chế độ kiểm tra gồm Điền từ, Sắp xếp câu và kiểm tra từ Đời
              sống.
            </p>
          </div>
        </button>
      </section>

      {/* Progress per HSK 3.0 Level */}
      <section className="bg-white rounded-2xl border border-[#E7E2DA] p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#1C1917]">
              Tiến độ theo cấp độ HSK 3.0
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Xanh lá: Đã thuộc · Vàng cam: Đang học
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('vocab')}
            className="text-xs font-semibold text-[#C83E37] hover:underline cursor-pointer"
          >
            Xem kho từ vựng →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {levelStats.map((item) => (
            <div
              key={item.level}
              className="rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] p-4 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-[#1C1917]">
                  HSK {item.level}
                </span>
                <span className="text-xs font-bold text-[#15803D]">
                  {item.masteredPct}%
                </span>
              </div>

              <p className="text-[11px] text-stone-500">
                {HSK_TIER_LABELS[item.level]} · {item.units} nhóm ·{' '}
                {item.total.toLocaleString('vi-VN')} từ
              </p>

              <div className="h-2 w-full rounded-full bg-[#E7E2DA] overflow-hidden flex">
                <div
                  className="h-full bg-[#15803D] transition-all duration-500"
                  style={{ width: `${item.masteredPct}%` }}
                />
                <div
                  className="h-full bg-[#D97706] transition-all duration-500"
                  style={{ width: `${item.learningPct}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-[11px] text-stone-600">
                <span>
                  Thuộc:{' '}
                  <strong className="text-[#15803D]">{item.mastered}</strong>/
                  {item.total}
                </span>
                <span>
                  Đang học:{' '}
                  <strong className="text-[#D97706]">{item.learning}</strong>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom 2 Columns: Weak/Learning Words + Recent Quiz History */}
      <div data-tour="tour-dash-history" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Words to Review */}
        <section className="bg-white rounded-2xl border border-[#E7E2DA] p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#1C1917]">
                Từ cần ôn tập
              </h2>
              <p className="text-xs text-stone-500">
                Các từ đang học hoặc hay nhầm trong bài kiểm tra
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="text-xs font-semibold text-[#C83E37] hover:underline cursor-pointer"
            >
              Ôn bằng Quiz →
            </button>
          </div>

          {reviewWords.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-8 text-center">
              <p className="font-kai text-4xl text-stone-300 mb-2">好</p>
              <p className="text-sm font-medium text-stone-600">
                Chưa có từ nào cần ôn tập gấp.
              </p>
              <p className="text-xs text-stone-400 mt-1">
                Hãy bắt đầu đánh dấu từ &ldquo;Đang học&rdquo; hoặc làm một bài
                kiểm tra ngắn!
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#F0ECE6]">
              {reviewWords.map(({ word, wrongCount }) => {
                const st = getWordStatus(word.id);
                return (
                  <div
                    key={word.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => speakChinese(word.hanzi)}
                        title="Nghe phát âm"
                        className="shrink-0 w-8 h-8 rounded-lg bg-[#FAF8F5] hover:bg-red-50 text-stone-500 hover:text-[#C83E37] border border-[#E7E2DA] flex items-center justify-center cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-kai text-xl font-semibold text-[#1C1917]">
                            {word.hanzi}
                          </span>
                          <span className="text-xs font-medium text-[#C83E37]">
                            {word.pinyin}
                          </span>
                          {wrongCount > 0 && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-50 text-[#C83E37] font-medium">
                              Sai {wrongCount} lần
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-stone-600 truncate">
                          {word.meaningVi}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <StatusBadge status={st} />
                      <button
                        type="button"
                        onClick={() => toggleMastered(word.id)}
                        title="Đánh dấu đã thuộc"
                        className="p-1.5 rounded-lg text-stone-400 hover:text-[#15803D] hover:bg-emerald-50 transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate('writing', word.id)}
                        title="Tập viết chữ này"
                        className="p-1.5 rounded-lg text-stone-400 hover:text-[#C83E37] hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <PenTool className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Recent Quiz History */}
        <section className="bg-white rounded-2xl border border-[#E7E2DA] p-5 sm:p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-bold text-[#1C1917]">
                Lịch sử bài kiểm tra gần đây
              </h2>
              <p className="text-xs text-stone-500">
                Tự động lưu lại kết quả các lần thi của bạn
              </p>
            </div>
            <Clock className="w-4 h-4 text-stone-400" />
          </div>

          {recentQuizzes.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-8 text-center">
              <p className="font-kai text-4xl text-stone-300 mb-2">考</p>
              <p className="text-sm font-medium text-stone-600">
                Bạn chưa hoàn thành bài kiểm tra nào.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="mt-3 px-4 py-2 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Làm bài test đầu tiên
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#E7E2DA] text-[11px] font-semibold text-stone-500 uppercase">
                    <th className="pb-2 pr-3">Chế độ</th>
                    <th className="pb-2 pr-3">Cấp độ</th>
                    <th className="pb-2 pr-3">Điểm</th>
                    <th className="pb-2 pr-3">Thời gian</th>
                    <th className="pb-2 text-right">Ngày</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0ECE6] text-xs">
                  {recentQuizzes.map((entry) => (
                    <tr key={entry.id}>
                      <td className="py-2.5 pr-3 font-medium text-[#1C1917]">
                        {QUIZ_MODE_LABELS[entry.mode] ?? entry.mode}
                      </td>
                      <td className="py-2.5 pr-3 text-stone-600">
                        HSK {entry.levels.join(', ')}
                      </td>
                      <td className="py-2.5 pr-3">
                        <span
                          className={`font-semibold ${
                            entry.accuracy >= 80
                              ? 'text-[#15803D]'
                              : entry.accuracy >= 50
                                ? 'text-[#D97706]'
                                : 'text-[#C83E37]'
                          }`}
                        >
                          {entry.score}/{entry.total} (
                          {Math.round(entry.accuracy)}%)
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 text-stone-500">
                        {formatDuration(entry.durationSec)}
                      </td>
                      <td className="py-2.5 text-right text-stone-400 whitespace-nowrap">
                        {formatRelativeDate(entry.timestamp)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
