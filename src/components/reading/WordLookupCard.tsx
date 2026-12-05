import { useMemo } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  PenTool,
  Sparkles,
  Turtle,
  Volume2,
  X,
} from 'lucide-react';
import type { ReadingVocabNote, WordStatus } from '../../types';
import {
  getCharInfo,
  getSpecialNotesForWord,
  getWordHanViet,
  lookupWordByHanzi,
} from '../../data';
import { useProgressStore } from '../../store/useProgressStore';
import { speakChinese } from '../../utils/tts';

interface WordLookupCardProps {
  hanzi: string;
  note?: ReadingVocabNote;
  onClose: () => void;
  onPracticeWriting: (wordId: string) => void;
}

const CJK_REGEX = /[\u4e00-\u9fff]/g;

export default function WordLookupCard({
  hanzi,
  note,
  onClose,
  onPracticeWriting,
}: WordLookupCardProps) {
  const { getWordStatus, setWordStatus } = useProgressStore();

  const dictEntry = useMemo(() => lookupWordByHanzi(hanzi), [hanzi]);
  const hanViet = useMemo(() => getWordHanViet(hanzi), [hanzi]);
  const specialNotes = useMemo(() => getSpecialNotesForWord(hanzi), [hanzi]);

  const charDetails = useMemo(() => {
    const chars = Array.from(new Set(hanzi.match(CJK_REGEX) ?? []));
    return chars
      .map((ch) => getCharInfo(ch))
      .filter((info): info is NonNullable<typeof info> => Boolean(info));
  }, [hanzi]);

  const resolvedWordId = note?.wordId ?? dictEntry?.id;
  const resolvedPinyin = note?.pinyin || dictEntry?.pinyin || '';
  const resolvedMeaning = note?.meaningVi || dictEntry?.meaningVi || '';
  const isDailyLife = Boolean(note?.isDailyLife || dictEntry?.isDailyLife);
  const usageNoteVi = dictEntry?.usageNoteVi;

  const status: WordStatus = resolvedWordId ? getWordStatus(resolvedWordId) : 'new';

  const handleSetStatus = (next: WordStatus) => {
    if (!resolvedWordId) return;
    setWordStatus(resolvedWordId, status === next ? 'new' : next);
  };

  return (
    <div className="rounded-2xl border-2 border-[#C83E37]/25 bg-white p-5 shadow-md">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-kai text-3xl font-bold text-[#1C1917]">{hanzi}</span>
            {hanViet && (
              <span className="rounded-md bg-[#FAF8F5] px-2 py-0.5 text-xs font-bold tracking-wide text-[#78716C] border border-[#E7E5E4]">
                {hanViet}
              </span>
            )}
          </div>

          {resolvedPinyin && (
            <p className="mt-1 text-base font-semibold text-[#C83E37]">{resolvedPinyin}</p>
          )}

          <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
            {dictEntry && (
              <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#57534E]">
                HSK {dictEntry.level} · {dictEntry.pos}
              </span>
            )}
            {isDailyLife && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#D97706]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#B45309]">
                <Sparkles className="h-3 w-3" />
                <span>Đời sống</span>
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-lg p-1.5 text-[#78716C] transition hover:bg-[#FAF8F5] hover:text-[#1C1917]"
          title="Đóng từ điển nhanh"
        >
          <X className="h-4.5 w-4.5" />
        </button>
      </div>

      {/* Meaning */}
      {resolvedMeaning && (
        <div className="mt-3.5 rounded-xl border border-[#F0ECE6] bg-[#FAF8F5] p-3">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#78716C]">
            Nghĩa tiếng Việt
          </p>
          <p className="mt-1 text-sm font-semibold text-[#1C1917]">{resolvedMeaning}</p>
        </div>
      )}

      {/* Daily-life Usage Note */}
      {usageNoteVi && (
        <div className="mt-3 rounded-xl border border-[#D97706]/25 bg-[#FFFBF5] p-3">
          <p className="text-xs font-bold text-[#B45309]">Cách dùng thực tế</p>
          <p className="mt-1 text-xs leading-relaxed text-[#57534E]">{usageNoteVi}</p>
        </div>
      )}

      {/* Audio + Mastery + Practice Writing Actions */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => speakChinese(hanzi)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#C83E37] px-3.5 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-[#A9322C]"
        >
          <Volume2 className="h-3.5 w-3.5" />
          <span>Nghe từ</span>
        </button>

        <button
          type="button"
          onClick={() => speakChinese(hanzi, 0.7)}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-2 text-xs font-semibold text-[#57534E] transition hover:border-[#D97706]/50 hover:text-[#B45309]"
          title="Nghe chậm 0.7x"
        >
          <Turtle className="h-3.5 w-3.5" />
          <span>0.7x</span>
        </button>

        {resolvedWordId && (
          <>
            <button
              type="button"
              onClick={() => handleSetStatus('mastered')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                status === 'mastered'
                  ? 'border-[#15803D] bg-[#15803D] text-white'
                  : 'border-[#D6D3D1] bg-white text-[#57534E] hover:border-[#15803D] hover:text-[#15803D]'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Đã thuộc</span>
            </button>

            <button
              type="button"
              onClick={() => handleSetStatus('learning')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3 py-2 text-xs font-bold transition ${
                status === 'learning'
                  ? 'border-[#D97706] bg-[#D97706] text-white'
                  : 'border-[#D6D3D1] bg-white text-[#57534E] hover:border-[#D97706] hover:text-[#B45309]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Đang học</span>
            </button>

            <button
              type="button"
              onClick={() => onPracticeWriting(resolvedWordId)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#1C1917] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
            >
              <PenTool className="h-3.5 w-3.5" />
              <span>Tập viết</span>
            </button>
          </>
        )}
      </div>

      {/* Special Polyphone / Polysemy Notes */}
      {specialNotes.length > 0 && (
        <div className="mt-4 space-y-2 border-t border-[#F0ECE6] pt-3.5">
          {specialNotes.map((sn) => (
            <div
              key={sn.key}
              className="rounded-xl border border-[#C83E37]/20 bg-[#C83E37]/[0.04] p-3"
            >
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#C83E37]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{sn.titleVi}</span>
              </div>
              <ul className="mt-1.5 space-y-1 text-xs text-[#1C1917]">
                {sn.readings.map((r, idx) => (
                  <li key={idx}>
                    <span className="font-bold text-[#C83E37]">{r.pinyin}</span>: {r.meaningVi}
                  </li>
                ))}
              </ul>
              <p className="mt-1.5 text-[11px] text-[#57534E]">
                <strong>Mẹo nhớ:</strong> {sn.tipVi}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Character Radical / Chiết tự breakdown */}
      {charDetails.length > 0 && (
        <div className="mt-4 space-y-2 border-t border-[#F0ECE6] pt-3.5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#78716C]">
            Chiết tự &amp; Bộ thủ
          </p>
          <div className="space-y-2">
            {charDetails.map((info) => (
              <div
                key={info.char}
                className="rounded-xl border border-[#F0ECE6] bg-[#FAF8F5] px-3 py-2 text-xs"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-kai text-lg font-bold text-[#1C1917]">{info.char}</span>
                  <span className="font-bold text-[#C83E37]">{info.hanViet}</span>
                  <span className="text-[#78716C]">· Bộ {info.radical}</span>
                  <span className="text-[#78716C]">({info.components})</span>
                </div>
                <p className="mt-0.5 text-[11px] leading-relaxed text-[#57534E]">
                  {info.mnemonicVi}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
