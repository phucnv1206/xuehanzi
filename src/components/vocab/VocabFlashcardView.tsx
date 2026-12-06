import { useCallback, useEffect, useState } from 'react';
import {
  Brain,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  MessageCircle,
  Mic,
  PenTool,
  RotateCw,
  Shuffle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { SrsRating, WordProgress, WordStatus } from '../../types';
import { getSpecialNotesForWord, getWordHanViet } from '../../data';
import { useSettingsStore } from '../../store/useSettingsStore';
import { speakChinese } from '../../utils/tts';
import StatusPills, { StatusBadge } from './StatusPills';
import CharEtymologyPanel from './CharEtymologyPanel';
import SpecialNotesBox, { getSpecialKindLabel } from './SpecialNotesBox';
import type { VocabDisplayItem } from './VocabListView';

interface VocabFlashcardViewProps {
  words: VocabDisplayItem[];
  getWordStatus: (id: string) => WordStatus;
  getWordProgress: (id: string) => WordProgress;
  onStatusChange: (wordId: string, status: WordStatus) => void;
  onRateSrs: (wordId: string, rating: SrsRating) => void;
  onPracticeWriting: (wordId: string) => void;
  onPracticeSpeaking?: (word: VocabDisplayItem) => void;
  srsMode: boolean;
  dueCount: number;
  onToggleSrsMode: () => void;
}

function getSrsPreviewLabels(prog: WordProgress): Record<SrsRating, string> {
  const prevInterval = prog.intervalDays ?? 0;
  const prevEase = prog.easeFactor ?? 2.5;

  const hardDays =
    prevInterval > 0 ? Math.max(1, Math.round(prevInterval * 1.2)) : 1;
  const goodDays =
    prevInterval === 0 ? 3 : Math.max(3, Math.round(prevInterval * prevEase));
  const easyDays =
    prevInterval === 0
      ? 7
      : Math.max(7, Math.round(prevInterval * prevEase * 1.3));

  return {
    again: '1p',
    hard: `${hardDays} ngày`,
    good: `${goodDays} ngày`,
    easy: prevInterval === 0 ? '7+ ngày' : `${easyDays} ngày`,
  };
}

export default function VocabFlashcardView({
  words,
  getWordStatus,
  getWordProgress,
  onStatusChange,
  onRateSrs,
  onPracticeWriting,
  onPracticeSpeaking,
  srsMode,
  dueCount,
  onToggleSrsMode,
}: VocabFlashcardViewProps) {
  const { settings } = useSettingsStore();
  const [deck, setDeck] = useState<VocabDisplayItem[]>(words);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showPinyinOnFront, setShowPinyinOnFront] = useState(false);

  // Sync deck when filter/mode changes
  useEffect(() => {
    setDeck(words);
    setIndex((prev) =>
      words.length === 0 ? 0 : Math.min(prev, words.length - 1),
    );
    setFlipped(false);
  }, [words]);

  const current = deck[index];

  // Auto-play Chinese audio when switching flashcards (if enabled in Settings)
  useEffect(() => {
    if (!settings.autoPlayAudio || !current) return;
    speakChinese(current.hanzi);
  }, [settings.autoPlayAudio, current?.id, current?.hanzi]);

  const [slideDir, setSlideDir] = useState<'next' | 'prev' | null>(null);

  const goPrev = useCallback(() => {
    if (deck.length === 0) return;
    setSlideDir('prev');
    setFlipped(false);
    setIndex((prev) => (prev - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const goNext = useCallback(() => {
    if (deck.length === 0) return;
    setSlideDir('next');
    setFlipped(false);
    setIndex((prev) => (prev + 1) % deck.length);
  }, [deck.length]);

  const shuffleDeck = () => {
    const copy = [...deck];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setSlideDir('next');
    setDeck(copy);
    setIndex(0);
    setFlipped(false);
  };

  const handleRateSrs = (rating: SrsRating) => {
    if (!current) return;
    setSlideDir('next');
    onRateSrs(current.id, rating);
    setFlipped(false);
    if (!srsMode && deck.length > 1) {
      setIndex((prev) => (prev + 1) % deck.length);
    }
  };

  // Keyboard shortcuts: Space to flip, Left/Right arrows to navigate
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* Top Bar with SRS Toggle */}
      <div className="max-w-2xl mx-auto flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSrsMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
              srsMode
                ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                : 'bg-white text-stone-700 border-[#E7E2DA] hover:border-[#C83E37] hover:text-[#C83E37]'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>Ôn tập SRS (Cần ôn hôm nay: {dueCount})</span>
          </button>

          {deck.length > 0 && (
            <span className="text-xs font-semibold text-stone-500">
              Thẻ <span className="text-[#C83E37]">{index + 1}</span> /{' '}
              {deck.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPinyinOnFront((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#E7E2DA] text-stone-700 hover:bg-stone-50 cursor-pointer"
          >
            {showPinyinOnFront ? (
              <>
                <EyeOff className="w-3.5 h-3.5" />
                <span>Ẩn Pinyin</span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>Hiện Pinyin</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={shuffleDeck}
            disabled={deck.length < 2}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#E7E2DA] text-stone-700 hover:bg-stone-50 disabled:opacity-40 cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>Trộn thẻ</span>
          </button>
        </div>
      </div>

      {/* Empty State */}
      {!current ? (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl border border-[#E7E2DA] p-12 text-center space-y-3">
          {srsMode ? (
            <>
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-[#15803D] flex items-center justify-center mx-auto">
                <Sparkles className="w-7 h-7" />
              </div>
              <p className="text-lg font-bold text-[#1C1917]">
                Bạn đã hoàn thành hết thẻ SRS đến hạn hôm nay!
              </p>
              <p className="text-sm text-stone-500 max-w-md mx-auto">
                Đánh dấu thêm từ &ldquo;Đang học&rdquo; hoặc chuyển sang chế độ
                xem tất cả thẻ để tiếp tục học từ mới.
              </p>
              <button
                type="button"
                onClick={onToggleSrsMode}
                className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>Xem tất cả thẻ từ vựng</span>
              </button>
            </>
          ) : (
            <>
              <p className="font-kai text-4xl text-stone-300">卡</p>
              <p className="text-stone-600 font-medium">
                Không có thẻ từ nào trong bộ lọc hiện tại.
              </p>
            </>
          )}
        </div>
      ) : (
        <>
          {/* Flip Card with Side Prev / Next Controls */}
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={goPrev}
              disabled={deck.length < 2}
              title="Thẻ trước (Phím mũi tên ←)"
              aria-label="Thẻ trước"
              className="hidden sm:flex flex-col items-center justify-center gap-1 w-14 h-28 rounded-2xl bg-white hover:bg-red-50/70 border border-[#E7E2DA] hover:border-[#C83E37]/40 text-stone-600 hover:text-[#C83E37] shadow-xs transition-all disabled:opacity-40 cursor-pointer shrink-0"
            >
              <ChevronLeft className="w-6 h-6" />
              <span className="text-[11px] font-semibold">Trước</span>
            </button>

            <div
              key={`${current.id}-${index}`}
              className={`flex-1 max-w-2xl perspective-1000 ${
                slideDir === 'next'
                  ? 'xhz-step-next'
                  : slideDir === 'prev'
                    ? 'xhz-step-prev'
                    : ''
              }`}
            >
            <div
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') setFlipped((f) => !f);
              }}
              className={`relative w-full min-h-[450px] transition-transform duration-500 preserve-3d cursor-pointer ${
                flipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Face */}
              <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border border-[#E7E2DA] shadow-sm p-6 sm:p-8 flex flex-col justify-between">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {current.isDailyLife ? (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                      Đời sống
                      {current.themeNameVi ? ` · ${current.themeNameVi}` : ''} ·
                      ~HSK {current.level}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FAF8F5] text-stone-600 border border-[#E7E2DA]">
                      HSK {current.level} · Bài {current.lesson}
                    </span>
                  )}
                  <div className="flex items-center gap-1.5">
                    {(() => {
                      const notes = getSpecialNotesForWord(current.hanzi);
                      if (notes.length === 0) return null;
                      return (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-violet-50 text-violet-700 border border-violet-200">
                          <Sparkles className="w-3 h-3" />
                          <span>
                            {notes.length === 1
                              ? getSpecialKindLabel(notes[0].kind)
                              : 'Đa âm / Đa nghĩa'}
                          </span>
                        </span>
                      );
                    })()}
                    <StatusBadge status={getWordStatus(current.id)} />
                  </div>
                </div>

                <div className="text-center py-6">
                  <p className="font-kai text-6xl sm:text-7xl font-semibold text-[#1C1917] tracking-wider">
                    {current.hanzi}
                  </p>
                  {showPinyinOnFront && (
                    <p className="text-xl text-[#C83E37] font-medium mt-4">
                      {current.pinyin}
                    </p>
                  )}
                  <div className="mt-6 flex justify-center">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakChinese(current.hanzi);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF8F5] hover:bg-red-50 text-stone-700 hover:text-[#C83E37] border border-[#E7E2DA] text-sm font-medium transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Nghe phát âm</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-stone-400">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Chạm vào thẻ hoặc nhấn Space để lật xem nghĩa</span>
                </div>
              </div>

              {/* Back Face */}
              <div className="absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-3xl border-2 border-[#C83E37]/25 shadow-sm p-5 sm:p-7 flex flex-col justify-between overflow-y-auto">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-kai text-2xl font-semibold text-[#1C1917]">
                      {current.hanzi}
                    </span>
                    <span className="text-base font-medium text-[#C83E37]">
                      {current.pinyin}
                    </span>
                    {getWordHanViet(current.hanzi) && (
                      <span className="text-[11px] font-bold tracking-wide px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200">
                        {getWordHanViet(current.hanzi)}
                      </span>
                    )}
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 font-medium">
                    {current.pos}
                  </span>
                </div>

                <div className="space-y-3 py-3">
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-[#1C1917]">
                      {current.meaningVi}
                    </p>
                  </div>

                  {current.usageNoteVi && (
                    <div className="flex items-start gap-2 px-3 py-2.5 rounded-xl bg-teal-50/80 border border-teal-200/80 text-xs text-teal-950">
                      <MessageCircle className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        <span className="font-semibold text-teal-800">
                          Cách dùng thực tế:{' '}
                        </span>
                        {current.usageNoteVi}
                      </p>
                    </div>
                  )}

                  <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-kai text-lg text-[#1C1917]">
                        {current.example.hanzi}
                      </p>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakChinese(current.example.hanzi, 0.85);
                        }}
                        title="Nghe câu ví dụ"
                        className="shrink-0 p-1.5 rounded-lg text-stone-500 hover:text-[#C83E37] hover:bg-white transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#C83E37] font-medium">
                      {current.example.pinyin}
                    </p>
                    <p className="text-xs text-stone-600">
                      {current.example.meaningVi}
                    </p>
                  </div>

                  {/* Per-character Chiết tự & Bộ thủ + Đa âm / Đa nghĩa */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="space-y-2.5"
                  >
                    <CharEtymologyPanel hanzi={current.hanzi} compact />
                    {(() => {
                      const specialNotes = getSpecialNotesForWord(current.hanzi);
                      if (specialNotes.length === 0) return null;
                      return <SpecialNotesBox notes={specialNotes} compact />;
                    })()}
                  </div>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs text-stone-400 pt-1">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Chạm để lật lại mặt chữ Hán</span>
                </div>
              </div>
            </div>
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={deck.length < 2}
              title="Thẻ tiếp theo (Phím mũi tên →)"
              aria-label="Thẻ tiếp theo"
              className="hidden sm:flex flex-col items-center justify-center gap-1 w-14 h-28 rounded-2xl bg-white hover:bg-red-50/70 border border-[#E7E2DA] hover:border-[#C83E37]/40 text-stone-600 hover:text-[#C83E37] shadow-xs transition-all disabled:opacity-40 cursor-pointer shrink-0"
            >
              <ChevronRight className="w-6 h-6" />
              <span className="text-[11px] font-semibold">Sau</span>
            </button>
          </div>

          {/* SM-2 SRS Rating Bar */}
          {(() => {
            const prog = getWordProgress(current.id);
            const labels = getSrsPreviewLabels(prog);
            return (
              <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#E7E2DA] p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-stone-700 inline-flex items-center gap-1.5">
                    <Brain className="w-3.5 h-3.5 text-[#C83E37]" />
                    <span>Đánh giá mức nhớ (Lặp lại ngắt quãng SRS)</span>
                  </span>
                  <span className="text-[11px] text-stone-400">
                    Tự động lên lịch ôn lại
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => handleRateSrs('again')}
                    className="flex flex-col items-center justify-center py-2 px-2 rounded-xl bg-rose-50 hover:bg-[#C83E37] text-[#C83E37] hover:text-white border border-rose-200 hover:border-[#C83E37] transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-bold">Quên</span>
                    <span className="text-[11px] opacity-80">
                      {labels.again}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRateSrs('hard')}
                    className="flex flex-col items-center justify-center py-2 px-2 rounded-xl bg-amber-50 hover:bg-[#D97706] text-[#B45309] hover:text-white border border-amber-200 hover:border-[#D97706] transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-bold">Khó</span>
                    <span className="text-[11px] opacity-80">
                      {labels.hard}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRateSrs('good')}
                    className="flex flex-col items-center justify-center py-2 px-2 rounded-xl bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white border border-sky-200 hover:border-sky-600 transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-bold">Nhớ</span>
                    <span className="text-[11px] opacity-80">
                      {labels.good}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRateSrs('easy')}
                    className="flex flex-col items-center justify-center py-2 px-2 rounded-xl bg-emerald-50 hover:bg-[#15803D] text-[#15803D] hover:text-white border border-emerald-200 hover:border-[#15803D] transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-bold">Thuộc lòng</span>
                    <span className="text-[11px] opacity-80">
                      {labels.easy}
                    </span>
                  </button>
                </div>
              </div>
            );
          })()}

          {/* Navigation (mobile) + Instant Status Pills + Practice Writing */}
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#E7E2DA] p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex sm:hidden items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#FAF8F5] hover:bg-stone-100 border border-[#E7E2DA] text-sm font-medium text-stone-700 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Trước</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#FAF8F5] hover:bg-stone-100 border border-[#E7E2DA] text-sm font-medium text-stone-700 cursor-pointer"
              >
                <span>Sau</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <StatusPills
              status={getWordStatus(current.id)}
              onChange={(next) => onStatusChange(current.id, next)}
            />

            <div className="flex items-center gap-2">
              {onPracticeSpeaking && (
                <button
                  type="button"
                  onClick={() => onPracticeSpeaking(current)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-[#C83E37] text-[#C83E37] hover:text-white border border-red-200 hover:border-[#C83E37] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>Luyện nói</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onPracticeWriting(current.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Tập viết từ này</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
