import type {
  ClickSoundId,
  QuizCorrectFxStyle,
  QuizWrongFxStyle,
} from '../types';

let sharedAudioCtx: AudioContext | null = null;
let cachedNoiseBuffer: AudioBuffer | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!sharedAudioCtx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === 'suspended') {
      void sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  } catch {
    return null;
  }
}

function getShortNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (cachedNoiseBuffer && cachedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return cachedNoiseBuffer;
  }
  const length = Math.max(1, Math.floor(ctx.sampleRate * 0.03));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    channel[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.35));
  }
  cachedNoiseBuffer = buffer;
  return buffer;
}

export function playClickSound(soundId: ClickSoundId): void {
  if (soundId === 'off') return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    if (soundId === 'soft-pop') {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(280, now + 0.06);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.085, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
      return;
    }

    if (soundId === 'wood-tap') {
      // Resonant Zen wooden block (mộc ngư) style tap
      const bodyOsc = ctx.createOscillator();
      const overtoneOsc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      bodyOsc.type = 'triangle';
      bodyOsc.frequency.setValueAtTime(760, now);
      bodyOsc.frequency.exponentialRampToValueAtTime(520, now + 0.055);

      overtoneOsc.type = 'sine';
      overtoneOsc.frequency.setValueAtTime(1140, now);
      overtoneOsc.frequency.exponentialRampToValueAtTime(840, now + 0.045);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(920, now);
      filter.Q.setValueAtTime(2.6, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.058);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.35, now);

      bodyOsc.connect(filter);
      overtoneOsc.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      bodyOsc.start(now);
      overtoneOsc.start(now);
      bodyOsc.stop(now + 0.065);
      overtoneOsc.stop(now + 0.065);
      return;
    }

    if (soundId === 'chime') {
      // Soft pentatonic wind-chime bell (880 Hz + 1320 Hz)
      const notes = [
        { freq: 880, peak: 0.055, dur: 0.14 },
        { freq: 1320, peak: 0.032, dur: 0.12 },
      ];
      for (const note of notes) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(note.freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(note.peak, now + 0.007);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + note.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + note.dur + 0.015);
      }
      return;
    }

    if (soundId === 'mechanical') {
      // Crisp light tactile switch tick (filtered noise burst + 1800 Hz transient)
      const noise = ctx.createBufferSource();
      noise.buffer = getShortNoiseBuffer(ctx);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(2200, now);
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.07, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

      noise.connect(hp);
      hp.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + 0.025);

      const clickOsc = ctx.createOscillator();
      const clickGain = ctx.createGain();
      clickOsc.type = 'triangle';
      clickOsc.frequency.setValueAtTime(1800, now);
      clickOsc.frequency.exponentialRampToValueAtTime(680, now + 0.022);

      clickGain.gain.setValueAtTime(0.0001, now);
      clickGain.gain.linearRampToValueAtTime(0.065, now + 0.002);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

      clickOsc.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickOsc.start(now);
      clickOsc.stop(now + 0.03);
    }
  } catch {
    // Never break UI interactions if Web Audio fails
  }
}

export function playStreakChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    // Warm celebratory pentatonic chime: C5 -> E5 -> G5 -> C6
    const notes = [
      { freq: 523.25, delay: 0, dur: 0.24, peak: 0.06 },
      { freq: 659.25, delay: 0.075, dur: 0.26, peak: 0.065 },
      { freq: 783.99, delay: 0.15, dur: 0.28, peak: 0.07 },
      { freq: 1046.5, delay: 0.225, dur: 0.42, peak: 0.075 },
    ];

    for (const note of notes) {
      const start = now + note.delay;
      const osc = ctx.createOscillator();
      const shimmer = ctx.createOscillator();
      const gain = ctx.createGain();
      const shimmerGain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note.freq, start);

      shimmer.type = 'triangle';
      shimmer.frequency.setValueAtTime(note.freq * 2, start);
      shimmerGain.gain.setValueAtTime(0.16, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(note.peak, start + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + note.dur);

      osc.connect(gain);
      shimmer.connect(shimmerGain);
      shimmerGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(start);
      shimmer.start(start);
      osc.stop(start + note.dur + 0.02);
      shimmer.stop(start + note.dur + 0.02);
    }
  } catch {
    // Ignore Web Audio autoplay/device failures
  }
}

function createNoiseBuffer(ctx: AudioContext, durationSec: number, decayFactor = 0.38): AudioBuffer {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    channel[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * decayFactor));
  }
  return buffer;
}

export type ResolvedCorrectFxStyle = Exclude<QuizCorrectFxStyle, 'random' | 'none'>;
export type ResolvedWrongFxStyle = Exclude<QuizWrongFxStyle, 'random' | 'none'>;

export function playCorrectFxSound(style: ResolvedCorrectFxStyle): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    if (style === 'confetti') {
      // Bright pop + celebratory major arpeggio
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.055;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.09, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.26);
      });
      return;
    }

    if (style === 'stars') {
      // Sparkly high magical bells
      const notes = [880, 1108.73, 1318.51, 1760];
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.05;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.075, t + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
      return;
    }

    if (style === 'hearts') {
      // Warm rising cozy chime
      const notes = [587.33, 739.99, 880, 1174.66];
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.065;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.08, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.3);
      });
      return;
    }

    // trophy: triumphant short fanfare
    const fanfare = [
      { freq: 392.0, delay: 0, dur: 0.1 },
      { freq: 523.25, delay: 0.08, dur: 0.11 },
      { freq: 659.25, delay: 0.16, dur: 0.12 },
      { freq: 783.99, delay: 0.24, dur: 0.34 },
    ];
    for (const n of fanfare) {
      const t = now + n.delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.freq, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.095, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + n.dur + 0.02);
    }
  } catch {
    // Ignore audio errors
  }
}

export function playWrongFxSound(style: ResolvedWrongFxStyle): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    if (style === 'lightning') {
      // Sharp electric crack + deep thunder rumble
      const crack = ctx.createBufferSource();
      crack.buffer = createNoiseBuffer(ctx, 0.22, 0.22);
      const hp = ctx.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(2400, now);
      hp.Q.setValueAtTime(0.9, now);
      const crackGain = ctx.createGain();
      crackGain.gain.setValueAtTime(0.18, now);
      crackGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      crack.connect(hp);
      hp.connect(crackGain);
      crackGain.connect(ctx.destination);
      crack.start(now);
      crack.stop(now + 0.24);

      const rumble = ctx.createBufferSource();
      rumble.buffer = createNoiseBuffer(ctx, 0.55, 0.55);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(280, now + 0.05);
      lp.frequency.exponentialRampToValueAtTime(75, now + 0.55);
      const rumbleGain = ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.0001, now);
      rumbleGain.gain.linearRampToValueAtTime(0.16, now + 0.07);
      rumbleGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
      rumble.connect(lp);
      lp.connect(rumbleGain);
      rumbleGain.connect(ctx.destination);
      rumble.start(now + 0.04);
      rumble.stop(now + 0.58);
      return;
    }

    if (style === 'warning') {
      // Urgent dual-pulse warning siren beep
      const pulses = [
        { start: 0, f1: 860, f2: 640 },
        { start: 0.18, f1: 860, f2: 600 },
      ];
      for (const p of pulses) {
        const t = now + p.start;
        const osc = ctx.createOscillator();
        const lp = ctx.createBiquadFilter();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(p.f1, t);
        osc.frequency.linearRampToValueAtTime(p.f2, t + 0.14);
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1600, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.075, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
        osc.connect(lp);
        lp.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.16);
      }
      return;
    }

    if (style === 'explosion') {
      // Punchy cartoon BOOM (sub drop + lowpass blast)
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(30, now + 0.36);
      oscGain.gain.setValueAtTime(0.22, now);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.42);

      const blast = ctx.createBufferSource();
      blast.buffer = createNoiseBuffer(ctx, 0.44, 0.32);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(900, now);
      lp.frequency.exponentialRampToValueAtTime(110, now + 0.42);
      const blastGain = ctx.createGain();
      blastGain.gain.setValueAtTime(0.18, now);
      blastGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);
      blast.connect(lp);
      lp.connect(blastGain);
      blastGain.connect(ctx.destination);
      blast.start(now);
      blast.stop(now + 0.46);
      return;
    }

    if (style === 'freeze') {
      // Icy frost crystalline shatter
      const shards = [2450, 1980, 2980, 1620, 3420];
      shards.forEach((freq, idx) => {
        const t = now + idx * 0.032;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.72, t + 0.14);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.06, t + 0.005);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.17);
      });

      const hiss = ctx.createBufferSource();
      hiss.buffer = createNoiseBuffer(ctx, 0.25, 0.25);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(3600, now);
      const hissGain = ctx.createGain();
      hissGain.gain.setValueAtTime(0.07, now);
      hissGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      hiss.connect(hp);
      hp.connect(hissGain);
      hissGain.connect(ctx.destination);
      hiss.start(now);
      hiss.stop(now + 0.26);
      return;
    }

    // shake: comical game-show buzzer
    const freqs = [175, 184];
    for (const freq of freqs) {
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.linearRampToValueAtTime(freq * 0.82, now + 0.32);
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(650, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.065, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.36);
    }
  } catch {
    // Ignore audio errors
  }
}

export function playQuizResultFanfare(accuracy: number): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    if (accuracy >= 80) {
      // Celebratory victory fanfare
      const notes = [
        { freq: 523.25, delay: 0, dur: 0.14 },
        { freq: 659.25, delay: 0.1, dur: 0.14 },
        { freq: 783.99, delay: 0.2, dur: 0.15 },
        { freq: 1046.5, delay: 0.32, dur: 0.2 },
        { freq: 783.99, delay: 0.48, dur: 0.12 },
        { freq: 1046.5, delay: 0.6, dur: 0.45 },
      ];
      for (const n of notes) {
        const t = now + n.delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(n.freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.085, t + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + n.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + n.dur + 0.02);
      }
      return;
    }

    if (accuracy >= 60) {
      // Warm encouraging triad
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const t = now + idx * 0.1;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.linearRampToValueAtTime(0.075, t + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.32);
      });
      return;
    }

    // < 60%: playful comic fail trombone (wah-wah-wah-waaaah)
    const notes = [
      { freq: 293.66, delay: 0, dur: 0.22 },
      { freq: 277.18, delay: 0.22, dur: 0.22 },
      { freq: 261.63, delay: 0.44, dur: 0.22 },
      { freq: 246.94, delay: 0.66, dur: 0.52 },
    ];
    for (const n of notes) {
      const t = now + n.delay;
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(n.freq, t);
      if (n.dur > 0.4) {
        osc.frequency.linearRampToValueAtTime(n.freq * 0.94, t + n.dur);
      }
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(820, t);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(0.06, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + n.dur);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + n.dur + 0.03);
    }
  } catch {
    // Ignore audio errors
  }
}
