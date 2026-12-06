import type {
  CharInfo,
  DailyLifeThemeId,
  HskLevel,
  VocabExample,
} from '../types';
import {
  CHAR_INFO_MAP,
  DAILY_LIFE_THEMES,
  DAILY_LIFE_WORDS,
  getCharInfo,
  getWordHanViet,
  HSK30_ALL_WORDS,
  READING_PASSAGES,
  SPECIAL_NOTES,
} from '../data';
import { numberedToToneMarks, stripPinyinTones } from './pinyin';

export type DictDirection = 'auto' | 'zh-vi' | 'vi-zh';

export interface DictEntry {
  id: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  pos: string;
  source: 'hsk30' | 'daily-life' | 'char';
  level?: HskLevel;
  themeNameVi?: string;
  usageNoteVi?: string;
  example?: VocabExample;
  hanViet?: string;
  charInfo?: CharInfo;
}

export interface OnlineTranslateResult {
  query: string;
  direction: 'zh-vi' | 'vi-zh';
  translated: string;
  pinyin?: string;
}

export interface DictExampleItem {
  zh: string;
  pinyin: string;
  vi: string;
  sourceLabel: string;
}

export interface DictInkStroke {
  xs: number[];
  ys: number[];
  ts: number[];
}

export interface XuehanziDictBridge {
  recognizeHandwriting: (
    ink: number[][][],
    width: number,
    height: number,
  ) => Promise<{ ok: boolean; candidates?: string[]; error?: string }>;
  translate: (
    text: string,
    direction: 'zh-vi' | 'vi-zh',
  ) => Promise<{
    ok: boolean;
    translated?: string;
    pinyin?: string;
    error?: string;
  }>;
}

export function getDictBridge(): XuehanziDictBridge | undefined {
  if (typeof window === 'undefined') return undefined;
  return (window as unknown as { xuehanziDict?: XuehanziDictBridge })
    .xuehanziDict;
}

const HISTORY_STORAGE_KEY = 'xuehanzi_dict_history_v1';
const MAX_HISTORY_ITEMS = 30;

const CJK_REGEX = /[\u4e00-\u9fff\u3400-\u4dbf]/;
const VIET_DIACRITIC_REGEX =
  /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const NUMBERED_PINYIN_REGEX = /\b[a-zü:]+[1-5]\b/i;

/**
 * Strips Vietnamese diacritics (đ/Đ -> d, NFD combining marks) and lowercases
 * for forgiving Vi -> Zh dictionary matching.
 */
export function stripVietnamese(str: string): string {
  return str
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizePinyinPlain(pinyin: string): string {
  return stripPinyinTones(numberedToToneMarks(pinyin))
    .toLowerCase()
    .replace(/[^a-z]/g, '');
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

interface IndexedEntry {
  entry: DictEntry;
  pinyinPlain: string;
  meaningNorm: string;
  hanVietNorm: string;
}

let cachedIndex: IndexedEntry[] | null = null;
let cachedExactPinyinSet: Set<string> | null = null;

/**
 * Releases the lazy 14,500+ entry inverted dictionary index when the user leaves
 * Dictionary / closes QuickDict so V8 GC can reclaim the memory immediately.
 */
export function releaseDictionaryIndex(): void {
  cachedIndex = null;
  cachedExactPinyinSet = null;
}

function buildIndexedEntry(entry: DictEntry): IndexedEntry {
  return {
    entry,
    pinyinPlain: normalizePinyinPlain(entry.pinyin),
    meaningNorm: stripVietnamese(entry.meaningVi),
    hanVietNorm: entry.hanViet ? stripVietnamese(entry.hanViet) : '',
  };
}

function hasExactMeaningSegment(meaningNorm: string, qVi: string): boolean {
  const parts = meaningNorm.split(/[,;/()]+/);
  for (let i = 0; i < parts.length; i += 1) {
    if (parts[i].trim() === qVi) return true;
  }
  return false;
}

function ensureDictIndex(): IndexedEntry[] {
  if (cachedIndex) return cachedIndex;

  const themeNameMap = new Map<DailyLifeThemeId, string>(
    DAILY_LIFE_THEMES.map((t) => [t.id, t.nameVi]),
  );

  const byHanzi = new Map<string, DictEntry>();

  for (const w of HSK30_ALL_WORDS) {
    if (!byHanzi.has(w.hanzi)) {
      const charInfo = w.hanzi.length === 1 ? getCharInfo(w.hanzi) : undefined;
      const hanViet = getWordHanViet(w.hanzi) || undefined;
      byHanzi.set(w.hanzi, {
        id: w.id,
        hanzi: w.hanzi,
        pinyin: w.pinyin,
        meaningVi: w.meaningVi,
        pos: w.pos,
        source: 'hsk30',
        level: w.level,
        example: w.example,
        hanViet,
        charInfo,
      });
    }
  }

  for (const d of DAILY_LIFE_WORDS) {
    const themeNameVi = themeNameMap.get(d.theme);
    const existing = byHanzi.get(d.hanzi);
    if (existing) {
      byHanzi.set(d.hanzi, {
        ...existing,
        themeNameVi,
        usageNoteVi: d.usageNoteVi,
        example: existing.example ?? d.example,
      });
    } else {
      const charInfo = d.hanzi.length === 1 ? getCharInfo(d.hanzi) : undefined;
      const hanViet = getWordHanViet(d.hanzi) || undefined;
      byHanzi.set(d.hanzi, {
        id: d.id,
        hanzi: d.hanzi,
        pinyin: d.pinyin,
        meaningVi: d.meaningVi,
        pos: d.pos,
        source: 'daily-life',
        level: d.level,
        themeNameVi,
        usageNoteVi: d.usageNoteVi,
        example: d.example,
        hanViet,
        charInfo,
      });
    }
  }

  for (const info of Object.values(CHAR_INFO_MAP)) {
    if (!byHanzi.has(info.char)) {
      const special = SPECIAL_NOTES[info.char];
      const fallbackPinyin = special?.readings[0]?.pinyin ?? '';
      byHanzi.set(info.char, {
        id: `char-${info.char}`,
        hanzi: info.char,
        pinyin: fallbackPinyin,
        meaningVi: info.mnemonicVi,
        pos: 'Chữ đơn',
        source: 'char',
        hanViet: info.hanViet,
        charInfo: info,
      });
    }
  }

  const index: IndexedEntry[] = [];
  const pinyinSet = new Set<string>();

  for (const entry of byHanzi.values()) {
    const indexed = buildIndexedEntry(entry);
    index.push(indexed);
    if (indexed.pinyinPlain) {
      pinyinSet.add(indexed.pinyinPlain);
    }
  }

  cachedIndex = index;
  cachedExactPinyinSet = pinyinSet;
  return index;
}

/**
 * Detects search direction from query characters & phonetics.
 */
export function detectDirection(query: string): 'zh-vi' | 'vi-zh' {
  const trimmed = query.trim();
  if (!trimmed) return 'zh-vi';
  if (CJK_REGEX.test(trimmed)) return 'zh-vi';
  if (VIET_DIACRITIC_REGEX.test(trimmed)) return 'vi-zh';
  if (NUMBERED_PINYIN_REGEX.test(trimmed)) return 'zh-vi';

  ensureDictIndex();
  const plain = normalizePinyinPlain(trimmed);
  if (plain && cachedExactPinyinSet?.has(plain)) {
    return 'zh-vi';
  }
  return 'vi-zh';
}

function sourceRank(source: DictEntry['source']): number {
  if (source === 'hsk30') return 0;
  if (source === 'daily-life') return 1;
  return 2;
}

/**
 * Fast ranked dictionary search across HSK 3.0, Daily-Life, and CharInfo datasets.
 */
export function searchDictionary(
  query: string,
  direction: DictDirection = 'auto',
  limit = 40,
): DictEntry[] {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const index = ensureDictIndex();
  const qCjk = trimmed;
  const hasCjkQuery = CJK_REGEX.test(qCjk);
  const qPinyinPlain = normalizePinyinPlain(trimmed);
  const qVi = stripVietnamese(trimmed);
  const viBoundaryRegex = qVi
    ? new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(qVi)}(?:$|[^a-z0-9])`)
    : null;

  const allowZh = direction === 'auto' || direction === 'zh-vi';
  const allowVi = direction === 'auto' || direction === 'vi-zh';

  const scored: { entry: DictEntry; score: number }[] = [];

  for (const item of index) {
    const { entry, pinyinPlain, meaningNorm, hanVietNorm } = item;
    let best = 0;

    if (allowZh) {
      if (entry.hanzi === qCjk) {
        best = Math.max(best, 1000);
      } else if (hasCjkQuery && entry.hanzi.startsWith(qCjk)) {
        best = Math.max(best, 800);
      } else if (hasCjkQuery && entry.hanzi.includes(qCjk)) {
        best = Math.max(best, 500);
      }

      if (qPinyinPlain && pinyinPlain) {
        if (pinyinPlain === qPinyinPlain) {
          best = Math.max(best, 750);
        } else if (
          qPinyinPlain.length >= 2 &&
          pinyinPlain.startsWith(qPinyinPlain)
        ) {
          best = Math.max(best, 450);
        }
      }
    }

    if (allowVi && qVi) {
      if (meaningNorm === qVi) {
        best = Math.max(best, 700);
      } else if (meaningNorm.includes(qVi)) {
        if (hasExactMeaningSegment(meaningNorm, qVi)) {
          best = Math.max(best, 700);
        } else if (viBoundaryRegex && viBoundaryRegex.test(meaningNorm)) {
          best = Math.max(best, 550);
        } else {
          best = Math.max(best, 300);
        }
      }

      if (
        hanVietNorm &&
        (hanVietNorm === qVi ||
          (viBoundaryRegex && viBoundaryRegex.test(hanVietNorm)))
      ) {
        best = Math.max(best, 400);
      }
    }

    if (best > 0) {
      scored.push({ entry, score: best });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const sa = sourceRank(a.entry.source);
    const sb = sourceRank(b.entry.source);
    if (sa !== sb) return sa - sb;
    const la = a.entry.level ?? 99;
    const lb = b.entry.level ?? 99;
    if (la !== lb) return la - lb;
    if (a.entry.hanzi.length !== b.entry.hanzi.length) {
      return a.entry.hanzi.length - b.entry.hanzi.length;
    }
    return a.entry.id.localeCompare(b.entry.id);
  });

  return scored.slice(0, limit).map((s) => s.entry);
}

/**
 * Checks whether the top offline result is an exact match for the query.
 */
export function hasExactDictMatch(
  query: string,
  results: DictEntry[],
): boolean {
  const trimmed = query.trim();
  if (!trimmed || results.length === 0) return false;
  const top = results[0];
  if (top.hanzi === trimmed) return true;

  const qPinyin = normalizePinyinPlain(trimmed);
  if (qPinyin && normalizePinyinPlain(top.pinyin) === qPinyin) {
    return true;
  }

  const qVi = stripVietnamese(trimmed);
  if (qVi) {
    if (stripVietnamese(top.meaningVi) === qVi) return true;
    const segments = top.meaningVi
      .split(/[,;/()]+/)
      .map((s) => stripVietnamese(s))
      .filter(Boolean);
    if (segments.includes(qVi)) return true;
  }

  return false;
}

/**
 * Finds multi-char compound words containing `hanzi` (excluding exact self).
 */
export function getRelatedCompounds(hanzi: string, limit = 12): DictEntry[] {
  const trimmed = hanzi.trim();
  if (!trimmed) return [];

  const index = ensureDictIndex();
  const matches: DictEntry[] = [];

  for (const { entry } of index) {
    if (
      entry.hanzi.length > 1 &&
      entry.hanzi !== trimmed &&
      entry.hanzi.includes(trimmed)
    ) {
      matches.push(entry);
    }
  }

  matches.sort((a, b) => {
    const la = a.level ?? 99;
    const lb = b.level ?? 99;
    if (la !== lb) return la - lb;
    if (a.hanzi.length !== b.hanzi.length) {
      return a.hanzi.length - b.hanzi.length;
    }
    return a.id.localeCompare(b.id);
  });

  return matches.slice(0, limit);
}

/**
 * Collects real example sentences containing `hanzi` across vocab & reading passages.
 */
export function getRelatedExamples(
  hanzi: string,
  limit = 5,
): DictExampleItem[] {
  const trimmed = hanzi.trim();
  if (!trimmed) return [];

  const results: DictExampleItem[] = [];
  const seenZh = new Set<string>();

  const pushIfNew = (item: DictExampleItem) => {
    if (results.length >= limit) return;
    if (!item.zh || seenZh.has(item.zh)) return;
    seenZh.add(item.zh);
    results.push(item);
  };

  for (const w of HSK30_ALL_WORDS) {
    if (results.length >= limit) break;
    if (w.example?.hanzi && w.example.hanzi.includes(trimmed)) {
      pushIfNew({
        zh: w.example.hanzi,
        pinyin: w.example.pinyin,
        vi: w.example.meaningVi,
        sourceLabel: `HSK ${w.level}`,
      });
    }
  }

  for (const d of DAILY_LIFE_WORDS) {
    if (results.length >= limit) break;
    if (d.example?.hanzi && d.example.hanzi.includes(trimmed)) {
      pushIfNew({
        zh: d.example.hanzi,
        pinyin: d.example.pinyin,
        vi: d.example.meaningVi,
        sourceLabel: 'Đời sống',
      });
    }
  }

  for (const p of READING_PASSAGES) {
    if (results.length >= limit) break;
    for (const s of p.sentences) {
      if (results.length >= limit) break;
      if (s.zh.includes(trimmed)) {
        pushIfNew({
          zh: s.zh,
          pinyin: s.pinyin,
          vi: s.vi,
          sourceLabel: `Bài đọc HSK ${p.level}`,
        });
      }
    }
  }

  return results;
}

export function loadDictHistory(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === 'string')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, MAX_HISTORY_ITEMS);
  } catch {
    return [];
  }
}

export function addDictHistory(q: string): string[] {
  const cleaned = q.trim();
  const current = loadDictHistory();
  if (!cleaned) return current;

  const next = [cleaned, ...current.filter((item) => item !== cleaned)].slice(
    0,
    MAX_HISTORY_ITEMS,
  );

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}

export function clearDictHistory(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(HISTORY_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
