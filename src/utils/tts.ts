const MAX_AUDIO_CACHE_ENTRIES = 35;
const SETTINGS_STORAGE_KEY = 'xuehanzi_settings_v1';
const FALLBACK_SPEECH_RATE = 0.9;

let cachedChineseVoice: SpeechSynthesisVoice | null = null;
let voicesListenerAttached = false;
let sharedAudio: HTMLAudioElement | null = null;
let playbackSeq = 0;
let defaultSpeechRate: number | null = null;

function clampSpeechRate(rate: number): number {
  if (!Number.isFinite(rate)) return FALLBACK_SPEECH_RATE;
  return Math.min(2.0, Math.max(0.5, rate));
}

export function getDefaultSpeechRate(): number {
  if (defaultSpeechRate !== null) {
    return defaultSpeechRate;
  }
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { speechRate?: unknown };
        if (typeof parsed?.speechRate === 'number') {
          defaultSpeechRate = clampSpeechRate(parsed.speechRate);
          return defaultSpeechRate;
        }
      }
    } catch {
      // Ignore storage read errors
    }
  }
  defaultSpeechRate = FALLBACK_SPEECH_RATE;
  return defaultSpeechRate;
}

export function setDefaultSpeechRate(rate: number): void {
  defaultSpeechRate = clampSpeechRate(rate);
}

// In-memory LRU cache mapping cleaned Chinese text -> Object Blob URL
const audioBlobCache = new Map<string, string>();

export function clearAudioBlobCache(): void {
  for (const url of audioBlobCache.values()) {
    try {
      URL.revokeObjectURL(url);
    } catch {
      // Ignore revoke errors
    }
  }
  audioBlobCache.clear();
}

/**
 * Trims the in-memory MP3 Blob cache down to `keepMax` most-recent entries
 * and revokes evicted Object URLs immediately when switching tabs.
 */
export function trimTtsCache(keepMax = 6): void {
  while (audioBlobCache.size > keepMax) {
    const oldestKey = audioBlobCache.keys().next().value;
    if (oldestKey === undefined) break;
    const oldestUrl = audioBlobCache.get(oldestKey);
    audioBlobCache.delete(oldestKey);
    if (oldestUrl) {
      try {
        URL.revokeObjectURL(oldestUrl);
      } catch {
        // Ignore revoke errors
      }
    }
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', clearAudioBlobCache);
}

function hasWebSpeechApi(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

function hasHtmlAudio(): boolean {
  return typeof window !== 'undefined' && typeof Audio !== 'undefined';
}

export function isSpeechSupported(): boolean {
  return hasHtmlAudio() || hasWebSpeechApi();
}

function selectBestChineseVoice(): SpeechSynthesisVoice | null {
  if (!hasWebSpeechApi()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const normalized = (lang: string) => lang.toLowerCase().replace('_', '-');

  // 1. Prefer Mainland Mandarin (zh-CN), prioritizing natural Windows/Edge/Google voices
  const zhCnVoices = voices.filter(
    (v) =>
      normalized(v.lang) === 'zh-cn' ||
      normalized(v.lang).startsWith('zh-hans') ||
      normalized(v.lang).startsWith('cmn-hans'),
  );
  if (zhCnVoices.length > 0) {
    const preferred =
      zhCnVoices.find((v) =>
        /xiaoxiao|yunxi|yunjian|xiaoyi|tingting|google|natural|huihui|yaoyao|kangkang/i.test(
          v.name,
        ),
      ) ?? zhCnVoices[0];
    cachedChineseVoice = preferred;
    return preferred;
  }

  // 2. Fallback to Taiwan Mandarin (zh-TW / zh-Hant)
  const zhTwVoices = voices.filter(
    (v) =>
      normalized(v.lang) === 'zh-tw' ||
      normalized(v.lang).startsWith('zh-hant') ||
      normalized(v.lang).startsWith('cmn'),
  );
  if (zhTwVoices.length > 0) {
    cachedChineseVoice = zhTwVoices[0];
    return zhTwVoices[0];
  }

  // 3. Fallback to any real Chinese voice (zh-HK, zh, etc.)
  const anyZh = voices.find((v) => normalized(v.lang).startsWith('zh'));
  if (anyZh) {
    cachedChineseVoice = anyZh;
    return anyZh;
  }

  return null;
}

function ensureVoiceListener(): void {
  if (voicesListenerAttached || !hasWebSpeechApi()) return;
  voicesListenerAttached = true;
  const refresh = () => {
    cachedChineseVoice = null;
    selectBestChineseVoice();
  };
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', refresh);
  } else {
    window.speechSynthesis.onvoiceschanged = refresh;
  }
  window.speechSynthesis.getVoices();
}

ensureVoiceListener();

function getCachedBlobUrl(key: string): string | undefined {
  const hit = audioBlobCache.get(key);
  if (!hit) return undefined;
  // Refresh LRU recency
  audioBlobCache.delete(key);
  audioBlobCache.set(key, hit);
  return hit;
}

function putCachedBlobUrl(key: string, blobUrl: string): void {
  if (audioBlobCache.has(key)) {
    const existing = audioBlobCache.get(key);
    if (existing && existing !== blobUrl) {
      try {
        URL.revokeObjectURL(existing);
      } catch {
        // Ignore revoke errors
      }
    }
    audioBlobCache.delete(key);
  }
  audioBlobCache.set(key, blobUrl);

  while (audioBlobCache.size > MAX_AUDIO_CACHE_ENTRIES) {
    const oldestKey = audioBlobCache.keys().next().value;
    if (oldestKey === undefined) break;
    const oldestUrl = audioBlobCache.get(oldestKey);
    audioBlobCache.delete(oldestKey);
    if (oldestUrl) {
      try {
        URL.revokeObjectURL(oldestUrl);
      } catch {
        // Ignore revoke errors
      }
    }
  }
}

function stopActiveAudio(): void {
  if (sharedAudio) {
    try {
      sharedAudio.onended = null;
      sharedAudio.onerror = null;
      sharedAudio.pause();
      sharedAudio.currentTime = 0;
    } catch {
      // Ignore audio reset errors
    }
  }
}

export function stopSpeaking(): void {
  playbackSeq += 1;
  stopActiveAudio();
  if (hasWebSpeechApi()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speech synthesis errors on restricted platforms
    }
  }
}

function getSharedAudio(): HTMLAudioElement | null {
  if (!hasHtmlAudio()) return null;
  if (!sharedAudio) {
    sharedAudio = new Audio();
  }
  return sharedAudio;
}

/**
 * Speak Mandarin Chinese with tracked completion/error callbacks.
 * Uses:
 * 1) In-memory LRU MP3 Blob cache (instant replay)
 * 2) Electron IPC `window.xuehanziTts.synthesize` (Google Translate TTS + Youdao fallback)
 * 3) Direct Youdao DictVoice MP3 URL in plain web mode
 * 4) Local `window.speechSynthesis` fallback ONLY when a real `zh` voice is installed
 *
 * Returns a cancel function.
 */
function sanitizeTtsText(raw: string): string {
  return raw
    .replace(/[（(][^）)]*[）)]/g, '')
    .replace(/_{2,}/g, '，')
    .replace(/[\/|]/g, '，')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakChineseTracked(
  text: string,
  rate?: number,
  onEnd?: () => void,
  onError?: () => void,
): () => void {
  const cleaned = sanitizeTtsText(text);
  if (!cleaned) {
    onEnd?.();
    return () => {};
  }

  const effectiveRate =
    typeof rate === 'number' && Number.isFinite(rate)
      ? rate
      : getDefaultSpeechRate();
  const clampedRate = clampSpeechRate(effectiveRate);
  const seq = ++playbackSeq;
  let cancelled = false;

  stopActiveAudio();
  if (hasWebSpeechApi()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore
    }
  }

  const isStale = () => cancelled || seq !== playbackSeq;

  const fallbackToLocalSpeech = () => {
    if (isStale()) return;
    ensureVoiceListener();
    const voice = cachedChineseVoice ?? selectBestChineseVoice();
    if (!hasWebSpeechApi() || !voice) {
      onError?.();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.voice = voice;
      utterance.lang = voice.lang || 'zh-CN';
      utterance.rate = clampedRate;
      utterance.pitch = 1.0;

      utterance.onend = () => {
        if (!isStale()) onEnd?.();
      };
      utterance.onerror = () => {
        if (!isStale()) onError?.();
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      if (!isStale()) onError?.();
    }
  };

  const playAudioUrl = (url: string, onFail: () => void) => {
    if (isStale()) return;
    const audio = getSharedAudio();
    if (!audio) {
      onFail();
      return;
    }

    let failed = false;
    const handleFailure = () => {
      if (failed || isStale()) return;
      failed = true;
      audio.onended = null;
      audio.onerror = null;
      onFail();
    };

    audio.onended = () => {
      if (isStale()) return;
      audio.onended = null;
      audio.onerror = null;
      onEnd?.();
    };
    audio.onerror = handleFailure;

    try {
      audio.src = url;
      audio.preservesPitch = true;
      audio.playbackRate = clampedRate;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(handleFailure);
      }
    } catch {
      handleFailure();
    }
  };

  // (a) Instant LRU Blob URL cache hit
  const cachedUrl = getCachedBlobUrl(cleaned);
  if (cachedUrl) {
    playAudioUrl(cachedUrl, fallbackToLocalSpeech);
  } else if (typeof window !== 'undefined' && window.xuehanziTts) {
    // (b) Electron IPC proxy -> natural Mandarin MP3 (Google TTS + Youdao fallback)
    window.xuehanziTts
      .synthesize(cleaned)
      .then((res) => {
        if (isStale()) return;
        if (res && res.ok && res.data && res.data.byteLength > 0) {
          const bytes = new Uint8Array(res.data);
          const blob = new Blob([bytes], {
            type: res.mimeType || 'audio/mpeg',
          });
          const blobUrl = URL.createObjectURL(blob);
          putCachedBlobUrl(cleaned, blobUrl);
          playAudioUrl(blobUrl, fallbackToLocalSpeech);
        } else {
          fallbackToLocalSpeech();
        }
      })
      .catch(() => {
        fallbackToLocalSpeech();
      });
  } else if (hasHtmlAudio()) {
    // (c) Plain browser fallback -> Youdao DictVoice MP3 URL
    const webUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(cleaned)}&le=zh`;
    playAudioUrl(webUrl, fallbackToLocalSpeech);
  } else {
    // (d) Local zh Web Speech fallback
    fallbackToLocalSpeech();
  }

  return () => {
    cancelled = true;
    if (seq === playbackSeq) {
      stopSpeaking();
    }
  };
}

export function speakChinese(text: string, rate?: number): void {
  speakChineseTracked(text, rate);
}
