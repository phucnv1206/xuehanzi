import {
  CHAR_INFO_MAP,
  GRAMMAR_POINTS,
  HSK30_ALL_WORDS,
  LISTENING_TRACKS,
  SENTENCE_ORDER_ITEMS,
  getGrammarByLevel,
  getHsk30WordsByLevel,
  getListeningTracksByLevel,
  getReadingByLevel,
  getSentenceOrdersByLevel,
} from '../../data';
import { getCourseLessonsByLevel } from '../../data/courseLessons';
import type {
  CourseGrammarQuestion,
  GrammarPoint,
  HskExamSkillBreakdown,
  HskLevel,
  ListeningDialogueLine,
  ListeningTrack,
  ReadingPassage,
  SentenceOrderItem,
  VocabWord,
} from '../../types';

// ---------------------------------------------------------------------------
// Shared HSK 1..9 Level Metadata
// ---------------------------------------------------------------------------

export type HskBandId = 'beginner' | 'intermediate' | 'advanced';

export interface HskLevelMeta {
  level: HskLevel;
  band: HskBandId;
  bandLabelVi: string;
  titleVi: string;
  descriptionVi: string;
  wordCount: number;
}

const LEVEL_COPY: Record<
  HskLevel,
  { band: HskBandId; bandLabelVi: string; titleVi: string; descriptionVi: string }
> = {
  1: {
    band: 'beginner',
    bandLabelVi: 'Sơ cấp',
    titleVi: 'Nhập môn',
    descriptionVi: 'Chào hỏi, số đếm, gia đình & câu giao tiếp cơ bản nhất.',
  },
  2: {
    band: 'beginner',
    bandLabelVi: 'Sơ cấp',
    titleVi: 'Cơ bản',
    descriptionVi: 'Mua sắm, ăn uống, đi lại & mô tả sinh hoạt hằng ngày.',
  },
  3: {
    band: 'beginner',
    bandLabelVi: 'Sơ cấp',
    titleVi: 'Sơ trung cấp',
    descriptionVi: 'Hội thoại mạch lạc về học tập, du lịch & cuộc sống.',
  },
  4: {
    band: 'intermediate',
    bandLabelVi: 'Trung cấp',
    titleVi: 'Trung cấp I',
    descriptionVi: 'Thảo luận đa chủ đề, diễn đạt quan điểm & công việc.',
  },
  5: {
    band: 'intermediate',
    bandLabelVi: 'Trung cấp',
    titleVi: 'Trung cấp II',
    descriptionVi: 'Đọc báo, xem tin tức, thuyết trình & văn viết chuẩn mực.',
  },
  6: {
    band: 'intermediate',
    bandLabelVi: 'Trung cấp',
    titleVi: 'Trung cao cấp',
    descriptionVi: 'Hiểu sâu văn hóa, xã hội & diễn đạt tự nhiên, tinh tế.',
  },
  7: {
    band: 'advanced',
    bandLabelVi: 'Cao cấp',
    titleVi: 'Cao cấp I',
    descriptionVi: 'Chuyên đề học thuật, kinh tế, công nghệ & tranh luận.',
  },
  8: {
    band: 'advanced',
    bandLabelVi: 'Cao cấp',
    titleVi: 'Cao cấp II',
    descriptionVi: 'Đọc tài liệu chuyên ngành, sắc thái tu từ & thành ngữ.',
  },
  9: {
    band: 'advanced',
    bandLabelVi: 'Cao cấp',
    titleVi: 'Tinh thông',
    descriptionVi: 'Trình độ đỉnh cao HSK 3.0 — nghiên cứu & sử dụng như bản ngữ.',
  },
};

export const ALL_HSK_LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function getHskLevelMetaList(): HskLevelMeta[] {
  return ALL_HSK_LEVELS.map((level) => ({
    level,
    ...LEVEL_COPY[level],
    wordCount: getHsk30WordsByLevel(level).length,
  }));
}

// ---------------------------------------------------------------------------
// Internal Randomization & Option Helpers
// ---------------------------------------------------------------------------

function shuffleArray<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function sampleItems<T>(items: readonly T[], count: number): T[] {
  if (count <= 0 || items.length === 0) return [];
  return shuffleArray(items).slice(0, Math.min(count, items.length));
}

function pickDistinctStrings(
  pool: readonly string[],
  exclude: Set<string>,
  count: number,
): string[] {
  const result: string[] = [];
  const shuffled = shuffleArray(pool);
  for (const item of shuffled) {
    const clean = item.trim();
    if (!clean || exclude.has(clean)) continue;
    exclude.add(clean);
    result.push(clean);
    if (result.length >= count) break;
  }
  return result;
}

function buildFourOptionChoices(
  correctValue: string,
  distractors: readonly string[],
): { options: string[]; correctIndex: number } {
  const cleanCorrect = correctValue.trim();
  const uniqueDistractors: string[] = [];
  const seen = new Set<string>([cleanCorrect]);
  for (const d of distractors) {
    const clean = d.trim();
    if (!clean || seen.has(clean)) continue;
    seen.add(clean);
    uniqueDistractors.push(clean);
    if (uniqueDistractors.length >= 3) break;
  }

  const combined = shuffleArray([cleanCorrect, ...uniqueDistractors]);
  return {
    options: combined,
    correctIndex: combined.indexOf(cleanCorrect),
  };
}

function getAllWordsForLevels(levels: readonly HskLevel[]): VocabWord[] {
  const out: VocabWord[] = [];
  for (const lvl of levels) {
    out.push(...getHsk30WordsByLevel(lvl));
  }
  return out;
}

const SINGLE_CJK_RE = /^[\u4e00-\u9fff]$/;

function extractCjkChars(text: string): string[] {
  const out: string[] = [];
  for (const ch of text) {
    if (SINGLE_CJK_RE.test(ch)) {
      out.push(ch);
    }
  }
  return out;
}

function buildWordListeningFallback(
  id: string,
  level: HskLevel,
  pool: readonly VocabWord[],
  usedWordIds: Set<string>,
): {
  word: VocabWord;
  options: string[];
  correctIndex: number;
  explanationVi: string;
} {
  const candidates = pool.filter((w) => !usedWordIds.has(w.id));
  const target = sampleItems(candidates.length > 0 ? candidates : pool, 1)[0] ?? HSK30_ALL_WORDS[0];
  usedWordIds.add(target.id);

  const exclude = new Set<string>([target.meaningVi.trim()]);
  let distractors = pickDistinctStrings(
    pool.map((w) => w.meaningVi),
    exclude,
    3,
  );
  if (distractors.length < 3) {
    distractors = [
      ...distractors,
      ...pickDistinctStrings(
        HSK30_ALL_WORDS.map((w) => w.meaningVi),
        exclude,
        3 - distractors.length,
      ),
    ];
  }

  const { options, correctIndex } = buildFourOptionChoices(target.meaningVi, distractors);
  return {
    word: target,
    options,
    correctIndex,
    explanationVi: `Từ vừa nghe là「${target.hanzi}」(${target.pinyin}) — nghĩa là "${target.meaningVi}". (ID: ${id}, HSK ${level})`,
  };
}

function buildSentenceOrderDistractors(chunks: readonly string[]): string[] {
  const correctSentence = chunks.join('');
  const distractors: string[] = [];
  const seen = new Set<string>([correctSentence]);

  // Try natural chunk permutations first
  for (let attempt = 0; attempt < 30 && distractors.length < 3; attempt++) {
    const candidate = shuffleArray(chunks).join('');
    if (!seen.has(candidate)) {
      seen.add(candidate);
      distractors.push(candidate);
    }
  }

  // Deterministic swaps fallback if chunks are short
  if (distractors.length < 3 && chunks.length >= 2) {
    for (let i = 0; i < chunks.length - 1 && distractors.length < 3; i++) {
      const swapped = [...chunks];
      [swapped[i], swapped[i + 1]] = [swapped[i + 1], swapped[i]];
      const s = swapped.join('');
      if (!seen.has(s)) {
        seen.add(s);
        distractors.push(s);
      }
    }
  }

  return distractors;
}

function buildGrammarPatternMcq(
  target: GrammarPoint,
  distractorPool: readonly GrammarPoint[],
): {
  promptVi: string;
  hintVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
} | null {
  const targetExample = target.examples[0];
  if (!targetExample) return null;

  const exclude = new Set<string>([targetExample.hanzi.trim()]);
  const distractorSentences = pickDistinctStrings(
    distractorPool
      .filter((g) => g.id !== target.id)
      .flatMap((g) => g.examples.map((ex) => ex.hanzi)),
    exclude,
    3,
  );

  if (distractorSentences.length < 3) {
    distractorSentences.push(
      ...pickDistinctStrings(
        GRAMMAR_POINTS.filter((g) => g.id !== target.id).flatMap((g) =>
          g.examples.map((ex) => ex.hanzi),
        ),
        exclude,
        3 - distractorSentences.length,
      ),
    );
  }

  if (distractorSentences.length < 3) return null;

  const { options, correctIndex } = buildFourOptionChoices(
    targetExample.hanzi,
    distractorSentences,
  );

  return {
    promptVi: `Chọn câu tiếng Trung diễn đạt đúng nghĩa sau theo cấu trúc「${target.pattern}」: "${targetExample.meaningVi}"`,
    hintVi: target.title,
    options,
    correctIndex,
    explanationVi: `${target.title}: ${target.explanationVi} Ví dụ chuẩn: ${targetExample.hanzi} (${targetExample.pinyin}).`,
  };
}

// ---------------------------------------------------------------------------
// Speaking Prompt Extraction Helpers (Words, Sentences & Multi-Sentence Passages)
// ---------------------------------------------------------------------------

export type SpeakingPromptKind = 'word' | 'sentence' | 'passage';

interface SpeakingPromptMaterial {
  zh: string;
  pinyin: string;
  vi: string;
  level: HskLevel;
  passageTitleVi?: string;
}

function buildPassageExcerpt(
  passage: ReadingPassage,
  targetMinChars = 28,
  targetMaxChars = 86,
): SpeakingPromptMaterial | null {
  const validSentences = passage.sentences.filter(
    (s) => extractCjkChars(s.zh).length >= 4,
  );
  if (validSentences.length < 2) return null;

  const picked = [validSentences[0], validSentences[1]];
  let charCount =
    extractCjkChars(picked[0].zh).length + extractCjkChars(picked[1].zh).length;

  if (validSentences.length >= 3 && charCount < targetMinChars) {
    const nextLen = extractCjkChars(validSentences[2].zh).length;
    if (charCount + nextLen <= targetMaxChars) {
      picked.push(validSentences[2]);
      charCount += nextLen;
    }
  }

  return {
    zh: picked.map((s) => s.zh.trim()).join('\n'),
    pinyin: picked.map((s) => s.pinyin.trim()).join('\n'),
    vi: picked.map((s) => s.vi.trim()).join('\n'),
    level: passage.level,
    passageTitleVi: passage.titleVi,
  };
}

function pickSpeakingWord(
  words: readonly VocabWord[],
  usedWordIds: Set<string>,
): SpeakingPromptMaterial {
  const preferred = words.filter(
    (w) =>
      !usedWordIds.has(w.id) &&
      extractCjkChars(w.hanzi).length >= 2 &&
      extractCjkChars(w.hanzi).length <= 4,
  );
  const pool =
    preferred.length > 0
      ? preferred
      : words.filter((w) => extractCjkChars(w.hanzi).length >= 1);
  const chosen = sampleItems(pool.length > 0 ? pool : HSK30_ALL_WORDS, 1)[0] ?? HSK30_ALL_WORDS[0];
  usedWordIds.add(chosen.id);
  return {
    zh: chosen.hanzi.trim(),
    pinyin: chosen.pinyin.trim(),
    vi: chosen.meaningVi.trim(),
    level: chosen.level,
  };
}

function pickSpeakingSentence(
  levels: readonly HskLevel[],
  words: readonly VocabWord[],
  usedWordIds: Set<string>,
  minChars: number,
  maxChars: number,
): SpeakingPromptMaterial {
  // Prefer natural reading sentences first when available at target length
  const readingSentences: SpeakingPromptMaterial[] = [];
  for (const lvl of levels) {
    for (const passage of getReadingByLevel(lvl)) {
      for (const s of passage.sentences) {
        const cjkLen = extractCjkChars(s.zh).length;
        if (cjkLen >= minChars && cjkLen <= maxChars) {
          readingSentences.push({
            zh: s.zh.trim(),
            pinyin: s.pinyin.trim(),
            vi: s.vi.trim(),
            level: passage.level,
          });
        }
      }
    }
  }

  // Also collect clean word example sentences
  const exampleSentences: SpeakingPromptMaterial[] = words
    .filter((w) => {
      if (!w.example?.hanzi || usedWordIds.has(w.id)) return false;
      const cjkLen = extractCjkChars(w.example.hanzi).length;
      return cjkLen >= minChars && cjkLen <= maxChars;
    })
    .map((w) => ({
      zh: w.example.hanzi.trim(),
      pinyin: w.example.pinyin.trim(),
      vi: w.example.meaningVi.trim(),
      level: w.level,
    }));

  const combined =
    levels[0] <= 2
      ? [...exampleSentences, ...readingSentences]
      : [...readingSentences, ...exampleSentences];

  const chosen = sampleItems(combined, 1)[0];
  if (chosen) return chosen;

  // Fallback to any word with an example sentence
  const fallbackWord =
    sampleItems(
      words.filter((w) => Boolean(w.example?.hanzi)),
      1,
    )[0] ?? HSK30_ALL_WORDS[0];
  return {
    zh: fallbackWord.example.hanzi.trim(),
    pinyin: fallbackWord.example.pinyin.trim(),
    vi: fallbackWord.example.meaningVi.trim(),
    level: fallbackWord.level,
  };
}

function pickSpeakingPassage(
  levels: readonly HskLevel[],
  words: readonly VocabWord[],
): SpeakingPromptMaterial {
  const passages = shuffleArray(levels.flatMap((lvl) => getReadingByLevel(lvl)));
  for (const passage of passages) {
    const excerpt = buildPassageExcerpt(passage);
    if (excerpt) return excerpt;
  }

  // Safety fallback: combine 2 distinct example sentences
  const withExamples = sampleItems(
    words.filter((w) => Boolean(w.example?.hanzi)),
    2,
  );
  if (withExamples.length >= 2) {
    return {
      zh: withExamples.map((w) => w.example.hanzi.trim()).join('\n'),
      pinyin: withExamples.map((w) => w.example.pinyin.trim()).join('\n'),
      vi: withExamples.map((w) => w.example.meaningVi.trim()).join('\n'),
      level: withExamples[0].level,
    };
  }
  const single = withExamples[0] ?? HSK30_ALL_WORDS[0];
  return {
    zh: single.example.hanzi.trim(),
    pinyin: single.example.pinyin.trim(),
    vi: single.example.meaningVi.trim(),
    level: single.level,
  };
}

// ---------------------------------------------------------------------------
// 1. QUICK PLACEMENT TEST (12 Core + 4 Speaking Questions across 4 HSK Tiers)
// ---------------------------------------------------------------------------

export type PlacementTierId = 'hsk-1-2' | 'hsk-3-4' | 'hsk-5-6' | 'hsk-7-9';
export type PlacementSkill = 'listening' | 'vocab' | 'grammar' | 'speaking';

export interface PlacementQuestion {
  id: string;
  tier: PlacementTierId;
  tierLabel: string;
  level: HskLevel;
  skill: PlacementSkill;
  promptVi: string;
  contextZh?: string;
  contextPinyin?: string;
  audioText?: string;
  audioLines?: ListeningDialogueLine[];
  audioSpeed?: number;
  options: string[];
  optionsAreChinese?: boolean;
  correctIndex: number;
  explanationVi: string;
  speakingType?: SpeakingPromptKind;
  speakingZh?: string;
  speakingPinyin?: string;
  speakingVi?: string;
  speakingPassageTitleVi?: string;
  speakingPassThresholdPct?: number;
}

export interface PlacementAnswerRecord {
  questionId: string;
  tier: PlacementTierId;
  skill: PlacementSkill;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  skipped?: boolean;
  speakingAccuracy?: number;
}

export interface PlacementTierResult {
  tier: PlacementTierId;
  label: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface PlacementSkillResult {
  skill: PlacementSkill;
  labelVi: string;
  correct: number;
  total: number;
  skipped: number;
  accuracy: number | null;
  avgSpeakingAccuracy?: number | null;
}

export interface PlacementEvaluation {
  recommendedLevel: HskLevel;
  totalCorrect: number;
  totalQuestions: number;
  accuracy: number;
  tierBreakdown: PlacementTierResult[];
  skillBreakdown: PlacementSkillResult[];
  skippedSpeakingCount: number;
  summaryVi: string;
}

interface PlacementTierSpec {
  tier: PlacementTierId;
  label: string;
  levels: HskLevel[];
  defaultSpeed: number;
}

const PLACEMENT_TIERS: PlacementTierSpec[] = [
  { tier: 'hsk-1-2', label: 'HSK 1–2', levels: [1, 2], defaultSpeed: 0.8 },
  { tier: 'hsk-3-4', label: 'HSK 3–4', levels: [3, 4], defaultSpeed: 0.88 },
  { tier: 'hsk-5-6', label: 'HSK 5–6', levels: [5, 6], defaultSpeed: 0.95 },
  { tier: 'hsk-7-9', label: 'HSK 7–9', levels: [7, 8, 9], defaultSpeed: 1.0 },
];

export function buildPlacementTestQuestions(): PlacementQuestion[] {
  const questions: PlacementQuestion[] = [];
  const usedWordIds = new Set<string>();
  const usedTrackIds = new Set<string>();
  const usedGrammarQIds = new Set<string>();

  for (const spec of PLACEMENT_TIERS) {
    const tierWords = getAllWordsForLevels(spec.levels);

    // --- Q1: Listening (Prefer real dialogue track from tier, fallback to word audio) ---
    const tierTracks = spec.levels
      .flatMap((lvl) => getListeningTracksByLevel(lvl))
      .filter((t) => !usedTrackIds.has(t.id) && t.questions.length > 0 && t.lines.length > 0);

    const chosenTrack: ListeningTrack | undefined = sampleItems(tierTracks, 1)[0];
    if (chosenTrack) {
      usedTrackIds.add(chosenTrack.id);
      const q = sampleItems(
        chosenTrack.questions.filter((item) => item.options.length === 4),
        1,
      )[0];
      if (q) {
        const { options, correctIndex } = buildFourOptionChoices(
          q.options[q.correctIndex],
          q.options.filter((_, idx) => idx !== q.correctIndex),
        );
        questions.push({
          id: `place-${spec.tier}-listen`,
          tier: spec.tier,
          tierLabel: spec.label,
          level: chosenTrack.level,
          skill: 'listening',
          promptVi: q.promptVi,
          audioLines: chosenTrack.lines,
          audioSpeed: chosenTrack.recommendedSpeed || spec.defaultSpeed,
          options,
          optionsAreChinese: false,
          correctIndex,
          explanationVi: q.explanationVi,
        });
      }
    }

    if (!questions.some((q) => q.id === `place-${spec.tier}-listen`)) {
      const lvl = spec.levels[0];
      const fb = buildWordListeningFallback(
        `place-${spec.tier}-listen`,
        lvl,
        tierWords,
        usedWordIds,
      );
      questions.push({
        id: `place-${spec.tier}-listen`,
        tier: spec.tier,
        tierLabel: spec.label,
        level: fb.word.level,
        skill: 'listening',
        promptVi: 'Nghe phát âm tiếng Trung và chọn nghĩa tiếng Việt chính xác:',
        audioText: fb.word.hanzi,
        audioSpeed: spec.defaultSpeed,
        options: fb.options,
        optionsAreChinese: false,
        correctIndex: fb.correctIndex,
        explanationVi: `「${fb.word.hanzi}」(${fb.word.pinyin}) có nghĩa là "${fb.word.meaningVi}".`,
      });
    }

    // --- Q2: Vocab (Alternate hanzi->vi and vi->hanzi across tiers) ---
    const availVocab = tierWords.filter((w) => !usedWordIds.has(w.id));
    const vocabTarget =
      sampleItems(availVocab.length > 0 ? availVocab : tierWords, 1)[0] ?? HSK30_ALL_WORDS[0];
    usedWordIds.add(vocabTarget.id);

    const isViToHanzi = spec.tier === 'hsk-3-4' || spec.tier === 'hsk-7-9';
    if (isViToHanzi) {
      const exclude = new Set<string>([vocabTarget.hanzi.trim()]);
      const distractors = pickDistinctStrings(
        tierWords.map((w) => w.hanzi),
        exclude,
        3,
      );
      const { options, correctIndex } = buildFourOptionChoices(vocabTarget.hanzi, distractors);
      questions.push({
        id: `place-${spec.tier}-vocab`,
        tier: spec.tier,
        tierLabel: spec.label,
        level: vocabTarget.level,
        skill: 'vocab',
        promptVi: `Từ tiếng Trung nào mang nghĩa "${vocabTarget.meaningVi}" (${vocabTarget.pos})?`,
        options,
        optionsAreChinese: true,
        correctIndex,
        explanationVi: `「${vocabTarget.hanzi}」(${vocabTarget.pinyin}) = "${vocabTarget.meaningVi}". Ví dụ: ${vocabTarget.example.hanzi}`,
      });
    } else {
      const exclude = new Set<string>([vocabTarget.meaningVi.trim()]);
      const distractors = pickDistinctStrings(
        tierWords.map((w) => w.meaningVi),
        exclude,
        3,
      );
      const { options, correctIndex } = buildFourOptionChoices(vocabTarget.meaningVi, distractors);
      questions.push({
        id: `place-${spec.tier}-vocab`,
        tier: spec.tier,
        tierLabel: spec.label,
        level: vocabTarget.level,
        skill: 'vocab',
        promptVi: 'Chọn nghĩa tiếng Việt đúng nhất của từ vựng sau:',
        contextZh: vocabTarget.hanzi,
        options,
        optionsAreChinese: false,
        correctIndex,
        explanationVi: `「${vocabTarget.hanzi}」(${vocabTarget.pinyin}) nghĩa là "${vocabTarget.meaningVi}".`,
      });
    }

    // --- Q3: Grammar (Prefer CourseLesson grammarQuestions, fallback to grammar pattern MCQ) ---
    const courseGrammarPool: { level: HskLevel; q: CourseGrammarQuestion }[] = [];
    for (const lvl of spec.levels) {
      for (const lesson of getCourseLessonsByLevel(lvl)) {
        for (const gq of lesson.grammarQuestions) {
          if (gq.options.length === 4 && !usedGrammarQIds.has(gq.id)) {
            courseGrammarPool.push({ level: lvl, q: gq });
          }
        }
      }
    }

    const pickedCourseG = sampleItems(courseGrammarPool, 1)[0];
    if (pickedCourseG) {
      usedGrammarQIds.add(pickedCourseG.q.id);
      const gq = pickedCourseG.q;
      const { options, correctIndex } = buildFourOptionChoices(
        gq.options[gq.correctIndex],
        gq.options.filter((_, idx) => idx !== gq.correctIndex),
      );
      const optionsAreChinese = options.some((opt) => /[\u4e00-\u9fff]/.test(opt));
      questions.push({
        id: `place-${spec.tier}-grammar`,
        tier: spec.tier,
        tierLabel: spec.label,
        level: pickedCourseG.level,
        skill: 'grammar',
        promptVi: gq.promptVi,
        contextZh: gq.sentenceZh,
        options,
        optionsAreChinese,
        correctIndex,
        explanationVi: gq.explanationVi,
      });
    } else {
      const tierGrammar = spec.levels.flatMap((lvl) => getGrammarByLevel(lvl));
      const gPoint = sampleItems(tierGrammar.length > 0 ? tierGrammar : GRAMMAR_POINTS, 1)[0];
      const generated = gPoint ? buildGrammarPatternMcq(gPoint, tierGrammar) : null;
      if (generated) {
        questions.push({
          id: `place-${spec.tier}-grammar`,
          tier: spec.tier,
          tierLabel: spec.label,
          level: gPoint.level,
          skill: 'grammar',
          promptVi: generated.promptVi,
          options: generated.options,
          optionsAreChinese: true,
          correctIndex: generated.correctIndex,
          explanationVi: generated.explanationVi,
        });
      }
    }
  }

  // --- Stage 2: Calibrated Speaking Assessment (4 Questions: 1 per HSK Tier) ---
  for (const spec of PLACEMENT_TIERS) {
    const tierWords = getAllWordsForLevels(spec.levels);

    if (spec.tier === 'hsk-1-2') {
      const mat = pickSpeakingWord(tierWords, usedWordIds);
      questions.push({
        id: `place-${spec.tier}-speaking`,
        tier: spec.tier,
        tierLabel: spec.label,
        level: mat.level,
        skill: 'speaking',
        promptVi: 'Đọc to và rõ từ vựng tiếng Trung cơ bản sau:',
        options: [],
        correctIndex: 0,
        explanationVi: `「${mat.zh}」(${mat.pinyin}) — ${mat.vi}.`,
        speakingType: 'word',
        speakingZh: mat.zh,
        speakingPinyin: mat.pinyin,
        speakingVi: mat.vi,
        speakingPassThresholdPct: 70,
      });
    } else if (spec.tier === 'hsk-3-4') {
      const mat = pickSpeakingSentence(spec.levels, tierWords, usedWordIds, 7, 18);
      questions.push({
        id: `place-${spec.tier}-speaking`,
        tier: spec.tier,
        tierLabel: spec.label,
        level: mat.level,
        skill: 'speaking',
        promptVi: 'Đọc to và trôi chảy câu tiếng Trung sơ – trung cấp sau:',
        options: [],
        correctIndex: 0,
        explanationVi: `Câu chuẩn: ${mat.zh} (${mat.pinyin}).`,
        speakingType: 'sentence',
        speakingZh: mat.zh,
        speakingPinyin: mat.pinyin,
        speakingVi: mat.vi,
        speakingPassThresholdPct: 70,
      });
    } else if (spec.tier === 'hsk-5-6') {
      const mat = pickSpeakingSentence(spec.levels, tierWords, usedWordIds, 12, 28);
      questions.push({
        id: `place-${spec.tier}-speaking`,
        tier: spec.tier,
        tierLabel: spec.label,
        level: mat.level,
        skill: 'speaking',
        promptVi: 'Đọc mạch lạc, chuẩn thanh điệu câu tiếng Trung trung – cao cấp sau:',
        options: [],
        correctIndex: 0,
        explanationVi: `Câu chuẩn: ${mat.zh} (${mat.pinyin}).`,
        speakingType: 'sentence',
        speakingZh: mat.zh,
        speakingPinyin: mat.pinyin,
        speakingVi: mat.vi,
        speakingPassThresholdPct: 70,
      });
    } else {
      const mat = pickSpeakingPassage(spec.levels, tierWords);
      questions.push({
        id: `place-${spec.tier}-speaking`,
        tier: spec.tier,
        tierLabel: spec.label,
        level: mat.level,
        skill: 'speaking',
        promptVi: 'Đọc diễn cảm, ngắt nghỉ tự nhiên đoạn văn ngắn trình độ cao cấp sau:',
        options: [],
        correctIndex: 0,
        explanationVi: `Đoạn đọc chuẩn HSK ${mat.level}${mat.passageTitleVi ? ` (${mat.passageTitleVi})` : ''}.`,
        speakingType: 'passage',
        speakingZh: mat.zh,
        speakingPinyin: mat.pinyin,
        speakingVi: mat.vi,
        speakingPassageTitleVi: mat.passageTitleVi,
        speakingPassThresholdPct: 65,
      });
    }
  }

  return questions;
}

const PLACEMENT_SKILL_LABELS: Record<PlacementSkill, string> = {
  listening: 'Nghe hiểu',
  vocab: 'Từ vựng',
  grammar: 'Ngữ pháp',
  speaking: 'Kỹ năng Nói',
};

export function evaluatePlacementLevel(
  answers: readonly PlacementAnswerRecord[],
): PlacementEvaluation {
  const scoredAnswers = answers.filter((a) => !a.skipped);
  const skippedSpeakingCount = answers.filter(
    (a) => a.skill === 'speaking' && Boolean(a.skipped),
  ).length;

  const tierBreakdown: PlacementTierResult[] = PLACEMENT_TIERS.map((spec) => {
    const matching = scoredAnswers.filter((a) => a.tier === spec.tier);
    const correct = matching.filter((a) => a.isCorrect).length;
    const total = matching.length || 3;
    return {
      tier: spec.tier,
      label: spec.label,
      correct,
      total,
      accuracy: Math.round((correct / total) * 100),
    };
  });

  const skillOrder: PlacementSkill[] = ['listening', 'vocab', 'grammar', 'speaking'];
  const skillBreakdown: PlacementSkillResult[] = skillOrder.map((skill) => {
    const allForSkill = answers.filter((a) => a.skill === skill);
    const skipped = allForSkill.filter((a) => Boolean(a.skipped)).length;
    const scored = allForSkill.filter((a) => !a.skipped);
    const correct = scored.filter((a) => a.isCorrect).length;
    const total = scored.length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : null;

    if (skill === 'speaking') {
      const accValues = scored
        .map((a) => a.speakingAccuracy)
        .filter((v): v is number => typeof v === 'number');
      const avgSpeakingAccuracy =
        accValues.length > 0
          ? Math.round(accValues.reduce((sum, v) => sum + v, 0) / accValues.length)
          : null;
      return {
        skill,
        labelVi: PLACEMENT_SKILL_LABELS[skill],
        correct,
        total,
        skipped,
        accuracy,
        avgSpeakingAccuracy,
      };
    }

    return {
      skill,
      labelVi: PLACEMENT_SKILL_LABELS[skill],
      correct,
      total,
      skipped,
      accuracy,
    };
  });

  const t1Acc = tierBreakdown[0].accuracy;
  const t2Acc = tierBreakdown[1].accuracy;
  const t3Acc = tierBreakdown[2].accuracy;
  const t4Acc = tierBreakdown[3].accuracy;

  const totalCorrect = scoredAnswers.filter((a) => a.isCorrect).length;
  const totalQuestions = scoredAnswers.length || 12;
  const accuracy = Math.round((totalCorrect / totalQuestions) * 100);

  const speakingStat = skillBreakdown.find((s) => s.skill === 'speaking');
  const speakingAvg = speakingStat?.avgSpeakingAccuracy ?? null;

  let recommendedLevel: HskLevel = 1;
  let summaryVi = '';

  if (t1Acc < 60) {
    recommendedLevel = accuracy >= 42 && t2Acc >= 60 ? 2 : 1;
    summaryVi =
      recommendedLevel === 1
        ? 'Bạn nên bắt đầu từ HSK 1 để xây dựng nền tảng phát âm, từ vựng và mẫu câu giao tiếp cơ bản thật vững chắc.'
        : 'Bạn đã có nhận biết sơ khởi về tiếng Trung nhưng cần củng cố thêm nền tảng sơ cấp; HSK 2 là điểm xuất phát phù hợp.';
  } else if (t2Acc < 60) {
    recommendedLevel = t1Acc >= 90 && (t2Acc >= 25 || accuracy >= 42) ? 2 : t1Acc >= 90 ? 2 : 1;
    if (t1Acc >= 60 && accuracy >= 33) recommendedLevel = 2;
    summaryVi =
      recommendedLevel === 2
        ? 'Bạn đã nắm khá tốt kiến thức HSK 1! Bắt đầu từ HSK 2 sẽ giúp bạn mở rộng hội thoại đời sống nhanh chóng.'
        : 'Bạn đã quen với tiếng Trung nhập môn; ôn chắc HSK 1 rồi tiến lên HSK 2 sẽ giúp bạn học nhàn và hiệu quả hơn.';
  } else if (t3Acc < 60) {
    recommendedLevel = t2Acc >= 90 && (t3Acc >= 25 || accuracy >= 67) ? 4 : 3;
    summaryVi =
      recommendedLevel === 4
        ? 'Nền tảng sơ cấp của bạn rất chắc và bạn đã xử lý tốt các câu HSK 3–4! HSK 4 là lộ trình tối ưu tiếp theo.'
        : 'Bạn đã vượt qua mức cơ bản HSK 1–2 rất tự tin. HSK 3 sẽ giúp bạn giao tiếp mạch lạc và nắm ngữ pháp trung cấp sớm.';
  } else if (t4Acc < 60) {
    recommendedLevel = t3Acc >= 90 && (t4Acc >= 25 || accuracy >= 83) ? 6 : 5;
    summaryVi =
      recommendedLevel === 6
        ? 'Khả năng nghe, từ vựng và ngữ pháp trung cấp của bạn rất ấn tượng! Hãy chinh phục HSK 6 để tiệm cận bậc Cao cấp.'
        : 'Bạn đã vững nền tảng sơ – trung cấp. HSK 5 sẽ mở khóa năng lực đọc hiểu bài dài và diễn đạt tự nhiên hơn.';
  } else {
    if (t4Acc >= 90 && accuracy >= 90) {
      recommendedLevel = 9;
      summaryVi =
        'Xuất sắc! Bạn đạt độ chính xác gần như tuyệt đối ở cả 4 bậc HSK 1–9. Bạn đã sẵn sàng chinh phục đỉnh cao HSK 9 (Tinh thông).';
    } else if (accuracy >= 82) {
      recommendedLevel = 8;
      summaryVi =
        'Trình độ tiếng Trung của bạn rất cao, xử lý tự tin cả nội dung học thuật và tin tức. HSK 8 là mục tiêu lý tưởng để bứt phá.';
    } else {
      recommendedLevel = 7;
      summaryVi =
        'Bạn đã làm chủ hoàn toàn bậc Trung cấp và bắt đầu chạm ngưỡng Cao cấp HSK 3.0. Hãy bắt đầu lộ trình HSK 7 để nâng tầm học thuật!';
    }
  }

  // Factor speaking pronunciation accuracy cleanly into recommendation nuance & summary
  if (speakingAvg !== null && speakingStat && speakingStat.total > 0) {
    if (speakingAvg >= 85 && recommendedLevel < 9 && accuracy >= 75 && speakingStat.total >= 2) {
      summaryVi += ` Phát âm của bạn rất rõ ràng (độ chính xác trung bình ${speakingAvg}%).`;
    } else if (speakingAvg < 50 && recommendedLevel > 1) {
      if (recommendedLevel >= 3 && accuracy < 72) {
        recommendedLevel = (recommendedLevel - 1) as HskLevel;
      }
      summaryVi += ` Phát âm hiện đạt trung bình ${speakingAvg}% — hãy kết hợp luyện nói thường xuyên để đồng đều cả 5 kỹ năng.`;
    } else {
      summaryVi += ` Kỹ năng Nói đạt trung bình ${speakingAvg}% độ chính xác.`;
    }
  }

  return {
    recommendedLevel,
    totalCorrect,
    totalQuestions,
    accuracy,
    tierBreakdown,
    skillBreakdown,
    skippedSpeakingCount,
    summaryVi,
  };
}

// ---------------------------------------------------------------------------
// 2. FULL 5-SKILL HSK PROMOTION EXAM (18 Questions: 4x4 Core + 2 Speaking)
// ---------------------------------------------------------------------------

export type ExamSkillSection = 'listening' | 'vocab' | 'grammar' | 'writing' | 'speaking';

export interface ExamListeningQuestion {
  id: string;
  section: 'listening';
  indexInSection: number;
  kind: 'dialogue-mcq' | 'word-mcq';
  trackTitleVi?: string;
  audioLines?: ListeningDialogueLine[];
  audioText?: string;
  audioSpeed: number;
  playLimitHint: 1 | 2;
  promptZh?: string;
  promptPinyin?: string;
  promptVi: string;
  options: string[];
  optionsAreChinese: boolean;
  correctIndex: number;
  explanationVi: string;
  transcript?: ListeningDialogueLine[];
}

export interface ExamVocabQuestion {
  id: string;
  section: 'vocab';
  indexInSection: number;
  subKind: 'hanzi-to-vi' | 'vi-to-hanzi' | 'fill-blank';
  word: VocabWord;
  promptVi: string;
  displayZh?: string;
  displayPinyin?: string;
  displayVi?: string;
  options: string[];
  optionsAreChinese: boolean;
  correctIndex: number;
  explanationVi: string;
}

export interface ExamGrammarQuestion {
  id: string;
  section: 'grammar';
  indexInSection: number;
  subKind: 'course-mcq' | 'sentence-order-mcq' | 'grammar-pattern-mcq';
  promptVi: string;
  sentenceZh?: string;
  hintVi?: string;
  options: string[];
  optionsAreChinese: boolean;
  correctIndex: number;
  explanationVi: string;
}

export interface ExamStrokeWriteQuestion {
  id: string;
  section: 'writing';
  indexInSection: number;
  subKind: 'stroke-write';
  char: string;
  hanViet: string;
  radical: string;
  components: string;
  sourceWord: VocabWord;
  promptVi: string;
  maxAllowedMistakes: number;
}

export interface ExamPinyinTypingQuestion {
  id: string;
  section: 'writing';
  indexInSection: number;
  subKind: 'pinyin-typing';
  word: VocabWord;
  mode: 'hanzi-to-pinyin' | 'meaning-to-production';
  promptVi: string;
  explanationVi: string;
}

export type ExamWritingQuestion = ExamStrokeWriteQuestion | ExamPinyinTypingQuestion;

export interface ExamSpeakingQuestion {
  id: string;
  section: 'speaking';
  indexInSection: number;
  promptType: SpeakingPromptKind;
  promptVi: string;
  zh: string;
  pinyin: string;
  vi: string;
  level: HskLevel;
  passageTitleVi?: string;
  passThresholdPct: number;
}

export type PromotionExamQuestion =
  | ExamListeningQuestion
  | ExamVocabQuestion
  | ExamGrammarQuestion
  | ExamWritingQuestion
  | ExamSpeakingQuestion;

export interface PromotionExamBundle {
  level: HskLevel;
  passThresholdPct: number;
  questions: PromotionExamQuestion[];
}

export interface ExamSpeakingSkillStat {
  correct: number;
  total: number;
  skipped: number;
  planned: number;
  avgAccuracy: number | null;
}

export interface ExamFiveSkillBreakdown extends HskExamSkillBreakdown {
  speaking: ExamSpeakingSkillStat;
}

export function computeExamSkillBreakdown(
  questions: readonly PromotionExamQuestion[],
  results: Readonly<Record<string, boolean>>,
  skippedIds: Readonly<Record<string, boolean>> = {},
  speakingAccuracies: Readonly<Record<string, number>> = {},
): {
  skills: ExamFiveSkillBreakdown;
  score: number;
  total: number;
  accuracy: number;
  passed: boolean;
  skippedSpeakingCount: number;
} {
  const skills: ExamFiveSkillBreakdown = {
    listening: { correct: 0, total: 0 },
    vocab: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    writing: { correct: 0, total: 0 },
    speaking: { correct: 0, total: 0, skipped: 0, planned: 0, avgAccuracy: null },
  };

  const speakingAccSamples: number[] = [];

  for (const q of questions) {
    if (q.section === 'speaking') {
      skills.speaking.planned += 1;
      if (skippedIds[q.id]) {
        skills.speaking.skipped += 1;
        continue;
      }
      skills.speaking.total += 1;
      if (results[q.id]) {
        skills.speaking.correct += 1;
      }
      const acc = speakingAccuracies[q.id];
      if (typeof acc === 'number') {
        speakingAccSamples.push(acc);
      }
      continue;
    }

    skills[q.section].total += 1;
    if (results[q.id]) {
      skills[q.section].correct += 1;
    }
  }

  if (speakingAccSamples.length > 0) {
    skills.speaking.avgAccuracy = Math.round(
      speakingAccSamples.reduce((sum, v) => sum + v, 0) / speakingAccSamples.length,
    );
  }

  const total =
    skills.listening.total +
    skills.vocab.total +
    skills.grammar.total +
    skills.writing.total +
    skills.speaking.total;
  const score =
    skills.listening.correct +
    skills.vocab.correct +
    skills.grammar.correct +
    skills.writing.correct +
    skills.speaking.correct;
  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;

  return {
    skills,
    score,
    total,
    accuracy,
    passed: total > 0 && accuracy >= 75,
    skippedSpeakingCount: skills.speaking.skipped,
  };
}

export function buildPromotionExam(level: HskLevel): PromotionExamBundle {
  const levelWords = getHsk30WordsByLevel(level);
  const safeWords = levelWords.length >= 8 ? levelWords : HSK30_ALL_WORDS;
  const usedWordIds = new Set<string>();

  // =========================================================================
  // SECTION 1: NGHE HIỂU (4 Questions)
  // =========================================================================
  const listeningQuestions: ExamListeningQuestion[] = [];
  const levelTracks = shuffleArray(getListeningTracksByLevel(level));
  const usedTrackQuestionIds = new Set<string>();

  // Pass 1: 1 comprehension MCQ from each distinct track at this level
  for (const track of levelTracks) {
    if (listeningQuestions.length >= 4) break;
    const validQs = track.questions.filter(
      (q) => q.options.length === 4 && !usedTrackQuestionIds.has(q.id),
    );
    const chosen = sampleItems(validQs, 1)[0];
    if (!chosen) continue;

    usedTrackQuestionIds.add(chosen.id);
    const { options, correctIndex } = buildFourOptionChoices(
      chosen.options[chosen.correctIndex],
      chosen.options.filter((_, idx) => idx !== chosen.correctIndex),
    );
    listeningQuestions.push({
      id: `exam-l${level}-listen-${listeningQuestions.length + 1}`,
      section: 'listening',
      indexInSection: listeningQuestions.length,
      kind: 'dialogue-mcq',
      trackTitleVi: track.titleVi,
      audioLines: track.lines,
      audioSpeed: track.recommendedSpeed || (level <= 3 ? 0.85 : 0.95),
      playLimitHint: track.playLimitHint,
      promptZh: chosen.promptZh,
      promptPinyin: chosen.promptPinyin,
      promptVi: chosen.promptVi,
      options,
      optionsAreChinese: false,
      correctIndex,
      explanationVi: chosen.explanationVi,
      transcript: track.lines,
    });
  }

  // Pass 2: If fewer than 4, sample additional questions from same-level or adjacent tracks
  if (listeningQuestions.length < 4) {
    const extraTrackPool = [
      ...levelTracks,
      ...LISTENING_TRACKS.filter((t) => Math.abs(t.level - level) === 1),
    ];
    for (const track of extraTrackPool) {
      if (listeningQuestions.length >= 4) break;
      for (const q of shuffleArray(track.questions)) {
        if (listeningQuestions.length >= 4) break;
        if (q.options.length !== 4 || usedTrackQuestionIds.has(q.id)) continue;
        usedTrackQuestionIds.add(q.id);
        const { options, correctIndex } = buildFourOptionChoices(
          q.options[q.correctIndex],
          q.options.filter((_, idx) => idx !== q.correctIndex),
        );
        listeningQuestions.push({
          id: `exam-l${level}-listen-${listeningQuestions.length + 1}`,
          section: 'listening',
          indexInSection: listeningQuestions.length,
          kind: 'dialogue-mcq',
          trackTitleVi: track.titleVi,
          audioLines: track.lines,
          audioSpeed: track.recommendedSpeed || 0.9,
          playLimitHint: track.playLimitHint,
          promptZh: q.promptZh,
          promptPinyin: q.promptPinyin,
          promptVi: q.promptVi,
          options,
          optionsAreChinese: false,
          correctIndex,
          explanationVi: q.explanationVi,
          transcript: track.lines,
        });
      }
    }
  }

  // Pass 3: Guaranteed word-listening fallback if still < 4
  while (listeningQuestions.length < 4) {
    const idx = listeningQuestions.length;
    const fb = buildWordListeningFallback(
      `exam-l${level}-listen-${idx + 1}`,
      level,
      safeWords,
      usedWordIds,
    );
    listeningQuestions.push({
      id: `exam-l${level}-listen-${idx + 1}`,
      section: 'listening',
      indexInSection: idx,
      kind: 'word-mcq',
      audioText: fb.word.hanzi,
      audioSpeed: level <= 3 ? 0.85 : 0.95,
      playLimitHint: level <= 3 ? 2 : 1,
      promptVi: 'Nghe phát âm tiếng Trung và chọn nghĩa tiếng Việt đúng nhất:',
      options: fb.options,
      optionsAreChinese: false,
      correctIndex: fb.correctIndex,
      explanationVi: `「${fb.word.hanzi}」(${fb.word.pinyin}) nghĩa là "${fb.word.meaningVi}".`,
    });
  }

  // =========================================================================
  // SECTION 2: TỪ VỰNG (4 Questions: 2 Hanzi->Vi + 1 Fill-Blank + 1 Vi->Hanzi)
  // =========================================================================
  const vocabQuestions: ExamVocabQuestion[] = [];
  const shuffledWords = shuffleArray(safeWords);

  const pickUnusedWord = (predicate?: (w: VocabWord) => boolean): VocabWord => {
    const found = shuffledWords.find(
      (w) => !usedWordIds.has(w.id) && (!predicate || predicate(w)),
    );
    if (found) {
      usedWordIds.add(found.id);
      return found;
    }
    const anyUnused = shuffledWords.find((w) => !usedWordIds.has(w.id)) ?? safeWords[0];
    usedWordIds.add(anyUnused.id);
    return anyUnused;
  };

  // Q1 & Q2: Hanzi -> Vietnamese meaning (with example sentence context)
  for (let i = 0; i < 2; i++) {
    const target = pickUnusedWord();
    const exclude = new Set<string>([target.meaningVi.trim()]);
    let distractors = pickDistinctStrings(
      safeWords.map((w) => w.meaningVi),
      exclude,
      3,
    );
    if (distractors.length < 3) {
      distractors = [
        ...distractors,
        ...pickDistinctStrings(
          HSK30_ALL_WORDS.map((w) => w.meaningVi),
          exclude,
          3 - distractors.length,
        ),
      ];
    }
    const { options, correctIndex } = buildFourOptionChoices(target.meaningVi, distractors);
    vocabQuestions.push({
      id: `exam-l${level}-vocab-${vocabQuestions.length + 1}`,
      section: 'vocab',
      indexInSection: vocabQuestions.length,
      subKind: 'hanzi-to-vi',
      word: target,
      promptVi: 'Chọn nghĩa tiếng Việt chính xác của từ Hán tự dưới đây:',
      displayZh: target.hanzi,
      displayVi: target.example?.hanzi ? `Ngữ cảnh: ${target.example.hanzi}` : undefined,
      options,
      optionsAreChinese: false,
      correctIndex,
      explanationVi: `「${target.hanzi}」(${target.pinyin} · ${target.pos}) nghĩa là "${target.meaningVi}". Ví dụ: ${target.example.hanzi} (${target.example.meaningVi})`,
    });
  }

  // Q3: Fill-in-the-blank in real example sentence (fallback to vi-to-hanzi if unavailable)
  const fillWord = pickUnusedWord(
    (w) => Boolean(w.example?.hanzi) && w.example.hanzi.includes(w.hanzi),
  );
  const hasBlankMatch =
    Boolean(fillWord.example?.hanzi) && fillWord.example.hanzi.includes(fillWord.hanzi);
  {
    const exclude = new Set<string>([fillWord.hanzi.trim()]);
    const sameLenPool = safeWords
      .filter((w) => Math.abs(w.hanzi.length - fillWord.hanzi.length) <= 1)
      .map((w) => w.hanzi);
    let distractors = pickDistinctStrings(sameLenPool, exclude, 3);
    if (distractors.length < 3) {
      distractors = [
        ...distractors,
        ...pickDistinctStrings(
          safeWords.map((w) => w.hanzi),
          exclude,
          3 - distractors.length,
        ),
      ];
    }
    const { options, correctIndex } = buildFourOptionChoices(fillWord.hanzi, distractors);

    if (hasBlankMatch) {
      const blankedSentence = fillWord.example.hanzi.replace(fillWord.hanzi, ' ______ ');
      vocabQuestions.push({
        id: `exam-l${level}-vocab-${vocabQuestions.length + 1}`,
        section: 'vocab',
        indexInSection: vocabQuestions.length,
        subKind: 'fill-blank',
        word: fillWord,
        promptVi: 'Chọn từ thích hợp nhất điền vào chỗ trống trong câu sau:',
        displayZh: blankedSentence,
        displayVi: `Dịch nghĩa: "${fillWord.example.meaningVi}"`,
        options,
        optionsAreChinese: true,
        correctIndex,
        explanationVi: `Đáp án là「${fillWord.hanzi}」(${fillWord.pinyin} — ${fillWord.meaningVi}). Câu hoàn chỉnh: ${fillWord.example.hanzi}`,
      });
    } else {
      vocabQuestions.push({
        id: `exam-l${level}-vocab-${vocabQuestions.length + 1}`,
        section: 'vocab',
        indexInSection: vocabQuestions.length,
        subKind: 'vi-to-hanzi',
        word: fillWord,
        promptVi: `Chọn từ tiếng Trung tương ứng với nghĩa "${fillWord.meaningVi}" (${fillWord.pos}):`,
        options,
        optionsAreChinese: true,
        correctIndex,
        explanationVi: `「${fillWord.hanzi}」(${fillWord.pinyin}) nghĩa là "${fillWord.meaningVi}".`,
      });
    }
  }

  // Q4: Vietnamese meaning -> Hanzi
  {
    const target = pickUnusedWord();
    const exclude = new Set<string>([target.hanzi.trim()]);
    const sameLenPool = safeWords
      .filter((w) => Math.abs(w.hanzi.length - target.hanzi.length) <= 1)
      .map((w) => w.hanzi);
    let distractors = pickDistinctStrings(sameLenPool, exclude, 3);
    if (distractors.length < 3) {
      distractors = [
        ...distractors,
        ...pickDistinctStrings(
          safeWords.map((w) => w.hanzi),
          exclude,
          3 - distractors.length,
        ),
      ];
    }
    const { options, correctIndex } = buildFourOptionChoices(target.hanzi, distractors);
    vocabQuestions.push({
      id: `exam-l${level}-vocab-${vocabQuestions.length + 1}`,
      section: 'vocab',
      indexInSection: vocabQuestions.length,
      subKind: 'vi-to-hanzi',
      word: target,
      promptVi: `Từ tiếng Trung nào có nghĩa là "${target.meaningVi}" (${target.pos})?`,
      options,
      optionsAreChinese: true,
      correctIndex,
      explanationVi: `「${target.hanzi}」(${target.pinyin}) nghĩa là "${target.meaningVi}". Ví dụ: ${target.example.hanzi}`,
    });
  }

  // =========================================================================
  // SECTION 3: NGỮ PHÁP & CÂU (4 Questions)
  // =========================================================================
  const grammarQuestions: ExamGrammarQuestion[] = [];
  const levelLessons = shuffleArray(getCourseLessonsByLevel(level));
  const usedLessonGrammarIds = new Set<string>();

  // Take up to 3 varied CourseLesson grammar MCQs (1 per lesson first)
  const desiredCourseMcqs = getSentenceOrdersByLevel(level).length > 0 ? 3 : 4;
  for (const lesson of levelLessons) {
    if (grammarQuestions.length >= desiredCourseMcqs) break;
    const validQs = lesson.grammarQuestions.filter(
      (gq) => gq.options.length === 4 && !usedLessonGrammarIds.has(gq.id),
    );
    const chosen = sampleItems(validQs, 1)[0];
    if (!chosen) continue;

    usedLessonGrammarIds.add(chosen.id);
    const { options, correctIndex } = buildFourOptionChoices(
      chosen.options[chosen.correctIndex],
      chosen.options.filter((_, idx) => idx !== chosen.correctIndex),
    );
    grammarQuestions.push({
      id: `exam-l${level}-grammar-${grammarQuestions.length + 1}`,
      section: 'grammar',
      indexInSection: grammarQuestions.length,
      subKind: 'course-mcq',
      promptVi: chosen.promptVi,
      sentenceZh: chosen.sentenceZh,
      hintVi: `Bài ${lesson.lessonNumber}: ${lesson.titleVi}`,
      options,
      optionsAreChinese: options.some((opt) => /[\u4e00-\u9fff]/.test(opt)),
      correctIndex,
      explanationVi: chosen.explanationVi,
    });
  }

  // Add 1 Sentence-Order MCQ if available at this level
  const levelSentenceOrders: SentenceOrderItem[] = getSentenceOrdersByLevel(level);
  if (grammarQuestions.length < 4 && levelSentenceOrders.length > 0) {
    const pickedOrder = sampleItems(levelSentenceOrders, 1)[0];
    if (pickedOrder) {
      const correctSentence = pickedOrder.chunks.join('');
      const distractors = buildSentenceOrderDistractors(pickedOrder.chunks);
      if (distractors.length === 3) {
        const { options, correctIndex } = buildFourOptionChoices(correctSentence, distractors);
        grammarQuestions.push({
          id: `exam-l${level}-grammar-${grammarQuestions.length + 1}`,
          section: 'grammar',
          indexInSection: grammarQuestions.length,
          subKind: 'sentence-order-mcq',
          promptVi: `Chọn câu có trật tự từ tiếng Trung đúng nhất cho nghĩa: "${pickedOrder.meaningVi}"`,
          hintVi: pickedOrder.grammarHintVi,
          options,
          optionsAreChinese: true,
          correctIndex,
          explanationVi: `Trật tự chuẩn: ${correctSentence} (${pickedOrder.pinyin}).${pickedOrder.grammarHintVi ? ` ${pickedOrder.grammarHintVi}` : ''}`,
        });
      }
    }
  }

  // Fallback 1: Pull more CourseLesson grammar MCQs from the same level
  if (grammarQuestions.length < 4) {
    for (const lesson of levelLessons) {
      if (grammarQuestions.length >= 4) break;
      for (const chosen of shuffleArray(lesson.grammarQuestions)) {
        if (grammarQuestions.length >= 4) break;
        if (chosen.options.length !== 4 || usedLessonGrammarIds.has(chosen.id)) continue;
        usedLessonGrammarIds.add(chosen.id);
        const { options, correctIndex } = buildFourOptionChoices(
          chosen.options[chosen.correctIndex],
          chosen.options.filter((_, idx) => idx !== chosen.correctIndex),
        );
        grammarQuestions.push({
          id: `exam-l${level}-grammar-${grammarQuestions.length + 1}`,
          section: 'grammar',
          indexInSection: grammarQuestions.length,
          subKind: 'course-mcq',
          promptVi: chosen.promptVi,
          sentenceZh: chosen.sentenceZh,
          hintVi: `Bài ${lesson.lessonNumber}: ${lesson.titleVi}`,
          options,
          optionsAreChinese: options.some((opt) => /[\u4e00-\u9fff]/.test(opt)),
          correctIndex,
          explanationVi: chosen.explanationVi,
        });
      }
    }
  }

  // Fallback 2: Auto-build pattern-matching MCQs from GrammarPoint[]
  if (grammarQuestions.length < 4) {
    const grammarPool = shuffleArray([
      ...getGrammarByLevel(level),
      ...GRAMMAR_POINTS.filter((g) => Math.abs(g.level - level) <= 1),
    ]);
    for (const gp of grammarPool) {
      if (grammarQuestions.length >= 4) break;
      const generated = buildGrammarPatternMcq(gp, grammarPool);
      if (!generated) continue;
      grammarQuestions.push({
        id: `exam-l${level}-grammar-${grammarQuestions.length + 1}`,
        section: 'grammar',
        indexInSection: grammarQuestions.length,
        subKind: 'grammar-pattern-mcq',
        promptVi: generated.promptVi,
        hintVi: generated.hintVi,
        options: generated.options,
        optionsAreChinese: true,
        correctIndex: generated.correctIndex,
        explanationVi: generated.explanationVi,
      });
    }
  }

  // Fallback 3: Global SentenceOrderItem pool (safety guarantee)
  if (grammarQuestions.length < 4) {
    for (const item of shuffleArray(SENTENCE_ORDER_ITEMS)) {
      if (grammarQuestions.length >= 4) break;
      const correctSentence = item.chunks.join('');
      const distractors = buildSentenceOrderDistractors(item.chunks);
      if (distractors.length < 3) continue;
      const { options, correctIndex } = buildFourOptionChoices(correctSentence, distractors);
      grammarQuestions.push({
        id: `exam-l${level}-grammar-${grammarQuestions.length + 1}`,
        section: 'grammar',
        indexInSection: grammarQuestions.length,
        subKind: 'sentence-order-mcq',
        promptVi: `Chọn câu sắp xếp đúng cho nghĩa: "${item.meaningVi}"`,
        hintVi: item.grammarHintVi,
        options,
        optionsAreChinese: true,
        correctIndex,
        explanationVi: `Câu chuẩn: ${correctSentence} (${item.pinyin}).`,
      });
    }
  }

  // =========================================================================
  // SECTION 4: VIẾT & HÁN TỰ (4 Questions: 2 Stroke-Write + 2 Pinyin/Hanzi)
  // =========================================================================
  const writingQuestions: ExamWritingQuestion[] = [];

  // 4.1 Collect candidate single CJK chars verified in CHAR_INFO_MAP (prefer 1-char words first)
  const strokeCandidates: { char: string; word: VocabWord }[] = [];
  const seenStrokeChars = new Set<string>();

  for (const w of shuffleArray(safeWords)) {
    const trimmed = w.hanzi.trim();
    if (SINGLE_CJK_RE.test(trimmed) && CHAR_INFO_MAP[trimmed] && !seenStrokeChars.has(trimmed)) {
      seenStrokeChars.add(trimmed);
      strokeCandidates.push({ char: trimmed, word: w });
    }
  }
  if (strokeCandidates.length < 4) {
    for (const w of shuffleArray(safeWords)) {
      for (const ch of extractCjkChars(w.hanzi)) {
        if (CHAR_INFO_MAP[ch] && !seenStrokeChars.has(ch)) {
          seenStrokeChars.add(ch);
          strokeCandidates.push({ char: ch, word: w });
        }
      }
      if (strokeCandidates.length >= 8) break;
    }
  }

  for (const picked of strokeCandidates.slice(0, 2)) {
    const info = CHAR_INFO_MAP[picked.char];
    const isSingleCharWord = picked.word.hanzi.trim() === picked.char;
    writingQuestions.push({
      id: `exam-l${level}-write-${writingQuestions.length + 1}`,
      section: 'writing',
      indexInSection: writingQuestions.length,
      subKind: 'stroke-write',
      char: picked.char,
      hanViet: info.hanViet,
      radical: info.radical,
      components: info.components,
      sourceWord: picked.word,
      promptVi: isSingleCharWord
        ? `Viết đúng thứ tự nét chữ Hán mang nghĩa "${picked.word.meaningVi}" (${picked.word.pinyin}):`
        : `Viết đúng thứ tự nét chữ「${picked.char}」(Hán-Việt: ${info.hanViet}) trong từ「${picked.word.hanzi}」(${picked.word.meaningVi}):`,
      maxAllowedMistakes: 4,
    });
  }

  // 4.2 Two Pinyin / Hanzi typing questions
  const typingWord1 = pickUnusedWord((w) => w.hanzi.length <= 3 && Boolean(w.pinyin.trim()));
  writingQuestions.push({
    id: `exam-l${level}-write-${writingQuestions.length + 1}`,
    section: 'writing',
    indexInSection: writingQuestions.length,
    subKind: 'pinyin-typing',
    word: typingWord1,
    mode: 'hanzi-to-pinyin',
    promptVi: 'Gõ đúng phiên âm Pinyin cho từ Hán tự sau (hỗ trợ có dấu, thanh số hoặc không dấu):',
    explanationVi: `「${typingWord1.hanzi}」đọc là "${typingWord1.pinyin}" — nghĩa là "${typingWord1.meaningVi}".`,
  });

  const typingWord2 = pickUnusedWord((w) => w.hanzi.length <= 3 && Boolean(w.pinyin.trim()));
  writingQuestions.push({
    id: `exam-l${level}-write-${writingQuestions.length + 1}`,
    section: 'writing',
    indexInSection: writingQuestions.length,
    subKind: 'pinyin-typing',
    word: typingWord2,
    mode: 'meaning-to-production',
    promptVi: 'Nghe phát âm hoặc xem nghĩa tiếng Việt, rồi gõ chữ Hán hoặc Pinyin tương ứng:',
    explanationVi: `Đáp án là「${typingWord2.hanzi}」(${typingWord2.pinyin}) — nghĩa là "${typingWord2.meaningVi}".`,
  });

  // =========================================================================
  // SECTION 5: KỸ NĂNG NÓI (2 Questions calibrated by HSK 1-2 vs HSK 3-9)
  // =========================================================================
  const speakingQuestions: ExamSpeakingQuestion[] = [];

  if (level <= 2) {
    // HSK 1-2: Q1 = core word/phrase, Q2 = simple complete sentence
    const wordMat = pickSpeakingWord(safeWords, usedWordIds);
    speakingQuestions.push({
      id: `exam-l${level}-speak-1`,
      section: 'speaking',
      indexInSection: 0,
      promptType: 'word',
      promptVi: 'Đọc to và chuẩn thanh điệu từ vựng HSK dưới đây:',
      zh: wordMat.zh,
      pinyin: wordMat.pinyin,
      vi: wordMat.vi,
      level,
      passThresholdPct: 70,
    });

    const sentMat = pickSpeakingSentence([level], safeWords, usedWordIds, 5, 16);
    speakingQuestions.push({
      id: `exam-l${level}-speak-2`,
      section: 'speaking',
      indexInSection: 1,
      promptType: 'sentence',
      promptVi: 'Đọc to, rõ ràng và liền mạch câu giao tiếp dưới đây:',
      zh: sentMat.zh,
      pinyin: sentMat.pinyin,
      vi: sentMat.vi,
      level,
      passThresholdPct: 70,
    });
  } else {
    // HSK 3-9: Q1 = level-appropriate sentence, Q2 = short multi-sentence passage
    const minLen = level <= 4 ? 8 : level <= 6 ? 12 : 16;
    const maxLen = level <= 4 ? 22 : level <= 6 ? 30 : 42;
    const sentMat = pickSpeakingSentence([level], safeWords, usedWordIds, minLen, maxLen);
    speakingQuestions.push({
      id: `exam-l${level}-speak-1`,
      section: 'speaking',
      indexInSection: 0,
      promptType: 'sentence',
      promptVi: `Đọc to, chuẩn phát âm và ngắt nghỉ tự nhiên câu chuẩn HSK ${level} sau:`,
      zh: sentMat.zh,
      pinyin: sentMat.pinyin,
      vi: sentMat.vi,
      level,
      passThresholdPct: 70,
    });

    const passageMat = pickSpeakingPassage([level], safeWords);
    speakingQuestions.push({
      id: `exam-l${level}-speak-2`,
      section: 'speaking',
      indexInSection: 1,
      promptType: 'passage',
      promptVi: `Đọc liền mạch đoạn văn ngắn chuẩn HSK ${level} dưới đây (có thể đọc tự nhiên theo từng câu):`,
      zh: passageMat.zh,
      pinyin: passageMat.pinyin,
      vi: passageMat.vi,
      level,
      passageTitleVi: passageMat.passageTitleVi,
      passThresholdPct: 65,
    });
  }

  return {
    level,
    passThresholdPct: 75,
    questions: [
      ...listeningQuestions,
      ...vocabQuestions,
      ...grammarQuestions,
      ...writingQuestions,
      ...speakingQuestions,
    ],
  };
}
