import { useEffect, useRef, type RefObject } from 'react';

interface CinematicChristmasIntroProps {
  className?: string;
}

const SIX_ARMS = [0, 60, 120, 180, 240, 300] as const;

// Subtle warm fairy-light bokeh twinkle positions aligned with the pine boughs in christmas-bg.jpg
const FAIRY_LIGHTS = [
  { left: '5.5%', top: '12%', size: 12, delay: '0.2s', dur: '2.6s' },
  { left: '11.5%', top: '21%', size: 10, delay: '1.1s', dur: '3.1s' },
  { left: '7.2%', top: '39%', size: 13, delay: '0.6s', dur: '2.8s' },
  { left: '4.5%', top: '63%', size: 11, delay: '1.6s', dur: '3.3s' },
  { left: '12.0%', top: '76%', size: 12, delay: '0.9s', dur: '2.5s' },
  { left: '89.5%', top: '13%', size: 11, delay: '0.4s', dur: '2.9s' },
  { left: '94.5%', top: '28%', size: 13, delay: '1.4s', dur: '2.7s' },
  { left: '87.5%', top: '44%', size: 10, delay: '0.8s', dur: '3.2s' },
  { left: '93.0%', top: '60%', size: 12, delay: '1.8s', dur: '2.6s' },
] as const;

interface SnowParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  layer: 0 | 1 | 2; // 0 = far, 1 = mid, 2 = near foreground bokeh
  alpha: number;
  phase: number;
  wobbleAmp: number;
  wobbleFreq: number;
  angle: number;
  spin: number;
  spawnThreshold: number; // 0..1 for gradual Stage 1 density ramp-up
  isCrystal: boolean;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function cubicBezierPt(
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
): [number, number] {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return [
    uuu * p0[0] + 3 * uu * t * p1[0] + 3 * u * tt * p2[0] + ttt * p3[0],
    uuu * p0[1] + 3 * uu * t * p1[1] + 3 * u * tt * p2[1] + ttt * p3[1],
  ];
}

/**
 * Computes continuous C1-smooth inertial hero snowflake state from elapsed seconds.
 * Stage 1 (0.00 - 1.15s): Hidden — viewer immerses in multi-layer parallax snowfall.
 * Stage 2 (1.15 - 2.75s): Emerges camouflaged in upper snowfall, drifts with wind,
 *                          then peels off along a sweeping curved S-Bezier into center.
 * Stage 3 (2.30 - 3.85s): Smoothly spins & scales up with icy crystal glow, decelerating gently to rest.
 * Stage 4 (3.75 - 5.80s): Center light converges, icicle-crusted 学 logo & title reveal serenely.
 */
function evaluateHeroState(sec: number, vw: number, vh: number) {
  const cx = vw * 0.5;
  const cy = vh * 0.45;

  // Stage 1: Completely invisible while winter snowstorm builds
  if (sec < 1.12) {
    return {
      visible: false,
      x: vw * 0.23,
      y: -40,
      scale: 0.08,
      rotation: -28,
      opacity: 0,
      blurPx: 2.4,
      glowAlpha: 0,
      convergeAlpha: 0,
      convergeScale: 0.3,
      logoOpacity: 0,
      logoScale: 0.9,
      icicleProgress: 0,
      titleOpacity: 0,
      titleY: 14,
      glintProgress: 0,
    };
  }

  // Segment A (1.12s -> 1.85s): Camouflaged natural wind-drifted fall in the snowstorm
  // Segment B (1.85s -> 3.35s): Sweeping C1-continuous inertial S-curve peeling off toward center
  const pA0: [number, number] = [vw * 0.23, vh * -0.04];
  const pA1: [number, number] = [vw * 0.27, vh * 0.08];
  const pA2: [number, number] = [vw * 0.32, vh * 0.19];
  const pA3: [number, number] = [vw * 0.37, vh * 0.29];

  // C1 tangent continuity at pA3: tangent out = pA3 - pA2 = (0.05*vw, 0.10*vh)
  // Sweeps gently right & slightly low, catches an updraft, curves gracefully up-left into (cx, cy)
  const pB0: [number, number] = pA3;
  const pB1: [number, number] = [vw * 0.48, vh * 0.51];
  const pB2: [number, number] = [vw * 0.62, vh * 0.46];
  const pB3: [number, number] = [cx, cy];

  let x = cx;
  let y = cy;
  if (sec < 1.85) {
    const u = clamp01((sec - 1.12) / (1.85 - 1.12));
    // Gentle non-linear wind-carried drift
    const tu = easeInOutSine(u * 0.85) / easeInOutSine(0.85);
    [x, y] = cubicBezierPt(tu, pA0, pA1, pA2, pA3);
  } else if (sec < 3.45) {
    const u = clamp01((sec - 1.85) / (3.45 - 1.85));
    // Smooth ease-out-cubic deceleration into dead-center rest
    const tu = easeInOutCubic(u);
    [x, y] = cubicBezierPt(tu, pB0, pB1, pB2, pB3);
  } else {
    // Subtle weightless levitation breath once settled at center
    const settleT = sec - 3.45;
    x = cx;
    y = cy + Math.sin(settleT * 1.6) * 1.4;
  }

  // Opacity: blends softly out of the snowstorm (1.12s -> 1.95s)
  const emergeAlpha = easeInOutSine(clamp01((sec - 1.12) / 0.85));
  const opacity = 0.28 * clamp01((sec - 1.12) / 0.25) + 0.72 * emergeAlpha;

  // Depth-of-field focus sharpening as the eye discovers it (1.45s -> 2.65s)
  const focusT = easeOutCubic(clamp01((sec - 1.45) / 1.2));
  const blurPx = (1 - focusT) * 2.2;

  // Stage 3: Smooth scale-up from snow-particle size (0.085) -> hero centerpiece (1.0)
  // Begins subtly during separation (1.75s) and smoothly blossoms across 2.10s -> 3.78s
  const preGrow = easeInOutSine(clamp01((sec - 1.55) / 0.75)) * 0.14;
  const mainGrow = easeInOutCubic(clamp01((sec - 2.15) / 1.62)) * 0.775;
  const scale = 0.085 + preGrow + mainGrow;

  // Stage 3: Continuous organic spin with smooth angular acceleration & inertial deceleration to upright 360°
  const driftSpin = clamp01((sec - 1.12) / 1.18) * 34; // gentle tumble while falling
  const heroSpinT = clamp01((sec - 2.05) / 1.78);
  // Combines smooth ramp-in and asymptotic ease-out-quart settling right at 360°
  const heroSpin = easeOutQuart(heroSpinT) * 354;
  const rotation = -28 + driftSpin + heroSpin;

  // Cool glacial blue-white aura blooming during Stage 3
  const glowAlpha = easeInOutSine(clamp01((sec - 2.45) / 1.15));

  // Stage 4 (ONLY AFTER snowflake settles at ~3.78s):
  // Converging center starlight pulse (3.72s -> 4.55s)
  const convIn = easeOutCubic(clamp01((sec - 3.72) / 0.42));
  const convOut = 1 - easeInOutSine(clamp01((sec - 4.18) / 0.65));
  const convergeAlpha = convIn * (0.28 + 0.72 * convOut);
  const convergeScale = 0.25 + convIn * 0.95;

  // Crystal specular glint sweeping across snowflake (3.85s -> 4.85s)
  const glintProgress = clamp01((sec - 3.85) / 1.0);

  // Authentic 学 logo & icicle crust emerging smoothly from crystal center (3.92s -> 4.72s)
  const logoT = easeOutCubic(clamp01((sec - 3.92) / 0.8));
  const logoOpacity = logoT;
  const logoScale = 0.88 + 0.12 * logoT;

  // Frozen icicles crystallizing along the lower edges of 学 (4.08s -> 4.88s)
  const icicleProgress = easeOutCubic(clamp01((sec - 4.08) / 0.8));

  // Title & holiday greeting appearing gracefully underneath (4.28s -> 4.98s)
  const titleT = easeOutCubic(clamp01((sec - 4.28) / 0.7));
  const titleOpacity = titleT;
  const titleY = (1 - titleT) * 14;

  return {
    visible: true,
    x,
    y,
    scale,
    rotation,
    opacity,
    blurPx,
    glowAlpha,
    convergeAlpha,
    convergeScale,
    logoOpacity,
    logoScale,
    icicleProgress,
    titleOpacity,
    titleY,
    glintProgress,
  };
}

/**
 * Museum-grade intricate Six-Fold Dendritic Snowflake Crystal SVG.
 * Transparent layered crystalline ice geometry with primary, secondary & tertiary
 * fernlike branches, diamond facets, and cyan-white edge refraction.
 */
function IntricateDendriticSnowflakeSvg() {
  return (
    <svg
      viewBox="0 0 240 240"
      aria-hidden="true"
      className="w-[216px] h-[216px] overflow-visible"
    >
      <defs>
        <linearGradient id="xhz-cry-spine-l" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="55%" stopColor="#E0F2FE" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="xhz-cry-spine-r" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.92" />
          <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0.92" />
        </linearGradient>
        <radialGradient id="xhz-cry-glass" cx="42%" cy="34%" r="68%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
          <stop offset="46%" stopColor="#E0F2FE" stopOpacity="0.54" />
          <stop offset="78%" stopColor="#7DD3FC" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0.55" />
        </radialGradient>
        <linearGradient id="xhz-cry-rim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="40%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
      </defs>

      {/* 6 Symmetric Intricate Dendritic Arms */}
      {SIX_ARMS.map((deg) => (
        <g key={deg} transform={`rotate(${deg} 120 120)`}>
          {/* Outer delicate diamond ice-crown at tip */}
          <polygon
            points="120,4 125.5,14 120,24 114.5,14"
            fill="url(#xhz-cry-spine-l)"
            stroke="#0284C7"
            strokeWidth="1.0"
            strokeLinejoin="round"
          />
          <polygon points="120,6 116.5,14 120,21" fill="#FFFFFF" opacity="0.92" />

          {/* Main faceted crystal shaft (left lit facet + right glacial shadow facet) */}
          <polygon
            points="120,18 116.2,34 117.4,86 120,94"
            fill="url(#xhz-cry-spine-l)"
            stroke="#38BDF8"
            strokeWidth="0.65"
          />
          <polygon
            points="120,18 123.8,34 122.6,86 120,94"
            fill="url(#xhz-cry-spine-r)"
            stroke="#0369A1"
            strokeWidth="0.65"
          />

          {/* Tier 1 (outer) dendritic branches at natural 60° crystal angle + micro-needles */}
          <path
            d="M120,30 L102,19.5 M120,30 L138,19.5"
            fill="none"
            stroke="#0369A1"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M120,30 L102,19.5 M120,30 L138,19.5"
            fill="none"
            stroke="#F0F9FF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          {/* Tertiary sub-needles off Tier 1 */}
          <path
            d="M110,24.2 L106.5,15.5 M110,24.2 L101,26.8 M130,24.2 L133.5,15.5 M130,24.2 L139,26.8"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <circle cx="101.5" cy="19.2" r="1.7" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="0.6" />
          <circle cx="138.5" cy="19.2" r="1.7" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="0.6" />

          {/* Tier 2 (mid-major) fernlike dendritic wings with diamond plates & sub-branches */}
          <path
            d="M120,49 L91,32.2 M120,49 L149,32.2"
            fill="none"
            stroke="#0284C7"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M120,49 L91,32.2 M120,49 L149,32.2"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          {/* Tertiary crystalline needles off Tier 2 */}
          <path
            d="M107,41.5 L103,29 M107,41.5 L94.5,42.5 M99,36.8 L96,27.5 M133,41.5 L137,29 M133,41.5 L145.5,42.5 M141,36.8 L144,27.5"
            fill="none"
            stroke="#0284C7"
            strokeWidth="2.0"
            strokeLinecap="round"
          />
          <path
            d="M107,41.5 L103,29 M107,41.5 L94.5,42.5 M99,36.8 L96,27.5 M133,41.5 L137,29 M133,41.5 L145.5,42.5 M141,36.8 L144,27.5"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="1.0"
            strokeLinecap="round"
          />
          {/* Tiny ice crystal buds at Tier 2 tips */}
          <polygon
            points="89,31 93.2,30.5 94.5,34.5 90.2,35"
            fill="#FFFFFF"
            stroke="#38BDF8"
            strokeWidth="0.7"
          />
          <polygon
            points="151,31 146.8,30.5 145.5,34.5 149.8,35"
            fill="#FFFFFF"
            stroke="#38BDF8"
            strokeWidth="0.7"
          />

          {/* Tier 3 (inner) translucent facet chevrons */}
          <path
            d="M120,66 L101,55 M120,66 L139,55"
            fill="none"
            stroke="#0284C7"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <path
            d="M120,66 L101,55 M120,66 L139,55"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Small inner prism diamond */}
          <polygon
            points="120,41 124.2,48 120,55 115.8,48"
            fill="#FFFFFF"
            fillOpacity="0.86"
            stroke="#38BDF8"
            strokeWidth="0.8"
          />
        </g>
      ))}

      {/* Inter-arm crystalline glass lattice (translucent, never heavy opaque) */}
      {SIX_ARMS.map((deg) => (
        <g key={`web-${deg}`} transform={`rotate(${deg + 30} 120 120)`}>
          <polygon
            points="120,62 125.5,79 120,88 114.5,79"
            fill="#E0F2FE"
            fillOpacity="0.58"
            stroke="#7DD3FC"
            strokeWidth="0.9"
          />
          <line
            x1="120"
            y1="65"
            x2="120"
            y2="86"
            stroke="#FFFFFF"
            strokeWidth="0.9"
            opacity="0.85"
          />
        </g>
      ))}

      {/* Translucent faceted central crystal ring (delicate hollow ice plate) */}
      <polygon
        points="120,70 163.3,95 163.3,145 120,170 76.7,145 76.7,95"
        fill="url(#xhz-cry-glass)"
        stroke="url(#xhz-cry-rim)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Inner faceted reflection linework */}
      <polygon
        points="120,78 156.4,99 156.4,141 120,162 83.6,141 83.6,99"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.15"
        strokeOpacity="0.82"
      />
      <polygon
        points="120,86 149.4,103 149.4,137 120,154 90.6,137 90.6,103"
        fill="none"
        stroke="#7DD3FC"
        strokeWidth="0.85"
        strokeOpacity="0.65"
        strokeDasharray="6 4"
      />
    </svg>
  );
}

/**
 * Original XueHanzi crimson 学 calligraphy with sculpted frost crust & sharp
 * downward-pointing icicles clinging naturally to the lower edges of the strokes.
 */
function IcicleCrustedXueSvg({
  icicleGroupRef,
  frostCapRef,
}: {
  icicleGroupRef: RefObject<SVGGElement | null>;
  frostCapRef: RefObject<SVGGElement | null>;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      aria-hidden="true"
      className="w-[126px] h-[126px] overflow-visible"
    >
      <defs>
        {/* Original XueHanzi crimson calligraphy gradient (preserves authentic brand color!) */}
        <linearGradient id="xhz-orig-xue-red" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#D64841" />
          <stop offset="58%" stopColor="#C83E37" />
          <stop offset="100%" stopColor="#99231E" />
        </linearGradient>

        {/* Translucent glacial ice-crust & icicle stalactite gradient */}
        <linearGradient id="xhz-icicle-grad" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
          <stop offset="32%" stopColor="#E0F2FE" stopOpacity="0.92" />
          <stop offset="72%" stopColor="#7DD3FC" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.72" />
        </linearGradient>

        <linearGradient id="xhz-frost-cap" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#BAE6FD" stopOpacity="0.65" />
        </linearGradient>
      </defs>

      {/* Soft translucent ice-backing halo so authentic crimson 学 pops cleanly on the snowflake */}
      <text
        x="70"
        y="92"
        textAnchor="middle"
        fontSize="68"
        fontWeight="700"
        fontFamily="'Noto Serif SC', 'Kaiti SC', 'STKaiti', 'KaiTi', serif"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="5.5"
        strokeLinejoin="round"
        opacity="0.86"
      >
        学
      </text>

      {/* Authentic XueHanzi crimson calligraphy 学 (exact original design & brand color) */}
      <text
        x="70"
        y="92"
        textAnchor="middle"
        fontSize="68"
        fontWeight="700"
        fontFamily="'Noto Serif SC', 'Kaiti SC', 'STKaiti', 'KaiTi', serif"
        fill="url(#xhz-orig-xue-red)"
        stroke="#7F1D1D"
        strokeWidth="0.9"
        paintOrder="stroke fill"
      >
        学
      </text>

      {/* Delicate frost-glaze sheen across upper stroke tops (snow dusting from winter sky) */}
      <g ref={frostCapRef} style={{ opacity: 0 }}>
        {/* Snow dust along the top crown bar (冖) of 学 */}
        <path
          d="M42,56 Q56,52 70,54 Q84,52 97,56 Q92,59 70,58 Q48,59 42,56 Z"
          fill="url(#xhz-frost-cap)"
        />
        {/* Frost touch along the horizontal cross-bar of 子 */}
        <path
          d="M40,75 Q55,72.5 70,73.5 Q86,72.5 100,75 Q94,77.5 70,77 Q46,77.5 40,75 Z"
          fill="url(#xhz-frost-cap)"
          opacity="0.82"
        />
      </g>

      {/* Sculpted translucent ice crust & sharp downward-pointing icicles clinging to lower edges of 学 */}
      <g
        ref={icicleGroupRef}
        style={{
          opacity: 0,
          transformOrigin: '70px 58px',
          transform: 'scaleY(0.15)',
        }}
      >
        {/* Cluster 1: Organic crystalline icicles hanging beneath the 冖 eaves */}
        <path
          d="M42.5,57.5 C46,59.2 51.5,58.8 54.5,58.0 L52.4,67.5 L50.0,59.4 L46.6,75.0 L44.1,59.8 L41.5,64.8 Z"
          fill="url(#xhz-icicle-grad)"
          stroke="#38BDF8"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
        <path
          d="M84.5,57.8 C88,58.6 93,59.2 97.5,57.5 L95.6,66.2 L93.2,59.8 L90.8,73.5 L88.2,59.6 L85.5,64.2 Z"
          fill="url(#xhz-icicle-grad)"
          stroke="#38BDF8"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />

        {/* Cluster 2: Translucent sharp icicles hanging from the wide horizontal bar of 子 */}
        <path
          d="M41.5,76.8 C48.5,78.4 55.5,78.2 61.5,77.2 L59.4,86.2 L56.8,79.0 L53.4,95.8 L50.4,79.2 L47.2,89.4 L44.4,78.8 L42.0,84.0 Z"
          fill="url(#xhz-icicle-grad)"
          stroke="#38BDF8"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />
        <path
          d="M78.0,77.0 C84.5,78.3 91.5,78.4 98.5,76.8 L96.4,85.6 L93.8,79.0 L90.2,94.6 L87.0,79.0 L83.4,88.6 L80.6,78.8 L78.4,83.8 Z"
          fill="url(#xhz-icicle-grad)"
          stroke="#38BDF8"
          strokeWidth="0.65"
          strokeLinejoin="round"
        />

        {/* Cluster 3: Main crystalline icicle stalactite hanging off the bottom hook of 学 */}
        <path
          d="M62.0,95.4 C66.5,97.4 72.5,97.4 76.8,95.2 L74.6,105.8 L72.0,98.4 L69.2,116.5 L66.4,98.6 L63.8,107.2 Z"
          fill="url(#xhz-icicle-grad)"
          stroke="#38BDF8"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />

        {/* Crisp white specular ice glints along the icicle shafts */}
        <line x1="46.6" y1="60.4" x2="46.6" y2="72.5" stroke="#FFFFFF" strokeWidth="1.0" opacity="0.95" />
        <line x1="90.8" y1="60.4" x2="90.8" y2="71.0" stroke="#FFFFFF" strokeWidth="0.95" opacity="0.92" />
        <line x1="53.4" y1="79.8" x2="53.4" y2="93.2" stroke="#FFFFFF" strokeWidth="1.05" opacity="0.95" />
        <line x1="90.2" y1="79.8" x2="90.2" y2="92.0" stroke="#FFFFFF" strokeWidth="1.05" opacity="0.95" />
        <line x1="69.2" y1="98.8" x2="69.2" y2="113.5" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.96" />
      </g>
    </svg>
  );
}

export default function CinematicChristmasIntro({
  className = '',
}: CinematicChristmasIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const heroCrystalRef = useRef<HTMLDivElement | null>(null);
  const heroGlowRef = useRef<HTMLSpanElement | null>(null);
  const convergeRef = useRef<HTMLSpanElement | null>(null);
  const glintRef = useRef<HTMLSpanElement | null>(null);
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const icicleGroupRef = useRef<SVGGElement | null>(null);
  const frostCapRef = useRef<SVGGElement | null>(null);
  const titleWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.dataset.transition === 'none');

    // Pre-render soft bokeh snow sprite with subtle glacial sky rim so flakes pop over bright snow
    const bokehSprite = document.createElement('canvas');
    bokehSprite.width = 48;
    bokehSprite.height = 48;
    const bCtx = bokehSprite.getContext('2d');
    if (bCtx) {
      const grad = bCtx.createRadialGradient(24, 24, 2, 24, 24, 23);
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
      grad.addColorStop(0.36, 'rgba(224, 242, 254, 0.80)');
      grad.addColorStop(0.70, 'rgba(125, 211, 252, 0.32)');
      grad.addColorStop(1, 'rgba(125, 211, 252, 0)');
      bCtx.fillStyle = grad;
      bCtx.fillRect(0, 0, 48, 48);
    }

    let vw = Math.max(320, canvas.clientWidth || window.innerWidth);
    let vh = Math.max(320, canvas.clientHeight || window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      vw = Math.max(320, canvas.clientWidth || window.innerWidth);
      vh = Math.max(320, canvas.clientHeight || window.innerHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = Math.round(vw * dpr);
      const ch = Math.round(vh * dpr);
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Deterministic pseudo-random generator for rich non-synchronized multi-layer blizzard
    let seed = 20261225;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };

    const TOTAL_PARTICLES = 240;
    const particles: SnowParticle[] = [];
    for (let i = 0; i < TOTAL_PARTICLES; i++) {
      const rLayer = rand();
      const layer: 0 | 1 | 2 = rLayer < 0.45 ? 0 : rLayer < 0.85 ? 1 : 2;
      const radius =
        layer === 0
          ? 1.1 + rand() * 1.4
          : layer === 1
            ? 2.2 + rand() * 2.5
            : 5.5 + rand() * 7.5;
      const vy =
        layer === 0
          ? 34 + rand() * 30
          : layer === 1
            ? 78 + rand() * 58
            : 165 + rand() * 115;
      const vx =
        layer === 0
          ? 8 + rand() * 14
          : layer === 1
            ? 18 + rand() * 26
            : 38 + rand() * 44;

      particles.push({
        x: rand() * (vw + 160) - 80,
        // Spread vertically so initial snow starts sparse at top & fills naturally
        y: rand() * vh - (i < 55 ? 0 : vh * 0.75),
        vx,
        vy,
        radius,
        layer,
        alpha:
          layer === 0
            ? 0.28 + rand() * 0.25
            : layer === 1
              ? 0.52 + rand() * 0.34
              : 0.36 + rand() * 0.32,
        phase: rand() * Math.PI * 2,
        wobbleAmp:
          layer === 0
            ? 10 + rand() * 12
            : layer === 1
              ? 20 + rand() * 26
              : 32 + rand() * 34,
        wobbleFreq: 0.7 + rand() * 1.35,
        angle: rand() * Math.PI * 2,
        spin: (rand() - 0.5) * 1.8,
        // Smooth Stage 1 ramp-up: first 30% active immediately, rest ramp in over 0..1.15s
        spawnThreshold: i < 58 ? 0 : Math.pow(rand(), 1.15) * 0.95,
        isCrystal: layer === 1 && rand() > 0.62,
      });
    }

    const drawMiniCrystal = (
      x: number,
      y: number,
      r: number,
      angle: number,
      alpha: number,
    ) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = `rgba(56, 189, 248, ${(alpha * 0.65).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.2, r * 0.34);
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI) / 3;
        const dx = Math.cos(a) * r;
        const dy = Math.sin(a) * r;
        ctx.moveTo(-dx, -dy);
        ctx.lineTo(dx, dy);
      }
      ctx.stroke();
      ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.lineWidth = Math.max(0.7, r * 0.2);
      ctx.stroke();
      ctx.restore();
    };

    const applyHeroDom = (sec: number) => {
      const s = evaluateHeroState(sec, vw, vh);

      if (heroWrapRef.current) {
        if (!s.visible) {
          heroWrapRef.current.style.opacity = '0';
          heroWrapRef.current.style.visibility = 'hidden';
        } else {
          heroWrapRef.current.style.visibility = 'visible';
          heroWrapRef.current.style.opacity = s.opacity.toFixed(3);
          heroWrapRef.current.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
          heroWrapRef.current.style.filter =
            s.blurPx > 0.08 ? `blur(${s.blurPx.toFixed(2)}px)` : 'none';
        }
      }

      if (heroCrystalRef.current) {
        heroCrystalRef.current.style.transform = `scale(${s.scale.toFixed(4)}) rotate(${s.rotation.toFixed(2)}deg)`;
      }

      if (heroGlowRef.current) {
        heroGlowRef.current.style.opacity = s.glowAlpha.toFixed(3);
        const gs = 0.65 + 0.4 * s.glowAlpha;
        heroGlowRef.current.style.transform = `scale(${gs.toFixed(3)})`;
      }

      if (convergeRef.current) {
        convergeRef.current.style.opacity = s.convergeAlpha.toFixed(3);
        convergeRef.current.style.transform = `scale(${s.convergeScale.toFixed(3)})`;
      }

      if (glintRef.current) {
        if (s.glintProgress > 0 && s.glintProgress < 1) {
          const gx = -120 + s.glintProgress * 340;
          const ga = Math.sin(s.glintProgress * Math.PI) * 0.85;
          glintRef.current.style.opacity = ga.toFixed(3);
          glintRef.current.style.transform = `translateX(${gx.toFixed(1)}%) skewX(-24deg)`;
        } else {
          glintRef.current.style.opacity = '0';
        }
      }

      if (logoWrapRef.current) {
        logoWrapRef.current.style.opacity = s.logoOpacity.toFixed(3);
        logoWrapRef.current.style.transform = `scale(${s.logoScale.toFixed(4)})`;
      }

      if (frostCapRef.current) {
        frostCapRef.current.style.opacity = (s.icicleProgress * 0.92).toFixed(3);
      }

      if (icicleGroupRef.current) {
        const sy = 0.15 + 0.85 * s.icicleProgress;
        icicleGroupRef.current.style.opacity = s.icicleProgress.toFixed(3);
        icicleGroupRef.current.style.transform = `scaleY(${sy.toFixed(3)})`;
      }

      if (titleWrapRef.current) {
        titleWrapRef.current.style.opacity = s.titleOpacity.toFixed(3);
        titleWrapRef.current.style.transform = `translate3d(0, ${s.titleY.toFixed(1)}px, 0)`;
      }
    };

    if (prefersReduced) {
      applyHeroDom(5.0);
      return;
    }

    let rafId = 0;
    let disposed = false;
    const startTs = performance.now();
    let prevTs = startTs;

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - prevTs) / 1000));
      prevTs = now;
      const sec = (now - startTs) / 1000;

      // Stage 1 density ramp (0 -> 1 over first 1.15s)
      const densityRamp = easeOutCubic(clamp01(sec / 1.15));
      // Subtle focus-calm during Stage 3 & 4 so centerpiece shines without losing winter mood
      const calmFactor = 1 - 0.24 * easeInOutSine(clamp01((sec - 2.6) / 1.4));
      // Organic shifting wind gusts
      const globalWind =
        Math.sin(sec * 0.85) * 28 + Math.sin(sec * 2.1 + 1.3) * 14 + 18;

      ctx.clearRect(0, 0, vw, vh);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (densityRamp < p.spawnThreshold) continue;

        const layerWindScale = p.layer === 0 ? 0.35 : p.layer === 1 ? 0.85 : 1.45;
        const speedMult = calmFactor;
        const lateralWobble =
          Math.sin(sec * p.wobbleFreq + p.phase) * p.wobbleAmp;

        p.x += (p.vx + globalWind * layerWindScale + lateralWobble) * dt * speedMult;
        p.y += p.vy * dt * speedMult;
        p.angle += p.spin * dt;

        // Seamless wrap-around with varied entry
        if (p.y > vh + 28) {
          p.y = -20 - rand() * 30;
          p.x = rand() * (vw + 140) - 90;
        }
        if (p.x > vw + 40) p.x = -32;
        if (p.x < -48) p.x = vw + 28;

        const fadeIn = clamp01((densityRamp - p.spawnThreshold) / 0.22);
        const alpha = p.alpha * fadeIn * (p.layer === 2 ? calmFactor : 1);

        if (p.layer === 2) {
          // Near foreground bokeh snow crystal
          const sz = p.radius * 2.7;
          ctx.globalAlpha = alpha;
          ctx.drawImage(bokehSprite, p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
          ctx.globalAlpha = 1;
        } else if (p.isCrystal) {
          drawMiniCrystal(p.x, p.y, p.radius * 1.15, p.angle, alpha);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius + 0.55, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(125, 211, 252, ${(alpha * 0.42).toFixed(3)})`;
          ctx.fill();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle =
            p.layer === 0
              ? `rgba(224, 242, 254, ${(alpha * 0.9).toFixed(3)})`
              : `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      applyHeroDom(sec);
      rafId = window.requestAnimationFrame(tick);
    };

    applyHeroDom(0);
    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {/* 1. Frosted Winter Wonderland Backdrop + Subtle Cold Mist Depth */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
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
              'radial-gradient(ellipse 68% 64% at 50% 46%, rgba(224, 242, 254, 0.46) 0%, rgba(214, 236, 252, 0.28) 56%, rgba(196, 226, 248, 0.14) 100%)',
          }}
        />
      </div>

      {/* Subtle Warm Twinkling Christmas Fairy-Light Bokeh along Pine Boughs */}
      {FAIRY_LIGHTS.map((light, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="xhz-bulb-twinkle absolute rounded-full"
          style={{
            left: light.left,
            top: light.top,
            width: `${light.size}px`,
            height: `${light.size}px`,
            background:
              'radial-gradient(circle, rgba(255, 248, 214, 0.95) 0%, rgba(251, 191, 36, 0.55) 45%, rgba(251, 191, 36, 0) 76%)',
            animationDelay: light.delay,
            animationDuration: light.dur,
          }}
        />
      ))}

      {/* 2. Multi-Layer 60fps Parallax Snowstorm Canvas (Far + Mid + Near Bokeh) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full block z-[5]"
      />

      {/* 3. Hero Six-Fold Dendritic Snowflake Crystal (Curved Bezier -> Center Spin & Scale) */}
      <div
        ref={heroWrapRef}
        className="absolute left-0 top-0 z-10 flex items-center justify-center will-change-transform"
        style={{ opacity: 0, visibility: 'hidden' }}
      >
        <div className="relative w-[224px] h-[224px] flex items-center justify-center">
          {/* Soft Seamless Glacial Cyan-White Luminescence Aura (zero disc edge!) */}
          <span
            ref={heroGlowRef}
            aria-hidden="true"
            className="absolute -inset-24 rounded-full will-change-transform"
            style={{
              opacity: 0,
              background:
                'radial-gradient(circle closest-side, rgba(255, 255, 255, 0.88) 0%, rgba(186, 230, 253, 0.38) 34%, rgba(56, 189, 248, 0.12) 60%, rgba(56, 189, 248, 0) 100%)',
            }}
          />

          {/* Intricate 6-Fold Dendritic Ice Crystal */}
          <div
            ref={heroCrystalRef}
            className="relative flex items-center justify-center will-change-transform"
            style={{
              filter: 'drop-shadow(0 12px 28px rgba(14, 116, 144, 0.30))',
            }}
          >
            <IntricateDendriticSnowflakeSvg />
          </div>

          {/* Specular Frost Glint Sweep */}
          <div
            aria-hidden="true"
            className="absolute inset-3 overflow-hidden rounded-full"
          >
            <span
              ref={glintRef}
              className="block w-16 h-full bg-gradient-to-r from-transparent via-white/85 to-transparent"
              style={{ opacity: 0 }}
            />
          </div>

          {/* Stage 4: Converging Center Starlight Flash */}
          <span
            ref={convergeRef}
            aria-hidden="true"
            className="absolute w-28 h-28 rounded-full will-change-transform"
            style={{
              opacity: 0,
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 1) 0%, rgba(224, 242, 254, 0.78) 38%, rgba(125, 211, 252, 0) 74%)',
            }}
          />

          {/* Stage 4: Original XueHanzi 学 Calligraphy + Sculpted Downward Icicles */}
          <div
            ref={logoWrapRef}
            className="absolute inset-0 flex items-center justify-center will-change-transform"
            style={{ opacity: 0 }}
          >
            <IcicleCrustedXueSvg
              icicleGroupRef={icicleGroupRef}
              frostCapRef={frostCapRef}
            />
          </div>
        </div>
      </div>

      {/* Stage 4: Title & Greeting below the settled snowflake */}
      <div
        ref={titleWrapRef}
        className="absolute inset-x-0 top-[63%] z-10 flex flex-col items-center px-6 will-change-transform"
        style={{ opacity: 0 }}
      >
        <div className="flex items-baseline gap-2.5">
          <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F2942] drop-shadow-[0_2px_10px_rgba(255,255,255,0.95)]">
            XueHanzi
          </span>
          <span className="font-kai text-2xl sm:text-3xl font-bold text-[#B91C1C] drop-shadow-[0_2px_10px_rgba(255,255,255,0.95)]">
            学汉字
          </span>
        </div>

        <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#1E3A5F] tracking-wide bg-white/70 px-4 py-1 rounded-full border border-[#BAE6FD]/90 shadow-2xs">
          Giáng sinh an lành · 圣诞快乐
        </p>
      </div>
    </div>
  );
}
