import { useEffect, useMemo, useRef, useState } from 'react';
import type { AppPage, HskLevel } from '../types';
import { READING_PASSAGES } from '../data';
import { useProgressStore } from '../store/useProgressStore';
import { stopSpeaking } from '../utils/tts';
import ReadingLibrary, {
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
  const { readPassageIds, isPassageRead, targetHskLevel } = useProgressStore();

  const [activePassageId, setActivePassageId] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<HskLevel | 'all'>(
    targetHskLevel ?? 'all',
  );
  const prevTargetLevelRef = useRef<HskLevel | null>(targetHskLevel);

  useEffect(() => {
    if (prevTargetLevelRef.current !== targetHskLevel) {
      prevTargetLevelRef.current = targetHskLevel;
      if (targetHskLevel !== null) {
        setLevelFilter(targetHskLevel);
      }
    }
  }, [targetHskLevel]);
  const [categoryFilter, setCategoryFilter] = useState<string>('Tất cả');
  const [readFilter, setReadFilter] = useState<ReadStatusFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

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
        <div key={activePassage.id} className="xhz-view-enter">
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
        </div>
      ) : (
        <div key="reading-library" className="xhz-view-enter">
          <ReadingLibrary
            passages={READING_PASSAGES}
            readPassageIds={readPassageIds}
            isPassageRead={isPassageRead}
            levelFilter={levelFilter}
            categoryFilter={categoryFilter}
            readFilter={readFilter}
            searchQuery={searchQuery}
            onChangeLevelFilter={setLevelFilter}
            onChangeCategoryFilter={setCategoryFilter}
            onChangeReadFilter={setReadFilter}
            onChangeSearchQuery={setSearchQuery}
            onOpenPassage={(id) => {
              setActivePassageId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>
      )}
    </div>
  );
}
