import { useMemo } from 'react';
import {
  AlertCircle,
  BookOpen,
  Check,
  FileText,
  Filter,
  Headphones,
  Keyboard,
  Languages,
  LayoutGrid,
  ListOrdered,
  MessageSquareText,
  Mic,
  PenTool,
  Play,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import type { HskLevel, QuizMode, SentenceOrderItem, VocabWord, WordStatus } from '../../types';
import { getHsk30LessonCount } from '../../data';
import {
  QUIZ_MODE_LIST,
  QUIZ_MODE_MAP,
  filterSentenceOrderItems,
  filterVocabWords,
  type QuizConfig,
  type StatusFilter,
  type VocabSource,
} from './quizHelpers';

interface QuizSetupProps {
  config: QuizConfig;
  onChangeConfig: (next: QuizConfig) => void;
  hsk30Words: readonly VocabWord[];
  dailyLifeWords: readonly VocabWord[];
  allCombinedWords: readonly VocabWord[];
  sentenceOrderItems: readonly SentenceOrderItem[];
  getWordStatus: (id: string) => WordStatus;
  onStartVocabQuiz: (eligibleWords: VocabWord[]) => void;
  onStartSentenceOrderQuiz: (eligibleItems: SentenceOrderItem[]) => void;
}

const HSK_LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const QUESTION_COUNTS = [5, 10, 20, 30] as const;

const STATUS_OPTIONS: { value: StatusFilter; label: string; desc: string }[] = [
  { value: 'all', label: 'Tất cả', desc: 'Toàn bộ từ trong phạm vi' },
  { value: 'unmastered', label: 'Từ chưa thuộc', desc: 'Chưa học + Đang học' },
  { value: 'learning', label: 'Đang học', desc: 'Các từ đang ôn luyện' },
  { value: 'mastered', label: 'Ôn tập từ đã thuộc', desc: 'Củng cố trí nhớ dài hạn' },
];

function ModeIcon({ mode, className }: { mode: QuizMode; className?: string }) {
  switch (mode) {
    case 'hanzi-to-vi':
      return <BookOpen className={className} />;
    case 'vi-to-hanzi':
      return <Languages className={className} />;
    case 'listening':
      return <Headphones className={className} />;
    case 'pinyin-input':
      return <Keyboard className={className} />;
    case 'matching':
      return <LayoutGrid className={className} />;
    case 'writing-recall':
      return <PenTool className={className} />;
    case 'fill-blank':
      return <FileText className={className} />;
    case 'sentence-order':
      return <ListOrdered className={className} />;
    case 'speaking-read':
      return <Mic className={className} />;
    case 'speaking-vi-zh':
      return <MessageSquareText className={className} />;
    case 'mixed':
      return <Sparkles className={className} />;
  }
}

export default function QuizSetup({
  config,
  onChangeConfig,
  hsk30Words,
  dailyLifeWords,
  allCombinedWords,
  sentenceOrderItems,
  getWordStatus,
  onStartVocabQuiz,
  onStartSentenceOrderQuiz,
}: QuizSetupProps) {
  const isSentenceOrderMode = config.mode === 'sentence-order';

  const activeSourceWords = useMemo(() => {
    if (config.vocabSource === 'daily-life') return dailyLifeWords;
    if (config.vocabSource === 'all') return allCombinedWords;
    return hsk30Words;
  }, [config.vocabSource, hsk30Words, dailyLifeWords, allCombinedWords]);

  const levelWordCounts = useMemo(() => {
    const counts: Record<HskLevel, number> = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
      6: 0,
      7: 0,
      8: 0,
      9: 0,
    };
    for (const w of activeSourceWords) {
      counts[w.level] = (counts[w.level] ?? 0) + 1;
    }
    return counts;
  }, [activeSourceWords]);

  const levelSentenceCounts = useMemo(() => {
    const counts: Record<HskLevel, number> = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
      6: 0,
      7: 0,
      8: 0,
      9: 0,
    };
    for (const item of sentenceOrderItems) {
      counts[item.level] = (counts[item.level] ?? 0) + 1;
    }
    return counts;
  }, [sentenceOrderItems]);

  const hsk30UnitCount = useMemo(() => {
    if (config.levels.length !== 1 || config.vocabSource !== 'hsk30') return 0;
    return getHsk30LessonCount(config.levels[0]);
  }, [config.levels, config.vocabSource]);

  const supportsUnitFilter = config.vocabSource === 'hsk30';

  const eligibleWords = useMemo(
    () =>
      isSentenceOrderMode
        ? []
        : filterVocabWords(
            activeSourceWords,
            config.levels,
            supportsUnitFilter ? config.lesson : 'all',
            config.statusFilter,
            getWordStatus,
            config.mode
          ),
    [
      isSentenceOrderMode,
      activeSourceWords,
      config.levels,
      supportsUnitFilter,
      config.lesson,
      config.statusFilter,
      getWordStatus,
      config.mode,
    ]
  );

  const eligibleSentences = useMemo(
    () =>
      isSentenceOrderMode
        ? filterSentenceOrderItems(sentenceOrderItems, config.levels)
        : [],
    [isSentenceOrderMode, sentenceOrderItems, config.levels]
  );

  const selectedModeMeta = QUIZ_MODE_MAP[config.mode];
  const minRequired = selectedModeMeta.minWords;
  const availableCount = isSentenceOrderMode
    ? eligibleSentences.length
    : eligibleWords.length;
  const canStart = availableCount >= minRequired;
  const actualCount = Math.min(config.questionCount, availableCount);

  const toggleLevel = (lvl: HskLevel) => {
    const exists = config.levels.includes(lvl);
    let nextLevels: HskLevel[];
    if (exists) {
      if (config.levels.length === 1) return; // keep at least 1 level selected
      nextLevels = config.levels.filter((l) => l !== lvl);
    } else {
      nextLevels = [...config.levels, lvl].sort((a, b) => a - b);
    }
    onChangeConfig({
      ...config,
      levels: nextLevels,
      lesson: nextLevels.length === 1 ? config.lesson : 'all',
    });
  };

  const handleModeChange = (mode: QuizMode) => {
    onChangeConfig({ ...config, mode });
  };

  const handleStartClick = () => {
    if (!canStart) return;
    if (isSentenceOrderMode) {
      onStartSentenceOrderQuiz(eligibleSentences);
    } else {
      onStartVocabQuiz(eligibleWords);
    }
  };

  const showPinyinOption =
    config.mode === 'hanzi-to-vi' ||
    config.mode === 'fill-blank' ||
    config.mode === 'speaking-read' ||
    config.mode === 'speaking-vi-zh' ||
    config.mode === 'mixed';
  const showStrictToneOption = config.mode === 'pinyin-input' || config.mode === 'mixed';

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl">
            Kiểm tra &amp; Đánh giá từ vựng
          </h1>
          <p className="mt-1 text-sm text-[#57534E]">
            Chọn từ 11 dạng bài kiểm tra (gồm 2 dạng chuẩn đề thi HSK thật và 2 dạng Luyện nói chấm phát âm) và phạm vi HSK 1–9.
          </p>
        </div>
      </div>

      {/* Step 1: 11 Quiz Mode Cards */}
      <section data-tour="tour-quiz-modes" className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C83E37] text-xs font-bold text-white">
            1
          </span>
          <h2 className="text-base font-bold text-[#1C1917]">Chọn dạng bài kiểm tra</h2>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUIZ_MODE_LIST.map((modeMeta) => {
            const isSelected = config.mode === modeMeta.id;
            const isExam = Boolean(modeMeta.isExamFormat);
            return (
              <button
                key={modeMeta.id}
                type="button"
                onClick={() => handleModeChange(modeMeta.id)}
                className={`group relative flex cursor-pointer flex-col rounded-xl border-2 p-4 text-left transition-all ${
                  isSelected
                    ? 'border-[#C83E37] bg-[#C83E37]/[0.04] shadow-sm'
                    : isExam
                      ? 'border-[#D97706]/35 bg-[#FFFBF5] hover:border-[#C83E37]/50 hover:bg-[#FAF8F5]'
                      : 'border-[#E7E5E4] bg-white hover:border-[#C83E37]/40 hover:bg-[#FAF8F5]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? 'bg-[#C83E37] text-white'
                        : isExam
                          ? 'bg-[#D97706]/15 text-[#B45309] group-hover:bg-[#C83E37]/15 group-hover:text-[#C83E37]'
                          : 'bg-[#FAF8F5] text-[#57534E] group-hover:bg-[#C83E37]/10 group-hover:text-[#C83E37]'
                    }`}
                  >
                    <ModeIcon mode={modeMeta.id} className="h-5 w-5" />
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      isSelected
                        ? 'bg-[#C83E37]/15 text-[#C83E37]'
                        : isExam
                          ? 'bg-[#D97706]/15 text-[#B45309]'
                          : 'bg-[#F5F2EC] text-[#78716C]'
                    }`}
                  >
                    {modeMeta.badge}
                  </span>
                </div>

                <h3 className="mt-3 text-sm font-bold text-[#1C1917]">{modeMeta.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  {modeMeta.description}
                </p>

                {isSelected && (
                  <span className="absolute right-3 bottom-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#C83E37] text-white">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Mode-specific inline options */}
        {(showPinyinOption || showStrictToneOption) && (
          <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl border border-[#F0ECE6] bg-[#FAF8F5] px-4 py-3">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#57534E]">
              <SlidersHorizontal className="h-4 w-4 text-[#C83E37]" />
              <span>Tuỳ chọn dạng bài:</span>
            </div>

            {showPinyinOption && (
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1C1917]">
                <input
                  type="checkbox"
                  checked={config.showPinyin}
                  onChange={(e) =>
                    onChangeConfig({ ...config, showPinyin: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-[#D6D3D1] accent-[#C83E37]"
                />
                <span>
                  {config.mode === 'fill-blank'
                    ? 'Hiển thị Pinyin trên 4 đáp án (tắt để thi chuẩn HSK 3–4)'
                    : config.mode === 'speaking-vi-zh'
                      ? 'Mặc định bật gợi ý Pinyin khi dịch nói'
                      : 'Hiển thị Pinyin dưới chữ Hán'}
                </span>
              </label>
            )}

            {showStrictToneOption && (
              <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-[#1C1917]">
                <input
                  type="checkbox"
                  checked={config.strictTones}
                  onChange={(e) =>
                    onChangeConfig({ ...config, strictTones: e.target.checked })
                  }
                  className="h-4 w-4 rounded border-[#D6D3D1] accent-[#C83E37]"
                />
                <span>Yêu cầu đúng thanh điệu khi gõ Pinyin</span>
              </label>
            )}
          </div>
        )}
      </section>

      {/* Step 2: Word/Sentence Source Filters & Question Count */}
      <section data-tour="tour-quiz-source" className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-5 flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C83E37] text-xs font-bold text-white">
            2
          </span>
          <h2 className="text-base font-bold text-[#1C1917]">
            {isSentenceOrderMode
              ? 'Chọn cấp độ HSK & Số câu sắp xếp'
              : 'Bộ lọc nguồn từ & Số lượng câu'}
          </h2>
        </div>

        {/* Vocab Source Switcher (HSK 3.0 / Daily Life / All) for vocab-based modes */}
        {!isSentenceOrderMode && (
          <div className="mb-5">
            <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#78716C]">
              Nguồn từ vựng
            </label>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {(
                [
                  {
                    value: 'hsk30',
                    label: 'HSK 3.0 (Chuẩn mới)',
                    count: `${hsk30Words.length.toLocaleString('vi-VN')} từ chuẩn mới`,
                  },
                  {
                    value: 'daily-life',
                    label: 'Đời sống',
                    count: `${dailyLifeWords.length} từ thực chiến`,
                  },
                  {
                    value: 'all',
                    label: 'Tất cả',
                    count: `${allCombinedWords.length.toLocaleString('vi-VN')} từ tổng hợp`,
                  },
                ] as { value: VocabSource; label: string; count: string; isNew?: boolean }[]
              ).map((src) => {
                const active = config.vocabSource === src.value;
                return (
                  <button
                    key={src.value}
                    type="button"
                    onClick={() =>
                      onChangeConfig({
                        ...config,
                        vocabSource: src.value,
                        lesson: 'all',
                      })
                    }
                    className={`flex cursor-pointer flex-col rounded-xl border-2 px-3.5 py-2.5 text-left transition-all ${
                      active
                        ? 'border-[#C83E37] bg-[#C83E37]/[0.05]'
                        : src.isNew
                          ? 'border-[#D97706]/35 bg-[#FFFBF5] hover:border-[#C83E37]/50'
                          : 'border-[#E7E5E4] bg-[#FAF8F5] hover:border-[#C83E37]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-sm font-bold ${
                          active ? 'text-[#C83E37]' : 'text-[#1C1917]'
                        }`}
                      >
                        {src.label}
                      </span>
                      {src.isNew && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            active
                              ? 'bg-[#C83E37]/15 text-[#C83E37]'
                              : 'bg-[#D97706]/15 text-[#B45309]'
                          }`}
                        >
                          Mới
                        </span>
                      )}
                    </div>
                    <span className="mt-0.5 text-[11px] text-[#78716C]">{src.count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left column: HSK Levels + Lesson */}
          <div className="space-y-5">
            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <label className="text-xs font-semibold uppercase tracking-wide text-[#78716C]">
                  Cấp độ HSK 1–9 (chọn một hoặc nhiều)
                </label>
                <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeConfig({ ...config, levels: [1, 2, 3, 4], lesson: 'all' })
                    }
                    className="cursor-pointer rounded-md border border-[#E7E5E4] bg-[#FAF8F5] px-2 py-0.5 text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                  >
                    1–4
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeConfig({ ...config, levels: [5, 6, 7, 8, 9], lesson: 'all' })
                    }
                    className="cursor-pointer rounded-md border border-[#E7E5E4] bg-[#FAF8F5] px-2 py-0.5 text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                  >
                    5–9
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeConfig({ ...config, levels: [...HSK_LEVELS], lesson: 'all' })
                    }
                    className="cursor-pointer rounded-md border border-[#E7E5E4] bg-[#FAF8F5] px-2 py-0.5 text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                  >
                    Tất cả
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {HSK_LEVELS.map((lvl) => {
                  const active = config.levels.includes(lvl);
                  const count = isSentenceOrderMode
                    ? levelSentenceCounts[lvl]
                    : levelWordCounts[lvl];
                  const isEmpty = count === 0;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => toggleLevel(lvl)}
                      className={`flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 px-2 py-2 transition-all ${
                        active
                          ? 'border-[#C83E37] bg-[#C83E37] text-white shadow-xs'
                          : isEmpty
                            ? 'border-[#E7E5E4] bg-[#FAF8F5]/50 text-[#A8A29E] hover:border-[#D6D3D1]'
                            : 'border-[#E7E5E4] bg-[#FAF8F5] text-[#1C1917] hover:border-[#C83E37]/40'
                      }`}
                    >
                      <span className="text-xs font-bold sm:text-sm">HSK {lvl}</span>
                      <span
                        className={`text-[10px] sm:text-[11px] ${
                          active ? 'text-white/85' : isEmpty ? 'text-[#A8A29E]' : 'text-[#78716C]'
                        }`}
                      >
                        {isSentenceOrderMode ? `${count} câu` : `${count} từ`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Specific Unit dropdown for HSK 3.0 when exactly 1 level is selected */}
            {!isSentenceOrderMode &&
              config.levels.length === 1 &&
              config.vocabSource === 'hsk30' &&
              hsk30UnitCount > 0 && (
                <div>
                  <label
                    htmlFor="quiz-hsk30-unit-select"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#78716C]"
                  >
                    Chọn nhóm từ cụ thể (HSK 3.0 Cấp {config.levels[0]})
                  </label>
                  <select
                    id="quiz-hsk30-unit-select"
                    value={config.lesson === 'all' ? 'all' : String(config.lesson)}
                    onChange={(e) => {
                      const val = e.target.value;
                      onChangeConfig({
                        ...config,
                        lesson: val === 'all' ? 'all' : Number(val),
                      });
                    }}
                    className="w-full cursor-pointer rounded-xl border border-[#D6D3D1] bg-[#FAF8F5] px-3.5 py-2.5 text-sm font-medium text-[#1C1917] focus:border-[#C83E37] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C83E37]/20"
                  >
                    <option value="all">
                      Tất cả các nhóm (HSK 3.0 Cấp {config.levels[0]})
                    </option>
                    {Array.from({ length: hsk30UnitCount }, (_, i) => i + 1).map((unit) => (
                      <option key={unit} value={unit}>
                        Nhóm {unit} (25 từ/nhóm)
                      </option>
                    ))}
                  </select>
                </div>
              )}

            {isSentenceOrderMode && (
              <div className="rounded-xl border border-[#D97706]/25 bg-[#FFFBF5] p-3.5 text-xs leading-relaxed text-[#57534E]">
                <p className="font-bold text-[#B45309]">Chuẩn thi Viết HSK (连词成句)</p>
                <p className="mt-1">
                  Sử dụng bộ đề 110 câu sắp xếp ngữ pháp HSK 1–9 tuyển chọn (HSK 1–4: 15 câu/cấp;
                  HSK 5–9: 10 câu/cấp) với các mẫu câu trọng tâm như{' '}
                  <span className="font-kai font-bold text-[#1C1917]">把, 被, 比, 的/地/得</span> và bổ ngữ.
                </p>
              </div>
            )}
          </div>

          {/* Right column: Status group (vocab modes) & Question count */}
          <div className="space-y-5">
            {!isSentenceOrderMode && (
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#78716C]">
                  Nhóm trạng thái từ vựng
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {STATUS_OPTIONS.map((opt) => {
                    const active = config.statusFilter === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          onChangeConfig({ ...config, statusFilter: opt.value })
                        }
                        className={`flex cursor-pointer flex-col rounded-xl border-2 px-3.5 py-2.5 text-left transition-all ${
                          active
                            ? 'border-[#C83E37] bg-[#C83E37]/[0.05]'
                            : 'border-[#E7E5E4] bg-[#FAF8F5] hover:border-[#C83E37]/40'
                        }`}
                      >
                        <span
                          className={`text-sm font-semibold ${
                            active ? 'text-[#C83E37]' : 'text-[#1C1917]'
                          }`}
                        >
                          {opt.label}
                        </span>
                        <span className="text-[11px] text-[#78716C]">{opt.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div>
              <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#78716C]">
                {config.mode === 'matching'
                  ? 'Tổng số cặp từ (chia theo từng vòng tối đa 6 cặp)'
                  : 'Số câu hỏi'}
              </label>
              <div className="grid grid-cols-4 gap-2.5">
                {QUESTION_COUNTS.map((count) => {
                  const active = config.questionCount === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => onChangeConfig({ ...config, questionCount: count })}
                      className={`cursor-pointer rounded-xl border-2 py-2.5 text-center text-sm font-bold transition-all ${
                        active
                          ? 'border-[#C83E37] bg-[#C83E37] text-white shadow-xs'
                          : 'border-[#E7E5E4] bg-[#FAF8F5] text-[#1C1917] hover:border-[#C83E37]/40'
                      }`}
                    >
                      {count} {config.mode === 'matching' ? 'cặp' : 'câu'}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Live Match Count & Start Button */}
        <div data-tour="tour-quiz-start" className="mt-6 flex flex-col items-stretch justify-between gap-4 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div
              className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                canStart
                  ? 'bg-[#15803D]/10 text-[#15803D]'
                  : 'bg-[#D97706]/15 text-[#D97706]'
              }`}
            >
              {canStart ? (
                <Filter className="h-4.5 w-4.5" />
              ) : (
                <AlertCircle className="h-4.5 w-4.5" />
              )}
            </div>
            <div>
              <p className="text-sm font-bold text-[#1C1917]">
                Tìm thấy{' '}
                <span className={canStart ? 'text-[#15803D]' : 'text-[#C83E37]'}>
                  {availableCount}
                </span>{' '}
                {isSentenceOrderMode ? 'câu sắp xếp phù hợp' : 'từ phù hợp'}
              </p>
              {!canStart ? (
                <p className="mt-0.5 text-xs text-[#C83E37]">
                  Dạng bài <strong>{selectedModeMeta.title}</strong> cần tối thiểu{' '}
                  <strong>
                    {minRequired} {isSentenceOrderMode ? 'câu' : 'từ'}
                  </strong>
                  . Hãy mở rộng cấp HSK{isSentenceOrderMode ? '' : ', chọn "Tất cả các bài" hoặc đổi nhóm trạng thái từ'}.
                </p>
              ) : (
                <p className="mt-0.5 text-xs text-[#57534E]">
                  Sẵn sàng kiểm tra{' '}
                  <strong>
                    {actualCount} {config.mode === 'matching' ? 'cặp từ' : 'câu hỏi'}
                  </strong>{' '}
                  với chế độ <strong>{selectedModeMeta.title}</strong>
                  {config.mode === 'matching'
                    ? ` (${Math.ceil(actualCount / 6)} vòng ghép thẻ)`
                    : ''}
                  .
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={!canStart}
            onClick={handleStartClick}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C83E37] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#A9322C] disabled:cursor-not-allowed disabled:bg-[#D6D3D1] disabled:text-[#78716C] disabled:shadow-none"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Bắt đầu kiểm tra</span>
          </button>
        </div>
      </section>
    </div>
  );
}
