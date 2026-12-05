import { useEffect, useMemo, useState } from 'react';
import type { AppPage, HskLevel } from '../types';
import { READING_PASSAGES } from '../data';
import { useProgressStore } from '../store/useProgressStore';
import { stopSpeaking } from '../utils/tts';
import ReadingLibrary, {
  type ReadingStandardFilter,
  type ReadStatusFilter,
} from '../components/reading/ReadingLibrary';
import ReadingRoom from '../components/reading/ReadingRoom';

export default function ReadingPage({
  onPracticeWriting,
  onNavigate: _onNavigate,
}: {
  onPracticeWriting: (wordId: string) => void;
  onNavigate: (page: AppPage, wordId?: string) => void;
}) {
  const { readPassageIds, isPassageRead } = useProgressStore();

  const [activePassageId, setActivePassageId] = useState<string | null>(null);
  const [standardFilter, setStandardFilter] =
    useState<ReadingStandardFilter>('all');
  const [levelFilter, setLevelFilter] = useState<HskLevel | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('Tất cả');
  const [readFilter, setReadFilter] = useState<ReadStatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleChangeStandardFilter = (std: ReadingStandardFilter) => {
    setStandardFilter(std);
    setCategoryFilter('Tất cả');
  };

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const activeIndex = useMemo(() => {
    if (!activePassageId) return -1;
    return READING_PASSAGES.findIndex((p) => p.id === activePassageId);
  }, [activePassageId]);

  const activePassage = activeIndex >= 0 ? READING_PASSAGES[activeIndex] : null;
  const nextPassage =
    activeIndex >= 0 && READING_PASSAGES.length > 1
      ? READING_PASSAGES[(activeIndex + 1) % READING_PASSAGES.length]
      : null;

  return (
    <div className="mx-auto max-w-6xl pb-10">
      {activePassage ? (
        <ReadingRoom
          passage={activePassage}
          nextPassage={nextPassage}
          onBack={() => {
            stopSpeaking();
            setActivePassageId(null);
          }}
          onSelectPassage={(id) => {
            stopSpeaking();
            setActivePassageId(id);
          }}
          onPracticeWriting={(wordId) => {
            stopSpeaking();
            onPracticeWriting(wordId);
          }}
        />
      ) : (
        <ReadingLibrary
          passages={READING_PASSAGES}
          readPassageIds={readPassageIds}
          isPassageRead={isPassageRead}
          standardFilter={standardFilter}
          levelFilter={levelFilter}
          categoryFilter={categoryFilter}
          readFilter={readFilter}
          searchQuery={searchQuery}
          onChangeStandardFilter={handleChangeStandardFilter}
          onChangeLevelFilter={setLevelFilter}
          onChangeCategoryFilter={setCategoryFilter}
          onChangeReadFilter={setReadFilter}
          onChangeSearchQuery={setSearchQuery}
          onOpenPassage={(id) => {
            setActivePassageId(id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}
    </div>
  );
}
