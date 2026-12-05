import type { GridStyle } from './utils';

interface GridBackgroundProps {
  grid: GridStyle;
  className?: string;
}

export default function GridBackground({
  grid,
  className = '',
}: GridBackgroundProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full select-none ${className}`}
    >
      {/* Subtle warm rice-paper outer frame */}
      <rect
        x="1"
        y="1"
        width="98"
        height="98"
        rx="2"
        fill="none"
        stroke={grid === 'blank' ? '#E5DDD2' : 'rgba(200, 62, 55, 0.38)'}
        strokeWidth={grid === 'blank' ? '0.7' : '0.9'}
      />

      {grid !== 'blank' && (
        <>
          {/* Horizontal and vertical center axes (Điền tự cách — 田字格) */}
          <line
            x1="50"
            y1="1"
            x2="50"
            y2="99"
            stroke="rgba(200, 62, 55, 0.28)"
            strokeWidth="0.6"
            strokeDasharray="2.5 2.5"
          />
          <line
            x1="1"
            y1="50"
            x2="99"
            y2="50"
            stroke="rgba(200, 62, 55, 0.28)"
            strokeWidth="0.6"
            strokeDasharray="2.5 2.5"
          />
        </>
      )}

      {grid === 'mi' && (
        <>
          {/* Diagonals (Mễ tự cách — 米字格) */}
          <line
            x1="1"
            y1="1"
            x2="99"
            y2="99"
            stroke="rgba(200, 62, 55, 0.2)"
            strokeWidth="0.55"
            strokeDasharray="2.2 2.8"
          />
          <line
            x1="99"
            y1="1"
            x2="1"
            y2="99"
            stroke="rgba(200, 62, 55, 0.2)"
            strokeWidth="0.55"
            strokeDasharray="2.2 2.8"
          />
        </>
      )}
    </svg>
  );
}
