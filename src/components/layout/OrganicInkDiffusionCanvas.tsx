import { useEffect, useRef } from 'react';

interface OrganicInkDiffusionCanvasProps {
  imageSrc: string;
  /** Duration in ms for the full organic diffusion reveal (paper -> finished painting) */
  durationMs?: number;
  /** Optional deterministic progress override (0..1) for frame inspection / reduced motion */
  forcedProgress?: number;
  className?: string;
}

const VERTEX_SHADER_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER_SRC = `
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uImage;
  uniform vec2 uResolution;
  uniform vec2 uImageRes;
  uniform float uProgress;
  uniform float uImageReady;

  // --- High-quality 2D Value-Gradient Noise & Multi-Scale FBM ---
  vec2 hash22(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy) * 2.0 - 1.0;
  }

  float gnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

    float a = dot(hash22(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
    float b = dot(hash22(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
    float c = dot(hash22(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
    float d = dot(hash22(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 0.5 + 0.5;
  }

  const mat2 OCT_ROT = mat2(0.80, -0.60, 0.60, 0.80);

  float fbm3(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    for (int i = 0; i < 3; i++) {
      v += a * gnoise(p);
      p = OCT_ROT * p * 2.05 + vec2(13.7, 9.2);
      a *= 0.50;
    }
    return v;
  }

  float fbm4(vec2 p) {
    float v = 0.0;
    float a = 0.50;
    for (int i = 0; i < 4; i++) {
      v += a * gnoise(p);
      p = OCT_ROT * p * 2.04 + vec2(17.1, 31.7);
      a *= 0.50;
    }
    return v;
  }

  float fbm5(vec2 p) {
    float v = 0.0;
    float a = 0.50;
    for (int i = 0; i < 5; i++) {
      v += a * gnoise(p);
      p = OCT_ROT * p * 2.03 + vec2(23.4, 11.9);
      a *= 0.50;
    }
    return v;
  }

  // Smooth minimum for natural merging & capillary bridging of ink pools
  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  // Exact CSS object-fit: cover UV calculation (zero image distortion)
  vec2 getCoverUv(vec2 uv, vec2 viewRes, vec2 imgRes) {
    float viewAspect = viewRes.x / max(viewRes.y, 1.0);
    float imgAspect = imgRes.x / max(imgRes.y, 1.0);
    vec2 scale = vec2(1.0);
    if (viewAspect > imgAspect) {
      scale.y = imgAspect / viewAspect;
    } else {
      scale.x = viewAspect / imgAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  // Single organic ink seepage seed with strong multi-scale domain warping + capillary branches
  float inkSeedSdf(
    vec2 p,
    vec2 center,
    float startT,
    float speed,
    float progress,
    vec2 macroWarp,
    vec2 capillaryWarp,
    float macroNoise,
    float microBranches,
    float fineVeins,
    float fiberDisp,
    float paintingDarkness
  ) {
    float localT = clamp((progress - startT) / max(1.0 - startT, 0.001), 0.0, 1.0);
    if (localT <= 0.0001) {
      return 3.0;
    }
    // Unhurried, meditative organic soak curve (no rush in the first second)
    float smoothT = localT * localT * (3.0 - 2.0 * localT);
    float eased = mix(pow(localT, 1.25), smoothT, 0.55);
    float maxRadius = 1.22 * speed;
    float baseR = eased * maxRadius;

    // Strong asymmetric multi-scale domain warping -> irregular ink lobes & dendritic branches
    vec2 d = p - center;
    float warpStrength = 0.24 + 0.36 * smoothstep(0.0, 0.65, localT);
    vec2 warpedD = d
      + macroWarp * warpStrength
      + capillaryWarp * (0.14 * smoothstep(0.0, 0.28, localT));
    float dist = length(warpedD);

    // Multi-scale irregular frontier: large plumes + medium branches + fine paper-fiber tendrils
    float activeDetail = smoothstep(0.0, 0.14, localT) * (1.0 - 0.62 * smoothstep(0.78, 1.0, localT));
    float organicR = baseR * (0.52 + 0.78 * macroNoise)
                   + (microBranches - 0.48) * 0.30 * activeDetail
                   + (fineVeins - 0.50) * 0.14 * activeDetail
                   + fiberDisp * 0.11 * activeDetail
                   + paintingDarkness * 0.19 * smoothstep(0.0, 0.25, localT);

    return dist - organicR;
  }

  void main() {
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);

    // Exact unaltered original painting sample (zero color/ratio/layout alteration)
    vec2 imgUv = getCoverUv(vUv, uResolution, uImageRes);
    vec3 painting = uImageReady > 0.5
      ? texture2D(uImage, clamp(imgUv, 0.0, 1.0)).rgb
      : vec3(0.955, 0.941, 0.908);

    float luma = dot(painting, vec3(0.299, 0.587, 0.114));
    float paintingDarkness = clamp((0.94 - luma) / 0.85, 0.0, 1.0);

    // --- Multi-Scale Procedural FBM + Double Domain Warping ---
    vec2 np = p * 2.35;
    vec2 q = vec2(
      fbm4(np + vec2(0.0, 0.0)),
      fbm4(np + vec2(5.2, 1.3))
    );
    vec2 r = vec2(
      fbm4(np * 1.45 + 2.15 * q + vec2(1.7, 9.2)),
      fbm4(np * 1.45 + 2.15 * q + vec2(8.3, 2.8))
    );

    // High-frequency dendritic capillary warp for branching ink fingers
    vec2 capillaryWarp = vec2(
      fbm3(np * 3.8 + 2.6 * r + vec2(3.1, 7.4)) - 0.5,
      fbm3(np * 3.8 - 2.4 * q + vec2(9.6, 2.1)) - 0.5
    );

    float macroNoise = fbm5(np * 1.2 + 1.85 * r);
    float microBranches = fbm4(np * 4.8 + 2.75 * r);
    float fineVeins = fbm3(np * 10.5 + 3.4 * r);

    // Xuan paper (giấy dó) directional fiber weave displacement
    float fiberH = gnoise(p * vec2(34.0, 7.0) + r * 2.1);
    float fiberV = gnoise(p * vec2(8.5, 36.0) - q * 1.9);
    float fiberFine = fbm3(p * 15.0 + r * 2.8);
    float fiberDisp = (fiberH * 0.42 + fiberV * 0.34 + fiberFine * 0.24) - 0.5;

    // Luminous ivory Xuan paper base matching ink-wash-bg.jpg paper tone seamlessly
    vec3 paperColor = vec3(0.958, 0.944, 0.910)
                    + vec3(fiberDisp * 0.022, fiberDisp * 0.020, fiberDisp * 0.017)
                    - vec3(0.008) * (1.0 - gnoise(p * 3.2 + q));

    vec2 macroWarp = (r - 0.5) * 1.12 + (q - 0.5) * 0.48;

    // --- 7 Staggered Asymmetric Ink Seepage Regions (pine, peaks, bamboo, mist) ---
    float progress = clamp(uProgress, 0.0, 1.0);

    float d1 = inkSeedSdf(p, vec2(-0.50 * aspect * 0.72, -0.22), 0.03, 1.02, progress, macroWarp, capillaryWarp, macroNoise, microBranches, fineVeins, fiberDisp, paintingDarkness);
    float d2 = inkSeedSdf(p, vec2( 0.44 * aspect * 0.72, -0.15), 0.11, 1.00, progress, macroWarp, capillaryWarp, macroNoise, microBranches, fineVeins, fiberDisp, paintingDarkness);
    float d3 = inkSeedSdf(p, vec2( 0.05 * aspect * 0.72, -0.26), 0.19, 0.98, progress, macroWarp, capillaryWarp, macroNoise, microBranches, fineVeins, fiberDisp, paintingDarkness);
    float d4 = inkSeedSdf(p, vec2(-0.56 * aspect * 0.72,  0.30), 0.25, 1.00, progress, macroWarp, capillaryWarp, macroNoise, microBranches, fineVeins, fiberDisp, paintingDarkness);
    float d5 = inkSeedSdf(p, vec2( 0.52 * aspect * 0.72,  0.26), 0.30, 0.98, progress, macroWarp, capillaryWarp, macroNoise, microBranches, fineVeins, fiberDisp, paintingDarkness);
    float d6 = inkSeedSdf(p, vec2(-0.15 * aspect * 0.72,  0.08), 0.36, 1.12, progress, macroWarp, capillaryWarp, macroNoise, microBranches, fineVeins, fiberDisp, paintingDarkness);
    float d7 = inkSeedSdf(p, vec2( 0.22 * aspect * 0.72,  0.14), 0.42, 1.15, progress, macroWarp, capillaryWarp, macroNoise, microBranches, fineVeins, fiberDisp, paintingDarkness);

    // Smooth union so overlapping ink regions bridge and merge organically
    float sdf = smin(d1, d2, 0.22);
    sdf = smin(sdf, d3, 0.22);
    sdf = smin(sdf, d4, 0.22);
    sdf = smin(sdf, d5, 0.22);
    sdf = smin(sdf, d6, 0.24);
    sdf = smin(sdf, d7, 0.24);

    // Gentle final settlement so remaining wisps finish smoothly before progress = 1.0
    float finalSettle = smoothstep(0.84, 0.99, progress);
    sdf = mix(sdf, -0.70, finalSettle * finalSettle);

    // --- UNIFIED MASK controlling BOTH organic ink frontier AND painting reveal ---
    float feather = 0.035 + 0.055 * microBranches;
    float revealMask = smoothstep(feather, -feather * 1.35, sdf);

    // Non-uniform, fibrous wet-ink pigment pooling along irregular dendritic veins (never a uniform ring!)
    float veinMod = smoothstep(0.32, 0.82, microBranches * 0.55 + fineVeins * 0.45);
    float activeFade = 1.0 - smoothstep(0.76, 0.97, progress);

    float leadingEdge = smoothstep(feather * 1.15, -0.015, sdf) * (1.0 - smoothstep(-0.02, -0.14, sdf));
    float innerWash = smoothstep(0.01, -0.04, sdf) * (1.0 - smoothstep(-0.05, -0.19, sdf));

    vec3 deepSumi = vec3(0.09, 0.095, 0.092);
    vec3 midWash  = vec3(0.38, 0.39, 0.375);
    vec3 paleWash = vec3(0.74, 0.73, 0.695);

    vec3 wetTone = mix(midWash, deepSumi, veinMod * 0.70 + paintingDarkness * 0.30);
    float frontierPigment = (leadingEdge * (0.14 + 0.42 * veinMod) + innerWash * 0.16 * macroNoise) * activeFade;

    vec3 inkInfusedPainting = mix(painting, min(painting, wetTone), clamp(frontierPigment, 0.0, 0.68));

    // Delicate irregular capillary dampness wicking just ahead of the ink edge along paper fibers
    float capillaryMist = smoothstep(feather * 1.65, 0.0, sdf) * (1.0 - revealMask) * (0.08 + 0.20 * veinMod) * activeFade;
    vec3 paperWithMist = mix(paperColor, paleWash, clamp(capillaryMist, 0.0, 0.26));

    // Unified reveal: original painting emerges directly through the living ink diffusion mask
    vec3 color = mix(paperWithMist, inkInfusedPainting, revealMask);

    gl_FragColor = vec4(color, 1.0);
  }
`;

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

export default function OrganicInkDiffusionCanvas({
  imageSrc,
  durationMs = 3800,
  forcedProgress,
  className = '',
}: OrganicInkDiffusionCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
        document.documentElement.dataset.transition === 'none');

    let rafId = 0;
    let disposed = false;

    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      preserveDrawingBuffer: false,
      powerPreference: 'default',
    });

    // Load original Shuimo image cleanly
    const img = new Image();
    img.decoding = 'async';

    if (!gl) {
      // Defensive Canvas2D fallback if WebGL is ever unavailable
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const drawFallback = (p: number) => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
        const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        ctx.fillStyle = '#F4F0E6';
        ctx.fillRect(0, 0, w, h);
        if (img.complete && img.naturalWidth > 0) {
          const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
          const dw = img.naturalWidth * scale;
          const dh = img.naturalHeight * scale;
          ctx.save();
          ctx.globalAlpha = Math.min(1, p);
          ctx.drawImage(img, (w - dw) * 0.5, (h - dh) * 0.5, dw, dh);
          ctx.restore();
        }
      };

      const start = performance.now();
      const tick = (now: number) => {
        if (disposed) return;
        const p =
          typeof forcedProgress === 'number'
            ? forcedProgress
            : prefersReduced
              ? 1
              : Math.min(1, (now - start) / durationMs);
        drawFallback(p);
        if (p < 1 && typeof forcedProgress !== 'number') {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      img.onload = () => drawFallback(prefersReduced ? 1 : 0);
      img.src = imageSrc;
      rafId = window.requestAnimationFrame(tick);
      return () => {
        disposed = true;
        window.cancelAnimationFrame(rafId);
      };
    }

    // --- WebGL Pipeline Setup ---
    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    gl.useProgram(program);

    const posBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, posBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const aPosLoc = gl.getAttribLocation(program, 'aPos');
    gl.enableVertexAttribArray(aPosLoc);
    gl.vertexAttribPointer(aPosLoc, 2, gl.FLOAT, false, 0, 0);

    const uImageLoc = gl.getUniformLocation(program, 'uImage');
    const uResLoc = gl.getUniformLocation(program, 'uResolution');
    const uImgResLoc = gl.getUniformLocation(program, 'uImageRes');
    const uProgressLoc = gl.getUniformLocation(program, 'uProgress');
    const uImgReadyLoc = gl.getUniformLocation(program, 'uImageReady');

    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    // 1x1 ivory placeholder while image decodes (<5ms offline)
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([244, 240, 230, 255]),
    );
    gl.uniform1i(uImageLoc, 0);

    let imgWidth = 1376;
    let imgHeight = 768;
    let imgReady = 0;

    const resize = () => {
      if (disposed) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const renderFrame = (progress: number) => {
      if (disposed) return;
      resize();
      gl.uniform2f(uResLoc, canvas.width, canvas.height);
      gl.uniform2f(uImgResLoc, imgWidth, imgHeight);
      gl.uniform1f(uProgressLoc, progress);
      gl.uniform1f(uImgReadyLoc, imgReady);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    let startTime = 0;
    let started = false;
    let lastProgress = 0;

    const startLoop = () => {
      if (started || disposed) return;
      started = true;
      startTime = performance.now();

      const tick = (now: number) => {
        if (disposed) return;
        const p =
          typeof forcedProgress === 'number'
            ? forcedProgress
            : prefersReduced
              ? 1
              : Math.min(1, (now - startTime) / durationMs);
        lastProgress = p;
        renderFrame(p);
        if (p < 1 && typeof forcedProgress !== 'number') {
          rafId = window.requestAnimationFrame(tick);
        }
      };
      rafId = window.requestAnimationFrame(tick);
    };

    img.onload = () => {
      if (disposed) return;
      imgWidth = img.naturalWidth || 1376;
      imgHeight = img.naturalHeight || 768;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      imgReady = 1;
      if (!started) {
        startLoop();
      } else {
        renderFrame(lastProgress);
      }
    };

    img.onerror = () => {
      if (!disposed) startLoop();
    };

    // Paint clean Xuan paper immediately on mount before image decode finishes
    renderFrame(0);
    img.src = imageSrc;

    // Fallback safety in case image is cached synchronously or slow
    const safetyTimer = window.setTimeout(() => {
      if (!started && !disposed) startLoop();
    }, 150);

    const onResize = () => {
      if (!disposed) renderFrame(lastProgress);
    };
    window.addEventListener('resize', onResize);

    return () => {
      disposed = true;
      window.clearTimeout(safetyTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      gl.deleteTexture(texture);
      gl.deleteBuffer(posBuffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, [imageSrc, durationMs, forcedProgress]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full block ${className}`}
    />
  );
}
