import type { ReadingVocabNote } from '../../types';
import { speakChineseTracked } from '../../utils/tts';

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

/**
 * Speak a single Chinese sentence with completion callback for sequential read-along.
 * Delegates to the shared MP3 TTS engine (with local zh Web Speech fallback).
 * Returns a cancel function.
 */
export function speakSentenceTracked(
  text: string,
  rate: number,
  onEnd: () => void,
  onError: () => void
): () => void {
  return speakChineseTracked(text, rate, onEnd, onError);
}
