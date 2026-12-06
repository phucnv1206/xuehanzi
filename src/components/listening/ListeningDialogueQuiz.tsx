import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Lock,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Unlock,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { ListeningMode } from '../../types';
import { speakChinese, speakChineseTracked, stopSpeaking } from '../../utils/tts';
import {
  getSpeakerStyle,
  type ExtendedListeningTrack,
} from './listeningHelpers';

interface ListeningDialogueQuizProps {
  track: ExtendedListeningTrack;
  isCompleted: boolean;
  onCompleted: (trackId: string) => void;
  onSwitchMode?: (mode: ListeningMode) => void;
  onNextTrack?: () => void;
}

const SPEED_OPTIONS = [0.6, 0.75, 0.85, 1.0, 1.2] as const;
const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const LINE_GAP_MS = 550;

function pickClosestSpeed(recommended: number): number {
  let best: number = SPEED_OPTIONS[2];
  let bestDiff = Math.abs(recommended - best);
  for (const s of SPEED_OPTIONS) {
    const diff = Math.abs(recommended - s);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = s;
    }
  }
  return best;
}

export default function ListeningDialogueQuiz({
  track,
  isCompleted,
  onCompleted,
  onSwitchMode,
  onNextTrack,
}: ListeningDialogueQuizProps) {
  const [speed, setSpeed] = useState<number>(() =>
    pickClosestSpeed(track.recommendedSpeed),
  );
  const [freePractice, setFreePractice] = useState(false);
  const [playsUsed, setPlaysUsed] = useState(0);

  // Sequential playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number | null>(null);

  // Quiz & transcript state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {},
  );
  const [submitted, setSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [showPromptZh, setShowPromptZh] = useState(true);

  const isPlayingRef = useRef(false);
  const speedRef = useRef(speed);
  speedRef.current = speed;
  const cancelSpeechRef = useRef<(() => void) | null>(null);
  const gapTimerRef = useRef<number | null>(null);

  const clearPlaybackTimers = useCallback(() => {
    if (gapTimerRef.current !== null) {
      window.clearTimeout(gapTimerRef.current);
      gapTimerRef.current = null;
    }
    cancelSpeechRef.current?.();
    cancelSpeechRef.current = null;
  }, []);

  const stopPlayback = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    setIsPaused(false);
    setActiveLineIdx(null);
    clearPlaybackTimers();
    stopSpeaking();
  }, [clearPlaybackTimers]);

  // Reset all state when track changes or on unmount
  useEffect(() => {
    stopPlayback();
    setSpeed(pickClosestSpeed(track.recommendedSpeed));
    setPlaysUsed(0);
    setSelectedAnswers({});
    setSubmitted(false);
    setShowTranscript(false);
    return () => {
      stopPlayback();
    };
  }, [track.id, track.recommendedSpeed, stopPlayback]);

  const hasReachedPlayLimit =
    !freePractice && !submitted && playsUsed >= track.playLimitHint;

  const playFromIndex = useCallback(
    (startIdx: number) => {
      if (startIdx >= track.lines.length) {
        stopPlayback();
        return;
      }

      isPlayingRef.current = true;
      setIsPlaying(true);
      setIsPaused(false);
      setActiveLineIdx(startIdx);

      clearPlaybackTimers();
      cancelSpeechRef.current = speakChineseTracked(
        track.lines[startIdx].zh,
        speedRef.current,
        () => {
          if (!isPlayingRef.current) return;
          if (startIdx + 1 < track.lines.length) {
            gapTimerRef.current = window.setTimeout(() => {
              gapTimerRef.current = null;
              if (!isPlayingRef.current) return;
              playFromIndex(startIdx + 1);
            }, LINE_GAP_MS);
          } else {
            stopPlayback();
          }
        },
        () => {
          stopPlayback();
        },
      );
    },
    [track.lines, clearPlaybackTimers, stopPlayback],
  );

  const handleTogglePlayPause = () => {
    if (track.lines.length === 0) return;

    if (!isPlaying) {
      if (hasReachedPlayLimit) return;
      setPlaysUsed((prev) => prev + 1);
      playFromIndex(0);
      return;
    }

    if (isPaused) {
      playFromIndex(activeLineIdx ?? 0);
    } else {
      isPlayingRef.current = false;
      setIsPaused(true);
      clearPlaybackTimers();
      stopSpeaking();
    }
  };

  const handleRestartTrack = () => {
    if (track.lines.length === 0) return;
    if (hasReachedPlayLimit && !isPlaying) return;
    if (!isPlaying) {
      setPlaysUsed((prev) => prev + 1);
    }
    playFromIndex(0);
  };

  const handlePlaySingleLine = (idx: number) => {
    stopPlayback();
    setActiveLineIdx(idx);
    cancelSpeechRef.current = speakChineseTracked(
      track.lines[idx].zh,
      speedRef.current,
      () => {
        setActiveLineIdx((curr) => (curr === idx ? null : curr));
      },
      () => {
        setActiveLineIdx((curr) => (curr === idx ? null : curr));
      },
    );
  };

  const answeredCount = useMemo(
    () =>
      track.questions.filter((q) => selectedAnswers[q.id] !== undefined).length,
    [track.questions, selectedAnswers],
  );

  const scoreCount = useMemo(() => {
    if (!submitted) return 0;
    return track.questions.reduce(
      (acc, q) => acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
      0,
    );
  }, [submitted, track.questions, selectedAnswers]);

  const accuracyPct =
    track.questions.length > 0
      ? Math.round((scoreCount / track.questions.length) * 100)
      : 100;

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionIdx,
    }));
  };

  const handleSubmitQuiz = () => {
    if (track.questions.length === 0) return;
    setSubmitted(true);
    setShowTranscript(true);
    onCompleted(track.id);
  };

  const handleRetryQuiz = () => {
    stopPlayback();
    setSelectedAnswers({});
    setSubmitted(false);
    setShowTranscript(false);
    setPlaysUsed(0);
  };

  const activeLine =
    activeLineIdx !== null ? track.lines[activeLineIdx] ?? null : null;
  const activeSpeakerStyle = activeLine
    ? getSpeakerStyle(activeLine.speaker)
    : null;
  const progressPct =
    activeLineIdx !== null && track.lines.length > 0
      ? Math.round(((activeLineIdx + 1) / track.lines.length) * 100)
      : 0;

  const playLimitLabel =
    track.playLimitHint === 2
      ? 'HSK 1–3: Nghe tối đa 2 lần'
      : 'HSK 4–9: Nghe 1 lần chuẩn thi';

  return (
    <div className="space-y-5 xhz-panel-fade">
      {/* Audio Player & Exam Mode Card */}
      <div className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C83E37] px-2.5 py-0.5 text-xs font-bold text-white">
                HSK {track.level}
              </span>
              <span className="rounded-full border border-[#E7E2DA] bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-medium text-[#57534E]">
                {track.category}
              </span>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  freePractice
                    ? 'border border-[#15803D]/25 bg-[#15803D]/10 text-[#15803D]'
                    : 'border border-[#D97706]/30 bg-[#D97706]/10 text-[#B45309]'
                }`}
              >
                {freePractice ? (
                  <>
                    <Unlock className="h-3.5 w-3.5" />
                    Luyện tự do (nghe không giới hạn)
                  </>
                ) : (
                  <>
                    <Lock className="h-3.5 w-3.5" />
                    {playLimitLabel}
                  </>
                )}
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D]/10 px-2.5 py-0.5 text-xs font-semibold text-[#15803D]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Đã hoàn thành
                </span>
              )}
            </div>

            <h2 className="mt-2.5 text-lg font-bold text-[#1C1917] sm:text-xl">
              {track.titleVi}
            </h2>
            <p className="mt-0.5 text-sm text-[#78716C]">{track.summaryVi}</p>
          </div>

          {/* Free practice toggle */}
          <label className="inline-flex cursor-pointer select-none items-center gap-2.5 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#44403C] transition hover:border-[#C83E37]/40">
            <input
              type="checkbox"
              checked={freePractice}
              onChange={(e) => setFreePractice(e.target.checked)}
              className="h-4 w-4 rounded accent-[#C83E37]"
            />
            <span>Chế độ luyện tự do</span>
          </label>
        </div>

        {/* Live Speaker + Progress Bar */}
        <div className="mt-4 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleTogglePlayPause}
                disabled={hasReachedPlayLimit && !isPlaying}
                className={`inline-flex h-12 w-12 items-center justify-center rounded-full shadow-sm transition ${
                  hasReachedPlayLimit && !isPlaying
                    ? 'cursor-not-allowed bg-[#D6D3D1] text-white'
                    : 'bg-[#C83E37] text-white hover:bg-[#A9322C] active:scale-95'
                }`}
                title={
                  isPlaying && !isPaused
                    ? 'Tạm dừng'
                    : hasReachedPlayLimit
                      ? 'Đã hết lượt nghe chuẩn thi — bật Chế độ luyện tự do để nghe thêm'
                      : 'Phát bài nghe'
                }
              >
                {isPlaying && !isPaused ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5" />
                )}
              </button>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  {activeLine && activeSpeakerStyle ? (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${activeSpeakerStyle.badgeClass}`}
                    >
                      <span
                        className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${activeSpeakerStyle.avatarClass}`}
                      >
                        {activeSpeakerStyle.shortTag}
                      </span>
                      {activeLine.speakerLabel}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1917]">
                      <Headphones className="h-4 w-4 text-[#C83E37]" />
                      {hasReachedPlayLimit
                        ? 'Đã dùng hết lượt nghe chuẩn thi'
                        : 'Sẵn sàng phát hội thoại'}
                    </span>
                  )}

                  {isPlaying && !isPaused && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#C83E37]/10 px-2 py-0.5 text-[11px] font-semibold text-[#C83E37]">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#C83E37]" />
                      Đang phát...
                    </span>
                  )}
                  {isPaused && (
                    <span className="rounded-full bg-[#D97706]/15 px-2 py-0.5 text-[11px] font-semibold text-[#B45309]">
                      Đã tạm dừng
                    </span>
                  )}
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-[#78716C]">
                  <span>
                    Câu:{' '}
                    <strong className="text-[#1C1917]">
                      {activeLineIdx !== null ? activeLineIdx + 1 : 0} /{' '}
                      {track.lines.length}
                    </strong>
                  </span>
                  <span>•</span>
                  <span>
                    Lượt nghe:{' '}
                    <strong className="text-[#1C1917]">
                      {freePractice || submitted
                        ? `${playsUsed} (Không giới hạn)`
                        : `${playsUsed} / ${track.playLimitHint}`}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleRestartTrack}
                disabled={hasReachedPlayLimit && !isPlaying}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E2DA] bg-white px-3 py-1.5 text-xs font-semibold text-[#44403C] transition hover:border-[#C83E37]/40 hover:text-[#C83E37] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Nghe từ đầu
              </button>

              {/* Speed pills */}
              <div className="inline-flex items-center gap-1 rounded-lg border border-[#E7E2DA] bg-white p-1">
                {SPEED_OPTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSpeed(s)}
                    className={`rounded-md px-2 py-1 text-xs font-semibold transition ${
                      speed === s
                        ? 'bg-[#C83E37] text-white shadow-xs'
                        : 'text-[#57534E] hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-[#E7E2DA]">
            <div
              className="h-full rounded-full bg-[#C83E37] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {hasReachedPlayLimit && !isPlaying && (
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D97706]/30 bg-[#D97706]/10 px-3 py-2 text-xs text-[#1C1917]">
              <span>
                Bạn đã nghe đủ {track.playLimitHint} lượt theo quy chuẩn HSK{' '}
                {track.level}. Hãy chọn đáp án bên dưới hoặc bật{' '}
                <strong>Chế độ luyện tự do</strong> nếu muốn nghe lại.
              </span>
              <button
                type="button"
                onClick={() => setFreePractice(true)}
                className="rounded-md bg-[#D97706] px-2.5 py-1 font-semibold text-white transition hover:bg-[#B45309]"
              >
                Mở luyện tự do
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Questions Section */}
      {track.questions.length > 0 ? (
        <div className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E2DA] pb-3">
            <div>
              <h3 className="text-base font-bold text-[#1C1917]">
                Câu hỏi nghe hiểu ({track.questions.length} câu)
              </h3>
              <p className="text-xs text-[#78716C]">
                Nghe kỹ hội thoại rồi chọn đáp án đúng nhất. Kịch bản sẽ tự động
                mở sau khi nộp bài.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {track.questions.some((q) => q.promptZh) && (
                <button
                  type="button"
                  onClick={() => setShowPromptZh((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:border-[#C83E37]/40"
                >
                  {showPromptZh ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                  {showPromptZh ? 'Ẩn câu hỏi tiếng Trung' : 'Hiện tiếng Trung'}
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#44403C] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
              >
                <FileText className="h-3.5 w-3.5" />
                {showTranscript ? 'Ẩn kịch bản' : 'Xem kịch bản (Gợi ý)'}
              </button>
            </div>
          </div>

          {/* Score Banner after submit */}
          {submitted && (
            <div
              className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 ${
                accuracyPct >= 70
                  ? 'border-[#15803D]/30 bg-[#15803D]/8'
                  : 'border-[#D97706]/30 bg-[#D97706]/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    accuracyPct >= 70
                      ? 'bg-[#15803D] text-white'
                      : 'bg-[#D97706] text-white'
                  }`}
                >
                  <Award className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-base font-bold text-[#1C1917]">
                    Kết quả: Đúng {scoreCount} / {track.questions.length} câu (
                    {accuracyPct}%)
                  </div>
                  <p className="text-xs text-[#57534E]">
                    {accuracyPct === 100
                      ? 'Xuất sắc! Bạn đã nắm trọn nội dung bài nghe này.'
                      : accuracyPct >= 70
                        ? 'Làm tốt lắm! Xem lại kịch bản bên dưới để củng cố chi tiết.'
                        : 'Đừng lo! Hãy nghe lại từng câu kèm kịch bản song ngữ rồi thử lại nhé.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleRetryQuiz}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E2DA] bg-white px-3.5 py-2 text-xs font-semibold text-[#44403C] hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Làm lại
                </button>
                {onNextTrack && (
                  <button
                    type="button"
                    onClick={onNextTrack}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#C83E37] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#A9322C]"
                  >
                    Bài nghe tiếp theo
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Question Cards */}
          <div className="mt-4 space-y-4">
            {track.questions.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              const isRight = submitted && chosen === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#C83E37]/12 text-xs font-bold text-[#C83E37]">
                          {qIdx + 1}
                        </span>
                        <span className="text-sm font-bold text-[#1C1917]">
                          {q.promptVi}
                        </span>
                      </div>
                      {showPromptZh && q.promptZh && (
                        <div className="pl-8">
                          <div className="font-kai text-base text-[#1C1917]">
                            {q.promptZh}
                          </div>
                          {q.promptPinyin && (
                            <div className="text-xs text-[#78716C]">
                              {q.promptPinyin}
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {q.promptZh && (
                      <button
                        type="button"
                        onClick={() => speakChinese(q.promptZh, speed)}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#E7E2DA] bg-white text-[#57534E] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                        title="Nghe câu hỏi bằng tiếng Trung"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrectOption = optIdx === q.correctIndex;

                      let btnStyle =
                        'border-[#E7E2DA] bg-white text-[#1C1917] hover:border-[#C83E37]/50 hover:bg-[#C83E37]/6';
                      if (!submitted && isSelected) {
                        btnStyle =
                          'border-[#C83E37] bg-[#C83E37]/10 text-[#1C1917] ring-1 ring-[#C83E37]/30';
                      } else if (submitted && isCorrectOption) {
                        btnStyle =
                          'border-[#15803D] bg-[#15803D]/12 text-[#1C1917]';
                      } else if (submitted && isSelected && !isCorrectOption) {
                        btnStyle =
                          'border-[#DC2626] bg-[#DC2626]/12 text-[#1C1917]';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={submitted}
                          onClick={() => handleSelectOption(q.id, optIdx)}
                          className={`flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm transition ${btnStyle}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                                submitted && isCorrectOption
                                  ? 'bg-[#15803D] text-white'
                                  : submitted && isSelected && !isCorrectOption
                                    ? 'bg-[#DC2626] text-white'
                                    : isSelected
                                      ? 'bg-[#C83E37] text-white'
                                      : 'bg-[#F5F2EC] text-[#57534E]'
                              }`}
                            >
                              {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                            </span>
                            <span className="font-medium">{opt}</span>
                          </div>

                          {submitted && isCorrectOption && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803D]" />
                          )}
                          {submitted && isSelected && !isCorrectOption && (
                            <XCircle className="h-4 w-4 shrink-0 text-[#DC2626]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {submitted && (
                    <div
                      className={`mt-3 rounded-lg border px-3 py-2 text-xs text-[#1C1917] ${
                        isRight
                          ? 'border-[#15803D]/30 bg-[#15803D]/10'
                          : 'border-[#D97706]/30 bg-[#D97706]/10'
                      }`}
                    >
                      <span className="font-bold">Giải thích: </span>
                      {q.explanationVi}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Submit button bar */}
          {!submitted && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E2DA] pt-4">
              <span className="text-xs font-medium text-[#78716C]">
                Đã chọn{' '}
                <strong className="text-[#1C1917]">
                  {answeredCount} / {track.questions.length}
                </strong>{' '}
                câu hỏi
              </span>
              <button
                type="button"
                onClick={handleSubmitQuiz}
                disabled={answeredCount < track.questions.length}
                className="inline-flex items-center gap-2 rounded-xl bg-[#C83E37] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#A9322C] disabled:cursor-not-allowed disabled:bg-[#D6D3D1]"
              >
                <ShieldCheck className="h-4 w-4" />
                Nộp bài & Xem kịch bản
              </button>
            </div>
          )}
        </div>
      ) : (
        /* Graceful fallback for Course Dialogue tracks that have no listening MCQs */
        <div className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D97706]/12 text-[#D97706]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1C1917]">
                  Hội thoại bài khóa mở rộng (Chưa có câu hỏi trắc nghiệm)
                </h3>
                <p className="mt-0.5 text-xs text-[#78716C]">
                  Bạn có thể nghe hội thoại ở trên, mở kịch bản song ngữ, hoặc
                  chuyển ngay sang <strong>Nghe chép chính tả</strong> và{' '}
                  <strong>Podcast & Shadowing</strong> để luyện sâu hơn!
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowTranscript((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#44403C] hover:border-[#C83E37]/40 hover:text-[#C83E37]"
              >
                <FileText className="h-3.5 w-3.5" />
                {showTranscript ? 'Ẩn kịch bản' : 'Xem kịch bản'}
              </button>
              {onSwitchMode && (
                <>
                  <button
                    type="button"
                    onClick={() => onSwitchMode('dictation')}
                    className="rounded-xl bg-[#C83E37] px-3 py-2 text-xs font-semibold text-white hover:bg-[#A9322C]"
                  >
                    Luyện Nghe chép
                  </button>
                  <button
                    type="button"
                    onClick={() => onSwitchMode('podcast')}
                    className="rounded-xl border border-[#C83E37]/30 bg-[#C83E37]/8 px-3 py-2 text-xs font-semibold text-[#C83E37] hover:bg-[#C83E37]/15"
                  >
                    Mở Podcast & Shadowing
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => onCompleted(track.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition ${
                  isCompleted
                    ? 'bg-[#15803D]/12 text-[#15803D]'
                    : 'bg-[#15803D] text-white hover:bg-[#166534]'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {isCompleted ? 'Đã hoàn thành' : 'Đánh dấu hoàn thành'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bilingual Transcript Panel (hidden by default during quiz, auto-revealed on submit) */}
      {showTranscript && (
        <div className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-xs xhz-panel-fade">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E2DA] pb-3">
            <div>
              <h3 className="text-base font-bold text-[#1C1917]">
                Kịch bản song ngữ ({track.titleZh})
              </h3>
              <p className="text-xs text-[#78716C]">
                {track.titlePinyin} · Bấm biểu tượng loa ở từng dòng để nghe lại
                từng câu.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTranscript(false)}
              className="rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-2.5 py-1 text-xs font-semibold text-[#57534E] hover:text-[#1C1917]"
            >
              Thu gọn
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            {track.lines.map((line, idx) => {
              const style = getSpeakerStyle(line.speaker);
              const isLineActive = activeLineIdx === idx;
              return (
                <div
                  key={idx}
                  className={`flex items-start justify-between gap-3 rounded-xl border p-3.5 transition ${
                    isLineActive
                      ? 'border-[#C83E37] bg-[#C83E37]/6 shadow-xs'
                      : 'border-[#E7E2DA] bg-[#FAF8F5]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${style.avatarClass}`}
                      title={line.speakerLabel}
                    >
                      {style.shortTag}
                    </span>
                    <div className="space-y-0.5">
                      <div className="text-[11px] font-semibold text-[#78716C]">
                        {line.speakerLabel}
                      </div>
                      <div className="font-kai text-lg leading-snug text-[#1C1917]">
                        {line.zh}
                      </div>
                      <div className="text-xs font-medium text-[#C83E37]">
                        {line.pinyin}
                      </div>
                      <div className="text-sm text-[#57534E]">{line.vi}</div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlaySingleLine(idx)}
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition ${
                      isLineActive
                        ? 'border-[#C83E37] bg-[#C83E37] text-white'
                        : 'border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#C83E37]'
                    }`}
                    title="Nghe lại câu này"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
