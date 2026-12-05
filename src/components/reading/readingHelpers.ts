import type { ReadingVocabNote } from '../../types';
import { isSpeechSupported, stopSpeaking } from '../../utils/tts';

export interface TextSegment {
  type: 'plain' | 'vocab';
  text: string;
  note?: ReadingVocabNote;
  isKeyVocab?: boolean;
}

const CJK_CHAR_RE = /[\u4e00-\u9fff]/;

/**
 * Longest-match segmentation of a Chinese sentence against:
 * 1) passage.keyVocab (highlighted prominently as key vocabulary)
 * 2) lookupWordByHanzi (subtle clickable dictionary words)
 */
export function segmentSentence(
  sentenceZh: string,
  keyVocab: readonly ReadingVocabNote[],
  lookupWord: (hanzi: string) => unknown
): TextSegment[] {
  const keyMap = new Map<string, ReadingVocabNote>();
  let maxKeyLen = 0;
  for (const item of keyVocab) {
    const clean = item.hanzi.trim();
    if (!clean) continue;
    if (!keyMap.has(clean)) {
      keyMap.set(clean, item);
    }
    if (clean.length > maxKeyLen) {
      maxKeyLen = clean.length;
    }
  }

  const maxProbeLen = Math.max(maxKeyLen, 4);
  const segments: TextSegment[] = [];
  let plainBuf = '';

  const flushPlain = () => {
    if (plainBuf) {
      segments.push({ type: 'plain', text: plainBuf });
      plainBuf = '';
    }
  };

  let i = 0;
  while (i < sentenceZh.length) {
    let matchedKey: ReadingVocabNote | undefined;
    let matchedKeyText = '';

    // 1. Try longest keyVocab match first
    const upperKey = Math.min(maxKeyLen, sentenceZh.length - i);
    for (let len = upperKey; len >= 1; len--) {
      const slice = sentenceZh.slice(i, i + len);
      const found = keyMap.get(slice);
      if (found) {
        matchedKey = found;
        matchedKeyText = slice;
        break;
      }
    }

    if (matchedKey) {
      flushPlain();
      segments.push({
        type: 'vocab',
        text: matchedKeyText,
        note: matchedKey,
        isKeyVocab: true,
      });
      i += matchedKeyText.length;
      continue;
    }

    // 2. If current char is CJK, try longest match in global HSK + Daily Life dictionary
    if (CJK_CHAR_RE.test(sentenceZh[i])) {
      let dictMatch = '';
      const upperDict = Math.min(maxProbeLen, sentenceZh.length - i);
      for (let len = upperDict; len >= 1; len--) {
        const slice = sentenceZh.slice(i, i + len);
        // Only probe contiguous CJK slices
        if (len > 1 && !/^[\u4e00-\u9fff]+$/.test(slice)) continue;
        if (lookupWord(slice)) {
          dictMatch = slice;
          break;
        }
      }

      if (dictMatch) {
        flushPlain();
        segments.push({
          type: 'vocab',
          text: dictMatch,
          isKeyVocab: false,
        });
        i += dictMatch.length;
        continue;
      }
    }

    plainBuf += sentenceZh[i];
    i += 1;
  }

  flushPlain();
  return segments;
}

function getBestMandarinVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;
  const norm = (lang: string) => lang.toLowerCase().replace('_', '-');

  const zhCn = voices.filter((v) => norm(v.lang) === 'zh-cn');
  if (zhCn.length > 0) {
    return (
      zhCn.find((v) =>
        /xiaoxiao|yunxi|tingting|google|natural|huihui|yaoyao/i.test(v.name)
      ) ?? zhCn[0]
    );
  }
  return (
    voices.find((v) => norm(v.lang).startsWith('zh-hans') || norm(v.lang).startsWith('cmn')) ??
    voices.find((v) => norm(v.lang).startsWith('zh')) ??
    null
  );
}

/**
 * Speak a single Chinese sentence with completion callback for sequential read-along.
 * Returns a cancel function.
 */
export function speakSentenceTracked(
  text: string,
  rate: number,
  onEnd: () => void,
  onError: () => void
): () => void {
  if (!isSpeechSupported()) {
    onError();
    return () => {};
  }

  let cancelled = false;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text.trim());
    utterance.lang = 'zh-CN';
    utterance.rate = Math.min(2.0, Math.max(0.5, rate));
    utterance.pitch = 1.0;

    const voice = getBestMandarinVoice();
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (!cancelled) onEnd();
    };
    utterance.onerror = () => {
      if (!cancelled) onError();
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    if (!cancelled) onError();
  }

  return () => {
    cancelled = true;
    stopSpeaking();
  };
}
