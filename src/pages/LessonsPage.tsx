import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  BookText,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  MessageSquareText,
  Sparkles,
} from 'lucide-react';
import type { AppPage, HskLevel } from '../types';
import {
  COURSE_LESSONS,
  getCourseLessonById,
  getCourseLessonsByLevel,
} from '../data/courseLessons';
import { useProgressStore } from '../store/useProgressStore';
import LessonDetailView from '../components/lessons/LessonDetailView';

interface LessonsPageProps {
  onNavigate?: (page: AppPage, wordId?: string) => void;
  onPracticeWriting?: (wordId: string) => void;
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

export default function LessonsPage({
  onNavigate,
  onPracticeWriting,
}: LessonsPageProps) {
  const { isLessonCompleted, completedLessonIds } = useProgressStore();
  const [selectedLevel, setSelectedLevel] = useState<HskLevel>(1);
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);

  const activeLesson = useMemo(
    () => (activeLessonId ? getCourseLessonById(activeLessonId) : undefined),
    [activeLessonId],
  );

  const levelLessons = useMemo(
    () => getCourseLessonsByLevel(selectedLevel),
    [selectedLevel],
  );

  const totalLessons = COURSE_LESSONS.length;
  const totalCompleted = completedLessonIds.filter((id) =>
    COURSE_LESSONS.some((l) => l.id === id),
  ).length;
  const overallPct =
    totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;

  const handleNavigateAdapter = (page: AppPage, wordId?: string) => {
    if (page === 'writing' && wordId && onPracticeWriting) {
      onPracticeWriting(wordId);
      return;
    }
    onNavigate?.(page, wordId);
  };

  if (activeLesson) {
    const sameLevelLessons = getCourseLessonsByLevel(activeLesson.level);
    const curIdx = sameLevelLessons.findIndex((l) => l.id === activeLesson.id);
    const nextLesson =
      curIdx >= 0 && curIdx + 1 < sameLevelLessons.length
        ? sameLevelLessons[curIdx + 1]
        : undefined;

    return (
      <LessonDetailView
        key={activeLesson.id}
        lesson={activeLesson}
        onBack={() => setActiveLessonId(null)}
        onNextLesson={
          nextLesson ? () => setActiveLessonId(nextLesson.id) : undefined
        }
        onNavigate={handleNavigateAdapter}
      />
    );
  }

  return (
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
            Mỗi bài khóa gồm 4 bước trọn vẹn: Từ vựng → Ngữ pháp → Hội thoại bài
            khóa → Kiểm tra tổng hợp cuối bài.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-[#E7E2DA] px-4 py-3 min-w-[210px] space-y-1.5 self-start sm:self-auto">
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

      {/* HSK 1-9 Level Selector */}
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
            Chọn cấp độ HSK 3.0
          </span>
          <span className="text-xs font-medium text-stone-500">
            HSK {selectedLevel}: {LEVEL_SUBTITLE[selectedLevel]}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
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
                onClick={() => setSelectedLevel(lvl)}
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
      </div>

      {/* Lesson Cards Grid */}
      {levelLessons.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E7E2DA] p-10 text-center space-y-2">
          <Sparkles className="w-8 h-8 text-stone-300 mx-auto" />
          <p className="text-sm font-semibold text-stone-600">
            Các bài khóa HSK {selectedLevel} đang được cập nhật.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {levelLessons.map((lesson) => {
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
                    <h2 className="font-kai text-xl sm:text-2xl font-bold text-[#1C1917] group-hover:text-[#C83E37] transition-colors">
                      {lesson.titleZh}
                    </h2>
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
      )}
    </div>
  );
}
