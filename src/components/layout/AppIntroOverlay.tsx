import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { IntroAnimationId } from '../../types';
import SeasonalLogo from './SeasonalLogo';

interface AppIntroOverlayProps {
  style: Exclude<IntroAnimationId, 'off'>;
  onFinish: () => void;
}

const CALLIGRAPHY_PETALS: {
  x: string;
  y: string;
  rot: string;
  delay: string;
  left: string;
  top: string;
  size: number;
}[] = [
  { x: '-58px', y: '-88px', rot: '-140deg', delay: '260ms', left: '46%', top: '48%', size: 12 },
  { x: '68px', y: '-94px', rot: '165deg', delay: '320ms', left: '54%', top: '47%', size: 10 },
  { x: '-84px', y: '-38px', rot: '-95deg', delay: '380ms', left: '44%', top: '52%', size: 9 },
  { x: '90px', y: '-44px', rot: '120deg', delay: '340ms', left: '56%', top: '53%', size: 11 },
  { x: '-42px', y: '-110px', rot: '-200deg', delay: '420ms', left: '50%', top: '45%', size: 8 },
  { x: '48px', y: '-106px', rot: '185deg', delay: '460ms', left: '51%', top: '46%', size: 9 },
];

const INTRO_XMAS_SNOWFLAKES = [
  { left: '4%', size: 17, dur: '5.2s', delay: '-0.6s', drift: '22px', opacity: 0.88, glyph: '❄' },
  { left: '11%', size: 12, dur: '6.4s', delay: '-2.3s', drift: '-18px', opacity: 0.72, glyph: '❅' },
  { left: '19%', size: 19, dur: '4.9s', delay: '-3.8s', drift: '26px', opacity: 0.9, glyph: '✻' },
  { left: '26%', size: 13, dur: '6.1s', delay: '-1.2s', drift: '-20px', opacity: 0.78, glyph: '❄' },
  { left: '34%', size: 16, dur: '5.6s', delay: '-3.1s', drift: '20px', opacity: 0.82, glyph: '❅' },
  { left: '42%', size: 11, dur: '6.7s', delay: '-0.4s', drift: '-16px', opacity: 0.7, glyph: '✻' },
  { left: '49%', size: 18, dur: '5.1s', delay: '-2.7s', drift: '24px', opacity: 0.86, glyph: '❄' },
  { left: '57%', size: 13, dur: '6.3s', delay: '-4.2s', drift: '-22px', opacity: 0.76, glyph: '❅' },
  { left: '64%', size: 16, dur: '5.4s', delay: '-1.8s', drift: '18px', opacity: 0.84, glyph: '✻' },
  { left: '72%', size: 12, dur: '6.5s', delay: '-3.4s', drift: '-18px', opacity: 0.74, glyph: '❄' },
  { left: '79%', size: 18, dur: '5.0s', delay: '-0.9s', drift: '22px', opacity: 0.88, glyph: '❅' },
  { left: '86%', size: 14, dur: '6.0s', delay: '-2.5s', drift: '-20px', opacity: 0.8, glyph: '✻' },
  { left: '92%', size: 17, dur: '5.3s', delay: '-1.5s', drift: '16px', opacity: 0.86, glyph: '❄' },
  { left: '97%', size: 12, dur: '6.2s', delay: '-3.9s', drift: '-14px', opacity: 0.72, glyph: '❅' },
] as const;

const INTRO_SPRING_PETALS = [
  { left: '16%', size: 16, dur: '4.4s', delay: '-0.5s', opacity: 0.88 },
  { left: '25%', size: 13, dur: '5.1s', delay: '-2.1s', opacity: 0.8 },
  { left: '34%', size: 17, dur: '4.2s', delay: '-1.4s', opacity: 0.9 },
  { left: '43%', size: 14, dur: '4.9s', delay: '-3.2s', opacity: 0.82 },
  { left: '52%', size: 16, dur: '4.5s', delay: '-0.9s', opacity: 0.86 },
  { left: '61%', size: 13, dur: '5.2s', delay: '-2.7s', opacity: 0.8 },
  { left: '69%', size: 18, dur: '4.3s', delay: '-1.8s', opacity: 0.92 },
  { left: '77%', size: 14, dur: '4.8s', delay: '-3.6s', opacity: 0.84 },
  { left: '84%', size: 16, dur: '4.6s', delay: '-1.1s', opacity: 0.88 },
  { left: '92%', size: 15, dur: '5.0s', delay: '-2.4s', opacity: 0.84 },
  { left: '99%', size: 17, dur: '4.4s', delay: '-0.3s', opacity: 0.9 },
  { left: '106%', size: 14, dur: '4.7s', delay: '-2.9s', opacity: 0.82 },
] as const;

const INTRO_INK_RAINDROPS = [
  { left: '6%', height: 42, dur: '1.15s', delay: '0.00s', opacity: 0.56, dx: '-8vw' },
  { left: '12%', height: 54, dur: '1.35s', delay: '0.18s', opacity: 0.64, dx: '-9vw' },
  { left: '19%', height: 38, dur: '1.08s', delay: '0.42s', opacity: 0.52, dx: '-7vw' },
  { left: '25%', height: 58, dur: '1.28s', delay: '0.08s', opacity: 0.68, dx: '-10vw' },
  { left: '32%', height: 46, dur: '1.22s', delay: '0.31s', opacity: 0.58, dx: '-8vw' },
  { left: '38%', height: 52, dur: '1.40s', delay: '0.55s', opacity: 0.62, dx: '-9vw' },
  { left: '44%', height: 40, dur: '1.12s', delay: '0.14s', opacity: 0.54, dx: '-8vw' },
  { left: '50%', height: 60, dur: '1.26s', delay: '0.04s', opacity: 0.72, dx: '-9vw' },
  { left: '56%', height: 44, dur: '1.32s', delay: '0.36s', opacity: 0.6, dx: '-8vw' },
  { left: '62%', height: 50, dur: '1.18s', delay: '0.22s', opacity: 0.64, dx: '-9vw' },
  { left: '68%', height: 38, dur: '1.38s', delay: '0.48s', opacity: 0.5, dx: '-7vw' },
  { left: '74%', height: 56, dur: '1.20s', delay: '0.11s', opacity: 0.66, dx: '-10vw' },
  { left: '80%', height: 46, dur: '1.30s', delay: '0.27s', opacity: 0.58, dx: '-8vw' },
  { left: '86%', height: 52, dur: '1.16s', delay: '0.40s', opacity: 0.62, dx: '-9vw' },
  { left: '92%', height: 42, dur: '1.24s', delay: '0.19s', opacity: 0.56, dx: '-8vw' },
  { left: '98%', height: 54, dur: '1.34s', delay: '0.33s', opacity: 0.64, dx: '-9vw' },
] as const;

const INTRO_INK_RAIN_BLOTS = [
  { left: '24%', top: '34%', size: 112, delay: '220ms' },
  { left: '72%', top: '30%', size: 124, delay: '380ms' },
  { left: '50%', top: '50%', size: 156, delay: '520ms' },
  { left: '34%', top: '66%', size: 118, delay: '680ms' },
  { left: '68%', top: '64%', size: 128, delay: '840ms' },
  { left: '52%', top: '38%', size: 108, delay: '1020ms' },
] as const;

const SNOWFLAKE_ARMS = [0, 60, 120, 180, 240, 300] as const;
const SPRING_HERO_PETALS = [
  { angle: 0, delay: '1280ms' },
  { angle: 72, delay: '1340ms' },
  { angle: 144, delay: '1400ms' },
  { angle: 216, delay: '1460ms' },
  { angle: 288, delay: '1520ms' },
] as const;
const SPRING_STAMEN_ANGLES = [
  15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345,
] as const;

const HOLD_MS: Record<Exclude<IntroAnimationId, 'off'>, number> = {
  calligraphy: 1480,
  modern: 1150,
  scroll: 1450,
  'ink-wash': 4000,
  'ink-rain': 4000,
  christmas: 4000,
  'new-year': 4000,
  'lunar-new-year': 4000,
};

function IntroChristmasStarSnowflakeSvg() {
  return (
    <svg
      viewBox="0 0 160 160"
      aria-hidden="true"
      className="w-36 h-36 overflow-visible drop-shadow-[0_10px_24px_rgba(14,116,144,0.34)]"
    >
      <defs>
        <linearGradient id="xhz-intro-xmas-arm" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="45%" stopColor="#E0F2FE" />
          <stop offset="100%" stopColor="#7DD3FC" />
        </linearGradient>
        <radialGradient id="xhz-intro-xmas-core" cx="44%" cy="36%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#E0F2FE" />
          <stop offset="84%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#38BDF8" />
        </radialGradient>
        <linearGradient id="xhz-intro-xmas-rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>

      {/* 6 detailed crystalline star branches */}
      {SNOWFLAKE_ARMS.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 80 80)`}>
          {/* Main crystal spear */}
          <polygon
            points="80,6 87,22 83.6,50 80,58 76.4,50 73,22"
            fill="url(#xhz-intro-xmas-arm)"
            stroke="#0284C7"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Left facet highlight */}
          <polygon
            points="80,9 75.5,22.5 78,49 80,55"
            fill="#FFFFFF"
            opacity="0.86"
          />
          {/* Outer frost V-branches */}
          <path
            d="M80,23 L66,15 M80,23 L94,15"
            fill="none"
            stroke="#0284C7"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M80,23 L66,15 M80,23 L94,15"
            fill="none"
            stroke="#F0F9FF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Mid frost V-branches */}
          <path
            d="M80,36 L61,27 M80,36 L99,27"
            fill="none"
            stroke="#0284C7"
            strokeWidth="3.8"
            strokeLinecap="round"
          />
          <path
            d="M80,36 L61,27 M80,36 L99,27"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Inner frost chevrons */}
          <path
            d="M80,47 L69,41 M80,47 L91,41"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Sparkling crystal diamond tip */}
          <polygon
            points="80,2 82.8,6.5 80,11 77.2,6.5"
            fill="#FFFFFF"
            stroke="#38BDF8"
            strokeWidth="0.7"
          />
        </g>
      ))}

      {/* Inter-arm icy starburst webbing */}
      <polygon
        points="80,38 92,58 115,59 103,80 115,101 92,102 80,122 68,102 45,101 57,80 45,59 68,58"
        fill="#E0F2FE"
        fillOpacity="0.76"
        stroke="#38BDF8"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Central frosted hexagonal crystal chamber */}
      <polygon
        points="80,41 113.8,60.5 113.8,99.5 80,119 46.2,99.5 46.2,60.5"
        fill="url(#xhz-intro-xmas-core)"
        stroke="url(#xhz-intro-xmas-rim)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Crisp inner ice bevel */}
      <polygon
        points="80,47 108.6,63.5 108.6,96.5 80,113 51.4,96.5 51.4,63.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeOpacity="0.92"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IntroSpringMaiBranchSvg({ isLunar }: { isLunar: boolean }) {
  return (
    <svg
      viewBox="0 0 340 240"
      aria-hidden="true"
      className="w-64 h-44 sm:w-80 sm:h-56 overflow-visible drop-shadow-[0_6px_14px_rgba(92,58,28,0.18)]"
    >
      {/* Graceful arching ink-brown mai branch from top-right */}
      <path
        d="M342,10 C286,28 232,54 176,82 C132,104 94,116 56,122"
        fill="none"
        stroke="#5C3A21"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M254,44 C228,68 208,96 186,126"
        fill="none"
        stroke="#6B4426"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M192,74 C162,62 134,58 106,62"
        fill="none"
        stroke="#6B4426"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Clustered blooming golden mai flowers along branch */}
      {[
        { cx: 286, cy: 32, s: 1.05 },
        { cx: 224, cy: 58, s: 0.96 },
        { cx: 158, cy: 86, s: 1.0 },
        { cx: 108, cy: 62, s: 0.85 },
        { cx: 194, cy: 116, s: 0.88 },
        { cx: 74, cy: 118, s: 0.92 },
      ].map((b, i) => (
        <g key={i} transform={`translate(${b.cx} ${b.cy}) scale(${b.s})`}>
          <circle cx="0" cy="-7" r="6" fill="#FEF08A" stroke="#D97706" strokeWidth="0.8" />
          <circle cx="6.7" cy="-2.2" r="6" fill="#FACC15" stroke="#D97706" strokeWidth="0.8" />
          <circle cx="4.1" cy="5.7" r="6" fill="#FEF08A" stroke="#D97706" strokeWidth="0.8" />
          <circle cx="-4.1" cy="5.7" r="6" fill="#FACC15" stroke="#D97706" strokeWidth="0.8" />
          <circle cx="-6.7" cy="-2.2" r="6" fill="#FEF08A" stroke="#D97706" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="3" fill={isLunar ? '#DC2626' : '#EA580C'} />
        </g>
      ))}

      {/* Small unopened golden buds */}
      <circle cx="246" cy="28" r="4" fill="#F59E0B" />
      <circle cx="132" cy="108" r="3.6" fill="#FACC15" />

      {/* Hanging Red Silk Lantern swinging gently from branch */}
      <g
        className="xhz-spring-lantern-swing"
        style={{ transformOrigin: '252px 48px' }}
      >
        <line x1="252" y1="48" x2="252" y2="70" stroke="#D97706" strokeWidth="2.2" />
        <rect x="240" y="69" width="24" height="6" rx="2" fill="#D97706" stroke="#FEF08A" strokeWidth="1" />
        <ellipse
          cx="252"
          cy="97"
          rx="21"
          ry="24"
          fill={isLunar ? '#DC2626' : '#C83E37'}
          stroke="#991B1B"
          strokeWidth="1.4"
        />
        <ellipse cx="252" cy="97" rx="12" ry="23" fill="none" stroke="#991B1B" strokeWidth="1.1" />
        <polygon points="252,83 265,97 252,111 239,97" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
        <text
          x="252"
          y="102"
          textAnchor="middle"
          fontSize="14"
          fontWeight="700"
          fill="#B91C1C"
          fontFamily="'KaiTi', 'STKaiti', serif"
        >
          福
        </text>
        <rect x="241" y="120" width="22" height="5.5" rx="2" fill="#D97706" stroke="#FEF08A" strokeWidth="1" />
        <circle cx="252" cy="129.5" r="3.2" fill="#DC2626" stroke="#FACC15" strokeWidth="1" />
        <line x1="248" y1="133" x2="246" y2="162" stroke="#D97706" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="252" y1="133" x2="252" y2="167" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
        <line x1="256" y1="133" x2="258" y2="162" stroke="#D97706" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Hanging Lucky Golden Coin swinging gently beside the lantern */}
      <g
        className="xhz-spring-lantern-swing"
        style={
          {
            transformOrigin: '198px 74px',
            '--swing-delay': '-1.15s',
          } as CSSProperties
        }
      >
        <line x1="198" y1="74" x2="198" y2="96" stroke="#D97706" strokeWidth="1.8" />
        <circle cx="198" cy="111" r="15" fill="#FACC15" stroke="#B45309" strokeWidth="1.8" />
        <circle cx="198" cy="111" r="11" fill="none" stroke="#FEF08A" strokeWidth="1.1" />
        <rect
          x="193.6"
          y="106.6"
          width="8.8"
          height="8.8"
          rx="1"
          fill="#FFFBF0"
          stroke="#B45309"
          strokeWidth="1.2"
        />
        <circle cx="198" cy="129" r="2.8" fill="#DC2626" stroke="#FDE047" strokeWidth="0.9" />
        <line x1="195" y1="132" x2="193.5" y2="154" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="198" y1="132" x2="198" y2="158" stroke="#B91C1C" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="201" y1="132" x2="202.5" y2="154" stroke="#DC2626" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function IntroSpringBloomingMaiSvg({ isLunar }: { isLunar: boolean }) {
  return (
    <svg
      viewBox="0 0 160 160"
      aria-hidden="true"
      className="w-36 h-36 overflow-visible drop-shadow-[0_10px_26px_rgba(180,83,9,0.3)]"
    >
      <defs>
        <radialGradient id="xhz-intro-mai-petal" cx="50%" cy="62%" r="60%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="46%" stopColor={isLunar ? '#FEF08A' : '#FEF3C7'} />
          <stop offset="82%" stopColor={isLunar ? '#F59E0B' : '#FACC15'} />
          <stop offset="100%" stopColor={isLunar ? '#DC2626' : '#EAB308'} />
        </radialGradient>
        <radialGradient id="xhz-intro-mai-core" cx="46%" cy="40%" r="62%">
          <stop offset="0%" stopColor="#FFFDF5" />
          <stop offset="64%" stopColor={isLunar ? '#FDE68A' : '#FEF3C7'} />
          <stop offset="100%" stopColor={isLunar ? '#F59E0B' : '#FACC15'} />
        </radialGradient>
      </defs>

      {/* 5 layered unfurling golden mai petals */}
      {SPRING_HERO_PETALS.map(({ angle, delay }) => (
        <g key={angle} transform={`rotate(${angle} 80 80)`}>
          <g
            className="xhz-spring-petal-unfurl"
            style={{ '--unfurl-delay': delay } as CSSProperties}
          >
            <path
              d="M80,75 C57,65 44,36 56,19 C65,7 95,7 104,19 C116,36 103,65 80,75 Z"
              fill="url(#xhz-intro-mai-petal)"
              stroke={isLunar ? '#B91C1C' : '#D97706'}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M80,62 C68,51 64,33 71,23 C76,17 84,17 89,23 C96,33 92,51 80,62 Z"
              fill="#FFFFFF"
              opacity="0.34"
            />
            <path
              d="M80,68 L80,31"
              fill="none"
              stroke={isLunar ? '#DC2626' : '#D97706'}
              strokeWidth="1.1"
              strokeLinecap="round"
              opacity="0.28"
            />
          </g>
        </g>
      ))}

      {/* Warm golden stamen halo & core cushion */}
      <circle
        cx="80"
        cy="80"
        r="37"
        fill="url(#xhz-intro-mai-core)"
        stroke={isLunar ? '#DC2626' : '#D97706'}
        strokeWidth="1.8"
        strokeOpacity="0.72"
      />

      {/* Radiating golden stamens */}
      {SPRING_STAMEN_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 80 80)`}>
          <line
            x1="80"
            y1="47"
            x2="80"
            y2="38.5"
            stroke={isLunar ? '#B91C1C' : '#D97706'}
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.78"
          />
          <circle
            cx="80"
            cy="36.6"
            r="2.6"
            fill={isLunar ? '#EF4444' : '#F59E0B'}
            stroke="#FFFBEB"
            strokeWidth="0.7"
          />
        </g>
      ))}
    </svg>
  );
}

const EXIT_MS = 380;

export default function AppIntroOverlay({
  style,
  onFinish,
}: AppIntroOverlayProps) {
  const [exiting, setExiting] = useState(false);
  const finishedRef = useRef(false);

  const triggerExit = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onFinish();
    }, EXIT_MS);
  }, [onFinish]);

  useEffect(() => {
    const holdTimer = window.setTimeout(() => {
      triggerExit();
    }, HOLD_MS[style]);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        triggerExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(holdTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [style, triggerExit]);

  const exitClass =
    style === 'modern' ? 'xhz-intro-exit-up' : 'xhz-intro-exit-zoom';

  const containerStyle: CSSProperties | undefined =
    style === 'christmas'
      ? {
          background:
            'radial-gradient(circle at 50% 44%, #F4FAFF 0%, #E6F2FC 56%, #D7E9F7 100%)',
        }
      : style === 'new-year' || style === 'lunar-new-year'
        ? {
            background:
              'radial-gradient(circle at 50% 44%, #FFFDF5 0%, #FFF7E2 58%, #F9ECC9 100%)',
          }
        : style === 'ink-wash'
          ? {
              background:
                'radial-gradient(circle at 50% 48%, #FAF7F0 0%, #F5F1E8 62%, #EDE7D9 100%)',
            }
          : style === 'ink-rain'
            ? {
                background: '#F9F8F5',
              }
            : undefined;

  const skipHintClass =
    style === 'christmas'
      ? 'text-[#1E3A5F]/80 bg-white/60 px-3 py-1 rounded-full'
      : style === 'new-year' || style === 'lunar-new-year'
        ? 'text-[#5C3D1E]/85 bg-[#FFFDF7]/65 px-3 py-1 rounded-full'
        : style === 'ink-wash'
          ? 'text-[#57524B]/80'
          : style === 'ink-rain'
            ? 'text-[#333333]/80 bg-white/65 px-3 py-1 rounded-full'
            : 'text-stone-400';

  const isSpringIntro = style === 'new-year' || style === 'lunar-new-year';
  const isLunarIntro = style === 'lunar-new-year';

  return (
    <div
      role="presentation"
      onClick={triggerExit}
      style={containerStyle}
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden select-none cursor-pointer ${
        style === 'ink-wash'
          ? 'bg-[#F5F1E8]'
          : style === 'ink-rain'
            ? 'bg-[#F9F8F5]'
            : style === 'christmas'
              ? 'bg-[#EEF6FC]'
              : isSpringIntro
                ? 'bg-[#FFFBF0]'
                : 'bg-[#FAF8F5]'
      } ${exiting ? exitClass : ''}`}
    >
      {/* 1. Calligraphy Classic Intro */}
      {style === 'calligraphy' && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 46%, rgba(200, 62, 55, 0.10) 0%, rgba(200, 62, 55, 0.02) 42%, transparent 72%)',
            }}
          />
          {CALLIGRAPHY_PETALS.map((p, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="xhz-intro-petal pointer-events-none absolute rounded-full"
              style={
                {
                  left: p.left,
                  top: p.top,
                  width: `${p.size}px`,
                  height: `${Math.round(p.size * 0.65)}px`,
                  background:
                    idx % 2 === 0
                      ? 'linear-gradient(135deg, #E25B53, #C83E37)'
                      : 'linear-gradient(135deg, #F59E0B, #D97706)',
                  '--petal-x': p.x,
                  '--petal-y': p.y,
                  '--petal-rot': p.rot,
                  '--petal-delay': p.delay,
                } as CSSProperties
              }
            />
          ))}

          <div className="relative flex flex-col items-center">
            <div className="relative w-32 h-32 flex items-center justify-center mb-5">
              <span
                aria-hidden="true"
                className="xhz-intro-ring-1 pointer-events-none absolute inset-3 rounded-full border-2 border-[#C83E37]/45"
              />
              <span
                aria-hidden="true"
                className="xhz-intro-ring-2 pointer-events-none absolute inset-3 rounded-full border border-amber-500/40"
              />
              <svg
                aria-hidden="true"
                viewBox="0 0 140 140"
                className="pointer-events-none absolute inset-0 w-full h-full -rotate-90"
              >
                <circle
                  cx="70"
                  cy="70"
                  r="58"
                  fill="none"
                  stroke="#C83E37"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="xhz-intro-brush"
                  opacity="0.7"
                />
              </svg>
              <div className="xhz-intro-seal relative w-20 h-20 rounded-2xl bg-[#C83E37] text-white flex items-center justify-center shadow-xl shadow-[#C83E37]/30 overflow-hidden">
                <div className="absolute inset-1.5 rounded-xl border border-white/30 pointer-events-none" />
                <span className="font-kai text-5xl font-bold leading-none drop-shadow-xs">
                  学
                </span>
                <span
                  aria-hidden="true"
                  className="xhz-intro-shimmer pointer-events-none absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
              </div>
            </div>

            <div className="xhz-intro-title flex items-baseline gap-2.5">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#1C1917]">
                XueHanzi
              </span>
              <span className="font-kai text-2xl sm:text-3xl font-bold text-[#C83E37]">
                学汉字
              </span>
            </div>

            <p className="xhz-intro-sub mt-2.5 text-sm font-medium text-stone-500 flex items-center gap-2">
              <span>HSK 3.0 (1–9)</span>
              <span className="w-1 h-1 rounded-full bg-[#C83E37]/60" />
              <span>Thư pháp</span>
              <span className="w-1 h-1 rounded-full bg-[#C83E37]/60" />
              <span>v{__APP_VERSION__}</span>
            </p>
          </div>
        </>
      )}

      {/* 2. Modern Intro */}
      {style === 'modern' && (
        <>
          <div
            aria-hidden="true"
            className="xhz-intro-orb pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full blur-3xl opacity-25"
            style={{ background: '#C83E37' }}
          />
          <div
            aria-hidden="true"
            className="xhz-intro-orb pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-20"
            style={{ background: '#D97706', animationDelay: '1.2s' }}
          />

          <div className="xhz-intro-modern-pop relative flex flex-col items-center">
            <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-[#D64841] to-[#A9322C] text-white flex items-center justify-center shadow-2xl shadow-[#C83E37]/30 overflow-hidden mb-5">
              <span className="font-kai text-5xl font-bold leading-none">
                学
              </span>
              <span
                aria-hidden="true"
                className="xhz-intro-shimmer pointer-events-none absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />
            </div>

            <div className="flex items-center gap-2.5">
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1C1917]">
                XueHanzi
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#C83E37]/10 text-[#C83E37] border border-[#C83E37]/25">
                v{__APP_VERSION__}
              </span>
            </div>

            <p className="xhz-intro-sub mt-2 text-sm text-stone-500">
              Không gian học tiếng Trung HSK 3.0 hiện đại
            </p>

            <div className="mt-6 w-44 h-1 rounded-full bg-stone-200/80 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C83E37] to-amber-500"
                style={{
                  animation:
                    'xhz-intro-scroll-unroll 920ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both',
                  transformOrigin: 'left center',
                }}
              />
            </div>
          </div>
        </>
      )}

      {/* 3. Scroll Intro */}
      {style === 'scroll' && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(217, 119, 6, 0.08) 0%, transparent 65%)',
            }}
          />

          <div className="relative flex items-center justify-center px-6 w-full max-w-xl">
            <div className="xhz-intro-scroll-body relative flex items-center w-full">
              <div className="w-4 sm:w-5 h-56 rounded-full bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 shadow-lg border border-amber-950/30 shrink-0 z-10" />

              <div className="relative flex-1 h-48 bg-white border-y-2 border-amber-700/25 shadow-xl flex flex-col items-center justify-center px-6 overflow-hidden">
                <div className="pointer-events-none absolute inset-2.5 border border-[#C83E37]/20 rounded-sm" />

                <div className="xhz-intro-seal w-14 h-14 rounded-xl bg-[#C83E37] text-white flex items-center justify-center shadow-md mb-3">
                  <span className="font-kai text-3xl font-bold leading-none">
                    学
                  </span>
                </div>

                <div className="xhz-intro-title flex items-baseline gap-2">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#1C1917]">
                    XueHanzi
                  </span>
                  <span className="font-kai text-xl sm:text-2xl font-bold text-[#C83E37]">
                    学汉字
                  </span>
                </div>

                <p className="xhz-intro-sub mt-1.5 text-xs sm:text-sm text-stone-500 italic">
                  “Học mỗi ngày · Vững từng nét chữ”
                </p>
              </div>

              <div className="w-4 sm:w-5 h-56 rounded-full bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 shadow-lg border border-amber-950/30 shrink-0 z-10" />
            </div>
          </div>
        </>
      )}

      {/* 4. Thủy Mặc · Giọt mực (4s Harmonized Falling-Ink-to-Painting Intro) */}
      {style === 'ink-wash' && (
        <>
          <div
            aria-hidden="true"
            className="xhz-ink-painting-reveal pointer-events-none absolute inset-0 overflow-hidden"
          >
            <img
              src="./assets/ink-wash-bg.jpg"
              alt=""
              decoding="async"
              draggable={false}
              className="w-full h-full object-cover object-center select-none"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 64% 60% at 50% 50%, rgba(248, 245, 238, 0.74) 0%, rgba(248, 245, 238, 0.30) 56%, rgba(248, 245, 238, 0) 100%)',
              }}
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            <span className="xhz-ink-impact-ring absolute w-28 h-28 rounded-full border-[1.5px] border-[#1F1E1C]/50" />
            <span
              className="xhz-ink-impact-ring absolute w-24 h-24 rounded-full border border-[#4A4640]/35"
              style={{ animationDelay: '880ms' }}
            />

            <svg
              viewBox="0 0 220 220"
              className="xhz-ink-impact-splash absolute w-56 h-56 sm:w-64 sm:h-64"
            >
              <defs>
                <radialGradient id="xhz-ink-splash-core" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#141312" stopOpacity="0.88" />
                  <stop offset="46%" stopColor="#262421" stopOpacity="0.52" />
                  <stop offset="78%" stopColor="#3F3C37" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#3F3C37" stopOpacity="0" />
                </radialGradient>
              </defs>
              <path
                d="M112,42 C136,40 162,56 172,78 C184,104 180,136 160,158 C140,180 104,186 78,172 C52,158 38,128 44,98 C50,68 82,44 112,42 Z"
                fill="url(#xhz-ink-splash-core)"
              />
              <g fill="#1B1917" opacity="0.72">
                <path d="M110,72 C116,46 122,34 118,24 C112,34 106,50 104,72 Z" />
                <path d="M142,88 C164,74 178,66 190,64 C178,74 162,84 146,96 Z" />
                <path d="M144,126 C168,136 184,146 192,156 C178,150 160,142 140,134 Z" />
                <path d="M108,148 C104,172 98,186 92,196 C100,184 108,170 116,148 Z" />
                <path d="M74,126 C52,138 36,148 26,154 C40,142 56,130 72,118 Z" />
                <path d="M76,88 C56,74 42,64 32,56 C46,66 62,76 80,82 Z" />
                <circle cx="152" cy="48" r="3.4" />
                <circle cx="182" cy="110" r="2.8" />
                <circle cx="154" cy="176" r="3.1" />
                <circle cx="64" cy="172" r="2.7" />
                <circle cx="36" cy="108" r="3.2" />
                <circle cx="64" cy="46" r="2.6" />
              </g>
            </svg>

            <svg
              viewBox="0 0 36 52"
              className="xhz-ink-drop-fall w-7 h-10 sm:w-8 sm:h-11 drop-shadow-[0_6px_10px_rgba(20,19,18,0.28)]"
            >
              <defs>
                <radialGradient id="xhz-ink-drop-fill" cx="38%" cy="62%" r="60%">
                  <stop offset="0%" stopColor="#3B3834" />
                  <stop offset="48%" stopColor="#191816" />
                  <stop offset="100%" stopColor="#0C0B0A" />
                </radialGradient>
              </defs>
              <path
                d="M18 3 C18 3 31 21 31 33.5 C31 41.5 25.2 48 18 48 C10.8 48 5 41.5 5 33.5 C5 21 18 3 18 3 Z"
                fill="url(#xhz-ink-drop-fill)"
              />
              <path
                d="M13.2 26.5 C10.8 30.8 10.6 36.2 12.8 40.2"
                fill="none"
                stroke="#FAF7F0"
                strokeWidth="2.1"
                strokeLinecap="round"
                opacity="0.48"
              />
              <circle cx="14.4" cy="22.4" r="1.35" fill="#FAF7F0" opacity="0.4" />
            </svg>
          </div>

          <div className="relative z-10 flex flex-col items-center px-6">
            <div className="xhz-ink-logo-emerge relative w-36 h-36 flex items-center justify-center mb-4">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(24, 23, 22, 0.14) 0%, rgba(24, 23, 22, 0.05) 48%, transparent 74%)',
                }}
              />
              <SeasonalLogo inkWash size="xl" />
            </div>

            <div
              className="xhz-ink-logo-emerge flex items-center gap-3"
              style={{ animationDelay: '2320ms' }}
            >
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#181716]">
                  XueHanzi
                </span>
                <span className="font-kai text-2xl sm:text-3xl font-bold text-[#B8332A]">
                  学汉字
                </span>
              </div>

              <span
                aria-label="Ấn triện Thủy Mặc"
                className="inline-flex flex-col items-center justify-center px-1.5 py-1 rounded-md border border-[#B8332A]/70 bg-[#F8F4EA]/85 text-[#B8332A] font-kai text-[11px] font-bold leading-[1.08] shadow-2xs"
              >
                <span>水</span>
                <span>墨</span>
              </span>
            </div>

            <p
              className="xhz-ink-logo-emerge mt-3 text-sm sm:text-[15px] font-medium text-[#4D4841] tracking-wide text-center"
              style={{ animationDelay: '2620ms' }}
            >
              Thủy Mặc · 笔墨山水 · Học tiếng Trung mỗi ngày
            </p>
          </div>
        </>
      )}

      {/* 5. NEW Thủy Mặc · Mưa mực đen trắng (4s Pure Monochrome Ink-Rain Intro) */}
      {style === 'ink-rain' && (
        <>
          {/* Expanding radial ink-wash reveal of pure black-and-white monochrome Shan-Shui painting */}
          <div
            aria-hidden="true"
            className="xhz-ink-rain-reveal pointer-events-none absolute inset-0 overflow-hidden"
          >
            <img
              src="./assets/ink-wash-bg.jpg"
              alt=""
              decoding="async"
              draggable={false}
              className="w-full h-full object-cover object-center grayscale contrast-110 select-none"
            />
            {/* Luminous white-mist radial cushion so monochrome center calligraphy floats crisply */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 62% 58% at 50% 50%, rgba(249, 248, 245, 0.80) 0%, rgba(249, 248, 245, 0.36) 54%, rgba(249, 248, 245, 0) 100%)',
              }}
            />
          </div>

          {/* 16 fine slanted monochrome raindrops */}
          {INTRO_INK_RAINDROPS.map((drop, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="xhz-ink-raindrop pointer-events-none absolute top-0 w-[1.5px] rounded-full"
              style={
                {
                  left: drop.left,
                  height: `${drop.height}px`,
                  background:
                    'linear-gradient(180deg, rgba(17,17,17,0) 0%, rgba(30,30,30,0.48) 55%, rgba(12,12,12,0.88) 100%)',
                  '--rain-dur': drop.dur,
                  '--rain-delay': drop.delay,
                  '--rain-opacity': drop.opacity,
                  '--rain-dx': drop.dx,
                } as CSSProperties
              }
            />
          ))}

          {/* 6 staggered monochrome ink-impact ripples & organic blotches on Xuan paper */}
          {INTRO_INK_RAIN_BLOTS.map((blot, idx) => (
            <div
              key={idx}
              aria-hidden="true"
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              style={{ left: blot.left, top: blot.top }}
            >
              <svg
                width={blot.size}
                height={blot.size}
                viewBox="0 0 120 120"
                className="xhz-ink-rain-blot"
                style={{ '--blot-delay': blot.delay } as CSSProperties}
              >
                <circle
                  cx="60"
                  cy="60"
                  r="48"
                  fill="none"
                  stroke="#1A1A1A"
                  strokeWidth="1.2"
                  strokeOpacity="0.42"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="30"
                  fill="none"
                  stroke="#2B2B2B"
                  strokeWidth="1.4"
                  strokeOpacity="0.34"
                />
                <path
                  d="M60,36 C73,35 84,45 86,58 C88,72 78,84 64,86 C49,88 36,78 35,63 C34,48 47,37 60,36 Z"
                  fill="#171717"
                  fillOpacity="0.22"
                />
                <circle cx="60" cy="60" r="8" fill="#111111" fillOpacity="0.45" />
              </svg>
            </div>
          ))}

          {/* Center Pure Black-and-White Calligraphic 学 inside Black-Ink Enso Brush Circle (ZERO RED!) */}
          <div className="relative z-10 flex flex-col items-center px-6">
            <div className="xhz-ink-mono-emerge relative w-36 h-36 flex items-center justify-center mb-4">
              {/* Luminous white Xuan mist halo */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 255, 255, 0.94) 0%, rgba(249, 248, 245, 0.72) 56%, rgba(249, 248, 245, 0) 78%)',
                }}
              />

              {/* Delicate pure black-ink Enso brush circle SVG */}
              <svg
                viewBox="0 0 144 144"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 w-full h-full"
              >
                <path
                  d="M36 31 C58 12 96 14 115 37 C133 58 132 94 110 114 C88 134 52 133 32 112 C12 91 12 55 32 36"
                  fill="none"
                  stroke="#111111"
                  strokeWidth="9"
                  strokeLinecap="round"
                  opacity="0.09"
                />
                <path
                  d="M35 34 C53 16 90 13 112 33 C130 49 133 83 116 106 C99 130 62 135 37 118 C15 103 10 71 22 47 C25 41 29 37 34 35 C31 41 28 48 27 55 C22 75 29 99 46 110 C66 124 95 120 109 100 C122 82 120 53 104 39 C86 23 56 25 40 39 C37 41 32 37 35 34 Z"
                  fill="#111111"
                  opacity="0.92"
                />
                <path
                  d="M42 28 C64 16 93 18 111 35"
                  fill="none"
                  stroke="#1F1F1F"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="24 7 10 5"
                  opacity="0.46"
                />
              </svg>

              {/* Pure deep black-ink calligraphy 学 (ZERO red) */}
              <span className="relative z-10 font-kai text-[64px] font-bold leading-none text-[#111111] -translate-y-[1px]">
                学
              </span>
            </div>

            <div
              className="xhz-ink-mono-emerge flex items-baseline gap-2.5"
              style={{ animationDelay: '2450ms' }}
            >
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111111]">
                XueHanzi
              </span>
              <span className="font-kai text-2xl sm:text-3xl font-bold text-[#222222]">
                学汉字
              </span>
            </div>

            <p
              className="xhz-ink-mono-emerge mt-2.5 text-sm sm:text-[15px] font-medium text-[#3F3F3F] tracking-wider text-center"
              style={{ animationDelay: '2720ms' }}
            >
              XueHanzi 学汉字 · 烟雨泼墨
            </p>
          </div>
        </>
      )}

      {/* 6. Remade Christmas 4s Frosted Winter Wonderland + 6-Pointed Frozen Snowflake Intro */}
      {style === 'christmas' && (
        <>
          {/* Full-bleed winter wonderland painting backdrop + soft snowy center mist */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src="./assets/christmas-bg.jpg"
              alt=""
              decoding="async"
              draggable={false}
              className="w-full h-full object-cover object-center select-none"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 62% 58% at 50% 48%, rgba(244, 250, 255, 0.78) 0%, rgba(235, 246, 254, 0.36) 56%, rgba(235, 246, 254, 0.08) 100%)',
              }}
            />
          </div>

          {/* 14 gentle falling snowflakes */}
          {INTRO_XMAS_SNOWFLAKES.map((flake, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="xhz-xmas-snow-fall pointer-events-none absolute leading-none"
              style={
                {
                  left: flake.left,
                  top: '-24px',
                  fontSize: `${flake.size}px`,
                  color: idx % 2 === 0 ? '#FFFFFF' : '#BAE6FD',
                  textShadow: '0 1px 4px rgba(14, 116, 144, 0.35)',
                  '--snow-dur': flake.dur,
                  '--snow-delay': flake.delay,
                  '--snow-drift': flake.drift,
                  '--snow-opacity': flake.opacity,
                } as CSSProperties
              }
            >
              {flake.glyph}
            </span>
          ))}

          {/* Center Hero: Pure 6-pointed star snowflake (NO square frame!) + frozen icy 学 */}
          <div className="relative z-10 flex flex-col items-center px-6">
            <div className="relative w-36 h-36 flex items-center justify-center mb-5">
              {/* Soft icy crystal halo behind enlarged snowflake */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, rgba(186, 230, 253, 0.38) 46%, transparent 74%)',
                }}
              />

              {/* Spinning & enlarging 6-pointed star snowflake SVG */}
              <div className="xhz-xmas-hero-flake relative w-36 h-36 flex items-center justify-center">
                <IntroChristmasStarSnowflakeSvg />
              </div>

              {/* Icy glint sweep clipped cleanly across the snowflake crystal */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 overflow-hidden rounded-full"
              >
                <span className="xhz-xmas-ice-glint block w-14 h-full bg-gradient-to-r from-transparent via-white/80 to-transparent" />
              </div>

              {/* Upright frozen icy calligraphy 学 materializing inside the enlarged snowflake */}
              <svg
                viewBox="0 0 120 120"
                aria-hidden="true"
                className="xhz-xmas-frozen-char pointer-events-none absolute inset-0 w-36 h-36 overflow-visible"
              >
                <defs>
                  <linearGradient id="xhz-frozen-char-fill" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="42%" stopColor="#E0F2FE" />
                    <stop offset="78%" stopColor="#7DD3FC" />
                    <stop offset="100%" stopColor="#0284C7" />
                  </linearGradient>
                </defs>
                <text
                  x="60"
                  y="78"
                  textAnchor="middle"
                  fontSize="54"
                  fontWeight="700"
                  fontFamily="'KaiTi', 'STKaiti', 'BiauKai', serif"
                  fill="url(#xhz-frozen-char-fill)"
                  stroke="#0369A1"
                  strokeWidth="2.1"
                  paintOrder="stroke fill"
                  style={{
                    filter: 'drop-shadow(0 0 6px rgba(255, 255, 255, 0.95))',
                  }}
                >
                  学
                </text>
              </svg>
            </div>

            <div className="xhz-xmas-title flex flex-col items-center">
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2942] drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
                  XueHanzi
                </span>
                <span className="font-kai text-2xl sm:text-3xl font-bold text-[#0369A1] drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
                  学汉字
                </span>
              </div>

              <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#1E3A5F] tracking-wide bg-white/65 px-4 py-1 rounded-full border border-[#BAE6FD]/80 shadow-2xs">
                Giáng sinh an lành · 圣诞快乐 ❄️
              </p>
            </div>
          </div>
        </>
      )}

      {/* 7. Remade Spring New Year & Lunar New Year 4s Blooming Golden Mai Intro */}
      {isSpringIntro && (
        <>
          {/* Full-bleed sunlit spring golden-mai painting backdrop + warm sunlit center mist */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <img
              src="./assets/spring-new-year-bg.jpg"
              alt=""
              decoding="async"
              draggable={false}
              className="w-full h-full object-cover object-center select-none"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 62% 58% at 50% 48%, rgba(255, 251, 240, 0.78) 0%, rgba(255, 249, 232, 0.36) 56%, rgba(255, 249, 232, 0.06) 100%)',
              }}
            />
          </div>

          {/* Animated swaying foreground golden mai branch at top-right with swinging lantern & coin */}
          <div
            aria-hidden="true"
            className="xhz-spring-branch-sway pointer-events-none absolute -top-2 -right-2 z-10"
          >
            <IntroSpringMaiBranchSvg isLunar={isLunarIntro} />
          </div>

          {/* 12 golden mai petals drifting diagonally in the spring breeze */}
          {INTRO_SPRING_PETALS.map((petal, idx) => (
            <svg
              key={idx}
              width={petal.size}
              height={petal.size}
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="xhz-spring-petal-diagonal pointer-events-none absolute"
              style={
                {
                  left: petal.left,
                  top: '-24px',
                  '--petal-dur': petal.dur,
                  '--petal-delay': petal.delay,
                  '--petal-opacity': petal.opacity,
                } as CSSProperties
              }
            >
              <path
                d="M12,3 C16.5,4.2 19.2,9.2 17.6,14.5 C16.2,19 12.6,21.2 11.4,21.2 C8.2,21.2 5.4,17.2 6.2,12.2 C6.9,7.6 9.2,3.6 12,3 Z"
                fill={idx % 3 === 0 && isLunarIntro ? '#FCA5A5' : idx % 2 === 0 ? '#FACC15' : '#FDE047'}
                stroke={idx % 3 === 0 && isLunarIntro ? '#DC2626' : '#D97706'}
                strokeWidth="0.9"
                strokeOpacity="0.6"
              />
            </svg>
          ))}

          {/* Center Hero: Pure blooming 5-petal golden mai flower (NO square frame!) + calligraphy 学 */}
          <div className="relative z-10 flex flex-col items-center px-6">
            <div className="relative w-36 h-36 flex items-center justify-center mb-5">
              {/* Soft warm sunlit aura behind the blooming flower */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255, 253, 240, 0.86) 0%, rgba(254, 240, 138, 0.36) 46%, transparent 74%)',
                }}
              />

              {/* Gliding & blooming 5-petal golden mai flower SVG */}
              <div className="xhz-spring-hero-flower relative w-36 h-36 flex items-center justify-center">
                <IntroSpringBloomingMaiSvg isLunar={isLunarIntro} />
              </div>

              {/* Warm crimson-gold calligraphy 学 blooming at the heart of the flower */}
              <span
                className={`xhz-spring-char-bloom pointer-events-none absolute font-kai text-[56px] font-bold leading-none -translate-y-[1px] ${
                  isLunarIntro ? 'text-[#991B1B]' : 'text-[#A62B1F]'
                }`}
                style={{
                  textShadow:
                    '0 0 10px rgba(255, 251, 235, 0.98), 0 2px 4px rgba(217, 119, 6, 0.35)',
                }}
              >
                学
              </span>
            </div>

            <div className="xhz-spring-title flex flex-col items-center">
              <div className="flex items-baseline gap-2.5">
                <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B1F14] drop-shadow-[0_1px_8px_rgba(255,251,240,0.92)]">
                  XueHanzi
                </span>
                <span className="font-kai text-2xl sm:text-3xl font-bold text-[#B91C1C] drop-shadow-[0_1px_8px_rgba(255,251,240,0.92)]">
                  学汉字
                </span>
              </div>

              <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#5C3D1E] tracking-wide text-center bg-[#FFFDF7]/72 px-4 py-1 rounded-full border border-[#EAD4A6]/90 shadow-2xs">
                {isLunarIntro
                  ? 'Tết Nguyên Đán · 春节快乐 · 恭喜发财 🏮'
                  : 'Chúc Mừng Năm Mới · 新年快乐 🌸'}
              </p>
            </div>
          </div>
        </>
      )}

      {/* Subtle Skip Hint */}
      <span
        className={`xhz-intro-sub absolute bottom-7 z-10 text-[11px] font-medium ${skipHintClass}`}
      >
        Nhấn bất kỳ đâu hoặc Esc để vào ngay
      </span>
    </div>
  );
}
