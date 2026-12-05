import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { Loader2, PenTool, RotateCcw, Trash2, WifiOff, X } from 'lucide-react';
import { CHAR_INFO_MAP } from '../../data';
import { getDictBridge, type DictInkStroke } from '../../utils/dictionary';
import GridBackground from '../writing/GridBackground';

interface HandwritingCanvasProps {
  onSelectChar: (char: string) => void;
  onClose?: () => void;
  compact?: boolean;
}

const OFFLINE_CHARS_BY_STROKES: Record<number, string[]> = {
  1: ['一', '乙'],
  2: ['二', '人', '八', '十', '了', '力', '又', '刀'],
  3: ['三', '大', '口', '山', '女', '子', '小', '工', '己', '马', '门', '也', '飞', '习'],
  4: ['不', '中', '天', '太', '夫', '王', '木', '水', '火', '手', '心', '日', '月', '友', '少', '见', '牛', '车', '文', '方', '书', '气', '开', '五', '长'],
  5: ['写', '去', '生', '本', '正', '白', '目', '石', '禾', '立', '龙', '出', '东', '北', '四', '古', '可', '叫', '台', '司', '记', '他', '它'],
  6: ['关', '好', '安', '字', '存', '买', '休', '吃', '同', '名', '向', '在', '地', '多', '岁', '年', '早', '有', '次', '死', '兴', '西', '她', '那', '吗', '问'],
  7: ['来', '你', '我', '这', '还', '进', '远', '找', '把', '报', '坐', '走', '足', '身', '里', '听', '吹', '吧', '呀', '纸'],
  8: ['卖', '学', '国', '实', '宝', '定', '官', '空', '放', '话', '知', '经', '视'],
  9: ['语', '看', '科', '秋', '种', '穿', '突', '结', '给', '统', '美', '要', '觉', '茶', '药'],
  10: ['读', '课', '谁', '钱', '站', '笑', '笔', '爱', '家', '高', '校', '样', '桌', '难'],
  11: ['着', '菜', '唱', '眼', '脸', '脚', '银'],
  12: ['跑', '等', '谢', '椅', '喝', '游'],
  13: ['跳', '路', '错', '睡'],
  14: ['演', '需'],
  16: ['镜'],
};

function getOfflineQuickPickChars(strokeCount: number): string[] {
  if (strokeCount <= 0) return [];
  const picked: string[] = [];
  const seen = new Set<string>();
  const addFromBucket = (n: number) => {
    const list = OFFLINE_CHARS_BY_STROKES[n];
    if (!list) return;
    for (const ch of list) {
      if (picked.length >= 10) break;
      if (!seen.has(ch) && CHAR_INFO_MAP[ch]) {
        seen.add(ch);
        picked.push(ch);
      }
    }
  };
  addFromBucket(strokeCount);
  if (picked.length < 10) addFromBucket(strokeCount - 1);
  if (picked.length < 10) addFromBucket(strokeCount + 1);
  return picked;
}

function drawStrokePath(
  ctx: CanvasRenderingContext2D,
  stroke: DictInkStroke,
): void {
  const { xs, ys } = stroke;
  if (xs.length === 0) return;

  ctx.beginPath();
  ctx.moveTo(xs[0], ys[0]);
  if (xs.length === 1) {
    ctx.lineTo(xs[0] + 0.1, ys[0] + 0.1);
  } else {
    for (let i = 1; i < xs.length - 1; i += 1) {
      const midX = (xs[i] + xs[i + 1]) / 2;
      const midY = (ys[i] + ys[i + 1]) / 2;
      ctx.quadraticCurveTo(xs[i], ys[i], midX, midY);
    }
    const last = xs.length - 1;
    ctx.lineTo(xs[last], ys[last]);
  }
  ctx.stroke();
}

export default function HandwritingCanvas({
  onSelectChar,
  onClose,
  compact = false,
}: HandwritingCanvasProps) {
  const width = compact ? 240 : 280;
  const height = compact ? 200 : 240;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<DictInkStroke[]>([]);
  const activeStrokeRef = useRef<DictInkStroke | null>(null);
  const startTimeRef = useRef<number>(0);
  const debounceTimerRef = useRef<number | null>(null);
  const reqSeqRef = useRef<number>(0);

  const [strokes, setStrokes] = useState<DictInkStroke[]>([]);
  const [candidates, setCandidates] = useState<string[]>([]);
  const [isRecognizing, setIsRecognizing] = useState(false);
  const [isOfflineFallback, setIsOfflineFallback] = useState(false);

  const cancelDebounce = useCallback(() => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
  }, []);

  const redrawCanvas = useCallback(
    (list: DictInkStroke[], active?: DictInkStroke | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const computedColor =
        typeof window !== 'undefined'
          ? window.getComputedStyle(canvas).color
          : '#1C1917';
      ctx.strokeStyle = computedColor || '#1C1917';
      ctx.lineWidth = compact ? 5.5 : 6.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      for (const s of list) {
        drawStrokePath(ctx, s);
      }
      if (active) {
        drawStrokePath(ctx, active);
      }
    },
    [width, height, compact],
  );

  // Redraw when strokes or active theme changes
  useEffect(() => {
    redrawCanvas(strokes, activeStrokeRef.current);
  }, [strokes, redrawCanvas]);

  useEffect(() => {
    if (typeof MutationObserver === 'undefined') return;
    const observer = new MutationObserver(() => {
      redrawCanvas(strokesRef.current, activeStrokeRef.current);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-custom-dark'],
    });
    return () => observer.disconnect();
  }, [redrawCanvas]);

  useEffect(() => {
    return () => {
      cancelDebounce();
      reqSeqRef.current += 1;
    };
  }, [cancelDebounce]);

  const runRecognition = useCallback(
    async (ink: DictInkStroke[]) => {
      if (ink.length === 0) {
        setCandidates([]);
        setIsRecognizing(false);
        setIsOfflineFallback(false);
        return;
      }

      const bridge = getDictBridge();
      if (!bridge?.recognizeHandwriting) {
        setIsRecognizing(false);
        setIsOfflineFallback(true);
        setCandidates([]);
        return;
      }

      const seq = ++reqSeqRef.current;
      setIsRecognizing(true);
      setIsOfflineFallback(false);

      try {
        const formattedInk: number[][][] = ink.map((s) => [s.xs, s.ys, s.ts]);
        const res = await bridge.recognizeHandwriting(
          formattedInk,
          width,
          height,
        );
        if (seq !== reqSeqRef.current) return;

        if (res?.ok && Array.isArray(res.candidates) && res.candidates.length > 0) {
          setCandidates(res.candidates.slice(0, 10));
          setIsOfflineFallback(false);
        } else if (res?.ok && Array.isArray(res.candidates)) {
          setCandidates([]);
          setIsOfflineFallback(false);
        } else {
          setCandidates([]);
          setIsOfflineFallback(true);
        }
      } catch {
        if (seq !== reqSeqRef.current) return;
        setCandidates([]);
        setIsOfflineFallback(true);
      } finally {
        if (seq === reqSeqRef.current) {
          setIsRecognizing(false);
        }
      }
    },
    [width, height],
  );

  const scheduleRecognition = useCallback(
    (ink: DictInkStroke[]) => {
      cancelDebounce();
      if (ink.length === 0) {
        reqSeqRef.current += 1;
        setCandidates([]);
        setIsRecognizing(false);
        setIsOfflineFallback(false);
        return;
      }
      debounceTimerRef.current = window.setTimeout(() => {
        void runRecognition(ink);
      }, 250);
    },
    [cancelDebounce, runRecognition],
  );

  const getRelativePoint = (
    e: ReactPointerEvent<HTMLCanvasElement>,
  ): { x: number; y: number } => {
    const rect = e.currentTarget.getBoundingClientRect();
    const scaleX = width / (rect.width || width);
    const scaleY = height / (rect.height || height);
    const x = Math.max(0, Math.min(width, (e.clientX - rect.left) * scaleX));
    const y = Math.max(0, Math.min(height, (e.clientY - rect.top) * scaleY));
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    cancelDebounce();
    if (strokesRef.current.length === 0) {
      startTimeRef.current = Date.now();
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y } = getRelativePoint(e);
    const t = Math.max(0, Date.now() - startTimeRef.current);
    const newStroke: DictInkStroke = { xs: [x], ys: [y], ts: [t] };
    activeStrokeRef.current = newStroke;
    redrawCanvas(strokesRef.current, newStroke);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const active = activeStrokeRef.current;
    if (!active) return;
    e.preventDefault();
    const { x, y } = getRelativePoint(e);
    const lastX = active.xs[active.xs.length - 1];
    const lastY = active.ys[active.ys.length - 1];
    if (Math.hypot(x - lastX, y - lastY) < 1.5) return;

    active.xs.push(x);
    active.ys.push(y);
    active.ts.push(Math.max(0, Date.now() - startTimeRef.current));
    redrawCanvas(strokesRef.current, active);
  };

  const finishStroke = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const active = activeStrokeRef.current;
    if (!active) return;
    activeStrokeRef.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const nextStrokes = [...strokesRef.current, active];
    strokesRef.current = nextStrokes;
    setStrokes(nextStrokes);
    redrawCanvas(nextStrokes, null);
    scheduleRecognition(nextStrokes);
  };

  const handleUndo = () => {
    if (strokesRef.current.length === 0) return;
    const nextStrokes = strokesRef.current.slice(0, -1);
    strokesRef.current = nextStrokes;
    setStrokes(nextStrokes);
    redrawCanvas(nextStrokes, null);
    scheduleRecognition(nextStrokes);
  };

  const handleClear = useCallback(() => {
    cancelDebounce();
    reqSeqRef.current += 1;
    activeStrokeRef.current = null;
    strokesRef.current = [];
    setStrokes([]);
    setCandidates([]);
    setIsRecognizing(false);
    setIsOfflineFallback(false);
    redrawCanvas([], null);
  }, [cancelDebounce, redrawCanvas]);

  const handlePickChar = (ch: string) => {
    onSelectChar(ch);
    handleClear();
  };

  const offlineQuickPick = useMemo(
    () => (isOfflineFallback ? getOfflineQuickPickChars(strokes.length) : []),
    [isOfflineFallback, strokes.length],
  );

  const displayedCandidates = isOfflineFallback ? offlineQuickPick : candidates;

  return (
    <div className="rounded-2xl border border-[#E7E2DA] bg-white p-3.5 shadow-sm space-y-3">
      {/* Header & Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
          <PenTool className="w-3.5 h-3.5 text-[#C83E37]" />
          <span>Viết tay tìm chữ Hán</span>
          <span className="ml-1 rounded-full bg-[#F5F1EB] border border-[#E7E2DA] px-2 py-0.5 text-[11px] font-medium text-stone-600">
            {strokes.length} nét
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleUndo}
            disabled={strokes.length === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#1C1917] hover:bg-[#F5F1EB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            title="Hoàn tác nét vừa vẽ"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Hoàn tác</span>
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={strokes.length === 0}
            className="inline-flex items-center gap-1 rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#1C1917] hover:bg-red-50 hover:text-[#C83E37] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            title="Xóa toàn bộ bảng"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Xóa bảng</span>
          </button>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center rounded-lg border border-[#E7E2DA] bg-[#FAF8F5] p-1 text-stone-500 hover:text-[#1C1917] hover:bg-[#F5F1EB] cursor-pointer transition-colors"
              aria-label="Đóng bảng viết tay"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Candidate Bar */}
      <div className="min-h-[44px] rounded-xl border border-[#EDE8E0] bg-[#FAF8F5] px-2.5 py-1.5 flex items-center gap-1.5 overflow-x-auto">
        {isRecognizing ? (
          <div className="flex items-center gap-2 text-xs text-stone-500 px-1">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C83E37]" />
            <span>Đang nhận diện nét viết...</span>
          </div>
        ) : displayedCandidates.length > 0 ? (
          <>
            <span className="text-[11px] font-medium text-stone-500 shrink-0 mr-1">
              {isOfflineFallback ? 'Gợi ý theo số nét:' : 'Chọn chữ:'}
            </span>
            {displayedCandidates.map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => handlePickChar(ch)}
                className="font-kai shrink-0 min-w-[36px] h-9 px-2 rounded-lg border border-[#E7E2DA] bg-white text-xl leading-none text-[#1C1917] hover:border-[#C83E37] hover:text-[#C83E37] hover:bg-[#FAF8F5] active:scale-95 transition-all cursor-pointer flex items-center justify-center shadow-2xs"
                title={`Chèn chữ "${ch}"`}
              >
                {ch}
              </button>
            ))}
          </>
        ) : (
          <span className="text-xs text-stone-500 px-1">
            {strokes.length === 0
              ? 'Vẽ từng nét chữ Hán vào ô bên dưới để nhận diện tự động.'
              : isOfflineFallback
                ? 'Chưa có gợi ý khớp số nét — thử vẽ tiếp hoặc chọn lại.'
                : 'Không tìm thấy chữ phù hợp, hãy thử viết rõ nét hơn.'}
          </span>
        )}
      </div>

      {/* Canvas Board */}
      <div className="flex flex-col items-center">
        <div
          style={{ width, height }}
          className="relative overflow-hidden rounded-xl border border-[#E7E2DA] bg-[#FAF8F5] shadow-inner select-none"
        >
          <GridBackground grid="mi" />
          <canvas
            ref={canvasRef}
            style={{ width, height }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishStroke}
            onPointerCancel={finishStroke}
            className="relative z-10 block touch-none cursor-crosshair text-[#1C1917]"
          />
        </div>
      </div>

      {/* Subtle Offline Notice */}
      {isOfflineFallback && (
        <div className="flex items-start gap-1.5 rounded-lg border border-amber-200/80 bg-amber-50/70 px-2.5 py-1.5 text-[11px] text-amber-800">
          <WifiOff className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>
            Chế độ ngoại tuyến — hãy kiểm tra kết nối để nhận diện viết tay
            chính xác nhất
          </span>
        </div>
      )}
    </div>
  );
}
