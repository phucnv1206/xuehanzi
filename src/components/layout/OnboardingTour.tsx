import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BookOpenText,
  Check,
  ClipboardCheck,
  Network,
  PenTool,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';

const ONBOARDING_STORAGE_KEY = 'xuehanzi_onboarding_v1';
const ONBOARDING_VERSION = 1;

interface OnboardingState {
  completed: boolean;
  version: number;
  completedAt: number;
}

export function isOnboardingCompleted(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(ONBOARDING_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as Partial<OnboardingState>;
    return parsed?.completed === true;
  } catch {
    return false;
  }
}

export function markOnboardingCompleted(): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: OnboardingState = {
      completed: true,
      version: ONBOARDING_VERSION,
      completedAt: Date.now(),
    };
    window.localStorage.setItem(ONBOARDING_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage write errors
  }
}

interface TourStep {
  id: string;
  targetSelector?: string;
  title: string;
  description: string;
  icon: typeof Sparkles;
}

const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'Chào mừng đến với XueHanzi!',
    description:
      'Trợ lý học tiếng Trung HSK 1–4, Đời sống, Luyện đọc và Thư pháp ngay trên máy. Hãy điểm qua nhanh 6 tính năng chính trong vài giây nhé.',
    icon: Sparkles,
  },
  {
    id: 'vocab',
    targetSelector: '[data-tour="nav-vocab"]',
    title: 'Từ vựng & Thẻ SRS',
    description:
      'Học HSK 2.0 (1.200 từ), HSK 3.0 mới (3.181 từ) & Đời sống kèm Flashcard SRS và phát âm chuẩn.',
    icon: BookOpen,
  },
  {
    id: 'reading',
    targetSelector: '[data-tour="nav-reading"]',
    title: 'Luyện đọc phân cấp',
    description:
      'Đọc kho đoạn văn HSK 2.0 & 3.0 đa chủ đề, chạm vào từ để tra nghĩa nhanh và nghe đọc nối tiếp cả bài.',
    icon: BookOpenText,
  },
  {
    id: 'radicals',
    targetSelector: '[data-tour="nav-radicals"]',
    title: 'Bộ thủ & Ngữ pháp',
    description:
      'Học chiết tự theo bộ thủ liên tưởng và 48 mẫu câu ngữ pháp cốt lõi HSK 1–4.',
    icon: Network,
  },
  {
    id: 'writing',
    targetSelector: '[data-tour="nav-writing"]',
    title: 'Luyện viết Khải & Hành thư',
    description:
      'Chấm nét chuẩn Khải thư 100% ngoại tuyến và luyện bút lông Hành thư.',
    icon: PenTool,
  },
  {
    id: 'quiz',
    targetSelector: '[data-tour="nav-quiz"]',
    title: '9 chế độ Kiểm tra',
    description:
      'Tự kiểm tra qua trắc nghiệm, nghe hiểu, điền từ, sắp xếp câu và viết nhớ chữ.',
    icon: ClipboardCheck,
  },
  {
    id: 'settings',
    targetSelector: '[data-tour="settings-btn"]',
    title: 'Cài đặt & Chạy nền (≡)',
    description:
      'Chỉnh tốc độ đọc, đổi 4 phông nền, bật Windows Tray Icon gợi ý 10 từ mỗi ngày và kiểm tra cập nhật.',
    icon: SlidersHorizontal,
  },
];

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

interface OnboardingTourProps {
  isOpen: boolean;
  onComplete: () => void;
}

const SPOTLIGHT_PAD = 6;
const POPOVER_GAP = 16;
const VIEWPORT_MARGIN = 12;

export default function OnboardingTour({
  isOpen,
  onComplete,
}: OnboardingTourProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
  const [viewport, setViewport] = useState({ width: 1280, height: 800 });
  const [cardHeight, setCardHeight] = useState(210);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const step = TOUR_STEPS[stepIndex] ?? TOUR_STEPS[0];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === TOUR_STEPS.length - 1;

  // Reset to step 0 whenever reopened
  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
    }
  }, [isOpen]);

  const measureTarget = useCallback(() => {
    if (typeof window === 'undefined') return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setViewport({ width: vw, height: vh });

    if (!step.targetSelector) {
      setTargetRect(null);
      return;
    }

    const el = document.querySelector(step.targetSelector);
    if (!el) {
      setTargetRect(null);
      return;
    }

    const rect = el.getBoundingClientRect();
    const isVisible =
      rect.width > 0 &&
      rect.height > 0 &&
      rect.right > 0 &&
      rect.bottom > 0 &&
      rect.left < vw &&
      rect.top < vh;

    if (!isVisible) {
      setTargetRect(null);
      return;
    }

    setTargetRect({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
    });
  }, [step.targetSelector]);

  useLayoutEffect(() => {
    if (!isOpen) return;
    measureTarget();
    window.addEventListener('resize', measureTarget);
    window.addEventListener('scroll', measureTarget, true);
    return () => {
      window.removeEventListener('resize', measureTarget);
      window.removeEventListener('scroll', measureTarget, true);
    };
  }, [isOpen, measureTarget]);

  useLayoutEffect(() => {
    if (!isOpen || !cardRef.current) return;
    const measured = cardRef.current.getBoundingClientRect().height;
    if (measured > 0 && Math.abs(measured - cardHeight) > 2) {
      setCardHeight(measured);
    }
  }, [isOpen, stepIndex, targetRect, cardHeight]);

  const handleFinish = useCallback(() => {
    markOnboardingCompleted();
    onComplete();
  }, [onComplete]);

  const handleNext = useCallback(() => {
    if (isLast) {
      handleFinish();
    } else {
      setStepIndex((prev) => Math.min(TOUR_STEPS.length - 1, prev + 1));
    }
  }, [isLast, handleFinish]);

  const handlePrev = useCallback(() => {
    setStepIndex((prev) => Math.max(0, prev - 1));
  }, []);

  // Keyboard shortcuts: Escape skips, ArrowRight/Enter advances, ArrowLeft goes back
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        handleFinish();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      } else if (
        event.key === 'Enter' &&
        !(event.target instanceof HTMLButtonElement)
      ) {
        event.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleFinish, handleNext, handlePrev]);

  if (!isOpen) return null;

  const StepIcon = step.icon;

  // Compute spotlight & smart popover placement (generous 420px width prevents footer overflow even at 108% fontScale)
  const cardWidth = Math.min(420, viewport.width - VIEWPORT_MARGIN * 2);

  let spotlightStyle: CSSProperties | null = null;
  let popoverStyle: CSSProperties | null = null;
  let arrowPlacement: 'top' | 'bottom' | null = null;
  let arrowLeft = 24;

  if (targetRect) {
    const spotTop = Math.max(4, targetRect.top - SPOTLIGHT_PAD);
    const spotLeft = Math.max(4, targetRect.left - SPOTLIGHT_PAD);
    const spotWidth = Math.min(
      viewport.width - spotLeft - 4,
      targetRect.width + SPOTLIGHT_PAD * 2,
    );
    const spotHeight = Math.min(
      viewport.height - spotTop - 4,
      targetRect.height + SPOTLIGHT_PAD * 2,
    );

    spotlightStyle = {
      top: spotTop,
      left: spotLeft,
      width: spotWidth,
      height: spotHeight,
    };

    const targetCenterX = spotLeft + spotWidth / 2;
    const clampedLeft = Math.min(
      Math.max(VIEWPORT_MARGIN, targetCenterX - cardWidth / 2),
      viewport.width - cardWidth - VIEWPORT_MARGIN,
    );

    const spaceBelow = viewport.height - (spotTop + spotHeight) - POPOVER_GAP;
    const spaceAbove = spotTop - POPOVER_GAP;
    const placeAbove = spaceBelow < cardHeight + VIEWPORT_MARGIN && spaceAbove > spaceBelow;

    const topPos = placeAbove
      ? Math.max(VIEWPORT_MARGIN, spotTop - POPOVER_GAP - cardHeight)
      : Math.min(
          viewport.height - cardHeight - VIEWPORT_MARGIN,
          spotTop + spotHeight + POPOVER_GAP,
        );

    popoverStyle = {
      top: topPos,
      left: clampedLeft,
      width: cardWidth,
    };

    arrowPlacement = placeAbove ? 'bottom' : 'top';
    arrowLeft = Math.min(
      Math.max(20, targetCenterX - clampedLeft - 7),
      cardWidth - 34,
    );
  }

  return (
    <div
      className="fixed inset-0 z-[70]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-tour-title"
    >
      {/* Dim interaction blocker (centered steps get full backdrop; targeted steps use spotlight box-shadow cutout) */}
      <div
        className={`fixed inset-0 ${
          spotlightStyle ? 'bg-transparent' : 'bg-stone-950/60 backdrop-blur-[2px]'
        }`}
        aria-hidden="true"
      />

      {/* Spotlight Cutout around highlighted UI element */}
      {spotlightStyle && (
        <div
          className="fixed pointer-events-none rounded-[14px] transition-all duration-200 ease-out"
          style={{
            ...spotlightStyle,
            boxShadow:
              '0 0 0 9999px rgba(15, 14, 13, 0.58), 0 0 0 2.5px #C83E37, 0 0 22px 4px rgba(200, 62, 55, 0.42)',
          }}
          aria-hidden="true"
        />
      )}

      {/* Tooltip / Coach-Mark Card */}
      <div
        ref={cardRef}
        className={
          popoverStyle
            ? 'fixed z-10 w-[min(420px,calc(100vw-24px))] transition-all duration-200 ease-out'
            : 'fixed z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(420px,calc(100vw-24px))]'
        }
        style={popoverStyle ?? undefined}
      >
        <div className="relative rounded-2xl bg-white border border-[#E7E2DA] shadow-2xl p-5 space-y-4">
          {/* Pointer Arrow */}
          {arrowPlacement === 'top' && (
            <span
              className="absolute -top-[7px] w-3.5 h-3.5 rotate-45 bg-white border-t border-l border-[#E7E2DA]"
              style={{ left: arrowLeft }}
              aria-hidden="true"
            />
          )}
          {arrowPlacement === 'bottom' && (
            <span
              className="absolute -bottom-[7px] w-3.5 h-3.5 rotate-45 bg-white border-b border-r border-[#E7E2DA]"
              style={{ left: arrowLeft }}
              aria-hidden="true"
            />
          )}

          {/* Header Row: Icon + Step Badge + Skip X */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {isFirst ? (
                <div className="w-10 h-10 rounded-xl bg-[#C83E37] text-white flex items-center justify-center shadow-sm shrink-0">
                  <span className="font-kai text-xl font-bold leading-none">
                    学
                  </span>
                </div>
              ) : (
                <div className="w-9 h-9 rounded-xl bg-red-50 text-[#C83E37] border border-red-200/70 flex items-center justify-center shrink-0">
                  <StepIcon className="w-4 h-4" />
                </div>
              )}

              <div className="min-w-0">
                <span className="inline-flex items-center text-[11px] font-bold uppercase tracking-wider text-[#C83E37]">
                  Bước {stepIndex + 1} / {TOUR_STEPS.length}
                </span>
                <h2
                  id="onboarding-tour-title"
                  className="text-base font-bold text-[#1C1917] leading-snug"
                >
                  {step.title}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={handleFinish}
              aria-label="Đóng hướng dẫn"
              title="Bỏ qua hướng dẫn (Esc)"
              className="p-1.5 rounded-lg text-stone-400 hover:text-[#1C1917] hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Concise Description */}
          <p className="text-sm text-stone-600 leading-relaxed">
            {step.description}
          </p>

          {/* Footer: 2 neat rows so controls never overflow even at 108% large font */}
          <div className="pt-3 border-t border-[#E7E2DA] space-y-3">
            {/* Row 1: Progress Dots */}
            <div className="flex items-center justify-between gap-2">
              <div
                className="flex items-center gap-1.5"
                aria-label={`Tiến độ hướng dẫn ${stepIndex + 1} trên ${TOUR_STEPS.length}`}
              >
                {TOUR_STEPS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStepIndex(idx)}
                    aria-label={`Chuyển đến bước ${idx + 1}: ${item.title}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === stepIndex
                        ? 'w-6 bg-[#C83E37]'
                        : idx < stepIndex
                          ? 'w-2 bg-[#C83E37]/45'
                          : 'w-2 bg-stone-300 hover:bg-stone-400'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-medium text-stone-400 tabular-nums whitespace-nowrap shrink-0">
                {stepIndex + 1} / {TOUR_STEPS.length}
              </span>
            </div>

            {/* Row 2: Action Controls */}
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleFinish}
                className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-stone-500 hover:text-[#1C1917] hover:bg-stone-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Bỏ qua
              </button>

              <div className="flex items-center gap-2 shrink-0">
                {!isFirst && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FAF8F5] hover:bg-stone-100 text-stone-700 border border-[#E7E2DA] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                    <span>Quay lại</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#C83E37] hover:bg-[#A9322C] text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>
                    {isFirst
                      ? 'Bắt đầu hướng dẫn'
                      : isLast
                        ? 'Bắt đầu học!'
                        : 'Tiếp theo'}
                  </span>
                  {isLast ? (
                    <Check className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
