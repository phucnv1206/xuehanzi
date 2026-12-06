import type { CSSProperties } from 'react';

export type SeasonalDecorationKind = 'christmas' | 'new-year' | 'lunar-new-year';

interface SeasonalDecorationsProps {
  season: SeasonalDecorationKind | null;
}

/* =========================================================
   Static Particle & Light Configurations (deterministic, zero re-alloc)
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
  { left: '3%', size: 14, dur: '11.5s', delay: '-1.2s', drift: '22px', opacity: 0.65, glyph: '❄' },
  { left: '8%', size: 10, dur: '14.2s', delay: '-5.4s', drift: '-18px', opacity: 0.55, glyph: '❅' },
  { left: '14%', size: 16, dur: '12.8s', delay: '-8.1s', drift: '28px', opacity: 0.7, glyph: '✻' },
  { left: '20%', size: 11, dur: '15.6s', delay: '-2.7s', drift: '-24px', opacity: 0.52, glyph: '❄' },
  { left: '26%', size: 13, dur: '10.9s', delay: '-6.5s', drift: '16px', opacity: 0.62, glyph: '❅' },
  { left: '32%', size: 9, dur: '16.4s', delay: '-10.2s', drift: '-14px', opacity: 0.48, glyph: '✻' },
  { left: '38%', size: 15, dur: '13.1s', delay: '-3.9s', drift: '26px', opacity: 0.66, glyph: '❄' },
  { left: '44%', size: 10, dur: '14.8s', delay: '-9.4s', drift: '-20px', opacity: 0.5, glyph: '❅' },
  { left: '50%', size: 12, dur: '11.8s', delay: '-0.8s', drift: '20px', opacity: 0.58, glyph: '✻' },
  { left: '56%', size: 16, dur: '13.9s', delay: '-7.3s', drift: '-26px', opacity: 0.68, glyph: '❄' },
  { left: '62%', size: 10, dur: '15.2s', delay: '-4.1s', drift: '18px', opacity: 0.52, glyph: '❅' },
  { left: '68%', size: 14, dur: '12.1s', delay: '-11.0s', drift: '-22px', opacity: 0.64, glyph: '✻' },
  { left: '74%', size: 11, dur: '14.5s', delay: '-2.2s', drift: '24px', opacity: 0.56, glyph: '❄' },
  { left: '79%', size: 15, dur: '11.2s', delay: '-6.9s', drift: '-16px', opacity: 0.66, glyph: '❅' },
  { left: '84%', size: 12, dur: '13.6s', delay: '-9.8s', drift: '20px', opacity: 0.6, glyph: '✻' },
  { left: '89%', size: 9, dur: '16.0s', delay: '-3.1s', drift: '-22px', opacity: 0.5, glyph: '❄' },
  { left: '93%', size: 15, dur: '12.4s', delay: '-7.8s', drift: '18px', opacity: 0.68, glyph: '❅' },
  { left: '97%', size: 11, dur: '14.0s', delay: '-1.7s', drift: '-18px', opacity: 0.55, glyph: '✻' },
];

interface BulbItem {
  left: string;
  top: number;
  color: string;
  glow: string;
  dur: string;
  delay: string;
}

const CHRISTMAS_BULBS: readonly BulbItem[] = [
  { left: '3%', top: 14, color: '#EF4444', glow: 'rgba(239, 68, 68, 0.72)', dur: '2.2s', delay: '0s' },
  { left: '9%', top: 24, color: '#FACC15', glow: 'rgba(250, 204, 21, 0.75)', dur: '2.7s', delay: '0.4s' },
  { left: '15%', top: 20, color: '#22C55E', glow: 'rgba(34, 197, 94, 0.72)', dur: '2.4s', delay: '0.9s' },
  { left: '21%', top: 12, color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.75)', dur: '2.9s', delay: '0.2s' },
  { left: '28%', top: 22, color: '#EF4444', glow: 'rgba(239, 68, 68, 0.72)', dur: '2.5s', delay: '1.1s' },
  { left: '34%', top: 26, color: '#FACC15', glow: 'rgba(250, 204, 21, 0.75)', dur: '2.1s', delay: '0.6s' },
  { left: '41%', top: 16, color: '#22C55E', glow: 'rgba(34, 197, 94, 0.72)', dur: '2.8s', delay: '1.3s' },
  { left: '47%', top: 13, color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.75)', dur: '2.3s', delay: '0.3s' },
  { left: '53%', top: 22, color: '#EF4444', glow: 'rgba(239, 68, 68, 0.72)', dur: '2.6s', delay: '0.8s' },
  { left: '59%', top: 26, color: '#FACC15', glow: 'rgba(250, 204, 21, 0.75)', dur: '2.2s', delay: '1.5s' },
  { left: '66%', top: 18, color: '#22C55E', glow: 'rgba(34, 197, 94, 0.72)', dur: '2.9s', delay: '0.5s' },
  { left: '72%', top: 12, color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.75)', dur: '2.4s', delay: '1.2s' },
  { left: '79%', top: 22, color: '#EF4444', glow: 'rgba(239, 68, 68, 0.72)', dur: '2.7s', delay: '0.1s' },
  { left: '85%', top: 25, color: '#FACC15', glow: 'rgba(250, 204, 21, 0.75)', dur: '2.3s', delay: '0.7s' },
  { left: '91%', top: 18, color: '#22C55E', glow: 'rgba(34, 197, 94, 0.72)', dur: '2.6s', delay: '1.4s' },
  { left: '97%', top: 13, color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.75)', dur: '2.5s', delay: '0.4s' },
];

interface FireworkItem {
  top: string;
  left?: string;
  right?: string;
  size: number;
  primary: string;
  secondary: string;
  dur: string;
  delay: string;
}

const NEW_YEAR_FIREWORKS: readonly FireworkItem[] = [
  { top: '86px', left: '4%', size: 88, primary: '#FACC15', secondary: '#FEF08A', dur: '5.4s', delay: '0s' },
  { top: '112px', right: '5%', size: 96, primary: '#FB7185', secondary: '#FDE047', dur: '6.2s', delay: '-2.1s' },
  { top: '220px', left: '9%', size: 72, primary: '#38BDF8', secondary: '#E0F2FE', dur: '5.8s', delay: '-3.6s' },
  { top: '248px', right: '9%', size: 78, primary: '#C084FC', secondary: '#FDE68A', dur: '6.6s', delay: '-1.2s' },
  { top: '132px', left: '19%', size: 64, primary: '#34D399', secondary: '#FEF08A', dur: '7.0s', delay: '-4.4s' },
];

interface SparkleItem {
  left: string;
  size: number;
  dur: string;
  delay: string;
  drift: string;
  color: string;
}

const CHAMPAGNE_SPARKLES: readonly SparkleItem[] = [
  { left: '4%', size: 6, dur: '7.5s', delay: '-0.8s', drift: '14px', color: '#FACC15' },
  { left: '10%', size: 4, dur: '9.2s', delay: '-4.2s', drift: '-12px', color: '#FEF08A' },
  { left: '17%', size: 5, dur: '8.4s', delay: '-2.5s', drift: '16px', color: '#FDE68A' },
  { left: '25%', size: 4, dur: '10.1s', delay: '-6.0s', drift: '-10px', color: '#FACC15' },
  { left: '34%', size: 5, dur: '8.8s', delay: '-1.7s', drift: '12px', color: '#FB7185' },
  { left: '43%', size: 4, dur: '9.6s', delay: '-5.3s', drift: '-14px', color: '#FEF08A' },
  { left: '52%', size: 6, dur: '7.9s', delay: '-3.1s', drift: '15px', color: '#FACC15' },
  { left: '61%', size: 4, dur: '10.4s', delay: '-7.2s', drift: '-12px', color: '#38BDF8' },
  { left: '70%', size: 5, dur: '8.2s', delay: '-0.4s', drift: '14px', color: '#FDE68A' },
  { left: '78%', size: 6, dur: '9.0s', delay: '-4.8s', drift: '-16px', color: '#FACC15' },
  { left: '85%', size: 4, dur: '7.7s', delay: '-2.2s', drift: '12px', color: '#FEF08A' },
  { left: '91%', size: 5, dur: '8.6s', delay: '-6.4s', drift: '-14px', color: '#FB7185' },
  { left: '96%', size: 6, dur: '9.4s', delay: '-1.5s', drift: '10px', color: '#FACC15' },
];

interface BlossomItem {
  left: string;
  size: number;
  dur: string;
  delay: string;
  drift: string;
  opacity: number;
  kind: 'dao' | 'mai';
}

const BLOSSOM_PETALS: readonly BlossomItem[] = [
  { left: '5%', size: 15, dur: '12.2s', delay: '-1.4s', drift: '38px', opacity: 0.8, kind: 'dao' },
  { left: '12%', size: 13, dur: '14.5s', delay: '-5.8s', drift: '-28px', opacity: 0.74, kind: 'mai' },
  { left: '19%', size: 16, dur: '13.1s', delay: '-8.6s', drift: '42px', opacity: 0.78, kind: 'dao' },
  { left: '27%', size: 12, dur: '15.4s', delay: '-2.9s', drift: '-34px', opacity: 0.72, kind: 'mai' },
  { left: '35%', size: 14, dur: '11.9s', delay: '-6.7s', drift: '30px', opacity: 0.76, kind: 'dao' },
  { left: '43%', size: 15, dur: '13.8s', delay: '-10.1s', drift: '-26px', opacity: 0.74, kind: 'mai' },
  { left: '51%', size: 13, dur: '12.7s', delay: '-3.5s', drift: '36px', opacity: 0.78, kind: 'dao' },
  { left: '59%', size: 16, dur: '14.9s', delay: '-7.9s', drift: '-32px', opacity: 0.76, kind: 'mai' },
  { left: '67%', size: 12, dur: '11.6s', delay: '-0.9s', drift: '28px', opacity: 0.72, kind: 'dao' },
  { left: '74%', size: 15, dur: '13.4s', delay: '-4.6s', drift: '-38px', opacity: 0.8, kind: 'mai' },
  { left: '81%', size: 14, dur: '15.0s', delay: '-9.3s', drift: '34px', opacity: 0.75, kind: 'dao' },
  { left: '87%', size: 13, dur: '12.5s', delay: '-2.1s', drift: '-28px', opacity: 0.78, kind: 'mai' },
  { left: '92%', size: 16, dur: '14.1s', delay: '-6.2s', drift: '30px', opacity: 0.82, kind: 'dao' },
  { left: '96%', size: 12, dur: '13.0s', delay: '-11.0s', drift: '-24px', opacity: 0.74, kind: 'mai' },
];

/* =========================================================
   Sub-renderers
   ========================================================= */

function ChristmasLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Top Pine Garland + Twinkling Fairy Bulbs under the 64px Header */}
      <div className="fixed top-16 left-0 right-0 z-20 h-12 overflow-hidden pointer-events-none">
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="w-full h-11 block opacity-90"
        >
          {/* Scalloped evergreen pine boughs */}
          <path
            d="M0,0 L1440,0 L1440,12 Q1320,34 1200,14 Q1080,34 960,14 Q840,34 720,14 Q600,34 480,14 Q360,34 240,14 Q120,34 0,14 Z"
            fill="#14532D"
            opacity="0.88"
          />
          <path
            d="M0,0 L1440,0 L1440,8 Q1320,26 1200,10 Q1080,26 960,10 Q840,26 720,10 Q600,26 480,10 Q360,26 240,10 Q120,26 0,10 Z"
            fill="#166534"
            opacity="0.92"
          />
          {/* Subtle golden tinsel wire */}
          <path
            d="M0,13 Q120,31 240,13 Q360,31 480,13 Q600,31 720,13 Q840,31 960,13 Q1080,31 1200,13 Q1320,31 1440,13"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="1.6"
            strokeDasharray="6 5"
            opacity="0.72"
          />
        </svg>

        {/* Crisp non-stretched twinkling bulbs */}
        {CHRISTMAS_BULBS.map((bulb, idx) => {
          const style: CSSProperties = {
            left: bulb.left,
            top: `${bulb.top}px`,
            backgroundColor: bulb.color,
            boxShadow: `0 0 10px 2px ${bulb.glow}`,
            ['--bulb-dur' as string]: bulb.dur,
            ['--bulb-delay' as string]: bulb.delay,
          };
          return (
            <span
              key={idx}
              className="xhz-bulb-twinkle absolute w-2.5 h-3 rounded-full -translate-x-1/2"
              style={style}
            />
          );
        })}
      </div>

      {/* 18 Gentle Falling Snowflakes */}
      <div className="fixed inset-0 z-10 overflow-hidden pointer-events-none">
        {SNOWFLAKES.map((flake, idx) => {
          const style: CSSProperties = {
            left: flake.left,
            top: '-24px',
            fontSize: `${flake.size}px`,
            color: '#60A5FA',
            textShadow: '0 0 6px rgba(255, 255, 255, 0.95)',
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

      {/* Bottom-left Decorated Christmas Tree + Gift Boxes (wide desktop side gutter) */}
      <div className="hidden 2xl:block fixed bottom-2 left-3 z-10 opacity-75 pointer-events-none">
        <svg viewBox="0 0 120 148" className="w-28 h-36 drop-shadow-sm">
          {/* Glowing Golden Star */}
          <polygon
            points="54,6 57.5,15 67,15.5 59.5,21.5 62,31 54,25.5 46,31 48.5,21.5 41,15.5 50.5,15"
            fill="#FACC15"
            stroke="#D97706"
            strokeWidth="1"
            className="xhz-bulb-twinkle"
          />
          {/* Pine Tiers */}
          <polygon points="54,24 28,60 80,60" fill="#15803D" />
          <polygon points="54,46 20,88 88,88" fill="#166534" />
          <polygon points="54,70 12,118 96,118" fill="#14532D" />
          {/* Snow dusting on tips */}
          <path d="M40,44 Q54,50 68,44" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
          <path d="M30,74 Q54,82 78,74" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
          {/* Ornaments */}
          <circle cx="46" cy="52" r="3.6" fill="#EF4444" />
          <circle cx="63" cy="55" r="3.2" fill="#FACC15" />
          <circle cx="38" cy="80" r="3.8" fill="#38BDF8" />
          <circle cx="55" cy="76" r="3.8" fill="#EF4444" />
          <circle cx="71" cy="82" r="3.4" fill="#FACC15" />
          <circle cx="31" cy="106" r="4" fill="#FACC15" />
          <circle cx="50" cy="102" r="4.2" fill="#EF4444" />
          <circle cx="68" cy="108" r="3.8" fill="#38BDF8" />
          <circle cx="80" cy="112" r="3.4" fill="#FDE047" />
          {/* Trunk */}
          <rect x="47" y="118" width="14" height="18" rx="2" fill="#78350F" />
          {/* Gift Box 1 (Crimson + Gold Ribbon) */}
          <rect x="16" y="120" width="24" height="18" rx="2.5" fill="#DC2626" />
          <rect x="26" y="120" width="4" height="18" fill="#FACC15" />
          <rect x="16" y="127" width="24" height="3.5" fill="#FACC15" />
          {/* Gift Box 2 (Emerald + Red Ribbon) */}
          <rect x="74" y="124" width="22" height="14" rx="2.5" fill="#15803D" />
          <rect x="83" y="124" width="4" height="14" fill="#F87171" />
          <rect x="74" y="129.5" width="22" height="3" fill="#F87171" />
          {/* Soft snow base */}
          <ellipse cx="56" cy="139" rx="48" ry="5" fill="#E2E8F0" opacity="0.7" />
        </svg>
      </div>

      {/* Bottom-right Cheerful Snowman + Candy Cane + Holly (wide desktop side gutter) */}
      <div className="hidden 2xl:block fixed bottom-2 right-3 z-10 opacity-75 pointer-events-none">
        <svg viewBox="0 0 124 144" className="w-28 h-36 drop-shadow-sm">
          {/* Soft snow base */}
          <ellipse cx="64" cy="136" rx="46" ry="5.5" fill="#E2E8F0" opacity="0.75" />
          {/* Candy Cane */}
          <path
            d="M24,132 L24,84 C24,72 38,72 38,82"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M24,132 L24,84 C24,72 38,72 38,82"
            fill="none"
            stroke="#DC2626"
            strokeWidth="7"
            strokeDasharray="6 7"
            strokeLinecap="round"
          />
          {/* Snowman Lower & Upper Body */}
          <circle cx="72" cy="108" r="26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="72" cy="68" r="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          {/* Twig Arms */}
          <path d="M54,96 L38,86 M43,89 L40,81" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M90,96 L108,84 M102,88 L106,80" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          {/* Coal Buttons */}
          <circle cx="72" cy="99" r="2.4" fill="#1E293B" />
          <circle cx="72" cy="109" r="2.4" fill="#1E293B" />
          <circle cx="72" cy="119" r="2.4" fill="#1E293B" />
          {/* Cozy Red Scarf */}
          <rect x="55" y="81" width="34" height="7" rx="3.5" fill="#DC2626" />
          <path d="M77,86 L83,106 L74,107 L70,86 Z" fill="#B91C1C" />
          <line x1="74" y1="103" x2="82" y2="102" stroke="#FACC15" strokeWidth="1.5" />
          {/* Face */}
          <circle cx="66" cy="64" r="2.2" fill="#1E293B" />
          <circle cx="78" cy="64" r="2.2" fill="#1E293B" />
          <circle cx="61" cy="69" r="2.6" fill="#FDA4AF" opacity="0.65" />
          <circle cx="83" cy="69" r="2.6" fill="#FDA4AF" opacity="0.65" />
          {/* Carrot Nose */}
          <polygon points="72,67 86,70 72,72" fill="#F97316" />
          {/* Smile */}
          <path d="M66,74 Q72,78 78,74" fill="none" stroke="#1E293B" strokeWidth="1.6" strokeLinecap="round" />
          {/* Top Hat + Holly Sprig */}
          <rect x="51" y="48" width="42" height="5" rx="2.5" fill="#1E293B" />
          <rect x="58" y="26" width="28" height="23" rx="3" fill="#1E293B" />
          <rect x="58" y="42" width="28" height="5" fill="#DC2626" />
          {/* Holly Leaves & Berries */}
          <ellipse cx="83" cy="43" rx="6" ry="3" transform="rotate(-24 83 43)" fill="#15803D" />
          <ellipse cx="88" cy="46" rx="5.5" ry="2.8" transform="rotate(18 88 46)" fill="#166534" />
          <circle cx="83" cy="46" r="2.2" fill="#EF4444" />
          <circle cx="86.5" cy="44" r="2" fill="#EF4444" />
        </svg>
      </div>
    </div>
  );
}

function FireworkBurstSvg({
  size,
  primary,
  secondary,
}: {
  size: number;
  primary: string;
  secondary: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="block">
      <g stroke={primary} strokeWidth="2.2" strokeLinecap="round">
        <line x1="50" y1="50" x2="50" y2="10" />
        <line x1="50" y1="50" x2="50" y2="90" />
        <line x1="50" y1="50" x2="10" y2="50" />
        <line x1="50" y1="50" x2="90" y2="50" />
        <line x1="50" y1="50" x2="22" y2="22" />
        <line x1="50" y1="50" x2="78" y2="78" />
        <line x1="50" y1="50" x2="78" y2="22" />
        <line x1="50" y1="50" x2="22" y2="78" />
      </g>
      <g stroke={secondary} strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
        <line x1="50" y1="50" x2="35" y2="16" />
        <line x1="50" y1="50" x2="65" y2="16" />
        <line x1="50" y1="50" x2="84" y2="35" />
        <line x1="50" y1="50" x2="84" y2="65" />
        <line x1="50" y1="50" x2="65" y2="84" />
        <line x1="50" y1="50" x2="35" y2="84" />
        <line x1="50" y1="50" x2="16" y2="65" />
        <line x1="50" y1="50" x2="16" y2="35" />
      </g>
      <circle cx="50" cy="10" r="2.4" fill={secondary} />
      <circle cx="50" cy="90" r="2.4" fill={secondary} />
      <circle cx="10" cy="50" r="2.4" fill={secondary} />
      <circle cx="90" cy="50" r="2.4" fill={secondary} />
      <circle cx="22" cy="22" r="2.2" fill={primary} />
      <circle cx="78" cy="22" r="2.2" fill={primary} />
      <circle cx="22" cy="78" r="2.2" fill={primary} />
      <circle cx="78" cy="78" r="2.2" fill={primary} />
      <circle cx="50" cy="50" r="4" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

function NewYearLayer() {
  const starPositions = ['6%', '16%', '27%', '38%', '50%', '62%', '73%', '84%', '94%'];

  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Top Golden Bunting & Starlight Garland under the 64px Header */}
      <div className="fixed top-16 left-0 right-0 z-20 h-11 overflow-hidden pointer-events-none">
        <svg
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          className="w-full h-10 block opacity-90"
        >
          <defs>
            <linearGradient id="xhzNyGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="xhzNyCrimson" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#BE123C" />
            </linearGradient>
          </defs>
          {/* Draped golden cord */}
          <path
            d="M0,4 Q180,20 360,5 Q540,20 720,5 Q900,20 1080,5 Q1260,20 1440,4"
            fill="none"
            stroke="#FACC15"
            strokeWidth="1.6"
            opacity="0.85"
          />
          {/* Festive Metallic Pennant Triangles */}
          {Array.from({ length: 24 }).map((_, i) => {
            const x = i * 60;
            const mid = x + 30;
            const isGold = i % 2 === 0;
            return (
              <polygon
                key={i}
                points={`${x + 6},5 ${x + 54},5 ${mid},25`}
                fill={isGold ? 'url(#xhzNyGold)' : 'url(#xhzNyCrimson)'}
                opacity={isGold ? 0.85 : 0.78}
              />
            );
          })}
        </svg>

        {/* Twinkling starlight dots along garland */}
        {starPositions.map((left, idx) => {
          const style: CSSProperties = {
            left,
            top: idx % 2 === 0 ? '20px' : '12px',
            ['--bulb-dur' as string]: `${2.2 + (idx % 4) * 0.35}s`,
            ['--bulb-delay' as string]: `${idx * 0.28}s`,
          };
          return (
            <span
              key={idx}
              className="xhz-bulb-twinkle absolute -translate-x-1/2 text-xs text-amber-200 drop-shadow-[0_0_6px_rgba(250,204,21,0.9)]"
              style={style}
            >
              ✦
            </span>
          );
        })}
      </div>

      {/* Periodic Firework Starbursts in Upper Margins + Rising Champagne Sparkles */}
      <div className="fixed inset-0 z-10 overflow-hidden pointer-events-none">
        {NEW_YEAR_FIREWORKS.map((fw, idx) => {
          const style: CSSProperties = {
            top: fw.top,
            left: fw.left,
            right: fw.right,
            ['--fw-dur' as string]: fw.dur,
            ['--fw-delay' as string]: fw.delay,
          };
          return (
            <div key={idx} className="xhz-fw-burst absolute" style={style}>
              <FireworkBurstSvg
                size={fw.size}
                primary={fw.primary}
                secondary={fw.secondary}
              />
            </div>
          );
        })}

        {CHAMPAGNE_SPARKLES.map((sp, idx) => {
          const style: CSSProperties = {
            left: sp.left,
            bottom: '-10px',
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            backgroundColor: sp.color,
            boxShadow: `0 0 8px 1px ${sp.color}`,
            ['--sparkle-dur' as string]: sp.dur,
            ['--sparkle-delay' as string]: sp.delay,
            ['--sparkle-drift' as string]: sp.drift,
          };
          return (
            <span
              key={idx}
              className="xhz-sparkle-rise absolute rounded-full"
              style={style}
            />
          );
        })}
      </div>

      {/* Bottom-left Champagne Flutes & Golden Stars (wide desktop side gutter) */}
      <div className="hidden 2xl:block fixed bottom-2 left-3 z-10 opacity-75 pointer-events-none">
        <svg viewBox="0 0 120 132" className="w-28 h-32">
          {/* Left tilted flute */}
          <g transform="rotate(-14 48 82)">
            <path d="M36,30 L56,30 L52,72 C51,80 41,80 40,72 Z" fill="rgba(254, 240, 138, 0.25)" stroke="#FACC15" strokeWidth="2" />
            <path d="M38,48 L54,48 L51.5,71 C50.8,77 41.2,77 40.5,71 Z" fill="#FACC15" opacity="0.65" />
            <line x1="46" y1="78" x2="46" y2="112" stroke="#FDE047" strokeWidth="2.2" />
            <ellipse cx="46" cy="113" rx="12" ry="3.2" fill="none" stroke="#FACC15" strokeWidth="2" />
          </g>
          {/* Right tilted flute */}
          <g transform="rotate(14 76 82)">
            <path d="M64,30 L84,30 L80,72 C79,80 69,80 68,72 Z" fill="rgba(254, 240, 138, 0.25)" stroke="#FACC15" strokeWidth="2" />
            <path d="M66,48 L82,48 L79.5,71 C78.8,77 69.2,77 68.5,71 Z" fill="#FDE047" opacity="0.65" />
            <line x1="74" y1="78" x2="74" y2="112" stroke="#FDE047" strokeWidth="2.2" />
            <ellipse cx="74" cy="113" rx="12" ry="3.2" fill="none" stroke="#FACC15" strokeWidth="2" />
          </g>
          {/* Clink Sparkles */}
          <path d="M60,10 L62,18 L70,20 L62,22 L60,30 L58,22 L50,20 L58,18 Z" fill="#FEF08A" className="xhz-bulb-twinkle" />
          <circle cx="42" cy="18" r="2.2" fill="#FACC15" />
          <circle cx="78" cy="16" r="2.4" fill="#FB7185" />
          <circle cx="60" cy="36" r="2" fill="#FFFFFF" opacity="0.85" />
        </svg>
      </div>

      {/* Bottom-right Golden Celebration Starburst Corner (wide desktop side gutter) */}
      <div className="hidden 2xl:block fixed bottom-2 right-3 z-10 opacity-75 pointer-events-none">
        <svg viewBox="0 0 124 124" className="w-28 h-28">
          <g transform="translate(68 68)">
            <g stroke="#FACC15" strokeWidth="2" strokeLinecap="round" opacity="0.85">
              <line x1="0" y1="0" x2="0" y2="-46" />
              <line x1="0" y1="0" x2="-46" y2="0" />
              <line x1="0" y1="0" x2="-34" y2="-34" />
              <line x1="0" y1="0" x2="26" y2="-34" />
              <line x1="0" y1="0" x2="-34" y2="26" />
              <line x1="0" y1="0" x2="-18" y2="-42" />
              <line x1="0" y1="0" x2="-42" y2="-18" />
            </g>
            <circle cx="0" cy="-46" r="3" fill="#FEF08A" />
            <circle cx="-46" cy="0" r="3" fill="#FEF08A" />
            <circle cx="-34" cy="-34" r="3.4" fill="#FB7185" />
            <circle cx="26" cy="-34" r="2.6" fill="#38BDF8" />
            <circle cx="-34" cy="26" r="2.6" fill="#FDE047" />
            <circle cx="0" cy="0" r="8" fill="#FACC15" opacity="0.9" />
            <circle cx="0" cy="0" r="4" fill="#FEFCE8" />
          </g>
          {/* Floating gold confetti ribbons */}
          <path d="M18,92 Q28,82 36,94" fill="none" stroke="#FACC15" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M22,42 Q32,34 40,44" fill="none" stroke="#FB7185" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}

function TraditionalLanternSvg({ delay }: { delay: string }) {
  const style: CSSProperties = {
    ['--lantern-dur' as string]: '4.6s',
    ['--lantern-delay' as string]: delay,
  };
  return (
    <svg
      viewBox="0 0 84 148"
      className="xhz-lantern-sway w-16 h-28 sm:w-20 sm:h-32 drop-shadow-sm"
      style={style}
    >
      {/* Hanging Silk Cord */}
      <line x1="42" y1="0" x2="42" y2="22" stroke="#D97706" strokeWidth="2.4" />
      <circle cx="42" cy="18" r="3.5" fill="#F59E0B" />
      {/* Golden Top Cap */}
      <rect x="26" y="21" width="32" height="8" rx="3" fill="#D97706" stroke="#FDE68A" strokeWidth="1" />
      {/* Crimson Ribbed Lantern Body */}
      <ellipse cx="42" cy="60" rx="31" ry="33" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
      <ellipse cx="42" cy="60" rx="22" ry="32" fill="none" stroke="#B91C1C" strokeWidth="1.4" />
      <ellipse cx="42" cy="60" rx="11" ry="32.5" fill="none" stroke="#B91C1C" strokeWidth="1.2" />
      {/* Subtle warm highlight */}
      <ellipse cx="32" cy="48" rx="7" ry="12" fill="#FCA5A5" opacity="0.22" />
      {/* Golden Diamond Badge with 福 */}
      <polygon
        points="42,41 59,60 42,79 25,60"
        fill="#FEF3C7"
        stroke="#D97706"
        strokeWidth="1.6"
      />
      <text
        x="42"
        y="66"
        textAnchor="middle"
        fontSize="18"
        fontWeight="700"
        fill="#B91C1C"
        fontFamily="serif"
      >
        福
      </text>
      {/* Golden Bottom Cap */}
      <rect x="27" y="91" width="30" height="7" rx="2.5" fill="#D97706" stroke="#FDE68A" strokeWidth="1" />
      {/* Chinese Knot & Tassels */}
      <circle cx="42" cy="104" r="4" fill="#DC2626" stroke="#FACC15" strokeWidth="1.2" />
      <line x1="37" y1="108" x2="34" y2="140" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
      <line x1="42" y1="108" x2="42" y2="144" stroke="#B91C1C" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="47" y1="108" x2="50" y2="140" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
      <line x1="40" y1="112" x2="39" y2="136" stroke="#FACC15" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="44" y1="112" x2="45" y2="136" stroke="#FACC15" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function LunarNewYearLayer() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {/* Top Auspicious Red-Gold Silk Cord + Left & Right Swaying Lanterns */}
      <div className="fixed top-16 left-0 right-0 z-20 pointer-events-none">
        <div className="h-1 w-full bg-gradient-to-r from-red-700/80 via-amber-400/75 to-red-700/80" />
        <div className="absolute top-0 left-3 sm:left-6">
          <TraditionalLanternSvg delay="0s" />
        </div>
        <div className="absolute top-0 right-3 sm:right-6">
          <TraditionalLanternSvg delay="-2.3s" />
        </div>
      </div>

      {/* 14 Drifting Pink Hoa Đào & Yellow Hoa Mai Blossom Petals */}
      <div className="fixed inset-0 z-10 overflow-hidden pointer-events-none">
        {BLOSSOM_PETALS.map((petal, idx) => {
          const style: CSSProperties = {
            left: petal.left,
            top: '-24px',
            ['--petal-dur' as string]: petal.dur,
            ['--petal-delay' as string]: petal.delay,
            ['--petal-drift' as string]: petal.drift,
            ['--petal-opacity' as string]: petal.opacity,
          };
          const fill = petal.kind === 'dao' ? '#F472B6' : '#FACC15';
          const center = petal.kind === 'dao' ? '#FEF08A' : '#EA580C';
          return (
            <svg
              key={idx}
              width={petal.size}
              height={petal.size}
              viewBox="0 0 24 24"
              className="xhz-blossom-drift absolute"
              style={style}
            >
              <circle cx="12" cy="6" r="4.2" fill={fill} />
              <circle cx="17.7" cy="10.2" r="4.2" fill={fill} />
              <circle cx="15.5" cy="16.8" r="4.2" fill={fill} />
              <circle cx="8.5" cy="16.8" r="4.2" fill={fill} />
              <circle cx="6.3" cy="10.2" r="4.2" fill={fill} />
              <circle cx="12" cy="12" r="2.6" fill={center} />
            </svg>
          );
        })}
      </div>

      {/* Bottom-left Peach Blossom Branch SVG (wide desktop side gutter) */}
      <div className="hidden 2xl:block fixed bottom-2 left-3 z-10 opacity-80 pointer-events-none">
        <svg viewBox="0 0 140 132" className="w-32 h-32">
          {/* Ink-brown arching branch */}
          <path
            d="M4,128 Q34,94 64,74 T122,26"
            fill="none"
            stroke="#5C3A28"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M46,86 Q56,56 76,34"
            fill="none"
            stroke="#6B442E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M68,70 Q92,72 114,62"
            fill="none"
            stroke="#6B442E"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          {/* Clustered 5-petal Hoa Đào blossoms */}
          {[
            { cx: 52, cy: 62, s: 1 },
            { cx: 76, cy: 36, s: 0.92 },
            { cx: 98, cy: 48, s: 1.05 },
            { cx: 118, cy: 28, s: 0.85 },
            { cx: 34, cy: 96, s: 0.9 },
            { cx: 106, cy: 66, s: 0.8 },
          ].map((b, i) => (
            <g key={i} transform={`translate(${b.cx} ${b.cy}) scale(${b.s})`}>
              <circle cx="0" cy="-6" r="5" fill="#F9A8D4" />
              <circle cx="5.7" cy="-1.8" r="5" fill="#F472B6" />
              <circle cx="3.5" cy="4.8" r="5" fill="#F9A8D4" />
              <circle cx="-3.5" cy="4.8" r="5" fill="#F472B6" />
              <circle cx="-5.7" cy="-1.8" r="5" fill="#F9A8D4" />
              <circle cx="0" cy="0" r="2.6" fill="#FACC15" />
            </g>
          ))}
          {/* Tiny pink buds */}
          <circle cx="88" cy="24" r="3.4" fill="#FB7185" />
          <circle cx="62" cy="84" r="3" fill="#F472B6" />
        </svg>
      </div>

      {/* Bottom-right Lucky Red Envelopes (Lì Xì 红包) + Golden Cloud (wide desktop side gutter) */}
      <div className="hidden 2xl:block fixed bottom-2 right-3 z-10 opacity-80 pointer-events-none">
        <svg viewBox="0 0 132 132" className="w-32 h-32">
          {/* Back tilted Red Envelope */}
          <g transform="rotate(-14 54 74)">
            <rect x="28" y="34" width="48" height="72" rx="6" fill="#B91C1C" stroke="#F59E0B" strokeWidth="1.8" />
            <path d="M28,48 Q52,64 76,48" fill="none" stroke="#FACC15" strokeWidth="1.6" />
            <circle cx="52" cy="68" r="11" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
            <text x="52" y="73" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B91C1C" fontFamily="serif">
              吉
            </text>
          </g>
          {/* Front Red Envelope */}
          <g transform="rotate(8 80 74)">
            <rect x="54" y="30" width="52" height="78" rx="6" fill="#DC2626" stroke="#FACC15" strokeWidth="2" />
            <path d="M54,46 Q80,64 106,46" fill="none" stroke="#FDE047" strokeWidth="1.8" />
            <circle cx="80" cy="68" r="13" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
            <text x="80" y="74" textAnchor="middle" fontSize="15" fontWeight="700" fill="#B91C1C" fontFamily="serif">
              福
            </text>
          </g>
          {/* Auspicious Golden Cloud Swirl */}
          <path
            d="M16,118 C16,108 28,104 36,110 C42,100 58,100 66,110 C74,104 88,106 94,114 C102,108 116,110 118,120 L16,120 Z"
            fill="#FDE68A"
            stroke="#D97706"
            strokeWidth="1.6"
            opacity="0.92"
          />
        </svg>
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
  if (season === 'new-year') {
    return <NewYearLayer />;
  }
  return <LunarNewYearLayer />;
}
