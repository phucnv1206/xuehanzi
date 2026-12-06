import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import type { AppPage, HskLevel } from './types';
import { ProgressProvider, useProgressStore } from './store/useProgressStore';
import { SettingsProvider } from './store/useSettingsStore';
import { getDailySuggestedWords } from './utils/dailyTrayWords';
import { releaseDictionaryIndex } from './utils/dictionary';
import { clearHanziCache } from './utils/hanziLoader';
import {
  clearAudioBlobCache,
  stopSpeaking,
  trimTtsCache,
} from './utils/tts';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';

const LessonsPage = lazy(() => import('./pages/LessonsPage'));
const VocabPage = lazy(() => import('./pages/VocabPage'));
const DictionaryPage = lazy(() => import('./pages/DictionaryPage'));
const ListeningPage = lazy(() => import('./pages/ListeningPage'));
const SpeakingPage = lazy(() => import('./pages/SpeakingPage'));
const ReadingPage = lazy(() => import('./pages/ReadingPage'));
const GrammarPage = lazy(() => import('./pages/GrammarPage'));
const WritingPage = lazy(() => import('./pages/WritingPage'));
const QuizPage = lazy(() => import('./pages/QuizPage'));
const QuickDictModal = lazy(
  () => import('./components/dictionary/QuickDictModal'),
);

function PageLoadingFallback({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-center py-20 text-sm text-stone-500">
      {label}
    </div>
  );
}

function AppShell() {
  const [currentPage, setCurrentPage] = useState<AppPage>('dashboard');
  const [writingWordId, setWritingWordId] = useState<string | null>(null);
  const [vocabInitialSrs, setVocabInitialSrs] = useState(false);
  const [vocabInitialSource, setVocabInitialSource] = useState<
    'hsk30' | 'daily-life' | 'radicals' | null
  >(null);
  const [isQuickDictOpen, setIsQuickDictOpen] = useState(false);
  const [quickDictMounted, setQuickDictMounted] = useState(false);
  const [dictInitialQuery, setDictInitialQuery] = useState<string>('');
  const [showLevelSetup, setShowLevelSetup] = useState(false);
  const [showPlacementTest, setShowPlacementTest] = useState(false);
  const [examLevel, setExamLevel] = useState<HskLevel | null>(null);
  const prevPageRef = useRef<AppPage>(currentPage);

  useEffect(() => {
    if (isQuickDictOpen) {
      setQuickDictMounted(true);
      return;
    }
    if (!quickDictMounted) return;
    const timer = window.setTimeout(() => {
      setQuickDictMounted(false);
      if (currentPage !== 'dictionary') {
        releaseDictionaryIndex();
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [isQuickDictOpen, quickDictMounted, currentPage]);

  // Release inactive tab memory & caches immediately whenever switching tabs
  useEffect(() => {
    const prev = prevPageRef.current;
    prevPageRef.current = currentPage;
    if (prev === currentPage) return;

    stopSpeaking();

    if (prev === 'speaking') {
      window.xuehanziSpeech?.cancel().catch(() => {});
    }
    if (prev === 'writing' || prev === 'dictionary' || prev === 'quiz') {
      clearHanziCache();
    }
    if (prev === 'dictionary' && !isQuickDictOpen) {
      releaseDictionaryIndex();
    }

    if (currentPage === 'speaking') {
      // Maximize available RAM headroom before running Whisper transcription
      clearAudioBlobCache();
      clearHanziCache();
      if (!isQuickDictOpen) {
        releaseDictionaryIndex();
      }
    } else if (
      prev === 'listening' ||
      prev === 'reading' ||
      prev === 'speaking' ||
      prev === 'vocab' ||
      prev === 'quiz'
    ) {
      trimTtsCache(6);
    }

    const heavyPages: AppPage[] = [
      'speaking',
      'listening',
      'reading',
      'writing',
      'dictionary',
      'quiz',
    ];
    if (heavyPages.includes(prev) || currentPage === 'speaking') {
      const trimTimer = window.setTimeout(() => {
        window.xuehanziMemory?.trim().catch(() => {});
      }, 450);
      return () => window.clearTimeout(trimTimer);
    }
  }, [currentPage, isQuickDictOpen]);

  const handleOpenQuickDict = useCallback(() => setIsQuickDictOpen(true), []);
  const handleCloseQuickDict = useCallback(() => setIsQuickDictOpen(false), []);

  const handleOpenLevelSetup = useCallback(() => setShowLevelSetup(true), []);
  const handleCloseLevelSetup = useCallback(() => setShowLevelSetup(false), []);
  const handleOpenPlacementTest = useCallback(() => {
    setShowLevelSetup(false);
    setShowPlacementTest(true);
  }, []);
  const handleClosePlacementTest = useCallback(
    () => setShowPlacementTest(false),
    [],
  );
  const handleOpenPromotionExam = useCallback(
    (level: HskLevel) => setExamLevel(level),
    [],
  );
  const handleClosePromotionExam = useCallback(() => setExamLevel(null), []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsQuickDictOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleOpenFullDictionary = useCallback((query: string) => {
    setDictInitialQuery(query);
    setIsQuickDictOpen(false);
    setCurrentPage('dictionary');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConsumeDictInitialQuery = useCallback(() => {
    setDictInitialQuery('');
  }, []);

  const handleNavigate = useCallback((page: AppPage, wordId?: string) => {
    if (wordId) {
      setWritingWordId(wordId);
    }
    if (page === 'radicals') {
      setVocabInitialSource('radicals');
      setCurrentPage('vocab');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartSrsReview = useCallback(() => {
    setVocabInitialSrs(true);
    setCurrentPage('vocab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenHsk30Vocab = useCallback(() => {
    setVocabInitialSource('hsk30');
    setCurrentPage('vocab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenDailyLifeVocab = useCallback(() => {
    setVocabInitialSource('daily-life');
    setCurrentPage('vocab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleConsumeInitialSrs = useCallback(() => {
    setVocabInitialSrs(false);
  }, []);

  const handleConsumeInitialSource = useCallback(() => {
    setVocabInitialSource(null);
  }, []);

  const handlePracticeWriting = useCallback((wordId: string) => {
    setWritingWordId(wordId);
    setCurrentPage('writing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleQuickDictPracticeWriting = useCallback(
    (wordId: string) => {
      setIsQuickDictOpen(false);
      handlePracticeWriting(wordId);
    },
    [handlePracticeWriting],
  );

  const handleStartQuiz = useCallback(() => {
    setCurrentPage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <>
      <Layout
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuickDict={handleOpenQuickDict}
      showLevelSetup={showLevelSetup}
      onOpenLevelSetup={handleOpenLevelSetup}
      onCloseLevelSetup={handleCloseLevelSetup}
      showPlacementTest={showPlacementTest}
      onOpenPlacementTest={handleOpenPlacementTest}
      onClosePlacementTest={handleClosePlacementTest}
      examLevel={examLevel}
      onClosePromotionExam={handleClosePromotionExam}
    >
      {currentPage === 'dashboard' && (
        <DashboardPage
          onNavigate={handleNavigate}
          onStartSrsReview={handleStartSrsReview}
          onOpenHsk30Vocab={handleOpenHsk30Vocab}
          onOpenDailyLifeVocab={handleOpenDailyLifeVocab}
          onOpenLevelSetup={handleOpenLevelSetup}
          onOpenPlacementTest={handleOpenPlacementTest}
          onOpenPromotionExam={handleOpenPromotionExam}
        />
      )}
      {currentPage === 'lessons' && (
        <Suspense
          fallback={<PageLoadingFallback label="Đang tải khóa học HSK 3.0..." />}
        >
          <LessonsPage
            onNavigate={handleNavigate}
            onPracticeWriting={handlePracticeWriting}
          />
        </Suspense>
      )}
      {currentPage === 'vocab' && (
        <Suspense
          fallback={<PageLoadingFallback label="Đang tải từ vựng HSK 3.0..." />}
        >
          <VocabPage
            onPracticeWriting={handlePracticeWriting}
            onStartQuiz={handleStartQuiz}
            onNavigate={handleNavigate}
            initialSrsMode={vocabInitialSrs}
            onConsumeInitialSrs={handleConsumeInitialSrs}
            initialSource={vocabInitialSource}
            onConsumeInitialSource={handleConsumeInitialSource}
          />
        </Suspense>
      )}
      {currentPage === 'dictionary' && (
        <Suspense
          fallback={<PageLoadingFallback label="Đang tải từ điển Trung ↔ Việt..." />}
        >
          <DictionaryPage
            initialQuery={dictInitialQuery}
            onConsumeInitialQuery={handleConsumeDictInitialQuery}
            onPracticeWriting={handlePracticeWriting}
          />
        </Suspense>
      )}
      {currentPage === 'listening' && (
        <Suspense
          fallback={
            <PageLoadingFallback label="Đang tải phòng Luyện nghe HSK 3.0..." />
          }
        >
          <ListeningPage onNavigate={handleNavigate} />
        </Suspense>
      )}
      {currentPage === 'speaking' && (
        <Suspense
          fallback={
            <PageLoadingFallback label="Đang tải phòng Luyện nói Whisper..." />
          }
        >
          <SpeakingPage onNavigate={handleNavigate} />
        </Suspense>
      )}
      {currentPage === 'reading' && (
        <Suspense
          fallback={<PageLoadingFallback label="Đang tải bài đọc HSK 3.0..." />}
        >
          <ReadingPage
            onPracticeWriting={handlePracticeWriting}
            onNavigate={handleNavigate}
          />
        </Suspense>
      )}
      {currentPage === 'grammar' && (
        <Suspense
          fallback={<PageLoadingFallback label="Đang tải ngữ pháp HSK 3.0..." />}
        >
          <GrammarPage onNavigate={handleNavigate} />
        </Suspense>
      )}
      {currentPage === 'writing' && (
        <Suspense
          fallback={<PageLoadingFallback label="Đang tải phòng tập viết..." />}
        >
          <WritingPage
            initialWordId={writingWordId}
            onNavigate={handleNavigate}
          />
        </Suspense>
      )}
      {currentPage === 'quiz' && (
        <Suspense
          fallback={<PageLoadingFallback label="Đang tải phòng kiểm tra..." />}
        >
          <QuizPage onNavigate={handleNavigate} />
        </Suspense>
      )}
      </Layout>
      {(isQuickDictOpen || quickDictMounted) && (
        <Suspense fallback={null}>
          <QuickDictModal
            isOpen={isQuickDictOpen}
            onClose={handleCloseQuickDict}
            onOpenFullDictionary={handleOpenFullDictionary}
            onPracticeWriting={handleQuickDictPracticeWriting}
          />
        </Suspense>
      )}
    </>
  );
}

function TrayBridgeSync() {
  const { progress, setWordStatus } = useProgressStore();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const tray = window.xuehanziTray;
    if (!tray) return;

    let cancelled = false;
    const unsubscribe = tray.onWordToggled(({ id, status }) => {
      if (status === 'new' || status === 'learning' || status === 'mastered') {
        setWordStatus(id, status);
      }
    });

    tray
      .consumePendingToggles()
      .then((pending) => {
        if (cancelled || !pending || typeof pending !== 'object') return;
        for (const [id, status] of Object.entries(pending)) {
          if (
            status === 'new' ||
            status === 'learning' ||
            status === 'mastered'
          ) {
            setWordStatus(id, status);
          }
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) {
          setHydrated(true);
        }
      });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [setWordStatus]);

  useEffect(() => {
    const tray = window.xuehanziTray;
    if (!tray || !hydrated) return;
    const payload = getDailySuggestedWords(progress, 10);
    tray.syncDailyWords(payload).catch(() => {});
  }, [progress, hydrated]);

  return null;
}

export default function App() {
  return (
    <SettingsProvider>
      <ProgressProvider>
        <TrayBridgeSync />
        <AppShell />
      </ProgressProvider>
    </SettingsProvider>
  );
}
