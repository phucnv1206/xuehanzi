import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Pause,
  Play,
  Repeat1,
  SkipBack,
  SkipForward,
  Square,
  Subtitles,
  Volume2,
} from 'lucide-react';
import { speakChineseTracked, stopSpeaking } from '../../utils/tts';
import {
  getSpeakerStyle,
  type ExtendedListeningTrack,
} from './listeningHelpers';

interface ListeningPodcastPlayerProps {
  track: ExtendedListeningTrack;
  isCompleted: boolean;
  onCompleted: (trackId: string) => void;
  onNextTrack?: () => void;
}

type SubtitleLevel = 'hidden' | 'pinyin' | 'hanzi' | 'full';

const SUBTITLE_LEVELS: {
  id: SubtitleLevel;
  label: string;
  shortDesc: string;
}[] = [
  { id: 'hidden', label: 'Ẩn phụ đề', shortDesc: 'Nghe thuần' },
  { id: 'pinyin', label: 'Chỉ Pinyin', shortDesc: 'Luyện âm điệu' },
  { id: 'hanzi', label: 'Chỉ Hán tự', shortDesc: 'Đọc mặt chữ' },
  { id: 'full', label: 'Đầy đủ', shortDesc: 'Hán + Pinyin + Việt' },
];

const PODCAST_SPEEDS = [0.6, 0.75, 0.85, 1.0, 1.15, 1.25] as const;
const SEQUENTIAL_GAP_MS = 550;
const SHADOWING_LOOP_GAP_MS = 950;

function pickClosestPodcastSpeed(recommended: number): number {
  let best: number = PODCAST_SPEEDS[2];
  let bestDiff = Math.abs(recommended - best);
  for (const s of PODCAST_SPEEDS) {
    const diff = Math.abs(recommended - s);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = s;
    }
  }
  return best;
}

export default function ListeningPodcastPlayer({
  track,
  isCompleted,
  onCompleted,
  onNextTrack,
}: ListeningPodcastPlayerProps) {
  const [speed, setSpeed] = useState<number>(() =>
    pickClosestPodcastSpeed(track.recommendedSpeed),
  );
  const [subtitleLevel, setSubtitleLevel] = useState<SubtitleLevel>('hidden');
  const [loopSentence, setLoopSentence] = useState(false);
  const [peekLineIdx, setPeekLineIdx] = useState<number | null>(null);

  // Playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(0);
  const [shadowingWaiting, setShadowingWaiting] = useState(false);

  const isPlayingRef = useRef(false);
  const speedRef = useRef(speed);
  speedRef.current = speed;
  const loopRef = useRef(loopSentence);
  loopRef.current = loopSentence;
  const cancelSpeechRef = useRef<(() => void) | null>(null);
  const timerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    cancelSpeechRef.current?.();
    cancelSpeechRef.current = null;
  }, []);

  const stopAll = useCallback(() => {
    isPlayingRef.current = false;
    setIsPlaying(false);
    setIsPaused(false);
    setShadowingWaiting(false);
    clearTimers();
    stopSpeaking();
  }, [clearTimers]);

  useEffect(() => {
    stopAll();
    setSpeed(pickClosestPodcastSpeed(track.recommendedSpeed));
    setActiveLineIdx(0);
    setLoopSentence(false);
    setPeekLineIdx(null);
    return () => {
      stopAll();
    };
  }, [track.id, track.recommendedSpeed, stopAll]);

  const playFromIndex = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= track.lines.length) {
        stopAll();
        return;
      }

      isPlayingRef.current = true;
      setIsPlaying(true);
      setIsPaused(false);
      setShadowingWaiting(false);
      setActiveLineIdx(idx);

      clearTimers();
      cancelSpeechRef.current = speakChineseTracked(
        track.lines[idx].zh,
        speedRef.current,
        () => {
          if (!isPlayingRef.current) return;
          if (loopRef.current) {
            setShadowingWaiting(true);
            timerRef.current = window.setTimeout(() => {
              timerRef.current = null;
              if (!isPlayingRef.current) return;
              playFromIndex(idx);
            }, SHADOWING_LOOP_GAP_MS);
            return;
          }

          if (idx + 1 < track.lines.length) {
            timerRef.current = window.setTimeout(() => {
              timerRef.current = null;
              if (!isPlayingRef.current) return;
              playFromIndex(idx + 1);
            }, SEQUENTIAL_GAP_MS);
          } else {
            stopAll();
          }
        },
        () => {
          stopAll();
        },
      );
    },
    [track.lines, clearTimers, stopAll],
  );

  const handleTogglePlayPause = () => {
    if (track.lines.length === 0) return;

    if (!isPlaying) {
      playFromIndex(activeLineIdx);
      return;
    }

    if (isPaused) {
      playFromIndex(activeLineIdx);
    } else {
      isPlayingRef.current = false;
      setIsPaused(true);
      setShadowingWaiting(false);
      clearTimers();
      stopSpeaking();
    }
  };

  const handlePrevLine = () => {
    if (track.lines.length === 0) return;
    const prevIdx = Math.max(0, activeLineIdx - 1);
    playFromIndex(prevIdx);
  };

  const handleNextLine = () => {
    if (track.lines.length === 0) return;
    const nextIdx = Math.min(track.lines.length - 1, activeLineIdx + 1);
    playFromIndex(nextIdx);
  };

  const handleLoopSpecificLine = (idx: number) => {
    setLoopSentence(true);
    loopRef.current = true;
    playFromIndex(idx);
  };

  const currentLine = track.lines[activeLineIdx] ?? null;
  const currentSpeaker = currentLine
    ? getSpeakerStyle(currentLine.speaker)
    : null;
  const progressPct =
    track.lines.length > 0
      ? Math.round(((activeLineIdx + 1) / track.lines.length) * 100)
      : 0;

  return (
    <div className="space-y-5 xhz-panel-fade">
      {/* Podcast Console Card */}
      <div className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#C83E37] px-2.5 py-0.5 text-xs font-bold text-white">
                HSK {track.level}
              </span>
              <span className="rounded-full border border-[#E7E2DA] bg-[#FAF8F5] px-2.5 py-0.5 text-xs font-medium text-[#57534E]">
                {track.sourceBadge}
              </span>
              {loopSentence && (
                <span className="inline-flex items-center gap-1 rounded-full border border-[#D97706]/30 bg-[#D97706]/12 px-2.5 py-0.5 text-xs font-semibold text-[#B45309]">
                  <Repeat1 className="h-3.5 w-3.5" />
                  Đang lặp A–B câu {activeLineIdx + 1} (Shadowing)
                </span>
              )}
            </div>
            <h2 className="mt-2 text-lg font-bold text-[#1C1917] sm:text-xl">
              {track.titleVi}
            </h2>
            <p className="text-xs text-[#78716C]">
              {subtitleLevel === 'hidden'
                ? 'Chế độ Nghe thuần — tập trung bắt nhịp âm thanh & ngữ điệu trước khi bật phụ đề.'
                : `${track.titleZh} · ${track.titlePinyin}`}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onCompleted(track.id)}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              isCompleted
                ? 'border border-[#15803D]/30 bg-[#15803D]/10 text-[#15803D]'
                : 'bg-[#15803D] text-white hover:bg-[#166534]'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isCompleted ? 'Đã hoàn thành bài nghe' : 'Đánh dấu hoàn thành'}
          </button>
        </div>

        {/* Active Spotlight Stage */}
        <div className="mt-4 rounded-2xl border border-[#E7E2DA] bg-[#FAF8F5] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {currentLine && currentSpeaker ? (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold ${currentSpeaker.badgeClass}`}
              >
                <span
                  className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${currentSpeaker.avatarClass}`}
                >
                  {currentSpeaker.shortTag}
                </span>
                {currentLine.speakerLabel}
              </span>
            ) : (
              <span className="text-xs text-[#78716C]">Podcast Audio</span>
            )}

            <span className="text-xs font-semibold text-[#78716C]">
              Câu {activeLineIdx + 1} / {track.lines.length}
              {shadowingWaiting && (
                <span className="ml-2 rounded-full bg-[#D97706]/15 px-2 py-0.5 text-[11px] text-[#B45309]">
                  Nhại giọng theo nào...
                </span>
              )}
            </span>
          </div>

          {/* Active line progressive subtitle display */}
          <div className="my-4 min-h-[84px] flex flex-col items-center justify-center text-center">
            {currentLine ? (
              subtitleLevel === 'hidden' ? (
                <div className="flex flex-col items-center gap-2 text-[#78716C]">
                  <div className="flex items-center gap-1.5">
                    <Headphones
                      className={`h-6 w-6 text-[#C83E37] ${
                        isPlaying && !isPaused ? 'animate-pulse' : ''
                      }`}
                    />
                    <span className="text-sm font-semibold text-[#44403C]">
                      Đang ẩn phụ đề (Nghe thuần)
                    </span>
                  </div>
                  <span className="text-xs">
                    Thử nghe 2–3 lượt trước khi chuyển sang{' '}
                    <strong>Chỉ Pinyin</strong> hoặc <strong>Chỉ Hán tự</strong>
                    .
                  </span>
                </div>
              ) : (
                <div className="space-y-1.5">
                  {(subtitleLevel === 'hanzi' || subtitleLevel === 'full') && (
                    <div className="font-kai text-2xl leading-snug text-[#1C1917] sm:text-3xl">
                      {currentLine.zh}
                    </div>
                  )}
                  {(subtitleLevel === 'pinyin' || subtitleLevel === 'full') && (
                    <div
                      className={`font-medium text-[#C83E37] ${
                        subtitleLevel === 'pinyin' ? 'text-lg sm:text-xl' : 'text-sm'
                      }`}
                    >
                      {currentLine.pinyin}
                    </div>
                  )}
                  {subtitleLevel === 'full' && (
                    <div className="text-sm text-[#57534E]">
                      {currentLine.vi}
                    </div>
                  )}
                </div>
              )
            ) : null}
          </div>

          {/* Progress Bar */}
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E7E2DA]">
            <div
              className="h-full rounded-full bg-[#C83E37] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {/* Transport Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevLine}
                disabled={activeLineIdx <= 0}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E2DA] bg-white text-[#44403C] transition hover:border-[#C83E37]/40 hover:text-[#C83E37] disabled:opacity-40"
                title="Câu trước"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleTogglePlayPause}
                className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#C83E37] text-white shadow-sm transition hover:bg-[#A9322C] active:scale-95"
                title={isPlaying && !isPaused ? 'Tạm dừng' : 'Phát Podcast'}
              >
                {isPlaying && !isPaused ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="ml-0.5 h-5 w-5" />
                )}
              </button>

              <button
                type="button"
                onClick={handleNextLine}
                disabled={activeLineIdx >= track.lines.length - 1}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E2DA] bg-white text-[#44403C] transition hover:border-[#C83E37]/40 hover:text-[#C83E37] disabled:opacity-40"
                title="Câu tiếp theo"
              >
                <SkipForward className="h-4 w-4" />
              </button>

              {isPlaying && (
                <button
                  type="button"
                  onClick={stopAll}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                  title="Dừng phát"
                >
                  <Square className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* A-B Shadowing Loop Toggle */}
            <button
              type="button"
              onClick={() => setLoopSentence((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                loopSentence
                  ? 'border-[#D97706] bg-[#D97706] text-white shadow-xs'
                  : 'border-[#E7E2DA] bg-white text-[#44403C] hover:border-[#D97706]/50 hover:text-[#B45309]'
              }`}
            >
              <Repeat1 className="h-4 w-4" />
              {loopSentence
                ? 'A–B Lặp câu: BẬT (Shadowing)'
                : 'Lặp 1 câu (Shadowing)'}
            </button>

            {/* Speed Selector */}
            <div className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E7E2DA] bg-white p-1">
              {PODCAST_SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSpeed(s)}
                  className={`rounded-lg px-2 py-1 text-xs font-semibold transition ${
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

        {/* 4-Level Progressive Subtitle Selector */}
        <div className="mt-4">
          <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#44403C]">
            <Subtitles className="h-4 w-4 text-[#C83E37]" />
            Mức hiển thị phụ đề (4 cấp độ luyện nghe tăng dần)
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SUBTITLE_LEVELS.map((lvl, idx) => {
              const active = subtitleLevel === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => setSubtitleLevel(lvl.id)}
                  className={`rounded-xl border px-3 py-2 text-left transition ${
                    active
                      ? 'border-[#C83E37] bg-[#C83E37]/8 ring-1 ring-[#C83E37]/25'
                      : 'border-[#E7E2DA] bg-[#FAF8F5] hover:border-[#C83E37]/40'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold ${
                        active ? 'text-[#C83E37]' : 'text-[#1C1917]'
                      }`}
                    >
                      {idx + 1}. {lvl.label}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[#78716C]">
                    {lvl.shortDesc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Interactive Timeline / Click any line to jump & play */}
      <div className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E7E2DA] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#1C1917]">
              Danh sách câu thoại ({track.lines.length} câu)
            </h3>
            <p className="text-xs text-[#78716C]">
              Bấm trực tiếp vào bất kỳ câu nào để nhảy tới và phát ngay từ câu
              đó.
            </p>
          </div>
          {onNextTrack && (
            <button
              type="button"
              onClick={onNextTrack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] px-3 py-1.5 text-xs font-semibold text-[#44403C] hover:border-[#C83E37]/40 hover:text-[#C83E37]"
            >
              Bài tiếp theo
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="mt-3.5 space-y-2">
          {track.lines.map((line, idx) => {
            const isActive = idx === activeLineIdx;
            const style = getSpeakerStyle(line.speaker);
            const isPeeking = peekLineIdx === idx;
            const effectiveMode: SubtitleLevel = isPeeking
              ? 'full'
              : subtitleLevel;

            return (
              <div
                key={idx}
                onClick={() => playFromIndex(idx)}
                className={`group flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 transition ${
                  isActive
                    ? 'border-[#C83E37] bg-[#C83E37]/6 shadow-xs'
                    : 'border-[#E7E2DA] bg-[#FAF8F5] hover:border-[#C83E37]/35 hover:bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="flex flex-col items-center gap-1">
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${style.avatarClass}`}
                      title={line.speakerLabel}
                    >
                      {style.shortTag}
                    </span>
                    <span className="text-[10px] font-semibold text-[#A8A29E]">
                      #{idx + 1}
                    </span>
                  </div>

                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold text-[#78716C]">
                        {line.speakerLabel}
                      </span>
                      {isActive && isPlaying && !isPaused && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#C83E37] px-2 py-0.5 text-[10px] font-bold text-white">
                          Đang phát
                        </span>
                      )}
                    </div>

                    {effectiveMode === 'hidden' ? (
                      <div className="py-1 text-xs italic text-[#A8A29E]">
                        [Phụ đề đang ẩn — bấm câu này để nghe, hoặc bấm biểu
                        tượng con mắt để xem nhanh]
                      </div>
                    ) : (
                      <>
                        {(effectiveMode === 'hanzi' ||
                          effectiveMode === 'full') && (
                          <div className="font-kai text-lg leading-snug text-[#1C1917]">
                            {line.zh}
                          </div>
                        )}
                        {(effectiveMode === 'pinyin' ||
                          effectiveMode === 'full') && (
                          <div className="text-xs font-medium text-[#C83E37]">
                            {line.pinyin}
                          </div>
                        )}
                        {effectiveMode === 'full' && (
                          <div className="text-sm text-[#57534E]">{line.vi}</div>
                        )}
                      </>
                    )}
                  </div>
                </div>

                <div
                  className="flex shrink-0 items-center gap-1.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {subtitleLevel === 'hidden' && (
                    <button
                      type="button"
                      onClick={() =>
                        setPeekLineIdx((curr) => (curr === idx ? null : idx))
                      }
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E7E2DA] bg-white text-[#78716C] hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                      title={isPeeking ? 'Ẩn lại câu này' : 'Xem nhanh câu này'}
                    >
                      {isPeeking ? (
                        <EyeOff className="h-3.5 w-3.5" />
                      ) : (
                        <Eye className="h-3.5 w-3.5" />
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleLoopSpecificLine(idx)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                      loopSentence && isActive
                        ? 'border-[#D97706] bg-[#D97706] text-white'
                        : 'border-[#E7E2DA] bg-white text-[#78716C] hover:border-[#D97706]/50 hover:text-[#B45309]'
                    }`}
                    title="Lặp câu này để Shadowing"
                  >
                    <Repeat1 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => playFromIndex(idx)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition ${
                      isActive && isPlaying && !isPaused
                        ? 'border-[#C83E37] bg-[#C83E37] text-white'
                        : 'border-[#E7E2DA] bg-white text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#C83E37]'
                    }`}
                    title="Phát từ câu này"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
