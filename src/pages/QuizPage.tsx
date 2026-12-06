import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Clock, XCircle } from 'lucide-react';
import type { AppPage, QuizMode, SentenceOrderItem, VocabWord } from '../types';
import {
  DAILY_LIFE_WORDS,
  HSK30_ALL_WORDS,
  SENTENCE_ORDER_ITEMS,
} from '../data';
import { useProgressStore } from '../store/useProgressStore';
import { stopSpeaking } from '../utils/tts';
import QuizSetup from '../components/quiz/QuizSetup';
import MultipleChoiceQuestion from '../components/quiz/MultipleChoiceQuestion';
import PinyinInputQuestion from '../components/quiz/PinyinInputQuestion';
import MatchingRound from '../components/quiz/MatchingRound';
import WritingRecallQuestion from '../components/quiz/WritingRecallQuestion';
import FillBlankQuestion from '../components/quiz/FillBlankQuestion';
import SentenceOrderQuestion from '../components/quiz/SentenceOrderQuestion';
import SpeakingQuestion from '../components/quiz/SpeakingQuestion';
import QuizSummary from '../components/quiz/QuizSummary';
import QuizFeedbackFx, { type QuizFeedbackEvent } from '../components/quiz/QuizFeedbackFx';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../components/layout/PageTransition';
import {
  QUIZ_MODE_MAP,
  SUB_MODE_LABELS,
  buildQuestions,
  dailyLifeToVocabWord,
  formatTimer,
  mergeUniqueByHanzi,
  shuffleArray,
  type QuestionResult,
  type QuizConfig,
  type QuizQuestion,
  type QuizResultItem,
} from '../components/quiz/quizHelpers';

type QuizPhase = 'setup' | 'playing' | 'summary';

const PHASE_ORDER: QuizPhase[] = ['setup', 'playing', 'summary'];

const DEFAULT_CONFIG: QuizConfig = {
  mode: 'hanzi-to-vi',
  vocabSource: 'hsk30',
  levels: [1],
  lesson: 'all',
  statusFilter: 'all',
  questionCount: 10,
  showPinyin: false,
  strictTones: false,
};

export default function QuizPage({
  onNavigate,
}: {
  onNavigate: (page: AppPage, wordId?: string) => void;
}) {
  const { getWordStatus, recordQuizAnswer } = useProgressStore();

  const dailyLifeVocabWords = useMemo(
    () => DAILY_LIFE_WORDS.map(dailyLifeToVocabWord),
    []
  );
  const allCombinedWords = useMemo(
    () => mergeUniqueByHanzi(HSK30_ALL_WORDS, dailyLifeVocabWords),
    [dailyLifeVocabWords]
  );

  const [phase, setPhase] = useState<QuizPhase>('setup');
  const [config, setConfig] = useState<QuizConfig>(DEFAULT_CONFIG);
  const [activeMode, setActiveMode] = useState<QuizMode>('hanzi-to-vi');
  const [sessionId, setSessionId] = useState(0);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [matchingWords, setMatchingWords] = useState<VocabWord[]>([]);
  const [sentenceItems, setSentenceItems] = useState<SentenceOrderItem[]>([]);
  const [matchingRoundInfo, setMatchingRoundInfo] = useState({ current: 0, total: 1 });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [results, setResults] = useState<QuizResultItem[]>([]);
  const [liveScore, setLiveScore] = useState({ correct: 0, wrong: 0 });
  const [elapsedSec, setElapsedSec] = useState(0);
  const [fxEvent, setFxEvent] = useState<QuizFeedbackEvent | null>(null);

  const fxSeqRef = useRef(0);
  const comboRef = useRef(0);

  const triggerFeedbackFx = useCallback((isCorrect: boolean) => {
    fxSeqRef.current += 1;
    if (isCorrect) {
      comboRef.current += 1;
    } else {
      comboRef.current = 0;
    }
    setFxEvent({
      id: fxSeqRef.current,
      isCorrect,
      combo: comboRef.current,
    });
  }, []);

  // Stop speech on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  // Elapsed timer while playing
  useEffect(() => {
    if (phase !== 'playing') return;
    const interval = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [phase]);

  const startVocabSessionWithPool = useCallback(
    (pool: VocabWord[], sessionConfig: QuizConfig) => {
      stopSpeaking();

      // If retrying matching with fewer than 2 words, gracefully switch to hanzi-to-vi
      const effectiveMode: QuizMode =
        sessionConfig.mode === 'matching' && pool.length < 2
          ? 'hanzi-to-vi'
          : sessionConfig.mode;

      setActiveMode(effectiveMode);
      setSessionId((id) => id + 1);
      setCurrentIndex(0);
      setResults([]);
      setLiveScore({ correct: 0, wrong: 0 });
      setElapsedSec(0);
      setSentenceItems([]);
      setFxEvent(null);
      comboRef.current = 0;

      if (effectiveMode === 'matching') {
        const picked = shuffleArray(pool).slice(
          0,
          Math.min(sessionConfig.questionCount, pool.length)
        );
        setMatchingWords(picked);
        setQuestions([]);
        setMatchingRoundInfo({ current: 0, total: Math.max(1, Math.ceil(picked.length / 6)) });
      } else {
        const distractorPool =
          sessionConfig.vocabSource === 'hsk30'
            ? HSK30_ALL_WORDS
            : allCombinedWords;
        const built = buildQuestions(pool, distractorPool, {
          ...sessionConfig,
          mode: effectiveMode,
        });
        setQuestions(built);
        setMatchingWords([]);
      }

      setPhase('playing');
    },
    [allCombinedWords]
  );

  const startSentenceOrderSession = useCallback(
    (pool: SentenceOrderItem[], count: number) => {
      stopSpeaking();
      const picked = shuffleArray(pool).slice(0, Math.min(count, pool.length));
      setActiveMode('sentence-order');
      setSessionId((id) => id + 1);
      setCurrentIndex(0);
      setResults([]);
      setLiveScore({ correct: 0, wrong: 0 });
      setElapsedSec(0);
      setQuestions([]);
      setMatchingWords([]);
      setSentenceItems(picked);
      setFxEvent(null);
      comboRef.current = 0;
      setPhase('playing');
    },
    []
  );

  const handleStartVocabQuiz = useCallback(
    (eligibleWords: VocabWord[]) => {
      startVocabSessionWithPool(eligibleWords, config);
    },
    [config, startVocabSessionWithPool]
  );

  const handleStartSentenceOrderQuiz = useCallback(
    (eligibleItems: SentenceOrderItem[]) => {
      startSentenceOrderSession(eligibleItems, config.questionCount);
    },
    [config.questionCount, startSentenceOrderSession]
  );

  const handleExitToSetup = useCallback(() => {
    stopSpeaking();
    setFxEvent(null);
    comboRef.current = 0;
    setPhase('setup');
  }, []);

  const handleQuestionAnswer = useCallback(
    (isCorrect: boolean, userAnswerLabel: string, mistakes?: number) => {
      const currentQ = questions[currentIndex];
      if (!currentQ) return;

      recordQuizAnswer(currentQ.word.id, isCorrect);
      triggerFeedbackFx(isCorrect);
      setLiveScore((prev) => ({
        correct: prev.correct + (isCorrect ? 1 : 0),
        wrong: prev.wrong + (isCorrect ? 0 : 1),
      }));
      setResults((prev) => [
        ...prev,
        {
          kind: 'vocab',
          word: currentQ.word,
          mode: currentQ.mode,
          isCorrect,
          userAnswer: userAnswerLabel,
          mistakes,
        },
      ]);
    },
    [questions, currentIndex, recordQuizAnswer, triggerFeedbackFx]
  );

  const handleSentenceOrderAnswer = useCallback(
    (isCorrect: boolean, userSentence: string) => {
      const currentItem = sentenceItems[currentIndex];
      if (!currentItem) return;

      triggerFeedbackFx(isCorrect);
      setLiveScore((prev) => ({
        correct: prev.correct + (isCorrect ? 1 : 0),
        wrong: prev.wrong + (isCorrect ? 0 : 1),
      }));
      setResults((prev) => [
        ...prev,
        {
          kind: 'sentence-order',
          item: currentItem,
          mode: 'sentence-order',
          isCorrect,
          userAnswer: userSentence,
        },
      ]);
    },
    [sentenceItems, currentIndex, triggerFeedbackFx]
  );

  const handleNextQuestion = useCallback(() => {
    stopSpeaking();
    const listLength =
      activeMode === 'sentence-order' ? sentenceItems.length : questions.length;
    if (currentIndex + 1 < listLength) {
      setCurrentIndex((idx) => idx + 1);
    } else {
      setPhase('summary');
    }
  }, [activeMode, currentIndex, questions.length, sentenceItems.length]);

  const handleMatchingPairResult = useCallback(
    (word: VocabWord, isCorrect: boolean) => {
      recordQuizAnswer(word.id, isCorrect);
      triggerFeedbackFx(true);
      setLiveScore((prev) => ({
        correct: prev.correct + (isCorrect ? 1 : 0),
        wrong: prev.wrong + (isCorrect ? 0 : 1),
      }));
    },
    [recordQuizAnswer, triggerFeedbackFx]
  );

  const handleMatchingMismatch = useCallback(() => {
    triggerFeedbackFx(false);
  }, [triggerFeedbackFx]);

  const handleMatchingComplete = useCallback((matchResults: QuestionResult[]) => {
    stopSpeaking();
    setResults(matchResults);
    setPhase('summary');
  }, []);

  const handleRoundChange = useCallback((roundIdx: number, totalRounds: number) => {
    setMatchingRoundInfo({ current: roundIdx, total: totalRounds });
  }, []);

  const handleRetryWrongVocab = useCallback(
    (wrongWords: VocabWord[]) => {
      if (wrongWords.length === 0) return;
      startVocabSessionWithPool(wrongWords, {
        ...config,
        questionCount: Math.max(config.questionCount, wrongWords.length),
      });
    },
    [config, startVocabSessionWithPool]
  );

  const handleRetryWrongSentences = useCallback(
    (wrongItems: SentenceOrderItem[]) => {
      if (wrongItems.length === 0) return;
      startSentenceOrderSession(wrongItems, wrongItems.length);
    },
    [startSentenceOrderSession]
  );

  const currentQuestion = questions[currentIndex];
  const currentSentenceItem = sentenceItems[currentIndex];

  const totalSteps =
    activeMode === 'matching'
      ? matchingWords.length
      : activeMode === 'sentence-order'
        ? sentenceItems.length
        : questions.length;

  const completedSteps =
    activeMode === 'matching'
      ? liveScore.correct + liveScore.wrong
      : Math.min(currentIndex + (results.length > currentIndex ? 1 : 0), totalSteps);
  const progressPercent = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
  const phaseDirection = useTransitionDirection(PHASE_ORDER.indexOf(phase));

  return (
    <div className="mx-auto max-w-5xl pb-10">
      <QuizFeedbackFx event={fxEvent} />

      <SubViewTransition
        transitionKey={phase === 'setup' ? 'quiz-setup' : `quiz-${phase}-${sessionId}`}
        direction={phaseDirection}
      >
        {phase === 'setup' && (
          <QuizSetup
            config={config}
            onChangeConfig={setConfig}
            hsk30Words={HSK30_ALL_WORDS}
            dailyLifeWords={dailyLifeVocabWords}
            allCombinedWords={allCombinedWords}
            sentenceOrderItems={SENTENCE_ORDER_ITEMS}
            getWordStatus={getWordStatus}
            onStartVocabQuiz={handleStartVocabQuiz}
            onStartSentenceOrderQuiz={handleStartSentenceOrderQuiz}
          />
        )}

        {phase === 'playing' && (
          <div className="space-y-5">
            {/* Active Quiz Header Bar */}
            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-4 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleExitToSetup}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Thoát</span>
                  </button>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#1C1917]">
                      {QUIZ_MODE_MAP[activeMode].title}
                    </span>
                    {activeMode === 'mixed' && currentQuestion && (
                      <span className="rounded-full bg-[#C83E37]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#C83E37]">
                        {SUB_MODE_LABELS[currentQuestion.mode]}
                      </span>
                    )}
                  </div>
                </div>

                {/* Progress Count + Live Score + Timer */}
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
                  <span className="rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-1.5 text-[#1C1917]">
                    {activeMode === 'matching'
                      ? `Vòng ${matchingRoundInfo.current + 1} / ${matchingRoundInfo.total}`
                      : `Câu ${Math.min(currentIndex + 1, totalSteps)} / ${totalSteps}`}
                  </span>

                  <div className="flex items-center gap-2 rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-1.5">
                    <span className="inline-flex items-center gap-1 text-[#15803D]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {liveScore.correct}
                    </span>
                    <span className="text-[#D6D3D1]">|</span>
                    <span className="inline-flex items-center gap-1 text-[#C83E37]">
                      <XCircle className="h-3.5 w-3.5" />
                      {liveScore.wrong}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-1.5 font-mono text-[#57534E]">
                    <Clock className="h-3.5 w-3.5 text-[#C83E37]" />
                    {formatTimer(elapsedSec)}
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-[#F0ECE6]">
                <div
                  className="h-full rounded-full bg-[#C83E37] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Active Question / Matching / Sentence Order Renderer */}
            {activeMode === 'matching' ? (
              <MatchingRound
                key={`matching-${sessionId}`}
                words={matchingWords}
                onPairResult={handleMatchingPairResult}
                onMismatch={handleMatchingMismatch}
                onCompleteAll={handleMatchingComplete}
                onRoundChange={handleRoundChange}
              />
            ) : activeMode === 'sentence-order' && currentSentenceItem ? (
              <SubViewTransition
                transitionKey={`sentence-wrap-${sessionId}-${currentSentenceItem.id}`}
                direction="forward"
              >
                <SentenceOrderQuestion
                  item={currentSentenceItem}
                  isLast={currentIndex >= sentenceItems.length - 1}
                  onAnswer={handleSentenceOrderAnswer}
                  onNext={handleNextQuestion}
                />
              </SubViewTransition>
            ) : currentQuestion ? (
              <SubViewTransition
                transitionKey={`q-wrap-${sessionId}-${currentQuestion.id}`}
                direction="forward"
              >
                {(currentQuestion.mode === 'hanzi-to-vi' ||
                  currentQuestion.mode === 'vi-to-hanzi' ||
                  currentQuestion.mode === 'listening') && (
                  <MultipleChoiceQuestion
                    mode={currentQuestion.mode}
                    word={currentQuestion.word}
                    options={currentQuestion.options ?? [currentQuestion.word]}
                    showPinyin={config.showPinyin}
                    isLast={currentIndex >= questions.length - 1}
                    onAnswer={handleQuestionAnswer}
                    onNext={handleNextQuestion}
                  />
                )}

                {currentQuestion.mode === 'fill-blank' && (
                  <FillBlankQuestion
                    word={currentQuestion.word}
                    options={currentQuestion.options ?? [currentQuestion.word]}
                    showPinyin={config.showPinyin}
                    isLast={currentIndex >= questions.length - 1}
                    onAnswer={handleQuestionAnswer}
                    onNext={handleNextQuestion}
                  />
                )}

                {currentQuestion.mode === 'pinyin-input' && (
                  <PinyinInputQuestion
                    word={currentQuestion.word}
                    strictTones={config.strictTones}
                    isLast={currentIndex >= questions.length - 1}
                    onAnswer={handleQuestionAnswer}
                    onNext={handleNextQuestion}
                  />
                )}

                {currentQuestion.mode === 'writing-recall' && (
                  <WritingRecallQuestion
                    word={currentQuestion.word}
                    isLast={currentIndex >= questions.length - 1}
                    onAnswer={handleQuestionAnswer}
                    onNext={handleNextQuestion}
                  />
                )}

                {(currentQuestion.mode === 'speaking-read' ||
                  currentQuestion.mode === 'speaking-vi-zh') && (
                  <SpeakingQuestion
                    word={currentQuestion.word}
                    promptMode={
                      currentQuestion.mode === 'speaking-vi-zh' ? 'vi-to-zh' : 'read'
                    }
                    targetKind={currentQuestion.speakingTarget ?? 'word'}
                    defaultShowPinyin={config.showPinyin}
                    isLast={currentIndex >= questions.length - 1}
                    onAnswer={handleQuestionAnswer}
                    onNext={handleNextQuestion}
                  />
                )}
              </SubViewTransition>
            ) : null}
          </div>
        )}

        {phase === 'summary' && (
          <QuizSummary
            mode={activeMode}
            levels={config.levels}
            results={results}
            durationSec={elapsedSec}
            onRetryWrongVocab={handleRetryWrongVocab}
            onRetryWrongSentences={handleRetryWrongSentences}
            onNewQuiz={handleExitToSetup}
            onNavigate={onNavigate}
          />
        )}
      </SubViewTransition>
    </div>
  );
}
