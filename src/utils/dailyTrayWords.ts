import { DAILY_LIFE_WORDS, HSK30_ALL_WORDS } from '../data';
import type { TrayDailyWord, WordProgress } from '../types';

const DAILY_TRAY_STORAGE_KEY = 'xuehanzi_daily10_v1';

interface CandidateWord {
  id: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
}

interface StoredDailySelection {
  dateKey: string;
  ids: string[];
}

const CANDIDATE_POOL: CandidateWord[] = [
  ...HSK30_ALL_WORDS.map((w) => ({
    id: w.id,
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaningVi: w.meaningVi,
  })),
  ...DAILY_LIFE_WORDS.map((w) => ({
    id: w.id,
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaningVi: w.meaningVi,
  })),
];

const CANDIDATE_BY_ID: Map<string, CandidateWord> = new Map(
  CANDIDATE_POOL.map((w) => [w.id, w]),
);

export function getTodayDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createSeededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function deterministicShuffle<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

function loadStoredIdsForDate(dateKey: string, count: number): string[] | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(DAILY_TRAY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredDailySelection>;
    if (parsed.dateKey !== dateKey || !Array.isArray(parsed.ids)) return null;
    const validIds = parsed.ids.filter(
      (id): id is string => typeof id === 'string' && CANDIDATE_BY_ID.has(id),
    );
    const unique = Array.from(new Set(validIds));
    if (unique.length >= count) {
      return unique.slice(0, count);
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

function saveStoredIdsForDate(dateKey: string, ids: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: StoredDailySelection = { dateKey, ids };
    window.localStorage.setItem(
      DAILY_TRAY_STORAGE_KEY,
      JSON.stringify(payload),
    );
  } catch {
    // Ignore storage write errors
  }
}

export function getDailySuggestedWords(
  progressMap: Record<string, WordProgress>,
  count = 10,
): { dateKey: string; words: TrayDailyWord[] } {
  const dateKey = getTodayDateKey();
  let selectedIds = loadStoredIdsForDate(dateKey, count);

  if (!selectedIds) {
    const now = Date.now();
    const srsDue: CandidateWord[] = [];
    const learning: CandidateWord[] = [];
    const fresh: CandidateWord[] = [];
    const mastered: CandidateWord[] = [];

    for (const word of CANDIDATE_POOL) {
      const p = progressMap[word.id];
      const status = p?.status ?? 'new';
      if (
        p &&
        typeof p.nextReviewAt === 'number' &&
        p.nextReviewAt <= now &&
        status !== 'new'
      ) {
        srsDue.push(word);
      } else if (status === 'learning') {
        learning.push(word);
      } else if (status === 'new') {
        fresh.push(word);
      } else {
        mastered.push(word);
      }
    }

    const rng = createSeededRng(hashSeed(`xuehanzi-daily-${dateKey}`));
    const picked: string[] = [];
    const seen = new Set<string>();

    const tiers = [
      deterministicShuffle(srsDue, rng),
      deterministicShuffle(learning, rng),
      deterministicShuffle(fresh, rng),
      deterministicShuffle(mastered, rng),
    ];

    for (const tier of tiers) {
      for (const word of tier) {
        if (picked.length >= count) break;
        if (!seen.has(word.id)) {
          seen.add(word.id);
          picked.push(word.id);
        }
      }
      if (picked.length >= count) break;
    }

    selectedIds = picked;
    saveStoredIdsForDate(dateKey, selectedIds);
  }

  const words: TrayDailyWord[] = selectedIds
    .map((id) => CANDIDATE_BY_ID.get(id))
    .filter((w): w is CandidateWord => Boolean(w))
    .map((w) => ({
      id: w.id,
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      meaningVi: w.meaningVi,
      status: progressMap[w.id]?.status ?? 'new',
    }));

  return { dateKey, words };
}
