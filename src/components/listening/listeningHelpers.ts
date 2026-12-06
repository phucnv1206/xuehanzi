import type {
  CourseLesson,
  HskLevel,
  ListeningDialogueLine,
  ListeningQuestion,
  ListeningTrack,
  ReadingPassage,
} from '../../types';
import { lookupWordByHanzi } from '../../data';
import { matchPinyin, stripPinyinTones } from '../../utils/pinyin';

export type ListeningSourceKind =
  | 'hsk-listening'
  | 'course-dialogue'
  | 'reading-passage';

export interface ExtendedListeningTrack extends ListeningTrack {
  sourceKind: ListeningSourceKind;
  sourceBadge: string;
}

const CJK_CHAR_RE = /[\u4e00-\u9fff]/;
const PUNCT_AND_SPACE_RE =
  /[\s,.;:!?'"`~@#$%^&*()_+\-=[\]{}\\|/<>，。！？；：、“”‘’（）《》【】—…·、\u3000]/g;

/**
 * Strip punctuation and spaces from Chinese text for fair dictation comparison.
 */
export function normalizeHanziForDictation(text: string): string {
  return text.replace(PUNCT_AND_SPACE_RE, '').trim();
}

/**
 * Detect whether the user input is predominantly Chinese characters or Latin/Pinyin.
 */
export function isChineseInput(text: string): boolean {
  return CJK_CHAR_RE.test(text);
}

export interface DiffToken {
  text: string;
  status: 'correct' | 'wrong' | 'missing';
}

export interface DictationCheckResult {
  isCorrect: boolean;
  inputKind: 'hanzi' | 'pinyin';
  strictToneMatched?: boolean;
  accuracy: number;
  diffTokens: DiffToken[];
}

/**
 * Evaluate a user's typed dictation answer against the reference sentence.
 * Supports both Chinese characters (ignoring punctuation/whitespace) and Pinyin
 * (with tone marks, tone digits, or toneless via matchPinyin).
 */
export function checkTypedDictation(
  userInput: string,
  targetZh: string,
  targetPinyin: string,
): DictationCheckResult {
  const trimmed = userInput.trim();
  if (!trimmed) {
    return {
      isCorrect: false,
      inputKind: 'hanzi',
      accuracy: 0,
      diffTokens: [],
    };
  }

  if (isChineseInput(trimmed)) {
    const expected = Array.from(normalizeHanziForDictation(targetZh));
    const actual = Array.from(normalizeHanziForDictation(trimmed));
    const isCorrect =
      expected.length > 0 && expected.join('') === actual.join('');

    // Build character-by-character comparison using LCS for clean visual diff
    const n = expected.length;
    const m = actual.length;
    const dp: number[][] = Array.from({ length: n + 1 }, () =>
      Array<number>(m + 1).fill(0),
    );
    for (let i = n - 1; i >= 0; i--) {
      for (let j = m - 1; j >= 0; j--) {
        if (expected[i] === actual[j]) {
          dp[i][j] = 1 + dp[i + 1][j + 1];
        } else {
          dp[i][j] = Math.max(dp[i + 1][j], dp[i][j + 1]);
        }
      }
    }

    const diffTokens: DiffToken[] = [];
    let matchedCount = 0;
    let i = 0;
    let j = 0;
    while (i < n && j < m) {
      if (expected[i] === actual[j]) {
        diffTokens.push({ text: expected[i], status: 'correct' });
        matchedCount += 1;
        i += 1;
        j += 1;
      } else if (dp[i + 1][j] >= dp[i][j + 1]) {
        diffTokens.push({ text: expected[i], status: 'missing' });
        i += 1;
      } else {
        diffTokens.push({ text: actual[j], status: 'wrong' });
        j += 1;
      }
    }
    while (i < n) {
      diffTokens.push({ text: expected[i], status: 'missing' });
      i += 1;
    }
    while (j < m) {
      diffTokens.push({ text: actual[j], status: 'wrong' });
      j += 1;
    }

    const denom = Math.max(expected.length, actual.length, 1);
    const accuracy = Math.round((matchedCount / denom) * 100);

    return {
      isCorrect,
      inputKind: 'hanzi',
      accuracy,
      diffTokens,
    };
  }

  // Pinyin input mode
  const looseMatched = matchPinyin(trimmed, targetPinyin, false);
  const strictMatched = matchPinyin(trimmed, targetPinyin, true);

  const expectedSyllables = targetPinyin
    .replace(/[.,!?;:()（）《》“”‘’'"—…·、，。！？；：]/g, ' ')
    .split(/\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const actualSyllables = trimmed
    .replace(/[.,!?;:()（）《》“”‘’'"—…·、，。！？；：]/g, ' ')
    .split(/\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const normalizeSyllable = (s: string) =>
    stripPinyinTones(s)
      .toLowerCase()
      .replace(/v/g, 'u')
      .replace(/[^a-z]/g, '');

  const diffTokens: DiffToken[] = [];
  let matchedCount = 0;

  if (looseMatched) {
    for (const syl of expectedSyllables) {
      diffTokens.push({ text: syl, status: 'correct' });
    }
    matchedCount = expectedSyllables.length;
  } else {
    const maxLen = Math.max(expectedSyllables.length, actualSyllables.length);
    for (let idx = 0; idx < maxLen; idx++) {
      const exp = expectedSyllables[idx];
      const act = actualSyllables[idx];
      if (exp && act && normalizeSyllable(exp) === normalizeSyllable(act)) {
        diffTokens.push({ text: exp, status: 'correct' });
        matchedCount += 1;
      } else if (exp && act) {
        diffTokens.push({ text: act, status: 'wrong' });
      } else if (exp) {
        diffTokens.push({ text: exp, status: 'missing' });
      } else if (act) {
        diffTokens.push({ text: act, status: 'wrong' });
      }
    }
  }

  const accuracy = looseMatched
    ? 100
    : Math.round(
        (matchedCount / Math.max(expectedSyllables.length, actualSyllables.length, 1)) *
          100,
      );

  return {
    isCorrect: looseMatched,
    inputKind: 'pinyin',
    strictToneMatched: strictMatched,
    accuracy,
    diffTokens,
  };
}

/**
 * Segment a Chinese sentence into clean word chunks for the Dictation Word Bank.
 * Uses lookupWordByHanzi longest-match so authentic vocabulary terms stay intact,
 * stripping punctuation cleanly.
 */
export function segmentForWordBank(sentenceZh: string): string[] {
  const cleaned = normalizeHanziForDictation(sentenceZh);
  if (!cleaned) return [];

  const chunks: string[] = [];
  let i = 0;
  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (CJK_CHAR_RE.test(ch)) {
      let matched = '';
      const maxLen = Math.min(4, cleaned.length - i);
      for (let len = maxLen; len >= 2; len--) {
        const slice = cleaned.slice(i, i + len);
        if (lookupWordByHanzi(slice)) {
          matched = slice;
          break;
        }
      }
      if (matched) {
        chunks.push(matched);
        i += matched.length;
      } else {
        chunks.push(ch);
        i += 1;
      }
    } else {
      // Group contiguous non-CJK alphanumeric runs (e.g., "8", "10", "HSK")
      let end = i + 1;
      while (end < cleaned.length && !CJK_CHAR_RE.test(cleaned[end])) {
        end += 1;
      }
      chunks.push(cleaned.slice(i, end));
      i = end;
    }
  }

  // If sentence is very long (> 12 chunks), merge adjacent 1-char chunks into pairs so Word Bank stays tidy
  if (chunks.length > 12) {
    const merged: string[] = [];
    let idx = 0;
    while (idx < chunks.length) {
      if (
        idx + 1 < chunks.length &&
        chunks[idx].length === 1 &&
        chunks[idx + 1].length === 1
      ) {
        merged.push(chunks[idx] + chunks[idx + 1]);
        idx += 2;
      } else {
        merged.push(chunks[idx]);
        idx += 1;
      }
    }
    return merged;
  }

  return chunks;
}

/**
 * Fisher-Yates shuffle that guarantees the shuffled array differs from the original
 * whenever length > 1 and there are at least 2 distinct items.
 */
export function shuffleChunks(items: readonly string[]): string[] {
  const arr = [...items];
  if (arr.length <= 1) return arr;
  const allSame = arr.every((x) => x === arr[0]);
  if (allSame) return arr;

  for (let attempt = 0; attempt < 6; attempt++) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.some((val, idx) => val !== items[idx])) {
      break;
    }
  }
  return arr;
}

/**
 * Style metadata for dialogue speaker badges (A / B / Narrator).
 */
export function getSpeakerStyle(speaker: ListeningDialogueLine['speaker']): {
  badgeClass: string;
  avatarClass: string;
  shortTag: string;
} {
  if (speaker === 'A') {
    return {
      badgeClass:
        'bg-[#C83E37]/10 text-[#C83E37] border border-[#C83E37]/25',
      avatarClass: 'bg-[#C83E37] text-white',
      shortTag: 'A',
    };
  }
  if (speaker === 'B') {
    return {
      badgeClass:
        'bg-[#15803D]/10 text-[#15803D] border border-[#15803D]/25',
      avatarClass: 'bg-[#15803D] text-white',
      shortTag: 'B',
    };
  }
  return {
    badgeClass:
      'bg-[#D97706]/12 text-[#B45309] border border-[#D97706]/30',
    avatarClass: 'bg-[#D97706] text-white',
    shortTag: 'N',
  };
}

/**
 * Default HSK 3.0 speed recommendation by level.
 */
export function getRecommendedSpeedForLevel(level: HskLevel): number {
  if (level <= 2) return 0.8;
  if (level <= 4) return 0.9;
  if (level <= 6) return 1.0;
  return 1.05;
}

/**
 * Convert built-in ListeningTrack items into ExtendedListeningTrack.
 */
export function wrapStandardListeningTracks(
  tracks: readonly ListeningTrack[],
): ExtendedListeningTrack[] {
  return tracks.map((track) => ({
    ...track,
    sourceKind: 'hsk-listening',
    sourceBadge: 'Chuẩn HSK 3.0',
  }));
}

/**
 * Convert CourseLesson dialogues on-the-fly into ExtendedListeningTrack items
 * for Dictation & Podcast/Shadowing practice.
 */
export function convertCourseLessonToTrack(
  lesson: CourseLesson,
): ExtendedListeningTrack {
  const speakerMap = new Map<string, 'A' | 'B'>();
  const lines: ListeningDialogueLine[] = lesson.dialogue.map((d, idx) => {
    const rawSpeaker = d.speaker?.trim();
    if (!rawSpeaker) {
      return {
        speaker: idx % 2 === 0 ? 'A' : 'B',
        speakerLabel: idx % 2 === 0 ? 'Người nói A' : 'Người nói B',
        zh: d.zh,
        pinyin: d.pinyin,
        vi: d.vi,
      };
    }
    let mapped = speakerMap.get(rawSpeaker);
    if (!mapped) {
      mapped = speakerMap.size % 2 === 0 ? 'A' : 'B';
      speakerMap.set(rawSpeaker, mapped);
    }
    return {
      speaker: mapped,
      speakerLabel: rawSpeaker,
      zh: d.zh,
      pinyin: d.pinyin,
      vi: d.vi,
    };
  });

  return {
    id: `ext-course-${lesson.id}`,
    level: lesson.level,
    category: `Bài khóa ${lesson.lessonNumber}`,
    titleZh: lesson.titleZh,
    titlePinyin: lesson.titlePinyin,
    titleVi: lesson.titleVi,
    summaryVi: lesson.summaryVi,
    recommendedSpeed: getRecommendedSpeedForLevel(lesson.level),
    playLimitHint: lesson.level <= 3 ? 2 : 1,
    lines,
    questions: [],
    sourceKind: 'course-dialogue',
    sourceBadge: `Bài khóa HSK ${lesson.level}`,
  };
}

/**
 * Convert ReadingPassage items on-the-fly into ExtendedListeningTrack items.
 * Preserves comprehension questions too so learners can practice listening comprehension!
 */
export function convertReadingPassageToTrack(
  passage: ReadingPassage,
): ExtendedListeningTrack {
  const lines: ListeningDialogueLine[] = passage.sentences.map((s) => ({
    speaker: 'Narrator',
    speakerLabel: 'Người dẫn chuyện',
    zh: s.zh,
    pinyin: s.pinyin,
    vi: s.vi,
  }));

  const questions: ListeningQuestion[] = passage.questions.map((q, idx) => ({
    id: `ext-read-${passage.id}-q${idx + 1}`,
    promptZh: '',
    promptPinyin: '',
    promptVi: q.questionVi,
    options: q.options,
    correctIndex: q.correctIndex,
    explanationVi: q.explanationVi,
  }));

  return {
    id: `ext-reading-${passage.id}`,
    level: passage.level,
    category: passage.category,
    titleZh: passage.titleZh,
    titlePinyin: passage.titlePinyin,
    titleVi: passage.titleVi,
    summaryVi: passage.summaryVi,
    recommendedSpeed: getRecommendedSpeedForLevel(passage.level),
    playLimitHint: passage.level <= 3 ? 2 : 1,
    lines,
    questions,
    sourceKind: 'reading-passage',
    sourceBadge: 'Bài đọc mở rộng',
  };
}
