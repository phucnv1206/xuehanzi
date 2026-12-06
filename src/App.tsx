import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import type { AppPage, HskLevel } from './types';
import { ProgressProvider, useProgressStore } from './store/useProgressStore';
import { SettingsProvider } from './store/useSettingsStore';
import { getDailySuggestedWords } from './utils/dailyTrayWords';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import VocabPage from './pages/VocabPage';
import ReadingPage from './pages/ReadingPage';
import RadicalsPage from './pages/RadicalsPage';
import GrammarPage from './pages/GrammarPage';
import WritingPage from './pages/WritingPage';
import QuizPage from './pages/QuizPage';
import QuickDictModal from './components/dictionary/QuickDictModal';

const LessonsPage = lazy(() => import('./pages/LessonsPage'));
const DictionaryPage = lazy(() => import('./pages/DictionaryPage'));
const ListeningPage = lazy(() => import('./pages/ListeningPage'));

function AppShell() {
  const [currentPage, setCurrentPage] = useState<AppPage>('dashboard');
  const [writingWordId, setWritingWordId] = useState<string | null>(null);
  const [vocabInitialSrs, setVocabInitialSrs] = useState(false);
  const [vocabInitialSource, setVocabInitialSource] = useState<
    'hsk30' | 'daily-life' | null
  >(null);
  const [isQuickDictOpen, setIsQuickDictOpen] = useState(false);
  const [dictInitialQuery, setDictInitialQuery] = useState<string>('');
  const [showLevelSetup, setShowLevelSetup] = useState(false);
  const [showPlacementTest, setShowPlacementTest] = useState(false);
  const [examLevel, setExamLevel] = useState<HskLevel | null>(null);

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

  const handleStartQuiz = useCallback(() => {
    setCurrentPage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={handleNavigate}
      onOpenQuickDict={() => setIsQuickDictOpen(true)}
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
          fallback={
            <div className="flex items-center justify-center py-20 text-sm text-stone-500">
              Đang tải khóa học HSK 3.0...
            </div>
          }
        >
          <LessonsPage
            onNavigate={handleNavigate}
            onPracticeWriting={handlePracticeWriting}
          />
        </Suspense>
      )}
      {currentPage === 'vocab' && (
        <VocabPage
          onPracticeWriting={handlePracticeWriting}
          onStartQuiz={handleStartQuiz}
          initialSrsMode={vocabInitialSrs}
          onConsumeInitialSrs={handleConsumeInitialSrs}
          initialSource={vocabInitialSource}
          onConsumeInitialSource={handleConsumeInitialSource}
        />
      )}
      {currentPage === 'dictionary' && (
        <Suspense
          fallback={
            <div className="flex items-center justify-center py-20 text-sm text-stone-500">
              Đang tải từ điển Trung ↔ Việt...
            </div>
          }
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
            <div className="flex items-center justify-center py-20 text-sm text-stone-500">
              Đang tải phòng Luyện nghe HSK 3.0...
            </div>
          }
        >
          <ListeningPage onNavigate={handleNavigate} />
        </Suspense>
      )}
      {currentPage === 'reading' && (
        <ReadingPage
          onPracticeWriting={handlePracticeWriting}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'radicals' && (
        <RadicalsPage
          onPracticeWriting={handlePracticeWriting}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'grammar' && <GrammarPage onNavigate={handleNavigate} />}
      {currentPage === 'writing' && (
        <WritingPage
          initialWordId={writingWordId}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'quiz' && <QuizPage onNavigate={handleNavigate} />}
      <QuickDictModal
        isOpen={isQuickDictOpen}
        onClose={() => setIsQuickDictOpen(false)}
        onOpenFullDictionary={handleOpenFullDictionary}
        onPracticeWriting={(wordId) => {
          setIsQuickDictOpen(false);
          handlePracticeWriting(wordId);
        }}
      />
    </Layout>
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
