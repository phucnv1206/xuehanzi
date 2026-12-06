import { useEffect, useRef } from 'react';

interface CinematicSpringNewYearIntroProps {
  isLunar?: boolean;
  className?: string;
}

const PETAL_CONFIG = [
  { angle: 0, startSec: 3.74, durSec: 0.86 },
  { angle: 72, startSec: 3.86, durSec: 0.88 },
  { angle: 144, startSec: 3.98, durSec: 0.90 },
  { angle: 216, startSec: 4.10, durSec: 0.88 },
  { angle: 288, startSec: 4.22, durSec: 0.86 },
] as const;

const STAMEN_ANGLES = [
  12, 42, 72, 102, 132, 162, 192, 222, 252, 282, 312, 342,
] as const;

// Exact image-space UV of the prominent outer golden mai blossom on the upper-right painted branch
// of public/assets/spring-new-year-bg.jpg (1376x768)
const BRANCH_BLOSSOM_U = 0.666;
const BRANCH_BLOSSOM_V = 0.256;
const BG_IMG_ASPECT = 1376 / 768;

const VERT_SRC = `
attribute vec2 a_pos;
varying vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;

varying vec2 v_uv;

uniform sampler2D u_bg;
uniform vec2 u_res;
uniform float u_imgAspect;
uniform float u_time;
uniform float u_mainSway;
uniform float u_subSway;
uniform float u_lowerSway;
uniform float u_pendSway;
uniform float u_tlSway;
uniform float u_gustGlow;

vec2 getCoverUv(vec2 screenUv, vec2 res, float imgAspect) {
  float viewAspect = res.x / max(res.y, 1.0);
  vec2 uv = screenUv;
  if (viewAspect > imgAspect) {
    float s = imgAspect / viewAspect;
    uv.y = (uv.y - 0.5) * s + 0.5;
  } else {
    float s = viewAspect / imgAspect;
    uv.x = (uv.x - 0.5) * s + 0.5;
  }
  return uv;
}

void main() {
  // Screen UV with top-left = (0, 0) to match DOM coordinates
  vec2 screenUv = vec2(v_uv.x, 1.0 - v_uv.y);
  vec2 imgUv = getCoverUv(screenUv, u_res, u_imgAspect);

  vec2 disp = vec2(0.0);

  // 1. Upper-right painted mai branch (elastic flex increases from right trunk u=1.0 toward outer tip u=0.55)
  float mUR = smoothstep(0.50, 0.68, imgUv.x) * smoothstep(0.45, 0.14, imgUv.y);
  float urDist = clamp((1.0 - imgUv.x) / 0.45, 0.0, 1.0);
  float urFlex = pow(urDist, 1.45);
  float urTwigWave = sin(urDist * 5.2 - u_time * 2.4) * 0.18 * urDist;
  float urBend = (u_mainSway * 0.58 + u_subSway * 0.42 + urTwigWave * 0.15) * urFlex;
  disp.x += mUR * (-urBend * 0.0115);
  disp.y += mUR * (urBend * 0.0185);

  // 2. Hanging silk lanterns, golden coins & knots below upper-right branch (out-of-phase pendulums)
  float mPend = smoothstep(0.64, 0.70, imgUv.x)
              * smoothstep(0.96, 0.88, imgUv.x)
              * smoothstep(0.25, 0.34, imgUv.y)
              * smoothstep(0.64, 0.53, imgUv.y);
  float pendArm = clamp((imgUv.y - 0.25) / 0.34, 0.0, 1.0);
  float pendPhase = sin(imgUv.x * 26.0 - u_time * 2.1) * 0.28 + 0.72;
  disp.x += mPend * (-u_pendSway * 0.0165 * pendArm * pendPhase);
  disp.y += mPend * (abs(u_pendSway) * 0.0028 * pendArm);

  // 3. Lower-right painted mai branch & hanging bottom coin/knot
  float mLR = smoothstep(0.58, 0.74, imgUv.x) * smoothstep(0.56, 0.72, imgUv.y);
  float lrDist = clamp((1.0 - imgUv.x) / 0.38, 0.0, 1.0);
  float lrFlex = pow(lrDist, 1.38);
  disp.x += mLR * (-u_lowerSway * 0.0105 * lrFlex);
  disp.y += mLR * (u_lowerSway * 0.0155 * lrFlex);

  // 4. Top-left painted mai branch (elastic flex from top-left anchor (0,0) toward tips)
  float mTL = smoothstep(0.36, 0.10, imgUv.x) * smoothstep(0.34, 0.08, imgUv.y);
  float tlDist = clamp(length(imgUv) / 0.36, 0.0, 1.0);
  float tlFlex = pow(tlDist, 1.45);
  disp.x += mTL * (-u_tlSway * 0.011 * tlFlex);
  disp.y += mTL * (u_tlSway * 0.016 * tlFlex);

  // Sample painting with inverse displacement so branch features move forward by +disp
  vec2 sampleUv = clamp(imgUv - disp, 0.001, 0.999);
  vec3 col = texture2D(u_bg, sampleUv).rgb;

  // Gentle sunlit morning light shafts breathing across the open center paper
  float rayCoord = screenUv.x * 2.4 + screenUv.y * 1.45 - u_time * 0.08;
  float ray = (sin(rayCoord * 3.1) * 0.5 + 0.5) * 0.5 + (sin(rayCoord * 5.7 + 1.4) * 0.5 + 0.5) * 0.5;
  float centerMask = 1.0 - smoothstep(0.10, 0.62, length((screenUv - vec2(0.46, 0.48)) * vec2(1.15, 1.0)));
  col += vec3(1.0, 0.97, 0.88) * ray * centerMask * (0.032 + u_gustGlow * 0.024);

  // Soft warm cream breathing halo in open center to keep typography airy
  float softCenter = 1.0 - smoothstep(0.0, 0.58, length((screenUv - vec2(0.5, 0.48)) * vec2(1.05, 1.1)));
  col = mix(col, vec3(1.0, 0.988, 0.945), softCenter * 0.18);

  gl_FragColor = vec4(col, 1.0);
}
`;

interface SpringOsc {
  angle: number;
  vel: number;
}

interface AmbientPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  flutterPhase: number;
  flutterFreq: number;
  alpha: number;
  kind: 'petal' | 'dust';
  tint: string;
  activeAfterSec: number;
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutBackSoft(t: number): number {
  const c1 = 1.05;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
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
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  const a = mt2 * mt;
  const b = 3 * mt2 * t;
  const c = 3 * mt * t2;
  const d = t2 * t;
  return [
    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
    a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
  ];
}

// Smooth wind profile:
// 0.00 - 0.35s: Peaceful stillness
// 0.35 - 1.45s: Gentle spring breeze awakens
// 1.45 - 2.55s: Stronger spring gust sweeps across branches & detaches the chosen blossom
// 2.55s+      : Calm, rhythmic spring breeze lingers
function sampleWind(sec: number): number {
  const breezeWake = smoothstep(0.30, 1.25, sec);
  const gentleBreeze =
    breezeWake *
    (0.32 +
      0.24 * Math.sin(sec * 1.65 - 0.4) +
      0.11 * Math.sin(sec * 3.1 + 0.9));

  const gustRise = Math.exp(-Math.pow((sec - 2.02) / 0.48, 2));
  const gustAftershock = 0.34 * Math.exp(-Math.pow((sec - 2.75) / 0.46, 2));

  return gentleBreeze + gustRise * 1.18 + gustAftershock * 0.45;
}

function stepSpring(
  osc: SpringOsc,
  target: number,
  stiffness: number,
  damping: number,
  dt: number,
) {
  const force = (target - osc.angle) * stiffness - osc.vel * damping;
  osc.vel += force * dt;
  osc.angle += osc.vel * dt;
}

// Exact inverse of getCoverUv: maps image-space (u, v) to viewport pixels (x, y)
function imageUvToScreenPx(
  u: number,
  v: number,
  vw: number,
  vh: number,
  imgAspect: number,
): [number, number] {
  const viewAspect = vw / Math.max(vh, 1);
  let sx = u;
  let sy = v;
  if (viewAspect > imgAspect) {
    const s = imgAspect / viewAspect;
    sy = (v - 0.5) / s + 0.5;
  } else {
    const s = viewAspect / imgAspect;
    sx = (u - 0.5) / s + 0.5;
  }
  return [sx * vw, sy * vh];
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function CinematicSpringNewYearIntro({
  isLunar = false,
  className = '',
}: CinematicSpringNewYearIntroProps) {
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const petalCanvasRef = useRef<HTMLCanvasElement | null>(null);

  // Flying / Blooming hero mai flower refs
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const heroRotRef = useRef<HTMLDivElement | null>(null);
  const petalRefs = useRef<(SVGGElement | null)[]>([]);
  const stamenRef = useRef<SVGGElement | null>(null);
  const warmAuraRef = useRef<HTMLDivElement | null>(null);
  const centerBurstRef = useRef<HTMLDivElement | null>(null);

  // Stage 5: Spring Couplet calligraphy 学 + Title
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const titleWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const bgCanvas = bgCanvasRef.current;
    const petalCanvas = petalCanvasRef.current;
    if (!petalCanvas) return;
    const ctx = petalCanvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.dataset.transition === 'none');

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    // --- Setup WebGL Living-Watercolor Background Shader ---
    let gl: WebGLRenderingContext | null = null;
    let glProgram: WebGLProgram | null = null;
    let glTex: WebGLTexture | null = null;
    let glBuf: WebGLBuffer | null = null;
    let glTextureReady = false;
    let imgAspect = BG_IMG_ASPECT;
    let uResLoc: WebGLUniformLocation | null = null;
    let uImgAspectLoc: WebGLUniformLocation | null = null;
    let uTimeLoc: WebGLUniformLocation | null = null;
    let uMainSwayLoc: WebGLUniformLocation | null = null;
    let uSubSwayLoc: WebGLUniformLocation | null = null;
    let uLowerSwayLoc: WebGLUniformLocation | null = null;
    let uPendSwayLoc: WebGLUniformLocation | null = null;
    let uTlSwayLoc: WebGLUniformLocation | null = null;
    let uGustGlowLoc: WebGLUniformLocation | null = null;

    if (bgCanvas && !reducedMotion) {
      gl = bgCanvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'default',
      });
      if (gl) {
        const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
        const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
        if (vs && fs) {
          glProgram = gl.createProgram();
          if (glProgram) {
            gl.attachShader(glProgram, vs);
            gl.attachShader(glProgram, fs);
            gl.linkProgram(glProgram);
            if (gl.getProgramParameter(glProgram, gl.LINK_STATUS)) {
              gl.useProgram(glProgram);
              glBuf = gl.createBuffer();
              gl.bindBuffer(gl.ARRAY_BUFFER, glBuf);
              gl.bufferData(
                gl.ARRAY_BUFFER,
                new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
                gl.STATIC_DRAW,
              );
              const posLoc = gl.getAttribLocation(glProgram, 'a_pos');
              gl.enableVertexAttribArray(posLoc);
              gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

              uResLoc = gl.getUniformLocation(glProgram, 'u_res');
              uImgAspectLoc = gl.getUniformLocation(glProgram, 'u_imgAspect');
              uTimeLoc = gl.getUniformLocation(glProgram, 'u_time');
              uMainSwayLoc = gl.getUniformLocation(glProgram, 'u_mainSway');
              uSubSwayLoc = gl.getUniformLocation(glProgram, 'u_subSway');
              uLowerSwayLoc = gl.getUniformLocation(glProgram, 'u_lowerSway');
              uPendSwayLoc = gl.getUniformLocation(glProgram, 'u_pendSway');
              uTlSwayLoc = gl.getUniformLocation(glProgram, 'u_tlSway');
              uGustGlowLoc = gl.getUniformLocation(glProgram, 'u_gustGlow');

              glTex = gl.createTexture();
              gl.activeTexture(gl.TEXTURE0);
              gl.bindTexture(gl.TEXTURE_2D, glTex);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
              gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
              gl.uniform1i(gl.getUniformLocation(glProgram, 'u_bg'), 0);

              const img = new Image();
              img.decoding = 'async';
              img.onload = () => {
                if (!gl || !glTex || disposed) return;
                imgAspect = img.naturalWidth / Math.max(img.naturalHeight, 1);
                gl.bindTexture(gl.TEXTURE_2D, glTex);
                gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
                gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
                glTextureReady = true;
              };
              img.src = './assets/spring-new-year-bg.jpg';
            }
          }
          gl.deleteShader(vs);
          gl.deleteShader(fs);
        }
      }
    }

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      petalCanvas.width = Math.max(1, Math.round(vw * dpr));
      petalCanvas.height = Math.max(1, Math.round(vh * dpr));
      petalCanvas.style.width = `${vw}px`;
      petalCanvas.style.height = `${vh}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (bgCanvas && gl) {
        const bgDpr = Math.min(dpr, 1.5);
        bgCanvas.width = Math.max(1, Math.round(vw * bgDpr));
        bgCanvas.height = Math.max(1, Math.round(vh * bgDpr));
        gl.viewport(0, 0, bgCanvas.width, bgCanvas.height);
      }
    };
    resize();
    window.addEventListener('resize', resize);

    // Deterministic pseudo-random generator
    let seed = isLunar ? 20260217 : 20260101;
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 0xffffffff;
    };

    // Ambient sunlit dust motes + delicate wind-carried golden mai petals
    const ambient: AmbientPetal[] = [];
    for (let i = 0; i < 24; i++) {
      ambient.push({
        x: rand() * vw,
        y: rand() * vh,
        vx: -(10 + rand() * 18),
        vy: 3 + rand() * 8,
        size: 1.4 + rand() * 2.2,
        rot: 0,
        vrot: 0,
        flutterPhase: rand() * Math.PI * 2,
        flutterFreq: 1.0 + rand() * 1.4,
        alpha: 0.22 + rand() * 0.34,
        kind: 'dust',
        tint: '#FEF08A',
        activeAfterSec: rand() * 0.7,
      });
    }
    const petalTints = isLunar
      ? ['#FDE047', '#FACC15', '#FEF08A', '#FCA5A5']
      : ['#FEF08A', '#FDE047', '#FACC15', '#FDE68A'];

    for (let i = 0; i < 20; i++) {
      const isGustBurst = i >= 6;
      ambient.push({
        x: isGustBurst
          ? vw * (0.62 + rand() * 0.36)
          : vw * (0.52 + rand() * 0.48),
        y: isGustBurst
          ? vh * (0.08 + rand() * 0.42)
          : vh * (-0.04 + rand() * 0.36),
        vx: -(36 + rand() * 44),
        vy: 18 + rand() * 26,
        size: 6.5 + rand() * 5.5,
        rot: rand() * Math.PI * 2,
        vrot: (rand() > 0.5 ? 1 : -1) * (1.1 + rand() * 1.7),
        flutterPhase: rand() * Math.PI * 2,
        flutterFreq: 2.0 + rand() * 2.2,
        alpha: 0.58 + rand() * 0.34,
        kind: 'petal',
        tint: petalTints[i % petalTints.length],
        activeAfterSec: isGustBurst ? 1.65 + rand() * 1.35 : 0.45 + rand() * 0.85,
      });
    }

    const drawPetal = (item: AmbientPetal, alpha: number) => {
      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate(item.rot);
      const s = item.size;
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.6);
      ctx.bezierCurveTo(s * 0.56, -s * 0.38, s * 0.64, s * 0.36, 0, s * 0.72);
      ctx.bezierCurveTo(-s * 0.64, s * 0.36, -s * 0.56, -s * 0.38, 0, -s * 0.6);
      ctx.fillStyle = item.tint;
      ctx.fill();
      ctx.strokeStyle = isLunar ? 'rgba(185,28,28,0.32)' : 'rgba(180,83,9,0.34)';
      ctx.lineWidth = 0.65;
      ctx.stroke();
      ctx.restore();
    };

    const applyReducedFinalState = () => {
      if (heroWrapRef.current) {
        heroWrapRef.current.style.visibility = 'visible';
        heroWrapRef.current.style.opacity = '1';
        heroWrapRef.current.style.transform = `translate3d(${(vw * 0.5).toFixed(1)}px, ${(vh * 0.45).toFixed(1)}px, 0) translate(-50%, -50%)`;
      }
      if (heroRotRef.current) {
        heroRotRef.current.style.transform = 'scale(1) rotate(0deg)';
      }
      petalRefs.current.forEach((el) => {
        if (el) el.style.transform = 'scale(1) translateY(0px)';
      });
      if (stamenRef.current) stamenRef.current.style.opacity = '1';
      if (warmAuraRef.current) warmAuraRef.current.style.opacity = '1';
      if (logoWrapRef.current) {
        logoWrapRef.current.style.opacity = '1';
        logoWrapRef.current.style.transform = 'scale(1)';
        logoWrapRef.current.style.filter = 'blur(0px)';
      }
      if (titleWrapRef.current) {
        titleWrapRef.current.style.opacity = '1';
        titleWrapRef.current.style.transform = 'translate3d(0, 0, 0)';
      }
    };

    if (reducedMotion) {
      applyReducedFinalState();
      return () => {
        window.removeEventListener('resize', resize);
      };
    }

    // Hierarchical spring oscillators for painted watercolor branches & hanging ornaments
    const mainSpring: SpringOsc = { angle: 0, vel: 0 };
    const subSpring: SpringOsc = { angle: 0, vel: 0 };
    const lowerSpring: SpringOsc = { angle: 0, vel: 0 };
    const pendSpring: SpringOsc = { angle: 0, vel: 0 };
    const tlSpring: SpringOsc = { angle: 0, vel: 0 };

    // Hero blossom detachment snapshot (taken at exact live painted-branch coordinates at DETACH_SEC)
    const DETACH_SEC = 2.34;
    const ARRIVE_SEC = 3.72;
    let detached = false;
    let p0: [number, number] = [vw * 0.666, vh * 0.256];
    let p1: [number, number] = [vw * 0.56, vh * 0.16];
    let p2: [number, number] = [vw * 0.44, vh * 0.53];
    let p3: [number, number] = [vw * 0.5, vh * 0.45];

    // Computes exact live pixel position of the painted branch blossom under the exact same shader displacement
    const getLiveBranchBlossomPx = (sec: number): [number, number] => {
      const urDist = clamp01((1.0 - BRANCH_BLOSSOM_U) / 0.45);
      const urFlex = Math.pow(urDist, 1.45);
      const urTwigWave = Math.sin(urDist * 5.2 - sec * 2.4) * 0.18 * urDist;
      const urBend =
        (mainSpring.angle * 0.58 + subSpring.angle * 0.42 + urTwigWave * 0.15) * urFlex;
      const mUR =
        smoothstep(0.50, 0.68, BRANCH_BLOSSOM_U) *
        smoothstep(0.45, 0.14, BRANCH_BLOSSOM_V);
      const liveU = BRANCH_BLOSSOM_U + mUR * (-urBend * 0.0115);
      const liveV = BRANCH_BLOSSOM_V + mUR * (urBend * 0.0185);
      return imageUvToScreenPx(liveU, liveV, vw, vh, imgAspect);
    };

    let disposed = false;
    const startTs = performance.now();
    let prevTs = startTs;

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min(0.04, Math.max(0.001, (now - prevTs) / 1000));
      prevTs = now;
      const sec = (now - startTs) / 1000;

      // 1. Hierarchical spring physics with natural phase lag across branches & ornaments
      const windNow = sampleWind(sec);
      const windSub = sampleWind(Math.max(0, sec - 0.16));
      const windLower = sampleWind(Math.max(0, sec - 0.22));
      const windPend = sampleWind(Math.max(0, sec - 0.28));
      const windTL = sampleWind(Math.max(0, sec - 0.12));

      stepSpring(mainSpring, windNow * 1.15, 16, 3.2, dt);
      stepSpring(subSpring, windSub * 1.48 + mainSpring.vel * 0.18, 20, 2.7, dt);
      stepSpring(lowerSpring, windLower * 1.22 + mainSpring.vel * 0.12, 15, 2.9, dt);
      stepSpring(pendSpring, windPend * 1.75 - mainSpring.vel * 0.24, 12, 1.65, dt);
      stepSpring(tlSpring, windTL * 1.18, 17, 3.0, dt);

      const gustGlow = Math.exp(-Math.pow((sec - 2.05) / 0.65, 2));

      // 2. Render WebGL living-watercolor background
      if (gl && glProgram && glTextureReady && bgCanvas) {
        gl.useProgram(glProgram);
        gl.uniform2f(uResLoc, bgCanvas.width, bgCanvas.height);
        gl.uniform1f(uImgAspectLoc, imgAspect);
        gl.uniform1f(uTimeLoc, sec);
        gl.uniform1f(uMainSwayLoc, mainSpring.angle);
        gl.uniform1f(uSubSwayLoc, subSpring.angle);
        gl.uniform1f(uLowerSwayLoc, lowerSpring.angle);
        gl.uniform1f(uPendSwayLoc, pendSpring.angle);
        gl.uniform1f(uTlSwayLoc, tlSpring.angle);
        gl.uniform1f(uGustGlowLoc, gustGlow);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      // 3. Hero Mai Blossom Choreography (Stages 2 -> 3 -> 4 -> 5)
      if (!detached && sec < DETACH_SEC) {
        // Stage 1 (0 - 1.38s): Completely hidden so painted branch stays 100% pure
        // Stage 2 (1.38 - 2.34s): Seamlessly emerges right ON the exact painted branch blossom
        // & visibly trembles on its stem as the spring gust intensifies!
        const [bx, by] = getLiveBranchBlossomPx(sec);
        const reveal = smoothstep(1.38, 1.78, sec);
        const trembleRamp = smoothstep(1.52, DETACH_SEC, sec);
        const trembleRot =
          (Math.sin(sec * 28.0) * 10.5 + Math.cos(sec * 19.0) * 5.5) * trembleRamp;
        const trembleX = Math.sin(sec * 24.0) * 2.8 * trembleRamp - trembleRamp * 5.0;
        const trembleY = Math.cos(sec * 21.0) * 2.2 * trembleRamp + trembleRamp * 2.0;

        if (heroWrapRef.current) {
          heroWrapRef.current.style.visibility = reveal > 0.01 ? 'visible' : 'hidden';
          heroWrapRef.current.style.opacity = reveal.toFixed(3);
          heroWrapRef.current.style.transform = `translate3d(${(bx + trembleX).toFixed(1)}px, ${(by + trembleY).toFixed(1)}px, 0) translate(-50%, -50%)`;
        }
        if (heroRotRef.current) {
          // Matches real painted blossom diameter (~52px -> scale ~0.34 of 160px SVG)
          const branchScale = 0.33 + trembleRamp * 0.03;
          heroRotRef.current.style.transform = `scale(${branchScale.toFixed(3)}) rotate(${(-14 + trembleRot).toFixed(2)}deg)`;
        }
        // Petals gently cupped (~0.76) so the 5-petal golden mai flower shape is unmistakable!
        for (let i = 0; i < 5; i++) {
          const el = petalRefs.current[i];
          if (el) el.style.transform = 'scale(0.76) translateY(5px)';
        }
        if (stamenRef.current) stamenRef.current.style.opacity = '0.58';
        if (warmAuraRef.current) {
          warmAuraRef.current.style.opacity = (trembleRamp * 0.24).toFixed(3);
        }
      } else {
        if (!detached) {
          detached = true;
          const [startX, startY] = getLiveBranchBlossomPx(sec);
          const endX = vw * 0.5;
          const endY = vh * 0.45;
          p0 = [startX, startY];
          // Graceful curved spring breeze S-arc: lifts gently on the gust, sweeps downward-left, then curves smoothly upward into center
          p1 = [
            startX - Math.max(90, vw * 0.095),
            startY - Math.max(36, vh * 0.055),
          ];
          p2 = [
            endX + Math.max(70, vw * 0.065),
            endY + Math.max(82, vh * 0.115),
          ];
          p3 = [endX, endY];
        }

        const flightRaw = clamp01((sec - DETACH_SEC) / (ARRIVE_SEC - DETACH_SEC));
        const flightEased = easeInOutCubic(flightRaw);
        const [bx, by] = cubicBezierPt(flightEased, p0, p1, p2, p3);

        // Organic breeze flutter along flight that dies smoothly to zero on arrival
        const flutterEnv = Math.sin(flightRaw * Math.PI);
        const breezeWaveX = Math.sin(flightRaw * Math.PI * 2.2) * 14 * flutterEnv;
        const breezeWaveY = Math.cos(flightRaw * Math.PI * 2.8) * 10 * flutterEnv;

        const curX = bx + breezeWaveX;
        const curY = by + breezeWaveY;

        // Stage 4: Gentle scale expansion after settling into center
        const scalePhase = clamp01((sec - 3.60) / 1.15);
        const flightScale = 0.36 + 0.24 * easeOutCubic(flightRaw);
        const bloomScale = 0.60 + 0.40 * easeOutBackSoft(scalePhase);
        const curScale = sec < 3.60 ? flightScale : bloomScale;

        // Aerodynamic gentle glide rotation during flight -> serene upright settle
        const flightRot =
          -14 -
          168 * easeInOutSine(flightRaw) +
          Math.sin(flightRaw * Math.PI * 3.0) * 11 * flutterEnv;
        const settleT = easeOutCubic(clamp01((sec - 3.55) / 1.05));
        const curRot = flightRot * (1 - settleT) + -180 * settleT;

        if (heroWrapRef.current) {
          heroWrapRef.current.style.visibility = 'visible';
          heroWrapRef.current.style.opacity = '1';
          heroWrapRef.current.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) translate(-50%, -50%)`;
        }
        if (heroRotRef.current) {
          heroRotRef.current.style.transform = `scale(${curScale.toFixed(4)}) rotate(${curRot.toFixed(2)}deg)`;
        }

        // Staggered one-by-one petal bloom: cupped (0.76) -> full open radiant bloom (1.0)
        for (let i = 0; i < PETAL_CONFIG.length; i++) {
          const el = petalRefs.current[i];
          if (!el) continue;
          const cfg = PETAL_CONFIG[i];
          const pRaw = clamp01((sec - cfg.startSec) / cfg.durSec);
          const pOpen = easeOutBackSoft(pRaw);
          const pScale = 0.76 + 0.24 * pOpen;
          const pLift = 5 * (1 - clamp01(pOpen));
          el.style.transform = `scale(${pScale.toFixed(4)}) translateY(${pLift.toFixed(2)}px)`;
        }

        // Golden stamen glow rises as flower blooms
        const stamenT = easeOutCubic(clamp01((sec - 4.18) / 0.72));
        if (stamenRef.current) {
          stamenRef.current.style.opacity = (0.58 + 0.42 * stamenT).toFixed(3);
        }

        // Seamless warm golden aura grows smoothly behind the blooming flower
        const auraT = easeOutCubic(clamp01((sec - 3.45) / 1.25));
        if (warmAuraRef.current) {
          warmAuraRef.current.style.opacity = (0.18 + 0.82 * auraT).toFixed(3);
        }

        // Brief warm stamen radiance shimmer right as calligraphy 学 emerges
        if (centerBurstRef.current) {
          const burst = Math.exp(-Math.pow((sec - 4.88) / 0.38, 2));
          centerBurstRef.current.style.opacity = (burst * 0.72).toFixed(3);
          centerBurstRef.current.style.transform = `scale(${(0.74 + burst * 0.44).toFixed(3)})`;
        }
      }

      // 4. Stage 5: Spring Couplet Calligraphy 学 appears ONLY AFTER flower bloom completes
      const logoT = easeOutCubic(clamp01((sec - 4.80) / 0.78));
      if (logoWrapRef.current) {
        logoWrapRef.current.style.opacity = logoT.toFixed(3);
        const lScale = 0.78 + 0.22 * easeOutBackSoft(clamp01((sec - 4.80) / 0.85));
        const lBlur = (1 - logoT) * 4.5;
        logoWrapRef.current.style.transform = `scale(${lScale.toFixed(4)})`;
        logoWrapRef.current.style.filter = `blur(${lBlur.toFixed(2)}px)`;
      }

      const titleT = easeOutCubic(clamp01((sec - 5.18) / 0.68));
      if (titleWrapRef.current) {
        titleWrapRef.current.style.opacity = titleT.toFixed(3);
        titleWrapRef.current.style.transform = `translate3d(0, ${((1 - titleT) * 14).toFixed(2)}px, 0)`;
      }

      // 5. Ambient Spring Breeze Petals & Golden Sunlit Dust Motes
      ctx.clearRect(0, 0, vw, vh);
      const windPush = 0.65 + windNow * 1.1;

      for (let i = 0; i < ambient.length; i++) {
        const item = ambient[i];
        if (sec < item.activeAfterSec) continue;
        const fadeIn = clamp01((sec - item.activeAfterSec) / 0.7);

        const flutter = Math.sin(sec * item.flutterFreq + item.flutterPhase);
        item.x += (item.vx * windPush + flutter * 14) * dt;
        item.y += (item.vy + Math.cos(sec * item.flutterFreq * 0.8 + item.flutterPhase) * 9) * dt;
        item.rot += item.vrot * (0.7 + windNow * 0.45) * dt;

        if (item.x < -30 || item.y > vh + 30) {
          item.x = vw * (0.52 + rand() * 0.56);
          item.y = -18 - rand() * 45;
        }

        if (item.kind === 'dust') {
          const twinkle = 0.55 + 0.45 * Math.sin(sec * 2.4 + item.flutterPhase);
          ctx.save();
          ctx.globalAlpha = item.alpha * fadeIn * twinkle;
          const grad = ctx.createRadialGradient(item.x, item.y, 0, item.x, item.y, item.size * 2.6);
          grad.addColorStop(0, 'rgba(255, 251, 220, 0.95)');
          grad.addColorStop(0.5, 'rgba(253, 224, 71, 0.45)');
          grad.addColorStop(1, 'rgba(253, 224, 71, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(item.x, item.y, item.size * 2.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else {
          drawPetal(item, item.alpha * fadeIn);
        }
      }

      requestAnimationFrame(tick);
    };

    const rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      if (gl) {
        if (glTex) gl.deleteTexture(glTex);
        if (glBuf) gl.deleteBuffer(glBuf);
        if (glProgram) gl.deleteProgram(glProgram);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    };
  }, [isLunar]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Fallback static painting visible immediately on frame 0 before WebGL texture uploads */}
      <img
        src="./assets/spring-new-year-bg.jpg"
        alt=""
        decoding="async"
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* WebGL Living-Watercolor Painting: animates the ACTUAL painted mai branches & hanging lanterns */}
      <canvas
        ref={bgCanvasRef}
        className="absolute inset-0 w-full h-full z-[1]"
      />

      {/* Ambient wind-carried petals & sunlit golden dust particles */}
      <canvas
        ref={petalCanvasRef}
        className="absolute inset-0 w-full h-full z-[12]"
      />

      {/* Hero Golden Mai Blossom: emerges on the painted upper-right branch, trembles, detaches, glides & blooms */}
      <div
        ref={heroWrapRef}
        className="fixed left-0 top-0 z-20 will-change-transform"
        style={{ visibility: 'hidden', opacity: 0 }}
      >
        <div className="relative w-40 h-40 flex items-center justify-center">
          {/* Seamless golden sunlight aura behind the blooming flower (closest-side -> zero circular edge) */}
          <div
            ref={warmAuraRef}
            className="pointer-events-none absolute -inset-24 rounded-full"
            style={{
              opacity: 0,
              background:
                'radial-gradient(circle closest-side, rgba(255, 253, 240, 0.90) 0%, rgba(254, 240, 138, 0.44) 36%, rgba(253, 224, 71, 0.14) 68%, rgba(255, 251, 235, 0) 100%)',
            }}
          />

          {/* Warm stamen radiance pulse when calligraphy 学 emerges */}
          <div
            ref={centerBurstRef}
            className="pointer-events-none absolute -inset-12 rounded-full"
            style={{
              opacity: 0,
              background:
                'radial-gradient(circle closest-side, rgba(255, 255, 245, 0.95) 0%, rgba(253, 224, 71, 0.50) 42%, rgba(253, 224, 71, 0) 100%)',
            }}
          />

          {/* Rotating & scaling 5-petal golden mai flower with staggered petal-by-petal bloom */}
          <div
            ref={heroRotRef}
            className="relative w-40 h-40 flex items-center justify-center will-change-transform"
          >
            <svg
              viewBox="0 0 160 160"
              className="w-40 h-40 overflow-visible drop-shadow-[0_10px_24px_rgba(180,83,9,0.24)]"
            >
              <defs>
                <radialGradient id="xhz-cine-mai-petal" cx="50%" cy="66%" r="64%">
                  <stop offset="0%" stopColor="#FFFDF7" />
                  <stop offset="42%" stopColor={isLunar ? '#FEF08A' : '#FEF3C7'} />
                  <stop offset="78%" stopColor={isLunar ? '#F59E0B' : '#FACC15'} />
                  <stop offset="100%" stopColor={isLunar ? '#D97706' : '#EAB308'} />
                </radialGradient>
                <radialGradient id="xhz-cine-mai-core" cx="46%" cy="40%" r="62%">
                  <stop offset="0%" stopColor="#FFFDF8" />
                  <stop offset="58%" stopColor={isLunar ? '#FEF08A' : '#FEF3C7'} />
                  <stop offset="100%" stopColor={isLunar ? '#F59E0B' : '#FACC15'} />
                </radialGradient>
              </defs>

              {/* 5 individual watercolor-styled golden mai petals that unfurl staggered one-by-one */}
              {PETAL_CONFIG.map(({ angle }, idx) => (
                <g key={angle} transform={`rotate(${angle} 80 80)`}>
                  <g
                    ref={(el) => {
                      petalRefs.current[idx] = el;
                    }}
                    style={{
                      transformOrigin: '80px 76px',
                      transform: 'scale(0.76) translateY(5px)',
                    }}
                  >
                    <path
                      d="M80,75 C55,64 42,35 55,17 C65,5 95,5 105,17 C118,35 105,64 80,75 Z"
                      fill="url(#xhz-cine-mai-petal)"
                      stroke={isLunar ? '#B91C1C' : '#C27803'}
                      strokeWidth="1.5"
                      strokeOpacity="0.88"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M80,62 C68,51 64,33 71,22 C76,16 84,16 89,22 C96,33 92,51 80,62 Z"
                      fill="#FFFFFF"
                      opacity="0.38"
                    />
                    <path
                      d="M80,68 C79,54 79,40 80,29"
                      fill="none"
                      stroke={isLunar ? '#DC2626' : '#D97706'}
                      strokeWidth="1"
                      strokeLinecap="round"
                      opacity="0.28"
                    />
                  </g>
                </g>
              ))}

              {/* Warm golden stamen cushion */}
              <circle
                cx="80"
                cy="80"
                r="34"
                fill="url(#xhz-cine-mai-core)"
                stroke={isLunar ? '#DC2626' : '#D97706'}
                strokeWidth="1.4"
                strokeOpacity="0.65"
              />

              {/* Delicate radiating golden stamens */}
              <g ref={stamenRef} style={{ opacity: 0.58 }}>
                {STAMEN_ANGLES.map((angle) => (
                  <g key={angle} transform={`rotate(${angle} 80 80)`}>
                    <line
                      x1="80"
                      y1="48"
                      x2="80"
                      y2="37.5"
                      stroke={isLunar ? '#B91C1C' : '#D97706'}
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      opacity="0.78"
                    />
                    <circle
                      cx="80"
                      cy="35.6"
                      r="2.4"
                      fill={isLunar ? '#EF4444' : '#F59E0B'}
                      stroke="#FFFBEB"
                      strokeWidth="0.7"
                    />
                  </g>
                ))}
              </g>
            </svg>
          </div>

          {/* Stage 5: Spring Couplet Calligraphy 学 (thư pháp đón xuân, 行书 brush strokes + gold-leaf outline) */}
          <div
            ref={logoWrapRef}
            className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
            style={{ opacity: 0 }}
          >
            <svg
              viewBox="0 0 110 110"
              className="w-[74px] h-[74px] overflow-visible"
            >
              <defs>
                <linearGradient id="xhz-spring-couplet-ink" x1="25%" y1="10%" x2="75%" y2="95%">
                  <stop offset="0%" stopColor={isLunar ? '#C81E1E' : '#B91C1C'} />
                  <stop offset="52%" stopColor="#991B1B" />
                  <stop offset="100%" stopColor="#6D1313" />
                </linearGradient>
                <filter id="xhz-spring-calli-glow" x="-30%" y="-30%" width="160%" height="160%">
                  <feDropShadow dx="0" dy="0" stdDeviation="2.6" floodColor="#FFFDF0" floodOpacity="0.96" />
                  <feDropShadow dx="0" dy="2" stdDeviation="2.2" floodColor="#B45309" floodOpacity="0.34" />
                </filter>
              </defs>

              <text
                x="55"
                y="76"
                textAnchor="middle"
                className="font-xing-1"
                fontSize="68"
                fontWeight="700"
                fill="none"
                stroke="#FDE68A"
                strokeWidth="4.2"
                strokeLinejoin="round"
                opacity="0.92"
              >
                学
              </text>

              <text
                x="55"
                y="76"
                textAnchor="middle"
                className="font-xing-1"
                fontSize="68"
                fontWeight="700"
                fill="url(#xhz-spring-couplet-ink)"
                filter="url(#xhz-spring-calli-glow)"
              >
                学
              </text>
            </svg>
          </div>
        </div>
      </div>

      {/* Stage 5: Brand Title & Spring New Year Greeting */}
      <div
        ref={titleWrapRef}
        className="fixed left-1/2 z-20 -translate-x-1/2 flex flex-col items-center px-6 will-change-transform"
        style={{ top: 'calc(45% + 106px)', opacity: 0 }}
      >
        <div className="flex items-baseline gap-2.5">
          <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#2B1F14] drop-shadow-[0_1px_10px_rgba(255,251,240,0.95)]">
            XueHanzi
          </span>
          <span className="font-xing-1 text-3xl sm:text-4xl font-bold text-[#991B1B] drop-shadow-[0_1px_10px_rgba(255,251,240,0.95)]">
            学汉字
          </span>
        </div>

        <p className="mt-2.5 text-sm sm:text-base font-semibold text-[#5C3D1E] tracking-wide text-center bg-[#FFFDF7]/78 px-4 py-1 rounded-full border border-[#EAD4A6]/90 shadow-2xs">
          {isLunar
            ? 'Tết Nguyên Đán · 春节快乐 · 恭喜发财'
            : 'Chúc Mừng Năm Mới · 新年快乐'}
        </p>
      </div>
    </div>
  );
}
