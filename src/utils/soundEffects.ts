import type { ClickSoundId } from '../types';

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
