import {
  CHAR_INFO_MAP,
  GRAMMAR_POINTS,
  HSK30_ALL_WORDS,
  LISTENING_TRACKS,
  SENTENCE_ORDER_ITEMS,
  getGrammarByLevel,
  getHsk30WordsByLevel,
  getListeningTracksByLevel,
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
// 1. QUICK PLACEMENT TEST (12 Questions across 4 HSK Tiers)
// ---------------------------------------------------------------------------

export type PlacementTierId = 'hsk-1-2' | 'hsk-3-4' | 'hsk-5-6' | 'hsk-7-9';
export type PlacementSkill = 'listening' | 'vocab' | 'grammar';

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
}

export interface PlacementAnswerRecord {
  questionId: string;
  tier: PlacementTierId;
  skill: PlacementSkill;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
}

export interface PlacementTierResult {
  tier: PlacementTierId;
  label: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface PlacementEvaluation {
  recommendedLevel: HskLevel;
  totalCorrect: number;
  totalQuestions: number;
  accuracy: number;
  tierBreakdown: PlacementTierResult[];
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

  return questions;
}

export function evaluatePlacementLevel(
  answers: readonly PlacementAnswerRecord[],
): PlacementEvaluation {
  const tierBreakdown: PlacementTierResult[] = PLACEMENT_TIERS.map((spec) => {
    const matching = answers.filter((a) => a.tier === spec.tier);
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

  const c1 = tierBreakdown[0].correct;
  const c2 = tierBreakdown[1].correct;
  const c3 = tierBreakdown[2].correct;
  const c4 = tierBreakdown[3].correct;
  const totalCorrect = answers.filter((a) => a.isCorrect).length;
  const totalQuestions = answers.length || 12;
  const accuracy = Math.round((totalCorrect / totalQuestions) * 100);

  let recommendedLevel: HskLevel = 1;
  let summaryVi = '';

  if (c1 <= 1) {
    recommendedLevel = totalCorrect >= 5 && c2 >= 2 ? 2 : 1;
    summaryVi =
      recommendedLevel === 1
        ? 'Bạn nên bắt đầu từ HSK 1 để xây dựng nền tảng phát âm, từ vựng và mẫu câu giao tiếp cơ bản thật vững chắc.'
        : 'Bạn đã có nhận biết sơ khởi về tiếng Trung nhưng cần củng cố thêm nền tảng sơ cấp; HSK 2 là điểm xuất phát phù hợp.';
  } else if (c2 <= 1) {
    recommendedLevel = c1 === 3 && (c2 === 1 || totalCorrect >= 5) ? 2 : c1 === 3 ? 2 : 1;
    if (c1 === 2 && totalCorrect >= 4) recommendedLevel = 2;
    summaryVi =
      recommendedLevel === 2
        ? 'Bạn đã nắm khá tốt kiến thức HSK 1! Bắt đầu từ HSK 2 sẽ giúp bạn mở rộng hội thoại đời sống nhanh chóng.'
        : 'Bạn đã quen với tiếng Trung nhập môn; ôn chắc HSK 1 rồi tiến lên HSK 2 sẽ giúp bạn học nhàn và hiệu quả hơn.';
  } else if (c3 <= 1) {
    recommendedLevel = c2 === 3 && (c3 === 1 || totalCorrect >= 8) ? 4 : 3;
    summaryVi =
      recommendedLevel === 4
        ? 'Nền tảng sơ cấp của bạn rất chắc và bạn đã xử lý tốt các câu HSK 3–4! HSK 4 là lộ trình tối ưu tiếp theo.'
        : 'Bạn đã vượt qua mức cơ bản HSK 1–2 rất tự tin. HSK 3 sẽ giúp bạn giao tiếp mạch lạc và nắm ngữ pháp trung cấp sớm.';
  } else if (c4 <= 1) {
    recommendedLevel = c3 === 3 && (c4 === 1 || totalCorrect >= 10) ? 6 : 5;
    summaryVi =
      recommendedLevel === 6
        ? 'Khả năng nghe hiểu, từ vựng và ngữ pháp trung cấp của bạn rất ấn tượng! Hãy chinh phục HSK 6 để tiệm cận bậc Cao cấp.'
        : 'Bạn đã vững nền tảng sơ - trung cấp. HSK 5 sẽ mở khóa năng lực đọc hiểu bài dài và diễn đạt tự nhiên hơn.';
  } else {
    if (c4 === 3 && totalCorrect >= 11) {
      recommendedLevel = 9;
      summaryVi =
        'Xuất sắc! Bạn đạt độ chính xác gần như tuyệt đối ở cả 4 bậc HSK 1–9. Bạn đã sẵn sàng chinh phục đỉnh cao HSK 9 (Tinh thông).';
    } else if (totalCorrect >= 10) {
      recommendedLevel = 8;
      summaryVi =
        'Trình độ tiếng Trung của bạn rất cao, xử lý tự tin cả nội dung học thuật và tin tức. HSK 8 là mục tiêu lý tưởng để bứt phá.';
    } else {
      recommendedLevel = 7;
      summaryVi =
        'Bạn đã làm chủ hoàn toàn bậc Trung cấp và bắt đầu chạm ngưỡng Cao cấp HSK 3.0. Hãy bắt đầu lộ trình HSK 7 để nâng tầm học thuật!';
    }
  }

  return {
    recommendedLevel,
    totalCorrect,
    totalQuestions,
    accuracy,
    tierBreakdown,
    summaryVi,
  };
}

// ---------------------------------------------------------------------------
// 2. FULL 4-SKILL HSK PROMOTION EXAM (16 Questions: 4 per skill for HSK 1..9)
// ---------------------------------------------------------------------------

export type ExamSkillSection = 'listening' | 'vocab' | 'grammar' | 'writing';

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

export type PromotionExamQuestion =
  | ExamListeningQuestion
  | ExamVocabQuestion
  | ExamGrammarQuestion
  | ExamWritingQuestion;

export interface PromotionExamBundle {
  level: HskLevel;
  passThresholdPct: number;
  questions: PromotionExamQuestion[];
}

export function computeExamSkillBreakdown(
  questions: readonly PromotionExamQuestion[],
  results: Readonly<Record<string, boolean>>,
): {
  skills: HskExamSkillBreakdown;
  score: number;
  total: number;
  accuracy: number;
  passed: boolean;
} {
  const skills: HskExamSkillBreakdown = {
    listening: { correct: 0, total: 0 },
    vocab: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    writing: { correct: 0, total: 0 },
  };

  for (const q of questions) {
    skills[q.section].total += 1;
    if (results[q.id]) {
      skills[q.section].correct += 1;
    }
  }

  const total = questions.length;
  const score =
    skills.listening.correct +
    skills.vocab.correct +
    skills.grammar.correct +
    skills.writing.correct;
  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;

  return {
    skills,
    score,
    total,
    accuracy,
    passed: accuracy >= 75,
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

  return {
    level,
    passThresholdPct: 75,
    questions: [
      ...listeningQuestions,
      ...vocabQuestions,
      ...grammarQuestions,
      ...writingQuestions,
    ],
  };
}
