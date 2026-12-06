export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type WordStatus = 'new' | 'learning' | 'mastered';

export type SrsRating = 'again' | 'hard' | 'good' | 'easy';

export interface VocabExample {
  hanzi: string;
  pinyin: string;
  meaningVi: string;
}

export interface VocabWord {
  id: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  pos: string;
  level: HskLevel;
  lesson: number;
  example: VocabExample;
}

export interface LessonMeta {
  level: HskLevel;
  lesson: number;
  titleZh: string;
  titlePinyin: string;
  titleVi: string;
}

export interface CharInfo {
  char: string;
  hanViet: string;
  radical: string;
  components: string;
  mnemonicVi: string;
}

export interface SpecialReading {
  pinyin: string;
  meaningVi: string;
  examples: string[];
}

export interface SpecialWordNote {
  key: string;
  kind: 'polyphone' | 'polysemy' | 'both';
  titleVi: string;
  readings: SpecialReading[];
  tipVi: string;
}

export interface RadicalGroup {
  key: string;
  symbol: string;
  variants: string[];
  nameVi: string;
  meaningVi: string;
  chars: CharInfo[];
  words: VocabWord[];
}

export interface GrammarPoint {
  id: string;
  level: HskLevel;
  lesson?: number;
  title: string;
  pattern: string;
  explanationVi: string;
  notesVi?: string;
  examples: VocabExample[];
}

export interface SentenceOrderItem {
  id: string;
  level: HskLevel;
  chunks: string[];
  pinyin: string;
  meaningVi: string;
  grammarHintVi?: string;
}

export type DailyLifeThemeId =
  | 'food-drink'
  | 'shopping-pay'
  | 'daily-chat'
  | 'work-study'
  | 'travel-commute'
  | 'tech-social'
  | 'emotions-slang'
  | 'health-home'
  | 'love-dating'
  | 'beauty-fashion'
  | 'entertainment'
  | 'finance-docs';

export interface DailyLifeThemeMeta {
  id: DailyLifeThemeId;
  nameVi: string;
  iconName: string;
  descriptionVi: string;
}

export interface DailyLifeWord {
  id: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  pos: string;
  level: HskLevel;
  theme: DailyLifeThemeId;
  usageNoteVi: string;
  example: VocabExample;
}

export interface ReadingSentence {
  zh: string;
  pinyin: string;
  vi: string;
}

export interface ReadingVocabNote {
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  isDailyLife?: boolean;
  wordId?: string;
}

export interface ReadingQuestion {
  questionVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface ReadingPassage {
  id: string;
  level: HskLevel;
  standard?: '3.0';
  category: string;
  titleZh: string;
  titlePinyin: string;
  titleVi: string;
  summaryVi: string;
  estimatedMin: number;
  sentences: ReadingSentence[];
  keyVocab: ReadingVocabNote[];
  questions: ReadingQuestion[];
}

export interface WordProgress {
  status: WordStatus;
  updatedAt: number;
  masteredAt?: number;
  reviewCount: number;
  correctCount: number;
  wrongCount: number;
  writingPracticedCount: number;
  nextReviewAt?: number;
  intervalDays?: number;
  easeFactor?: number;
}

export type QuizMode =
  | 'hanzi-to-vi'
  | 'vi-to-hanzi'
  | 'listening'
  | 'pinyin-input'
  | 'matching'
  | 'writing-recall'
  | 'fill-blank'
  | 'sentence-order'
  | 'speaking-read'
  | 'speaking-vi-zh'
  | 'mixed';

export interface QuizHistoryEntry {
  id: string;
  mode: QuizMode;
  levels: HskLevel[];
  score: number;
  total: number;
  accuracy: number;
  timestamp: number;
  durationSec: number;
}

export interface CourseDialogueLine {
  speaker?: string;
  zh: string;
  pinyin: string;
  vi: string;
}

export interface CourseGrammarQuestion {
  id: string;
  promptVi: string;
  sentenceZh?: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
  grammarId?: string;
}

export interface CourseLesson {
  id: string;
  level: HskLevel;
  lessonNumber: number;
  titleZh: string;
  titlePinyin: string;
  titleVi: string;
  summaryVi: string;
  vocabIds: string[];
  grammarIds: string[];
  dialogue: CourseDialogueLine[];
  grammarQuestions: CourseGrammarQuestion[];
}

export type AppPage =
  | 'dashboard'
  | 'lessons'
  | 'vocab'
  | 'dictionary'
  | 'listening'
  | 'speaking'
  | 'reading'
  | 'radicals'
  | 'grammar'
  | 'writing'
  | 'quiz';

export type ListeningMode = 'dialogue-quiz' | 'dictation' | 'podcast';

export interface ListeningDialogueLine {
  speaker: 'A' | 'B' | 'Narrator';
  speakerLabel: string;
  zh: string;
  pinyin: string;
  vi: string;
}

export interface ListeningQuestion {
  id: string;
  promptZh: string;
  promptPinyin: string;
  promptVi: string;
  options: string[];
  correctIndex: number;
  explanationVi: string;
}

export interface ListeningTrack {
  id: string;
  level: HskLevel;
  category: string;
  titleZh: string;
  titlePinyin: string;
  titleVi: string;
  summaryVi: string;
  recommendedSpeed: number;
  playLimitHint: 1 | 2;
  lines: ListeningDialogueLine[];
  questions: ListeningQuestion[];
}

export interface HskExamSkillBreakdown {
  listening: { correct: number; total: number };
  vocab: { correct: number; total: number };
  grammar: { correct: number; total: number };
  writing: { correct: number; total: number };
}

export interface HskExamAttempt {
  id: string;
  level: HskLevel;
  score: number;
  total: number;
  accuracy: number;
  passed: boolean;
  promotedTo?: HskLevel;
  skills: HskExamSkillBreakdown;
  durationSec: number;
  timestamp: number;
}

export type QuizCorrectFxStyle =
  | 'random'
  | 'confetti'
  | 'stars'
  | 'hearts'
  | 'trophy'
  | 'none';

export type QuizWrongFxStyle =
  | 'random'
  | 'lightning'
  | 'warning'
  | 'explosion'
  | 'freeze'
  | 'shake'
  | 'none';

export type AppThemeId =
  | 'paper'
  | 'ink-wash'
  | 'sepia'
  | 'sage'
  | 'sakura'
  | 'sky-porcelain'
  | 'lavender'
  | 'slate-dark'
  | 'midnight-ink'
  | 'christmas'
  | 'new-year'
  | 'lunar-new-year'
  | 'custom';

export type FontScaleId = 'normal' | 'large';

export type ClickEffectId =
  | 'ripple'
  | 'ink-drop'
  | 'spark'
  | 'petal'
  | 'bounce'
  | 'none';

export type ClickSoundId =
  | 'off'
  | 'soft-pop'
  | 'wood-tap'
  | 'chime'
  | 'mechanical';

export type PageTransitionId =
  | 'smart-slide'
  | 'ink-brush'
  | 'fade-scale'
  | 'blur-fade'
  | 'slide-up'
  | 'flip-3d'
  | 'none';

export type IntroAnimationId =
  | 'calligraphy'
  | 'ink-wash'
  | 'ink-rain'
  | 'modern'
  | 'scroll'
  | 'christmas'
  | 'new-year'
  | 'lunar-new-year'
  | 'off';

export interface CustomThemeColors {
  bg: string;
  surface: string;
  accent: string;
}

export interface AppSettings {
  speechRate: number;
  theme: AppThemeId;
  customColors: CustomThemeColors;
  fontScale: FontScaleId;
  autoPlayAudio: boolean;
  runInBackground: boolean;
  clickEffect: ClickEffectId;
  clickSound: ClickSoundId;
  quizCorrectFx: QuizCorrectFxStyle;
  quizWrongFx: QuizWrongFxStyle;
  quizFxSound: boolean;
  pageTransition: PageTransitionId;
  introAnimation: IntroAnimationId;
}

export interface TrayDailyWord {
  id: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  status: WordStatus;
}
