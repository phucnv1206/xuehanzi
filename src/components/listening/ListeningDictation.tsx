import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  Keyboard,
  LayoutGrid,
  Lightbulb,
  RotateCcw,
  Snail,
  Sparkles,
  Trash2,
  Volume2,
  XCircle,
} from 'lucide-react';
import { speakChineseTracked, stopSpeaking } from '../../utils/tts';
import {
  checkTypedDictation,
  getSpeakerStyle,
  normalizeHanziForDictation,
  segmentForWordBank,
  shuffleChunks,
  type DictationCheckResult,
  type ExtendedListeningTrack,
} from './listeningHelpers';

interface ListeningDictationProps {
  track: ExtendedListeningTrack;
  isCompleted: boolean;
  onCompleted: (trackId: string) => void;
  onNextTrack?: () => void;
}

type DictationSubMode = 'word-bank' | 'typing';

interface BankChip {
  id: number;
  text: string;
}

export default function ListeningDictation({
  track,
  isCompleted,
  onCompleted,
  onNextTrack,
}: ListeningDictationProps) {
  const [subMode, setSubMode] = useState<DictationSubMode>(() =>
    track.level <= 4 ? 'word-bank' : 'typing',
  );
  const [lineIndex, setLineIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Word bank state
  const [bankChips, setBankChips] = useState<BankChip[]>([]);
  const [pickedIds, setPickedIds] = useState<number[]>([]);

  // Typing state
  const [typedInput, setTypedInput] = useState('');
  const [showMeaningHint, setShowMeaningHint] = useState(false);
  const [showFirstCharHint, setShowFirstCharHint] = useState(false);

  // Evaluation state
  const [checkResult, setCheckResult] = useState<DictationCheckResult | null>(
    null,
  );
  const [completedLines, setCompletedLines] = useState<Record<number, boolean>>(
    {},
  );
  const [finishedTrack, setFinishedTrack] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const cancelSpeechRef = useRef<(() => void) | null>(null);

  const currentLine = track.lines[lineIndex] ?? track.lines[0];

  const stopAudio = useCallback(() => {
    cancelSpeechRef.current?.();
    cancelSpeechRef.current = null;
    stopSpeaking();
    setIsSpeaking(false);
  }, []);

  const playCurrentLine = useCallback(
    (rate: number) => {
      if (!currentLine) return;
      stopAudio();
      setIsSpeaking(true);
      cancelSpeechRef.current = speakChineseTracked(
        currentLine.zh,
        rate,
        () => setIsSpeaking(false),
        () => setIsSpeaking(false),
      );
    },
    [currentLine, stopAudio],
  );

  // Reset entire session on track change or unmount
  useEffect(() => {
    stopAudio();
    setSubMode(track.level <= 4 ? 'word-bank' : 'typing');
    setLineIndex(0);
    setCompletedLines({});
    setFinishedTrack(false);
    return () => {
      stopAudio();
    };
  }, [track.id, track.level, stopAudio]);

  // Prepare chips & clear per-line state whenever lineIndex or track changes
  useEffect(() => {
    stopAudio();
    if (!currentLine) return;
    const chunks = segmentForWordBank(currentLine.zh);
    const shuffled = shuffleChunks(chunks);
    setBankChips(shuffled.map((text, idx) => ({ id: idx, text })));
    setPickedIds([]);
    setTypedInput('');
    setShowMeaningHint(false);
    setShowFirstCharHint(false);
    setCheckResult(null);
  }, [track.id, lineIndex, currentLine, stopAudio]);

  // Keyboard shortcuts: R (when not typing) or Alt+R (anywhere) to replay audio
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInputFocused =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (e.altKey && e.key.toLowerCase() === 'r') {
        e.preventDefault();
        playCurrentLine(track.recommendedSpeed);
        return;
      }

      if (!isInputFocused && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (e.key.toLowerCase() === 'r') {
          e.preventDefault();
          playCurrentLine(track.recommendedSpeed);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playCurrentLine, track.recommendedSpeed]);

  const pickedChips = useMemo(
    () =>
      pickedIds
        .map((id) => bankChips.find((c) => c.id === id))
        .filter((c): c is BankChip => Boolean(c)),
    [pickedIds, bankChips],
  );

  const pickedIdSet = useMemo(() => new Set(pickedIds), [pickedIds]);

  const handleToggleChip = (chipId: number) => {
    if (checkResult) return;
    setPickedIds((prev) =>
      prev.includes(chipId)
        ? prev.filter((id) => id !== chipId)
        : [...prev, chipId],
    );
  };

  const handleClearSelection = () => {
    if (checkResult) return;
    setPickedIds([]);
    setTypedInput('');
  };

  const handleCheckAnswer = () => {
    if (!currentLine) return;
    const answerText =
      subMode === 'word-bank'
        ? pickedChips.map((c) => c.text).join('')
        : typedInput;

    if (!answerText.trim()) return;

    const result = checkTypedDictation(
      answerText,
      currentLine.zh,
      currentLine.pinyin,
    );
    setCheckResult(result);

    if (result.isCorrect) {
      setCompletedLines((prev) => {
        const next = { ...prev, [lineIndex]: true };
        if (Object.keys(next).length >= track.lines.length) {
          onCompleted(track.id);
        }
        return next;
      });
    }
  };

  const handleRetryLine = () => {
    setCheckResult(null);
    if (subMode === 'word-bank') {
      setPickedIds([]);
    } else {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  };

  const handleNextLine = () => {
    const nextCompleted = checkResult?.isCorrect
      ? { ...completedLines, [lineIndex]: true }
      : completedLines;

    if (lineIndex + 1 < track.lines.length) {
      setLineIndex((idx) => idx + 1);
    } else {
      // Mark completed if user finished walking through all sentences
      onCompleted(track.id);
      setCompletedLines(nextCompleted);
      setFinishedTrack(true);
    }
  };

  const handleRestartAll = () => {
    stopAudio();
    setLineIndex(0);
    setCompletedLines({});
    setFinishedTrack(false);
    setCheckResult(null);
  };

  if (!currentLine) {
    return (
      <div className="rounded-2xl border border-[#E7E2DA] bg-white p-6 text-center text-sm text-[#78716C]">
        Bài nghe này chưa có câu thoại để luyện nghe chép.
      </div>
    );
  }

  const completedCount = Object.values(completedLines).filter(Boolean).length;
  const speakerStyle = getSpeakerStyle(currentLine.speaker);
  const firstCharsHint = Array.from(
    normalizeHanziForDictation(currentLine.zh),
  )
    .slice(0, 2)
    .join('');

  if (finishedTrack) {
    const pct = Math.round(
      (completedCount / Math.max(track.lines.length, 1)) * 100,
    );
    return (
      <div className="rounded-2xl border border-[#E7E2DA] bg-white p-6 text-center shadow-xs xhz-panel-fade">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#15803D]/12 text-[#15803D]">
          <Award className="h-8 w-8" />
        </div>
        <h3 className="mt-3 text-xl font-bold text-[#1C1917]">
          Hoàn thành Nghe chép chính tả!
        </h3>
        <p className="mt-1 text-sm text-[#78716C]">
          {track.titleVi} ({track.titleZh})
        </p>

        <div className="mx-auto mt-4 inline-flex items-center gap-4 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] px-5 py-3">
          <div>
            <div className="text-xs text-[#78716C]">Số câu chính xác</div>
            <div className="text-lg font-bold text-[#15803D]">
              {completedCount} / {track.lines.length}
            </div>
          </div>
          <div className="h-8 w-px bg-[#E7E2DA]" />
          <div>
            <div className="text-xs text-[#78716C]">Tỷ lệ chính xác</div>
            <div className="text-lg font-bold text-[#C83E37]">{pct}%</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRestartAll}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E7E2DA] bg-white px-4 py-2.5 text-sm font-semibold text-[#44403C] hover:border-[#C83E37]/40 hover:text-[#C83E37]"
          >
            <RotateCcw className="h-4 w-4" />
            Luyện chép lại bài này
          </button>
          {onNextTrack && (
            <button
              type="button"
              onClick={onNextTrack}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C83E37] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#A9322C]"
            >
              Bài nghe tiếp theo
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 xhz-panel-fade">
      {/* Header & Sub-Mode Switcher */}
      <div className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#C83E37] px-2.5 py-0.5 text-xs font-bold text-white">
                HSK {track.level}
              </span>
              <span className="text-sm font-bold text-[#1C1917]">
                {track.titleVi}
              </span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#15803D]/10 px-2 py-0.5 text-xs font-semibold text-[#15803D]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Đã hoàn thành
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-[#78716C]">
              Câu {lineIndex + 1} / {track.lines.length} · Phím tắt:{' '}
              <kbd className="rounded border border-[#E7E2DA] bg-[#FAF8F5] px-1.5 py-0.5 text-[10px] font-semibold">
                R
              </kbd>{' '}
              hoặc{' '}
              <kbd className="rounded border border-[#E7E2DA] bg-[#FAF8F5] px-1.5 py-0.5 text-[10px] font-semibold">
                Alt+R
              </kbd>{' '}
              để nghe lại
            </p>
          </div>

          {/* 2 Sub-Modes */}
          <div className="inline-flex rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-1">
            <button
              type="button"
              onClick={() => {
                setSubMode('word-bank');
                setCheckResult(null);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                subMode === 'word-bank'
                  ? 'bg-[#C83E37] text-white shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Chọn mảnh ghép
            </button>
            <button
              type="button"
              onClick={() => {
                setSubMode('typing');
                setCheckResult(null);
                setTimeout(() => inputRef.current?.focus(), 20);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                subMode === 'typing'
                  ? 'bg-[#C83E37] text-white shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <Keyboard className="h-3.5 w-3.5" />
              Tự gõ Hán tự / Pinyin
            </button>
          </div>
        </div>

        {/* Sentence progress pills */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {track.lines.map((_, idx) => {
            const done = Boolean(completedLines[idx]);
            const active = idx === lineIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setLineIndex(idx)}
                className={`inline-flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-xs font-bold transition ${
                  active
                    ? 'border-[#C83E37] bg-[#C83E37] text-white shadow-xs'
                    : done
                      ? 'border-[#15803D]/30 bg-[#15803D]/12 text-[#15803D]'
                      : 'border-[#E7E2DA] bg-[#FAF8F5] text-[#57534E] hover:border-[#C83E37]/40'
                }`}
              >
                {done && !active ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  idx + 1
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Dictation Workspace */}
      <div className="rounded-2xl border border-[#E7E2DA] bg-white p-5 shadow-xs">
        {/* Audio Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] p-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => playCurrentLine(track.recommendedSpeed)}
              className="inline-flex items-center gap-2 rounded-xl bg-[#C83E37] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#A9322C] active:scale-95"
            >
              <Volume2
                className={`h-4 w-4 ${isSpeaking ? 'animate-pulse' : ''}`}
              />
              {isSpeaking ? 'Đang phát...' : `Nghe câu ${lineIndex + 1}`}
            </button>

            <button
              type="button"
              onClick={() => playCurrentLine(0.7)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E2DA] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#44403C] transition hover:border-[#C83E37]/40 hover:text-[#C83E37]"
              title="Nghe chậm tốc độ 0.7x"
            >
              <Snail className="h-4 w-4 text-[#D97706]" />
              Nghe chậm 0.7x
            </button>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${speakerStyle.badgeClass}`}
            >
              <span
                className={`inline-flex h-4 w-4 items-center justify-center rounded-full text-[10px] font-bold ${speakerStyle.avatarClass}`}
              >
                {speakerStyle.shortTag}
              </span>
              {currentLine.speakerLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFirstCharHint((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E7E2DA] bg-white px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:border-[#D97706]/50 hover:text-[#B45309]"
            >
              <Lightbulb className="h-3.5 w-3.5 text-[#D97706]" />
              Gợi ý chữ đầu
            </button>
            <button
              type="button"
              onClick={() => setShowMeaningHint((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E7E2DA] bg-white px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#C83E37]"
            >
              <Eye className="h-3.5 w-3.5" />
              Gợi ý nghĩa Việt
            </button>
          </div>
        </div>

        {/* Optional Hints */}
        {(showFirstCharHint || showMeaningHint) && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-[#D97706]/30 bg-[#D97706]/10 px-3.5 py-2.5 text-xs text-[#1C1917]">
            {showFirstCharHint && (
              <span>
                Bắt đầu bằng:{' '}
                <strong className="font-kai text-base text-[#1C1917]">
                  {firstCharsHint}...
                </strong>
              </span>
            )}
            {showMeaningHint && (
              <span>
                Nghĩa tiếng Việt: <strong>{currentLine.vi}</strong>
              </span>
            )}
          </div>
        )}

        {/* Sub-mode A: Word Bank */}
        {subMode === 'word-bank' ? (
          <div className="mt-5 space-y-4">
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-[#78716C]">
                  Câu bạn ghép ({pickedChips.length} / {bankChips.length} mảnh)
                </span>
                {pickedIds.length > 0 && !checkResult && (
                  <button
                    type="button"
                    onClick={handleClearSelection}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#78716C] hover:text-[#C83E37]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Xóa hết
                  </button>
                )}
              </div>

              <div className="flex min-h-[68px] flex-wrap items-center gap-2 rounded-xl border-2 border-dashed border-[#E7E2DA] bg-[#FAF8F5] p-3">
                {pickedChips.length === 0 ? (
                  <span className="text-xs text-[#A8A29E]">
                    Nghe câu thoại rồi bấm chọn các mảnh từ bên dưới theo đúng
                    thứ tự...
                  </span>
                ) : (
                  pickedChips.map((chip) => (
                    <button
                      key={chip.id}
                      type="button"
                      disabled={Boolean(checkResult)}
                      onClick={() => handleToggleChip(chip.id)}
                      className="font-kai rounded-xl border border-[#C83E37]/40 bg-white px-3.5 py-1.5 text-lg font-medium text-[#1C1917] shadow-xs transition hover:border-[#C83E37] hover:bg-[#C83E37]/8 disabled:cursor-default"
                    >
                      {chip.text}
                    </button>
                  ))
                )}
              </div>
            </div>

            {/* Available Word Bank Chips */}
            <div>
              <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-[#78716C]">
                Kho mảnh ghép
              </span>
              <div className="flex flex-wrap gap-2">
                {bankChips.map((chip) => {
                  const used = pickedIdSet.has(chip.id);
                  return (
                    <button
                      key={chip.id}
                      type="button"
                      disabled={used || Boolean(checkResult)}
                      onClick={() => handleToggleChip(chip.id)}
                      className={`font-kai rounded-xl border px-3.5 py-2 text-lg transition ${
                        used
                          ? 'border-dashed border-[#E7E2DA] bg-[#F5F2EC] text-transparent select-none'
                          : 'border-[#E7E2DA] bg-white text-[#1C1917] shadow-xs hover:-translate-y-0.5 hover:border-[#C83E37]/50 hover:text-[#C83E37]'
                      }`}
                    >
                      {chip.text}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* Sub-mode B: Free Typing (Hanzi or Pinyin) */
          <div className="mt-5 space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#78716C]">
              Gõ lại câu bạn nghe được (chấp nhận cả Hán tự hoặc Pinyin có/không
              dấu, VD: ni3 hao3)
            </label>
            <input
              ref={inputRef}
              type="text"
              value={typedInput}
              disabled={Boolean(checkResult)}
              onChange={(e) => setTypedInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  if (!checkResult) {
                    handleCheckAnswer();
                  } else {
                    handleNextLine();
                  }
                }
              }}
              placeholder="Nhập Hán tự (VD: 你好吗) hoặc Pinyin (VD: ni hao ma / ni3 hao3 ma)..."
              className="w-full rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] px-4 py-3 text-base text-[#1C1917] outline-none transition focus:border-[#C83E37] focus:bg-white focus:ring-2 focus:ring-[#C83E37]/15 disabled:opacity-75"
            />
          </div>
        )}

        {/* Diff & Feedback Panel */}
        {checkResult && (
          <div
            className={`mt-5 rounded-xl border p-4 xhz-panel-fade ${
              checkResult.isCorrect
                ? 'border-[#15803D]/30 bg-[#15803D]/10'
                : 'border-[#DC2626]/30 bg-[#DC2626]/10'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                {checkResult.isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-[#15803D]" />
                ) : (
                  <XCircle className="h-5 w-5 text-[#DC2626]" />
                )}
                <span
                  className={`text-sm font-bold ${
                    checkResult.isCorrect ? 'text-[#15803D]' : 'text-[#DC2626]'
                  }`}
                >
                  {checkResult.isCorrect
                    ? checkResult.inputKind === 'pinyin'
                      ? checkResult.strictToneMatched
                        ? 'Chính xác tuyệt đối (đúng cả thanh điệu)!'
                        : 'Chính xác (đúng âm tiết Pinyin)!'
                      : 'Chính xác tuyệt đối!'
                    : `Chưa khớp hoàn toàn (${checkResult.accuracy}%) — xem phần so sánh bên dưới`}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#57534E]">
                <Sparkles className="h-3 w-3 text-[#D97706]" />
                {checkResult.inputKind === 'hanzi'
                  ? 'So khớp Hán tự'
                  : 'So khớp Pinyin'}
              </span>
            </div>

            {/* Instant Green / Red Diff Tokens */}
            {checkResult.diffTokens.length > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-1 rounded-lg border border-[#E7E2DA]/80 bg-white p-2.5">
                {checkResult.diffTokens.map((tok, i) => (
                  <span
                    key={i}
                    className={`rounded-md px-1.5 py-0.5 text-base font-semibold ${
                      checkResult.inputKind === 'hanzi' ? 'font-kai text-lg' : ''
                    } ${
                      tok.status === 'correct'
                        ? 'bg-[#15803D]/15 text-[#15803D]'
                        : tok.status === 'wrong'
                          ? 'bg-[#DC2626]/15 text-[#DC2626] line-through'
                          : 'border border-dashed border-[#D97706] bg-[#D97706]/12 text-[#D97706]'
                    }`}
                    title={
                      tok.status === 'correct'
                        ? 'Khớp chính xác'
                        : tok.status === 'wrong'
                          ? 'Thừa hoặc sai'
                          : 'Còn thiếu'
                    }
                  >
                    {tok.text}
                  </span>
                ))}
              </div>
            )}

            {/* Full Reference Sentence */}
            <div className="mt-3 rounded-lg border border-[#E7E2DA] bg-white p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-[#78716C]">
                    Đáp án chuẩn
                  </div>
                  <div className="font-kai mt-0.5 text-xl text-[#1C1917]">
                    {currentLine.zh}
                  </div>
                  <div className="text-xs font-medium text-[#C83E37]">
                    {currentLine.pinyin}
                  </div>
                  <div className="mt-0.5 text-sm text-[#57534E]">
                    {currentLine.vi}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => playCurrentLine(track.recommendedSpeed)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] text-[#57534E] hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                  title="Nghe lại đáp án"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E7E2DA] pt-4">
          <div className="text-xs text-[#78716C]">
            Đã vượt qua:{' '}
            <strong className="text-[#15803D]">
              {completedCount} / {track.lines.length}
            </strong>{' '}
            câu
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!checkResult ? (
              <button
                type="button"
                onClick={handleCheckAnswer}
                disabled={
                  subMode === 'word-bank'
                    ? pickedIds.length === 0
                    : typedInput.trim().length === 0
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#C83E37] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#A9322C] disabled:cursor-not-allowed disabled:bg-[#D6D3D1]"
              >
                Kiểm tra đáp án
              </button>
            ) : (
              <>
                {!checkResult.isCorrect && (
                  <button
                    type="button"
                    onClick={handleRetryLine}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E2DA] bg-white px-4 py-2.5 text-sm font-semibold text-[#44403C] hover:border-[#C83E37]/40 hover:text-[#C83E37]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Thử lại câu này
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNextLine}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#166534]"
                >
                  {lineIndex + 1 < track.lines.length
                    ? 'Câu tiếp theo'
                    : 'Hoàn tất bài chép'}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
