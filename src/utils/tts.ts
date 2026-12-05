let cachedChineseVoice: SpeechSynthesisVoice | null = null;
let voicesListenerAttached = false;

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

function selectBestChineseVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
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

  // 3. Fallback to any Chinese voice (zh-HK, zh, etc.)
  const anyZh = voices.find((v) => normalized(v.lang).startsWith('zh'));
  if (anyZh) {
    cachedChineseVoice = anyZh;
    return anyZh;
  }

  return null;
}

function ensureVoiceListener(): void {
  if (voicesListenerAttached || !isSpeechSupported()) return;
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
  // Prime voice list on Windows Chromium/Electron
  window.speechSynthesis.getVoices();
}

ensureVoiceListener();

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore speech synthesis errors on restricted platforms
  }
}

export function speakChinese(text: string, rate = 0.9): void {
  if (!isSpeechSupported()) return;
  const cleaned = text.trim();
  if (!cleaned) return;

  ensureVoiceListener();

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = 'zh-CN';
    utterance.rate = Math.min(2.0, Math.max(0.5, rate));
    utterance.pitch = 1.0;

    const voice = cachedChineseVoice ?? selectBestChineseVoice();
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang || 'zh-CN';
    }

    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore playback errors cleanly
  }
}
