import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Volume2,
  CheckCircle2,
  Clock,
  Check,
  PenTool,
  Feather,
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ClipboardCheck,
  Sparkles,
  Compass,
} from 'lucide-react';
import type { AppPage, SpecialWordNote, VocabWord } from '../types';
import {
  HSK30_ALL_WORDS,
  getCharInfo,
  getSpecialNotesForWord,
  getWordById,
  getWordHanViet,
} from '../data';
import { useProgressStore } from '../store/useProgressStore';
import { speakChinese } from '../utils/tts';
import WordPickerSidebar from '../components/writing/WordPickerSidebar';
import KaiWriter from '../components/writing/KaiWriter';
import XingCanvas from '../components/writing/XingCanvas';
import XingGuidePanel from '../components/writing/XingGuidePanel';
import StyleComparePanel from '../components/writing/StyleComparePanel';
import CharEtymologyCard from '../components/writing/CharEtymologyCard';
import SpecialNotesCard from '../components/radicals/SpecialNotesCard';
import {
  SubViewTransition,
  useTransitionDirection,
} from '../components/layout/PageTransition';
import {
  extractHanziChars,
  type GridStyle,
  type WritingScriptMode,
  type XingFontKey,
} from '../components/writing/utils';

type XingSubTab = 'canvas' | 'guide';

interface WritingPageProps {
  initialWordId?: string | null;
  onNavigate: (page: AppPage, wordId?: string) => void;
}

export default function WritingPage({
  initialWordId,
  onNavigate,
}: WritingPageProps) {
  const {
    getWordStatus,
    getWordProgress,
    setWordStatus,
    toggleMastered,
    recordWritingPractice,
  } = useProgressStore();

  const boardAnchorRef = useRef<HTMLDivElement | null>(null);

  const initialWord = useMemo(() => {
    if (initialWordId) {
      const found = getWordById(initialWordId);
      if (found) return found;
    }
    return HSK30_ALL_WORDS[0] ?? null;
  }, [initialWordId]);

  const [selectedWord, setSelectedWord] = useState<VocabWord | null>(initialWord);
  const [customText, setCustomText] = useState<string | null>(null);
  const [activeCharIndex, setActiveCharIndex] = useState(0);

  // Track characters practiced in this session (keyed by `${sourceKey}:${charIdx}`)
  const [practicedKeys, setPracticedKeys] = useState<Record<string, boolean>>({});

  // Writing mode & shared board preferences
  const [scriptMode, setScriptMode] = useState<WritingScriptMode>('kai');
  const [xingSubTab, setXingSubTab] = useState<XingSubTab>('canvas');
  const [showCompare, setShowCompare] = useState(false);
  const [grid, setGrid] = useState<GridStyle>('mi');
  const [xingFont, setXingFont] = useState<XingFontKey>('xing-1');
  const [mobilePickerOpen, setMobilePickerOpen] = useState(false);

  // Sync if caller passes a new initialWordId (e.g., jumping from VocabPage)
  useEffect(() => {
    if (!initialWordId) return;
    const found = getWordById(initialWordId);
    if (found) {
      setCustomText(null);
      setSelectedWord(found);
      setActiveCharIndex(0);
    }
  }, [initialWordId]);

  const activeSourceKey = customText
    ? `custom:${customText}`
    : selectedWord
      ? `word:${selectedWord.id}`
      : 'empty';

  const characters = useMemo(() => {
    const raw = customText ?? selectedWord?.hanzi ?? '永';
    const extracted = extractHanziChars(raw);
    return extracted.length > 0 ? extracted : ['永'];
  }, [customText, selectedWord]);

  const safeCharIndex = Math.min(activeCharIndex, characters.length - 1);
  const activeChar = characters[safeCharIndex] ?? '永';

  // Character etymology & Hán-Việt readings from enriched online data
  const activeCharInfo = useMemo(() => getCharInfo(activeChar), [activeChar]);
  const activeWordHanViet = useMemo(() => {
    const source = customText ?? selectedWord?.hanzi ?? '';
    return source ? getWordHanViet(source) : '';
  }, [customText, selectedWord]);

  // Special polyphone / polysemy notes for active word & active character (deduplicated)
  const activeSpecialNotes = useMemo<SpecialWordNote[]>(() => {
    const source = customText ?? selectedWord?.hanzi ?? '';
    const wordNotes = source ? getSpecialNotesForWord(source) : [];
    const charNotes = getSpecialNotesForWord(activeChar);
    const seen = new Set<string>();
    const merged: SpecialWordNote[] = [];
    for (const note of [...wordNotes, ...charNotes]) {
      if (!seen.has(note.key)) {
        seen.add(note.key);
        merged.push(note);
      }
    }
    return merged;
  }, [customText, selectedWord, activeChar]);

  const wordStatus =
    selectedWord && !customText ? getWordStatus(selectedWord.id) : null;
  const wordProgress =
    selectedWord && !customText ? getWordProgress(selectedWord.id) : null;

  const handleSelectWord = (word: VocabWord) => {
    setCustomText(null);
    setSelectedWord(word);
    setActiveCharIndex(0);
    setMobilePickerOpen(false);
  };

  const handleSelectCustomText = (text: string) => {
    setCustomText(text);
    setActiveCharIndex(0);
    setMobilePickerOpen(false);
  };

  const handleClearCustomText = () => {
    setCustomText(null);
    setActiveCharIndex(0);
  };

  // Load a radical example character directly into Hành thư brush canvas
  const handlePracticeRadicalChar = useCallback((char: string) => {
    const exactMatch = HSK30_ALL_WORDS.find((w) => w.hanzi === char);
    if (exactMatch) {
      setCustomText(null);
      setSelectedWord(exactMatch);
    } else {
      setCustomText(char);
    }
    setActiveCharIndex(0);
    setScriptMode('xing');
    setXingSubTab('canvas');
    requestAnimationFrame(() => {
      boardAnchorRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, []);

  const handleCompleteCharacter = useCallback(
    (_char: string) => {
      const key = `${activeSourceKey}:${safeCharIndex}`;
      setPracticedKeys((prev) => ({ ...prev, [key]: true }));

      if (!customText && selectedWord) {
        recordWritingPractice(selectedWord.id);
      }
    },
    [activeSourceKey, safeCharIndex, customText, selectedWord, recordWritingPractice],
  );

  const hasNextChar = safeCharIndex < characters.length - 1;
  const handleNextChar = () => {
    if (hasNextChar) {
      setActiveCharIndex((idx) => idx + 1);
    }
  };

  const handlePrevChar = () => {
    if (safeCharIndex > 0) {
      setActiveCharIndex((idx) => idx - 1);
    }
  };

  const handleSpeakWord = () => {
    const text = customText ?? selectedWord?.hanzi;
    if (text) speakChinese(text);
  };

  const handleSpeakExample = () => {
    if (selectedWord?.example?.hanzi) {
      speakChinese(selectedWord.example.hanzi);
    }
  };

  const handleToggleMastered = () => {
    if (!selectedWord || customText) return;
    toggleMastered(selectedWord.id);
  };

  const handleMarkLearning = () => {
    if (!selectedWord || customText) return;
    setWordStatus(
      selectedWord.id,
      wordStatus === 'learning' ? 'new' : 'learning',
    );
  };

  const workspaceKey =
    scriptMode === 'kai' ? 'kai' : `xing-${xingSubTab}`;
  const workspaceOrder =
    scriptMode === 'kai' ? 0 : xingSubTab === 'canvas' ? 1 : 2;
  const workspaceDirection = useTransitionDirection(workspaceOrder);
  const charDirection = useTransitionDirection(safeCharIndex);

  return (
    <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#1C1917] sm:text-2xl">
            Phòng luyện viết chữ Hán
          </h1>
          <p className="mt-0.5 text-sm text-stone-500">
            Luyện thứ tự nét chuẩn Khải thư (楷书), chiết tự Hán-Việt và bút lông Hành thư (行书)
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile sidebar toggle */}
          <button
            type="button"
            onClick={() => setMobilePickerOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD2] bg-white px-3 py-2 text-xs font-semibold text-[#1C1917] shadow-2xs hover:bg-[#FAF8F5] lg:hidden"
          >
            <BookOpen className="h-4 w-4 text-[#C83E37]" />
            {mobilePickerOpen ? 'Ẩn danh sách từ' : 'Chọn từ / nhập chữ'}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('quiz')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD2] bg-white px-3 py-2 text-xs font-semibold text-[#1C1917] shadow-2xs transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
          >
            <ClipboardCheck className="h-4 w-4 text-[#C83E37]" />
            Kiểm tra nhớ chữ
          </button>
        </div>
      </div>

      {/* Main 2-column studio layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[330px_1fr] lg:items-start">
        {/* Left Word Picker Sidebar */}
        <div data-tour="tour-writing-picker" className={mobilePickerOpen ? 'block' : 'hidden lg:block'}>
          <WordPickerSidebar
            selectedWordId={selectedWord?.id ?? null}
            customText={customText}
            initialLevel={initialWord?.level ?? 1}
            onSelectWord={handleSelectWord}
            onSelectCustomText={handleSelectCustomText}
            onClearCustomText={handleClearCustomText}
          />
        </div>

        {/* Right Writing Studio */}
        <div className="min-w-0 space-y-4">
          {/* Active Word Details + Character Tabs Card */}
          <section className="rounded-2xl border border-[#E7E0D6] bg-white p-4 sm:p-5 shadow-xs">
            {customText ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C83E37]/10 px-2.5 py-0.5 text-xs font-semibold text-[#C83E37]">
                      <Sparkles className="h-3 w-3" />
                      Luyện chữ tự nhập
                    </span>
                    {activeWordHanViet && (
                      <span className="rounded-md bg-[#FAF8F5] px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#C83E37] ring-1 ring-[#C83E37]/25">
                        Hán-Việt: {activeWordHanViet}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center gap-3">
                    <h2
                      className="font-kai text-3xl font-bold text-[#1C1917]"
                      lang="zh-Hans"
                    >
                      {customText}
                    </h2>
                    <button
                      type="button"
                      onClick={handleSpeakWord}
                      title="Nghe phát âm"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C83E37] ring-1 ring-[#E5DDD2] transition hover:bg-[#C83E37] hover:text-white"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClearCustomText}
                  className="rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-200/70"
                >
                  Quay lại từ vựng HSK
                </button>
              </div>
            ) : selectedWord ? (
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  {/* Word Hanzi + Pinyin + Hán-Việt + Meaning */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#1C1917] px-2 py-0.5 text-[11px] font-semibold text-white">
                        HSK {selectedWord.level} · Bài {selectedWord.lesson}
                      </span>
                      <span className="rounded-md bg-[#FAF8F5] px-2 py-0.5 text-[11px] font-medium text-stone-600 ring-1 ring-[#E5DDD2]">
                        {selectedWord.pos}
                      </span>
                      {activeWordHanViet && (
                        <span className="rounded-md bg-[#C83E37]/10 px-2 py-0.5 text-[11px] font-bold tracking-wide text-[#C83E37]">
                          Hán-Việt: {activeWordHanViet}
                        </span>
                      )}
                      {wordProgress && wordProgress.writingPracticedCount > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-[#15803D]/10 px-2 py-0.5 text-[11px] font-medium text-[#15803D]">
                          <PenTool className="h-3 w-3" />
                          Đã luyện {wordProgress.writingPracticedCount} lần
                        </span>
                      )}
                    </div>

                    <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h2
                        className="font-kai text-3xl font-bold text-[#1C1917] sm:text-4xl"
                        lang="zh-Hans"
                      >
                        {selectedWord.hanzi}
                      </h2>
                      <span className="text-base font-medium text-[#C83E37]">
                        {selectedWord.pinyin}
                      </span>
                      <button
                        type="button"
                        onClick={handleSpeakWord}
                        title="Phát âm từ này"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C83E37] ring-1 ring-[#E5DDD2] transition hover:bg-[#C83E37] hover:text-white"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-1 text-base font-medium text-[#1C1917]">
                      {selectedWord.meaningVi}
                    </p>
                  </div>

                  {/* One-click Status Controls (Mastered / Learning) */}
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handleMarkLearning}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        wordStatus === 'learning'
                          ? 'border-[#D97706] bg-[#D97706] text-white shadow-2xs'
                          : 'border-[#E5DDD2] bg-[#FAF8F5] text-stone-700 hover:border-[#D97706]/50 hover:text-[#D97706]'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" />
                      Đang học
                    </button>
                    <button
                      type="button"
                      onClick={handleToggleMastered}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                        wordStatus === 'mastered'
                          ? 'border-[#15803D] bg-[#15803D] text-white shadow-2xs'
                          : 'border-[#15803D]/35 bg-[#15803D]/8 text-[#15803D] hover:bg-[#15803D] hover:text-white'
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {wordStatus === 'mastered' ? 'Đã thuộc' : 'Đánh dấu Đã thuộc'}
                    </button>
                  </div>
                </div>

                {/* Example sentence */}
                {selectedWord.example && (
                  <div className="mt-3.5 flex items-start justify-between gap-3 rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 px-3.5 py-2.5">
                    <div className="min-w-0 text-xs leading-relaxed">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <span className="font-semibold text-stone-500">Ví dụ:</span>
                        <span
                          className="font-kai text-sm font-medium text-[#1C1917]"
                          lang="zh-Hans"
                        >
                          {selectedWord.example.hanzi}
                        </span>
                        <span className="text-stone-500">
                          {selectedWord.example.pinyin}
                        </span>
                      </div>
                      <p className="mt-0.5 text-stone-600">
                        {selectedWord.example.meaningVi}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSpeakExample}
                      title="Nghe câu ví dụ"
                      className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-stone-600 ring-1 ring-[#E5DDD2] transition hover:text-[#C83E37]"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ) : null}

            {/* Clickable Character Tabs for Multi-Character Words */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F1ECE4] pt-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-stone-500">
                  Chọn chữ tập viết:
                </span>
                {characters.map((ch, idx) => {
                  const isActive = idx === safeCharIndex;
                  const isPracticed = Boolean(
                    practicedKeys[`${activeSourceKey}:${idx}`],
                  );
                  return (
                    <button
                      key={`${ch}-${idx}`}
                      type="button"
                      onClick={() => setActiveCharIndex(idx)}
                      className={`relative inline-flex h-11 min-w-11 items-center justify-center rounded-xl border px-2.5 text-xl font-semibold transition ${
                        isActive
                          ? 'border-[#C83E37] bg-[#C83E37] text-white shadow-xs'
                          : isPracticed
                            ? 'border-[#15803D]/40 bg-[#15803D]/8 text-[#15803D] hover:border-[#15803D]'
                            : 'border-[#E5DDD2] bg-[#FAF8F5] text-[#1C1917] hover:border-stone-400'
                      }`}
                    >
                      <span className="font-kai leading-none" lang="zh-Hans">
                        {ch}
                      </span>
                      {isPracticed && (
                        <span
                          title="Đã luyện trong phiên này"
                          className={`absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full shadow-2xs ${
                            isActive
                              ? 'bg-white text-[#15803D]'
                              : 'bg-[#15803D] text-white'
                          }`}
                        >
                          <Check className="h-2.5 w-2.5 stroke-[3]" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {characters.length > 1 && (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-stone-400">
                    Chữ {safeCharIndex + 1}/{characters.length}
                  </span>
                  <button
                    type="button"
                    onClick={handlePrevChar}
                    disabled={safeCharIndex === 0}
                    aria-label="Chữ trước"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DDD2] bg-[#FAF8F5] text-stone-700 hover:bg-stone-200/70 disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextChar}
                    disabled={!hasNextChar}
                    aria-label="Chữ tiếp theo"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DDD2] bg-[#FAF8F5] text-stone-700 hover:bg-stone-200/70 disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </section>

          {/* Character Etymology & Hán-Việt Card for Active Character */}
          <div data-tour="tour-writing-info" className="space-y-4">
            <SubViewTransition
              transitionKey={`${activeSourceKey}-${safeCharIndex}`}
              direction={charDirection}
              className="space-y-4"
            >
              <CharEtymologyCard character={activeChar} charInfo={activeCharInfo} />
              {/* Special Polyphone / Polysemy Note Card when applicable */}
              {activeSpecialNotes.length > 0 && (
                <SpecialNotesCard notes={activeSpecialNotes} />
              )}
            </SubViewTransition>
          </div>

          {/* Primary Script Mode Tabs + Compare Toggle */}
          <div
            ref={boardAnchorRef}
            className="flex flex-wrap items-center justify-between gap-2.5 scroll-mt-20"
          >
            <div data-tour="tour-writing-mode" className="inline-flex flex-wrap rounded-2xl border border-[#E7E0D6] bg-white p-1.5 shadow-2xs">
              <button
                type="button"
                onClick={() => setScriptMode('kai')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  scriptMode === 'kai'
                    ? 'bg-[#C83E37] text-white shadow-xs'
                    : 'text-stone-600 hover:bg-[#FAF8F5] hover:text-[#1C1917]'
                }`}
              >
                <PenTool className="h-4 w-4" />
                Khải thư (Chấm nét chuẩn)
              </button>
              <button
                type="button"
                onClick={() => {
                  setScriptMode('xing');
                  setShowCompare(true);
                }}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${
                  scriptMode === 'xing'
                    ? 'bg-[#1C1917] text-white shadow-xs'
                    : 'text-stone-600 hover:bg-[#FAF8F5] hover:text-[#1C1917]'
                }`}
              >
                <Feather className="h-4 w-4" />
                Hành thư (Bút lông thư pháp)
              </button>
            </div>

            {/* Toggle side-by-side comparison */}
            <button
              type="button"
              onClick={() => setShowCompare((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition ${
                showCompare
                  ? 'border-[#C83E37] bg-[#C83E37]/10 text-[#C83E37]'
                  : 'border-[#E7E0D6] bg-white text-stone-700 hover:border-stone-300 hover:bg-[#FAF8F5]'
              }`}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              {showCompare ? 'Ẩn so sánh 2 thể chữ' : 'So sánh 2 thể chữ'}
            </button>
          </div>

          {/* Hành thư Sub-Navigation: Brush Canvas vs Classical Reference Guide */}
          {scriptMode === 'xing' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setXingSubTab('canvas')}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  xingSubTab === 'canvas'
                    ? 'border-[#C83E37] bg-[#C83E37] text-white shadow-2xs'
                    : 'border-[#E7E0D6] bg-white text-stone-700 hover:bg-[#FAF8F5]'
                }`}
              >
                <Feather className="h-3.5 w-3.5" />
                Bảng vẽ bút lông (「{activeChar}」)
              </button>
              <button
                type="button"
                onClick={() => setXingSubTab('guide')}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                  xingSubTab === 'guide'
                    ? 'border-[#1C1917] bg-[#1C1917] text-white shadow-2xs'
                    : 'border-[#E7E0D6] bg-white text-stone-700 hover:bg-[#FAF8F5]'
                }`}
              >
                <Compass className="h-3.5 w-3.5" />
                Cẩm nang Hành thư &amp; Bộ thủ
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    xingSubTab === 'guide'
                      ? 'bg-white/20 text-white'
                      : 'bg-[#C83E37]/10 text-[#C83E37]'
                  }`}
                >
                  16 bộ thủ
                </span>
              </button>
            </div>
          )}

          {/* Active Writing Workspace */}
          <div data-tour="tour-writing-canvas">
            <SubViewTransition
              transitionKey={workspaceKey}
              direction={workspaceDirection}
            >
              {scriptMode === 'kai' ? (
                <KaiWriter
                  character={activeChar}
                  grid={grid}
                  onSelectGrid={setGrid}
                  onCompletePractice={handleCompleteCharacter}
                  hasNextChar={hasNextChar}
                  onNextChar={handleNextChar}
                />
              ) : xingSubTab === 'canvas' ? (
                <XingCanvas
                  character={activeChar}
                  selectedFont={xingFont}
                  onSelectFont={setXingFont}
                  grid={grid}
                  onSelectGrid={setGrid}
                  onCompletePractice={handleCompleteCharacter}
                  hasNextChar={hasNextChar}
                  onNextChar={handleNextChar}
                />
              ) : (
                <XingGuidePanel
                  selectedXingFont={xingFont}
                  onSelectXingFont={setXingFont}
                  onPracticeRadicalChar={handlePracticeRadicalChar}
                />
              )}
            </SubViewTransition>
          </div>

          {/* Style Comparison Panel */}
          <SubViewTransition
            transitionKey={showCompare ? 'compare-open' : 'compare-closed'}
            direction={showCompare ? 'forward' : 'backward'}
          >
            {showCompare && (
              <StyleComparePanel
                character={activeChar}
                selectedXingFont={xingFont}
                onSelectXingFont={setXingFont}
                grid={grid}
              />
            )}
          </SubViewTransition>
        </div>
      </div>
    </div>
  );
}
