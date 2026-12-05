import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { CourseLesson, VocabWord } from '../../types';
import { getHsk30WordsByLevel } from '../../data';
import { useProgressStore } from '../../store/useProgressStore';
import { speakChinese } from '../../utils/tts';
import QuizFeedbackFx, {
  type QuizFeedbackEvent,
} from '../quiz/QuizFeedbackFx';
import QuizResultMascot from '../quiz/QuizResultMascot';

interface LessonQuizTabProps {
  lesson: CourseLesson;
  words: VocabWord[];
  onPrevStep: () => void;
  onNextLesson?: () => void;
}

interface UnifiedLessonQuestion {
  id: string;
  kind: 'vocab-zh-vi' | 'vocab-vi-zh' | 'grammar';
  badge: string;
  promptVi: string;
  promptZh?: string;
  promptPinyin?: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildLessonQuestions(
  lesson: CourseLesson,
  words: VocabWord[],
): UnifiedLessonQuestion[] {
  const levelPool = getHsk30WordsByLevel(lesson.level);
  const distractorPool = levelPool.length >= 8 ? levelPool : words;

  const pickDistractors = (target: VocabWord, count: number): VocabWord[] => {
    const candidates = shuffleArray(
      distractorPool.filter(
        (w) =>
          w.id !== target.id &&
          w.hanzi !== target.hanzi &&
          w.meaningVi !== target.meaningVi,
      ),
    );
    // Prefer same character length for smarter distractors
    const sameLen = candidates.filter(
      (w) => w.hanzi.length === target.hanzi.length,
    );
    const others = candidates.filter(
      (w) => w.hanzi.length !== target.hanzi.length,
    );
    return [...sameLen, ...others].slice(0, count);
  };

  const vocabQuestions: UnifiedLessonQuestion[] = shuffleArray(words)
    .slice(0, Math.min(6, words.length))
    .map((word, idx) => {
      const distractors = pickDistractors(word, 3);
      const isZhToVi = idx % 2 === 0;

      if (isZhToVi) {
        const rawOptions = shuffleArray([word, ...distractors]);
        const correctIndex = rawOptions.findIndex((o) => o.id === word.id);
        return {
          id: `vq-zh-vi-${word.id}`,
          kind: 'vocab-zh-vi',
          badge: 'Từ vựng · Hán → Việt',
          promptVi: 'Chọn nghĩa tiếng Việt đúng cho từ sau:',
          promptZh: word.hanzi,
          audioText: word.hanzi,
          options: rawOptions.map((o) => o.meaningVi),
          correctIndex,
          explanationVi: `${word.hanzi} (${word.pinyin}) — ${word.meaningVi}. Ví dụ: ${word.example.hanzi} (${word.example.meaningVi})`,
        };
      }

      const rawOptions = shuffleArray([word, ...distractors]);
      const correctIndex = rawOptions.findIndex((o) => o.id === word.id);
      return {
        id: `vq-vi-zh-${word.id}`,
        kind: 'vocab-vi-zh',
        badge: 'Từ vựng · Việt → Hán',
        promptVi: `Chọn chữ Hán đúng cho nghĩa: "${word.meaningVi}"`,
        audioText: word.hanzi,
        options: rawOptions.map((o) => o.hanzi),
        correctIndex,
        explanationVi: `${word.hanzi} (${word.pinyin}) — ${word.meaningVi}. Ví dụ: ${word.example.hanzi}`,
      };
    });

  const grammarQuestions: UnifiedLessonQuestion[] =
    lesson.grammarQuestions.map((gq) => ({
      id: gq.id,
      kind: 'grammar',
      badge: 'Ngữ pháp bài khóa',
      promptVi: gq.promptVi,
      promptZh: gq.sentenceZh,
      options: gq.options,
      correctIndex: gq.correctIndex,
      explanationVi: gq.explanationVi,
    }));

  // Interleave vocab and grammar questions cleanly
  const combined: UnifiedLessonQuestion[] = [];
  const maxLen = Math.max(vocabQuestions.length, grammarQuestions.length);
  for (let i = 0; i < maxLen; i++) {
    if (i < vocabQuestions.length) combined.push(vocabQuestions[i]);
    if (i < grammarQuestions.length) combined.push(grammarQuestions[i]);
  }
  return combined;
}

export default function LessonQuizTab({
  lesson,
  words,
  onPrevStep,
  onNextLesson,
}: LessonQuizTabProps) {
  const { markLessonCompleted, isLessonCompleted, recordDailyCheckIn } =
    useProgressStore();

  const [attemptKey, setAttemptKey] = useState(0);
  const questions = useMemo(
    () => buildLessonQuestions(lesson, words),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lesson, words, attemptKey],
  );

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [combo, setCombo] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [fxEvent, setFxEvent] = useState<QuizFeedbackEvent | null>(null);

  const currentQuestion = questions[currentIdx];
  const answered = selectedOpt !== null;
  const completedAlready = isLessonCompleted(lesson.id);

  const handleSelectOption = (optIdx: number) => {
    if (answered || !currentQuestion) return;
    setSelectedOpt(optIdx);

    const isCorrect = optIdx === currentQuestion.correctIndex;
    const nextCombo = isCorrect ? combo + 1 : 0;
    setCombo(nextCombo);
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
    }

    setFxEvent((prev) => ({
      id: (prev?.id ?? 0) + 1,
      isCorrect,
      combo: nextCombo,
    }));
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOpt(null);
    } else {
      setIsFinished(true);
      recordDailyCheckIn();
      const accuracy =
        questions.length > 0
          ? Math.round((correctCount / questions.length) * 100)
          : 100;
      if (accuracy >= 60) {
        markLessonCompleted(lesson.id);
      }
    }
  };

  const handleRestart = () => {
    setAttemptKey((k) => k + 1);
    setCurrentIdx(0);
    setSelectedOpt(null);
    setCorrectCount(0);
    setCombo(0);
    setIsFinished(false);
    setFxEvent(null);
  };

  if (questions.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-8 text-center space-y-4">
        <p className="text-sm text-stone-500">
          Bài học này chưa có câu hỏi kiểm tra.
        </p>
        <button
          type="button"
          onClick={() => markLessonCompleted(lesson.id)}
          className="px-4 py-2 rounded-xl bg-[#15803D] text-white text-sm font-semibold cursor-pointer"
        >
          Đánh dấu hoàn thành bài học
        </button>
      </div>
    );
  }

  if (isFinished) {
    const accuracy = Math.round((correctCount / questions.length) * 100);
    const passed = accuracy >= 60;

    return (
      <div className="space-y-5">
        <QuizFeedbackFx event={fxEvent} />

        <div className="bg-white rounded-2xl border border-[#E7E2DA] p-6 sm:p-8 text-center space-y-6">
          <QuizResultMascot
            accuracy={accuracy}
            score={correctCount}
            total={questions.length}
          />

          <div className="max-w-md mx-auto space-y-2">
            {passed ? (
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#15803D] text-xs font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Đã hoàn thành bài học {lesson.titleZh}!</span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Đạt từ 60% trở lên để tự động hoàn thành bài học</span>
              </div>
            )}

            <p className="text-sm text-stone-600">
              Bạn trả lời đúng{' '}
              <strong className="text-[#1C1917]">
                {correctCount}/{questions.length}
              </strong>{' '}
              câu ({accuracy}%) trong bài kiểm tra tổng hợp Từ vựng & Ngữ pháp.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E7E2DA] hover:bg-[#F5F1EB] text-[#1C1917] text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm lại bài kiểm tra</span>
            </button>

            {!passed && !completedAlready && (
              <button
                type="button"
                onClick={() => markLessonCompleted(lesson.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-[#15803D] text-sm font-semibold transition-colors cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Vẫn đánh dấu hoàn thành</span>
              </button>
            )}

            {onNextLesson && (
              <button
                type="button"
                onClick={onNextLesson}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
              >
                <span>Bài học tiếp theo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);

  return (
    <div className="space-y-5">
      <QuizFeedbackFx event={fxEvent} />

      {/* Progress Bar Header */}
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-100 text-[#C83E37] flex items-center justify-center shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-[#1C1917]">
                Kiểm tra tổng hợp cuối bài
              </h2>
              <p className="text-xs text-stone-500">
                Câu {currentIdx + 1} / {questions.length} · Đúng {correctCount}{' '}
                câu
                {combo >= 2 && (
                  <span className="ml-1.5 text-[#D97706] font-semibold">
                    · Combo ×{combo}
                  </span>
                )}
              </p>
            </div>
          </div>

          <span className="px-2.5 py-1 rounded-full bg-[#F5F1EB] text-stone-600 text-xs font-semibold">
            {currentQuestion.badge}
          </span>
        </div>

        <div className="h-2 rounded-full bg-[#F5F1EB] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#C83E37] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-5 sm:p-6 space-y-5">
        <div className="space-y-2.5">
          <p className="text-sm sm:text-base font-semibold text-stone-700">
            {currentQuestion.promptVi}
          </p>

          {currentQuestion.promptZh && (
            <div className="rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] px-4 py-4 flex items-center justify-between gap-3">
              <p
                className={`font-bold text-[#1C1917] leading-relaxed ${
                  currentQuestion.kind === 'vocab-zh-vi'
                    ? 'font-kai text-3xl sm:text-4xl'
                    : 'text-lg sm:text-xl'
                }`}
              >
                {currentQuestion.promptZh}
              </p>
              {currentQuestion.audioText && (
                <button
                  type="button"
                  onClick={() => speakChinese(currentQuestion.audioText!)}
                  title="Nghe phát âm"
                  className="w-10 h-10 rounded-xl bg-white border border-[#E7E2DA] hover:border-[#C83E37] text-stone-600 hover:text-[#C83E37] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
              )}
            </div>
          )}
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOpt === idx;
            const isCorrectOpt = idx === currentQuestion.correctIndex;
            const hasChinese = /[\u4e00-\u9fff]/.test(opt);

            let btnStyle =
              'bg-white border-[#E7E2DA] hover:border-[#C83E37] hover:bg-red-50/30 text-[#1C1917]';
            if (answered) {
              if (isCorrectOpt) {
                btnStyle =
                  'bg-emerald-50 border-emerald-400 text-[#15803D] ring-1 ring-emerald-200';
              } else if (isSelected && !isCorrectOpt) {
                btnStyle =
                  'bg-red-50 border-red-400 text-[#C83E37] ring-1 ring-red-200';
              } else {
                btnStyle =
                  'bg-[#FAF8F5] border-[#E7E2DA] text-stone-400 opacity-75';
              }
            }

            return (
              <div
                key={idx}
                className={`rounded-xl border transition-all flex items-stretch ${btnStyle}`}
              >
                <button
                  type="button"
                  disabled={answered}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex min-w-0 flex-1 items-center gap-3 p-3.5 sm:p-4 text-left ${
                    answered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span className="w-7 h-7 rounded-lg bg-[#F5F1EB] text-stone-600 text-xs font-bold flex items-center justify-center shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span
                    className={`leading-snug ${
                      currentQuestion.kind === 'vocab-vi-zh'
                        ? 'font-kai text-xl font-bold'
                        : 'text-sm sm:text-base font-medium'
                    }`}
                  >
                    {opt}
                  </span>
                </button>

                {answered && (hasChinese || isCorrectOpt || isSelected) && (
                  <div className="flex shrink-0 items-center gap-2 pr-3.5 sm:pr-4">
                    {hasChinese && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakChinese(opt);
                        }}
                        title="Nghe phát âm"
                        aria-label={`Nghe phát âm ${opt}`}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E7E2DA] bg-white text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37] active:scale-95"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    )}
                    {isCorrectOpt && (
                      <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" />
                    )}
                    {isSelected && !isCorrectOpt && (
                      <XCircle className="w-5 h-5 text-[#C83E37] shrink-0" />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Instant Explanation */}
        {answered && (
          <div
            className={`rounded-xl border p-4 space-y-2 ${
              selectedOpt === currentQuestion.correctIndex
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-amber-50/80 border-amber-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p
                className={`text-xs font-bold uppercase tracking-wider ${
                  selectedOpt === currentQuestion.correctIndex
                    ? 'text-[#15803D]'
                    : 'text-amber-800'
                }`}
              >
                {selectedOpt === currentQuestion.correctIndex
                  ? 'Chính xác!'
                  : 'Giải thích đáp án'}
              </p>
              {currentQuestion.audioText && (
                <button
                  type="button"
                  onClick={() => speakChinese(currentQuestion.audioText!)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C83E37] hover:underline cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Nghe lại</span>
                </button>
              )}
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              {currentQuestion.explanationVi}
            </p>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2">
          <button
            type="button"
            onClick={onPrevStep}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E7E2DA] hover:bg-[#F5F1EB] text-stone-700 text-sm font-semibold transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Xem lại Bài khóa</span>
          </button>

          {answered && (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
            >
              <span>
                {currentIdx + 1 < questions.length
                  ? 'Câu tiếp theo'
                  : 'Xem kết quả'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
