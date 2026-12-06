import {
  DAILY_LIFE_WORDS,
  HSK30_ALL_WORDS,
  lookupWordByHanzi,
} from '../data';
import { stripPinyinTones } from './pinyin';
import {
  extractCjkChars,
  normalizeSimplifiedChinese,
  type SpeechAlignedToken,
  type SpeechScoreResult,
} from './speechScoring';

export type MandarinTone = 1 | 2 | 3 | 4 | 5;

export type PronunciationIssueKind =
  | 'tone'
  | 'aspiration'
  | 'retroflex'
  | 'palatal'
  | 'nasal'
  | 'rounded-u'
  | 'initial'
  | 'final'
  | 'missing';

export interface PronunciationIssue {
  kind: PronunciationIssueKind;
  severity: 'warn' | 'error';
  label: string;
  tip: string;
}

export interface SyllablePronunciationDetail {
  index: number;
  char: string;
  heardChar?: string;
  writtenPinyin: string;
  spokenPinyin: string;
  initial: string;
  final: string;
  writtenTone: MandarinTone;
  expectedTone: MandarinTone;
  sandhiApplied: boolean;
  detectedTone: MandarinTone | null;
  startSec: number;
  endSec: number;
  onsetEndSec: number;
  overallScore: number;
  toneScore: number;
  initialScore: number;
  finalScore: number;
  /** Normalized Chao 5-level pitch contour (1..5), 9 evenly-spaced points */
  pitchPoints: number[];
  /** Ideal Chao 5-level reference curve (1..5), 9 points */
  idealCurve: number[];
  /** Raw mean F0 of this syllable in Hz (0 if unvoiced) */
  meanF0Hz: number;
  /** Voice Onset Time in ms (for stops/affricates aspiration check) */
  votMs: number | null;
  /** Unvoiced consonant frication spectral centroid in Hz (for z/c/s vs zh/ch/sh vs j/q/x) */
  fricativeCentroidHz: number | null;
  issues: PronunciationIssue[];
}

export interface PronunciationIssueSummary {
  kind: PronunciationIssueKind;
  title: string;
  tip: string;
  chars: string[];
  count: number;
}

export interface PronunciationReport {
  overallScore: number;
  toneScore: number;
  initialScore: number;
  finalScore: number;
  completenessScore: number;
  fluencyScore: number;
  alignmentMode: 'ctc-forced' | 'acoustic-dp';
  speakerF0Hz: { min: number; max: number; median: number };
  syllables: SyllablePronunciationDetail[];
  topIssues: PronunciationIssueSummary[];
}

export interface PronunciationAnalysisInput {
  expectedText: string;
  expectedPinyin?: string;
  pcm: Float32Array;
  sampleRate: number;
  asrScore: SpeechScoreResult;
  asrTokens?: string[];
  asrTimestamps?: number[];
}

// ============================================================================
// 1. MANDARIN PINYIN PARSER, PHONOLOGICAL TABLES & TONE SANDHI
// ============================================================================

const INITIALS_ORDERED = [
  'zh',
  'ch',
  'sh',
  'b',
  'p',
  'm',
  'f',
  'd',
  't',
  'n',
  'l',
  'g',
  'k',
  'h',
  'j',
  'q',
  'x',
  'r',
  'z',
  'c',
  's',
] as const;

const ASPIRATED_INITIALS = new Set(['p', 't', 'k', 'q', 'ch', 'c']);
const UNASPIRATED_STOPS_AFFRICATES = new Set(['b', 'd', 'g', 'j', 'zh', 'z']);
const ASPIRATION_PAIRS: Record<string, string> = {
  p: 'b',
  b: 'p',
  t: 'd',
  d: 't',
  k: 'g',
  g: 'k',
  q: 'j',
  j: 'q',
  ch: 'zh',
  zh: 'ch',
  c: 'z',
  z: 'c',
};

const RETROFLEX_INITIALS = new Set(['zh', 'ch', 'sh', 'r']);
const DENTAL_SIBILANTS = new Set(['z', 'c', 's']);
const PALATAL_INITIALS = new Set(['j', 'q', 'x']);

const TONE_CHAR_MAP: Record<string, MandarinTone> = {
  ā: 1,
  ē: 1,
  ī: 1,
  ō: 1,
  ū: 1,
  ǖ: 1,
  á: 2,
  é: 2,
  í: 2,
  ó: 2,
  ú: 2,
  ǘ: 2,
  ǎ: 3,
  ě: 3,
  ǐ: 3,
  ǒ: 3,
  ǔ: 3,
  ǚ: 3,
  à: 4,
  è: 4,
  ì: 4,
  ò: 4,
  ù: 4,
  ǜ: 4,
};

const TONE_VOWELS: Record<string, [string, string, string, string]> = {
  a: ['ā', 'á', 'ǎ', 'à'],
  e: ['ē', 'é', 'ě', 'è'],
  i: ['ī', 'í', 'ǐ', 'ì'],
  o: ['ō', 'ó', 'ǒ', 'ò'],
  u: ['ū', 'ú', 'ǔ', 'ù'],
  ü: ['ǖ', 'ǘ', 'ǚ', 'ǜ'],
};

const VALID_PINYIN_SYLLABLES = new Set([
  'a','ai','an','ang','ao','ba','bai','ban','bang','bao','bei','ben','beng','bi','bian','biao','bie','bin','bing','bo','bu',
  'ca','cai','can','cang','cao','ce','cen','ceng','cha','chai','chan','chang','chao','che','chen','cheng','chi','chong','chou','chu','chua','chuai','chuan','chuang','chui','chun','chuo','ci','cong','cou','cu','cuan','cui','cun','cuo',
  'da','dai','dan','dang','dao','de','dei','den','deng','di','dia','dian','diao','die','ding','diu','dong','dou','du','duan','dui','dun','duo',
  'e','ei','en','eng','er',
  'fa','fan','fang','fei','fen','feng','fo','fou','fu',
  'ga','gai','gan','gang','gao','ge','gei','gen','geng','gong','gou','gu','gua','guai','guan','guang','gui','gun','guo',
  'ha','hai','han','hang','hao','he','hei','hen','heng','hong','hou','hu','hua','huai','huan','huang','hui','hun','huo',
  'ji','jia','jian','jiang','jiao','jie','jin','jing','jiong','jiu','ju','juan','jue','jun',
  'ka','kai','kan','kang','kao','ke','kei','ken','keng','kong','kou','ku','kua','kuai','kuan','kuang','kui','kun','kuo',
  'la','lai','lan','lang','lao','le','lei','leng','li','lia','lian','liang','liao','lie','lin','ling','liu','lo','long','lou','lu','luan','lun','luo','lv','lve','lü','lüe',
  'ma','mai','man','mang','mao','me','mei','men','meng','mi','mian','miao','mie','min','ming','miu','mo','mou','mu',
  'na','nai','nan','nang','nao','ne','nei','nen','neng','ni','nian','niang','niao','nie','nin','ning','niu','nong','nou','nu','nuan','nuo','nv','nve','nü','nüe',
  'o','ou',
  'pa','pai','pan','pang','pao','pei','pen','peng','pi','pian','piao','pie','pin','ping','po','pou','pu',
  'qi','qia','qian','qiang','qiao','qie','qin','qing','qiong','qiu','qu','quan','que','qun',
  'ran','rang','rao','re','ren','reng','ri','rong','rou','ru','rua','ruan','rui','run','ruo',
  'sa','sai','san','sang','sao','se','sen','seng','sha','shai','shan','shang','shao','she','shei','shen','sheng','shi','shou','shu','shua','shuai','shuan','shuang','shui','shun','shuo','si','song','sou','su','suan','sui','sun','suo',
  'ta','tai','tan','tang','tao','te','teng','ti','tian','tiao','tie','ting','tong','tou','tu','tuan','tui','tun','tuo',
  'wa','wai','wan','wang','wei','wen','weng','wo','wu',
  'xi','xia','xian','xiang','xiao','xie','xin','xing','xiong','xiu','xu','xuan','xue','xun',
  'ya','yan','yang','yao','ye','yi','yin','ying','yo','yong','you','yu','yuan','yue','yun',
  'za','zai','zan','zang','zao','ze','zei','zen','zeng','zha','zhai','zhan','zhang','zhao','zhe','zhei','zhen','zheng','zhi','zhong','zhou','zhu','zhua','zhuai','zhuan','zhuang','zhui','zhun','zhuo','zi','zong','zou','zu','zuan','zui','zun','zuo',
]);

export interface ParsedPinyin {
  raw: string;
  base: string; // toneless with ü preserved where applicable
  initial: string;
  final: string;
  tone: MandarinTone;
}

export function extractToneFromPinyin(syllable: string): MandarinTone {
  const lower = syllable.toLowerCase();
  for (const ch of lower) {
    const t = TONE_CHAR_MAP[ch];
    if (t) return t;
  }
  const digit = lower.match(/[1-5]$/);
  if (digit) return Number(digit[0]) as MandarinTone;
  return 5;
}

function preserveUmlautBase(syllable: string): string {
  const lower = syllable.toLowerCase().replace(/[1-5]/g, '');
  let out = '';
  for (const ch of lower) {
    if ('ǖǘǚǜüv'.includes(ch)) {
      out += 'ü';
    } else {
      out += stripPinyinTones(ch);
    }
  }
  return out.replace(/[^a-zü]/g, '');
}

export function applyToneMarkToPinyin(base: string, tone: MandarinTone): string {
  if (tone === 5) return base;
  const idx = tone - 1;
  const lower = base.toLowerCase();
  let pos = lower.indexOf('a');
  if (pos === -1) pos = lower.indexOf('e');
  if (pos === -1) {
    const ou = lower.indexOf('ou');
    if (ou !== -1) pos = ou;
  }
  if (pos === -1) {
    for (let i = lower.length - 1; i >= 0; i -= 1) {
      if ('iouü'.includes(lower[i])) {
        pos = i;
        break;
      }
    }
  }
  if (pos === -1) return base;
  const v = lower[pos];
  const marks = TONE_VOWELS[v];
  if (!marks) return base;
  return lower.slice(0, pos) + marks[idx] + lower.slice(pos + 1);
}

export function parsePinyinSyllable(raw: string): ParsedPinyin {
  const trimmed = raw.trim().toLowerCase();
  const tone = extractToneFromPinyin(trimmed);
  const base = preserveUmlautBase(trimmed);

  let initial = '';
  for (const cand of INITIALS_ORDERED) {
    if (base.startsWith(cand)) {
      initial = cand;
      break;
    }
  }
  let final = base.slice(initial.length);

  // Normalize orthographic ü after j/q/x/y (ju -> j + ü, yuan -> üan)
  if ((initial === 'j' || initial === 'q' || initial === 'x') && final.startsWith('u')) {
    final = 'ü' + final.slice(1);
  } else if (initial === '' && base.startsWith('yu')) {
    final = 'ü' + base.slice(2);
  }

  return { raw: trimmed, base, initial, final, tone };
}

/**
 * Splits a Pinyin string (even with joined syllables like "měitiān zǎoshang")
 * into individual tone-marked syllables via DP segmentation.
 */
function splitPinyinWord(word: string): string[] {
  const clean = word.trim();
  if (!clean) return [];
  // Normalize plain letters while keeping 1:1 char indices with original tone marks
  const chars = Array.from(clean);
  const plainChars = chars.map((ch) => {
    const lo = ch.toLowerCase();
    if ('ǖǘǚǜüv'.includes(lo)) return 'ü';
    return stripPinyinTones(lo);
  });
  const n = chars.length;

  // DP: find minimum-syllable valid segmentation
  const dp = new Int32Array(n + 1).fill(9999);
  const prev = new Int32Array(n + 1).fill(-1);
  dp[0] = 0;

  for (let i = 0; i < n; i += 1) {
    if (dp[i] >= 9999) continue;
    for (let len = 1; len <= 6 && i + len <= n; len += 1) {
      const subPlain = plainChars.slice(i, i + len).join('');
      const subPlainNoU = subPlain.replace(/ü/g, 'v');
      if (
        VALID_PINYIN_SYLLABLES.has(subPlain) ||
        VALID_PINYIN_SYLLABLES.has(subPlainNoU)
      ) {
        // Prefer longer valid syllables (e.g. "zhang" over "zha"+"ng", "tian" over "ti"+"an")
        const cost = dp[i] + 1;
        if (cost < dp[i + len]) {
          dp[i + len] = cost;
          prev[i + len] = i;
        }
      }
    }
  }

  if (dp[n] >= 9999) {
    return [clean];
  }

  const out: string[] = [];
  let cur = n;
  while (cur > 0) {
    const p = prev[cur];
    if (p < 0) break;
    out.push(chars.slice(p, cur).join(''));
    cur = p;
  }
  out.reverse();
  return out;
}

function splitPinyinStringIntoSyllables(pinyinText: string): string[] {
  const parts = pinyinText
    .replace(/[.,!?;:"'()\[\]{}，。！？；：、“”‘’（）【】…—\-/\n\r]+/g, ' ')
    .split(/\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const result: string[] = [];
  for (const part of parts) {
    // Handle apostrophe separators like "Xī'ān"
    const subParts = part.split("'");
    for (const sp of subParts) {
      if (!sp) continue;
      const segs = splitPinyinWord(sp);
      result.push(...segs);
    }
  }
  return result;
}

let charPinyinCache: Map<string, string> | null = null;

function getCharPinyinMap(): Map<string, string> {
  if (charPinyinCache) return charPinyinCache;
  const map = new Map<string, string>();
  const sources: Array<{ hanzi: string; pinyin: string }> = [
    ...HSK30_ALL_WORDS,
    ...DAILY_LIFE_WORDS,
  ];
  // Pass 1: exact 1-char entries
  for (const w of sources) {
    const chars = extractCjkChars(w.hanzi);
    if (chars.length === 1 && !map.has(chars[0])) {
      const first = w.pinyin.split(/[/,;]+/)[0]?.trim();
      if (first) map.set(chars[0], first);
    }
  }
  // Pass 2: infer single-char pinyin from multi-char HSK words (e.g. 巴士 -> 巴=bā)
  for (const w of sources) {
    const chars = extractCjkChars(w.hanzi);
    if (chars.length <= 1) continue;
    const firstReading = w.pinyin.split(/[/,;]+/)[0]?.trim();
    if (!firstReading) continue;
    const syls = splitPinyinStringIntoSyllables(firstReading);
    if (syls.length !== chars.length) continue;
    for (let i = 0; i < chars.length; i += 1) {
      if (!map.has(chars[i]) && syls[i]) {
        map.set(chars[i], syls[i]);
      }
    }
  }
  charPinyinCache = map;
  return map;
}

function lookupCharPrimaryPinyin(ch: string): string {
  const direct = lookupWordByHanzi(ch);
  if (direct?.pinyin) {
    const first = direct.pinyin.split(/[/,;\s]+/)[0]?.trim();
    if (first) return first;
  }
  return getCharPinyinMap().get(ch) ?? '';
}

interface ResolvedTargetSyllable {
  char: string;
  writtenPinyin: string;
  spokenPinyin: string;
  parsed: ParsedPinyin;
  writtenTone: MandarinTone;
  expectedTone: MandarinTone;
  sandhiApplied: boolean;
}

/**
 * Resolves exact Pinyin for every CJK char in the prompt and applies real
 * Mandarin Tone Sandhi rules (3+3 -> 2+3, 不+4 -> 2+4, 一+4 -> 2+4, 一+1/2/3 -> 4+x).
 */
function resolvePromptSyllablesWithSandhi(
  expectedChars: string[],
  expectedPinyin?: string,
): ResolvedTargetSyllable[] {
  const n = expectedChars.length;
  let rawSyllables: string[] = [];

  if (expectedPinyin && expectedPinyin.trim().length > 0) {
    const parsedList = splitPinyinStringIntoSyllables(expectedPinyin);
    if (parsedList.length === n) {
      rawSyllables = parsedList;
    }
  }

  const items: ResolvedTargetSyllable[] = expectedChars.map((ch, idx) => {
    const py = rawSyllables[idx] || lookupCharPrimaryPinyin(ch) || '';
    const parsed = parsePinyinSyllable(py);
    return {
      char: ch,
      writtenPinyin: py || ch,
      spokenPinyin: py || ch,
      parsed,
      writtenTone: parsed.tone,
      expectedTone: parsed.tone,
      sandhiApplied: false,
    };
  });

  // Apply Mandarin Tone Sandhi
  for (let i = 0; i < n - 1; i += 1) {
    const cur = items[i];
    const next = items[i + 1];

    // Rule 1: 不 (bù) before Tone 4 -> bú (Tone 2)
    if (cur.char === '不' && cur.writtenTone === 4 && next.writtenTone === 4) {
      cur.expectedTone = 2;
      cur.sandhiApplied = true;
      cur.spokenPinyin = applyToneMarkToPinyin(cur.parsed.base, 2);
      continue;
    }

    // Rule 2: 一 (yī) before Tone 4 -> yí (Tone 2); before Tone 1/2/3 -> yì (Tone 4)
    if (cur.char === '一' && cur.writtenTone === 1 && i < n - 1) {
      const prevChar = i > 0 ? items[i - 1].char : '';
      const isCounting = prevChar === '第' || /[一二三四五六七八九十零]/.test(prevChar);
      if (!isCounting) {
        if (next.writtenTone === 4) {
          cur.expectedTone = 2;
          cur.sandhiApplied = true;
          cur.spokenPinyin = applyToneMarkToPinyin(cur.parsed.base, 2);
          continue;
        }
        if (next.writtenTone === 1 || next.writtenTone === 2 || next.writtenTone === 3) {
          cur.expectedTone = 4;
          cur.sandhiApplied = true;
          cur.spokenPinyin = applyToneMarkToPinyin(cur.parsed.base, 4);
          continue;
        }
      }
    }
  }

  // Rule 3: Consecutive Tone 3 sandhi (right-to-left: 3+3 -> 2+3)
  for (let i = n - 2; i >= 0; i -= 1) {
    if (items[i].expectedTone === 3 && items[i + 1].expectedTone === 3) {
      items[i].expectedTone = 2;
      items[i].sandhiApplied = true;
      items[i].spokenPinyin = applyToneMarkToPinyin(items[i].parsed.base, 2);
    }
  }

  return items;
}

// ============================================================================
// 2. PROBABILISTIC YIN (pYIN-STYLE VITERBI) F0 PITCH TRACKER
// ============================================================================

interface FrameFeatures {
  f0Hz: Float32Array;
  rmsEnv: Float32Array;
  zcrEnv: Float32Array;
  hopSec: number;
  frameCount: number;
}

interface PitchCandidate {
  f0: number; // 0 = unvoiced
  cost: number; // lower = better emission fit
}

function extractPyinFrameFeatures(
  pcm: Float32Array,
  sampleRate: number,
): FrameFeatures {
  const frameSize = 512; // 32 ms at 16 kHz
  const hopSize = 160; // 10 ms at 16 kHz
  const hopSec = hopSize / sampleRate;
  const frameCount = Math.max(
    1,
    Math.floor((pcm.length - frameSize) / hopSize) + 1,
  );

  const rmsEnv = new Float32Array(frameCount);
  const zcrEnv = new Float32Array(frameCount);
  const f0Hz = new Float32Array(frameCount);

  if (pcm.length < frameSize) {
    return { f0Hz, rmsEnv, zcrEnv, hopSec, frameCount };
  }

  // Compute global RMS & ZCR first to establish adaptive speech energy floor
  let maxRms = 0;
  for (let f = 0; f < frameCount; f += 1) {
    const start = f * hopSize;
    let sumSq = 0;
    let zc = 0;
    let prev = pcm[start];
    for (let i = 0; i < frameSize; i += 1) {
      const s = pcm[start + i];
      sumSq += s * s;
      if ((s >= 0 && prev < 0) || (s < 0 && prev >= 0)) zc += 1;
      prev = s;
    }
    const rms = Math.sqrt(sumSq / frameSize);
    rmsEnv[f] = rms;
    zcrEnv[f] = zc / frameSize;
    if (rms > maxRms) maxRms = rms;
  }

  const voicedRmsFloor = Math.max(0.012, maxRms * 0.065);
  const tauMin = Math.max(20, Math.floor(sampleRate / 460)); // ~460 Hz upper bound
  const tauMax = Math.min(Math.floor(frameSize / 2) - 2, Math.floor(sampleRate / 75)); // ~75 Hz lower bound
  const yinLen = tauMax + 2;
  const diff = new Float32Array(yinLen);
  const cmndf = new Float32Array(yinLen);

  // Extract multi-candidate pYIN states per frame
  const candidatesPerFrame: PitchCandidate[][] = new Array(frameCount);

  for (let f = 0; f < frameCount; f += 1) {
    if (rmsEnv[f] < voicedRmsFloor || zcrEnv[f] > 0.34) {
      candidatesPerFrame[f] = [{ f0: 0, cost: 0 }];
      continue;
    }

    const start = f * hopSize;
    const halfWin = tauMax;
    diff[0] = 0;
    cmndf[0] = 1;
    let runningSum = 0;

    for (let tau = 1; tau <= tauMax; tau += 1) {
      let sum = 0;
      for (let j = 0; j < halfWin; j += 1) {
        const delta = pcm[start + j] - pcm[start + j + tau];
        sum += delta * delta;
      }
      diff[tau] = sum;
      runningSum += sum;
      cmndf[tau] = runningSum > 1e-12 ? (sum * tau) / runningSum : 1;
    }

    // Collect local minima candidates (pYIN probabilistic multi-hypothesis)
    const frameCands: PitchCandidate[] = [];
    for (let tau = tauMin + 1; tau < tauMax; tau += 1) {
      const val = cmndf[tau];
      if (val < 0.38 && val <= cmndf[tau - 1] && val <= cmndf[tau + 1]) {
        // Parabolic sub-sample interpolation
        const s0 = cmndf[tau - 1];
        const s1 = val;
        const s2 = cmndf[tau + 1];
        const denom = s0 - 2 * s1 + s2;
        const shift = Math.abs(denom) > 1e-9 ? Math.max(-0.5, Math.min(0.5, 0.5 * (s0 - s2) / denom)) : 0;
        const refinedTau = tau + shift;
        const freq = sampleRate / refinedTau;
        if (freq >= 75 && freq <= 460) {
          frameCands.push({ f0: freq, cost: val * 2.2 });
        }
      }
    }

    // Keep top 4 strongest candidates by lowest CMNDF
    frameCands.sort((a, b) => a.cost - b.cost);
    if (frameCands.length > 4) frameCands.length = 4;

    // Always include unvoiced hypothesis; cost scales inversely with best voiced confidence
    const bestVoicedCost = frameCands.length > 0 ? frameCands[0].cost : 2.0;
    const unvoicedCost = bestVoicedCost < 0.25 ? 0.65 : bestVoicedCost < 0.5 ? 0.45 : 0.15;
    frameCands.push({ f0: 0, cost: unvoicedCost });
    candidatesPerFrame[f] = frameCands;
  }

  // Viterbi dynamic programming for octave-jump-free smooth pitch contour
  let prevDp = candidatesPerFrame[0].map((c) => c.cost);
  const backptr: Int8Array[] = new Array(frameCount);
  backptr[0] = new Int8Array(candidatesPerFrame[0].length);

  for (let f = 1; f < frameCount; f += 1) {
    const curCands = candidatesPerFrame[f];
    const prevCands = candidatesPerFrame[f - 1];
    const curDp = new Array<number>(curCands.length);
    const bp = new Int8Array(curCands.length);

    for (let j = 0; j < curCands.length; j += 1) {
      const cur = curCands[j];
      let bestTotal = Infinity;
      let bestPrev = 0;

      for (let i = 0; i < prevCands.length; i += 1) {
        const prev = prevCands[i];
        let trans = 0;
        if (cur.f0 === 0 && prev.f0 === 0) {
          trans = 0;
        } else if (cur.f0 === 0 || prev.f0 === 0) {
          trans = 0.28; // voiced <-> unvoiced switch penalty
        } else {
          const stDiff = Math.abs(12 * Math.log2(cur.f0 / prev.f0));
          // Smooth within 3 semitones/10ms, steep penalty on octave jumps (>7 st)
          trans = stDiff <= 3.0 ? stDiff * 0.12 : 0.36 + (stDiff - 3.0) * 0.55;
        }
        const total = prevDp[i] + trans + cur.cost;
        if (total < bestTotal) {
          bestTotal = total;
          bestPrev = i;
        }
      }
      curDp[j] = bestTotal;
      bp[j] = bestPrev;
    }

    prevDp = curDp;
    backptr[f] = bp;
  }

  // Backtrack best Viterbi sequence
  let bestIdx = 0;
  let bestFinal = Infinity;
  for (let j = 0; j < prevDp.length; j += 1) {
    if (prevDp[j] < bestFinal) {
      bestFinal = prevDp[j];
      bestIdx = j;
    }
  }
  for (let f = frameCount - 1; f >= 0; f -= 1) {
    f0Hz[f] = candidatesPerFrame[f][bestIdx].f0;
    bestIdx = backptr[f][bestIdx];
  }

  // 3-point median filter on voiced regions + strip isolated 1-2 frame glitches
  const smoothed = new Float32Array(f0Hz);
  for (let f = 1; f < frameCount - 1; f += 1) {
    const a = f0Hz[f - 1];
    const b = f0Hz[f];
    const c = f0Hz[f + 1];
    if (b > 0 && a === 0 && c === 0) {
      smoothed[f] = 0;
    } else if (a > 0 && b > 0 && c > 0) {
      const arr = [a, b, c].sort((x, y) => x - y);
      smoothed[f] = arr[1];
    }
  }

  return { f0Hz: smoothed, rmsEnv, zcrEnv, hopSec, frameCount };
}

// ============================================================================
// 3. RADIX-2 FFT FOR FRICATIVE / RETROFLEX SPECTRAL CENTROID & ASPIRATION
// ============================================================================

function computeSpectrumMagnitude(frame: Float32Array): Float32Array {
  const N = 512;
  const re = new Float32Array(N);
  const im = new Float32Array(N);
  const len = Math.min(N, frame.length);

  // Hann window
  for (let i = 0; i < len; i += 1) {
    const w = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (len - 1 || 1)));
    re[i] = frame[i] * w;
  }

  // Bit-reversal permutation
  let j = 0;
  for (let i = 1; i < N; i += 1) {
    let bit = N >> 1;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
    }
  }

  // Iterative Cooley-Tukey FFT
  for (let size = 2; size <= N; size <<= 1) {
    const half = size >> 1;
    const angleStep = (-2 * Math.PI) / size;
    for (let i = 0; i < N; i += size) {
      for (let k = 0; k < half; k += 1) {
        const ang = angleStep * k;
        const wr = Math.cos(ang);
        const wi = Math.sin(ang);
        const ur = re[i + k];
        const ui = im[i + k];
        const vr = re[i + k + half] * wr - im[i + k + half] * wi;
        const vi = re[i + k + half] * wi + im[i + k + half] * wr;
        re[i + k] = ur + vr;
        im[i + k] = ui + vi;
        re[i + k + half] = ur - vr;
        im[i + k + half] = ui - vi;
      }
    }
  }

  const mag = new Float32Array(N / 2);
  for (let k = 0; k < N / 2; k += 1) {
    mag[k] = Math.hypot(re[k], im[k]);
  }
  return mag;
}

function measureOnsetSpectralMetrics(
  pcm: Float32Array,
  sampleRate: number,
  startSec: number,
  onsetEndSec: number,
): { centroidHz: number | null; highFreqRatio: number } {
  const s0 = Math.max(0, Math.floor(startSec * sampleRate));
  const s1 = Math.min(pcm.length, Math.floor(onsetEndSec * sampleRate));
  const span = s1 - s0;
  if (span < 120) return { centroidHz: null, highFreqRatio: 0 };

  const winLen = Math.min(512, span);
  const center = s0 + Math.floor((span - winLen) / 2);
  const slice = pcm.subarray(center, center + winLen);
  const mag = computeSpectrumMagnitude(slice);

  const binHz = sampleRate / 512;
  let num = 0;
  let den = 0;
  let hiEnergy = 0;
  let totalEnergy = 0;

  for (let k = 1; k < mag.length; k += 1) {
    const hz = k * binHz;
    const power = mag[k] * mag[k];
    totalEnergy += power;
    if (hz >= 2400 && hz <= 7400) {
      hiEnergy += power;
    }
    if (hz >= 800 && hz <= 7400) {
      num += hz * power;
      den += power;
    }
  }

  if (den < 1e-10) return { centroidHz: null, highFreqRatio: 0 };
  return {
    centroidHz: Math.round(num / den),
    highFreqRatio: totalEnergy > 1e-10 ? hiEnergy / totalEnergy : 0,
  };
}

// ============================================================================
// 4. PER-SYLLABLE FORCED ALIGNMENT (CTC ANCHORS + ACOUSTIC ENERGY VALLEY DP)
// ============================================================================

interface SyllableSpan {
  startF: number;
  endF: number;
  onsetEndF: number;
}

function alignSyllablesForced(
  expectedChars: string[],
  alignedCjkTokens: SpeechAlignedToken[],
  features: FrameFeatures,
  asrTokens?: string[],
  asrTimestamps?: number[],
): { spans: SyllableSpan[]; mode: 'ctc-forced' | 'acoustic-dp' } {
  const n = expectedChars.length;
  const { f0Hz, rmsEnv, hopSec, frameCount } = features;
  if (n === 0) return { spans: [], mode: 'acoustic-dp' };

  // Find active speech window [activeStartF, activeEndF]
  let peakRms = 0;
  for (let f = 0; f < frameCount; f += 1) {
    if (rmsEnv[f] > peakRms) peakRms = rmsEnv[f];
  }
  const speechThresh = Math.max(0.01, peakRms * 0.08);
  let activeStartF = 0;
  while (activeStartF < frameCount - 1 && rmsEnv[activeStartF] < speechThresh && f0Hz[activeStartF] === 0) {
    activeStartF += 1;
  }
  let activeEndF = frameCount - 1;
  while (activeEndF > activeStartF + 1 && rmsEnv[activeEndF] < speechThresh && f0Hz[activeEndF] === 0) {
    activeEndF -= 1;
  }
  activeStartF = Math.max(0, activeStartF - 2);
  activeEndF = Math.min(frameCount - 1, activeEndF + 2);

  // Extract CJK-only ASR timestamps in spoken order
  const spokenTimestamps: number[] = [];
  if (asrTokens && asrTimestamps && asrTokens.length === asrTimestamps.length) {
    for (let i = 0; i < asrTokens.length; i += 1) {
      const cjk = extractCjkChars(normalizeSimplifiedChinese(asrTokens[i]));
      for (let k = 0; k < cjk.length; k += 1) {
        spokenTimestamps.push(asrTimestamps[i]);
      }
    }
  }

  // Map ASR timestamps onto expected target indices using the ASR alignment result
  const anchorFrames: (number | null)[] = new Array(n).fill(null);
  let spkCursor = 0;
  let anchoredCount = 0;

  if (spokenTimestamps.length > 0) {
    for (let i = 0; i < n; i += 1) {
      const tok = alignedCjkTokens[i];
      if (!tok || tok.status === 'missing') continue;
      if (spkCursor < spokenTimestamps.length) {
        const frameIdx = Math.max(
          activeStartF,
          Math.min(activeEndF, Math.round(spokenTimestamps[spkCursor] / hopSec)),
        );
        anchorFrames[i] = frameIdx;
        anchoredCount += 1;
        spkCursor += 1;
      }
    }
  }

  // Smooth RMS envelope for valley snapping (5-frame moving average)
  const smoothRms = new Float32Array(frameCount);
  for (let f = 0; f < frameCount; f += 1) {
    let sum = 0;
    let cnt = 0;
    for (let d = -2; d <= 2; d += 1) {
      const idx = f + d;
      if (idx >= 0 && idx < frameCount) {
        sum += rmsEnv[idx];
        cnt += 1;
      }
    }
    smoothRms[f] = sum / cnt;
  }

  const snapToValley = (approxF: number, minF: number, maxF: number): number => {
    const lo = Math.max(minF, approxF - 6);
    const hi = Math.min(maxF, approxF + 6);
    let bestF = Math.max(minF, Math.min(maxF, approxF));
    let bestVal = Infinity;
    for (let f = lo; f <= hi; f += 1) {
      // Slightly prefer unvoiced valleys between syllables
      const score = smoothRms[f] * (f0Hz[f] === 0 ? 0.78 : 1.0);
      if (score < bestVal) {
        bestVal = score;
        bestF = f;
      }
    }
    return bestF;
  };

  let boundaries: number[];
  let mode: 'ctc-forced' | 'acoustic-dp';

  if (anchoredCount >= Math.max(1, Math.ceil(n * 0.5)) && n > 1) {
    mode = 'ctc-forced';
    // Fill missing anchors via linear interpolation between nearest valid anchors
    const filled = new Float64Array(n);
    for (let i = 0; i < n; i += 1) {
      if (anchorFrames[i] !== null) {
        filled[i] = anchorFrames[i] as number;
      } else {
        let prevIdx = i - 1;
        while (prevIdx >= 0 && anchorFrames[prevIdx] === null) prevIdx -= 1;
        let nextIdx = i + 1;
        while (nextIdx < n && anchorFrames[nextIdx] === null) nextIdx += 1;

        const leftF = prevIdx >= 0 ? (anchorFrames[prevIdx] as number) : activeStartF;
        const rightF = nextIdx < n ? (anchorFrames[nextIdx] as number) : activeEndF;
        const leftPos = prevIdx >= 0 ? prevIdx : -0.5;
        const rightPos = nextIdx < n ? nextIdx : n - 0.5;
        const t = (i - leftPos) / Math.max(1, rightPos - leftPos);
        filled[i] = leftF + t * (rightF - leftF);
      }
    }

    // Ensure strict monotonic order
    for (let i = 1; i < n; i += 1) {
      if (filled[i] <= filled[i - 1] + 2) {
        filled[i] = filled[i - 1] + 2;
      }
    }

    // Build syllable boundary array of length n + 1
    boundaries = new Array<number>(n + 1);
    boundaries[0] = activeStartF;
    boundaries[n] = activeEndF;
    for (let i = 1; i < n; i += 1) {
      // Note: SenseVoice CTC timestamps usually fire slightly after syllable onset/peak,
      // so the boundary between syllable (i-1) and i sits slightly before filled[i]
      const midApprox = Math.round(filled[i - 1] * 0.35 + filled[i] * 0.65);
      const minB = boundaries[i - 1] + 4;
      const maxB = Math.max(minB, activeEndF - (n - i) * 4);
      boundaries[i] = snapToValley(midApprox, minB, maxB);
    }
  } else {
    // Acoustic Energy-Valley DP Forced Alignment (works for Paraformer-zh & 1-char words!)
    mode = 'acoustic-dp';
    const totalF = Math.max(n * 4, activeEndF - activeStartF);
    const avgDur = totalF / n;
    boundaries = new Array<number>(n + 1);
    boundaries[0] = activeStartF;
    boundaries[n] = activeEndF;

    if (n > 1) {
      // DP over candidate cut frames for each boundary k = 1..n-1
      // Each boundary k searches around expected monotonic position ±45% of avgDur
      const searchRad = Math.max(8, Math.round(avgDur * 0.45));
      for (let k = 1; k < n; k += 1) {
        const expectedB = Math.round(activeStartF + k * avgDur);
        const minB = boundaries[k - 1] + Math.max(4, Math.round(avgDur * 0.35));
        const maxB = Math.min(
          activeEndF - (n - k) * 4,
          expectedB + searchRad,
        );
        const lo = Math.max(minB, expectedB - searchRad);
        const hi = Math.max(lo, maxB);

        let bestF = Math.max(lo, Math.min(hi, expectedB));
        let bestCost = Infinity;
        for (let f = lo; f <= hi; f += 1) {
          const normEnergy = peakRms > 1e-6 ? smoothRms[f] / peakRms : 0;
          const voicedPenalty = f0Hz[f] > 0 ? 0.28 : 0;
          const distPenalty = (Math.abs(f - expectedB) / Math.max(8, avgDur)) * 0.32;
          const cost = normEnergy + voicedPenalty + distPenalty;
          if (cost < bestCost) {
            bestCost = cost;
            bestF = f;
          }
        }
        boundaries[k] = bestF;
      }
    }
  }

  // Refine each syllable's onsetEndF (consonant -> voiced vowel transition)
  const spans: SyllableSpan[] = [];
  for (let i = 0; i < n; i += 1) {
    const startF = Math.max(0, Math.min(frameCount - 1, boundaries[i]));
    const endF = Math.max(startF + 1, Math.min(frameCount - 1, boundaries[i + 1]));

    // Locate first sustained voiced frame (>=2 consecutive frames with F0 > 0)
    let onsetEndF = startF;
    let foundVoiced = false;
    for (let f = startF; f < endF - 1; f += 1) {
      if (f0Hz[f] > 0 && f0Hz[f + 1] > 0) {
        onsetEndF = f;
        foundVoiced = true;
        break;
      }
    }
    if (!foundVoiced) {
      onsetEndF = Math.min(endF, startF + Math.floor((endF - startF) * 0.35));
    }

    spans.push({ startF, endF, onsetEndF });
  }

  return { spans, mode };
}

// ============================================================================
// 5. CHAO 5-LEVEL TONE CONTOUR CLASSIFIER (F0 -> 4 TONES + NEUTRAL)
// ============================================================================

function getIdealToneCurve(tone: MandarinTone, isBeforeAnotherSyllable: boolean): number[] {
  switch (tone) {
    case 1: // 55 High level
      return [4.5, 4.5, 4.5, 4.5, 4.5, 4.5, 4.5, 4.5, 4.5];
    case 2: // 35 Rising
      return [2.7, 2.8, 3.0, 3.3, 3.6, 3.9, 4.2, 4.5, 4.7];
    case 3: // 214 Dipping (or 21 half-third before another syllable in natural Mandarin!)
      return isBeforeAnotherSyllable
        ? [2.5, 2.2, 1.9, 1.6, 1.4, 1.3, 1.3, 1.4, 1.5]
        : [2.4, 2.0, 1.6, 1.3, 1.2, 1.4, 1.8, 2.3, 2.8];
    case 4: // 51 Sharp falling
      return [4.8, 4.5, 4.1, 3.6, 3.0, 2.4, 1.9, 1.5, 1.2];
    case 5: // Neutral
    default:
      return [2.8, 2.7, 2.6, 2.5, 2.5, 2.4, 2.4, 2.3, 2.3];
  }
}

function resampleArray(values: number[], targetLen: number): number[] {
  if (values.length === 0) return [];
  if (values.length === 1) return new Array<number>(targetLen).fill(values[0]);
  const out = new Array<number>(targetLen);
  for (let i = 0; i < targetLen; i += 1) {
    const pos = (i / (targetLen - 1)) * (values.length - 1);
    const lo = Math.floor(pos);
    const hi = Math.min(values.length - 1, lo + 1);
    const frac = pos - lo;
    out[i] = values[lo] * (1 - frac) + values[hi] * frac;
  }
  return out;
}

interface ToneEvalResult {
  f0ToneScore: number | null; // null if syllable was unvoiced/too short for F0
  detectedTone: MandarinTone | null;
  pitchPoints: number[];
  meanF0Hz: number;
  slope: number;
  meanLevel: number;
}

function analyzeSyllableToneF0(
  f0Hz: Float32Array,
  span: SyllableSpan,
  expectedTone: MandarinTone,
  isBeforeAnotherSyllable: boolean,
  speakerLowSt: number,
  speakerSpanSt: number,
): ToneEvalResult {
  // Extract voiced F0 frames inside the vowel core [onsetEndF .. endF]
  const rawVoiced: number[] = [];
  for (let f = span.onsetEndF; f <= span.endF; f += 1) {
    if (f0Hz[f] > 0) rawVoiced.push(f0Hz[f]);
  }
  // Fallback to full span if onsetEndF trimmed too much
  if (rawVoiced.length < 4) {
    rawVoiced.length = 0;
    for (let f = span.startF; f <= span.endF; f += 1) {
      if (f0Hz[f] > 0) rawVoiced.push(f0Hz[f]);
    }
  }

  if (rawVoiced.length < 4) {
    return {
      f0ToneScore: null,
      detectedTone: null,
      pitchPoints: [],
      meanF0Hz: 0,
      slope: 0,
      meanLevel: 3,
    };
  }

  // Trim 10% leading/trailing micro-prosodic consonant perturbations if enough frames
  const trim = rawVoiced.length >= 10 ? Math.floor(rawVoiced.length * 0.1) : 0;
  const coreHz = rawVoiced.slice(trim, rawVoiced.length - trim);

  const meanF0Hz = Math.round(
    coreHz.reduce((acc, v) => acc + v, 0) / coreHz.length,
  );

  // Convert Hz -> semitones -> Chao 5-level scale [1.0 .. 5.0]
  const chaoRaw = coreHz.map((hz) => {
    const st = 12 * Math.log2(hz / 100);
    const norm = (st - speakerLowSt) / speakerSpanSt; // 0..1
    return Math.max(1.0, Math.min(5.0, 1.0 + norm * 4.0));
  });

  const pitchPoints = resampleArray(chaoRaw, 9).map(
    (v) => Math.round(v * 100) / 100,
  );

  const startLevel = (pitchPoints[0] + pitchPoints[1]) / 2;
  const midLevel = (pitchPoints[3] + pitchPoints[4] + pitchPoints[5]) / 3;
  const endLevel = (pitchPoints[7] + pitchPoints[8]) / 2;
  const meanLevel = pitchPoints.reduce((a, b) => a + b, 0) / pitchPoints.length;
  const minLevel = Math.min(...pitchPoints);
  const maxLevel = Math.max(...pitchPoints);
  const delta = endLevel - startLevel;
  const range = maxLevel - minLevel;
  const dipDepth = Math.min(startLevel, endLevel) - minLevel;
  const secondHalfDelta = endLevel - midLevel;

  // Score each of the 4 canonical Mandarin tones (0..100)
  const scoreTone1 = (() => {
    // High & flat: high meanLevel (>=3.4), small delta, small range
    const heightScore = meanLevel >= 3.6 ? 100 : Math.max(25, 100 - (3.6 - meanLevel) * 32);
    const flatScore = range <= 0.85 ? 100 : Math.max(20, 100 - (range - 0.85) * 42);
    const slopePenalty = Math.abs(delta) > 0.7 ? (Math.abs(delta) - 0.7) * 28 : 0;
    return Math.max(15, Math.min(100, Math.round(heightScore * 0.45 + flatScore * 0.55 - slopePenalty)));
  })();

  const scoreTone2 = (() => {
    // Rising: clear positive delta or strong second-half rise, ending relatively high
    const riseAmount = Math.max(delta, secondHalfDelta * 1.15);
    const riseScore =
      riseAmount >= 1.15
        ? 100
        : riseAmount >= 0.35
          ? 65 + ((riseAmount - 0.35) / 0.8) * 35
          : Math.max(15, 50 + riseAmount * 30);
    const endScore = endLevel >= 3.5 ? 100 : Math.max(30, 100 - (3.5 - endLevel) * 28);
    const fallPenalty = delta < -0.5 ? Math.min(45, Math.abs(delta) * 35) : 0;
    return Math.max(15, Math.min(100, Math.round(riseScore * 0.65 + endScore * 0.35 - fallPenalty)));
  })();

  const scoreTone3 = (() => {
    // Low / Dipping (supports both full 214 and natural half-third 21!)
    const lowScore = minLevel <= 2.0 ? 100 : Math.max(20, 100 - (minLevel - 2.0) * 35);
    const dipBonus = dipDepth >= 0.35 ? 15 : 0;
    const halfThirdOk =
      isBeforeAnotherSyllable && meanLevel <= 2.6 && delta <= 0.3 ? 12 : 0;
    const highPenalty = meanLevel > 3.5 ? (meanLevel - 3.5) * 38 : 0;
    return Math.max(
      15,
      Math.min(100, Math.round(lowScore * 0.8 + dipBonus + halfThirdOk - highPenalty + 12)),
    );
  })();

  const scoreTone4 = (() => {
    // Sharp falling: strong negative delta (startLevel - endLevel >= 1.2)
    const drop = startLevel - endLevel;
    const dropScore =
      drop >= 1.35
        ? 100
        : drop >= 0.45
          ? 62 + ((drop - 0.45) / 0.9) * 38
          : Math.max(15, 48 + drop * 32);
    const startScore = startLevel >= 3.4 ? 100 : Math.max(35, 100 - (3.4 - startLevel) * 26);
    const risePenalty = delta > 0.45 ? Math.min(45, delta * 35) : 0;
    return Math.max(15, Math.min(100, Math.round(dropScore * 0.68 + startScore * 0.32 - risePenalty)));
  })();

  const scoreTone5 = (() => {
    // Neutral tone: moderate range, unstressed (not extreme high-flat or extreme fall)
    return range <= 1.8 ? 92 : Math.max(60, Math.round(92 - (range - 1.8) * 18));
  })();

  const scores: Record<MandarinTone, number> = {
    1: scoreTone1,
    2: scoreTone2,
    3: scoreTone3,
    4: scoreTone4,
    5: scoreTone5,
  };

  // Detect most likely spoken tone among 1..4
  let detectedTone: MandarinTone = 1;
  let bestT = -1;
  for (const t of [1, 2, 3, 4] as const) {
    if (scores[t] > bestT) {
      bestT = scores[t];
      detectedTone = t;
    }
  }
  if (expectedTone === 5 && scores[5] >= 80) {
    detectedTone = 5;
  }

  return {
    f0ToneScore: scores[expectedTone],
    detectedTone,
    pitchPoints,
    meanF0Hz,
    slope: delta,
    meanLevel,
  };
}

// ============================================================================
// 6. PHONEME (INITIAL / ASPIRATION / SIBILANT / FINAL) DIAGNOSTIC ENGINE
// ============================================================================

const TONE_NAMES_VI: Record<MandarinTone, string> = {
  1: 'Thanh 1 (55 · cao phẳng)',
  2: 'Thanh 2 (35 · đi lên)',
  3: 'Thanh 3 (214 · trầm võng)',
  4: 'Thanh 4 (51 · rơi mạnh)',
  5: 'Thanh nhẹ',
};

function getToneCoachingTip(expected: MandarinTone, detected: MandarinTone | null): string {
  switch (expected) {
    case 1:
      return detected === 4
        ? 'Giữ cao độ ổn định ở mức cao (55), tránh hạ giọng ở cuối âm.'
        : 'Đẩy cao độ lên cao và giữ thẳng đều như hát một nốt cao (55).';
    case 2:
      return 'Kéo giọng đi lên dứt khoát từ trung bình lên cao (35), giống âm sắc hỏi ngạc nhiên.';
    case 3:
      return 'Hạ giọng xuống trầm thấp nhất (214) — trong cụm từ chỉ cần hạ trầm gọn nửa thanh 3 (21).';
    case 4:
      return 'Khởi đầu thật cao rồi rơi mạnh, ngắn và dứt khoát xuống thấp (51).';
    default:
      return 'Đọc ngắn, nhẹ và thả lỏng hơi, không nhấn mạnh cao độ.';
  }
}

function measureConsonantVotMs(
  rmsEnv: Float32Array,
  zcrEnv: Float32Array,
  span: SyllableSpan,
  hopSec: number,
): number {
  let peakRms = 0;
  for (let f = span.startF; f <= span.endF; f += 1) {
    if (rmsEnv[f] > peakRms) peakRms = rmsEnv[f];
  }
  const burstThresh = Math.max(0.008, peakRms * 0.08);
  let burstF = span.startF;
  for (let f = span.startF; f < span.onsetEndF; f += 1) {
    if (rmsEnv[f] >= burstThresh || zcrEnv[f] >= 0.22) {
      burstF = f;
      break;
    }
  }
  return Math.max(0, Math.round((span.onsetEndF - burstF) * hopSec * 1000));
}

function isNasalConfusion(a: string, b: string): boolean {
  const pairs = [
    ['an', 'ang'],
    ['en', 'eng'],
    ['in', 'ing'],
    ['ian', 'iang'],
    ['uan', 'uang'],
  ];
  return pairs.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
}

function isRoundedUConfusion(a: string, b: string): boolean {
  const hasA = a.includes('ü');
  const hasB = b.includes('ü');
  if (hasA === hasB) return false;
  return a.replace(/ü/g, 'u') === b.replace(/ü/g, 'u');
}

// ============================================================================
// 7. MAIN ENTRY: COMBINED ASR + pYIN F0 + FORCED ALIGNMENT + PHONEME ENGINE
// ============================================================================

export function analyzePronunciation(
  input: PronunciationAnalysisInput,
): PronunciationReport {
  const {
    expectedText,
    expectedPinyin,
    pcm,
    sampleRate,
    asrScore,
    asrTokens,
    asrTimestamps,
  } = input;

  const expectedNorm = normalizeSimplifiedChinese(expectedText);
  const expectedChars = extractCjkChars(expectedNorm);
  const n = expectedChars.length;

  // Filter non-punctuation tokens from ASR alignment (1:1 with expectedChars)
  const alignedCjk = asrScore.tokens.filter((t) => t.status !== 'punctuation');

  if (n === 0 || pcm.length < 512) {
    return {
      overallScore: asrScore.accuracy,
      toneScore: asrScore.accuracy,
      initialScore: asrScore.accuracy,
      finalScore: asrScore.accuracy,
      completenessScore: asrScore.completion,
      fluencyScore: 100,
      alignmentMode: 'acoustic-dp',
      speakerF0Hz: { min: 0, max: 0, median: 0 },
      syllables: [],
      topIssues: [],
    };
  }

  // 1. Resolve target Pinyin & apply Mandarin Tone Sandhi
  const targets = resolvePromptSyllablesWithSandhi(expectedChars, expectedPinyin);

  // 2. Extract pYIN F0 pitch track + energy/ZCR envelope
  const features = extractPyinFrameFeatures(pcm, sampleRate);

  // 3. Compute speaker-normalized F0 baseline in semitones (robust P10..P90)
  const allVoicedHz: number[] = [];
  for (let f = 0; f < features.frameCount; f += 1) {
    if (features.f0Hz[f] > 0) allVoicedHz.push(features.f0Hz[f]);
  }
  allVoicedHz.sort((a, b) => a - b);

  let speakerMinHz = 120;
  let speakerMaxHz = 260;
  let speakerMedHz = 180;
  let speakerLowSt = 12 * Math.log2(130 / 100);
  let speakerSpanSt = 9.0;

  if (allVoicedHz.length >= 6) {
    const p10 = allVoicedHz[Math.floor(allVoicedHz.length * 0.1)];
    const p50 = allVoicedHz[Math.floor(allVoicedHz.length * 0.5)];
    const p90 = allVoicedHz[Math.min(allVoicedHz.length - 1, Math.floor(allVoicedHz.length * 0.9))];
    speakerMinHz = Math.round(p10);
    speakerMaxHz = Math.round(p90);
    speakerMedHz = Math.round(p50);

    const lowSt = 12 * Math.log2(p10 / 100);
    const highSt = 12 * Math.log2(p90 / 100);
    const medSt = 12 * Math.log2(p50 / 100);
    // Keep minimum 7.5 semitone span so single-tone words don't stretch micro-jitter into fake slopes
    speakerSpanSt = Math.max(7.5, Math.min(18, highSt - lowSt + 1.2));
    speakerLowSt =
      highSt - lowSt < 7.0
        ? medSt - speakerSpanSt * 0.55
        : lowSt - 0.6;
  }

  // 4. Forced syllable alignment (CTC anchors + acoustic energy-valley DP)
  const { spans, mode: alignmentMode } = alignSyllablesForced(
    expectedChars,
    alignedCjk,
    features,
    asrTokens,
    asrTimestamps,
  );

  // 5. Evaluate every target syllable across F0 tone + initial/VOT/FFT + final
  const syllables: SyllablePronunciationDetail[] = [];
  const issueMap = new Map<
    PronunciationIssueKind,
    { title: string; tip: string; chars: Set<string>; count: number }
  >();

  const recordSummaryIssue = (
    kind: PronunciationIssueKind,
    title: string,
    tip: string,
    char: string,
  ) => {
    const existing = issueMap.get(kind);
    if (existing) {
      existing.chars.add(char);
      existing.count += 1;
    } else {
      issueMap.set(kind, { title, tip, chars: new Set([char]), count: 1 });
    }
  };

  let sumTone = 0;
  let sumInitial = 0;
  let sumFinal = 0;

  for (let i = 0; i < n; i += 1) {
    const tgt = targets[i];
    const tok = alignedCjk[i];
    const span = spans[i] ?? { startF: 0, endF: 1, onsetEndF: 0 };
    const startSec = Math.round(span.startF * features.hopSec * 1000) / 1000;
    const endSec = Math.round(span.endF * features.hopSec * 1000) / 1000;
    const onsetEndSec = Math.round(span.onsetEndF * features.hopSec * 1000) / 1000;
    const isBeforeAnother = i < n - 1;
    const idealCurve = getIdealToneCurve(tgt.expectedTone, isBeforeAnother);

    const issues: PronunciationIssue[] = [];

    if (!tok || tok.status === 'missing') {
      issues.push({
        kind: 'missing',
        severity: 'error',
        label: 'Chưa đọc chữ này',
        tip: `Bổ sung âm "${tgt.spokenPinyin}" khi đọc lại.`,
      });
      recordSummaryIssue(
        'missing',
        'Bỏ sót âm tiết',
        'Đọc chậm rãi, rõ ràng từng chữ để không bị nuốt âm tiết.',
        tgt.char,
      );
      syllables.push({
        index: i,
        char: tgt.char,
        writtenPinyin: tgt.writtenPinyin,
        spokenPinyin: tgt.spokenPinyin,
        initial: tgt.parsed.initial,
        final: tgt.parsed.final,
        writtenTone: tgt.writtenTone,
        expectedTone: tgt.expectedTone,
        sandhiApplied: tgt.sandhiApplied,
        detectedTone: null,
        startSec,
        endSec,
        onsetEndSec,
        overallScore: 0,
        toneScore: 0,
        initialScore: 0,
        finalScore: 0,
        pitchPoints: [],
        idealCurve,
        meanF0Hz: 0,
        votMs: null,
        fricativeCentroidHz: null,
        issues,
      });
      continue;
    }

    const heardPinyinStr =
      tok.heardPinyin || (tok.heard ? lookupCharPrimaryPinyin(tok.heard) : '');
    const heardParsed = heardPinyinStr ? parsePinyinSyllable(heardPinyinStr) : null;
    const asrExactOrHomo = tok.status === 'correct' || tok.status === 'homophone';
    const asrToneMismatch = tok.status === 'tone-mismatch';

    // --- A) F0 Pitch & Tone Assessment ---
    const toneEval = analyzeSyllableToneF0(
      features.f0Hz,
      span,
      tgt.expectedTone,
      isBeforeAnother,
      speakerLowSt,
      speakerSpanSt,
    );

    let toneScore: number;
    if (asrToneMismatch) {
      // ASR clearly heard same syllable with a different tone -> fuse with F0
      toneScore =
        toneEval.f0ToneScore !== null
          ? Math.round(toneEval.f0ToneScore * 0.55 + 32 * 0.45)
          : 40;
      const tip = getToneCoachingTip(tgt.expectedTone, toneEval.detectedTone);
      issues.push({
        kind: 'tone',
        severity: 'error',
        label: `Lệch thanh điệu (${tgt.spokenPinyin} ≠ ${heardPinyinStr || tok.heard})`,
        tip,
      });
      recordSummaryIssue('tone', 'Lệch thanh điệu (F0)', tip, tgt.char);
    } else if (asrExactOrHomo) {
      if (toneEval.f0ToneScore !== null) {
        // Commercial-grade check: even if ASR auto-corrected from context, F0 catches wrong pitch!
        if (toneEval.f0ToneScore >= 68) {
          toneScore = Math.round(toneEval.f0ToneScore * 0.65 + 100 * 0.35);
        } else {
          // Strong F0 contour mismatch despite ASR context match!
          toneScore =
            toneEval.f0ToneScore < 55
              ? Math.round(toneEval.f0ToneScore * 0.82 + 40 * 0.18)
              : Math.round(toneEval.f0ToneScore * 0.72 + 75 * 0.28);
          const tip = getToneCoachingTip(tgt.expectedTone, toneEval.detectedTone);
          issues.push({
            kind: 'tone',
            severity: toneEval.f0ToneScore < 50 ? 'error' : 'warn',
            label: `Đường cao độ F0 chưa đúng ${TONE_NAMES_VI[tgt.expectedTone]}`,
            tip,
          });
          recordSummaryIssue('tone', 'Đường cao độ thanh điệu (F0) chưa rõ', tip, tgt.char);
        }
      } else {
        toneScore = 88;
      }
    } else {
      // Substituted syllable: check if at least the F0 tone matched
      toneScore =
        toneEval.f0ToneScore !== null
          ? Math.round(toneEval.f0ToneScore * 0.65 + 35 * 0.35)
          : 45;
      if (toneScore < 65) {
        const tip = getToneCoachingTip(tgt.expectedTone, toneEval.detectedTone);
        issues.push({
          kind: 'tone',
          severity: 'warn',
          label: `Thanh điệu chưa chuẩn (${TONE_NAMES_VI[tgt.expectedTone]})`,
          tip,
        });
        recordSummaryIssue('tone', 'Thanh điệu chưa chuẩn', tip, tgt.char);
      }
    }

    // --- B) Initial (Thanh mẫu), Aspiration (VOT) & Sibilant/Retroflex FFT Assessment ---
    const expInit = tgt.parsed.initial;
    const hrdInit = heardParsed?.initial ?? '';
    const isAspirated = ASPIRATED_INITIALS.has(expInit);
    const isUnaspiratedStop = UNASPIRATED_STOPS_AFFRICATES.has(expInit);
    const isSibilant =
      RETROFLEX_INITIALS.has(expInit) ||
      DENTAL_SIBILANTS.has(expInit) ||
      PALATAL_INITIALS.has(expInit);

    const votMs =
      isAspirated || isUnaspiratedStop
        ? measureConsonantVotMs(features.rmsEnv, features.zcrEnv, span, features.hopSec)
        : null;

    const specMetrics =
      isSibilant || isAspirated
        ? measureOnsetSpectralMetrics(pcm, sampleRate, startSec, onsetEndSec)
        : { centroidHz: null, highFreqRatio: 0 };

    const fricativeCentroidHz = isSibilant ? specMetrics.centroidHz : null;

    let initialScore = asrExactOrHomo || asrToneMismatch ? 96 : expInit === hrdInit ? 90 : 38;

    // 1) Aspiration check (p/t/k/q/ch/c vs b/d/g/j/zh/z)
    if (isAspirated) {
      const asrConfusedUnaspirated =
        !asrExactOrHomo && !asrToneMismatch && ASPIRATION_PAIRS[expInit] === hrdInit;
      if (asrConfusedUnaspirated) {
        initialScore = Math.min(initialScore, 42);
        const tip = `Âm "${expInit}" phải bật luồng hơi mạnh từ miệng (khác với "${hrdInit}" không bật hơi). Đặt tờ giấy trước miệng thấy giấy rung là đạt.`;
        issues.push({
          kind: 'aspiration',
          severity: 'error',
          label: `Thiếu bật hơi: "${expInit}" bị nghe thành "${hrdInit}"`,
          tip,
        });
        recordSummaryIssue('aspiration', 'Bật hơi chưa đủ mạnh (p/t/k/q/ch/c)', tip, tgt.char);
      } else if (votMs !== null && votMs < 20 && specMetrics.highFreqRatio < 0.22) {
        initialScore = Math.min(initialScore, 74);
        const tip = `Âm "${expInit}" bật hơi hơi nhẹ (VOT đo được ${votMs} ms). Hãy đẩy thêm luồng hơi mạnh hơn trước khi vào nguyên âm.`;
        issues.push({
          kind: 'aspiration',
          severity: 'warn',
          label: `Bật hơi hơi nhẹ (VOT ${votMs} ms)`,
          tip,
        });
        recordSummaryIssue('aspiration', 'Bật hơi hơi nhẹ (p/t/k/q/ch/c)', tip, tgt.char);
      }
    } else if (isUnaspiratedStop) {
      const asrConfusedAspirated =
        !asrExactOrHomo && !asrToneMismatch && ASPIRATION_PAIRS[expInit] === hrdInit;
      if (asrConfusedAspirated) {
        initialScore = Math.min(initialScore, 45);
        const tip = `Âm "${expInit}" KHÔNG bật hơi — giữ luồng hơi nhẹ, tránh bật mạnh thành "${hrdInit}".`;
        issues.push({
          kind: 'aspiration',
          severity: 'error',
          label: `Bật hơi thừa: "${expInit}" bị nghe thành "${hrdInit}"`,
          tip,
        });
        recordSummaryIssue('aspiration', 'Bật hơi thừa ở âm không bật hơi (b/d/g/j/zh/z)', tip, tgt.char);
      }
    }

    // 2) Retroflex (zh/ch/sh/r) vs Dental Sibilant (z/c/s) vs Palatal (j/q/x)
    if (RETROFLEX_INITIALS.has(expInit)) {
      const confusedDental = !asrExactOrHomo && !asrToneMismatch && DENTAL_SIBILANTS.has(hrdInit);
      const acousticTooBright =
        fricativeCentroidHz !== null && fricativeCentroidHz > 4850;
      if (confusedDental) {
        initialScore = Math.min(initialScore, 40);
        const tip = `Âm "${expInit}" phải uốn đầu lưỡi lên vòm cứng (khác với "${hrdInit}" đặt thẳng sau răng).`;
        issues.push({
          kind: 'retroflex',
          severity: 'error',
          label: `Chưa uốn lưỡi: "${expInit}" bị nghe thành "${hrdInit}"`,
          tip,
        });
        recordSummaryIssue('retroflex', 'Phân biệt âm uốn lưỡi (zh/ch/sh) và đầu lưỡi (z/c/s)', tip, tgt.char);
      } else if (acousticTooBright) {
        initialScore = Math.min(initialScore, 76);
        const tip = `Âm "${expInit}" hơi xì mảnh (${fricativeCentroidHz} Hz) — hãy uốn cong đầu lưỡi sâu hơn về phía vòm cứng để âm trầm tròn hơn.`;
        issues.push({
          kind: 'retroflex',
          severity: 'warn',
          label: `Đầu lưỡi uốn chưa sâu (${fricativeCentroidHz} Hz)`,
          tip,
        });
        recordSummaryIssue('retroflex', 'Âm uốn lưỡi (zh/ch/sh) hơi mỏng', tip, tgt.char);
      }
    } else if (DENTAL_SIBILANTS.has(expInit)) {
      const confusedRetroflex =
        !asrExactOrHomo && !asrToneMismatch && RETROFLEX_INITIALS.has(hrdInit);
      const acousticTooDark =
        fricativeCentroidHz !== null && fricativeCentroidHz < 3300;
      if (confusedRetroflex) {
        initialScore = Math.min(initialScore, 42);
        const tip = `Âm "${expInit}" là âm đầu lưỡi phẳng — đặt thẳng đầu lưỡi chạm mặt sau răng cửa, không uốn lưỡi thành "${hrdInit}".`;
        issues.push({
          kind: 'retroflex',
          severity: 'error',
          label: `Uốn lưỡi thừa: "${expInit}" bị nghe thành "${hrdInit}"`,
          tip,
        });
        recordSummaryIssue('retroflex', 'Phân biệt âm đầu lưỡi (z/c/s) và uốn lưỡi (zh/ch/sh)', tip, tgt.char);
      } else if (acousticTooDark) {
        initialScore = Math.min(initialScore, 78);
        const tip = `Âm "${expInit}" hơi trầm (${fricativeCentroidHz} Hz) — duỗi thẳng đầu lưỡi sát khe răng để tiếng xì sắc gọn hơn.`;
        issues.push({
          kind: 'retroflex',
          severity: 'warn',
          label: `Âm đầu lưỡi "${expInit}" chưa sắc (${fricativeCentroidHz} Hz)`,
          tip,
        });
      }
    } else if (PALATAL_INITIALS.has(expInit)) {
      const confusedOther =
        !asrExactOrHomo &&
        !asrToneMismatch &&
        (DENTAL_SIBILANTS.has(hrdInit) || RETROFLEX_INITIALS.has(hrdInit));
      if (confusedOther) {
        initialScore = Math.min(initialScore, 44);
        const tip = `Âm mặt lưỡi "${expInit}" áp mặt trước lưỡi lên ngạc cứng, kéo nhẹ khóe miệng sang hai bên (không đọc như "${hrdInit}").`;
        issues.push({
          kind: 'palatal',
          severity: 'error',
          label: `Nhầm âm mặt lưỡi "${expInit}" thành "${hrdInit}"`,
          tip,
        });
        recordSummaryIssue('palatal', 'Âm mặt lưỡi (j/q/x)', tip, tgt.char);
      }
    }

    // 3) Other common Vietnamese-speaker initial confusions (n↔l, f↔h, r↔l/z)
    if (!asrExactOrHomo && !asrToneMismatch && expInit !== hrdInit && issues.every((x) => x.kind === 'tone')) {
      let tip = `Chú ý thanh mẫu "${expInit || '(không thanh mẫu)'}" của chữ ${tgt.char} (${tgt.spokenPinyin}).`;
      if ((expInit === 'n' && hrdInit === 'l') || (expInit === 'l' && hrdInit === 'n')) {
        tip = `Phân biệt âm mũi "n" (luồng hơi qua mũi) và âm bên "l" (hơi thoát hai bên lưỡi).`;
      } else if ((expInit === 'f' && hrdInit === 'h') || (expInit === 'h' && hrdInit === 'f')) {
        tip = `Âm "f" cắn nhẹ môi dưới bằng răng trên; âm "h" đẩy hơi từ cuống họng.`;
      } else if (expInit === 'r') {
        tip = `Âm "r" uốn lưỡi giống "sh" nhưng rung dây thanh quản, không đọc cứng như "d/l".`;
      }
      issues.push({
        kind: 'initial',
        severity: 'error',
        label: `Nhầm thanh mẫu "${expInit || '∅'}" → "${hrdInit || '∅'}"`,
        tip,
      });
      recordSummaryIssue('initial', 'Phụ âm đầu (Thanh mẫu) chưa chuẩn', tip, tgt.char);
    }

    // --- C) Final (Vận mẫu) Assessment: Nasals (-n vs -ng), Rounded ü vs u, Vowel ---
    const expFin = tgt.parsed.final;
    const hrdFin = heardParsed?.final ?? '';
    let finalScore = asrExactOrHomo || asrToneMismatch ? 96 : expFin === hrdFin ? 92 : 42;

    if (!asrExactOrHomo && !asrToneMismatch && expFin && hrdFin && expFin !== hrdFin) {
      if (isNasalConfusion(expFin, hrdFin)) {
        finalScore = 48;
        const tip = expFin.endsWith('ng')
          ? `Vần mũi sau "-${expFin}" cần mở rộng khoang miệng, hạ lưỡi về sau (khác với "-${hrdFin}" khép đầu lưỡi).`
          : `Vần mũi trước "-${expFin}" chạm đầu lưỡi vào lợi trên khi kết thúc (không ngân sâu như "-${hrdFin}").`;
        issues.push({
          kind: 'nasal',
          severity: 'error',
          label: `Nhầm vần mũi "${expFin}" → "${hrdFin}"`,
          tip,
        });
        recordSummaryIssue('nasal', 'Nhầm vần mũi trước/sau (-n / -ng)', tip, tgt.char);
      } else if (isRoundedUConfusion(expFin, hrdFin)) {
        finalScore = 46;
        const tip = `Âm "ü": giữ vị trí lưỡi đọc chữ "i" nhưng chu tròn môi lại như đang huýt sáo (tránh đọc thành "u").`;
        issues.push({
          kind: 'rounded-u',
          severity: 'error',
          label: `Nhầm nguyên âm tròn môi "${expFin}" → "${hrdFin}"`,
          tip,
        });
        recordSummaryIssue('rounded-u', 'Nguyên âm tròn môi ü (j/q/x/y/nü/lü)', tip, tgt.char);
      } else {
        const tip = `Chú ý mở đúng khẩu hình vận mẫu "${expFin}" của "${tgt.spokenPinyin}" (hệ thống nghe gần "${hrdFin}").`;
        issues.push({
          kind: 'final',
          severity: 'error',
          label: `Lệch vận mẫu "${expFin}" → "${hrdFin}"`,
          tip,
        });
        recordSummaryIssue('final', 'Vận mẫu (âm vần) chưa chuẩn', tip, tgt.char);
      }
    }

    const overallSyllable = Math.round(
      initialScore * 0.3 + finalScore * 0.3 + toneScore * 0.4,
    );

    sumTone += toneScore;
    sumInitial += initialScore;
    sumFinal += finalScore;

    syllables.push({
      index: i,
      char: tgt.char,
      heardChar: tok.heard,
      writtenPinyin: tgt.writtenPinyin,
      spokenPinyin: tgt.spokenPinyin,
      initial: expInit,
      final: expFin,
      writtenTone: tgt.writtenTone,
      expectedTone: tgt.expectedTone,
      sandhiApplied: tgt.sandhiApplied,
      detectedTone: toneEval.detectedTone,
      startSec,
      endSec,
      onsetEndSec,
      overallScore: overallSyllable,
      toneScore,
      initialScore,
      finalScore,
      pitchPoints: toneEval.pitchPoints,
      idealCurve,
      meanF0Hz: toneEval.meanF0Hz,
      votMs,
      fricativeCentroidHz,
      issues,
    });
  }

  const toneScoreAvg = Math.round(sumTone / n);
  const initialScoreAvg = Math.round(sumInitial / n);
  const finalScoreAvg = Math.round(sumFinal / n);
  const phonemeScoreAvg = Math.round((initialScoreAvg + finalScoreAvg) / 2);
  const completenessScore = asrScore.completion;

  // Fluency score from speech rate (ideal Mandarin learner pace: 95-210 chars/min)
  const cpm = asrScore.charsPerMinute;
  const fluencyScore =
    asrScore.totalSpokenChars === 0
      ? 0
      : n <= 3
        ? Math.min(100, Math.max(70, completenessScore))
        : cpm >= 90 && cpm <= 230
          ? 95
          : cpm > 0
            ? Math.max(55, Math.round(95 - Math.min(Math.abs(cpm - 150) * 0.35, 40)))
            : 50;

  const overallScore =
    asrScore.totalSpokenChars === 0
      ? 0
      : Math.max(
          0,
          Math.min(
            100,
            Math.round(
              phonemeScoreAvg * 0.4 +
                toneScoreAvg * 0.35 +
                completenessScore * 0.15 +
                fluencyScore * 0.1,
            ),
          ),
        );

  const topIssues: PronunciationIssueSummary[] = Array.from(issueMap.entries())
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 3)
    .map(([kind, meta]) => ({
      kind,
      title: meta.title,
      tip: meta.tip,
      chars: Array.from(meta.chars).slice(0, 6),
      count: meta.count,
    }));

  return {
    overallScore,
    toneScore: toneScoreAvg,
    initialScore: initialScoreAvg,
    finalScore: finalScoreAvg,
    completenessScore,
    fluencyScore,
    alignmentMode,
    speakerF0Hz: {
      min: speakerMinHz,
      max: speakerMaxHz,
      median: speakerMedHz,
    },
    syllables,
    topIssues,
  };
}
