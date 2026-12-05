import { useEffect, useMemo, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  Layers,
  PenLine,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { getCharInfo, getSpecialNotesForWord } from '../../data';
import { useProgressStore } from '../../store/useProgressStore';
import {
  getRelatedCompounds,
  getRelatedExamples,
  type DictEntry,
} from '../../utils/dictionary';
import { loadHanziCharData } from '../../utils/hanziLoader';
import { speakChinese } from '../../utils/tts';
import SpecialNotesBox from '../vocab/SpecialNotesBox';
import GridBackground from '../writing/GridBackground';

interface DictionaryDetailPanelProps {
  entry: DictEntry;
  onSelectQuery: (q: string) => void;
  onPracticeWriting?: (wordId: string) => void;
  compact?: boolean;
}

const CJK_CHAR_REGEX = /[\u4e00-\u9fff\u3400-\u4dbf]/;

function getSourceBadge(entry: DictEntry): { label: string; className: string } {
  if (entry.source === 'hsk30') {
    return {
      label: `HSK ${entry.level ?? 1}`,
      className: 'bg-[#C83E37]/10 text-[#C83E37] border-[#C83E37]/25',
    };
  }
  if (entry.source === 'daily-life') {
    return {
      label: entry.themeNameVi ? `Đời sống · ${entry.themeNameVi}` : 'Đời sống',
      className: 'bg-emerald-50 text-[#15803D] border-emerald-200',
    };
  }
  return {
    label: 'Chữ đơn',
    className: 'bg-amber-50 text-[#D97706] border-amber-200',
  };
}

export default function DictionaryDetailPanel({
  entry,
  onSelectQuery,
  onPracticeWriting,
  compact = false,
}: DictionaryDetailPanelProps) {
  const { getWordProgress, setWordStatus } = useProgressStore();

  const wordProgress =
    entry.source !== 'char' ? getWordProgress(entry.id) : undefined;
  const currentStatus = wordProgress?.status ?? 'new';

  const uniqueCjkChars = useMemo(() => {
    const seen = new Set<string>();
    const chars: string[] = [];
    for (const ch of entry.hanzi) {
      if (CJK_CHAR_REGEX.test(ch) && !seen.has(ch)) {
        seen.add(ch);
        chars.push(ch);
      }
    }
    return chars;
  }, [entry.hanzi]);

  const [selectedCharIdx, setSelectedCharIdx] = useState(0);
  const activeChar = uniqueCjkChars[selectedCharIdx] ?? uniqueCjkChars[0] ?? '';

  const [themeTick, setThemeTick] = useState(0);
  const [strokeLoading, setStrokeLoading] = useState(false);
  const [strokeError, setStrokeError] = useState(false);
  const writerContainerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);

  useEffect(() => {
    setSelectedCharIdx(0);
  }, [entry.id, entry.hanzi]);

  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return;
    const observer = new MutationObserver(() => {
      setThemeTick((n) => n + 1);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-custom-dark'],
    });
    return () => observer.disconnect();
  }, []);

  const strokeBoxSize = compact ? 132 : 164;

  // React 19 StrictMode-safe HanziWriter lifecycle
  useEffect(() => {
    const el = writerContainerRef.current;
    if (!el || !activeChar) return;

    let cancelled = false;
    el.innerHTML = '';
    writerRef.current = null;
    setStrokeLoading(true);
    setStrokeError(false);

    const computedStroke =
      typeof window !== 'undefined'
        ? window.getComputedStyle(el).color || '#1C1917'
        : '#1C1917';
    const isDark =
      document.documentElement.getAttribute('data-theme') === 'slate-dark' ||
      document.documentElement.getAttribute('data-theme') === 'midnight-ink' ||
      (document.documentElement.getAttribute('data-theme') === 'custom' &&
        document.documentElement.getAttribute('data-custom-dark') === 'true');

    const writer = HanziWriter.create(el, activeChar, {
      width: strokeBoxSize,
      height: strokeBoxSize,
      padding: 12,
      charDataLoader: (char, onLoad, onError) => {
        loadHanziCharData(
          char,
          (data: unknown) => onLoad(data as Parameters<typeof onLoad>[0]),
          onError,
        );
      },
      showOutline: true,
      showCharacter: true,
      strokeAnimationSpeed: 1.15,
      delayBetweenStrokes: 420,
      strokeColor: computedStroke,
      radicalColor: '#C83E37',
      outlineColor: isDark ? '#3F3F46' : '#D8D1C6',
      onLoadCharDataSuccess: () => {
        if (cancelled) return;
        setStrokeLoading(false);
        setStrokeError(false);
      },
      onLoadCharDataError: () => {
        if (cancelled) return;
        setStrokeLoading(false);
        setStrokeError(true);
      },
    });

    writerRef.current = writer;

    return () => {
      cancelled = true;
      writerRef.current = null;
      el.innerHTML = '';
    };
  }, [activeChar, strokeBoxSize, themeTick]);

  const handleReplayStrokes = () => {
    writerRef.current?.animateCharacter();
  };

  const etymologyChars = useMemo(
    () =>
      uniqueCjkChars
        .map((ch) => getCharInfo(ch))
        .filter((info): info is NonNullable<typeof info> => Boolean(info)),
    [uniqueCjkChars],
  );

  const specialNotes = useMemo(
    () => getSpecialNotesForWord(entry.hanzi),
    [entry.hanzi],
  );

  const examples = useMemo(() => {
    const list: { zh: string; pinyin: string; vi: string; sourceLabel: string }[] =
      [];
    const seen = new Set<string>();

    if (entry.example?.hanzi) {
      seen.add(entry.example.hanzi);
      list.push({
        zh: entry.example.hanzi,
        pinyin: entry.example.pinyin,
        vi: entry.example.meaningVi,
        sourceLabel: entry.source === 'daily-life' ? 'Ví dụ chính' : 'Câu mẫu',
      });
    }

    const extra = getRelatedExamples(entry.hanzi, 4);
    for (const item of extra) {
      if (!seen.has(item.zh)) {
        seen.add(item.zh);
        list.push(item);
      }
    }
    return list;
  }, [entry]);

  const compounds = useMemo(
    () => getRelatedCompounds(entry.hanzi, 12),
    [entry.hanzi],
  );

  const badge = getSourceBadge(entry);

  return (
    <div
      className={`rounded-2xl border border-[#E7E2DA] bg-white shadow-sm ${
        compact ? 'p-4 space-y-4' : 'p-5 sm:p-6 space-y-5'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#EDE8E0]">
        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${badge.className}`}
            >
              {badge.label}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#F5F1EB] text-stone-600 border border-[#E7E2DA]">
              {entry.pos}
            </span>
            {entry.hanViet && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-stone-100 text-stone-700 border border-stone-200">
                Hán-Việt: {entry.hanViet}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-baseline gap-3 pt-1">
            <h2
              className={`font-kai font-bold text-[#1C1917] leading-tight tracking-wide ${
                compact ? 'text-4xl' : 'text-5xl'
              }`}
            >
              {entry.hanzi}
            </h2>
            {entry.pinyin && (
              <span
                className={`font-semibold text-[#C83E37] ${
                  compact ? 'text-base' : 'text-lg'
                }`}
              >
                {entry.pinyin}
              </span>
            )}
          </div>
        </div>

        {/* Speaker Buttons */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => speakChinese(entry.hanzi)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white px-3 py-2 text-xs font-semibold transition-colors cursor-pointer shadow-xs"
            title="Phát âm chuẩn"
          >
            <Volume2 className="w-4 h-4" />
            <span>Nghe</span>
          </button>
          <button
            type="button"
            onClick={() => speakChinese(entry.hanzi, 0.7)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] hover:bg-[#F5F1EB] text-[#1C1917] px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer"
            title="Phát âm chậm 0.7x"
          >
            <Volume2 className="w-3.5 h-3.5 text-[#C83E37]" />
            <span>Chậm 0.7x</span>
          </button>
        </div>
      </div>

      {/* Meaning & Usage Note */}
      <div className="space-y-2.5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-1">
            Nghĩa tiếng Việt
          </p>
          <p
            className={`font-semibold text-[#1C1917] leading-relaxed ${
              compact ? 'text-base' : 'text-lg'
            }`}
          >
            {entry.meaningVi}
          </p>
        </div>

        {entry.usageNoteVi && (
          <div className="rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] px-3.5 py-2.5 text-xs text-stone-700 leading-relaxed">
            <span className="font-semibold text-[#C83E37]">Cách dùng: </span>
            {entry.usageNoteVi}
          </div>
        )}
      </div>

      {/* Progress & Practice Actions */}
      {(entry.source !== 'char' || onPracticeWriting) && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#FAF8F5] border border-[#EDE8E0] px-3.5 py-2.5">
          {entry.source !== 'char' ? (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setWordStatus(
                    entry.id,
                    currentStatus === 'learning' ? 'new' : 'learning',
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  currentStatus === 'learning'
                    ? 'bg-[#D97706] text-white border-[#D97706]'
                    : 'bg-white text-stone-600 border-[#E7E2DA] hover:text-[#1C1917]'
                }`}
              >
                <BookMarked className="w-3.5 h-3.5" />
                <span>Đang học</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setWordStatus(
                    entry.id,
                    currentStatus === 'mastered' ? 'learning' : 'mastered',
                  )
                }
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  currentStatus === 'mastered'
                    ? 'bg-[#15803D] text-white border-[#15803D]'
                    : 'bg-white text-stone-600 border-[#E7E2DA] hover:text-[#1C1917]'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {currentStatus === 'mastered' ? 'Đã thuộc' : 'Đánh dấu thuộc'}
                </span>
              </button>
            </div>
          ) : (
            <div />
          )}

          {onPracticeWriting && entry.source !== 'char' && (
            <button
              type="button"
              onClick={() => onPracticeWriting(entry.id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C83E37]/30 bg-[#C83E37]/10 hover:bg-[#C83E37] text-[#C83E37] hover:text-white px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
            >
              <PenLine className="w-3.5 h-3.5" />
              <span>Luyện viết</span>
            </button>
          )}
        </div>
      )}

      {/* Interactive Kai Stroke Order */}
      {uniqueCjkChars.length > 0 && (
        <div className="rounded-xl border border-[#EDE8E0] bg-[#FAF8F5] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500">
              <Sparkles className="w-3.5 h-3.5 text-[#C83E37]" />
              <span>Thứ tự nét chữ Khải thư</span>
            </div>

            <button
              type="button"
              onClick={handleReplayStrokes}
              disabled={strokeLoading || strokeError}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E7E2DA] bg-white hover:bg-[#F5F1EB] px-2.5 py-1 text-xs font-medium text-[#1C1917] disabled:opacity-40 cursor-pointer transition-colors"
            >
              {strokeLoading ? (
                <RotateCcw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Play className="w-3.5 h-3.5 text-[#C83E37]" />
              )}
              <span>Chạy lại nét</span>
            </button>
          </div>

          {uniqueCjkChars.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {uniqueCjkChars.map((ch, idx) => {
                const isSelected = idx === selectedCharIdx;
                return (
                  <button
                    key={`${ch}-${idx}`}
                    type="button"
                    onClick={() => setSelectedCharIdx(idx)}
                    className={`font-kai min-w-[36px] h-9 px-2.5 rounded-lg border text-lg leading-none transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#C83E37] text-white border-[#C83E37] shadow-xs'
                        : 'bg-white text-[#1C1917] border-[#E7E2DA] hover:border-[#C83E37]'
                    }`}
                  >
                    {ch}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div
              style={{ width: strokeBoxSize, height: strokeBoxSize }}
              className="relative shrink-0 overflow-hidden rounded-xl border border-[#E7E2DA] bg-white shadow-inner"
            >
              <GridBackground grid="mi" />
              <div
                ref={writerContainerRef}
                className="relative z-10 w-full h-full flex items-center justify-center text-[#1C1917]"
              />
              {strokeError && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/90 p-2 text-center">
                  <span className="font-kai text-5xl text-[#1C1917]">
                    {activeChar}
                  </span>
                  <span className="mt-1 text-[10px] text-stone-500">
                    Chưa có dữ liệu nét
                  </span>
                </div>
              )}
            </div>

            <div className="text-xs text-stone-600 space-y-1.5 flex-1">
              <p>
                Đang hiển thị thứ tự nét chuẩn cho chữ{' '}
                <strong className="font-kai text-base text-[#1C1917]">
                  「{activeChar}」
                </strong>
                . Phần nét màu đỏ son đánh dấu bộ thủ chính của chữ.
              </p>
              <p className="text-[11px] text-stone-500">
                Nhấn <strong>Chạy lại nét</strong> để xem hoạt ảnh viết từng nét
                theo chuẩn Khải thư.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Character Etymology */}
      {etymologyChars.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500">
            <Layers className="w-3.5 h-3.5 text-[#C83E37]" />
            <span>Chiết tự & Ghi nhớ Hán-Việt</span>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {etymologyChars.map((info) => (
              <div
                key={info.char}
                className="rounded-xl border border-[#EDE8E0] bg-[#FAF8F5] p-3 flex items-start gap-3"
              >
                <div className="shrink-0 w-11 h-11 rounded-lg border border-[#E7E2DA] bg-white flex items-center justify-center">
                  <span className="font-kai text-2xl text-[#1C1917]">
                    {info.char}
                  </span>
                </div>
                <div className="min-w-0 flex-1 space-y-1 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-[#C83E37]">
                      {info.hanViet}
                    </span>
                    <span className="text-stone-400">·</span>
                    <span className="text-stone-700 font-medium">
                      Bộ: {info.radical}
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500">
                    Cấu tạo: {info.components}
                  </p>
                  <p className="text-stone-700 leading-relaxed">
                    {info.mnemonicVi}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Special Notes (Polyphone / Polysemy) */}
      {specialNotes.length > 0 && (
        <SpecialNotesBox notes={specialNotes} compact={compact} />
      )}

      {/* Example Sentences */}
      {examples.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-500">
            <BookOpen className="w-3.5 h-3.5 text-[#C83E37]" />
            <span>Câu ví dụ thực tế ({examples.length})</span>
          </div>

          <div className="space-y-2">
            {examples.map((ex, idx) => (
              <div
                key={`${ex.zh}-${idx}`}
                className="rounded-xl border border-[#EDE8E0] bg-[#FAF8F5] px-3.5 py-2.5 flex items-start justify-between gap-2.5"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium text-[#1C1917] leading-relaxed">
                      {ex.zh}
                    </p>
                    <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white border border-[#E7E2DA] text-stone-500">
                      {ex.sourceLabel}
                    </span>
                  </div>
                  {ex.pinyin && (
                    <p className="text-xs text-[#C83E37]">{ex.pinyin}</p>
                  )}
                  <p className="text-xs text-stone-600">{ex.vi}</p>
                </div>

                <button
                  type="button"
                  onClick={() => speakChinese(ex.zh)}
                  className="shrink-0 rounded-lg border border-[#E7E2DA] bg-white hover:bg-[#F5F1EB] p-1.5 text-stone-600 hover:text-[#C83E37] transition-colors cursor-pointer"
                  title="Nghe câu ví dụ"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Related Compound Words */}
      {compounds.length > 0 && (
        <div className="space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
            Từ ghép liên quan ({compounds.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {compounds.map((w) => (
              <button
                key={w.id}
                type="button"
                onClick={() => onSelectQuery(w.hanzi)}
                className="group rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] hover:border-[#C83E37] hover:bg-white px-3 py-1.5 text-left transition-all cursor-pointer"
              >
                <div className="flex items-baseline gap-1.5">
                  <span className="font-kai text-base font-bold text-[#1C1917] group-hover:text-[#C83E37]">
                    {w.hanzi}
                  </span>
                  {w.pinyin && (
                    <span className="text-[11px] text-stone-500">
                      {w.pinyin}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-stone-600 line-clamp-1 max-w-[180px]">
                  {w.meaningVi}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
