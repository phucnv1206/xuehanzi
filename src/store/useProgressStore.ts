import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type {
  HskExamAttempt,
  HskLevel,
  QuizHistoryEntry,
  SrsRating,
  WordProgress,
  WordStatus,
} from '../types';

const STORAGE_KEY = 'xuehanzi_progress_v1';
const MAX_HISTORY_ENTRIES = 100;
const MAX_HSK_EXAM_HISTORY = 50;
const MINUTE_MS = 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

interface StoredProgressData {
  version: 1;
  progress: Record<string, WordProgress>;
  quizHistory: QuizHistoryEntry[];
  studyDates: string[];
  masteredGrammarIds: string[];
  readPassageIds: string[];
  completedLessonIds: string[];
  targetHskLevel: HskLevel | null;
  passedHskLevels: HskLevel[];
  completedListeningIds: string[];
  hskExamHistory: HskExamAttempt[];
}

const DEFAULT_WORD_PROGRESS: WordProgress = {
  status: 'new',
  updatedAt: 0,
  reviewCount: 0,
  correctCount: 0,
  wrongCount: 0,
  writingPracticedCount: 0,
};

function isValidHskLevel(val: unknown): val is HskLevel {
  return (
    typeof val === 'number' && Number.isInteger(val) && val >= 1 && val <= 9
  );
}

function normalizeHskLevels(levels: unknown): HskLevel[] {
  if (!Array.isArray(levels)) return [];
  const valid = levels.filter(isValidHskLevel);
  return Array.from(new Set(valid)).sort((a, b) => a - b);
}

function createEmptyState(): StoredProgressData {
  return {
    version: 1,
    progress: {},
    quizHistory: [],
    studyDates: [],
    masteredGrammarIds: [],
    readPassageIds: [],
    completedLessonIds: [],
    targetHskLevel: null,
    passedHskLevels: [],
    completedListeningIds: [],
    hskExamHistory: [],
  };
}

function formatLocalDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getTodayKey(): string {
  return formatLocalDate(new Date());
}

function appendTodayDate(studyDates: string[]): string[] {
  const today = getTodayKey();
  if (studyDates.includes(today)) return studyDates;
  return [...studyDates, today].slice(-365);
}

function computeStreakDays(studyDates: string[]): number {
  if (studyDates.length === 0) return 0;
  const dateSet = new Set(studyDates);
  const cursor = new Date();
  cursor.setHours(12, 0, 0, 0);

  if (!dateSet.has(formatLocalDate(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!dateSet.has(formatLocalDate(cursor))) {
      return 0;
    }
  }

  let streak = 0;
  while (dateSet.has(formatLocalDate(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function loadFromStorage(): StoredProgressData {
  if (typeof window === 'undefined') return createEmptyState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw) as Partial<StoredProgressData>;
    return {
      version: 1,
      progress:
        parsed.progress && typeof parsed.progress === 'object'
          ? parsed.progress
          : {},
      quizHistory: Array.isArray(parsed.quizHistory) ? parsed.quizHistory : [],
      studyDates: Array.isArray(parsed.studyDates)
        ? parsed.studyDates.filter((d): d is string => typeof d === 'string')
        : [],
      masteredGrammarIds: Array.isArray(parsed.masteredGrammarIds)
        ? parsed.masteredGrammarIds.filter(
            (id): id is string => typeof id === 'string',
          )
        : [],
      readPassageIds: Array.isArray(parsed.readPassageIds)
        ? parsed.readPassageIds.filter(
            (id): id is string => typeof id === 'string',
          )
        : [],
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds.filter(
            (id): id is string => typeof id === 'string',
          )
        : [],
      targetHskLevel: isValidHskLevel(parsed.targetHskLevel)
        ? parsed.targetHskLevel
        : null,
      passedHskLevels: normalizeHskLevels(parsed.passedHskLevels),
      completedListeningIds: Array.isArray(parsed.completedListeningIds)
        ? parsed.completedListeningIds.filter(
            (id): id is string => typeof id === 'string',
          )
        : [],
      hskExamHistory: Array.isArray(parsed.hskExamHistory)
        ? parsed.hskExamHistory
            .filter(
              (item): item is HskExamAttempt =>
                Boolean(item) && typeof item === 'object',
            )
            .slice(0, MAX_HSK_EXAM_HISTORY)
        : [],
    };
  } catch {
    return createEmptyState();
  }
}

function saveToStorage(data: StoredProgressData): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export interface ProgressStoreValue {
  progress: Record<string, WordProgress>;
  quizHistory: QuizHistoryEntry[];
  streakDays: number;
  lastSavedAt: number | null;
  masteredGrammarIds: string[];
  readPassageIds: string[];
  completedLessonIds: string[];
  targetHskLevel: HskLevel | null;
  effectiveHskLevel: HskLevel;
  setTargetHskLevel: (level: HskLevel) => void;
  passedHskLevels: HskLevel[];
  isHskLevelPassed: (level: HskLevel) => boolean;
  completedListeningIds: string[];
  isListeningCompleted: (trackId: string) => boolean;
  markListeningCompleted: (trackId: string) => void;
  hskExamHistory: HskExamAttempt[];
  recordHskExamAttempt: (
    attempt: Omit<HskExamAttempt, 'id' | 'timestamp'>,
  ) => void;
  getWordStatus: (wordId: string) => WordStatus;
  getWordProgress: (wordId: string) => WordProgress;
  setWordStatus: (wordId: string, status: WordStatus) => void;
  toggleMastered: (wordId: string) => void;
  recordQuizAnswer: (wordId: string, isCorrect: boolean) => void;
  recordWritingPractice: (wordId: string) => void;
  addQuizHistory: (entry: QuizHistoryEntry) => void;
  bulkSetStatus: (wordIds: string[], status: WordStatus) => void;
  rateSrsWord: (wordId: string, rating: SrsRating) => void;
  getDueWordIds: (wordIds: string[]) => string[];
  toggleGrammarMastered: (id: string) => void;
  isGrammarMastered: (id: string) => boolean;
  togglePassageRead: (id: string) => void;
  isPassageRead: (id: string) => boolean;
  toggleLessonCompleted: (id: string) => void;
  isLessonCompleted: (id: string) => boolean;
  markLessonCompleted: (id: string) => void;
  recordDailyCheckIn: () => {
    isNewDay: boolean;
    previousStreak: number;
    newStreak: number;
  };
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressStoreValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<StoredProgressData>(() => loadFromStorage());
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const dataRef = useRef<StoredProgressData>(data);
  dataRef.current = data;

  const commit = useCallback(
    (updater: (prev: StoredProgressData) => StoredProgressData) => {
      const next = updater(dataRef.current);
      dataRef.current = next;
      saveToStorage(next);
      setData(next);
      setLastSavedAt(Date.now());
    },
    [],
  );

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        const synced = loadFromStorage();
        dataRef.current = synced;
        setData(synced);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const getWordStatus = useCallback(
    (wordId: string): WordStatus => {
      return data.progress[wordId]?.status ?? 'new';
    },
    [data.progress],
  );

  const getWordProgress = useCallback(
    (wordId: string): WordProgress => {
      return data.progress[wordId] ?? DEFAULT_WORD_PROGRESS;
    },
    [data.progress],
  );

  const setWordStatus = useCallback(
    (wordId: string, status: WordStatus) => {
      if (!wordId) return;
      commit((prev) => {
        const now = Date.now();
        const existing = prev.progress[wordId] ?? DEFAULT_WORD_PROGRESS;
        const updated: WordProgress = {
          ...existing,
          status,
          updatedAt: now,
          masteredAt:
            status === 'mastered' ? (existing.masteredAt ?? now) : undefined,
        };
        return {
          ...prev,
          progress: {
            ...prev.progress,
            [wordId]: updated,
          },
          studyDates:
            status === 'new'
              ? prev.studyDates
              : appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const toggleMastered = useCallback(
    (wordId: string) => {
      if (!wordId) return;
      commit((prev) => {
        const now = Date.now();
        const existing = prev.progress[wordId] ?? DEFAULT_WORD_PROGRESS;
        const nextStatus: WordStatus =
          existing.status === 'mastered' ? 'learning' : 'mastered';
        const updated: WordProgress = {
          ...existing,
          status: nextStatus,
          updatedAt: now,
          masteredAt: nextStatus === 'mastered' ? now : undefined,
        };
        return {
          ...prev,
          progress: {
            ...prev.progress,
            [wordId]: updated,
          },
          studyDates: appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const recordQuizAnswer = useCallback(
    (wordId: string, isCorrect: boolean) => {
      if (!wordId) return;
      commit((prev) => {
        const now = Date.now();
        const existing = prev.progress[wordId] ?? DEFAULT_WORD_PROGRESS;
        const nextStatus: WordStatus =
          existing.status === 'new' ? 'learning' : existing.status;
        const updated: WordProgress = {
          ...existing,
          status: nextStatus,
          updatedAt: now,
          reviewCount: existing.reviewCount + 1,
          correctCount: existing.correctCount + (isCorrect ? 1 : 0),
          wrongCount: existing.wrongCount + (isCorrect ? 0 : 1),
        };
        return {
          ...prev,
          progress: {
            ...prev.progress,
            [wordId]: updated,
          },
          studyDates: appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const recordWritingPractice = useCallback(
    (wordId: string) => {
      if (!wordId) return;
      commit((prev) => {
        const now = Date.now();
        const existing = prev.progress[wordId] ?? DEFAULT_WORD_PROGRESS;
        const nextStatus: WordStatus =
          existing.status === 'new' ? 'learning' : existing.status;
        const updated: WordProgress = {
          ...existing,
          status: nextStatus,
          updatedAt: now,
          writingPracticedCount: existing.writingPracticedCount + 1,
        };
        return {
          ...prev,
          progress: {
            ...prev.progress,
            [wordId]: updated,
          },
          studyDates: appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const addQuizHistory = useCallback(
    (entry: QuizHistoryEntry) => {
      commit((prev) => {
        const normalized: QuizHistoryEntry = {
          ...entry,
          id:
            entry.id ||
            `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: entry.timestamp || Date.now(),
        };
        const nextHistory = [normalized, ...prev.quizHistory].slice(
          0,
          MAX_HISTORY_ENTRIES,
        );
        return {
          ...prev,
          quizHistory: nextHistory,
          studyDates: appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const bulkSetStatus = useCallback(
    (wordIds: string[], status: WordStatus) => {
      if (wordIds.length === 0) return;
      commit((prev) => {
        const now = Date.now();
        const nextProgress = { ...prev.progress };
        for (const wordId of wordIds) {
          if (!wordId) continue;
          const existing = nextProgress[wordId] ?? DEFAULT_WORD_PROGRESS;
          nextProgress[wordId] = {
            ...existing,
            status,
            updatedAt: now,
            masteredAt:
              status === 'mastered' ? (existing.masteredAt ?? now) : undefined,
          };
        }
        return {
          ...prev,
          progress: nextProgress,
          studyDates:
            status === 'new'
              ? prev.studyDates
              : appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const rateSrsWord = useCallback(
    (wordId: string, rating: SrsRating) => {
      if (!wordId) return;
      commit((prev) => {
        const now = Date.now();
        const existing = prev.progress[wordId] ?? DEFAULT_WORD_PROGRESS;
        const prevInterval = existing.intervalDays ?? 0;
        const prevEase = existing.easeFactor ?? 2.5;

        let intervalDays = 1;
        let nextReviewAt = now + DAY_MS;
        let easeFactor = prevEase;
        let nextStatus: WordStatus = 'learning';
        const isCorrect = rating !== 'again';

        if (rating === 'again') {
          intervalDays = 0;
          nextReviewAt = now + MINUTE_MS;
          easeFactor = Math.max(1.3, Number((prevEase - 0.2).toFixed(2)));
          nextStatus = 'learning';
        } else if (rating === 'hard') {
          intervalDays =
            prevInterval > 0
              ? Math.max(1, Math.round(prevInterval * 1.2))
              : 1;
          nextReviewAt = now + intervalDays * DAY_MS;
          easeFactor = Math.max(1.3, Number((prevEase - 0.15).toFixed(2)));
          nextStatus = intervalDays >= 7 ? 'mastered' : 'learning';
        } else if (rating === 'good') {
          intervalDays =
            prevInterval === 0
              ? 3
              : Math.max(3, Math.round(prevInterval * prevEase));
          nextReviewAt = now + intervalDays * DAY_MS;
          easeFactor = prevEase;
          nextStatus = intervalDays >= 7 ? 'mastered' : 'learning';
        } else {
          // easy
          intervalDays =
            prevInterval === 0
              ? 7
              : Math.max(7, Math.round(prevInterval * prevEase * 1.3));
          nextReviewAt = now + intervalDays * DAY_MS;
          easeFactor = Math.min(3.2, Number((prevEase + 0.15).toFixed(2)));
          nextStatus = 'mastered';
        }

        const updated: WordProgress = {
          ...existing,
          status: nextStatus,
          updatedAt: now,
          masteredAt:
            nextStatus === 'mastered'
              ? (existing.masteredAt ?? now)
              : undefined,
          reviewCount: existing.reviewCount + 1,
          correctCount: existing.correctCount + (isCorrect ? 1 : 0),
          wrongCount: existing.wrongCount + (isCorrect ? 0 : 1),
          nextReviewAt,
          intervalDays,
          easeFactor,
        };

        return {
          ...prev,
          progress: {
            ...prev.progress,
            [wordId]: updated,
          },
          studyDates: appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const getDueWordIds = useCallback(
    (wordIds: string[]): string[] => {
      const now = Date.now();
      const dueWithTime: { id: string; dueAt: number }[] = [];

      for (const wordId of wordIds) {
        const p = data.progress[wordId];
        if (!p) continue;
        if (p.status !== 'learning' && p.status !== 'mastered') continue;

        if (typeof p.nextReviewAt === 'number') {
          if (p.nextReviewAt <= now) {
            dueWithTime.push({ id: wordId, dueAt: p.nextReviewAt });
          }
        } else if (p.status === 'learning') {
          // Learning words without an explicit schedule yet are due for SRS review
          dueWithTime.push({ id: wordId, dueAt: p.updatedAt || now });
        }
      }

      dueWithTime.sort((a, b) => a.dueAt - b.dueAt);
      return dueWithTime.map((item) => item.id);
    },
    [data.progress],
  );

  const toggleGrammarMastered = useCallback(
    (id: string) => {
      if (!id) return;
      commit((prev) => {
        const exists = prev.masteredGrammarIds.includes(id);
        const nextIds = exists
          ? prev.masteredGrammarIds.filter((gid) => gid !== id)
          : [...prev.masteredGrammarIds, id];
        return {
          ...prev,
          masteredGrammarIds: nextIds,
          studyDates: exists
            ? prev.studyDates
            : appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const isGrammarMastered = useCallback(
    (id: string): boolean => {
      return data.masteredGrammarIds.includes(id);
    },
    [data.masteredGrammarIds],
  );

  const togglePassageRead = useCallback(
    (id: string) => {
      if (!id) return;
      commit((prev) => {
        const exists = prev.readPassageIds.includes(id);
        const nextIds = exists
          ? prev.readPassageIds.filter((pid) => pid !== id)
          : [...prev.readPassageIds, id];
        return {
          ...prev,
          readPassageIds: nextIds,
          studyDates: exists
            ? prev.studyDates
            : appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const isPassageRead = useCallback(
    (id: string): boolean => {
      return data.readPassageIds.includes(id);
    },
    [data.readPassageIds],
  );

  const toggleLessonCompleted = useCallback(
    (id: string) => {
      if (!id) return;
      commit((prev) => {
        const exists = prev.completedLessonIds.includes(id);
        const nextIds = exists
          ? prev.completedLessonIds.filter((lid) => lid !== id)
          : [...prev.completedLessonIds, id];
        return {
          ...prev,
          completedLessonIds: nextIds,
          studyDates: exists
            ? prev.studyDates
            : appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const markLessonCompleted = useCallback(
    (id: string) => {
      if (!id) return;
      commit((prev) => {
        if (prev.completedLessonIds.includes(id)) {
          return {
            ...prev,
            studyDates: appendTodayDate(prev.studyDates),
          };
        }
        return {
          ...prev,
          completedLessonIds: [...prev.completedLessonIds, id],
          studyDates: appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const isLessonCompleted = useCallback(
    (id: string): boolean => {
      return data.completedLessonIds.includes(id);
    },
    [data.completedLessonIds],
  );

  const setTargetHskLevel = useCallback(
    (level: HskLevel) => {
      if (!isValidHskLevel(level)) return;
      commit((prev) => ({
        ...prev,
        targetHskLevel: level,
      }));
    },
    [commit],
  );

  const isHskLevelPassed = useCallback(
    (level: HskLevel): boolean => {
      return data.passedHskLevels.includes(level);
    },
    [data.passedHskLevels],
  );

  const isListeningCompleted = useCallback(
    (trackId: string): boolean => {
      return data.completedListeningIds.includes(trackId);
    },
    [data.completedListeningIds],
  );

  const markListeningCompleted = useCallback(
    (trackId: string) => {
      if (!trackId) return;
      commit((prev) => {
        if (prev.completedListeningIds.includes(trackId)) {
          return {
            ...prev,
            studyDates: appendTodayDate(prev.studyDates),
          };
        }
        return {
          ...prev,
          completedListeningIds: [...prev.completedListeningIds, trackId],
          studyDates: appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const recordHskExamAttempt = useCallback(
    (attempt: Omit<HskExamAttempt, 'id' | 'timestamp'>) => {
      commit((prev) => {
        const now = Date.now();
        const normalized: HskExamAttempt = {
          ...attempt,
          id: `hsk-exam-${now}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: now,
        };
        const nextHistory = [normalized, ...prev.hskExamHistory].slice(
          0,
          MAX_HSK_EXAM_HISTORY,
        );
        const nextPassed = attempt.passed
          ? normalizeHskLevels([...prev.passedHskLevels, attempt.level])
          : prev.passedHskLevels;
        const nextTarget =
          attempt.promotedTo !== undefined &&
          isValidHskLevel(attempt.promotedTo)
            ? attempt.promotedTo
            : prev.targetHskLevel;

        return {
          ...prev,
          hskExamHistory: nextHistory,
          passedHskLevels: nextPassed,
          targetHskLevel: nextTarget,
          studyDates: appendTodayDate(prev.studyDates),
        };
      });
    },
    [commit],
  );

  const recordDailyCheckIn = useCallback(() => {
    const prevDates = dataRef.current.studyDates;
    const today = getTodayKey();
    const previousStreak = computeStreakDays(prevDates);

    if (prevDates.includes(today)) {
      return {
        isNewDay: false,
        previousStreak,
        newStreak: previousStreak,
      };
    }

    const nextDates = appendTodayDate(prevDates);
    const newStreak = computeStreakDays(nextDates);

    commit((prev) => ({
      ...prev,
      studyDates: appendTodayDate(prev.studyDates),
    }));

    return {
      isNewDay: true,
      previousStreak,
      newStreak,
    };
  }, [commit]);

  const resetProgress = useCallback(() => {
    commit(() => createEmptyState());
  }, [commit]);

  const streakDays = useMemo(
    () => computeStreakDays(data.studyDates),
    [data.studyDates],
  );

  const effectiveHskLevel: HskLevel = data.targetHskLevel ?? 1;

  const value = useMemo<ProgressStoreValue>(
    () => ({
      progress: data.progress,
      quizHistory: data.quizHistory,
      streakDays,
      lastSavedAt,
      masteredGrammarIds: data.masteredGrammarIds,
      readPassageIds: data.readPassageIds,
      completedLessonIds: data.completedLessonIds,
      targetHskLevel: data.targetHskLevel,
      effectiveHskLevel,
      setTargetHskLevel,
      passedHskLevels: data.passedHskLevels,
      isHskLevelPassed,
      completedListeningIds: data.completedListeningIds,
      isListeningCompleted,
      markListeningCompleted,
      hskExamHistory: data.hskExamHistory,
      recordHskExamAttempt,
      getWordStatus,
      getWordProgress,
      setWordStatus,
      toggleMastered,
      recordQuizAnswer,
      recordWritingPractice,
      addQuizHistory,
      bulkSetStatus,
      rateSrsWord,
      getDueWordIds,
      toggleGrammarMastered,
      isGrammarMastered,
      togglePassageRead,
      isPassageRead,
      toggleLessonCompleted,
      isLessonCompleted,
      markLessonCompleted,
      recordDailyCheckIn,
      resetProgress,
    }),
    [
      data.progress,
      data.quizHistory,
      streakDays,
      lastSavedAt,
      data.masteredGrammarIds,
      data.readPassageIds,
      data.completedLessonIds,
      data.targetHskLevel,
      effectiveHskLevel,
      setTargetHskLevel,
      data.passedHskLevels,
      isHskLevelPassed,
      data.completedListeningIds,
      isListeningCompleted,
      markListeningCompleted,
      data.hskExamHistory,
      recordHskExamAttempt,
      getWordStatus,
      getWordProgress,
      setWordStatus,
      toggleMastered,
      recordQuizAnswer,
      recordWritingPractice,
      addQuizHistory,
      bulkSetStatus,
      rateSrsWord,
      getDueWordIds,
      toggleGrammarMastered,
      isGrammarMastered,
      togglePassageRead,
      isPassageRead,
      toggleLessonCompleted,
      isLessonCompleted,
      markLessonCompleted,
      recordDailyCheckIn,
      resetProgress,
    ],
  );

  return createElement(ProgressContext.Provider, { value }, children);
}

export function useProgressStore(): ProgressStoreValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgressStore must be used within a ProgressProvider');
  }
  return ctx;
}
