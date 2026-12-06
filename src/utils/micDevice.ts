export const SPEECH_MODEL_STORAGE_KEY = 'xuehanzi_speech_model_v1';
export const MIC_DEVICE_STORAGE_KEY = 'xuehanzi_mic_device_v1';
export const DSP_FILTER_STORAGE_KEY = 'xuehanzi_dsp_filter_v1';
export const SPEECH_CONFIG_CHANGED_EVENT = 'xuehanzi:speech-config-changed';
export const OPEN_SETTINGS_EVENT = 'xuehanzi:open-settings';

export function notifySpeechConfigChanged(): void {
  try {
    window.dispatchEvent(new CustomEvent(SPEECH_CONFIG_CHANGED_EVENT));
  } catch {
    // ignore
  }
}

export function onSpeechConfigChanged(handler: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener(SPEECH_CONFIG_CHANGED_EVENT, handler);
  return () => window.removeEventListener(SPEECH_CONFIG_CHANGED_EVENT, handler);
}

export function openSpeechSettingsModal(): void {
  try {
    window.dispatchEvent(
      new CustomEvent(OPEN_SETTINGS_EVENT, { detail: { category: 'audio' } }),
    );
  } catch {
    // ignore
  }
}

export interface MicDeviceOption {
  deviceId: string;
  label: string;
}

export function getSavedMicDeviceId(): string {
  try {
    return window.localStorage.getItem(MIC_DEVICE_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function saveMicDeviceId(deviceId: string): void {
  try {
    if (!deviceId) {
      window.localStorage.removeItem(MIC_DEVICE_STORAGE_KEY);
    } else {
      window.localStorage.setItem(MIC_DEVICE_STORAGE_KEY, deviceId);
    }
  } catch {
    // ignore
  }
}

export function isDspFilterEnabled(): boolean {
  try {
    const raw = window.localStorage.getItem(DSP_FILTER_STORAGE_KEY);
    if (raw === '0' || raw === 'false') return false;
  } catch {
    // ignore
  }
  return true;
}

export function setDspFilterEnabled(enabled: boolean): void {
  try {
    window.localStorage.setItem(DSP_FILTER_STORAGE_KEY, enabled ? '1' : '0');
  } catch {
    // ignore
  }
}

export function isValidSpeechModelId(raw: unknown): raw is SpeechModelId {
  return raw === 'sense-voice' || raw === 'paraformer-zh';
}

export function getSpeechModelShortLabel(modelId: SpeechModelId): string {
  return modelId === 'paraformer-zh' ? 'Paraformer-zh' : 'SenseVoice';
}

export function loadSavedSpeechModelId(): SpeechModelId {
  try {
    const raw = window.localStorage.getItem(SPEECH_MODEL_STORAGE_KEY);
    if (isValidSpeechModelId(raw)) return raw;
  } catch {
    // ignore
  }
  return 'sense-voice';
}

export function saveSpeechModelId(modelId: SpeechModelId): void {
  try {
    window.localStorage.setItem(SPEECH_MODEL_STORAGE_KEY, modelId);
  } catch {
    // ignore
  }
}

export function pickPreferredInstalledModel(
  installed: SpeechModelId[],
): SpeechModelId {
  const saved = loadSavedSpeechModelId();
  if (installed.includes(saved)) return saved;
  if (installed.includes('sense-voice')) return 'sense-voice';
  if (installed.includes('paraformer-zh')) return 'paraformer-zh';
  return 'sense-voice';
}

export async function listAudioInputDevices(): Promise<MicDeviceOption[]> {
  if (
    typeof navigator === 'undefined' ||
    !navigator.mediaDevices ||
    typeof navigator.mediaDevices.enumerateDevices !== 'function'
  ) {
    return [];
  }
  try {
    const devices = await navigator.mediaDevices.enumerateDevices();
    let idx = 1;
    return devices
      .filter((d) => d.kind === 'audioinput')
      .map((d) => ({
        deviceId: d.deviceId,
        label: d.label.trim() || `Micro ${idx++}`,
      }));
  } catch {
    return [];
  }
}

/**
 * High-clarity Mandarin voice capture constraints.
 * Falls back cleanly to default microphone if the saved device was unplugged.
 */
export async function acquireOptimizedMicStream(): Promise<MediaStream> {
  const savedId = getSavedMicDeviceId();
  const baseAudio: MediaTrackConstraints = {
    channelCount: 1,
    sampleRate: 48000,
    echoCancellation: true,
    noiseSuppression: true,
    autoGainControl: true,
  };

  if (savedId) {
    try {
      return await navigator.mediaDevices.getUserMedia({
        audio: { ...baseAudio, deviceId: { exact: savedId } },
      });
    } catch {
      // Saved mic may have been disconnected; fall back to system default
      saveMicDeviceId('');
    }
  }

  return navigator.mediaDevices.getUserMedia({ audio: baseAudio });
}

/**
 * Picks high-bitrate Opus (128 kbps) so Mandarin high-frequency sibilants
 * (zh/ch/sh/j/q/x/z/c/s) and aspiration are preserved cleanly for Whisper.
 */
export function createOptimizedMediaRecorder(
  stream: MediaStream,
): { recorder: MediaRecorder; mimeType: string } {
  const mimeCandidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus',
  ];
  const chosenMime =
    mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) ?? '';

  const recorder = chosenMime
    ? new MediaRecorder(stream, {
        mimeType: chosenMime,
        audioBitsPerSecond: 128000,
      })
    : new MediaRecorder(stream);

  return { recorder, mimeType: chosenMime || 'audio/webm' };
}
