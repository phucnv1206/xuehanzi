import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookText,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  MessageSquareText,
} from 'lucide-react';
import type { AppPage, CourseLesson, GrammarPoint, VocabWord } from '../../types';
import { GRAMMAR_POINTS, getWordById } from '../../data';
import { useProgressStore } from '../../store/useProgressStore';
import LessonVocabTab from './LessonVocabTab';
import LessonGrammarTab from './LessonGrammarTab';
import LessonDialogueTab from './LessonDialogueTab';
import LessonQuizTab from './LessonQuizTab';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../layout/PageTransition';

type LessonStepId = 'vocab' | 'grammar' | 'dialogue' | 'quiz';

interface LessonDetailViewProps {
  lesson: CourseLesson;
  onBack: () => void;
  onNextLesson?: () => void;
  onNavigate?: (page: AppPage, wordId?: string) => void;
}

const STEPS: {
  id: LessonStepId;
  num: number;
  label: string;
  icon: typeof BookOpen;
}[] = [
  { id: 'vocab', num: 1, label: 'Từ vựng', icon: BookOpen },
  { id: 'grammar', num: 2, label: 'Ngữ pháp', icon: BookText },
  { id: 'dialogue', num: 3, label: 'Hội thoại & Nói', icon: MessageSquareText },
  { id: 'quiz', num: 4, label: 'Kiểm tra', icon: ClipboardCheck },
];

export default function LessonDetailView({
  lesson,
  onBack,
  onNextLesson,
  onNavigate,
}: LessonDetailViewProps) {
  const { isLessonCompleted, toggleLessonCompleted } = useProgressStore();
  const [activeStep, setActiveStep] = useState<LessonStepId>('vocab');

  const words = useMemo<VocabWord[]>(() => {
    return lesson.vocabIds
      .map((id) => getWordById(id))
      .filter((w): w is VocabWord => Boolean(w));
  }, [lesson.vocabIds]);

  const grammarPoints = useMemo<GrammarPoint[]>(() => {
    const map = new Map(GRAMMAR_POINTS.map((gp) => [gp.id, gp]));
    return lesson.grammarIds
      .map((id) => map.get(id))
      .filter((g): g is GrammarPoint => Boolean(g));
  }, [lesson.grammarIds]);

  const completed = isLessonCompleted(lesson.id);
  const stepIndex = STEPS.findIndex((s) => s.id === activeStep);
  const stepDirection = useTransitionDirection(stepIndex >= 0 ? stepIndex : 0);

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#E7E2DA] hover:bg-[#F5F1EB] text-stone-700 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Danh sách bài học HSK {lesson.level}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => toggleLessonCompleted(lesson.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              completed
                ? 'bg-emerald-50 text-[#15803D] border-emerald-200 hover:bg-emerald-100'
                : 'bg-white text-stone-600 border-[#E7E2DA] hover:bg-[#F5F1EB]'
            }`}
          >
            {completed ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Đã hoàn thành bài học</span>
              </>
            ) : (
              <>
                <Circle className="w-4 h-4" />
                <span>Đánh dấu hoàn thành</span>
              </>
            )}
          </button>

          {onNextLesson && (
            <button
              type="button"
              onClick={onNextLesson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <span>Bài tiếp theo</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Lesson Hero Card */}
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 sm:p-6 space-y-5">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-red-50 text-[#C83E37] border border-red-100 text-xs font-bold">
              HSK {lesson.level} · Bài {lesson.lessonNumber}
            </span>
            <span className="text-xs text-stone-400">
              {words.length} từ vựng · {grammarPoints.length} ngữ pháp ·{' '}
              {lesson.dialogue.length} câu bài khóa
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1C1917] tracking-tight flex flex-wrap items-baseline gap-2.5">
            <span className="font-kai">{lesson.titleZh}</span>
            <span className="text-sm sm:text-base font-medium text-[#C83E37]">
              {lesson.titlePinyin}
            </span>
          </h1>
          <p className="text-sm sm:text-base font-semibold text-stone-700">
            {lesson.titleVi}
          </p>
          <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
            {lesson.summaryVi}
          </p>
        </div>

        {/* 4-Step Interactive Tab Bar */}
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-[#E7E2DA]/80"
          role="tablist"
          aria-label="Các bước học bài khóa"
        >
          {STEPS.map((step) => {
            const Icon = step.icon;
            const isActive = activeStep === step.id;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStep(step.id)}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                    : 'bg-[#FAF8F5] text-stone-600 border-[#E7E2DA] hover:bg-[#F5F1EB] hover:text-[#1C1917]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>
                  {step.num}. {step.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <SubViewTransition
        transitionKey={activeStep}
        direction={stepDirection}
      >
        {activeStep === 'vocab' && (
          <LessonVocabTab
            key={lesson.id}
            words={words}
            onNextStep={() => setActiveStep('grammar')}
            onNavigate={onNavigate}
          />
        )}

        {activeStep === 'grammar' && (
          <LessonGrammarTab
            grammarPoints={grammarPoints}
            onPrevStep={() => setActiveStep('vocab')}
            onNextStep={() => setActiveStep('dialogue')}
          />
        )}

        {activeStep === 'dialogue' && (
          <LessonDialogueTab
            key={lesson.id}
            lessonId={lesson.id}
            titleZh={lesson.titleZh}
            titlePinyin={lesson.titlePinyin}
            titleVi={lesson.titleVi}
            dialogue={lesson.dialogue}
            onPrevStep={() => setActiveStep('grammar')}
            onNextStep={() => setActiveStep('quiz')}
          />
        )}

        {activeStep === 'quiz' && (
          <LessonQuizTab
            key={lesson.id}
            lesson={lesson}
            words={words}
            onPrevStep={() => setActiveStep('dialogue')}
            onNextLesson={onNextLesson}
          />
        )}
      </SubViewTransition>
    </div>
  );
}
