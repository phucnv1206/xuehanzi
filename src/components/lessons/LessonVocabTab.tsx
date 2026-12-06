import { Suspense, lazy, useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Mic, PenTool, Volume2 } from 'lucide-react';
import type { AppPage, VocabWord } from '../../types';
import { useProgressStore } from '../../store/useProgressStore';
import { speakChinese, stopSpeaking } from '../../utils/tts';
import StatusPills from '../vocab/StatusPills';

const VocabSpeakingModal = lazy(
  () => import('../vocab/VocabSpeakingModal'),
);

interface LessonVocabTabProps {
  words: VocabWord[];
  onNextStep: () => void;
  onNavigate?: (page: AppPage, wordId?: string) => void;
}

export default function LessonVocabTab({
  words,
  onNextStep,
  onNavigate,
}: LessonVocabTabProps) {
  const { getWordStatus, setWordStatus } = useProgressStore();
  const [speakingWord, setSpeakingWord] = useState<VocabWord | null>(null);

  useEffect(() => {
    setSpeakingWord(null);
  }, [words]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const masteredCount = words.filter(
    (w) => getWordStatus(w.id) === 'mastered',
  ).length;
  const pct =
    words.length > 0 ? Math.round((masteredCount / words.length) * 100) : 0;

  return (
    <div className="space-y-5">
      {/* Step Header & Progress */}
      <div className="bg-white rounded-2xl border border-[#E7E2DA] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 text-[#C83E37] flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-[#1C1917]">
              Từ vựng trọng tâm của bài ({words.length} từ)
            </h2>
            <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
              Nghe phát âm chuẩn, xem ví dụ ngữ cảnh và đánh dấu trạng thái ghi
              nhớ cho từng từ.
            </p>
          </div>
        </div>

        <div className="sm:min-w-[180px] space-y-1.5">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-stone-500">Đã thuộc</span>
            <span className="text-[#15803D]">
              {masteredCount}/{words.length} ({pct}%)
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#F5F1EB] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#15803D] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Word Cards */}
      {words.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E7E2DA] p-8 text-center text-stone-500 text-sm">
          Chưa có từ vựng liên kết cho bài học này.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {words.map((word, idx) => {
            const status = getWordStatus(word.id);
            return (
              <div
                key={word.id}
                className="bg-white rounded-2xl border border-[#E7E2DA] hover:border-stone-300 transition-colors p-4 sm:p-5 flex flex-col justify-between gap-3.5"
              >
                <div className="space-y-3">
                  {/* Top Row: Index + Hanzi + Pinyin + TTS */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-baseline gap-2.5 flex-wrap">
                      <span className="text-xs font-semibold text-stone-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-kai text-2xl sm:text-3xl font-bold text-[#1C1917] leading-none">
                        {word.hanzi}
                      </span>
                      <span className="text-sm font-medium text-[#C83E37]">
                        {word.pinyin}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#F5F1EB] text-stone-600 text-[11px] font-medium">
                        {word.pos}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakChinese(word.hanzi)}
                        title="Nghe phát âm"
                        aria-label={`Phát âm ${word.hanzi}`}
                        className="w-8 h-8 rounded-lg bg-[#F5F1EB] hover:bg-red-50 text-stone-600 hover:text-[#C83E37] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          stopSpeaking();
                          setSpeakingWord(word);
                        }}
                        title="Luyện nói từ này"
                        aria-label={`Luyện nói ${word.hanzi}`}
                        className="inline-flex items-center gap-1 h-8 px-2 rounded-lg bg-red-50/80 hover:bg-[#C83E37] text-[#C83E37] hover:text-white border border-red-200/80 hover:border-[#C83E37] text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        <Mic className="w-3.5 h-3.5" />
                        <span>Luyện nói</span>
                      </button>
                      {onNavigate && (
                        <button
                          type="button"
                          onClick={() => onNavigate('writing', word.id)}
                          title="Luyện viết chữ này"
                          aria-label={`Luyện viết ${word.hanzi}`}
                          className="w-8 h-8 rounded-lg bg-[#F5F1EB] hover:bg-amber-50 text-stone-600 hover:text-amber-700 flex items-center justify-center transition-colors cursor-pointer"
                        >
                          <PenTool className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Meaning */}
                  <p className="text-sm sm:text-base font-semibold text-[#1C1917]">
                    {word.meaningVi}
                  </p>

                  {/* Example */}
                  {word.example && (
                    <div className="rounded-xl bg-[#FAF8F5] border border-[#E7E2DA]/80 px-3 py-2.5 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-[#1C1917] leading-relaxed">
                          {word.example.hanzi}
                        </p>
                        <button
                          type="button"
                          onClick={() => speakChinese(word.example.hanzi)}
                          title="Nghe câu ví dụ"
                          className="p-1 rounded-md text-stone-400 hover:text-[#C83E37] hover:bg-white transition-colors shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-stone-500">
                        {word.example.pinyin}
                      </p>
                      <p className="text-xs text-stone-600 italic">
                        {word.example.meaningVi}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Row: Status Toggle */}
                <div className="pt-2 border-t border-[#E7E2DA]/70 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-stone-400 font-medium">
                    Trạng thái:
                  </span>
                  <StatusPills
                    status={status}
                    onChange={(next) => setWordStatus(word.id, next)}
                    compact
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Next Step CTA */}
      <div className="flex justify-end pt-2">
        <button
          type="button"
          onClick={onNextStep}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-sm font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <span>Tiếp tục: Ngữ pháp trọng điểm</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Lazy-loaded Vocab Speaking Modal */}
      {speakingWord && (
        <Suspense fallback={null}>
          <VocabSpeakingModal
            word={speakingWord}
            onClose={() => setSpeakingWord(null)}
          />
        </Suspense>
      )}
    </div>
  );
}
