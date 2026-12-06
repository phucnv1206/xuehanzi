import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookText,
  CheckCircle2,
  ClipboardCheck,
  Flag,
  GraduationCap,
  MessageSquareText,
  PlayCircle,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import type { AppPage, CourseLesson, HskLevel } from '../types';
import {
  COURSE_LESSONS,
  getCourseLessonById,
  getCourseLessonsByLevel,
} from '../data/courseLessons';
import { useProgressStore } from '../store/useProgressStore';
import LessonDetailView from '../components/lessons/LessonDetailView';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../components/layout/PageTransition';

interface LessonsPageProps {
  onNavigate?: (page: AppPage, wordId?: string) => void;
  onPracticeWriting?: (wordId: string) => void;
}

type StatusFilter = 'all' | 'todo' | 'done';

const STATUS_FILTER_ORDER: StatusFilter[] = ['all', 'todo', 'done'];
const HSK_LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const MILESTONE_SIZE = 5;

const LEVEL_BADGE: Record<HskLevel, string> = {
  1: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  2: 'bg-sky-50 text-sky-700 border-sky-200',
  3: 'bg-amber-50 text-amber-700 border-amber-200',
  4: 'bg-rose-50 text-[#C83E37] border-rose-200',
  5: 'bg-violet-50 text-violet-700 border-violet-200',
  6: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  7: 'bg-teal-50 text-teal-700 border-teal-200',
  8: 'bg-orange-50 text-orange-700 border-orange-200',
  9: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
};

const LEVEL_SUBTITLE: Record<HskLevel, string> = {
  1: 'Nhập môn giao tiếp cơ bản',
  2: 'Sinh hoạt & công việc hằng ngày',
  3: 'Giao tiếp độc lập & tường thuật',
  4: 'Thảo luận chuyên đề & công sở',
  5: 'Đọc hiểu báo chí & diễn đạt sâu',
  6: 'Tranh luận xã hội & học thuật',
  7: 'Cao cấp I · Kinh tế & Văn hóa',
  8: 'Cao cấp II · Khoa học & Quản trị',
  9: 'Cao cấp III · Học thuật & Tinh hoa',
};

interface LessonMilestone {
  index: number;
  startNum: number;
  endNum: number;
  allLessons: CourseLesson[];
  visibleLessons: CourseLesson[];
  completedCount: number;
}

export default function LessonsPage({
  onNavigate,
  onPracticeWriting,
}: LessonsPageProps) {
  const {
    isLessonCompleted,
    completedLessonIds,
    targetHskLevel,
    effectiveHskLevel,
  } = useProgressStore();
  const [selectedLevel, setSelectedLevel] = useState<HskLevel>(effectiveHskLevel);
  const prevTargetLevelRef = useRef<HskLevel | null>(targetHskLevel);

  useEffect(() => {
    if (prevTargetLevelRef.current !== targetHskLevel) {
      prevTargetLevelRef.current = targetHskLevel;
      if (targetHskLevel !== null) {
        setSelectedLevel(targetHskLevel);
      }
    }
  }, [targetHskLevel]);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const activeLesson = useMemo(
    () => (activeLessonId ? getCourseLessonById(activeLessonId) : undefined),
    [activeLessonId],
  );

  const levelLessons = useMemo(
    () => getCourseLessonsByLevel(selectedLevel),
    [selectedLevel],
  );

  const nextResumeLesson = useMemo(() => {
    const firstTodoInLevel = levelLessons.find((l) => !isLessonCompleted(l.id));
    if (firstTodoInLevel) return firstTodoInLevel;
    return levelLessons[0];
  }, [levelLessons, isLessonCompleted]);

  const milestones = useMemo<LessonMilestone[]>(() => {
    if (levelLessons.length === 0) return [];
    const q = searchQuery.trim().toLowerCase();

    const groups: LessonMilestone[] = [];
    for (let i = 0; i < levelLessons.length; i += MILESTONE_SIZE) {
      const slice = levelLessons.slice(i, i + MILESTONE_SIZE);
      const completedCount = slice.filter((l) => isLessonCompleted(l.id)).length;

      const visibleLessons = slice.filter((lesson) => {
        const done = isLessonCompleted(lesson.id);
        if (statusFilter === 'done' && !done) return false;
        if (statusFilter === 'todo' && done) return false;
        if (!q) return true;
        return (
          lesson.titleZh.toLowerCase().includes(q) ||
          lesson.titlePinyin.toLowerCase().includes(q) ||
          lesson.titleVi.toLowerCase().includes(q) ||
          lesson.summaryVi.toLowerCase().includes(q) ||
          `bài ${lesson.lessonNumber}`.includes(q)
        );
      });

      groups.push({
        index: groups.length + 1,
        startNum: slice[0].lessonNumber,
        endNum: slice[slice.length - 1].lessonNumber,
        allLessons: slice,
        visibleLessons,
        completedCount,
      });
    }

    return groups.filter((g) => g.visibleLessons.length > 0);
  }, [levelLessons, searchQuery, statusFilter, isLessonCompleted]);

  const totalLessons = COURSE_LESSONS.length;
  const totalCompleted = completedLessonIds.filter((id) =>
    COURSE_LESSONS.some((l) => l.id === id),
  ).length;
  const overallPct =
    totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;

  const levelCompletedCount = levelLessons.filter((l) =>
    isLessonCompleted(l.id),
  ).length;
  const levelAllDone =
    levelLessons.length > 0 && levelCompletedCount === levelLessons.length;

  const handleNavigateAdapter = (page: AppPage, wordId?: string) => {
    if (page === 'writing' && wordId && onPracticeWriting) {
      onPracticeWriting(wordId);
      return;
    }
    onNavigate?.(page, wordId);
  };

  const viewOrder = activeLesson
    ? activeLesson.level * 100 + activeLesson.lessonNumber
    : 0;
  const viewDirection = useTransitionDirection(viewOrder);

  const filterOrder =
    selectedLevel * 10 + STATUS_FILTER_ORDER.indexOf(statusFilter);
  const filterDirection = useTransitionDirection(filterOrder);

  const nextLessonForActive = useMemo(() => {
    if (!activeLesson) return undefined;
    const sameLevelLessons = getCourseLessonsByLevel(activeLesson.level);
    const curIdx = sameLevelLessons.findIndex((l) => l.id === activeLesson.id);
    return curIdx >= 0 && curIdx + 1 < sameLevelLessons.length
      ? sameLevelLessons[curIdx + 1]
      : undefined;
  }, [activeLesson]);

  return (
    <SubViewTransition
      transitionKey={activeLesson ? activeLesson.id : 'roadmap'}
      direction={viewDirection}
    >
      {activeLesson ? (
        <LessonDetailView
          key={activeLesson.id}
          lesson={activeLesson}
          onBack={() => setActiveLessonId(null)}
          onNextLesson={
            nextLessonForActive
              ? () => setActiveLessonId(nextLessonForActive.id)
              : undefined
          }
          onNavigate={handleNavigateAdapter}
        />
      ) : (
        <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 text-[#C83E37] text-xs font-semibold border border-red-100 mb-2">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Giáo trình bài khóa chuẩn HSK 3.0 (Cấp 1–9)</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight">
            Bài học theo lộ trình
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Mỗi bài khóa gồm 4 bước trọn vẹn: Từ vựng &amp; Phát âm → Ngữ pháp →
            Hội thoại &amp; Luyện nói → Kiểm tra tổng hợp cuối bài.
          </p>
        </div>

        <div className="flex flex-col sm:items-end gap-2 self-start sm:self-auto">
          <div className="bg-white rounded-2xl border border-[#E7E2DA] px-4 py-3 min-w-[230px] space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-stone-500">Tiến độ khóa học</span>
              <span className="text-[#15803D]">
                {totalCompleted}/{totalLessons} bài ({overallPct}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#F5F1EB] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                style={{ width: `${overallPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* HSK 1-9 Level Selector */}
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
            Chọn cấp độ HSK 3.0
          </span>
          <span className="text-xs font-medium text-stone-500">
            HSK {selectedLevel}: {LEVEL_SUBTITLE[selectedLevel]}
          </span>
        </div>

        <div data-tour="tour-lessons-levels" className="grid grid-cols-3 sm:grid-cols-9 gap-2">
          {HSK_LEVELS.map((lvl) => {
            const list = getCourseLessonsByLevel(lvl);
            const doneCount = list.filter((l) =>
              isLessonCompleted(l.id),
            ).length;
            const isSelected = selectedLevel === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setSelectedLevel(lvl);
                  setSearchQuery('');
                }}
                className={`rounded-xl border px-2.5 py-2 text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                    : 'bg-[#FAF8F5] text-[#1C1917] border-[#E7E2DA] hover:bg-[#F5F1EB]'
                }`}
              >
                <div className="text-xs sm:text-sm font-bold">HSK {lvl}</div>
                <div
                  className={`text-[11px] mt-0.5 font-medium ${
                    isSelected ? 'text-red-100' : 'text-stone-500'
                  }`}
                >
                  {doneCount}/{list.length} bài
                </div>
              </button>
            );
          })}
        </div>

        {/* Search, Status Filter & Quick Resume Bar */}
        <div className="pt-3 border-t border-[#E7E2DA]/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div data-tour="tour-lessons-filter" className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1">
            {/* Search Input */}
            <div className="relative flex-1 max-w-sm">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Tìm bài học HSK ${selectedLevel} (Hán tự, Pinyin, tiếng Việt)...`}
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] text-xs sm:text-sm text-[#1C1917] placeholder:text-stone-400 focus:outline-none focus:border-[#C83E37]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Status Filter Pills */}
            <div className="inline-flex items-center rounded-xl bg-[#F5F1EB] p-1 border border-[#E7E2DA] self-start">
              {(
                [
                  { id: 'all', label: `Tất cả (${levelLessons.length})` },
                  {
                    id: 'todo',
                    label: `Chưa xong (${levelLessons.length - levelCompletedCount})`,
                  },
                  { id: 'done', label: `Đã hoàn thành (${levelCompletedCount})` },
                ] as { id: StatusFilter; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStatusFilter(opt.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    statusFilter === opt.id
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-stone-500 hover:text-[#1C1917]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Resume Button */}
          {nextResumeLesson && (
            <button
              data-tour="tour-lessons-next"
              type="button"
              onClick={() => setActiveLessonId(nextResumeLesson.id)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs sm:text-sm font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
            >
              <PlayCircle className="w-4 h-4" />
              <span>
                {levelAllDone
                  ? `Ôn lại Bài ${nextResumeLesson.lessonNumber}`
                  : `Học bài tiếp theo (Bài ${nextResumeLesson.lessonNumber})`}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Grouped Milestone Sections */}
      <SubViewTransition
        transitionKey={`${selectedLevel}-${statusFilter}`}
        direction={filterDirection}
      >
        {milestones.length === 0 ? (
        <div data-tour="tour-lessons-grid" className="bg-white rounded-2xl border border-[#E7E2DA] p-10 text-center space-y-2">
          <Sparkles className="w-8 h-8 text-stone-300 mx-auto" />
          <p className="text-sm font-semibold text-stone-600">
            {levelLessons.length === 0
              ? `Các bài khóa HSK ${selectedLevel} đang được cập nhật.`
              : 'Không tìm thấy bài học nào khớp với bộ lọc hiện tại.'}
          </p>
          {(searchQuery || statusFilter !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('all');
              }}
              className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#F5F1EB] hover:bg-stone-200 text-xs font-semibold text-[#1C1917] cursor-pointer"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      ) : (
        <div data-tour="tour-lessons-grid" className="space-y-6">
          {milestones.map((ms) => {
            const msPct = Math.round(
              (ms.completedCount / ms.allLessons.length) * 100,
            );
            const msDone = ms.completedCount === ms.allLessons.length;
            return (
              <section key={ms.index} className="space-y-3">
                {/* Milestone Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center border ${
                        msDone
                          ? 'bg-emerald-50 text-[#15803D] border-emerald-200'
                          : 'bg-white text-[#C83E37] border-[#E7E2DA]'
                      }`}
                    >
                      {msDone ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <Flag className="w-3.5 h-3.5" />
                      )}
                    </span>
                    <h2 className="text-sm sm:text-base font-bold text-[#1C1917]">
                      Chặng {ms.index}: Bài {ms.startNum}–{ms.endNum}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-semibold text-stone-500">
                      Hoàn thành{' '}
                      <strong
                        className={
                          msDone ? 'text-[#15803D]' : 'text-[#1C1917]'
                        }
                      >
                        {ms.completedCount}/{ms.allLessons.length}
                      </strong>
                    </span>
                    <div className="w-20 h-1.5 rounded-full bg-[#E7E2DA] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                        style={{ width: `${msPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Lesson Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {ms.visibleLessons.map((lesson) => {
                    const completed = isLessonCompleted(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setActiveLessonId(lesson.id)}
                        className={`text-left bg-white rounded-2xl border p-5 transition-all hover:shadow-sm cursor-pointer flex flex-col justify-between gap-4 group ${
                          completed
                            ? 'border-emerald-200 hover:border-emerald-300'
                            : 'border-[#E7E2DA] hover:border-[#C83E37]/50'
                        }`}
                      >
                        <div className="space-y-3">
                          {/* Top Badges */}
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${LEVEL_BADGE[lesson.level]}`}
                            >
                              HSK {lesson.level} · Bài {lesson.lessonNumber}
                            </span>

                            {completed && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-[#15803D] border border-emerald-200">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Đã hoàn thành</span>
                              </span>
                            )}
                          </div>

                          {/* Titles */}
                          <div>
                            <h3 className="font-kai text-xl sm:text-2xl font-bold text-[#1C1917] group-hover:text-[#C83E37] transition-colors">
                              {lesson.titleZh}
                            </h3>
                            <p className="text-xs font-medium text-[#C83E37] mt-0.5">
                              {lesson.titlePinyin}
                            </p>
                            <p className="text-sm sm:text-base font-semibold text-stone-800 mt-1">
                              {lesson.titleVi}
                            </p>
                          </div>

                          <p className="text-xs sm:text-sm text-stone-500 leading-relaxed line-clamp-2">
                            {lesson.summaryVi}
                          </p>
                        </div>

                        {/* Metadata & Action */}
                        <div className="pt-3 border-t border-[#E7E2DA]/70 flex flex-wrap items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-stone-500">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E7E2DA]/80">
                              <BookOpen className="w-3 h-3 text-[#C83E37]" />
                              {lesson.vocabIds.length} từ
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E7E2DA]/80">
                              <BookText className="w-3 h-3 text-amber-600" />
                              {lesson.grammarIds.length} ngữ pháp
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E7E2DA]/80">
                              <MessageSquareText className="w-3 h-3 text-sky-600" />
                              {lesson.dialogue.length} câu
                            </span>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#FAF8F5] border border-[#E7E2DA]/80">
                              <ClipboardCheck className="w-3 h-3 text-emerald-600" />
                              Kiểm tra
                            </span>
                          </div>

                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#C83E37] group-hover:translate-x-0.5 transition-transform">
                            <span>{completed ? 'Ôn lại' : 'Vào học'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
      </SubViewTransition>
        </div>
      )}
    </SubViewTransition>
  );
}
