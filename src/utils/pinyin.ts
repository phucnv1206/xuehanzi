const TONE_MARKS: Record<string, [string, string, string, string]> = {
  a: ['ā', 'á', 'ǎ', 'à'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
  A: ['Ā', 'Á', 'Ǎ', 'À'],
  E: ['Ē', 'É', 'Ě', 'È'],
  I: ['Ī', 'Í', 'Ǐ', 'Ì'],
  O: ['Ō', 'Ó', 'Ǒ', 'Ò'],
  U: ['Ū', 'Ú', 'Ǔ', 'Ù'],
  Ü: ['Ǖ', 'Ǘ', 'Ǚ', 'Ǜ'],
};

const TONE_TO_PLAIN: Record<string, string> = {
  ā: 'a',
  á: 'a',
  ǎ: 'a',
  à: 'a',
  ē: 'e',
  é: 'e',
  ě: 'e',
  è: 'e',
  ī: 'i',
  í: 'i',
  ǐ: 'i',
  ì: 'i',
  ō: 'o',
  ó: 'o',
  ǒ: 'o',
  ò: 'o',
  ū: 'u',
  ú: 'u',
  ǔ: 'u',
  ù: 'u',
  ǖ: 'u',
  ǘ: 'u',
  ǚ: 'u',
  ǜ: 'u',
  ü: 'u',
  Ā: 'A',
  Á: 'A',
  Ǎ: 'A',
  À: 'A',
  Ē: 'E',
  É: 'E',
  Ě: 'E',
  È: 'E',
  Ī: 'I',
  Í: 'I',
  Ǐ: 'I',
  Ì: 'I',
  Ō: 'O',
  Ó: 'O',
  Ǒ: 'O',
  Ò: 'O',
  Ū: 'U',
  Ú: 'U',
  Ǔ: 'U',
  Ù: 'U',
  Ǖ: 'U',
  Ǘ: 'U',
  Ǚ: 'U',
  Ǜ: 'U',
  Ü: 'U',
};

/**
 * Strips tone diacritics (and converts ü/ǖ/ǘ/ǚ/ǜ -> u) from a Pinyin string.
 */
export function stripPinyinTones(pinyin: string): string {
  let out = '';
  for (const ch of pinyin) {
    out += TONE_TO_PLAIN[ch] ?? ch;
  }
  return out
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[1-5]/g, '');
}

function applyToneToSyllable(syllableRaw: string, tone: number): string {
  // Replace u: or v with ü before locating vowel
  const syllable = syllableRaw
    .replace(/u:/g, 'ü')
    .replace(/U:/g, 'Ü')
    .replace(/v/g, 'ü')
    .replace(/V/g, 'Ü');

  if (tone < 1 || tone > 4) {
    return syllable;
  }

  const lower = syllable.toLowerCase();
  let targetIndex = -1;

  // Standard Pinyin tone placement rules:
  // 1. 'a' or 'e' always receives the tone mark
  const aIdx = lower.indexOf('a');
  const eIdx = lower.indexOf('e');
  if (aIdx !== -1) {
    targetIndex = aIdx;
  } else if (eIdx !== -1) {
    targetIndex = eIdx;
  } else {
    // 2. 'ou' puts the tone mark on 'o'
    const ouIdx = lower.indexOf('ou');
    if (ouIdx !== -1) {
      targetIndex = ouIdx;
    } else {
      // 3. Otherwise the last vowel receives the tone mark (handles iu -> u, ui -> i)
      for (let i = lower.length - 1; i >= 0; i--) {
        if ('iouü'.includes(lower[i])) {
          targetIndex = i;
          break;
        }
      }
    }
  }

  if (targetIndex === -1) return syllable;

  const ch = syllable[targetIndex];
  const marks = TONE_MARKS[ch];
  if (!marks) return syllable;

  return (
    syllable.slice(0, targetIndex) +
    marks[tone - 1] +
    syllable.slice(targetIndex + 1)
  );
}

/**
 * Converts numbered Pinyin like "ni3 hao3", "lv4", "xie4xie5" into tone-marked Pinyin ("nǐ hǎo", "lǜ", "xièxie").
 */
export function numberedToToneMarks(input: string): string {
  // Match each pinyin-like syllable followed by a tone digit 1-5
  return input.replace(
    /([a-zA-ZüÜ]+:?[a-zA-ZüÜ]*)([1-5])/g,
    (_, rawSyllable: string, digit: string) => {
      // If a consonant+vowel chain is attached without spaces before the syllable,
      // apply tone to the trailing syllable's vowel group safely.
      const tone = Number(digit);
      return applyToneToSyllable(rawSyllable, tone);
    },
  );
}

function normalizeForStrictMatch(value: string): string {
  const converted = numberedToToneMarks(value.trim())
    .toLowerCase()
    .replace(/u:/g, 'ü')
    .replace(/v/g, 'ü')
    .replace(/[’'`´\-·.,!?;:()（）【】\s]+/g, '');
  return converted.normalize('NFC');
}

function normalizeForLooseMatch(value: string): string {
  const converted = numberedToToneMarks(value.trim())
    .toLowerCase()
    .replace(/u:/g, 'u')
    .replace(/v/g, 'u');
  return stripPinyinTones(converted)
    .toLowerCase()
    .replace(/[^a-z]/g, '');
}

/**
 * Checks whether a user's Pinyin input matches the target Pinyin.
 * Supports tone marks ("nǐ hǎo"), numbered tones ("ni3 hao3", "ni3hao3"),
 * and toneless input ("ni hao", "nihao") when strictTones is false.
 */
export function matchPinyin(
  userInput: string,
  targetPinyin: string,
  strictTones = false,
): boolean {
  const trimmedInput = userInput.trim();
  const trimmedTarget = targetPinyin.trim();
  if (!trimmedInput || !trimmedTarget) return false;

  // Support slash-separated alternative pronunciations if present in vocabulary
  const candidates = trimmedTarget
    .split(/[/／]/)
    .map((part) => part.trim())
    .filter(Boolean);
  if (candidates.length > 1) {
    candidates.push(trimmedTarget);
  }

  if (strictTones) {
    const normalizedInput = normalizeForStrictMatch(trimmedInput);
    if (!normalizedInput) return false;
    return candidates.some(
      (candidate) => normalizeForStrictMatch(candidate) === normalizedInput,
    );
  }

  const normalizedInput = normalizeForLooseMatch(trimmedInput);
  if (!normalizedInput) return false;
  return candidates.some(
    (candidate) => normalizeForLooseMatch(candidate) === normalizedInput,
  );
}
