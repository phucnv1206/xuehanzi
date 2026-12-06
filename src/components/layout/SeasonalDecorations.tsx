import type { CSSProperties } from 'react';

export type SeasonalDecorationKind = 'christmas' | 'new-year' | 'lunar-new-year';

interface SeasonalDecorationsProps {
  season: SeasonalDecorationKind | null;
}

/* =========================================================
   Static Lightweight Particle Configurations (deterministic, zero re-alloc)
   ========================================================= */

interface SnowItem {
  left: string;
  size: number;
  dur: string;
  delay: string;
  drift: string;
  opacity: number;
  glyph: string;
}

const SNOWFLAKES: readonly SnowItem[] = [
  { left: '5%', size: 14, dur: '11.8s', delay: '-1.2s', drift: '20px', opacity: 0.72, glyph: '❄' },
  { left: '15%', size: 11, dur: '14.4s', delay: '-6.1s', drift: '-18px', opacity: 0.58, glyph: '❅' },
  { left: '25%', size: 15, dur: '12.6s', delay: '-8.4s', drift: '22px', opacity: 0.74, glyph: '✻' },
  { left: '35%', size: 11, dur: '15.0s', delay: '-2.7s', drift: '-20px', opacity: 0.56, glyph: '❄' },
  { left: '46%', size: 14, dur: '11.6s', delay: '-6.8s', drift: '18px', opacity: 0.68, glyph: '❅' },
  { left: '56%', size: 12, dur: '13.8s', delay: '-0.9s', drift: '-20px', opacity: 0.62, glyph: '✻' },
  { left: '66%', size: 15, dur: '12.8s', delay: '-7.3s', drift: '22px', opacity: 0.72, glyph: '❄' },
  { left: '76%', size: 11, dur: '14.6s', delay: '-4.1s', drift: '-18px', opacity: 0.58, glyph: '❅' },
  { left: '86%', size: 14, dur: '11.9s', delay: '-9.5s', drift: '18px', opacity: 0.68, glyph: '✻' },
  { left: '94%', size: 13, dur: '13.4s', delay: '-3.1s', drift: '-18px', opacity: 0.64, glyph: '❄' },
];

interface BulbItem {
  left: string;
  top: number;
  color: string;
  dur: string;
  delay: string;
}

const CHRISTMAS_BULBS: readonly BulbItem[] = [
  { left: '4%', top: 10, color: '#EF4444', dur: '2.2s', delay: '0s' },
  { left: '13%', top: 16, color: '#FACC15', dur: '2.7s', delay: '0.4s' },
  { left: '22%', top: 10, color: '#22C55E', dur: '2.4s', delay: '0.9s' },
  { left: '31%', top: 15, color: '#38BDF8', dur: '2.9s', delay: '0.2s' },
  { left: '40%', top: 16, color: '#EF4444', dur: '2.5s', delay: '1.1s' },
  { left: '49%', top: 9, color: '#FACC15', dur: '2.1s', delay: '0.6s' },
  { left: '58%', top: 15, color: '#22C55E', dur: '2.8s', delay: '1.3s' },
  { left: '67%', top: 16, color: '#38BDF8', dur: '2.3s', delay: '0.3s' },
  { left: '76%', top: 10, color: '#EF4444', dur: '2.6s', delay: '0.8s' },
  { left: '85%', top: 15, color: '#FACC15', dur: '2.2s', delay: '1.5s' },
  { left: '94%', top: 11, color: '#38BDF8', dur: '2.5s', delay: '0.7s' },
];

interface SpringPetalItem {
  left: string;
  size: number;
  dur: string;
  delay: string;
  opacity: number;
  tint: 'gold' | 'warm' | 'blush';
}

const SPRING_MAI_PETALS: readonly SpringPetalItem[] = [
  { left: '22%', size: 15, dur: '11.4s', delay: '-1.6s', opacity: 0.78, tint: 'gold' },
  { left: '34%', size: 13, dur: '13.2s', delay: '-5.4s', opacity: 0.72, tint: 'warm' },
  { left: '46%', size: 16, dur: '12.0s', delay: '-8.2s', opacity: 0.8, tint: 'gold' },
  { left: '58%', size: 13, dur: '14.0s', delay: '-2.8s', opacity: 0.74, tint: 'blush' },
  { left: '69%', size: 15, dur: '11.8s', delay: '-6.5s', opacity: 0.78, tint: 'gold' },
  { left: '79%', size: 14, dur: '13.6s', delay: '-9.7s', opacity: 0.74, tint: 'warm' },
  { left: '88%', size: 16, dur: '12.4s', delay: '-3.9s', opacity: 0.8, tint: 'gold' },
  { left: '96%', size: 13, dur: '13.8s', delay: '-7.1s', opacity: 0.72, tint: 'blush' },
  { left: '104%', size: 15, dur: '12.6s', delay: '-0.8s', opacity: 0.76, tint: 'gold' },
];

/* =========================================================
   Sub-renderers
   ========================================================= */

function ChristmasLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* 1. Full-bleed frosted winter wonderland backdrop (GPU-light, zero heavy filters) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#EEF6FC]">
        <img
          src="./assets/christmas-bg.jpg"
          alt=""
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover object-center opacity-92 select-none"
        />
        {/* Soft icy-white center mist vignette so app cards stay super crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 64% at 50% 54%, rgba(242, 248, 253, 0.64) 0%, rgba(242, 248, 253, 0.24) 64%, rgba(242, 248, 253, 0) 100%)',
          }}
        />
      </div>

      {/* 2. Slim twinkling fairy-light garland below the 64px header */}
      <div className="fixed top-16 left-0 right-0 z-20 h-9 overflow-hidden pointer-events-none">
        <svg
          viewBox="0 0 1440 34"
          preserveAspectRatio="none"
          className="w-full h-8 block opacity-85"
        >
          <path
            d="M0,4 Q120,20 240,7 Q360,20 480,7 Q600,20 720,7 Q840,20 960,7 Q1080,20 1200,7 Q1320,20 1440,5"
            fill="none"
            stroke="#1E3A5F"
            strokeWidth="1.4"
            opacity="0.45"
          />
          <path
            d="M0,5 Q120,21 240,8 Q360,21 480,8 Q600,21 720,8 Q840,21 960,8 Q1080,21 1200,8 Q1320,21 1440,6"
            fill="none"
            stroke="#BAE6FD"
            strokeWidth="1"
            strokeDasharray="6 6"
            opacity="0.72"
          />
        </svg>

        {CHRISTMAS_BULBS.map((bulb, idx) => {
          const style: CSSProperties = {
            left: bulb.left,
            top: `${bulb.top}px`,
            backgroundColor: bulb.color,
            ['--bulb-dur' as string]: bulb.dur,
            ['--bulb-delay' as string]: bulb.delay,
          };
          return (
            <span
              key={idx}
              className="xhz-bulb-twinkle absolute w-2 h-2.5 rounded-full -translate-x-1/2 ring-1 ring-white/75"
              style={style}
            />
          );
        })}
      </div>

      {/* 3. 10 gentle falling snowflakes (pure transform + opacity, low RAM) */}
      <div className="fixed inset-0 z-10 overflow-hidden pointer-events-none">
        {SNOWFLAKES.map((flake, idx) => {
          const style: CSSProperties = {
            left: flake.left,
            top: '-24px',
            fontSize: `${flake.size}px`,
            color: idx % 2 === 0 ? '#38BDF8' : '#7DD3FC',
            ['--snow-dur' as string]: flake.dur,
            ['--snow-delay' as string]: flake.delay,
            ['--snow-drift' as string]: flake.drift,
            ['--snow-opacity' as string]: flake.opacity,
          };
          return (
            <span
              key={idx}
              className="xhz-snow-fall absolute leading-none"
              style={style}
            >
              {flake.glyph}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function SpringMiniLanternCoinSvg({ isLunar }: { isLunar: boolean }) {
  return (
    <svg
      viewBox="0 0 92 142"
      className="w-16 h-24 sm:w-[74px] sm:h-28 overflow-visible"
    >
      {/* Top golden cord bar */}
      <line x1="28" y1="0" x2="28" y2="16" stroke="#D97706" strokeWidth="1.8" />
      <line x1="68" y1="0" x2="68" y2="24" stroke="#D97706" strokeWidth="1.6" />

      {/* Swinging mini red silk lantern */}
      <g
        className="xhz-spring-lantern-swing"
        style={{ transformOrigin: '28px 16px' }}
      >
        <rect
          x="18"
          y="16"
          width="20"
          height="5"
          rx="2"
          fill="#D97706"
          stroke="#FEF08A"
          strokeWidth="0.9"
        />
        <ellipse
          cx="28"
          cy="41"
          rx="18"
          ry="21"
          fill={isLunar ? '#DC2626' : '#C83E37'}
          stroke="#991B1B"
          strokeWidth="1.2"
        />
        <ellipse
          cx="28"
          cy="41"
          rx="10"
          ry="20.5"
          fill="none"
          stroke="#991B1B"
          strokeWidth="0.9"
          opacity="0.7"
        />
        <polygon
          points="28,29 39,41 28,53 17,41"
          fill="#FEF3C7"
          stroke="#D97706"
          strokeWidth="1.1"
        />
        <text
          x="28"
          y="45.2"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#B91C1C"
          fontFamily="'KaiTi', 'STKaiti', serif"
        >
          福
        </text>
        <rect
          x="19"
          y="61"
          width="18"
          height="4.5"
          rx="1.8"
          fill="#D97706"
          stroke="#FEF08A"
          strokeWidth="0.9"
        />
        <circle cx="28" cy="69" r="2.6" fill="#DC2626" stroke="#FACC15" strokeWidth="0.9" />
        <line x1="25" y1="72" x2="23" y2="96" stroke="#D97706" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="28" y1="72" x2="28" y2="100" stroke="#DC2626" strokeWidth="1.7" strokeLinecap="round" />
        <line x1="31" y1="72" x2="33" y2="96" stroke="#D97706" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      {/* Swinging lucky golden coin charm */}
      <g
        className="xhz-spring-lantern-swing"
        style={
          {
            transformOrigin: '68px 24px',
            '--swing-delay': '-1.1s',
          } as CSSProperties
        }
      >
        <circle cx="68" cy="39" r="13" fill="#FACC15" stroke="#B45309" strokeWidth="1.5" />
        <circle cx="68" cy="39" r="9.6" fill="none" stroke="#FEF08A" strokeWidth="1" />
        <rect
          x="64.2"
          y="35.2"
          width="7.6"
          height="7.6"
          rx="1"
          fill="#FFFBF0"
          stroke="#B45309"
          strokeWidth="1.1"
        />
        <circle cx="68" cy="54.5" r="2.4" fill="#DC2626" stroke="#FDE047" strokeWidth="0.8" />
        <line x1="65.5" y1="57" x2="64" y2="78" stroke="#DC2626" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="68" y1="57" x2="68" y2="82" stroke="#B91C1C" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="70.5" y1="57" x2="72" y2="78" stroke="#DC2626" strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function SpringNewYearLayer({ isLunar }: { isLunar: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* 1. Full-bleed warm sunlit spring golden-mai painting backdrop (low RAM) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#FFFBF0]">
        <img
          src="./assets/spring-new-year-bg.jpg"
          alt=""
          decoding="async"
          draggable={false}
          className="w-full h-full object-cover object-center opacity-92 select-none"
        />
        {/* Soft warm sunlit cream center mist vignette so app cards stay super crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 64% at 50% 54%, rgba(255, 251, 240, 0.66) 0%, rgba(255, 251, 240, 0.24) 64%, rgba(255, 251, 240, 0) 100%)',
          }}
        />
      </div>

      {/* 2. Subtle swaying top-right decorative mini lantern & lucky coin accent */}
      <div className="fixed top-16 right-3 sm:right-6 z-20 pointer-events-none opacity-90">
        <SpringMiniLanternCoinSvg isLunar={isLunar} />
      </div>

      {/* 3. 9 delicate diagonally drifting golden mai petals (pure transform + opacity) */}
      <div className="fixed inset-0 z-10 overflow-hidden pointer-events-none">
        {SPRING_MAI_PETALS.map((petal, idx) => {
          const fill =
            petal.tint === 'blush' && isLunar
              ? '#FCA5A5'
              : petal.tint === 'warm'
                ? '#FDE047'
                : '#FACC15';
          const stroke = petal.tint === 'blush' && isLunar ? '#EF4444' : '#D97706';
          const style: CSSProperties = {
            left: petal.left,
            top: '-24px',
            ['--petal-dur' as string]: petal.dur,
            ['--petal-delay' as string]: petal.delay,
            ['--petal-opacity' as string]: petal.opacity,
          };
          return (
            <svg
              key={idx}
              width={petal.size}
              height={petal.size}
              viewBox="0 0 24 24"
              className="xhz-spring-petal-diagonal absolute"
              style={style}
            >
              <path
                d="M12,3 C16.5,4.2 19.2,9.2 17.6,14.5 C16.2,19 12.6,21.2 11.4,21.2 C8.2,21.2 5.4,17.2 6.2,12.2 C6.9,7.6 9.2,3.6 12,3 Z"
                fill={fill}
                stroke={stroke}
                strokeWidth="0.9"
                strokeOpacity="0.55"
              />
              <path
                d="M12,6.5 C11.4,10.5 11.2,14.5 11.6,18"
                fill="none"
                stroke="#FFFBEB"
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.7"
              />
            </svg>
          );
        })}
      </div>
    </div>
  );
}

/* =========================================================
   Main Export
   ========================================================= */

export default function SeasonalDecorations({ season }: SeasonalDecorationsProps) {
  if (!season) return null;

  if (season === 'christmas') {
    return <ChristmasLayer />;
  }
  return <SpringNewYearLayer isLunar={season === 'lunar-new-year'} />;
}
