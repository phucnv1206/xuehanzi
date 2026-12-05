import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { ArrowLeft, ArrowRight, Check, X } from 'lucide-react';
import { TOUR_GUIDES, type TourScope } from '../../data/tourGuides';

const ONBOARDING_STORAGE_KEY = 'xuehanzi_onboarding_v1';
const TOURS_SEEN_STORAGE_KEY = 'xuehanzi_tours_seen_v1';
const ONBOARDING_VERSION = 1;

interface OnboardingState {
  completed: boolean;
  version: number;
  completedAt: number;
}

interface ToursSeenState {
  version: number;
  dismissedAll?: boolean;
  seen: Partial<Record<TourScope, number>>;
}

function readToursSeenState(): ToursSeenState {
  if (typeof window === 'undefined') {
    return { version: ONBOARDING_VERSION, seen: {} };
  }
  try {
    const raw = window.localStorage.getItem(TOURS_SEEN_STORAGE_KEY);
    if (!raw) {
      return { version: ONBOARDING_VERSION, seen: {} };
    }
    const parsed = JSON.parse(raw) as Partial<ToursSeenState>;
    return {
      version:
        typeof parsed?.version === 'number'
          ? parsed.version
          : ONBOARDING_VERSION,
      dismissedAll: parsed?.dismissedAll === true,
      seen:
        parsed?.seen && typeof parsed.seen === 'object'
          ? { ...parsed.seen }
          : {},
    };
  } catch {
    return { version: ONBOARDING_VERSION, seen: {} };
  }
}

function writeToursSeenState(state: ToursSeenState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TOURS_SEEN_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage write errors
  }
}

function writeLegacyOnboardingCompleted(): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: OnboardingState = {
      completed: true,
      version: ONBOARDING_VERSION,
      completedAt: Date.now(),
    };
    window.localStorage.setItem(
      ONBOARDING_STORAGE_KEY,
      JSON.stringify(payload),
    );
  } catch {
    // Ignore storage write errors
  }
}

export function isTourSeen(scope: TourScope): boolean {
  if (typeof window === 'undefined') return true;
  const toursState = readToursSeenState();
  if (toursState.dismissedAll) return true;
  if (typeof toursState.seen[scope] === 'number') return true;

  if (scope === 'main') {
    try {
      const raw = window.localStorage.getItem(ONBOARDING_STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw) as Partial<OnboardingState>;
      return parsed?.completed === true;
    } catch {
      return false;
    }
  }

  return false;
}

export function markTourSeen(scope: TourScope): void {
  if (typeof window === 'undefined') return;
  const toursState = readToursSeenState();
  toursState.seen[scope] = Date.now();
  writeToursSeenState(toursState);

  if (scope === 'main') {
    writeLegacyOnboardingCompleted();
  }
}

export function dismissAllTours(): void {
  if (typeof window === 'undefined') return;
  const toursState = readToursSeenState();
  toursState.dismissedAll = true;
  if (typeof toursState.seen.main !== 'number') {
    toursState.seen.main = Date.now();
  }
  writeToursSeenState(toursState);
  writeLegacyOnboardingCompleted();
}

export function resetAllTours(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(TOURS_SEEN_STORAGE_KEY);
    window.localStorage.removeItem(ONBOARDING_STORAGE_KEY);
  } catch {
    // Ignore storage write errors
  }
}

export function isOnboardingCompleted(): boolean {
  return isTourSeen('main');
}

export function markOnboardingCompleted(): void {
  markTourSeen('main');
}

interface TargetRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface OnboardingTourProps {
  isOpen: boolean;
  scope?: TourScope;
  onComplete: () => void;
  onDismissAll?: () => void;
}

const SPOTLIGHT_PAD = 6;
const POPOVER_GAP = 16;
const VIEWPORT_MARGIN = 12;

export default function OnboardingTour({
  isOpen,
  scope = 'main',
  onComplete,
  onDismissAll,
}: OnboardingTourProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [targetRect, setTargetRect] = useState<TargetRect | null>(null);
  const [viewport, setViewport] = useState({ width: 1280, height: 800 });
  const [cardHeight, setCardHeight] = useState(210);
  const cardRef = useRef<HTMLDivElement | null>(null);

  const config = TOUR_GUIDES[scope] ?? TOUR_GUIDES.main;
  const steps = config.steps;
  const safeIndex = Math.min(stepIndex, Math.max(0, steps.length - 1));
  const step = steps[safeIndex] ?? steps[0];
  const isFirst = safeIndex === 0;
  const isLast = safeIndex === steps.length - 1;

  // Reset to step 0 whenever reopened or scope changes
  useEffect(() => {
    if (isOpen) {
      setStepIndex(0);
    }
  }, [isOpen, scope]);

  const measureTarget = useCallback(() => {
    if (typeof window === 'undefined') return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    setViewport({ width: vw, height: vh });

    if (!step?.targetSelector) {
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
  }, [step?.targetSelector]);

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

  // Smoothly scroll target into view and re-measure after scroll settles
  useEffect(() => {
    if (!isOpen || !step?.targetSelector || typeof window === 'undefined') {
      return;
    }
    const el = document.querySelector(step.targetSelector);
    if (!el) return;

    el.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
      inline: 'nearest',
    });

    const t1 = window.setTimeout(measureTarget, 120);
    const t2 = window.setTimeout(measureTarget, 320);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isOpen, scope, safeIndex, step?.targetSelector, measureTarget]);

  useLayoutEffect(() => {
    if (!isOpen || !cardRef.current) return;
    const measured = cardRef.current.getBoundingClientRect().height;
    if (measured > 0 && Math.abs(measured - cardHeight) > 2) {
      setCardHeight(measured);
    }
  }, [isOpen, scope, safeIndex, targetRect, cardHeight]);

  const handleFinish = useCallback(() => {
    markTourSeen(scope);
    onComplete();
  }, [scope, onComplete]);

  const handleDismissAll = useCallback(() => {
    dismissAllTours();
    if (onDismissAll) {
      onDismissAll();
    } else {
      onComplete();
    }
  }, [onDismissAll, onComplete]);

  const handleNext = useCallback(() => {
    if (isLast) {
      handleFinish();
    } else {
      setStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
    }
  }, [isLast, handleFinish, steps.length]);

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

  if (!isOpen || !step) return null;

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
    const placeAbove =
      spaceBelow < cardHeight + VIEWPORT_MARGIN && spaceAbove > spaceBelow;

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

          {/* Header Row: Icon + Tour Badge + Skip X */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {scope === 'main' && isFirst ? (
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
                <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-red-50 border border-red-200/70 text-[10px] font-bold uppercase tracking-wider text-[#C83E37]">
                    {config.badgeLabel}
                  </span>
                  <span className="text-[11px] font-semibold text-stone-400 tabular-nums">
                    Bước {safeIndex + 1} / {steps.length}
                  </span>
                </div>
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
                aria-label={`Tiến độ hướng dẫn ${safeIndex + 1} trên ${steps.length}`}
              >
                {steps.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStepIndex(idx)}
                    aria-label={`Chuyển đến bước ${idx + 1}: ${item.title}`}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === safeIndex
                        ? 'w-6 bg-[#C83E37]'
                        : idx < safeIndex
                          ? 'w-2 bg-[#C83E37]/45'
                          : 'w-2 bg-stone-300 hover:bg-stone-400'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-medium text-stone-400 tabular-nums whitespace-nowrap shrink-0">
                {safeIndex + 1} / {steps.length}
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
                    {scope === 'main'
                      ? isFirst
                        ? 'Bắt đầu hướng dẫn'
                        : isLast
                          ? 'Bắt đầu học!'
                          : 'Tiếp theo'
                      : isLast
                        ? 'Đã hiểu!'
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

            {scope !== 'main' && (
              <div className="flex justify-start pt-0.5">
                <button
                  type="button"
                  onClick={handleDismissAll}
                  className="text-[11px] font-medium text-stone-400 hover:text-[#C83E37] underline underline-offset-2 transition-colors cursor-pointer"
                >
                  Tắt hướng dẫn tự động
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
