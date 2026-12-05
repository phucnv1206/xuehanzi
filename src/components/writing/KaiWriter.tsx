import { useCallback, useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';
import {
  Play,
  Repeat,
  RotateCcw,
  Lightbulb,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Grid3X3,
  Palette,
  PenLine,
  Clapperboard,
  Trash2,
} from 'lucide-react';
import GridBackground from './GridBackground';
import { GRID_OPTIONS, type GridStyle } from './utils';
import { loadHanziCharData } from '../../utils/hanziLoader';

type KaiSubMode = 'quiz' | 'animate';
type SpeedPreset = 'slow' | 'normal' | 'fast';

interface LoadedCharData {
  strokes: string[];
  radStrokes?: number[];
}

interface KaiWriterProps {
  character: string;
  grid: GridStyle;
  onSelectGrid: (grid: GridStyle) => void;
  onCompletePractice: (character: string) => void;
  hasNextChar?: boolean;
  onNextChar?: () => void;
}

const SPEED_CONFIG: Record<
  SpeedPreset,
  { label: string; strokeSpeed: number; delayMs: number }
> = {
  slow: { label: 'Chậm', strokeSpeed: 0.6, delayMs: 850 },
  normal: { label: 'Vừa', strokeSpeed: 1.15, delayMs: 500 },
  fast: { label: 'Nhanh', strokeSpeed: 2.1, delayMs: 240 },
};

/**
 * Fallback tracing canvas if a character is unavailable in Hanzi Writer CDN data
 * (or the user is offline).
 */
function FallbackTraceCanvas({
  character,
  grid,
  boardSize,
  onComplete,
}: {
  character: string;
  grid: GridStyle;
  boardSize: number;
  onComplete: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [done, setDone] = useState(false);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(boardSize * dpr);
    canvas.height = Math.round(boardSize * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, boardSize, boardSize);
    setHasDrawn(false);
    setDone(false);
  }, [boardSize]);

  useEffect(() => {
    clearCanvas();
  }, [character, clearCanvas]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handleDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.strokeStyle = '#C83E37';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    drawingRef.current = true;
    setHasDrawn(true);
  };

  const handleMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    e.preventDefault();
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handleUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    drawingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-3 flex max-w-[340px] items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>
          Chữ <strong className="font-kai text-sm">「{character}」</strong> chưa có
          dữ liệu chấm nét tự động — bạn có thể đồ nét trực tiếp trên bảng dự phòng bên
          dưới.
        </span>
      </div>
      <div
        style={{ width: boardSize, height: boardSize }}
        className="relative overflow-hidden rounded-xl border border-[#E5DDD2] bg-[#FFFEFA] shadow-inner select-none"
      >
        <GridBackground grid={grid} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-25"
        >
          <span className="font-kai text-[210px] leading-none text-[#1C1917]">
            {character}
          </span>
        </div>
        <canvas
          ref={canvasRef}
          onPointerDown={handleDown}
          onPointerMove={handleMove}
          onPointerUp={handleUp}
          onPointerCancel={handleUp}
          className="relative z-10 h-full w-full touch-none cursor-crosshair"
        />
      </div>
      <div className="mt-3 flex w-full max-w-[330px] gap-2">
        <button
          type="button"
          onClick={clearCanvas}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#1C1917] hover:bg-stone-200/70"
        >
          <Trash2 className="h-3.5 w-3.5" />
          Xóa bảng
        </button>
        <button
          type="button"
          disabled={!hasDrawn || done}
          onClick={() => {
            setDone(true);
            onComplete();
          }}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#15803D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#166534] disabled:bg-stone-300"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          {done ? 'Đã hoàn thành' : 'Hoàn thành'}
        </button>
      </div>
    </div>
  );
}

export default function KaiWriter({
  character,
  grid,
  onSelectGrid,
  onCompletePractice,
  hasNextChar = false,
  onNextChar,
}: KaiWriterProps) {
  const boardWrapRef = useRef<HTMLDivElement | null>(null);
  const writerContainerRef = useRef<HTMLDivElement | null>(null);
  const writerRef = useRef<HanziWriter | null>(null);

  const [boardSize, setBoardSize] = useState(320);
  const [subMode, setSubMode] = useState<KaiSubMode>('quiz');
  const [speed, setSpeed] = useState<SpeedPreset>('normal');
  const [showRadical, setShowRadical] = useState(true);
  const [showOutline, setShowOutline] = useState(true);

  // Character data & loading state
  const [charData, setCharData] = useState<LoadedCharData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);

  // Animation state
  const [isLooping, setIsLooping] = useState(false);
  const [activeStrokeStep, setActiveStrokeStep] = useState<number>(0);

  // Quiz state
  const [currentStroke, setCurrentStroke] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: 'neutral' | 'good' | 'warn' | 'done';
    text: string;
  }>({
    tone: 'neutral',
    text: 'Vẽ nét đầu tiên theo đúng thứ tự nét trên bảng.',
  });
  const [quizRestartNonce, setQuizRestartNonce] = useState(0);

  // Keep latest callbacks & toggle values in refs so HanziWriter instance doesn't recreate on dynamic toggles
  const onCompleteRef = useRef(onCompletePractice);
  onCompleteRef.current = onCompletePractice;
  const showOutlineRef = useRef(showOutline);
  showOutlineRef.current = showOutline;
  const showRadicalRef = useRef(showRadical);
  showRadicalRef.current = showRadical;

  // Responsive board sizing (280px–340px)
  useEffect(() => {
    const el = boardWrapRef.current;
    if (!el) return;
    const measure = () => {
      const w = Math.round(el.getBoundingClientRect().width);
      const clamped = Math.max(280, Math.min(340, w));
      if (clamped > 0) setBoardSize(clamped);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Initialize / recreate HanziWriter cleanly (React StrictMode safe!)
  useEffect(() => {
    const container = writerContainerRef.current;
    if (!container) return;

    let cancelled = false;

    // Cleanup any leftover SVG nodes before mounting a new instance
    container.innerHTML = '';
    writerRef.current = null;

    setIsLoading(true);
    setLoadFailed(false);
    setCharData(null);
    setIsLooping(false);
    setActiveStrokeStep(0);
    setCurrentStroke(0);
    setMistakes(0);
    setQuizCompleted(false);
    setFeedback({
      tone: 'neutral',
      text: 'Đang tải dữ liệu thứ tự nét chuẩn...',
    });

    const speedCfg = SPEED_CONFIG[speed];

    const writer = HanziWriter.create(container, character, {
      width: boardSize,
      height: boardSize,
      padding: 18,
      charDataLoader: (char, onLoad, onError) => {
        loadHanziCharData(
          char,
          (data: unknown) => onLoad(data as Parameters<typeof onLoad>[0]),
          onError,
        );
      },
      showOutline: subMode === 'quiz' ? showOutlineRef.current : true,
      showCharacter: subMode === 'animate',
      strokeAnimationSpeed: speedCfg.strokeSpeed,
      delayBetweenStrokes: speedCfg.delayMs,
      delayBetweenLoops: 1600,
      strokeColor: '#1C1917',
      radicalColor: showRadicalRef.current ? '#C83E37' : null,
      outlineColor: '#D8D1C6',
      drawingColor: '#C83E37',
      drawingWidth: 20,
      highlightColor: '#D97706',
      highlightCompleteColor: '#15803D',
      highlightOnComplete: true,
      showHintAfterMisses: 3,
      onLoadCharDataSuccess: (data) => {
        if (cancelled) return;
        const parsed = data as unknown as LoadedCharData;
        setCharData({
          strokes: parsed.strokes ?? [],
          radStrokes: parsed.radStrokes,
        });
        setIsLoading(false);
        setLoadFailed(false);

        if (subMode === 'quiz') {
          setFeedback({
            tone: 'neutral',
            text: `Bắt đầu viết nét 1/${parsed.strokes?.length ?? '?'} theo đúng chiều nét.`,
          });
          writer.quiz({
            onMistake: (strokeData) => {
              if (cancelled) return;
              setMistakes(strokeData.totalMistakes);
              setFeedback({
                tone: 'warn',
                text: strokeData.isBackwards
                  ? 'Nét vừa rồi bị ngược chiều! Hãy thử lại từ đầu nét.'
                  : 'Chưa đúng nét này, thử lại nhé (hoặc bấm Gợi ý nét).',
              });
            },
            onCorrectStroke: (strokeData) => {
              if (cancelled) return;
              const nextIdx = strokeData.strokeNum + 1;
              setCurrentStroke(nextIdx);
              setMistakes(strokeData.totalMistakes);
              if (strokeData.strokesRemaining > 0) {
                setFeedback({
                  tone: 'good',
                  text: `Chính xác! Còn ${strokeData.strokesRemaining} nét nữa.`,
                });
              }
            },
            onComplete: (summaryData) => {
              if (cancelled) return;
              setCurrentStroke(parsed.strokes?.length ?? 0);
              setMistakes(summaryData.totalMistakes);
              setQuizCompleted(true);
              setFeedback({
                tone: 'done',
                text:
                  summaryData.totalMistakes === 0
                    ? `Hoàn hảo! Bạn viết đúng chuẩn 100% chữ 「${character}」!`
                    : `Xuất sắc! Hoàn thành chữ 「${character}」 (${summaryData.totalMistakes} lỗi).`,
              });
              onCompleteRef.current(character);
            },
          });
        } else {
          // Animation mode: play smoothly once loaded
          writer.animateCharacter();
        }
      },
      onLoadCharDataError: () => {
        if (cancelled) return;
        setIsLoading(false);
        setLoadFailed(true);
      },
    });

    writerRef.current = writer;

    return () => {
      cancelled = true;
      try {
        writer.cancelQuiz();
        writer.pauseAnimation();
      } catch {
        // Ignore cleanup errors if data had not finished loading
      }
      writerRef.current = null;
      container.innerHTML = '';
    };
  }, [character, subMode, speed, boardSize, quizRestartNonce]);

  // Toggle outline dynamically without restarting quiz progress
  useEffect(() => {
    const writer = writerRef.current;
    if (!writer || subMode !== 'quiz' || isLoading || loadFailed) return;
    if (showOutline) {
      writer.showOutline();
    } else {
      writer.hideOutline();
    }
  }, [showOutline, subMode, isLoading, loadFailed]);

  // Toggle radical coloring dynamically without recreating SVG or resetting quiz
  useEffect(() => {
    const writer = writerRef.current;
    if (!writer || isLoading || loadFailed) return;
    writer.updateColor('radicalColor', showRadical ? '#C83E37' : null);
  }, [showRadical, isLoading, loadFailed]);

  const totalStrokes = charData?.strokes.length ?? 0;

  // Animation controls
  const handlePlayOnce = () => {
    const writer = writerRef.current;
    if (!writer) return;
    writer.pauseAnimation();
    setIsLooping(false);
    setActiveStrokeStep(0);
    writer.animateCharacter();
  };

  const handleToggleLoop = () => {
    const writer = writerRef.current;
    if (!writer) return;
    if (isLooping) {
      writer.pauseAnimation();
      setIsLooping(false);
    } else {
      setIsLooping(true);
      writer.loopCharacterAnimation();
    }
  };

  const handleStepStroke = (strokeIndex: number) => {
    const writer = writerRef.current;
    if (!writer || totalStrokes === 0) return;
    const bounded = Math.max(0, Math.min(totalStrokes - 1, strokeIndex));
    writer.pauseAnimation();
    setIsLooping(false);
    setActiveStrokeStep(bounded + 1);
    writer.animateStroke(bounded);
  };

  // Quiz controls
  const handleHintNextStroke = () => {
    const writer = writerRef.current;
    if (!writer || quizCompleted || totalStrokes === 0) return;
    const targetStroke = Math.min(currentStroke, totalStrokes - 1);
    writer.highlightStroke(targetStroke);
    setFeedback({
      tone: 'neutral',
      text: `Gợi ý nét ${targetStroke + 1}/${totalStrokes}: viết theo đường màu vàng vừa nhấp nháy.`,
    });
  };

  const handleRestartQuiz = () => {
    setQuizRestartNonce((n) => n + 1);
  };

  return (
    <div className="rounded-2xl border border-[#E7E0D6] bg-white p-4 sm:p-5 shadow-xs">
      {/* Top Sub-mode switcher + Grid selector */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#F1ECE4] pb-3.5">
        <div className="inline-flex rounded-xl bg-[#FAF8F5] p-1 ring-1 ring-[#EAE3D9]">
          <button
            type="button"
            onClick={() => setSubMode('quiz')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              subMode === 'quiz'
                ? 'bg-[#C83E37] text-white shadow-2xs'
                : 'text-stone-600 hover:text-[#1C1917]'
            }`}
          >
            <PenLine className="h-3.5 w-3.5" />
            Luyện viết chấm nét
          </button>
          <button
            type="button"
            onClick={() => setSubMode('animate')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              subMode === 'animate'
                ? 'bg-[#1C1917] text-white shadow-2xs'
                : 'text-stone-600 hover:text-[#1C1917]'
            }`}
          >
            <Clapperboard className="h-3.5 w-3.5" />
            Xem thứ tự nét
          </button>
        </div>

        {/* Grid selector */}
        <div className="flex items-center gap-1 rounded-xl bg-[#FAF8F5] p-1">
          <Grid3X3 className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-stone-400" />
          {GRID_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => onSelectGrid(opt.key)}
              title={opt.label}
              className={`rounded-lg px-2 py-1 text-[11px] font-medium transition ${
                grid === opt.key
                  ? 'bg-white text-[#1C1917] shadow-2xs'
                  : 'text-stone-500 hover:text-[#1C1917]'
              }`}
            >
              {opt.zhLabel}
            </button>
          ))}
        </div>
      </div>

      {/* Main Board + Side Controls */}
      <div className="flex flex-col items-center gap-5 md:flex-row md:items-start md:justify-center">
        {/* Square Board Container */}
        <div
          ref={boardWrapRef}
          className="flex w-full max-w-[330px] flex-col items-center"
        >
          {loadFailed ? (
            <FallbackTraceCanvas
              character={character}
              grid={grid}
              boardSize={boardSize}
              onComplete={() => onCompletePractice(character)}
            />
          ) : (
            <>
              <div
                style={{ width: boardSize, height: boardSize }}
                className="relative overflow-hidden rounded-xl border border-[#E5DDD2] bg-[#FFFEFA] shadow-inner select-none"
              >
                <GridBackground grid={grid} />

                {/* Loading indicator */}
                {isLoading && (
                  <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#FFFEFA]/85 backdrop-blur-xs">
                    <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#C83E37] border-t-transparent" />
                    <span className="mt-2 text-xs font-medium text-stone-500">
                      Đang tải nét chữ 「{character}」...
                    </span>
                  </div>
                )}

                {/* HanziWriter SVG mount container */}
                <div
                  ref={writerContainerRef}
                  className="relative z-10 h-full w-full touch-none"
                />
              </div>

              {/* Quick status pill row directly under board */}
              {subMode === 'quiz' && !isLoading && (
                <div className="mt-2.5 flex w-full items-center justify-between text-xs">
                  <span className="rounded-lg bg-[#FAF8F5] px-2.5 py-1 font-semibold text-[#1C1917] ring-1 ring-[#EAE3D9]">
                    Nét {Math.min(currentStroke, totalStrokes)}/{totalStrokes || '—'}
                  </span>
                  <span
                    className={`rounded-lg px-2.5 py-1 font-semibold ${
                      mistakes === 0
                        ? 'bg-[#15803D]/10 text-[#15803D]'
                        : 'bg-[#D97706]/10 text-[#D97706]'
                    }`}
                  >
                    Lỗi: {mistakes}
                  </span>
                </div>
              )}
            </>
          )}
        </div>

        {/* Right Controls Column */}
        {!loadFailed && (
          <div className="w-full max-w-[330px] flex-1 space-y-3.5 md:max-w-xs">
            {subMode === 'quiz' ? (
              <>
                {/* Live feedback banner */}
                <div
                  className={`rounded-xl border p-3.5 text-xs leading-relaxed transition ${
                    feedback.tone === 'done'
                      ? 'border-[#15803D]/35 bg-[#15803D]/10 text-[#15803D]'
                      : feedback.tone === 'warn'
                        ? 'border-[#D97706]/35 bg-[#D97706]/10 text-[#9A5204]'
                        : feedback.tone === 'good'
                          ? 'border-[#15803D]/25 bg-[#15803D]/5 text-[#15803D]'
                          : 'border-[#EAE3D9] bg-[#FAF8F5] text-stone-700'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {feedback.tone === 'done' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : feedback.tone === 'warn' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    ) : (
                      <PenLine className="mt-0.5 h-4 w-4 shrink-0 opacity-75" />
                    )}
                    <span className="font-medium">{feedback.text}</span>
                  </div>

                  {quizCompleted && (
                    <div className="mt-3 flex gap-2">
                      <button
                        type="button"
                        onClick={handleRestartQuiz}
                        className="flex-1 rounded-lg border border-[#15803D]/30 bg-white py-1.5 text-xs font-semibold text-[#15803D] transition hover:bg-[#15803D]/5"
                      >
                        Viết lại
                      </button>
                      {hasNextChar && onNextChar && (
                        <button
                          type="button"
                          onClick={onNextChar}
                          className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#15803D] py-1.5 text-xs font-semibold text-white transition hover:bg-[#166534]"
                        >
                          Chữ tiếp theo
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Progress bar */}
                {totalStrokes > 0 && (
                  <div>
                    <div className="mb-1 flex justify-between text-[11px] font-medium text-stone-500">
                      <span>Tiến độ hoàn thành nét</span>
                      <span>
                        {Math.round(
                          (Math.min(currentStroke, totalStrokes) / totalStrokes) *
                            100,
                        )}
                        %
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#EFE9E1]">
                      <div
                        className="h-full rounded-full bg-[#15803D] transition-all duration-300"
                        style={{
                          width: `${
                            (Math.min(currentStroke, totalStrokes) / totalStrokes) *
                            100
                          }%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Quiz action buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleHintNextStroke}
                    disabled={quizCompleted || isLoading}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D97706]/35 bg-[#D97706]/8 px-3 py-2 text-xs font-semibold text-[#B45309] transition hover:bg-[#D97706]/15 disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    Gợi ý nét tiếp
                  </button>
                  <button
                    type="button"
                    onClick={handleRestartQuiz}
                    disabled={isLoading}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-stone-200/70"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Viết lại
                  </button>
                </div>

                {/* Toggles: Outline (memory practice) & Radical color */}
                <div className="space-y-2 rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 p-3">
                  <button
                    type="button"
                    onClick={() => setShowOutline((v) => !v)}
                    className="flex w-full items-center justify-between rounded-lg px-1 py-1 text-xs font-medium text-[#1C1917] hover:bg-white/70"
                  >
                    <span className="inline-flex items-center gap-2">
                      {showOutline ? (
                        <Eye className="h-4 w-4 text-[#C83E37]" />
                      ) : (
                        <EyeOff className="h-4 w-4 text-stone-400" />
                      )}
                      Hiện bóng mờ (đồ nét)
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        showOutline
                          ? 'bg-[#C83E37]/12 text-[#C83E37]'
                          : 'bg-stone-200 text-stone-600'
                      }`}
                    >
                      {showOutline ? 'Đang bật' : 'Tự nhớ'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowRadical((v) => !v)}
                    className="flex w-full items-center justify-between rounded-lg px-1 py-1 text-xs font-medium text-[#1C1917] hover:bg-white/70"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Palette className="h-4 w-4 text-[#C83E37]" />
                      Tô màu bộ thủ (đỏ son)
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                        showRadical
                          ? 'bg-[#C83E37]/12 text-[#C83E37]'
                          : 'bg-stone-200 text-stone-600'
                      }`}
                    >
                      {showRadical ? 'Bật' : 'Tắt'}
                    </span>
                  </button>
                </div>
              </>
            ) : (
              /* Animation controls */
              <>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handlePlayOnce}
                    disabled={isLoading}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#C83E37] px-3 py-2.5 text-xs font-semibold text-white shadow-2xs transition hover:bg-[#A9322C]"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    Phát thứ tự nét
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleLoop}
                    disabled={isLoading}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                      isLooping
                        ? 'border-[#C83E37] bg-[#C83E37]/10 text-[#C83E37]'
                        : 'border-[#E5DDD2] bg-[#FAF8F5] text-[#1C1917] hover:bg-stone-200/70'
                    }`}
                  >
                    <Repeat className="h-3.5 w-3.5" />
                    {isLooping ? 'Dừng lặp' : 'Lặp liên tục'}
                  </button>
                </div>

                {/* Step-by-step stroke navigator */}
                <div className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 p-3.5">
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1C1917]">
                      Xem từng nét
                    </span>
                    <span className="font-medium text-[#C83E37]">
                      {activeStrokeStep > 0
                        ? `Nét ${activeStrokeStep} / ${totalStrokes}`
                        : `Tổng ${totalStrokes} nét`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={totalStrokes === 0}
                      onClick={() =>
                        handleStepStroke(
                          activeStrokeStep <= 1
                            ? totalStrokes - 1
                            : activeStrokeStep - 2,
                        )
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-[#E5DDD2] bg-white py-1.5 text-xs font-medium text-[#1C1917] hover:bg-stone-50"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      Nét trước
                    </button>
                    <button
                      type="button"
                      disabled={totalStrokes === 0}
                      onClick={() =>
                        handleStepStroke(
                          activeStrokeStep >= totalStrokes ? 0 : activeStrokeStep,
                        )
                      }
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg border border-[#E5DDD2] bg-white py-1.5 text-xs font-medium text-[#1C1917] hover:bg-stone-50"
                    >
                      Nét sau
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Speed slider (Chậm / Vừa / Nhanh) */}
                <div className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 p-3.5">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#1C1917]">
                      Tốc độ viết nét
                    </span>
                    <span className="font-semibold text-[#C83E37]">
                      {SPEED_CONFIG[speed].label}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={2}
                    step={1}
                    aria-label="Tốc độ viết nét"
                    value={speed === 'slow' ? 0 : speed === 'normal' ? 1 : 2}
                    onChange={(e) => {
                      const v = Number(e.target.value);
                      setSpeed(v === 0 ? 'slow' : v === 1 ? 'normal' : 'fast');
                    }}
                    className="h-1.5 w-full cursor-pointer accent-[#C83E37]"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px]">
                    {(['slow', 'normal', 'fast'] as SpeedPreset[]).map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setSpeed(preset)}
                        className={`font-medium transition ${
                          speed === preset
                            ? 'font-semibold text-[#C83E37]'
                            : 'text-stone-500 hover:text-[#1C1917]'
                        }`}
                      >
                        {SPEED_CONFIG[preset].label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Radical coloring toggle */}
                <button
                  type="button"
                  onClick={() => setShowRadical((v) => !v)}
                  className="flex w-full items-center justify-between rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 px-3.5 py-2.5 text-xs font-medium text-[#1C1917] hover:bg-[#FAF8F5]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Palette className="h-4 w-4 text-[#C83E37]" />
                    Tô màu bộ thủ nổi bật
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      showRadical
                        ? 'bg-[#C83E37]/12 text-[#C83E37]'
                        : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {showRadical ? 'Đang bật' : 'Tắt'}
                  </span>
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Interactive Stroke-by-Stroke Visual Strip (when stroke data loaded) */}
      {!loadFailed && charData && charData.strokes.length > 0 && (
        <div className="mt-5 border-t border-[#F1ECE4] pt-4">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-xs font-semibold text-stone-600">
              Trình tự {charData.strokes.length} nét chữ 「{character}」
              {subMode === 'animate' && (
                <span className="ml-1.5 font-normal text-stone-400">
                  (bấm vào từng ô để xem nét đó)
                </span>
              )}
            </span>
            {charData.radStrokes && charData.radStrokes.length > 0 && showRadical && (
              <span className="inline-flex items-center gap-1 text-[11px] text-[#C83E37]">
                <span className="h-2 w-2 rounded-full bg-[#C83E37]" />
                Bộ thủ chính
              </span>
            )}
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1.5">
            {charData.strokes.map((_, idx) => {
              const isCurrentQuizStroke =
                subMode === 'quiz' && idx === currentStroke && !quizCompleted;
              const isCompletedQuizStroke =
                subMode === 'quiz' && (quizCompleted || idx < currentStroke);
              const isActiveAnimStep =
                subMode === 'animate' && activeStrokeStep === idx + 1;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (subMode === 'animate') {
                      handleStepStroke(idx);
                    } else if (!quizCompleted) {
                      writerRef.current?.highlightStroke(idx);
                    }
                  }}
                  title={`Nét ${idx + 1}`}
                  className={`group relative flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-lg border bg-[#FFFEFA] transition ${
                    isActiveAnimStep || isCurrentQuizStroke
                      ? 'border-[#C83E37] ring-2 ring-[#C83E37]/20'
                      : isCompletedQuizStroke
                        ? 'border-[#15803D]/40 bg-[#15803D]/[0.03]'
                        : 'border-[#E7E0D6] hover:border-stone-400'
                  }`}
                >
                  <span className="absolute left-1 top-0.5 text-[9px] font-semibold text-stone-400">
                    {idx + 1}
                  </span>
                  <svg viewBox="0 0 1024 1024" className="h-11 w-11">
                    <g transform="scale(1, -1) translate(0, -900)">
                      {/* Outline of full character faintly */}
                      {charData.strokes.map((d, j) => (
                        <path
                          key={`bg-${j}`}
                          d={d}
                          fill="#ECE6DC"
                        />
                      ))}
                      {/* Previous strokes up to idx - 1 */}
                      {charData.strokes.slice(0, idx).map((d, j) => (
                        <path
                          key={`prev-${j}`}
                          d={d}
                          fill="#1C1917"
                        />
                      ))}
                      {/* Highlighted current stroke idx */}
                      <path
                        d={charData.strokes[idx]}
                        fill="#C83E37"
                      />
                    </g>
                  </svg>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
