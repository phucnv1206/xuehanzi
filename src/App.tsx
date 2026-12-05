import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import type { AppPage } from './types';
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

const LessonsPage = lazy(() => import('./pages/LessonsPage'));

function AppShell() {
  const [currentPage, setCurrentPage] = useState<AppPage>('dashboard');
  const [writingWordId, setWritingWordId] = useState<string | null>(null);
  const [vocabInitialSrs, setVocabInitialSrs] = useState(false);
  const [vocabInitialSource, setVocabInitialSource] = useState<
    'hsk30' | 'daily-life' | null
  >(null);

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
    <Layout currentPage={currentPage} onNavigate={handleNavigate}>
      {currentPage === 'dashboard' && (
        <DashboardPage
          onNavigate={handleNavigate}
          onStartSrsReview={handleStartSrsReview}
          onOpenHsk30Vocab={handleOpenHsk30Vocab}
          onOpenDailyLifeVocab={handleOpenDailyLifeVocab}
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
