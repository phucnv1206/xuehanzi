import { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Layers2,
  MessageCircle,
  Mic,
  PenTool,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { VocabWord, WordStatus } from '../../types';
import { getSpecialNotesForWord, getWordHanViet } from '../../data';
import { speakChinese } from '../../utils/tts';
import StatusPills from './StatusPills';
import CharEtymologyPanel from './CharEtymologyPanel';
import SpecialNotesBox, { getSpecialKindLabel } from './SpecialNotesBox';

export interface VocabDisplayItem extends VocabWord {
  isDailyLife?: boolean;
  themeNameVi?: string;
  usageNoteVi?: string;
}

interface VocabListViewProps {
  words: VocabDisplayItem[];
  getWordStatus: (id: string) => WordStatus;
  onStatusChange: (wordId: string, status: WordStatus) => void;
  onPracticeWriting: (wordId: string) => void;
  onPracticeSpeaking?: (word: VocabDisplayItem) => void;
}

const LEVEL_BADGE_COLORS: Record<number, string> = {
  1: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  2: 'bg-sky-50 text-sky-700 border-sky-200',
  3: 'bg-amber-50 text-amber-700 border-amber-200',
  4: 'bg-rose-50 text-[#C83E37] border-rose-200',
};

export default function VocabListView({
  words,
  getWordStatus,
  onStatusChange,
  onPracticeWriting,
  onPracticeSpeaking,
}: VocabListViewProps) {
  const [expandedExamples, setExpandedExamples] = useState<
    Record<string, boolean>
  >({});
  const [expandedEtymology, setExpandedEtymology] = useState<
    Record<string, boolean>
  >({});
  const [expandedSpecial, setExpandedSpecial] = useState<
    Record<string, boolean>
  >({});
  const [page, setPage] = useState(1);
  const pageSize = 30;

  useEffect(() => {
    setPage(1);
    setExpandedExamples({});
    setExpandedEtymology({});
    setExpandedSpecial({});
  }, [words]);

  const totalPages = Math.max(1, Math.ceil(words.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * pageSize;
  const visibleWords = useMemo(
    () => words.slice(startIdx, startIdx + pageSize),
    [words, startIdx, pageSize],
  );

  const goToPage = (nextPage: number) => {
    const clamped = Math.min(Math.max(1, nextPage), totalPages);
    if (clamped === safePage) return;
    setPage(clamped);
    setExpandedExamples({});
    setExpandedEtymology({});
    setExpandedSpecial({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleExample = (id: string) => {
    setExpandedExamples((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleEtymology = (id: string) => {
    setExpandedEtymology((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSpecial = (id: string) => {
    setExpandedSpecial((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  if (words.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-12 text-center">
        <p className="font-kai text-4xl text-stone-300 mb-3">空</p>
        <p className="text-stone-600 font-medium">
          Không tìm thấy từ vựng phù hợp với bộ lọc hiện tại.
        </p>
        <p className="text-sm text-stone-400 mt-1">
          Hãy thử đổi chủ đề, cấp HSK hoặc xoá từ khoá tìm kiếm.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 gap-3">
        {visibleWords.map((word) => {
          const status = getWordStatus(word.id);
          const isExampleOpen = Boolean(expandedExamples[word.id]);
          const isEtymologyOpen = Boolean(expandedEtymology[word.id]);
          const isSpecialOpen = Boolean(expandedSpecial[word.id]);
          const hanViet = getWordHanViet(word.hanzi);
          const specialNotes = getSpecialNotesForWord(word.hanzi);

          const borderAccent =
            status === 'mastered'
              ? 'border-l-4 border-l-[#15803D]'
              : status === 'learning'
                ? 'border-l-4 border-l-[#D97706]'
                : 'border-l-4 border-l-stone-200';

          return (
            <div
              key={word.id}
              className={`bg-white rounded-2xl border border-[#E7E2DA] ${borderAccent} p-4 sm:p-5 transition-shadow hover:shadow-sm`}
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* Left: Hanzi + Pinyin + Hán-Việt + Meaning */}
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => speakChinese(word.hanzi)}
                    title="Nghe phát âm"
                    className="shrink-0 w-10 h-10 rounded-xl bg-[#FAF8F5] hover:bg-red-50 text-stone-600 hover:text-[#C83E37] border border-[#E7E2DA] flex items-center justify-center transition-colors cursor-pointer mt-0.5"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-kai text-3xl font-semibold text-[#1C1917] tracking-wide">
                        {word.hanzi}
                      </span>
                      <span className="text-base font-medium text-[#C83E37]">
                        {word.pinyin}
                      </span>
                      {hanViet && (
                        <span
                          title="Âm Hán-Việt"
                          className="text-[11px] font-bold tracking-wide px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200/80"
                        >
                          {hanViet}
                        </span>
                      )}
                      <span className="text-xs px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 font-medium">
                        {word.pos}
                      </span>

                      {word.isDailyLife ? (
                        <>
                          <span className="text-[11px] px-2 py-0.5 rounded-md border font-semibold bg-teal-50 text-teal-700 border-teal-200">
                            Đời sống{word.themeNameVi ? ` · ${word.themeNameVi}` : ''}
                          </span>
                          <span
                            className={`text-[11px] px-2 py-0.5 rounded-md border font-semibold ${
                              LEVEL_BADGE_COLORS[word.level] ??
                              'bg-stone-50 text-stone-600 border-stone-200'
                            }`}
                          >
                            ~HSK {word.level}
                          </span>
                        </>
                      ) : (
                        <span
                          className={`text-[11px] px-2 py-0.5 rounded-md border font-semibold ${
                            LEVEL_BADGE_COLORS[word.level] ??
                            'bg-stone-50 text-stone-600 border-stone-200'
                          }`}
                        >
                          HSK {word.level} · Bài {word.lesson}
                        </span>
                      )}

                      {specialNotes.length > 0 && (
                        <button
                          type="button"
                          onClick={() => toggleSpecial(word.id)}
                          className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md font-semibold bg-violet-50 hover:bg-violet-100 text-violet-700 border border-violet-200 transition-colors cursor-pointer"
                          title="Xem ghi chú đa âm / đa nghĩa"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>
                            {specialNotes.length === 1
                              ? getSpecialKindLabel(specialNotes[0].kind)
                              : 'Đa âm / Đa nghĩa'}
                          </span>
                        </button>
                      )}
                    </div>

                    <p className="text-[15px] text-[#1C1917] font-medium mt-1.5">
                      {word.meaningVi}
                    </p>

                    {/* Practical real-life spoken nuance */}
                    {word.usageNoteVi && (
                      <div className="mt-2 flex items-start gap-2 px-3 py-2 rounded-xl bg-teal-50/70 border border-teal-200/70 text-xs text-teal-950">
                        <MessageCircle className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                        <p className="leading-relaxed">
                          <span className="font-semibold text-teal-800">
                            Cách dùng thực tế:{' '}
                          </span>
                          {word.usageNoteVi}
                        </p>
                      </div>
                    )}

                    {/* Expandable Triggers: Example + Chiết tự */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                      <button
                        type="button"
                        onClick={() => toggleExample(word.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-[#C83E37] transition-colors cursor-pointer"
                      >
                        {isExampleOpen ? (
                          <>
                            <ChevronUp className="w-3.5 h-3.5" />
                            <span>Ẩn câu ví dụ</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-3.5 h-3.5" />
                            <span>
                              Ví dụ:{' '}
                              <span className="font-kai text-sm text-stone-700">
                                {word.example.hanzi}
                              </span>
                            </span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleEtymology(word.id)}
                        className={`inline-flex items-center gap-1 text-xs font-medium transition-colors cursor-pointer ${
                          isEtymologyOpen
                            ? 'text-[#C83E37]'
                            : 'text-stone-500 hover:text-[#C83E37]'
                        }`}
                      >
                        <Layers2 className="w-3.5 h-3.5" />
                        <span>
                          {isEtymologyOpen
                            ? 'Ẩn chiết tự & bộ thủ'
                            : 'Chiết tự & bộ thủ'}
                        </span>
                      </button>
                    </div>

                    {isExampleOpen && (
                      <div className="mt-2.5 p-3 rounded-xl bg-[#FAF8F5] border border-[#E7E2DA] space-y-1">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-kai text-lg text-[#1C1917]">
                            {word.example.hanzi}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              speakChinese(word.example.hanzi, 0.85)
                            }
                            title="Nghe câu ví dụ"
                            className="shrink-0 p-1.5 rounded-lg text-stone-500 hover:text-[#C83E37] hover:bg-white transition-colors cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#C83E37]/90 font-medium">
                          {word.example.pinyin}
                        </p>
                        <p className="text-sm text-stone-600">
                          {word.example.meaningVi}
                        </p>
                      </div>
                    )}

                    {isEtymologyOpen && (
                      <div className="mt-2.5">
                        <CharEtymologyPanel hanzi={word.hanzi} compact />
                      </div>
                    )}

                    {isSpecialOpen && specialNotes.length > 0 && (
                      <div className="mt-2.5">
                        <SpecialNotesBox notes={specialNotes} compact />
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: Status controls + Practice Speaking & Writing */}
                <div className="flex flex-wrap items-center gap-2 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#F0ECE6]">
                  <StatusPills
                    status={status}
                    onChange={(next) => onStatusChange(word.id, next)}
                    compact
                  />
                  {onPracticeSpeaking && (
                    <button
                      type="button"
                      onClick={() => onPracticeSpeaking(word)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-50/70 hover:bg-[#C83E37] text-[#C83E37] hover:text-white border border-red-200/80 hover:border-[#C83E37] transition-colors cursor-pointer"
                    >
                      <Mic className="w-3.5 h-3.5" />
                      <span>Luyện nói</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onPracticeWriting(word.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#FAF8F5] hover:bg-[#C83E37] text-[#1C1917] hover:text-white border border-[#E7E2DA] hover:border-[#C83E37] transition-colors cursor-pointer"
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Tập viết</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination when list > pageSize */}
      {totalPages > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 px-1">
          <p className="text-xs text-stone-500">
            Hiển thị {startIdx + 1}–{Math.min(startIdx + pageSize, words.length)}{' '}
            trên tổng số {words.length} từ
          </p>
          <div className="flex items-center gap-1.5">
            {totalPages > 2 && (
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => goToPage(1)}
                title="Trang đầu"
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#E7E2DA] text-stone-700 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                «
              </button>
            )}
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => goToPage(safePage - 1)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#E7E2DA] text-stone-700 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Trang trước
            </button>
            <span className="px-2.5 text-xs font-semibold text-stone-700">
              {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => goToPage(safePage + 1)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#E7E2DA] text-stone-700 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              Trang sau
            </button>
            {totalPages > 2 && (
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => goToPage(totalPages)}
                title="Trang cuối"
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white border border-[#E7E2DA] text-stone-700 hover:bg-stone-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                »
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
