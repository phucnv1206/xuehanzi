import type {
  CharInfo,
  DailyLifeThemeId,
  DailyLifeThemeMeta,
  DailyLifeWord,
  GrammarPoint,
  HskLevel,
  HskStandard,
  LessonMeta,
  RadicalGroup,
  ReadingPassage,
  ReadingQuestion,
  ReadingSentence,
  ReadingVocabNote,
  SentenceOrderItem,
  SpecialWordNote,
  VocabWord,
} from '../types';
import { HSK1_WORDS } from './hsk1';
import { HSK2_WORDS } from './hsk2';
import { HSK3_WORDS } from './hsk3';
import { HSK4_WORDS } from './hsk4';
import { HSK30_1_WORDS } from './hsk30_1';
import { HSK30_2_WORDS } from './hsk30_2';
import { HSK30_3_WORDS } from './hsk30_3';
import { HSK30_4_WORDS } from './hsk30_4';
import { LESSONS, getLessonsByLevel } from './lessons';
import { CHAR_INFO_MAP, getCharInfo, getWordHanViet, getRadicalGroups } from './charInfo';
import { GRAMMAR_POINTS, getGrammarByLevel } from './grammar';
import { SENTENCE_ORDER_ITEMS, getSentenceOrdersByLevel } from './sentenceOrders';
import { SPECIAL_NOTES, getSpecialNotesForWord } from './specialNotes';
import { DAILY_LIFE_THEMES, DAILY_LIFE_WORDS, getDailyLifeByTheme } from './dailyLifeVocab';
import { READING_PASSAGES as READING_HSK20_PASSAGES } from './readingPassages';
import { READING_HSK30_1 } from './readingHsk30_1';
import { READING_HSK30_2 } from './readingHsk30_2';
import { READING_HSK30_3 } from './readingHsk30_3';
import { READING_HSK30_4 } from './readingHsk30_4';

export const READING_HSK30_PASSAGES: ReadingPassage[] = [
  ...READING_HSK30_1,
  ...READING_HSK30_2,
  ...READING_HSK30_3,
  ...READING_HSK30_4,
];

export const READING_PASSAGES: ReadingPassage[] = [
  ...READING_HSK20_PASSAGES,
  ...READING_HSK30_PASSAGES,
];

export function getReadingByLevel(level: HskLevel): ReadingPassage[] {
  return READING_PASSAGES.filter((p) => p.level === level);
}

export function getReadingById(id: string): ReadingPassage | undefined {
  return READING_PASSAGES.find((p) => p.id === id);
}

export {
  HSK1_WORDS,
  HSK2_WORDS,
  HSK3_WORDS,
  HSK4_WORDS,
  HSK30_1_WORDS,
  HSK30_2_WORDS,
  HSK30_3_WORDS,
  HSK30_4_WORDS,
  LESSONS,
  getLessonsByLevel,
  CHAR_INFO_MAP,
  getCharInfo,
  getWordHanViet,
  getRadicalGroups,
  GRAMMAR_POINTS,
  getGrammarByLevel,
  SENTENCE_ORDER_ITEMS,
  getSentenceOrdersByLevel,
  SPECIAL_NOTES,
  getSpecialNotesForWord,
  DAILY_LIFE_THEMES,
  DAILY_LIFE_WORDS,
  getDailyLifeByTheme,
  READING_HSK20_PASSAGES,
  READING_HSK30_1,
  READING_HSK30_2,
  READING_HSK30_3,
  READING_HSK30_4,
};

export const ALL_WORDS: VocabWord[] = [
  ...HSK1_WORDS,
  ...HSK2_WORDS,
  ...HSK3_WORDS,
  ...HSK4_WORDS,
];

export const HSK30_ALL_WORDS: VocabWord[] = [
  ...HSK30_1_WORDS,
  ...HSK30_2_WORDS,
  ...HSK30_3_WORDS,
  ...HSK30_4_WORDS,
];

const WORDS_BY_LEVEL: Record<HskLevel, VocabWord[]> = {
  1: HSK1_WORDS,
  2: HSK2_WORDS,
  3: HSK3_WORDS,
  4: HSK4_WORDS,
};

const HSK30_WORDS_BY_LEVEL: Record<HskLevel, VocabWord[]> = {
  1: HSK30_1_WORDS,
  2: HSK30_2_WORDS,
  3: HSK30_3_WORDS,
  4: HSK30_4_WORDS,
};

const WORD_BY_ID: Map<string, VocabWord> = new Map(
  ALL_WORDS.map((word) => [word.id, word]),
);

const HSK30_WORD_BY_ID: Map<string, VocabWord> = new Map(
  HSK30_ALL_WORDS.map((word) => [word.id, word]),
);

const DAILY_LIFE_BY_ID: Map<string, DailyLifeWord> = new Map(
  DAILY_LIFE_WORDS.map((word) => [word.id, word]),
);

export interface LookupWordResult {
  id: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  pos: string;
  level: HskLevel;
  usageNoteVi?: string;
  isDailyLife?: boolean;
}

const LOOKUP_BY_HANZI: Map<string, LookupWordResult> = new Map();

// 1. Populate HSK 2.0 words first
for (const w of ALL_WORDS) {
  if (!LOOKUP_BY_HANZI.has(w.hanzi)) {
    LOOKUP_BY_HANZI.set(w.hanzi, {
      id: w.id,
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      meaningVi: w.meaningVi,
      pos: w.pos,
      level: w.level,
      isDailyLife: false,
    });
  }
}

// 2. Overlay Daily-Life words (preserving usageNoteVi & marking isDailyLife for real-life entries)
for (const d of DAILY_LIFE_WORDS) {
  const existing = LOOKUP_BY_HANZI.get(d.hanzi);
  if (existing) {
    LOOKUP_BY_HANZI.set(d.hanzi, {
      ...existing,
      usageNoteVi: d.usageNoteVi,
      isDailyLife: true,
    });
  } else {
    LOOKUP_BY_HANZI.set(d.hanzi, {
      id: d.id,
      hanzi: d.hanzi,
      pinyin: d.pinyin,
      meaningVi: d.meaningVi,
      pos: d.pos,
      level: d.level,
      usageNoteVi: d.usageNoteVi,
      isDailyLife: true,
    });
  }
}

// 3. Fallback to HSK 3.0 words without overwriting HSK 2.0 / Daily-Life entries
for (const w of HSK30_ALL_WORDS) {
  if (!LOOKUP_BY_HANZI.has(w.hanzi)) {
    LOOKUP_BY_HANZI.set(w.hanzi, {
      id: w.id,
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      meaningVi: w.meaningVi,
      pos: w.pos,
      level: w.level,
      isDailyLife: false,
    });
  }
}

export function getWordsByLevel(level: HskLevel): VocabWord[] {
  return WORDS_BY_LEVEL[level] ?? [];
}

export function getWordsByLesson(level: HskLevel, lesson: number): VocabWord[] {
  return getWordsByLevel(level).filter((w) => w.lesson === lesson);
}

export function getHsk30WordsByLevel(level: HskLevel): VocabWord[] {
  return HSK30_WORDS_BY_LEVEL[level] ?? [];
}

export function getHsk30WordsByLesson(level: HskLevel, lesson: number): VocabWord[] {
  return getHsk30WordsByLevel(level).filter((w) => w.lesson === lesson);
}

export function getHsk30LessonCount(level: HskLevel): number {
  const words = getHsk30WordsByLevel(level);
  if (words.length === 0) return 0;
  return words.reduce((max, w) => (w.lesson > max ? w.lesson : max), 0);
}

export function getWordById(id: string): VocabWord | undefined {
  const hsk = WORD_BY_ID.get(id);
  if (hsk) return hsk;

  const hsk30 = HSK30_WORD_BY_ID.get(id);
  if (hsk30) return hsk30;

  if (id.startsWith('life-')) {
    const dl = DAILY_LIFE_BY_ID.get(id);
    if (dl) {
      return {
        id: dl.id,
        hanzi: dl.hanzi,
        pinyin: dl.pinyin,
        meaningVi: dl.meaningVi,
        pos: dl.pos,
        level: dl.level,
        lesson: 0,
        example: dl.example,
      };
    }
  }

  return undefined;
}

export function lookupWordByHanzi(hanzi: string): LookupWordResult | undefined {
  return LOOKUP_BY_HANZI.get(hanzi);
}

export type {
  CharInfo,
  DailyLifeThemeId,
  DailyLifeThemeMeta,
  DailyLifeWord,
  GrammarPoint,
  HskLevel,
  HskStandard,
  LessonMeta,
  RadicalGroup,
  ReadingPassage,
  ReadingQuestion,
  ReadingSentence,
  ReadingVocabNote,
  SentenceOrderItem,
  SpecialWordNote,
  VocabWord,
};
