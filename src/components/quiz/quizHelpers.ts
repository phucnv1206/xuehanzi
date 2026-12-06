import type {
  DailyLifeWord,
  HskLevel,
  QuizMode,
  SentenceOrderItem,
  VocabWord,
  WordStatus,
} from '../../types';
import { stripPinyinTones } from '../../utils/pinyin';

export type StatusFilter = 'all' | 'unmastered' | 'learning' | 'mastered';

export type VocabSource = 'hsk30' | 'daily-life' | 'all';

export type SubQuestionMode =
  | 'hanzi-to-vi'
  | 'vi-to-hanzi'
  | 'listening'
  | 'pinyin-input'
  | 'writing-recall'
  | 'fill-blank'
  | 'speaking-read'
  | 'speaking-vi-zh';

export interface QuizConfig {
  mode: QuizMode;
  vocabSource: VocabSource;
  levels: HskLevel[];
  lesson: number | 'all';
  statusFilter: StatusFilter;
  questionCount: number;
  showPinyin: boolean;
  strictTones: boolean;
}

/** Map a DailyLifeWord into a VocabWord-compatible object (`lesson: 0`) for unified quiz engine usage. */
export function dailyLifeToVocabWord(w: DailyLifeWord): VocabWord {
  return {
    id: w.id,
    hanzi: w.hanzi,
    pinyin: w.pinyin,
    meaningVi: w.meaningVi,
    pos: w.pos,
    level: w.level,
    lesson: 0,
    example: w.example,
  };
}

/** Combine multiple vocabulary lists while deduplicating by trimmed Hanzi (preserving first occurrence). */
export function mergeUniqueByHanzi(
  ...lists: readonly (readonly VocabWord[])[]
): VocabWord[] {
  const seen = new Set<string>();
  const merged: VocabWord[] = [];
  for (const list of lists) {
    for (const word of list) {
      const key = word.hanzi.trim();
      if (!key || seen.has(key)) continue;
      seen.add(key);
      merged.push(word);
    }
  }
  return merged;
}

/** Format a clean Vietnamese badge for HSK 3.0 or Daily-Life words. */
export function formatWordBadge(word: VocabWord): string {
  if (word.id.startsWith('hsk30-')) {
    return `HSK 3.0 Cấp ${word.level} · Nhóm ${word.lesson}`;
  }
  return `HSK ${word.level} · Đời sống`;
}

export interface QuizQuestion {
  id: string;
  word: VocabWord;
  mode: SubQuestionMode;
  options?: VocabWord[];
  speakingTarget?: 'word' | 'sentence';
}

export type QuizResultItem =
  | {
      kind: 'vocab';
      word: VocabWord;
      mode: SubQuestionMode | 'matching';
      isCorrect: boolean;
      userAnswer?: string;
      mistakes?: number;
    }
  | {
      kind: 'sentence-order';
      item: SentenceOrderItem;
      mode: 'sentence-order';
      isCorrect: boolean;
      userAnswer?: string;
    };

// Kept as alias for MatchingRound compatibility
export type QuestionResult = Extract<QuizResultItem, { kind: 'vocab' }>;

export interface QuizModeMeta {
  id: QuizMode;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  minWords: number;
  isExamFormat?: boolean;
}

export const QUIZ_MODE_LIST: QuizModeMeta[] = [
  {
    id: 'hanzi-to-vi',
    title: 'Hán tự → Tiếng Việt',
    subtitle: 'Đọc hiểu mặt chữ',
    description: 'Nhìn chữ Hán và chọn đúng nghĩa tiếng Việt (tuỳ chọn Ẩn/Hiện Pinyin).',
    badge: 'Trắc nghiệm',
    minWords: 4,
  },
  {
    id: 'vi-to-hanzi',
    title: 'Tiếng Việt → Hán tự',
    subtitle: 'Nhận diện chữ Hán',
    description: 'Đọc nghĩa tiếng Việt và chọn đúng chữ Hán tương ứng từ 4 đáp án.',
    badge: 'Trắc nghiệm',
    minWords: 4,
  },
  {
    id: 'listening',
    title: 'Nghe hiểu từ vựng',
    subtitle: 'Luyện phản xạ nghe',
    description: 'Nghe phát âm tiếng Trung chuẩn (có chế độ chậm 0.7x) và chọn từ đúng.',
    badge: 'Âm thanh',
    minWords: 4,
  },
  {
    id: 'pinyin-input',
    title: 'Gõ Pinyin',
    subtitle: 'Kiểm tra phiên âm & thanh điệu',
    description: 'Nhìn chữ Hán và nghĩa để nhập Pinyin (hỗ trợ ni3 hao3, nǐ hǎo hoặc không dấu).',
    badge: 'Tự luận',
    minWords: 1,
  },
  {
    id: 'matching',
    title: 'Ghép thẻ tốc độ',
    subtitle: 'Nối cặp Hán tự ↔ Nghĩa',
    description: 'Ghép nhanh từng cặp chữ Hán với nghĩa & Pinyin theo từng vòng 6 cặp.',
    badge: 'Tốc độ',
    minWords: 4,
  },
  {
    id: 'writing-recall',
    title: 'Viết nhớ mặt chữ',
    subtitle: 'Chấm nét không nhìn mẫu',
    description: 'Chỉ hiện nghĩa tiếng Việt & âm thanh — viết lại từng chữ Hán theo đúng thứ tự nét.',
    badge: 'Viết tay',
    minWords: 1,
  },
  {
    id: 'fill-blank',
    title: 'Điền từ vào câu',
    subtitle: 'Đọc hiểu chuẩn thi HSK 2–4',
    description: 'Đọc câu tiếng Trung có chỗ trống ( ____ ) và chọn từ đúng ngữ cảnh & từ loại.',
    badge: 'Chuẩn thi HSK',
    minWords: 4,
    isExamFormat: true,
  },
  {
    id: 'sentence-order',
    title: 'Sắp xếp câu (连词成句)',
    subtitle: 'Viết chuẩn thi HSK 3–4',
    description: 'Ghép các mảnh từ bị xáo trộn thành câu tiếng Trung hoàn chỉnh đúng ngữ pháp.',
    badge: 'Chuẩn thi HSK',
    minWords: 1,
    isExamFormat: true,
  },
  {
    id: 'speaking-read',
    title: 'Đọc to từ & câu tiếng Trung',
    subtitle: 'Chấm phát âm bằng giọng nói',
    description: 'Nhìn từ vựng và câu ví dụ tiếng Trung rồi đọc to để chấm độ chính xác từng chữ Hán ngay trên máy.',
    badge: 'Luyện nói',
    minWords: 1,
  },
  {
    id: 'speaking-vi-zh',
    title: 'Nhìn tiếng Việt → Nói tiếng Trung',
    subtitle: 'Phản xạ dịch nói hai chiều',
    description: 'Đọc cụm từ hoặc câu tiếng Việt và tự nói lại bằng tiếng Trung, chấm phát âm & đối chiếu từng chữ Hán.',
    badge: 'Luyện nói',
    minWords: 1,
  },
  {
    id: 'mixed',
    title: 'Kiểm tra tổng hợp',
    subtitle: 'Đa kỹ năng toàn diện',
    description: 'Trộn ngẫu nhiên Hán → Việt, Việt → Hán, Nghe hiểu, Gõ Pinyin và Điền từ.',
    badge: 'Tổng hợp',
    minWords: 4,
  },
];

export const QUIZ_MODE_MAP: Record<QuizMode, QuizModeMeta> = QUIZ_MODE_LIST.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<QuizMode, QuizModeMeta>
);

export const SUB_MODE_LABELS: Record<SubQuestionMode | 'matching' | 'sentence-order', string> = {
  'hanzi-to-vi': 'Hán tự → Tiếng Việt',
  'vi-to-hanzi': 'Tiếng Việt → Hán tự',
  listening: 'Nghe hiểu',
  'pinyin-input': 'Gõ Pinyin',
  'writing-recall': 'Viết nhớ chữ',
  'fill-blank': 'Điền từ vào câu',
  'sentence-order': 'Sắp xếp câu',
  'speaking-read': 'Luyện nói · Đọc to',
  'speaking-vi-zh': 'Việt → Nói tiếng Trung',
  matching: 'Ghép thẻ',
};

const CJK_REGEX = /[\u4e00-\u9fff]/g;

/** Extract only CJK Unified Ideograph characters from a string (ignores punctuation/spaces). */
export function extractCjkChars(text: string): string[] {
  return text.match(CJK_REGEX) ?? [];
}

/**
 * Split an example sentence around the target word so we can render an authentic HSK cloze blank.
 * Returns null if the target word does not appear in the sentence.
 */
export function buildClozeSentence(
  exampleHanzi: string,
  targetHanzi: string
): { before: string; after: string; matched: string } | null {
  if (!exampleHanzi || !targetHanzi) return null;

  const exactIdx = exampleHanzi.indexOf(targetHanzi);
  if (exactIdx !== -1) {
    return {
      before: exampleHanzi.slice(0, exactIdx),
      after: exampleHanzi.slice(exactIdx + targetHanzi.length),
      matched: targetHanzi,
    };
  }

  // Fallback: handle words with parenthetical annotations like "一下（儿）"
  const stripped = targetHanzi.replace(/[（(][^）)]*[）)]/g, '').trim();
  if (stripped && stripped !== targetHanzi) {
    const strippedIdx = exampleHanzi.indexOf(stripped);
    if (strippedIdx !== -1) {
      return {
        before: exampleHanzi.slice(0, strippedIdx),
        after: exampleHanzi.slice(strippedIdx + stripped.length),
        matched: stripped,
      };
    }
  }

  return null;
}

/** Fisher-Yates shuffle returning a new array. */
export function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function normalizeMeaning(meaning: string): string {
  return meaning.trim().toLowerCase().replace(/\s+/g, ' ');
}

/** Filter vocabulary pool based on selected levels, lesson, status, and quiz mode requirements. */
export function filterVocabWords(
  allWords: readonly VocabWord[],
  levels: readonly HskLevel[],
  lesson: number | 'all',
  statusFilter: StatusFilter,
  getWordStatus: (id: string) => WordStatus,
  mode?: QuizMode
): VocabWord[] {
  const levelSet = new Set<HskLevel>(levels);
  return allWords.filter((word) => {
    if (!levelSet.has(word.level)) return false;
    if (levels.length === 1 && lesson !== 'all' && word.lesson !== lesson) {
      return false;
    }

    const status = getWordStatus(word.id);
    if (statusFilter === 'unmastered' && status === 'mastered') return false;
    if (statusFilter === 'learning' && status !== 'learning') return false;
    if (statusFilter === 'mastered' && status !== 'mastered') return false;

    if (
      (mode === 'writing-recall' ||
        mode === 'speaking-read' ||
        mode === 'speaking-vi-zh') &&
      extractCjkChars(word.hanzi).length === 0
    ) {
      return false;
    }

    if (mode === 'fill-blank' && !buildClozeSentence(word.example?.hanzi ?? '', word.hanzi)) {
      return false;
    }

    return true;
  });
}

/** Filter sentence-ordering exercises by selected HSK levels. */
export function filterSentenceOrderItems(
  allItems: readonly SentenceOrderItem[],
  levels: readonly HskLevel[]
): SentenceOrderItem[] {
  const levelSet = new Set<HskLevel>(levels);
  return allItems.filter((item) => levelSet.has(item.level));
}

function getWordCharLength(word: VocabWord): number {
  const stripped = word.hanzi.replace(/[（(][^）)]*[）)]/g, '').trim();
  const cjkLen = extractCjkChars(stripped).length;
  return cjkLen > 0 ? cjkLen : stripped.length;
}

function normalizePinyinExact(pinyin: string): string {
  return pinyin.trim().toLowerCase().replace(/\s+/g, '');
}

function getSoundSimilarityScore(a: VocabWord, b: VocabWord): number {
  const pa = stripPinyinTones(a.pinyin).toLowerCase().replace(/[^a-z]/g, '');
  const pb = stripPinyinTones(b.pinyin).toLowerCase().replace(/[^a-z]/g, '');
  if (!pa || !pb) return 0;
  // Same syllable(s) with different tone -> highest ear-training value
  if (pa === pb) return 3;
  // Share initial (first 1-2 chars) or ending rhyme (last 2 chars)
  const shareStart = pa[0] === pb[0];
  const shareEnd = pa.length >= 2 && pb.length >= 2 && pa.slice(-2) === pb.slice(-2);
  if (shareStart && shareEnd) return 2;
  if (shareStart || shareEnd) return 1;
  return 0;
}

/**
 * Pick plausible distractors for multiple choice:
 * - For listening / vi-to-hanzi / fill-blank: strictly prioritizes SAME character/syllable count
 *   so learners cannot guess answers merely by counting syllables or characters.
 * - For listening: excludes exact homophones (identical tone-marked pinyin) to prevent
 *   unfair ambiguity, while favoring phonetically similar distractors (different tone / similar rhyme).
 * - Never duplicates id, hanzi, or normalized Vietnamese meaning.
 */
export function pickDistractors(
  target: VocabWord,
  allWords: readonly VocabWord[],
  count = 3,
  mode?: SubQuestionMode
): VocabWord[] {
  const usedIds = new Set<string>([target.id]);
  const usedHanzi = new Set<string>([target.hanzi.trim()]);
  const usedMeanings = new Set<string>([normalizeMeaning(target.meaningVi)]);
  const usedExactPinyin = new Set<string>([normalizePinyinExact(target.pinyin)]);

  const isListening = mode === 'listening';
  const matchLength =
    isListening || mode === 'vi-to-hanzi' || mode === 'fill-blank';
  const targetLen = getWordCharLength(target);
  const targetPos = target.pos.trim().toLowerCase();

  const result: VocabWord[] = [];

  const isEligible = (candidate: VocabWord) => {
    if (usedIds.has(candidate.id)) return false;
    if (usedHanzi.has(candidate.hanzi.trim())) return false;
    if (usedMeanings.has(normalizeMeaning(candidate.meaningVi))) return false;
    // Prevent identical-sounding homophones in listening mode
    if (isListening && usedExactPinyin.has(normalizePinyinExact(candidate.pinyin))) {
      return false;
    }
    return true;
  };

  const addFromBucket = (bucket: VocabWord[]) => {
    if (result.length >= count) return;
    const shuffled = shuffleArray(bucket);
    for (const candidate of shuffled) {
      if (result.length >= count) break;
      if (!isEligible(candidate)) continue;
      usedIds.add(candidate.id);
      usedHanzi.add(candidate.hanzi.trim());
      usedMeanings.add(normalizeMeaning(candidate.meaningVi));
      usedExactPinyin.add(normalizePinyinExact(candidate.pinyin));
      result.push(candidate);
    }
  };

  if (matchLength) {
    const sameLenPhoneticHigh: VocabWord[] = [];
    const sameLenPhoneticMid: VocabWord[] = [];
    const sameLenSameLevelSamePos: VocabWord[] = [];
    const sameLenSameLevel: VocabWord[] = [];
    const sameLenAnyLevelSamePos: VocabWord[] = [];
    const sameLenAnyLevel: VocabWord[] = [];
    const nearLenSameLevel: VocabWord[] = [];
    const nearLenAnyLevel: VocabWord[] = [];
    const rest: VocabWord[] = [];

    for (const w of allWords) {
      if (w.id === target.id) continue;
      const lenDiff = Math.abs(getWordCharLength(w) - targetLen);
      const sameLevel = w.level === target.level;
      const samePos = w.pos.trim().toLowerCase() === targetPos;

      if (lenDiff === 0) {
        if (isListening) {
          const sim = getSoundSimilarityScore(target, w);
          if (sim >= 2 && sameLevel) {
            sameLenPhoneticHigh.push(w);
            continue;
          }
          if (sim >= 1 && sameLevel) {
            sameLenPhoneticMid.push(w);
            continue;
          }
        }
        if (sameLevel && samePos) sameLenSameLevelSamePos.push(w);
        else if (sameLevel) sameLenSameLevel.push(w);
        else if (samePos) sameLenAnyLevelSamePos.push(w);
        else sameLenAnyLevel.push(w);
      } else if (lenDiff === 1) {
        if (sameLevel) nearLenSameLevel.push(w);
        else nearLenAnyLevel.push(w);
      } else {
        rest.push(w);
      }
    }

    if (isListening) {
      addFromBucket(sameLenPhoneticHigh);
      addFromBucket(sameLenPhoneticMid);
    }
    addFromBucket(sameLenSameLevelSamePos);
    addFromBucket(sameLenSameLevel);
    addFromBucket(sameLenAnyLevelSamePos);
    addFromBucket(sameLenAnyLevel);
    addFromBucket(nearLenSameLevel);
    addFromBucket(nearLenAnyLevel);
    addFromBucket(rest);

    return result;
  }

  const sameLevelSamePos: VocabWord[] = [];
  const sameLevelDiffPos: VocabWord[] = [];
  const diffLevelSamePos: VocabWord[] = [];
  const rest: VocabWord[] = [];

  for (const w of allWords) {
    if (w.id === target.id) continue;
    const sameLevel = w.level === target.level;
    const samePos = w.pos.trim().toLowerCase() === targetPos;
    if (sameLevel && samePos) sameLevelSamePos.push(w);
    else if (sameLevel) sameLevelDiffPos.push(w);
    else if (samePos) diffLevelSamePos.push(w);
    else rest.push(w);
  }

  addFromBucket(sameLevelSamePos);
  addFromBucket(sameLevelDiffPos);
  addFromBucket(diffLevelSamePos);
  addFromBucket(rest);

  return result;
}

const MIXED_SUB_MODES: SubQuestionMode[] = [
  'hanzi-to-vi',
  'vi-to-hanzi',
  'listening',
  'pinyin-input',
  'fill-blank',
];

/** Build ordered list of vocab-based questions for a quiz session. */
export function buildQuestions(
  pool: readonly VocabWord[],
  allWords: readonly VocabWord[],
  config: QuizConfig
): QuizQuestion[] {
  const selectedWords = shuffleArray(pool).slice(0, Math.min(config.questionCount, pool.length));

  // For mixed mode, distribute sub-modes evenly then shuffle the mode sequence
  const mixedModeSequence: SubQuestionMode[] = [];
  if (config.mode === 'mixed') {
    for (let i = 0; i < selectedWords.length; i++) {
      mixedModeSequence.push(MIXED_SUB_MODES[i % MIXED_SUB_MODES.length]);
    }
  }
  const shuffledModes = config.mode === 'mixed' ? shuffleArray(mixedModeSequence) : [];

  // For speaking modes, mix vocabulary words and example sentences evenly
  const isSpeakingMode =
    config.mode === 'speaking-read' || config.mode === 'speaking-vi-zh';
  const speakingTargetSequence: ('word' | 'sentence')[] = [];
  if (isSpeakingMode) {
    for (let i = 0; i < selectedWords.length; i++) {
      speakingTargetSequence.push(i % 2 === 0 ? 'word' : 'sentence');
    }
  }
  const shuffledSpeakingTargets = isSpeakingMode
    ? shuffleArray(speakingTargetSequence)
    : [];

  return selectedWords.map((word, index) => {
    let subMode: SubQuestionMode;
    if (config.mode === 'mixed') {
      subMode = shuffledModes[index];
      // Gracefully fall back if a word somehow cannot form a cloze sentence
      if (subMode === 'fill-blank' && !buildClozeSentence(word.example?.hanzi ?? '', word.hanzi)) {
        subMode = 'hanzi-to-vi';
      }
    } else if (config.mode === 'matching' || config.mode === 'sentence-order') {
      subMode = 'hanzi-to-vi';
    } else {
      subMode = config.mode;
    }

    const needsOptions =
      subMode === 'hanzi-to-vi' ||
      subMode === 'vi-to-hanzi' ||
      subMode === 'listening' ||
      subMode === 'fill-blank';

    const options = needsOptions
      ? shuffleArray([word, ...pickDistractors(word, allWords, 3, subMode)])
      : undefined;

    let speakingTarget: 'word' | 'sentence' | undefined;
    if (subMode === 'speaking-read' || subMode === 'speaking-vi-zh') {
      const desired = shuffledSpeakingTargets[index] ?? 'word';
      const hasValidSentence =
        Boolean(word.example?.hanzi) &&
        Boolean(word.example?.meaningVi?.trim()) &&
        extractCjkChars(word.example.hanzi).length >= 2;
      speakingTarget = desired === 'sentence' && hasValidSentence ? 'sentence' : 'word';
    }

    return {
      id: `${word.id}-${index}`,
      word,
      mode: subMode,
      options,
      speakingTarget,
    };
  });
}

/** Format seconds into MM:SS. */
export function formatTimer(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/** Format seconds into Vietnamese readable text, e.g., "1 phút 24 giây" or "42 giây". */
export function formatDurationVi(totalSec: number): string {
  const safe = Math.max(1, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs} giây`;
  if (secs === 0) return `${mins} phút`;
  return `${mins} phút ${secs} giây`;
}
