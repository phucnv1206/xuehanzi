import { useMemo } from 'react';
import {
  Volume2,
  CheckCircle2,
  Clock,
  PenTool,
} from 'lucide-react';
import type { VocabWord } from '../../types';
import { getSpecialNotesForWord, getWordHanViet } from '../../data';
import { useProgressStore } from '../../store/useProgressStore';
import { speakChinese } from '../../utils/tts';
import SpecialNotesCard from './SpecialNotesCard';

interface RadicalWordCardProps {
  word: VocabWord;
  highlightChar?: string | null;
  onPracticeWriting: (wordId: string) => void;
}

export default function RadicalWordCard({
  word,
  highlightChar,
  onPracticeWriting,
}: RadicalWordCardProps) {
  const { getWordStatus, setWordStatus, toggleMastered } = useProgressStore();
  const status = getWordStatus(word.id);

  const hanViet = useMemo(() => getWordHanViet(word.hanzi), [word.hanzi]);
  const specialNotes = useMemo(
    () => getSpecialNotesForWord(word.hanzi),
    [word.hanzi],
  );

  const handleMarkLearning = () => {
    setWordStatus(word.id, status === 'learning' ? 'new' : 'learning');
  };

  return (
    <article className="rounded-2xl border border-[#E7E0D6] bg-white p-4 shadow-2xs transition hover:border-[#D6CEC2] hover:shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        {/* Left: Word Hanzi, Pinyin, Hán-Việt, Meaning */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-md bg-[#1C1917] px-2 py-0.5 text-[10px] font-semibold text-white">
              HSK {word.level} · Bài {word.lesson}
            </span>
            <span className="rounded-md bg-[#FAF8F5] px-2 py-0.5 text-[10px] font-medium text-stone-600 ring-1 ring-[#E5DDD2]">
              {word.pos}
            </span>
            {hanViet && (
              <span className="rounded-md bg-[#C83E37]/10 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#C83E37]">
                {hanViet}
              </span>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <h4 className="font-kai text-2xl font-bold text-[#1C1917]" lang="zh-Hans">
              {Array.from(word.hanzi).map((ch, idx) => (
                <span
                  key={`${ch}-${idx}`}
                  className={
                    highlightChar && ch === highlightChar
                      ? 'rounded bg-[#C83E37]/12 px-0.5 text-[#C83E37]'
                      : undefined
                  }
                >
                  {ch}
                </span>
              ))}
            </h4>
            <span className="text-sm font-medium text-[#C83E37]">
              {word.pinyin}
            </span>
            <button
              type="button"
              onClick={() => speakChinese(word.hanzi)}
              title="Nghe phát âm"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FAF8F5] text-[#C83E37] ring-1 ring-[#E5DDD2] transition hover:bg-[#C83E37] hover:text-white"
            >
              <Volume2 className="h-3.5 w-3.5" />
            </button>
          </div>

          <p className="mt-1 text-sm font-medium text-[#1C1917]">
            {word.meaningVi}
          </p>

          {word.example && (
            <p className="mt-1.5 text-xs text-stone-500">
              <span className="font-kai text-stone-700" lang="zh-Hans">
                {word.example.hanzi}
              </span>{' '}
              — {word.example.meaningVi}
            </p>
          )}
        </div>

        {/* Right: Actions (Learning / Mastered / Tập viết) */}
        <div className="flex flex-wrap items-center gap-1.5 sm:flex-col sm:items-end">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleMarkLearning}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                status === 'learning'
                  ? 'border-[#D97706] bg-[#D97706] text-white shadow-2xs'
                  : 'border-[#E5DDD2] bg-[#FAF8F5] text-stone-600 hover:border-[#D97706]/50 hover:text-[#D97706]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              Đang học
            </button>
            <button
              type="button"
              onClick={() => toggleMastered(word.id)}
              className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                status === 'mastered'
                  ? 'border-[#15803D] bg-[#15803D] text-white shadow-2xs'
                  : 'border-[#15803D]/35 bg-[#15803D]/8 text-[#15803D] hover:bg-[#15803D] hover:text-white'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Đã thuộc
            </button>
          </div>

          <button
            type="button"
            onClick={() => onPracticeWriting(word.id)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#C83E37]/30 bg-[#C83E37]/[0.06] px-3 py-1.5 text-xs font-semibold text-[#C83E37] transition hover:bg-[#C83E37] hover:text-white"
          >
            <PenTool className="h-3.5 w-3.5" />
            Tập viết
          </button>
        </div>
      </div>

      {/* Đa âm / Đa nghĩa warning callout (compact expandable) */}
      {specialNotes.length > 0 && (
        <SpecialNotesCard notes={specialNotes} compact />
      )}
    </article>
  );
}
