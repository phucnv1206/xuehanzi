import { useCallback, useState } from 'react';
import type { AppPage } from './types';
import { ProgressProvider } from './store/useProgressStore';
import { SettingsProvider } from './store/useSettingsStore';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import VocabPage from './pages/VocabPage';
import ReadingPage from './pages/ReadingPage';
import RadicalsPage from './pages/RadicalsPage';
import GrammarPage from './pages/GrammarPage';
import WritingPage from './pages/WritingPage';
import QuizPage from './pages/QuizPage';

function AppShell() {
  const [currentPage, setCurrentPage] = useState<AppPage>('dashboard');
  const [writingWordId, setWritingWordId] = useState<string | null>(null);
  const [vocabInitialSrs, setVocabInitialSrs] = useState(false);
  const [vocabInitialSource, setVocabInitialSource] = useState<
    'hsk' | 'hsk30' | 'daily-life' | null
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

export default function App() {
  return (
    <SettingsProvider>
      <ProgressProvider>
        <AppShell />
      </ProgressProvider>
    </SettingsProvider>
  );
}
