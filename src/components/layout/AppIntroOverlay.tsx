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
  char?: string;
}[] = [
  { x: '-58px', y: '-88px', rot: '-140deg', delay: '260ms', left: '46%', top: '48%', size: 12 },
  { x: '68px', y: '-94px', rot: '165deg', delay: '320ms', left: '54%', top: '47%', size: 10 },
  { x: '-84px', y: '-38px', rot: '-95deg', delay: '380ms', left: '44%', top: '52%', size: 9 },
  { x: '90px', y: '-44px', rot: '120deg', delay: '340ms', left: '56%', top: '53%', size: 11 },
  { x: '-42px', y: '-110px', rot: '-200deg', delay: '420ms', left: '50%', top: '45%', size: 8 },
  { x: '48px', y: '-106px', rot: '185deg', delay: '460ms', left: '51%', top: '46%', size: 9 },
];

const INTRO_SNOWFLAKES = [
  { left: '6%', size: 16, dur: '6.2s', delay: '-0.8s', drift: '22px', opacity: 0.85, glyph: '❄' },
  { left: '14%', size: 12, dur: '7.4s', delay: '-2.6s', drift: '-18px', opacity: 0.72, glyph: '❅' },
  { left: '22%', size: 18, dur: '5.8s', delay: '-4.1s', drift: '26px', opacity: 0.88, glyph: '✻' },
  { left: '31%', size: 13, dur: '7.0s', delay: '-1.4s', drift: '-22px', opacity: 0.75, glyph: '❄' },
  { left: '40%', size: 15, dur: '6.5s', delay: '-3.5s', drift: '18px', opacity: 0.8, glyph: '❅' },
  { left: '50%', size: 11, dur: '7.8s', delay: '-0.5s', drift: '-16px', opacity: 0.68, glyph: '✻' },
  { left: '59%', size: 17, dur: '6.0s', delay: '-2.9s', drift: '24px', opacity: 0.86, glyph: '❄' },
  { left: '68%', size: 13, dur: '7.2s', delay: '-4.8s', drift: '-20px', opacity: 0.74, glyph: '❅' },
  { left: '77%', size: 16, dur: '6.4s', delay: '-1.9s', drift: '20px', opacity: 0.82, glyph: '✻' },
  { left: '86%', size: 12, dur: '7.5s', delay: '-3.2s', drift: '-18px', opacity: 0.72, glyph: '❄' },
  { left: '93%', size: 18, dur: '5.9s', delay: '-0.9s', drift: '16px', opacity: 0.85, glyph: '❅' },
] as const;

const INTRO_STARS = [
  { left: '12%', top: '16%', size: 14, dur: '2.1s', delay: '0s' },
  { left: '24%', top: '26%', size: 10, dur: '2.6s', delay: '0.4s' },
  { left: '36%', top: '12%', size: 12, dur: '2.3s', delay: '0.8s' },
  { left: '64%', top: '14%', size: 14, dur: '2.0s', delay: '0.2s' },
  { left: '76%', top: '24%', size: 11, dur: '2.5s', delay: '0.6s' },
  { left: '88%', top: '18%', size: 15, dur: '2.2s', delay: '1.0s' },
  { left: '18%', top: '72%', size: 11, dur: '2.7s', delay: '0.5s' },
  { left: '82%', top: '70%', size: 12, dur: '2.4s', delay: '0.9s' },
] as const;

const INTRO_FIREWORKS = [
  { top: '14%', left: '16%', size: 112, primary: '#FACC15', secondary: '#FEF08A', dur: '2.2s', delay: '0.05s' },
  { top: '18%', left: '76%', size: 120, primary: '#FB7185', secondary: '#FDE047', dur: '2.4s', delay: '0.25s' },
  { top: '62%', left: '18%', size: 92, primary: '#38BDF8', secondary: '#E0F2FE', dur: '2.5s', delay: '0.45s' },
  { top: '64%', left: '78%', size: 98, primary: '#C084FC', secondary: '#FDE68A', dur: '2.3s', delay: '0.18s' },
  { top: '10%', left: '48%', size: 84, primary: '#34D399', secondary: '#FEF08A', dur: '2.6s', delay: '0.35s' },
] as const;

const INTRO_CONFETTI = [
  { left: '10%', size: 6, dur: '3.4s', delay: '-0.4s', drift: '18px', color: '#FACC15' },
  { left: '18%', size: 5, dur: '4.0s', delay: '-1.6s', drift: '-14px', color: '#FEF08A' },
  { left: '28%', size: 7, dur: '3.6s', delay: '-0.9s', drift: '20px', color: '#FB7185' },
  { left: '38%', size: 5, dur: '4.2s', delay: '-2.1s', drift: '-16px', color: '#FDE68A' },
  { left: '48%', size: 6, dur: '3.5s', delay: '-0.3s', drift: '14px', color: '#FACC15' },
  { left: '58%', size: 5, dur: '3.9s', delay: '-1.3s', drift: '-18px', color: '#38BDF8' },
  { left: '68%', size: 7, dur: '3.3s', delay: '-0.7s', drift: '16px', color: '#FACC15' },
  { left: '78%', size: 5, dur: '4.1s', delay: '-1.9s', drift: '-12px', color: '#FB7185' },
  { left: '88%', size: 6, dur: '3.7s', delay: '-1.1s', drift: '18px', color: '#FEF08A' },
] as const;

const INTRO_BLOSSOMS = [
  { left: '8%', size: 16, dur: '7.2s', delay: '-0.8s', drift: '36px', opacity: 0.9, kind: 'dao' as const },
  { left: '18%', size: 14, dur: '8.0s', delay: '-3.1s', drift: '-28px', opacity: 0.85, kind: 'mai' as const },
  { left: '29%', size: 18, dur: '6.8s', delay: '-1.9s', drift: '40px', opacity: 0.92, kind: 'dao' as const },
  { left: '42%', size: 13, dur: '7.8s', delay: '-4.2s', drift: '-30px', opacity: 0.82, kind: 'mai' as const },
  { left: '56%', size: 16, dur: '7.0s', delay: '-1.2s', drift: '34px', opacity: 0.88, kind: 'dao' as const },
  { left: '68%', size: 15, dur: '8.2s', delay: '-3.6s', drift: '-32px', opacity: 0.86, kind: 'mai' as const },
  { left: '79%', size: 17, dur: '6.9s', delay: '-2.4s', drift: '32px', opacity: 0.9, kind: 'dao' as const },
  { left: '90%', size: 14, dur: '7.6s', delay: '-0.6s', drift: '-26px', opacity: 0.84, kind: 'mai' as const },
] as const;

const HOLD_MS: Record<Exclude<IntroAnimationId, 'off'>, number> = {
  calligraphy: 1480,
  modern: 1150,
  scroll: 1450,
  'ink-wash': 2150,
  christmas: 1550,
  'new-year': 1550,
  'lunar-new-year': 1550,
};

function IntroMiniTree({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 80" aria-hidden="true" className={className}>
      <polygon
        points="32,4 34.4,10.5 41,11 35.8,15 37.5,21.5 32,17.8 26.5,21.5 28.2,15 23,11 29.6,10.5"
        fill="#FACC15"
        className="xhz-bulb-twinkle"
      />
      <polygon points="32,17 16,38 48,38" fill="#16A34A" />
      <polygon points="32,30 12,54 52,54" fill="#15803D" />
      <polygon points="32,44 8,69 56,69" fill="#166534" />
      <rect x="27" y="69" width="10" height="9" rx="1.5" fill="#78350F" />
      <circle cx="27" cy="34" r="2.2" fill="#EF4444" />
      <circle cx="38" cy="46" r="2.4" fill="#FACC15" />
      <circle cx="22" cy="59" r="2.5" fill="#38BDF8" />
      <circle cx="42" cy="61" r="2.5" fill="#EF4444" />
      <circle cx="32" cy="52" r="2.2" fill="#FEF08A" />
    </svg>
  );
}

function IntroFireworkSvg({
  size,
  primary,
  secondary,
}: {
  size: number;
  primary: string;
  secondary: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="block">
      <g stroke={primary} strokeWidth="2.4" strokeLinecap="round">
        <line x1="50" y1="50" x2="50" y2="8" />
        <line x1="50" y1="50" x2="50" y2="92" />
        <line x1="50" y1="50" x2="8" y2="50" />
        <line x1="50" y1="50" x2="92" y2="50" />
        <line x1="50" y1="50" x2="20" y2="20" />
        <line x1="50" y1="50" x2="80" y2="80" />
        <line x1="50" y1="50" x2="80" y2="20" />
        <line x1="50" y1="50" x2="20" y2="80" />
      </g>
      <g stroke={secondary} strokeWidth="1.6" strokeLinecap="round" opacity="0.9">
        <line x1="50" y1="50" x2="34" y2="14" />
        <line x1="50" y1="50" x2="66" y2="14" />
        <line x1="50" y1="50" x2="86" y2="34" />
        <line x1="50" y1="50" x2="86" y2="66" />
        <line x1="50" y1="50" x2="66" y2="86" />
        <line x1="50" y1="50" x2="34" y2="86" />
        <line x1="50" y1="50" x2="14" y2="66" />
        <line x1="50" y1="50" x2="14" y2="34" />
      </g>
      <circle cx="50" cy="8" r="2.6" fill={secondary} />
      <circle cx="50" cy="92" r="2.6" fill={secondary} />
      <circle cx="8" cy="50" r="2.6" fill={secondary} />
      <circle cx="92" cy="50" r="2.6" fill={secondary} />
      <circle cx="50" cy="50" r="4.5" fill="#FFFFFF" opacity="0.95" />
    </svg>
  );
}

function IntroLanternSvg({ delay }: { delay: string }) {
  return (
    <svg
      viewBox="0 0 84 150"
      aria-hidden="true"
      className="xhz-lantern-sway w-20 h-36 sm:w-24 sm:h-40 drop-shadow-[0_6px_18px_rgba(250,204,21,0.3)]"
      style={
        {
          '--lantern-dur': '3.6s',
          '--lantern-delay': delay,
        } as CSSProperties
      }
    >
      <line x1="42" y1="0" x2="42" y2="22" stroke="#F59E0B" strokeWidth="2.4" />
      <rect x="26" y="21" width="32" height="8" rx="3" fill="#D97706" stroke="#FDE68A" strokeWidth="1.2" />
      <ellipse cx="42" cy="60" rx="31" ry="33" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5" />
      <ellipse cx="42" cy="60" rx="20" ry="32" fill="none" stroke="#B91C1C" strokeWidth="1.3" />
      <polygon points="42,41 59,60 42,79 25,60" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
      <text x="42" y="66" textAnchor="middle" fontSize="18" fontWeight="700" fill="#B91C1C" fontFamily="serif">
        福
      </text>
      <rect x="27" y="91" width="30" height="7" rx="2.5" fill="#D97706" stroke="#FDE68A" strokeWidth="1.2" />
      <circle cx="42" cy="104" r="4" fill="#DC2626" stroke="#FACC15" strokeWidth="1.2" />
      <line x1="37" y1="108" x2="34" y2="142" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
      <line x1="42" y1="108" x2="42" y2="146" stroke="#FDE047" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="47" y1="108" x2="50" y2="142" stroke="#FACC15" strokeWidth="2" strokeLinecap="round" />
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

  const isSeasonalDark =
    style === 'christmas' || style === 'new-year' || style === 'lunar-new-year';

  const containerStyle: CSSProperties | undefined =
    style === 'christmas'
      ? {
          background:
            'linear-gradient(155deg, #061812 0%, #0C2E22 46%, #143A29 78%, #1A131A 100%)',
        }
      : style === 'new-year'
        ? {
            background:
              'linear-gradient(155deg, #05091A 0%, #0D163A 48%, #1A1238 78%, #280E24 100%)',
          }
        : style === 'lunar-new-year'
          ? {
              background:
                'radial-gradient(circle at 50% 42%, #991B1B 0%, #6A0F19 52%, #2B080B 100%)',
            }
          : style === 'ink-wash'
            ? {
                background:
                  'radial-gradient(circle at 50% 48%, #FAF7F0 0%, #F5F1E8 62%, #EDE7D9 100%)',
              }
            : undefined;

  return (
    <div
      role="presentation"
      onClick={triggerExit}
      style={containerStyle}
      className={`fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden select-none cursor-pointer ${
        isSeasonalDark
          ? ''
          : style === 'ink-wash'
            ? 'bg-[#F5F1E8]'
            : 'bg-[#FAF8F5]'
      } ${exiting ? exitClass : ''}`}
    >
      {/* Subtle Ambient Background Layer */}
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
          {/* Floating blossom / cinnabar motes */}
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

          {/* Center Calligraphy Stamp Stage */}
          <div className="relative flex flex-col items-center">
            <div className="relative w-32 h-32 flex items-center justify-center mb-5">
              {/* Expanding Ink Ripple Rings */}
              <span
                aria-hidden="true"
                className="xhz-intro-ring-1 pointer-events-none absolute inset-3 rounded-full border-2 border-[#C83E37]/45"
              />
              <span
                aria-hidden="true"
                className="xhz-intro-ring-2 pointer-events-none absolute inset-3 rounded-full border border-amber-500/40"
              />

              {/* Brush Stroke Enso Circle SVG */}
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

              {/* Cinnabar Seal */}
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

      {style === 'modern' && (
        <>
          {/* Ambient drifting glass orbs */}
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

            {/* Sleek progress beam */}
            <div className="mt-6 w-44 h-1 rounded-full bg-stone-200/80 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C83E37] to-amber-500"
                style={{
                  animation: 'xhz-intro-scroll-unroll 920ms cubic-bezier(0.22, 1, 0.36, 1) 120ms both',
                  transformOrigin: 'left center',
                }}
              />
            </div>
          </div>
        </>
      )}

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

          {/* Unrolling Calligraphy Scroll */}
          <div className="relative flex items-center justify-center px-6 w-full max-w-xl">
            <div className="xhz-intro-scroll-body relative flex items-center w-full">
              {/* Left Scroll Roller */}
              <div className="w-4 sm:w-5 h-56 rounded-full bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 shadow-lg border border-amber-950/30 shrink-0 z-10" />

              {/* Paper Banner */}
              <div className="relative flex-1 h-48 bg-white border-y-2 border-amber-700/25 shadow-xl flex flex-col items-center justify-center px-6 overflow-hidden">
                {/* Inner decorative frame */}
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

              {/* Right Scroll Roller */}
              <div className="w-4 sm:w-5 h-56 rounded-full bg-gradient-to-r from-amber-900 via-amber-700 to-amber-900 shadow-lg border border-amber-950/30 shrink-0 z-10" />
            </div>
          </div>
        </>
      )}

      {style === 'ink-wash' && (
        <>
          {/* Phase 2: Expanding radial clip-path blooms outward revealing the painted Shan-Shui landscape */}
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
            {/* Soft warm ivory-mist cushion so the central logo & title float cleanly */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 64% 60% at 50% 50%, rgba(248, 245, 238, 0.72) 0%, rgba(248, 245, 238, 0.30) 56%, rgba(248, 245, 238, 0) 100%)',
              }}
            />
          </div>

          {/* Phase 1 & 2 Impact Anchor: centered at 50% 48% to match clip-path reveal origin */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            {/* Concentric wet-ink ripple rings */}
            <span className="xhz-ink-impact-ring absolute w-28 h-28 rounded-full border-[1.5px] border-[#1F1E1C]/50" />
            <span
              className="xhz-ink-impact-ring absolute w-24 h-24 rounded-full border border-[#4A4640]/35"
              style={{ animationDelay: '550ms' }}
            />

            {/* Organic sumi-e ink impact splash */}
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
              {/* Soft blooming wet-ink puddle */}
              <path
                d="M112,42 C136,40 162,56 172,78 C184,104 180,136 160,158 C140,180 104,186 78,172 C52,158 38,128 44,98 C50,68 82,44 112,42 Z"
                fill="url(#xhz-ink-splash-core)"
              />
              {/* Expressive radial ink tendrils & micro-droplets */}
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

            {/* Phase 1: Falling glossy dark-ink teardrop SVG */}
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
              {/* Wet liquid sheen highlight */}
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

          {/* Phase 3: Calligraphic Ink-Wash Emblem, Title & Vermilion Seal emerging through central mist */}
          <div className="relative z-10 flex flex-col items-center px-6">
            <div className="xhz-ink-logo-emerge relative w-36 h-36 flex items-center justify-center mb-4">
              {/* Organic ink-wash halo behind the Thủy Mặc emblem */}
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

            {/* Title + Traditional Vertical Artist Seal (水墨) */}
            <div
              className="xhz-ink-logo-emerge flex items-center gap-3"
              style={{ animationDelay: '960ms' }}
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
              style={{ animationDelay: '1120ms' }}
            >
              Thủy Mặc · 笔墨山水 · Học tiếng Trung mỗi ngày
            </p>
          </div>
        </>
      )}

      {style === 'christmas' && (
        <>
          {/* Warm festive glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(250, 204, 21, 0.16) 0%, rgba(220, 38, 38, 0.10) 36%, transparent 70%)',
            }}
          />

          {/* Twinkling golden stars */}
          {INTRO_STARS.map((star, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="xhz-bulb-twinkle pointer-events-none absolute text-amber-200 drop-shadow-[0_0_8px_rgba(250,204,21,0.85)]"
              style={
                {
                  left: star.left,
                  top: star.top,
                  fontSize: `${star.size}px`,
                  '--bulb-dur': star.dur,
                  '--bulb-delay': star.delay,
                } as CSSProperties
              }
            >
              ✦
            </span>
          ))}

          {/* Falling snowflakes */}
          {INTRO_SNOWFLAKES.map((flake, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="xhz-snow-fall pointer-events-none absolute leading-none text-sky-100"
              style={
                {
                  left: flake.left,
                  top: '-24px',
                  fontSize: `${flake.size}px`,
                  textShadow: '0 0 8px rgba(255, 255, 255, 0.9)',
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

          {/* Center Christmas Stage */}
          <div className="relative flex flex-col items-center px-6">
            <div className="relative flex items-center justify-center gap-6 mb-5">
              <IntroMiniTree className="w-12 h-16 sm:w-14 sm:h-20 opacity-90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]" />

              <div className="relative w-32 h-32 flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="xhz-intro-ring-1 pointer-events-none absolute inset-3 rounded-full border-2 border-amber-300/55"
                />
                <span
                  aria-hidden="true"
                  className="xhz-intro-ring-2 pointer-events-none absolute inset-3 rounded-full border border-emerald-300/45"
                />
                <div className="xhz-intro-seal relative flex items-center justify-center drop-shadow-[0_0_24px_rgba(250,204,21,0.35)]">
                  <SeasonalLogo season="christmas" size="xl" />
                </div>
              </div>

              <IntroMiniTree className="w-12 h-16 sm:w-14 sm:h-20 opacity-90 drop-shadow-[0_4px_12px_rgba(0,0,0,0.45)]" />
            </div>

            <div className="xhz-intro-title flex items-baseline gap-2.5">
              <span className="text-3xl sm:text-4xl font-extrabold text-white drop-shadow-xs">
                XueHanzi
              </span>
              <span className="font-kai text-2xl sm:text-3xl font-bold text-amber-300 drop-shadow-xs">
                学汉字
              </span>
            </div>

            <p className="xhz-intro-sub mt-2.5 text-sm sm:text-base font-semibold text-emerald-100/95 tracking-wide">
              Giáng sinh an lành · 圣诞快乐 🎄
            </p>
          </div>
        </>
      )}

      {style === 'new-year' && (
        <>
          {/* Midnight gold & rose radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 46%, rgba(250, 204, 21, 0.18) 0%, rgba(244, 63, 94, 0.10) 38%, transparent 72%)',
            }}
          />

          {/* Multi-color SVG Firework Bursts */}
          {INTRO_FIREWORKS.map((fw, idx) => (
            <div
              key={idx}
              aria-hidden="true"
              className="xhz-fw-burst pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={
                {
                  top: fw.top,
                  left: fw.left,
                  '--fw-dur': fw.dur,
                  '--fw-delay': fw.delay,
                } as CSSProperties
              }
            >
              <IntroFireworkSvg
                size={fw.size}
                primary={fw.primary}
                secondary={fw.secondary}
              />
            </div>
          ))}

          {/* Rising Gold Confetti & Sparkles */}
          {INTRO_CONFETTI.map((sp, idx) => (
            <span
              key={idx}
              aria-hidden="true"
              className="xhz-sparkle-rise pointer-events-none absolute rounded-full"
              style={
                {
                  left: sp.left,
                  bottom: '-10px',
                  width: `${sp.size}px`,
                  height: `${sp.size}px`,
                  backgroundColor: sp.color,
                  boxShadow: `0 0 10px 2px ${sp.color}`,
                  '--sparkle-dur': sp.dur,
                  '--sparkle-delay': sp.delay,
                  '--sparkle-drift': sp.drift,
                } as CSSProperties
              }
            />
          ))}

          {/* Center New Year Stage */}
          <div className="relative flex flex-col items-center px-6">
            <div className="relative w-36 h-36 flex items-center justify-center mb-5">
              <span
                aria-hidden="true"
                className="xhz-intro-ring-1 pointer-events-none absolute inset-3 rounded-full border-2 border-amber-400/65"
              />
              <span
                aria-hidden="true"
                className="xhz-intro-ring-2 pointer-events-none absolute inset-3 rounded-full border border-rose-400/50"
              />
              <div className="xhz-intro-seal relative flex items-center justify-center drop-shadow-[0_0_28px_rgba(250,204,21,0.45)]">
                <SeasonalLogo season="new-year" size="xl" />
              </div>
            </div>

            <div className="xhz-intro-title flex items-baseline gap-2.5">
              <span className="text-3xl sm:text-4xl font-extrabold text-amber-50 drop-shadow-xs">
                XueHanzi
              </span>
              <span className="font-kai text-2xl sm:text-3xl font-bold text-amber-300 drop-shadow-xs">
                学汉字
              </span>
            </div>

            <p className="xhz-intro-sub mt-2.5 text-sm sm:text-base font-semibold text-amber-100/95 tracking-wide">
              Chúc Mừng Năm Mới · 新年快乐 🎆
            </p>
          </div>
        </>
      )}

      {style === 'lunar-new-year' && (
        <>
          {/* Auspicious Golden Ambient Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(250, 204, 21, 0.22) 0%, rgba(220, 38, 38, 0.12) 42%, transparent 74%)',
            }}
          />

          {/* Twin Swaying SVG Lanterns */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-6 sm:left-16"
          >
            <IntroLanternSvg delay="0s" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-6 sm:right-16"
          >
            <IntroLanternSvg delay="-1.8s" />
          </div>

          {/* Drifting Hoa Đào & Hoa Mai Petals */}
          {INTRO_BLOSSOMS.map((petal, idx) => {
            const fill = petal.kind === 'dao' ? '#F9A8D4' : '#FACC15';
            const center = petal.kind === 'dao' ? '#FEF08A' : '#EA580C';
            return (
              <svg
                key={idx}
                width={petal.size}
                height={petal.size}
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="xhz-blossom-drift pointer-events-none absolute"
                style={
                  {
                    left: petal.left,
                    top: '-24px',
                    '--petal-dur': petal.dur,
                    '--petal-delay': petal.delay,
                    '--petal-drift': petal.drift,
                    '--petal-opacity': petal.opacity,
                  } as CSSProperties
                }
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

          {/* Center Lunar New Year Stage */}
          <div className="relative flex flex-col items-center px-6">
            <div className="relative w-36 h-36 flex items-center justify-center mb-5">
              <span
                aria-hidden="true"
                className="xhz-intro-ring-1 pointer-events-none absolute inset-3 rounded-full border-2 border-amber-300/70"
              />
              <span
                aria-hidden="true"
                className="xhz-intro-ring-2 pointer-events-none absolute inset-3 rounded-full border border-amber-200/45"
              />
              <div className="xhz-intro-seal relative flex items-center justify-center drop-shadow-[0_0_26px_rgba(250,204,21,0.42)]">
                <SeasonalLogo season="lunar-new-year" size="xl" />
              </div>
            </div>

            <div className="xhz-intro-title flex items-baseline gap-2.5">
              <span className="text-3xl sm:text-4xl font-extrabold text-amber-50 drop-shadow-xs">
                XueHanzi
              </span>
              <span className="font-kai text-2xl sm:text-3xl font-bold text-amber-300 drop-shadow-xs">
                学汉字
              </span>
            </div>

            <p className="xhz-intro-sub mt-2.5 text-sm sm:text-base font-semibold text-amber-100/95 tracking-wide text-center">
              Tết Nguyên Đán · 春节快乐 · 恭喜发财 🏮
            </p>
          </div>
        </>
      )}

      {/* Subtle Skip Hint */}
      <span
        className={`xhz-intro-sub absolute bottom-7 text-[11px] font-medium ${
          isSeasonalDark
            ? 'text-amber-100/70'
            : style === 'ink-wash'
              ? 'text-[#57524B]/80'
              : 'text-stone-400'
        }`}
      >
        Nhấn bất kỳ đâu hoặc Esc để vào ngay
      </span>
    </div>
  );
}
