import { useEffect, useRef, type ReactNode } from 'react';
import type { AppPage, PageTransitionId } from '../../types';
import { useSettingsStore } from '../../store/useSettingsStore';

const PAGE_ORDER: AppPage[] = [
  'dashboard',
  'lessons',
  'vocab',
  'dictionary',
  'listening',
  'reading',
  'radicals',
  'grammar',
  'writing',
  'quiz',
];

function getTransitionClass(
  mode: PageTransitionId,
  direction: 'forward' | 'backward',
): string {
  switch (mode) {
    case 'smart-slide':
      return direction === 'forward'
        ? 'xhz-page-smart-forward'
        : 'xhz-page-smart-backward';
    case 'fade-scale':
      return 'xhz-page-fade-scale';
    case 'blur-fade':
      return 'xhz-page-blur-fade';
    case 'slide-up':
      return 'xhz-page-slide-up';
    case 'flip-3d':
      return direction === 'forward'
        ? 'xhz-page-flip-forward'
        : 'xhz-page-flip-backward';
    case 'ink-brush':
      return direction === 'forward'
        ? 'xhz-page-ink-brush-forward'
        : 'xhz-page-ink-brush-backward';
    case 'none':
    default:
      return '';
  }
}

interface PageTransitionProps {
  page: AppPage;
  children: ReactNode;
}

export default function PageTransition({ page, children }: PageTransitionProps) {
  const { settings } = useSettingsStore();
  const prevPageRef = useRef<AppPage>(page);
  const directionRef = useRef<'forward' | 'backward'>('forward');

  if (prevPageRef.current !== page) {
    const prevIdx = PAGE_ORDER.indexOf(prevPageRef.current);
    const nextIdx = PAGE_ORDER.indexOf(page);
    directionRef.current = nextIdx >= prevIdx ? 'forward' : 'backward';
  }

  useEffect(() => {
    prevPageRef.current = page;
  }, [page]);

  const direction = directionRef.current;
  const animClass = getTransitionClass(settings.pageTransition, direction);
  const isInkBrush = settings.pageTransition === 'ink-brush';

  return (
    <div className="relative overflow-x-clip">
      <div key={page} className={animClass}>
        {children}
      </div>

      {isInkBrush && (
        <div
          key={`veil-${page}`}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-20 flex items-center ${
            direction === 'forward'
              ? 'xhz-brush-veil-forward'
              : 'xhz-brush-veil-backward'
          }`}
        >
          <svg
            viewBox="0 0 800 220"
            preserveAspectRatio="none"
            className="w-full h-48 sm:h-60 opacity-80"
          >
            <defs>
              <linearGradient
                id="xhz-brush-veil-grad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#1B1917" stopOpacity="0" />
                <stop offset="28%" stopColor="#1B1917" stopOpacity="0.14" />
                <stop offset="52%" stopColor="#262523" stopOpacity="0.22" />
                <stop offset="76%" stopColor="#1B1917" stopOpacity="0.11" />
                <stop offset="100%" stopColor="#1B1917" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M16,112 C136,72 288,58 446,84 C572,106 680,78 784,102 C694,138 552,150 412,128 C268,106 134,146 16,112 Z"
              fill="url(#xhz-brush-veil-grad)"
            />
            <path
              d="M56,148 C206,124 388,138 556,122 C644,114 720,126 764,138 C648,160 492,158 336,154 C222,150 132,164 56,148 Z"
              fill="url(#xhz-brush-veil-grad)"
              opacity="0.55"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
