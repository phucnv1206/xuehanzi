import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  CheckCheck,
  CheckCircle2,
  Clock,
  Home,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  AppPage,
  HskLevel,
  QuizMode,
  SentenceOrderItem,
  VocabWord,
  WordStatus,
} from '../../types';
import { useProgressStore } from '../../store/useProgressStore';
import { speakChinese } from '../../utils/tts';
import {
  QUIZ_MODE_MAP,
  SUB_MODE_LABELS,
  formatDurationVi,
  type QuizResultItem,
} from './quizHelpers';

interface QuizSummaryProps {
  mode: QuizMode;
  levels: HskLevel[];
  results: QuizResultItem[];
  durationSec: number;
  onRetryWrongVocab: (wrongWords: VocabWord[]) => void;
  onRetryWrongSentences: (wrongItems: SentenceOrderItem[]) => void;
  onNewQuiz: () => void;
  onNavigate: (page: AppPage, wordId?: string) => void;
}

type ReviewFilter = 'all' | 'wrong' | 'correct';

export default function QuizSummary({
  mode,
  levels,
  results,
  durationSec,
  onRetryWrongVocab,
  onRetryWrongSentences,
  onNewQuiz,
  onNavigate,
}: QuizSummaryProps) {
  const { getWordStatus, setWordStatus, bulkSetStatus, addQuizHistory } = useProgressStore();
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [bulkDoneNotice, setBulkDoneNotice] = useState(false);

  const hasRecordedRef = useRef(false);

  const isSentenceOrderSummary = mode === 'sentence-order';

  const total = results.length;
  const score = useMemo(() => results.filter((r) => r.isCorrect).length, [results]);
  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;

  // Record quiz attempt exactly once on completion (StrictMode-safe guard)
  useEffect(() => {
    if (hasRecordedRef.current || total === 0) return;
    hasRecordedRef.current = true;

    const uniqueLevels = Array.from(
      new Set<HskLevel>(
        levels.length > 0
          ? levels
          : results.map((r) => (r.kind === 'vocab' ? r.word.level : r.item.level))
      )
    ).sort((a, b) => a - b);

    addQuizHistory({
      id: `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      mode,
      levels: uniqueLevels,
      score,
      total,
      accuracy,
      timestamp: Date.now(),
      durationSec: Math.max(1, durationSec),
    });
  }, [addQuizHistory, accuracy, durationSec, levels, mode, results, score, total]);

  // Deduplicated lists of correct & wrong vocab words
  const correctWordIds = useMemo(() => {
    const ids = new Set<string>();
    for (const r of results) {
      if (r.kind === 'vocab' && r.isCorrect) ids.add(r.word.id);
    }
    return Array.from(ids);
  }, [results]);

  const wrongWords = useMemo(() => {
    const map = new Map<string, VocabWord>();
    for (const r of results) {
      if (r.kind === 'vocab' && !r.isCorrect) map.set(r.word.id, r.word);
    }
    return Array.from(map.values());
  }, [results]);

  const wrongSentences = useMemo(() => {
    const map = new Map<string, SentenceOrderItem>();
    for (const r of results) {
      if (r.kind === 'sentence-order' && !r.isCorrect) map.set(r.item.id, r.item);
    }
    return Array.from(map.values());
  }, [results]);

  const wrongCount = isSentenceOrderSummary ? wrongSentences.length : wrongWords.length;

  const unmasteredCorrectIds = correctWordIds.filter(
    (id) => getWordStatus(id) !== 'mastered'
  );

  const filteredResults = useMemo(() => {
    if (reviewFilter === 'wrong') return results.filter((r) => !r.isCorrect);
    if (reviewFilter === 'correct') return results.filter((r) => r.isCorrect);
    return results;
  }, [results, reviewFilter]);

  const handleBulkMarkMastered = () => {
    if (correctWordIds.length === 0) return;
    bulkSetStatus(correctWordIds, 'mastered');
    setBulkDoneNotice(true);
  };

  const handleToggleMastered = (wordId: string) => {
    const current: WordStatus = getWordStatus(wordId);
    setWordStatus(wordId, current === 'mastered' ? 'learning' : 'mastered');
  };

  const handleRetryWrong = () => {
    if (isSentenceOrderSummary) {
      if (wrongSentences.length > 0) onRetryWrongSentences(wrongSentences);
    } else if (wrongWords.length > 0) {
      onRetryWrongVocab(wrongWords);
    }
  };

  const performanceTitle =
    accuracy >= 90
      ? 'Xuất sắc! Rất chắc kiến thức!'
      : accuracy >= 70
        ? 'Làm tốt lắm! Tiếp tục phát huy nhé!'
        : accuracy >= 50
          ? 'Khá tốt! Ôn lại thêm vài câu nữa là vững!'
          : 'Đừng nản nhé! Hãy luyện lại các câu vừa sai!';

  const modeMeta = QUIZ_MODE_MAP[mode];

  return (
    <div className="space-y-6">
      {/* Hero Summary Card */}
      <section className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <div className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
            {/* Circular Accuracy Indicator */}
            <div
              className={`flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-4 ${
                accuracy >= 70
                  ? 'border-[#15803D] bg-[#15803D]/[0.06] text-[#15803D]'
                  : accuracy >= 50
                    ? 'border-[#D97706] bg-[#D97706]/[0.08] text-[#B45309]'
                    : 'border-[#C83E37] bg-[#C83E37]/[0.06] text-[#C83E37]'
              }`}
            >
              <span className="text-2xl font-extrabold">{accuracy}%</span>
              <span className="text-[11px] font-semibold">Chính xác</span>
            </div>

            <div>
              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <span className="rounded-full bg-[#C83E37]/10 px-3 py-0.5 text-xs font-bold text-[#C83E37]">
                  {modeMeta.title}
                </span>
                {levels.map((lvl) => (
                  <span
                    key={lvl}
                    className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-medium text-[#57534E]"
                  >
                    HSK {lvl}
                  </span>
                ))}
              </div>
              <h1 className="mt-2 text-2xl font-bold text-[#1C1917]">{performanceTitle}</h1>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-sm text-[#57534E] md:justify-start">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-[#15803D]" />
                  Điểm số: <strong className="text-[#1C1917]">{score} / {total}</strong>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#C83E37]" />
                  Thời gian: <strong className="text-[#1C1917]">{formatDurationVi(durationSec)}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {wrongCount > 0 && (
              <button
                type="button"
                onClick={handleRetryWrong}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#C83E37] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#A9322C]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>
                  Làm lại với các {isSentenceOrderSummary ? 'câu' : 'từ'} sai ({wrongCount})
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={onNewQuiz}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D6D3D1] bg-white px-4 py-2.5 text-sm font-semibold text-[#1C1917] transition hover:border-[#C83E37]/40 hover:bg-[#FAF8F5]"
            >
              <Sparkles className="h-4 w-4 text-[#C83E37]" />
              <span>Làm bài test mới</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('dashboard')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#57534E] transition hover:text-[#1C1917]"
            >
              <Home className="h-4 w-4" />
              <span>Về Tổng quan</span>
            </button>
          </div>
        </div>

        {/* Smart "Xác nhận đã thuộc" Banner (vocab-based modes only) */}
        {!isSentenceOrderSummary && correctWordIds.length > 0 && (
          <div className="mt-6 flex flex-col items-stretch justify-between gap-4 rounded-xl border-2 border-[#15803D]/25 bg-[#15803D]/[0.05] p-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15803D] text-white">
                <CheckCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#1C1917]">
                  Xác nhận từ đã thuộc ({correctWordIds.length} từ trả lời đúng)
                </p>
                <p className="mt-0.5 text-xs text-[#57534E]">
                  {unmasteredCorrectIds.length > 0
                    ? `Còn ${unmasteredCorrectIds.length} từ trả lời đúng chưa ở trạng thái "Đã thuộc". Bạn có thể cập nhật tất cả chỉ với 1 lần nhấn.`
                    : 'Tuyệt vời! Tất cả các từ trả lời đúng trong bài này đều đã được đánh dấu "Đã thuộc" (tự động lưu).'}
                </p>
              </div>
            </div>

            {unmasteredCorrectIds.length > 0 ? (
              <button
                type="button"
                onClick={handleBulkMarkMastered}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#166534]"
              >
                <CheckCheck className="h-4 w-4" />
                <span>Đánh dấu tất cả từ trả lời đúng là Đã thuộc</span>
              </button>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#15803D]/15 px-3.5 py-2 text-xs font-bold text-[#15803D]">
                <CheckCircle2 className="h-4 w-4" />
                <span>{bulkDoneNotice ? 'Đã cập nhật & lưu!' : 'Tất cả đã thuộc'}</span>
              </span>
            )}
          </div>
        )}
      </section>

      {/* Detailed Review List */}
      <section className="rounded-2xl border border-[#E7E5E4] bg-white p-5 shadow-xs sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-[#1C1917]">
              {isSentenceOrderSummary
                ? `Chi tiết các câu sắp xếp (${results.length} câu)`
                : `Chi tiết từng từ đã kiểm tra (${results.length} từ)`}
            </h2>
            <p className="text-xs text-[#78716C]">
              {isSentenceOrderSummary
                ? 'Xem lại đáp án chuẩn, phiên âm, nghĩa tiếng Việt và gợi ý ngữ pháp cho từng câu.'
                : 'Nhấn nút "Đã thuộc" trên từng từ để xác nhận hoặc bỏ chọn (tự động lưu ngay lập tức).'}
            </p>
          </div>

          {wrongCount > 0 && score > 0 && (
            <div className="inline-flex rounded-xl border border-[#E7E5E4] bg-[#FAF8F5] p-1 text-xs font-semibold">
              {(
                [
                  { key: 'all', label: `Tất cả (${results.length})` },
                  { key: 'wrong', label: `Sai (${results.length - score})` },
                  { key: 'correct', label: `Đúng (${score})` },
                ] as { key: ReviewFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setReviewFilter(tab.key)}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 transition ${
                    reviewFilter === tab.key
                      ? 'bg-white text-[#C83E37] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="divide-y divide-[#F0ECE6]">
          {filteredResults.map((entry, idx) => {
            if (entry.kind === 'sentence-order') {
              const sentenceText = entry.item.chunks.join('');
              return (
                <div
                  key={`${entry.item.id}-${idx}`}
                  className="flex flex-col gap-3 py-4 sm:flex-row sm:items-start sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 shrink-0">
                      {entry.isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-[#15803D]" />
                      ) : (
                        <XCircle className="h-5 w-5 text-[#C83E37]" />
                      )}
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-kai text-xl font-bold text-[#1C1917]">
                          {sentenceText}
                        </span>
                        <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-2 py-0.5 text-[11px] font-medium text-[#78716C]">
                          HSK {entry.item.level}
                        </span>
                      </div>

                      <p className="text-xs font-semibold text-[#C83E37]">{entry.item.pinyin}</p>
                      <p className="text-sm text-[#1C1917]">{entry.item.meaningVi}</p>

                      {entry.item.grammarHintVi && (
                        <p className="inline-flex items-center gap-1.5 text-xs text-[#57534E]">
                          <Lightbulb className="h-3.5 w-3.5 shrink-0 text-[#D97706]" />
                          <span>{entry.item.grammarHintVi}</span>
                        </p>
                      )}

                      {!entry.isCorrect && entry.userAnswer && (
                        <p className="text-xs text-[#C83E37]">
                          Bạn đã ghép:{' '}
                          <span className="font-kai text-sm font-medium">{entry.userAnswer}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center pl-8 sm:pl-0">
                    <button
                      type="button"
                      onClick={() => speakChinese(sentenceText)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                      title="Nghe câu chuẩn"
                    >
                      <Volume2 className="h-4 w-4" />
                      <span>Nghe câu</span>
                    </button>
                  </div>
                </div>
              );
            }

            // Vocab-based review row
            const status = getWordStatus(entry.word.id);
            const isMastered = status === 'mastered';

            return (
              <div
                key={`${entry.word.id}-${idx}`}
                className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 shrink-0">
                    {entry.isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-[#15803D]" />
                    ) : (
                      <XCircle className="h-5 w-5 text-[#C83E37]" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-2.5">
                      <span className="font-kai text-2xl font-bold text-[#1C1917]">
                        {entry.word.hanzi}
                      </span>
                      <span className="text-sm font-semibold text-[#C83E37]">
                        {entry.word.pinyin}
                      </span>
                      <span className="rounded-full border border-[#E7E5E4] bg-[#FAF8F5] px-2 py-0.5 text-[11px] font-medium text-[#78716C]">
                        HSK {entry.word.level} ·{' '}
                        {entry.word.lesson > 0 ? `Bài ${entry.word.lesson}` : 'Đời sống'}
                      </span>
                      <span className="rounded-full bg-[#F5F2EC] px-2 py-0.5 text-[11px] text-[#57534E]">
                        {SUB_MODE_LABELS[entry.mode]}
                      </span>
                    </div>

                    <p className="mt-0.5 text-sm text-[#1C1917]">{entry.word.meaningVi}</p>

                    {!entry.isCorrect && entry.userAnswer && (
                      <p className="mt-0.5 text-xs text-[#C83E37]">
                        Trả lời của bạn: <span className="font-medium">{entry.userAnswer}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Right controls: Audio + Per-word Mastered toggle */}
                <div className="flex shrink-0 items-center gap-2 pl-8 sm:pl-0">
                  <button
                    type="button"
                    onClick={() => speakChinese(entry.word.hanzi)}
                    className="cursor-pointer rounded-lg border border-[#E7E5E4] bg-[#FAF8F5] p-2 text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                    title="Nghe phát âm"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleMastered(entry.word.id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                      isMastered
                        ? 'border-[#15803D] bg-[#15803D] text-white hover:bg-[#166534]'
                        : 'border-[#D6D3D1] bg-white text-[#57534E] hover:border-[#15803D] hover:text-[#15803D]'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{isMastered ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
