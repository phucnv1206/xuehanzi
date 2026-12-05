import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Undo2,
  Trash2,
  CheckCircle2,
  ChevronRight,
  Brush,
  Eye,
  Grid3X3,
} from 'lucide-react';
import GridBackground from './GridBackground';
import {
  GRID_OPTIONS,
  INK_PRESETS,
  XING_FONT_OPTIONS,
  type GridStyle,
  type XingFontKey,
} from './utils';

interface StrokePoint {
  x: number; // normalized [0..1]
  y: number; // normalized [0..1]
  t: number; // timestamp ms
  radius: number; // normalized radius relative to board width
}

interface CalligraphyStroke {
  color: string;
  points: StrokePoint[];
}

interface XingCanvasProps {
  character: string;
  selectedFont: XingFontKey;
  onSelectFont: (font: XingFontKey) => void;
  grid: GridStyle;
  onSelectGrid: (grid: GridStyle) => void;
  onCompletePractice: (character: string) => void;
  hasNextChar?: boolean;
  onNextChar?: () => void;
}

function drawBrushDot(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.beginPath();
  // Slight calligraphy brush tip tilt for authentic organic nib
  ctx.ellipse(x, y, Math.max(0.8, r), Math.max(0.7, r * 0.88), -0.55, 0, Math.PI * 2);
  ctx.fill();
}

function renderStroke(
  ctx: CanvasRenderingContext2D,
  stroke: CalligraphyStroke,
  size: number,
) {
  const pts = stroke.points;
  if (pts.length === 0) return;

  if (pts.length === 1) {
    drawBrushDot(
      ctx,
      pts[0].x * size,
      pts[0].y * size,
      pts[0].radius * size,
      stroke.color,
    );
    return;
  }

  // Draw initial brush press
  drawBrushDot(
    ctx,
    pts[0].x * size,
    pts[0].y * size,
    pts[0].radius * size,
    stroke.color,
  );

  // Smooth quadratic Bezier midpoint interpolation with variable width
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const next = pts[i + 1];

    const p0x =
      i === 1 ? prev.x * size : ((pts[i - 2].x + prev.x) * 0.5) * size;
    const p0y =
      i === 1 ? prev.y * size : ((pts[i - 2].y + prev.y) * 0.5) * size;
    const p1x = prev.x * size;
    const p1y = prev.y * size;
    const p2x = next ? ((prev.x + curr.x) * 0.5) * size : curr.x * size;
    const p2y = next ? ((prev.y + curr.y) * 0.5) * size : curr.y * size;

    const rStart =
      i === 1
        ? prev.radius * size
        : ((pts[i - 2].radius + prev.radius) * 0.5) * size;
    const rEnd = next
      ? ((prev.radius + curr.radius) * 0.5) * size
      : curr.radius * size;

    const segDist =
      Math.hypot(p1x - p0x, p1y - p0y) + Math.hypot(p2x - p1x, p2y - p1y);
    const steps = Math.max(2, Math.ceil(segDist / 1.4));

    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      const inv = 1 - t;
      const qx = inv * inv * p0x + 2 * inv * t * p1x + t * t * p2x;
      const qy = inv * inv * p0y + 2 * inv * t * p1y + t * t * p2y;
      const r = rStart + (rEnd - rStart) * t;
      drawBrushDot(ctx, qx, qy, r, stroke.color);
    }
  }
}

export default function XingCanvas({
  character,
  selectedFont,
  onSelectFont,
  grid,
  onSelectGrid,
  onCompletePractice,
  hasNextChar = false,
  onNextChar,
}: XingCanvasProps) {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [boardSize, setBoardSize] = useState(320);
  const [underlayOpacity, setUnderlayOpacity] = useState(34);
  const [inkColor, setInkColor] = useState(INK_PRESETS[0].color);
  const [brushSize, setBrushSize] = useState(16);
  const [strokeCount, setStrokeCount] = useState(0);
  const [completedBanner, setCompletedBanner] = useState(false);

  // Mutable refs for 60fps pointer drawing without React re-render overhead
  const strokesRef = useRef<CalligraphyStroke[]>([]);
  const activeStrokeRef = useRef<CalligraphyStroke | null>(null);
  const activePointerIdRef = useRef<number | null>(null);

  const activeFontOption =
    XING_FONT_OPTIONS.find((f) => f.key === selectedFont) ??
    XING_FONT_OPTIONS[0];

  const redrawAll = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const size = boardSize;
    if (canvas.width !== Math.round(size * dpr) || canvas.height !== Math.round(size * dpr)) {
      canvas.width = Math.round(size * dpr);
      canvas.height = Math.round(size * dpr);
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    for (const stroke of strokesRef.current) {
      renderStroke(ctx, stroke, size);
    }
    if (activeStrokeRef.current) {
      renderStroke(ctx, activeStrokeRef.current, size);
    }
  }, [boardSize]);

  // Observe responsive board size (280px–340px)
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const next = Math.max(260, Math.min(340, Math.round(rect.width)));
      if (next > 0) setBoardSize(next);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Redraw when board resizes
  useEffect(() => {
    redrawAll();
  }, [redrawAll]);

  // Reset canvas whenever character changes
  useEffect(() => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    activePointerIdRef.current = null;
    setStrokeCount(0);
    setCompletedBanner(false);
    redrawAll();
  }, [character, redrawAll]);

  const handleUndo = useCallback(() => {
    if (strokesRef.current.length === 0) return;
    strokesRef.current = strokesRef.current.slice(0, -1);
    setStrokeCount(strokesRef.current.length);
    setCompletedBanner(false);
    redrawAll();
  }, [redrawAll]);

  const handleClear = useCallback(() => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setStrokeCount(0);
    setCompletedBanner(false);
    redrawAll();
  }, [redrawAll]);

  // Keyboard shortcut Ctrl+Z / Cmd+Z for undo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;
        e.preventDefault();
        handleUndo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo]);

  const getNormalizedPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
      y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
    };
  };

  const computeBrushRadius = (
    velocityPxPerMs: number,
    e: React.PointerEvent<HTMLCanvasElement>,
    prevRadius: number | null,
    isStart: boolean,
  ): number => {
    const baseRadius = (brushSize * 0.5) / boardSize;
    // Velocity curve: slow/press -> rich full brush, fast flick -> sharp taper
    const velocityFactor = 0.28 + 0.88 * Math.exp(-velocityPxPerMs * 1.45);

    let targetFactor = velocityFactor;
    if (e.pointerType === 'pen' && e.pressure > 0) {
      const pressureFactor = 0.3 + e.pressure * 0.98;
      targetFactor = pressureFactor * 0.65 + velocityFactor * 0.35;
    } else if (isStart) {
      targetFactor = Math.max(velocityFactor, 1.05);
    }

    const targetRadius = Math.max(
      1.1 / boardSize,
      Math.min((brushSize * 0.72) / boardSize, baseRadius * targetFactor),
    );

    if (prevRadius === null) return targetRadius;
    // Smooth interpolation for organic brush bristle lag
    return prevRadius * 0.62 + targetRadius * 0.38;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    activePointerIdRef.current = e.pointerId;

    const { x, y } = getNormalizedPoint(e);
    const radius = computeBrushRadius(0.05, e, null, true);

    const newStroke: CalligraphyStroke = {
      color: inkColor,
      points: [{ x, y, t: performance.now(), radius }],
    };
    activeStrokeRef.current = newStroke;
    setCompletedBanner(false);
    redrawAll();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    const stroke = activeStrokeRef.current;
    if (!stroke) return;
    e.preventDefault();

    const { x, y } = getNormalizedPoint(e);
    const now = performance.now();
    const prev = stroke.points[stroke.points.length - 1];

    const distPx = Math.hypot((x - prev.x) * boardSize, (y - prev.y) * boardSize);
    if (distPx < 1.2) return;

    const dt = Math.max(1, now - prev.t);
    const velocity = distPx / dt;
    const radius = computeBrushRadius(velocity, e, prev.radius, false);

    stroke.points.push({ x, y, t: now, radius });
    redrawAll();
  };

  const finishStroke = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    activePointerIdRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const stroke = activeStrokeRef.current;
    if (!stroke) return;

    // Add subtle tapered calligraphy exit tip on fast flicks
    if (stroke.points.length >= 2) {
      const last = stroke.points[stroke.points.length - 1];
      const prev = stroke.points[stroke.points.length - 2];
      const dx = last.x - prev.x;
      const dy = last.y - prev.y;
      const distPx = Math.hypot(dx * boardSize, dy * boardSize);
      const dt = Math.max(1, last.t - prev.t);
      const exitVel = distPx / dt;

      if (exitVel > 0.3 && distPx > 0.5) {
        const tailSteps = 3;
        const unitX = dx / (distPx / boardSize);
        const unitY = dy / (distPx / boardSize);
        const stepLen = Math.min(4.5, exitVel * 3.5) / boardSize;

        for (let k = 1; k <= tailSteps; k++) {
          const factor = 1 - k / (tailSteps + 1);
          stroke.points.push({
            x: Math.max(0, Math.min(1, last.x + unitX * stepLen * k * 0.55)),
            y: Math.max(0, Math.min(1, last.y + unitY * stepLen * k * 0.55)),
            t: last.t + k * 4,
            radius: Math.max(0.8 / boardSize, last.radius * factor * 0.72),
          });
        }
      }
    }

    strokesRef.current = [...strokesRef.current, stroke];
    activeStrokeRef.current = null;
    setStrokeCount(strokesRef.current.length);
    redrawAll();
  };

  const handleMarkDone = () => {
    onCompletePractice(character);
    setCompletedBanner(true);
  };

  return (
    <div className="rounded-2xl border border-[#E7E0D6] bg-white p-4 sm:p-5 shadow-xs">
      {/* Top bar: Xing Font style selector & Grid selector */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5 border-b border-[#F1ECE4] pb-3.5">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-xs font-medium text-stone-500">
            <Brush className="h-3.5 w-3.5 text-[#C83E37]" />
            Thể Hành thư:
          </span>
          {XING_FONT_OPTIONS.map((font) => {
            const active = font.key === selectedFont;
            return (
              <button
                key={font.key}
                type="button"
                onClick={() => onSelectFont(font.key)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#C83E37] text-white shadow-2xs'
                    : 'bg-[#FAF8F5] text-stone-600 hover:bg-stone-200/70'
                }`}
              >
                {font.label}
              </button>
            );
          })}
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

      {/* Main workspace: Board + Brush Controls */}
      <div className="flex flex-col items-center gap-5 md:flex-row md:items-start md:justify-center">
        {/* Square Calligraphy Paper Board */}
        <div className="flex flex-col items-center">
          <div
            ref={boardRef}
            className="relative aspect-square w-[280px] sm:w-[330px] overflow-hidden rounded-xl border border-[#E5DDD2] bg-[#FFFEFA] shadow-inner select-none"
          >
            {/* Rice paper subtle radial texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0)_55%,rgba(232,223,209,0.28)_100%)]"
            />

            {/* Grid overlay */}
            <GridBackground grid={grid} />

            {/* Underlay calligraphy model */}
            {underlayOpacity > 0 && (
              <div
                aria-hidden="true"
                style={{ opacity: underlayOpacity / 100 }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center select-none transition-opacity duration-150"
              >
                <span
                  className={`${activeFontOption.className} text-[215px] sm:text-[250px] leading-none text-[#1C1917]`}
                  lang="zh-Hans"
                >
                  {character}
                </span>
              </div>
            )}

            {/* Interactive high-DPI brush canvas */}
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishStroke}
              onPointerCancel={finishStroke}
              className="relative z-10 h-full w-full touch-none cursor-crosshair"
            />

            {/* Subtle corner badge showing stroke count */}
            <div className="pointer-events-none absolute bottom-2 right-2.5 z-20 rounded-md bg-white/85 px-2 py-0.5 text-[11px] font-medium text-stone-500 backdrop-blur-xs">
              {strokeCount === 0
                ? 'Đưa bút vẽ trực tiếp'
                : `${strokeCount} nét đã viết`}
            </div>
          </div>

          {/* Quick canvas actions under board */}
          <div className="mt-3 flex w-full max-w-[330px] items-center justify-between gap-2">
            <button
              type="button"
              onClick={handleUndo}
              disabled={strokeCount === 0}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-stone-200/70 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Undo2 className="h-3.5 w-3.5" />
              Hoàn tác
            </button>
            <button
              type="button"
              onClick={handleClear}
              disabled={strokeCount === 0}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#E5DDD2] bg-[#FAF8F5] px-3 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-stone-200/70 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Xóa bảng
            </button>
          </div>
        </div>

        {/* Right controls panel */}
        <div className="w-full max-w-[330px] flex-1 space-y-4 md:max-w-xs">
          {/* Ink color presets */}
          <div className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 p-3.5">
            <div className="mb-2 text-xs font-semibold text-[#1C1917]">
              Màu mực bút lông
            </div>
            <div className="grid grid-cols-3 gap-2">
              {INK_PRESETS.map((preset) => {
                const active = inkColor === preset.color;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setInkColor(preset.color)}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-1.5 text-xs font-medium transition ${
                      active
                        ? 'border-[#1C1917] bg-white text-[#1C1917] shadow-2xs'
                        : 'border-transparent bg-white/60 text-stone-600 hover:bg-white'
                    }`}
                  >
                    <span
                      className="h-3.5 w-3.5 rounded-full ring-1 ring-black/15"
                      style={{ backgroundColor: preset.color }}
                    />
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brush size slider */}
          <div className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 p-3.5">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1C1917]">Độ dày ngòi bút</span>
              <span className="font-medium text-[#C83E37]">{brushSize}px</span>
            </div>
            <input
              type="range"
              min={8}
              max={28}
              step={1}
              value={brushSize}
              onChange={(e) => setBrushSize(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-[#C83E37]"
            />
            <div className="mt-1 flex justify-between text-[10px] text-stone-400">
              <span>Thanh mảnh</span>
              <span>Vừa tay</span>
              <span>Đậm nét</span>
            </div>
          </div>

          {/* Reference font underlay opacity slider */}
          <div className="rounded-xl border border-[#EFE9E1] bg-[#FAF8F5]/80 p-3.5">
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-[#1C1917]">
                <Eye className="h-3.5 w-3.5 text-stone-500" />
                Độ rõ chữ mẫu ({activeFontOption.label})
              </span>
              <span className="font-medium text-[#C83E37]">{underlayOpacity}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={85}
              step={1}
              value={underlayOpacity}
              onChange={(e) => setUnderlayOpacity(Number(e.target.value))}
              className="h-1.5 w-full cursor-pointer accent-[#C83E37]"
            />
            <div className="mt-1 flex justify-between text-[10px] text-stone-400">
              <span>0% (Tự viết)</span>
              <span>35% (Đồ nét)</span>
              <span>85% (Đậm)</span>
            </div>
          </div>

          {/* Tip note for touch/pen pressure */}
          <p className="rounded-xl bg-[#FAF8F5] px-3 py-2 text-[11px] leading-relaxed text-stone-500">
            <strong className="text-stone-700">Mẹo bút lông:</strong> Di chuyển chậm để tạo nét đậm, lướt nhanh để vẩy đuôi thanh thoát. Hỗ trợ chuột, cảm ứng và bút cảm lực.
          </p>

          {/* Complete practice CTA */}
          {completedBanner ? (
            <div className="rounded-xl border border-[#15803D]/30 bg-[#15803D]/8 p-3 text-center">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D]">
                <CheckCircle2 className="h-4 w-4" />
                Đã lưu lượt luyện viết Hành thư chữ 「{character}」!
              </div>
              <div className="mt-2.5 flex gap-2">
                <button
                  type="button"
                  onClick={handleClear}
                  className="flex-1 rounded-lg border border-[#15803D]/30 bg-white py-1.5 text-xs font-semibold text-[#15803D] hover:bg-[#15803D]/5"
                >
                  Viết lại
                </button>
                {hasNextChar && onNextChar && (
                  <button
                    type="button"
                    onClick={onNextChar}
                    className="inline-flex flex-1 items-center justify-center gap-1 rounded-lg bg-[#15803D] py-1.5 text-xs font-semibold text-white hover:bg-[#166534]"
                  >
                    Chữ tiếp theo
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleMarkDone}
              disabled={strokeCount === 0}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#166534] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-stone-300"
            >
              <CheckCircle2 className="h-4 w-4" />
              Hoàn thành nét viết
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
