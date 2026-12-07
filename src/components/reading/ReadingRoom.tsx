import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Languages,
  Pause,
  PenTool,
  Play,
  Sparkles,
  Square,
  Type,
  Volume2,
} from 'lucide-react';
import type { ReadingPassage, ReadingVocabNote } from '../../types';
import { getWordHanViet, lookupWordByHanzi } from '../../data';
import { useProgressStore } from '../../store/useProgressStore';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import ReadingComprehension from './ReadingComprehension';
import WordLookupCard from './WordLookupCard';
import {
  segmentSentence,
  speakSentenceTracked,
  type TextSegment,
} from './readingHelpers';

const TRAILING_PUNCT_PREFIX_RE = /^([。？！，、；：”’》）]+)/;

interface SentenceRenderUnit {
  vocab?: TextSegment;
  trailingPunct: string;
  plainText?: string;
}

/**
 * Glues leading Chinese closing/trailing punctuation onto the preceding
 * clickable token so punctuation never orphans alone at the start of a line.
 */
function buildSentenceRenderUnits(
  segments: readonly TextSegment[],
): SentenceRenderUnit[] {
  const units: SentenceRenderUnit[] = [];
  for (let i = 0; i < segments.length; i += 1) {
    const seg = segments[i];
    if (seg.type === 'plain') {
      units.push({ trailingPunct: '', plainText: seg.text });
      continue;
    }

    const nextSeg = segments[i + 1];
    if (nextSeg?.type === 'plain') {
      const match = nextSeg.text.match(TRAILING_PUNCT_PREFIX_RE);
      if (match) {
        const trailingPunct = match[1];
        const rest = nextSeg.text.slice(trailingPunct.length);
        i += 1;
        units.push({ vocab: seg, trailingPunct });
        if (rest) {
          units.push({ trailingPunct: '', plainText: rest });
        }
        continue;
      }
    }

    units.push({ vocab: seg, trailingPunct: '' });
  }
  return units;
}

interface ReadingRoomProps {
  passage: ReadingPassage;
  nextPassage: ReadingPassage | null;
  onBack: () => void;
  onSelectPassage: (id: string) => void;
  onPracticeWriting: (wordId: string) => void;
}

type FontSizeOption = 'sm' | 'md' | 'lg';
type PlaybackSpeed = 0.7 | 0.9 | 1.1;

const FONT_SIZE_CLASSES: Record<FontSizeOption, { zh: string; pinyin: string }> = {
  sm: { zh: 'text-xl leading-9', pinyin: 'text-xs' },
  md: { zh: 'text-2xl leading-10', pinyin: 'text-sm' },
  lg: { zh: 'text-3xl leading-[3rem]', pinyin: 'text-base' },
};

const SPEEDS: PlaybackSpeed[] = [0.7, 0.9, 1.1];

export default function ReadingRoom({
  passage,
  nextPassage,
  onBack,
  onSelectPassage,
  onPracticeWriting,
}: ReadingRoomProps) {
  const { isPassageRead, togglePassageRead, getWordStatus, setWordStatus } = useProgressStore();

  const [showPinyin, setShowPinyin] = useState(false);
  const [showAllTranslations, setShowAllTranslations] = useState(false);
  const [revealedSentences, setRevealedSentences] = useState<Set<number>>(() => new Set());
  const [fontSize, setFontSize] = useState<FontSizeOption>('md');
  const [speed, setSpeed] = useState<PlaybackSpeed>(0.9);

  // Audio Read-Along State
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(null);

  // Selected Word Lookup Popup
  const [selectedLookup, setSelectedLookup] = useState<{
    hanzi: string;
    note?: ReadingVocabNote;
  } | null>(null);

  const cancelSpeechRef = useRef<(() => void) | null>(null);
  const isPlayingRef = useRef(false);
  const speedRef = useRef<PlaybackSpeed>(speed);
  speedRef.current = speed;

  const isRead = isPassageRead(passage.id);

  // Pre-segment all sentences once per passage
  const segmentedSentences = useMemo(
    () =>
      passage.sentences.map((s) =>
        buildSentenceRenderUnits(
          segmentSentence(s.zh, passage.keyVocab, lookupWordByHanzi),
        ),
      ),
    [passage.sentences, passage.keyVocab],
  );

  const stopReadAlong = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSentenceIdx(null);
    cancelSpeechRef.current?.();
    cancelSpeechRef.current = null;
    stopSpeaking();
  }, []);

  // Reset room state & stop audio whenever passage changes or unmounts
  useEffect(() => {
    stopReadAlong();
    setRevealedSentences(new Set());
    setSelectedLookup(null);
    return () => {
      stopReadAlong();
    };
  }, [passage.id, stopReadAlong]);

  const playFromIndex = useCallback(
    (startIdx: number) => {
      if (startIdx >= passage.sentences.length) {
        stopReadAlong();
        return;
      }

      isPlayingRef.current = true;
      setIsPlaying(true);
      setIsPaused(false);
      setActiveSentenceIdx(startIdx);

      cancelSpeechRef.current?.();
      cancelSpeechRef.current = speakSentenceTracked(
        passage.sentences[startIdx].zh,
        speedRef.current,
        () => {
          if (!isPlayingRef.current) return;
          if (startIdx + 1 < passage.sentences.length) {
            playFromIndex(startIdx + 1);
          } else {
            stopReadAlong();
          }
        },
        () => {
          stopReadAlong();
        }
      );
    },
    [passage.sentences, stopReadAlong]
  );

  const handleTogglePlayPause = () => {
    if (!isPlaying) {
      playFromIndex(activeSentenceIdx ?? 0);
      return;
    }

    if (isPaused) {
      // Resume from current active sentence
      playFromIndex(activeSentenceIdx ?? 0);
    } else {
      // Pause cleanly by cancelling active utterance while remembering activeSentenceIdx
      isPlayingRef.current = false;
      setIsPaused(true);
      cancelSpeechRef.current?.();
      cancelSpeechRef.current = null;
      stopSpeaking();
    }
  };

  const handleSpeakSingleSentence = (idx: number) => {
    stopReadAlong();
    setActiveSentenceIdx(idx);
    cancelSpeechRef.current = speakSentenceTracked(
      passage.sentences[idx].zh,
      speedRef.current,
      () => {
        setActiveSentenceIdx(null);
      },
      () => {
        setActiveSentenceIdx(null);
      }
    );
  };

  const toggleSentenceTranslation = (idx: number) => {
    setRevealedSentences((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const handleWordClick = (hanzi: string, note?: ReadingVocabNote) => {
    setSelectedLookup({ hanzi, note });
  };

  const handleBack = () => {
    stopReadAlong();
    onBack();
  };

  const handleGoNext = () => {
    if (!nextPassage) return;
    stopReadAlong();
    onSelectPassage(nextPassage.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const fontClasses = FONT_SIZE_CLASSES[fontSize];

  return (
    <div className="space-y-6">
      {/* Top Interactive Reader Toolbar */}
      <div className="sticky top-2 z-20 rounded-2xl border border-[#E7E5E4] bg-white/95 p-3.5 shadow-sm backdrop-blur-sm sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Left: Back + Display Toggles */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-2 text-xs font-bold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Thư viện</span>
            </button>

            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                showPinyin
                  ? 'border-[#C83E37] bg-[#C83E37]/10 text-[#C83E37]'
                  : 'border-[#E7E5E4] bg-[#FAF8F5] text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Languages className="h-3.5 w-3.5" />
              <span>{showPinyin ? 'Ẩn Pinyin' : 'Hiện Pinyin'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAllTranslations((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                showAllTranslations
                  ? 'border-[#15803D] bg-[#15803D]/10 text-[#15803D]'
                  : 'border-[#E7E5E4] bg-[#FAF8F5] text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {showAllTranslations ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5" />
              )}
              <span>{showAllTranslations ? 'Ẩn dịch toàn bài' : 'Hiện dịch toàn bài'}</span>
            </button>

            {/* Font size switcher */}
            <div className="inline-flex items-center rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] p-0.5 text-[11px] font-bold">
              <span className="px-2 text-[#A8A29E]" title="Cỡ chữ">
                <Type className="h-3.5 w-3.5" />
              </span>
              {(
                [
                  { id: 'sm', label: 'Nhỏ' },
                  { id: 'md', label: 'Vừa' },
                  { id: 'lg', label: 'Lớn' },
                ] as { id: FontSizeOption; label: string }[]
              ).map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  onClick={() => setFontSize(sz.id)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1.5 transition ${
                    fontSize === sz.id
                      ? 'bg-white text-[#C83E37] shadow-2xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {sz.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right: TTS Read-Along Player */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlayPause}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#C83E37] px-3.5 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#A9322C]"
            >
              {isPlaying && !isPaused ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" />
                  <span>Tạm dừng</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>{isPaused ? 'Đọc tiếp' : 'Nghe toàn bài'}</span>
                </>
              )}
            </button>

            {(isPlaying || isPaused) && (
              <button
                type="button"
                onClick={stopReadAlong}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-2 text-xs font-bold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                title="Dừng đọc"
              >
                <Square className="h-3 w-3 fill-current" />
                <span>Dừng</span>
              </button>
            )}

            {/* Speed selector */}
            <div className="inline-flex rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] p-0.5 text-[11px] font-bold">
              {SPEEDS.map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpeed(sp)}
                  className={`cursor-pointer rounded-lg px-2 py-1.5 transition ${
                    speed === sp
                      ? 'bg-white text-[#C83E37] shadow-2xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {sp}x
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Reader Grid (Text + Sticky Dictionary Popup on Desktop) */}
      <div
        className={`grid grid-cols-1 gap-6 ${
          selectedLookup ? 'lg:grid-cols-12 lg:items-start' : ''
        }`}
      >
        {/* Left: Passage Card */}
        <article
          className={`rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-8 ${
            selectedLookup ? 'lg:col-span-8' : ''
          }`}
        >
          {/* Passage Title Header */}
          <header className="border-b border-[#F0ECE6] pb-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#C83E37]/10 px-3 py-0.5 text-xs font-bold text-[#C83E37]">
                HSK {passage.level}
              </span>
              <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-0.5 text-xs font-semibold text-[#57534E]">
                {passage.category}
              </span>
              {isRead && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D]/15 px-2.5 py-0.5 text-xs font-bold text-[#15803D]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Đã đọc xong</span>
                </span>
              )}
            </div>

            <h1 className="mt-3 font-kai text-3xl font-bold text-[#1C1917] sm:text-4xl">
              {passage.titleZh}
            </h1>
            {showPinyin && (
              <p className="mt-1 text-sm font-semibold text-[#C83E37]">{passage.titlePinyin}</p>
            )}
            <p className="mt-1.5 text-base font-semibold text-[#57534E]">{passage.titleVi}</p>

            <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#FAF8F5] px-3 py-1.5 text-xs text-[#78716C] border border-[#F0ECE6]">
              <BookOpen className="h-3.5 w-3.5 text-[#C83E37]" />
              <span>
                Chạm vào <span className="border-b-2 border-dotted border-[#C83E37] font-semibold text-[#1C1917]">từ có gạch chấm</span> để mở từ điển nhanh, xem Hán-Việt và đánh dấu Đã thuộc.
              </span>
            </p>
          </header>

          {/* Interactive Sentences */}
          <div className="mt-5 space-y-3.5">
            {passage.sentences.map((sentence, idx) => {
              const isActive = activeSentenceIdx === idx;
              const showTrans = showAllTranslations || revealedSentences.has(idx);
              const segments = segmentedSentences[idx] ?? [];

              return (
                <div
                  key={`${passage.id}-s-${idx}`}
                  className={`group rounded-2xl border p-4 transition-all ${
                    isActive
                      ? 'border-[#C83E37] bg-[#C83E37]/[0.04] ring-2 ring-[#C83E37]/15'
                      : 'border-transparent bg-[#FAF8F5]/55 hover:border-[#EAE4DC] hover:bg-[#FAF8F5]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      {/* Optional Pinyin */}
                      {showPinyin && (
                        <p className={`mb-1 font-medium text-[#C83E37]/90 ${fontClasses.pinyin}`}>
                          {sentence.pinyin}
                        </p>
                      )}

                      {/* Segmented Clickable Chinese Text */}
                      <p className={`font-kai text-[#1C1917] ${fontClasses.zh}`}>
                        {segments.map((unit, unitIdx) => {
                          if (!unit.vocab) {
                            return <span key={unitIdx}>{unit.plainText}</span>;
                          }

                          const seg = unit.vocab;
                          const isSelected = selectedLookup?.hanzi === seg.text;
                          const wordButton = (
                            <button
                              type="button"
                              onClick={() => handleWordClick(seg.text, seg.note)}
                              className={`mx-[1px] inline cursor-pointer rounded-md px-0.5 transition-colors ${
                                isSelected
                                  ? 'bg-[#C83E37] text-white'
                                  : seg.isKeyVocab
                                    ? seg.note?.isDailyLife
                                      ? 'border-b-2 border-dotted border-[#D97706] bg-[#D97706]/[0.07] hover:bg-[#D97706]/20'
                                      : 'border-b-2 border-dotted border-[#C83E37]/70 bg-[#C83E37]/[0.05] hover:bg-[#C83E37]/15'
                                    : 'border-b border-dotted border-[#A8A29E]/60 hover:bg-[#E7E5E4]/60 hover:border-[#C83E37]'
                              }`}
                            >
                              {seg.text}
                            </button>
                          );

                          if (!unit.trailingPunct) {
                            return <span key={unitIdx}>{wordButton}</span>;
                          }

                          return (
                            <span key={unitIdx} className="whitespace-nowrap">
                              {wordButton}
                              <span>{unit.trailingPunct}</span>
                            </span>
                          );
                        })}
                      </p>

                      {/* Vietnamese Translation (Full toggle or Per-sentence peek) */}
                      {showTrans && (
                        <p className="mt-2 border-t border-[#E7E5E4]/80 pt-2 text-sm leading-relaxed text-[#57534E]">
                          {sentence.vi}
                        </p>
                      )}
                    </div>

                    {/* Per-Sentence Mini Action Buttons */}
                    <div className="flex shrink-0 flex-col gap-1.5 sm:flex-row">
                      <button
                        type="button"
                        onClick={() => handleSpeakSingleSentence(idx)}
                        className={`cursor-pointer rounded-lg border p-2 transition ${
                          isActive
                            ? 'border-[#C83E37] bg-[#C83E37] text-white'
                            : 'border-[#E7E5E4] bg-white text-[#78716C] hover:border-[#C83E37]/40 hover:text-[#C83E37]'
                        }`}
                        title="Nghe câu này"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>

                      {!showAllTranslations && (
                        <button
                          type="button"
                          onClick={() => toggleSentenceTranslation(idx)}
                          className={`cursor-pointer rounded-lg border p-2 transition ${
                            revealedSentences.has(idx)
                              ? 'border-[#15803D] bg-[#15803D]/10 text-[#15803D]'
                              : 'border-[#E7E5E4] bg-white text-[#78716C] hover:border-[#15803D]/40 hover:text-[#15803D]'
                          }`}
                          title={
                            revealedSentences.has(idx)
                              ? 'Ẩn dịch câu này'
                              : 'Xem nhanh dịch câu này'
                          }
                        >
                          {revealedSentences.has(idx) ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </article>

        {/* Right: Sticky Quick Dictionary Popup (Desktop) / Bottom Sheet (Mobile) */}
        {selectedLookup && (
          <aside className="fixed inset-x-3 bottom-3 z-30 max-h-[68vh] overflow-y-auto rounded-2xl shadow-2xl lg:sticky lg:inset-auto lg:top-24 lg:z-10 lg:col-span-4 lg:max-h-[calc(100vh-7rem)] lg:shadow-none">
            <WordLookupCard
              hanzi={selectedLookup.hanzi}
              note={selectedLookup.note}
              onClose={() => setSelectedLookup(null)}
              onPracticeWriting={onPracticeWriting}
            />
          </aside>
        )}
      </div>

      {/* Key Vocabulary Highlights Section */}
      {passage.keyVocab.length > 0 && (
        <section className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#1C1917]">
                Từ vựng nổi bật trong bài ({passage.keyVocab.length} từ)
              </h2>
              <p className="text-xs text-[#78716C]">
                Nhấn vào thẻ để xem chiết tự chi tiết hoặc đánh dấu &quot;Đã thuộc&quot; ngay.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {passage.keyVocab.map((kv, idx) => {
              const dict = lookupWordByHanzi(kv.hanzi);
              const wordId = kv.wordId ?? dict?.id;
              const hv = getWordHanViet(kv.hanzi);
              const status = wordId ? getWordStatus(wordId) : 'new';
              const isMastered = status === 'mastered';

              return (
                <div
                  key={`${passage.id}-kv-${idx}`}
                  onClick={() => handleWordClick(kv.hanzi, kv)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleWordClick(kv.hanzi, kv);
                    }
                  }}
                  className="flex cursor-pointer flex-col justify-between rounded-xl border border-[#E7E5E4] bg-[#FAF8F5]/70 p-3.5 transition hover:border-[#C83E37]/50 hover:bg-white"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span className="font-kai text-2xl font-bold text-[#1C1917]">
                          {kv.hanzi}
                        </span>
                        <span className="text-xs font-semibold text-[#C83E37]">{kv.pinyin}</span>
                      </div>

                      {kv.isDailyLife && (
                        <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#D97706]/15 px-2 py-0.5 text-[10px] font-bold text-[#B45309]">
                          <Sparkles className="h-2.5 w-2.5" />
                          <span>Đời sống</span>
                        </span>
                      )}
                    </div>

                    {hv && (
                      <p className="mt-0.5 text-[11px] font-bold tracking-wide text-[#78716C]">
                        {hv}
                      </p>
                    )}

                    <p className="mt-1 text-xs font-medium text-[#1C1917]">{kv.meaningVi}</p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#EAE4DC] pt-2.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakChinese(kv.hanzi);
                        }}
                        className="cursor-pointer rounded-lg border border-[#E7E5E4] bg-white p-1.5 text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                        title="Nghe phát âm"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>

                      {wordId && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onPracticeWriting(wordId);
                          }}
                          className="cursor-pointer rounded-lg border border-[#E7E5E4] bg-white p-1.5 text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                          title="Tập viết từ này"
                        >
                          <PenTool className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {wordId && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setWordStatus(wordId, isMastered ? 'learning' : 'mastered');
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-bold transition ${
                          isMastered
                            ? 'border-[#15803D] bg-[#15803D] text-white'
                            : 'border-[#D6D3D1] bg-white text-[#57534E] hover:border-[#15803D] hover:text-[#15803D]'
                        }`}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        <span>{isMastered ? 'Đã thuộc' : 'Đã thuộc?'}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Comprehension Questions */}
      <ReadingComprehension passageId={passage.id} questions={passage.questions} />

      {/* Bottom Action Bar */}
      <div className="flex flex-col items-stretch justify-between gap-3 rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={() => togglePassageRead(passage.id)}
          className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 px-5 py-3 text-sm font-bold transition ${
            isRead
              ? 'border-[#15803D] bg-[#15803D] text-white shadow-xs hover:bg-[#166534]'
              : 'border-[#15803D] bg-[#15803D]/[0.06] text-[#15803D] hover:bg-[#15803D] hover:text-white'
          }`}
        >
          <CheckCircle2 className="h-5 w-5" />
          <span>{isRead ? 'Đã đọc xong bài này ✓ (tự động lưu)' : 'Đánh dấu đã đọc xong'}</span>
        </button>

        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-4 py-3 text-sm font-semibold text-[#57534E] transition hover:text-[#1C1917]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Về thư viện</span>
          </button>

          {nextPassage && (
            <button
              type="button"
              onClick={handleGoNext}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C83E37] px-5 py-3 text-sm font-bold text-white shadow-xs transition hover:bg-[#A9322C]"
            >
              <span>Bài đọc tiếp theo</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
