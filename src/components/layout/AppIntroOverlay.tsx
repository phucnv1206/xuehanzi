import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { IntroAnimationId } from '../../types';
import CinematicChristmasIntro from './CinematicChristmasIntro';
import CinematicSpringNewYearIntro from './CinematicSpringNewYearIntro';
import OrganicInkDiffusionCanvas from './OrganicInkDiffusionCanvas';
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

const HOLD_MS: Record<Exclude<IntroAnimationId, 'off'>, number> = {
  calligraphy: 1480,
  modern: 1150,
  scroll: 1450,
  'ink-wash': 4000,
  'ink-rain': 4600,
  christmas: 5800,
  'new-year': 6800,
  'lunar-new-year': 6800,
};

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
                background: '#F4F0E6',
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

      {/* 5. Redesigned Organic Ink Diffusion Reveal (FBM + Domain Warping + Unified Mask on Giấy Dó) */}
      {style === 'ink-rain' && (
        <>
          <OrganicInkDiffusionCanvas
            imageSrc="./assets/ink-wash-bg.jpg"
            durationMs={3900}
          />

          {/* Center Pure Black-and-White Calligraphic 学 emerging calmly as ink settles */}
          <div className="relative z-10 flex flex-col items-center px-6">
            <div
              className="xhz-ink-mono-emerge relative w-36 h-36 flex items-center justify-center mb-4"
              style={{ animationDelay: '2250ms' }}
            >
              {/* Soft Xuan paper breath halo */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(246, 242, 234, 0.90) 0%, rgba(245, 241, 232, 0.58) 54%, rgba(245, 241, 232, 0) 78%)',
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
                  stroke="#181817"
                  strokeWidth="9"
                  strokeLinecap="round"
                  opacity="0.09"
                />
                <path
                  d="M35 34 C53 16 90 13 112 33 C130 49 133 83 116 106 C99 130 62 135 37 118 C15 103 10 71 22 47 C25 41 29 37 34 35 C31 41 28 48 27 55 C22 75 29 99 46 110 C66 124 95 120 109 100 C122 82 120 53 104 39 C86 23 56 25 40 39 C37 41 32 37 35 34 Z"
                  fill="#181817"
                  opacity="0.90"
                />
                <path
                  d="M42 28 C64 16 93 18 111 35"
                  fill="none"
                  stroke="#262624"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeDasharray="24 7 10 5"
                  opacity="0.44"
                />
              </svg>

              {/* Pure deep black-ink calligraphy 学 */}
              <span className="relative z-10 font-kai text-[64px] font-bold leading-none text-[#181817] -translate-y-[1px]">
                学
              </span>
            </div>

            <div
              className="xhz-ink-mono-emerge flex items-baseline gap-2.5"
              style={{ animationDelay: '2550ms' }}
            >
              <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#181817]">
                XueHanzi
              </span>
              <span className="font-kai text-2xl sm:text-3xl font-bold text-[#272725]">
                学汉字
              </span>
            </div>

            <p
              className="xhz-ink-mono-emerge mt-2.5 text-sm sm:text-[15px] font-medium text-[#4A4843] tracking-wider text-center"
              style={{ animationDelay: '2820ms' }}
            >
              Thủy Mặc · 笔墨浸纸
            </p>
          </div>
        </>
      )}

      {/* 6. Cinematic 4-Stage Christmas Intro (Multi-Layer Snowstorm -> Bezier Crystal -> Icicle 学) */}
      {style === 'christmas' && <CinematicChristmasIntro />}

      {/* 7. Cinematic 5-Stage Spring New Year & Lunar New Year Intro (Breeze -> Gust -> Stem Detachment -> Staggered Bloom -> Spring Calligraphy 学) */}
      {isSpringIntro && <CinematicSpringNewYearIntro isLunar={isLunarIntro} />}

      {/* Subtle Skip Hint */}
      <span
        className={`xhz-intro-sub absolute bottom-7 z-10 text-[11px] font-medium ${skipHintClass}`}
      >
        Nhấn bất kỳ đâu hoặc Esc để vào ngay
      </span>
    </div>
  );
}
