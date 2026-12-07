import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dataDir = path.resolve(__dirname, '..', 'src', 'data');

function parseTsExport(filePath, exportName) {
  const src = fs.readFileSync(filePath, 'utf8');
  const startRe = new RegExp(`export\\s+const\\s+${exportName}\\s*:\\s*[^=]+=\\s*`);
  const match = startRe.exec(src);
  if (!match) {
    throw new Error(`Could not find export ${exportName} in ${filePath}`);
  }
  const startIdx = match.index + match[0].length;
  const openChar = src[startIdx];
  const closeChar = openChar === '[' ? ']' : openChar === '{' ? '}' : null;
  if (!closeChar) {
    throw new Error(`Unexpected literal start "${openChar}" for ${exportName} in ${filePath}`);
  }
  let depth = 0;
  let inStr = null;
  let escaped = false;
  let inLineComment = false;
  let inBlockComment = false;
  let endIdx = -1;
  for (let i = startIdx; i < src.length; i++) {
    const c = src[i];
    const next = src[i + 1];
    if (inLineComment) {
      if (c === '\n') inLineComment = false;
      continue;
    }
    if (inBlockComment) {
      if (c === '*' && next === '/') {
        inBlockComment = false;
        i++;
      }
      continue;
    }
    if (inStr) {
      if (escaped) {
        escaped = false;
      } else if (c === '\\') {
        escaped = true;
      } else if (c === inStr) {
        inStr = null;
      }
      continue;
    }
    if (c === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (c === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    if (c === "'" || c === '"' || c === '`') {
      inStr = c;
      continue;
    }
    if (c === openChar) depth++;
    else if (c === closeChar) {
      depth--;
      if (depth === 0) {
        endIdx = i;
        break;
      }
    }
  }
  if (endIdx === -1) {
    throw new Error(`Unbalanced ${openChar}${closeChar} for ${exportName} in ${filePath}`);
  }
  const literal = src.slice(startIdx, endIdx + 1);
  return new Function(`return (${literal});`)();
}

const expectedHsk30Counts = {
  1: 506,
  2: 750,
  3: 953,
  4: 972,
  5: 1059,
  6: 1123,
  7: 1869,
  8: 1869,
  9: 1868,
};
const ALL_HSK_LEVELS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const validPos = new Set([
  'Danh từ',
  'Động từ',
  'Tính từ',
  'Phó từ',
  'Đại từ',
  'Lượng từ',
  'Giới từ',
  'Liên từ',
  'Trợ từ',
  'Số từ',
  'Cụm từ',
  'Thán từ',
  'Thành ngữ',
]);

const validDailyThemes = new Set([
  'food-drink',
  'shopping-pay',
  'daily-chat',
  'work-study',
  'travel-commute',
  'tech-social',
  'emotions-slang',
  'health-home',
  'love-dating',
  'beauty-fashion',
  'entertainment',
  'finance-docs',
]);

const pinyinRegex = /^[a-zA-ZāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜ'’\s,.;:!?…—·()/-]+$/;
const singleCharCapPinyinRegex = /^[A-ZĀÁǍÀĒÉĚÈĪÍǏÌŌÓǑÒŪÚǓÙǕǗǙǛ]/;
const normPinyinChars = (s) => String(s || '').toLowerCase().replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü]/g, '');
const hanziRegex = /[\u4e00-\u9fff]/;
const viCharRegex = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđĐ]/;

let errors = 0;
let warnings = 0;

function err(msg) {
  console.error(`ERROR: ${msg}`);
  errors++;
}
function warn(msg) {
  console.warn(`WARN:  ${msg}`);
  warnings++;
}

const uniqueCjkChars = new Set();

// 1. Validate hsk30_1.ts .. hsk30_9.ts (HSK 3.0 L1-9)
const hsk30Ids = new Set();
const hsk30Hanzi = new Map();
const hsk30Summary = {};

for (const level of ALL_HSK_LEVELS) {
  const filePath = path.join(dataDir, `hsk30_${level}.ts`);
  if (!fs.existsSync(filePath)) {
    err(`Missing file: ${filePath}`);
    continue;
  }
  const words = parseTsExport(filePath, `HSK30_${level}_WORDS`);
  const expectedUnits = Math.ceil(expectedHsk30Counts[level] / 25);
  hsk30Summary[level] = { count: words.length, lessons: new Set(), expectedUnits };

  if (words.length !== expectedHsk30Counts[level]) {
    err(`HSK 3.0 L${level}: expected ${expectedHsk30Counts[level]} words, got ${words.length}`);
  }

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const label = `HSK30_L${level}[${i}] (${w?.id ?? 'no-id'})`;

    if (!w.id || typeof w.id !== 'string') err(`${label}: missing id`);
    else if (hsk30Ids.has(w.id)) err(`${label}: duplicate id ${w.id}`);
    else hsk30Ids.add(w.id);

    const expectedPrefix = `hsk30-${level}-`;
    if (w.id && !w.id.startsWith(expectedPrefix)) {
      err(`${label}: id does not start with ${expectedPrefix}`);
    }

    if (!w.hanzi || !hanziRegex.test(w.hanzi) || /\s/.test(w.hanzi)) {
      err(`${label}: invalid hanzi "${w.hanzi}"`);
    } else if (hsk30Hanzi.has(w.hanzi)) {
      err(`${label}: duplicate HSK 3.0 hanzi "${w.hanzi}" (already in ${hsk30Hanzi.get(w.hanzi)})`);
    } else {
      hsk30Hanzi.set(w.hanzi, w.id);
      for (const ch of w.hanzi) {
        if (/[\u4e00-\u9fff]/.test(ch)) uniqueCjkChars.add(ch);
      }
    }

    if (!w.pinyin || /\d/.test(w.pinyin) || /u:|˙/i.test(w.pinyin)) {
      err(`${label}: invalid pinyin "${w.pinyin}"`);
    } else if (w.hanzi && [...w.hanzi].length === 1 && singleCharCapPinyinRegex.test(w.pinyin.trim())) {
      err(`${label}: single-char hanzi "${w.hanzi}" has capitalized pinyin "${w.pinyin}" (CEDICT surname leak)`);
    }

    if (!w.meaningVi || w.meaningVi.trim().length < 1) {
      err(`${label}: empty meaningVi`);
    }

    if (!validPos.has(w.pos)) {
      err(`${label}: invalid pos "${w.pos}"`);
    }

    if (w.level !== level) {
      err(`${label}: wrong level ${w.level}, expected ${level}`);
    }

    if (!Number.isInteger(w.lesson) || w.lesson < 1 || w.lesson > expectedUnits) {
      err(`${label}: invalid unit/lesson ${w.lesson} (expected 1..${expectedUnits})`);
    } else {
      hsk30Summary[level].lessons.add(w.lesson);
    }

    if (!w.example || !w.example.hanzi || !w.example.pinyin || !w.example.meaningVi) {
      err(`${label}: incomplete example`);
    } else {
      if (!hanziRegex.test(w.example.hanzi)) err(`${label}: example.hanzi has no Chinese`);
      if (/\d/.test(w.example.pinyin) || /u:|˙/i.test(w.example.pinyin)) {
        err(`${label}: example.pinyin has digits or raw CEDICT markers "${w.example.pinyin}"`);
      }
      const cleanTarget = w.hanzi.replace(/[（(][^）)]*[）)]/g, '').trim();
      if (!w.example.hanzi.includes(w.hanzi) && (!cleanTarget || !w.example.hanzi.includes(cleanTarget))) {
        err(`${label}: example.hanzi "${w.example.hanzi}" does not contain "${w.hanzi}"`);
      }
      if (w.hanzi && !w.hanzi.includes('一') && !w.hanzi.includes('不') && !/[（(]/.test(w.hanzi)) {
        const wp = normPinyinChars(w.pinyin);
        const ep = normPinyinChars(w.example.pinyin);
        if (wp && ep && !ep.includes(wp)) {
          warn(`${label}: word pinyin "${w.pinyin}" does not match example.pinyin "${w.example.pinyin}"`);
        }
      }
    }
  }
}

// 3. Validate dailyLifeVocab.ts (120 words across 8 themes)
const dailyPath = path.join(dataDir, 'dailyLifeVocab.ts');
const dailyIds = new Set();
const dailyHanzi = new Set();
const dailyThemeCounts = {};
let dailyWordCount = 0;
if (!fs.existsSync(dailyPath)) {
  err(`Missing file: ${dailyPath}`);
} else {
  const themes = parseTsExport(dailyPath, 'DAILY_LIFE_THEMES');
  const dailyWords = parseTsExport(dailyPath, 'DAILY_LIFE_WORDS');
  dailyWordCount = dailyWords.length;

  if (themes.length !== 12) err(`Expected 12 DAILY_LIFE_THEMES, got ${themes.length}`);
  for (const t of themes) {
    if (!validDailyThemes.has(t.id)) err(`Invalid theme id "${t.id}"`);
    if (!t.nameVi || !t.descriptionVi) err(`Theme "${t.id}" has empty nameVi/descriptionVi`);
  }

  if (dailyWords.length !== 480) {
    err(`Expected 480 DAILY_LIFE_WORDS, got ${dailyWords.length}`);
  }

  for (let i = 0; i < dailyWords.length; i++) {
    const w = dailyWords[i];
    const label = `DailyLife[${i}] (${w?.id ?? 'no-id'})`;
    if (!w.id || !w.id.startsWith('life-') || dailyIds.has(w.id)) {
      err(`${label}: invalid or duplicate id "${w.id}"`);
    } else {
      dailyIds.add(w.id);
    }
    if (!w.hanzi || !hanziRegex.test(w.hanzi) || /\s/.test(w.hanzi)) {
      err(`${label}: invalid hanzi "${w.hanzi}"`);
    } else if (dailyHanzi.has(w.hanzi)) {
      err(`${label}: duplicate daily-life hanzi "${w.hanzi}"`);
    } else {
      dailyHanzi.add(w.hanzi);
      for (const ch of w.hanzi) {
        if (/[\u4e00-\u9fff]/.test(ch)) uniqueCjkChars.add(ch);
      }
    }
    if (!w.pinyin || /\d/.test(w.pinyin) || /u:|˙/i.test(w.pinyin)) err(`${label}: invalid pinyin "${w.pinyin}"`);
    else if (w.hanzi && [...w.hanzi].length === 1 && singleCharCapPinyinRegex.test(w.pinyin.trim())) {
      err(`${label}: single-char hanzi "${w.hanzi}" has capitalized pinyin "${w.pinyin}" (CEDICT surname leak)`);
    }
    if (!w.meaningVi || !w.usageNoteVi) err(`${label}: empty meaningVi or usageNoteVi`);
    if (!validPos.has(w.pos)) err(`${label}: invalid pos "${w.pos}"`);
    if (![1, 2, 3, 4].includes(w.level)) err(`${label}: invalid level ${w.level}`);
    if (!validDailyThemes.has(w.theme)) err(`${label}: invalid theme "${w.theme}"`);
    else dailyThemeCounts[w.theme] = (dailyThemeCounts[w.theme] || 0) + 1;
    if (!w.example || !w.example.hanzi || !w.example.pinyin || !w.example.meaningVi) {
      err(`${label}: incomplete example`);
    } else {
      if (/\d/.test(w.example.pinyin) || /u:|˙/i.test(w.example.pinyin)) {
        err(`${label}: example.pinyin has digits or raw CEDICT markers "${w.example.pinyin}"`);
      }
      const cleanTarget = w.hanzi.replace(/[（(][^）)]*[）)]/g, '').trim();
      if (!w.example.hanzi.includes(w.hanzi) && (!cleanTarget || !w.example.hanzi.includes(cleanTarget))) {
        err(`${label}: example.hanzi "${w.example.hanzi}" does not contain "${w.hanzi}"`);
      }
      if (w.hanzi && !w.hanzi.includes('一') && !w.hanzi.includes('不') && !/[（(]/.test(w.hanzi)) {
        const wp = normPinyinChars(w.pinyin);
        const ep = normPinyinChars(w.example.pinyin);
        if (wp && ep && !ep.includes(wp)) {
          warn(`${label}: word pinyin "${w.pinyin}" does not match example.pinyin "${w.example.pinyin}"`);
        }
      }
    }
  }

  for (const themeId of validDailyThemes) {
    if (!dailyThemeCounts[themeId]) err(`DailyLife theme "${themeId}" has 0 words!`);
  }
}

// 4. Validate readingHsk30_1..9.ts (176 HSK 3.0 passages: L1-4 = 19/lvl, L5-9 = 20/lvl)
const readingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
const reading30Counts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
const expectedReadingPerLevel = { 1: 19, 2: 19, 3: 19, 4: 19, 5: 20, 6: 20, 7: 20, 8: 20, 9: 20 };
let totalReadingPassages = 0;
let totalReadingSentences = 0;
let totalReadingKeyVocab = 0;
let totalReadingQuestions = 0;
const rIds = new Set();

function validatePassageList(passages, expectedTotal, expectedMap, standardTag, levelCounter) {
  if (passages.length !== expectedTotal) {
    err(`Expected ${expectedTotal} ${standardTag} reading passages, got ${passages.length}`);
  }
  for (const p of passages) {
    const label = `Reading(${p?.id ?? 'no-id'})`;
    if (!p.id || rIds.has(p.id)) err(`${label}: invalid/duplicate id`);
    else rIds.add(p.id);
    if (![1, 2, 3, 4, 5, 6, 7, 8, 9].includes(p.level)) err(`${label}: invalid level ${p.level}`);
    else {
      readingCounts[p.level]++;
      levelCounter[p.level]++;
    }
    totalReadingPassages++;
    if (!p.category || !p.titleZh || !p.titlePinyin || !p.titleVi || !p.summaryVi) {
      err(`${label}: missing title/category/summary metadata`);
    }
    if (!Array.isArray(p.sentences) || p.sentences.length < 5) {
      err(`${label}: expected at least 5 sentences, got ${p.sentences?.length}`);
    }
    const joinedZh = (p.sentences || []).map((s) => s.zh).join('');
    totalReadingSentences += (p.sentences || []).length;
    for (let si = 0; si < (p.sentences || []).length; si++) {
      const s = p.sentences[si];
      if (!s.zh || !s.pinyin || !s.vi) err(`${label} sentence[${si}]: empty field`);
      if (/\d/.test(s.pinyin)) err(`${label} sentence[${si}]: pinyin contains digits "${s.pinyin}"`);
    }
    if (!Array.isArray(p.keyVocab) || p.keyVocab.length < 5) {
      err(`${label}: expected 5+ keyVocab, got ${p.keyVocab?.length}`);
    } else {
      totalReadingKeyVocab += p.keyVocab.length;
      for (const kv of p.keyVocab) {
        if (!kv.hanzi || !kv.pinyin || !kv.meaningVi) err(`${label}: incomplete keyVocab`);
        if (kv.pinyin && /\d/.test(kv.pinyin)) err(`${label}: keyVocab "${kv.hanzi}" pinyin has digits "${kv.pinyin}"`);
        if (kv.hanzi && !joinedZh.includes(kv.hanzi)) {
          err(`${label}: keyVocab "${kv.hanzi}" does NOT appear in passage sentences!`);
        }
        if (kv.wordId && !dailyIds.has(kv.wordId) && !hsk30Ids.has(kv.wordId)) {
          err(`${label}: keyVocab "${kv.hanzi}" references unknown wordId "${kv.wordId}"`);
        }
        for (const ch of kv.hanzi || '') {
          if (/[\u4e00-\u9fff]/.test(ch)) uniqueCjkChars.add(ch);
        }
      }
    }
    if (!Array.isArray(p.questions) || p.questions.length < 2) {
      err(`${label}: expected 2+ comprehension questions`);
    } else {
      totalReadingQuestions += p.questions.length;
      for (let qi = 0; qi < p.questions.length; qi++) {
        const q = p.questions[qi];
        if (!q.questionVi || !q.explanationVi || !Array.isArray(q.options) || q.options.length !== 4) {
          err(`${label} question[${qi}]: invalid question structure`);
        }
        if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) {
          err(`${label} question[${qi}]: invalid correctIndex ${q.correctIndex}`);
        }
      }
    }
  }
  for (const lvl of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
    if (levelCounter[lvl] !== expectedMap[lvl]) {
      err(`${standardTag} HSK ${lvl} reading passages: expected ${expectedMap[lvl]}, got ${levelCounter[lvl]}`);
    }
  }
}

const passages30All = [];
for (const lvl of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
  const p30Path = path.join(dataDir, `readingHsk30_${lvl}.ts`);
  if (!fs.existsSync(p30Path)) {
    err(`Missing file: ${p30Path}`);
    continue;
  }
  const arr = parseTsExport(p30Path, `READING_HSK30_${lvl}`);
  if (arr.length !== expectedReadingPerLevel[lvl]) {
    err(`readingHsk30_${lvl}.ts: expected ${expectedReadingPerLevel[lvl]} passages, got ${arr.length}`);
  }
  passages30All.push(...arr);
}
validatePassageList(passages30All, 176, expectedReadingPerLevel, 'HSK 3.0', reading30Counts);

if (totalReadingPassages !== 176) {
  err(`Expected 176 total HSK 3.0 reading passages, got ${totalReadingPassages}`);
}
for (const lvl of [1, 2, 3, 4, 5, 6, 7, 8, 9]) {
  if (readingCounts[lvl] !== expectedReadingPerLevel[lvl]) {
    err(`HSK 3.0 L${lvl} reading passages: expected ${expectedReadingPerLevel[lvl]}, got ${readingCounts[lvl]}`);
  }
}

// 5. Validate charInfo.ts (100% unique CJK coverage across HSK 3.0 + DailyLife + Reading keyVocab)
const charInfoPath = path.join(dataDir, 'charInfo.ts');
let charInfoCount = 0;
let coveredChars = 0;
if (!fs.existsSync(charInfoPath)) {
  err(`Missing file: ${charInfoPath}`);
} else {
  const charMap = parseTsExport(charInfoPath, 'CHAR_INFO_MAP');
  charInfoCount = Object.keys(charMap).length;
  for (const ch of uniqueCjkChars) {
    const info = charMap[ch];
    if (!info) {
      err(`charInfo.ts missing character: "${ch}"`);
      continue;
    }
    coveredChars++;
    if (info.char !== ch) err(`charInfo["${ch}"].char mismatch: "${info.char}"`);
    if (!info.hanViet || info.hanViet.trim() === '' || info.hanViet !== info.hanViet.toUpperCase()) {
      err(`charInfo["${ch}"]: invalid uppercase hanViet "${info.hanViet}"`);
    }
    if (!info.radical || info.radical.trim() === '') err(`charInfo["${ch}"]: empty radical`);
    if (!info.components || info.components.trim() === '') err(`charInfo["${ch}"]: empty components`);
    if (!info.mnemonicVi || info.mnemonicVi.trim().length < 5) {
      err(`charInfo["${ch}"]: empty/too-short mnemonicVi "${info.mnemonicVi}"`);
    }
  }
}

// 6. Validate grammar.ts (78 points: 12/level for L1-4, 6/level for L5-9)
const grammarPath = path.join(dataDir, 'grammar.ts');
const grammarCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
const expectedGrammarCounts = { 1: 12, 2: 12, 3: 12, 4: 12, 5: 6, 6: 6, 7: 6, 8: 6, 9: 6 };
if (!fs.existsSync(grammarPath)) {
  err(`Missing file: ${grammarPath}`);
} else {
  const grammarPoints = parseTsExport(grammarPath, 'GRAMMAR_POINTS');
  const gIds = new Set();
  for (const g of grammarPoints) {
    if (!g.id || gIds.has(g.id)) err(`grammar.ts invalid/duplicate id: "${g.id}"`);
    else gIds.add(g.id);
    if (!ALL_HSK_LEVELS.includes(g.level)) err(`grammar ${g.id}: invalid level ${g.level}`);
    else grammarCounts[g.level]++;
    if (!g.title || !g.pattern || !g.explanationVi) err(`grammar ${g.id}: empty title/pattern/explanationVi`);
    if (!Array.isArray(g.examples) || g.examples.length < 2) {
      err(`grammar ${g.id}: expected at least 2 examples`);
    } else {
      for (const ex of g.examples) {
        if (!ex.hanzi || !ex.pinyin || !ex.meaningVi) err(`grammar ${g.id}: incomplete example`);
      }
    }
  }
  if (grammarPoints.length !== 78) err(`Expected 78 grammar points, got ${grammarPoints.length}`);
  for (const lvl of ALL_HSK_LEVELS) {
    if (grammarCounts[lvl] !== expectedGrammarCounts[lvl]) {
      err(`HSK ${lvl} grammar: expected ${expectedGrammarCounts[lvl]}, got ${grammarCounts[lvl]}`);
    }
  }
}

// 7. Validate sentenceOrders.ts (110 items: L1-4 = 15/level, L5-9 = 10/level)
const soPath = path.join(dataDir, 'sentenceOrders.ts');
const soCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
const expectedSoCounts = { 1: 15, 2: 15, 3: 15, 4: 15, 5: 10, 6: 10, 7: 10, 8: 10, 9: 10 };
if (!fs.existsSync(soPath)) {
  err(`Missing file: ${soPath}`);
} else {
  const soItems = parseTsExport(soPath, 'SENTENCE_ORDER_ITEMS');
  const soIds = new Set();
  for (const item of soItems) {
    if (!item.id || soIds.has(item.id)) err(`sentenceOrders.ts invalid/duplicate id: "${item.id}"`);
    else soIds.add(item.id);
    if (!ALL_HSK_LEVELS.includes(item.level)) err(`sentenceOrder ${item.id}: invalid level ${item.level}`);
    else soCounts[item.level]++;
    if (!Array.isArray(item.chunks) || item.chunks.length < 4 || item.chunks.length > 6) {
      err(`sentenceOrder ${item.id}: expected 4-6 chunks, got ${item.chunks?.length}`);
    } else {
      const lastChunk = item.chunks[item.chunks.length - 1];
      if (!lastChunk || !/[。？！]$/.test(lastChunk)) {
        err(`sentenceOrder ${item.id}: last chunk must end with 。, ？, or ！ (got "${lastChunk}")`);
      }
    }
    if (!item.pinyin || /\d/.test(item.pinyin) || /u:|˙/i.test(item.pinyin) || !item.meaningVi || !item.grammarHintVi) {
      err(`sentenceOrder ${item.id}: invalid pinyin/meaningVi/grammarHintVi`);
    }
  }
  if (soItems.length !== 110) err(`Expected 110 sentence order items, got ${soItems.length}`);
  for (const lvl of ALL_HSK_LEVELS) {
    if (soCounts[lvl] !== expectedSoCounts[lvl]) {
      err(`HSK ${lvl} sentence orders: expected ${expectedSoCounts[lvl]}, got ${soCounts[lvl]}`);
    }
  }
}

// 8. Validate specialNotes.ts (55+ polyphonic / polysemous entries)
const snPath = path.join(dataDir, 'specialNotes.ts');
let specialNoteCount = 0;
const requiredSpecialKeys = [
  '好', '长', '还', '重', '行', '乐', '得', '觉', '为', '只', '分', '干', '发', '少', '都', '和',
  '会', '着', '地', '看', '教', '便', '差', '假', '空', '数', '兴', '应', '倒', '难', '担', '传',
  '种', '划', '省', '弹', '降', '调', '量', '处', '没', '了', '啊', '参', '切', '结',
  '意思', '方便', '打', '点', '花', '快', '过', '开', '回', '下', '就', '上', '走', '拿', '算',
];
if (!fs.existsSync(snPath)) {
  err(`Missing file: ${snPath}`);
} else {
  const snMap = parseTsExport(snPath, 'SPECIAL_NOTES');
  specialNoteCount = Object.keys(snMap).length;
  if (specialNoteCount < 55) err(`Expected 55+ special notes, got ${specialNoteCount}`);
  for (const reqKey of requiredSpecialKeys) {
    if (!snMap[reqKey]) err(`specialNotes.ts missing required key: "${reqKey}"`);
  }
  for (const [k, note] of Object.entries(snMap)) {
    if (note.key !== k) err(`specialNotes["${k}"].key mismatch: "${note.key}"`);
    if (!['polyphone', 'polysemy', 'both'].includes(note.kind)) {
      err(`specialNotes["${k}"]: invalid kind "${note.kind}"`);
    }
    if (!note.titleVi || !note.tipVi) err(`specialNotes["${k}"]: empty titleVi/tipVi`);
    if (!Array.isArray(note.readings) || note.readings.length < 2) {
      err(`specialNotes["${k}"]: expected at least 2 readings`);
    } else {
      for (const r of note.readings) {
        if (!r.pinyin || !r.meaningVi || !Array.isArray(r.examples) || r.examples.length < 1) {
          err(`specialNotes["${k}"]: incomplete reading`);
        }
      }
    }
  }
}

// 9. Validate listeningTracks.ts (36 HSK 3.0 tracks: 4 per level HSK 1-9)
const listeningPath = path.join(dataDir, 'listeningTracks.ts');
const listeningCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
let totalListeningTracks = 0;
let totalListeningLines = 0;
let totalListeningQuestions = 0;
if (!fs.existsSync(listeningPath)) {
  err(`Missing file: ${listeningPath}`);
} else {
  const tracks = parseTsExport(listeningPath, 'LISTENING_TRACKS');
  const listenIds = new Set();
  const listenQuestionIds = new Set();
  const validSpeakers = new Set(['A', 'B', 'Narrator']);
  totalListeningTracks = tracks.length;

  if (tracks.length !== 36) {
    err(`Expected 36 LISTENING_TRACKS, got ${tracks.length}`);
  }

  for (let i = 0; i < tracks.length; i++) {
    const t = tracks[i];
    const label = `ListeningTrack[${i}] (${t?.id ?? 'no-id'})`;

    if (!t.id || typeof t.id !== 'string' || listenIds.has(t.id)) {
      err(`${label}: invalid or duplicate id "${t?.id}"`);
    } else {
      listenIds.add(t.id);
    }

    if (!ALL_HSK_LEVELS.includes(t.level)) {
      err(`${label}: invalid level ${t.level}`);
    } else {
      listeningCounts[t.level]++;
    }

    if (!t.category || !t.titleZh || !t.titlePinyin || !t.titleVi || !t.summaryVi) {
      err(`${label}: missing category/title/summary metadata`);
    }
    if (t.titleZh && !hanziRegex.test(t.titleZh)) {
      err(`${label}: titleZh has no Chinese "${t.titleZh}"`);
    }
    if (t.titlePinyin && /\d/.test(t.titlePinyin)) {
      err(`${label}: titlePinyin contains digits "${t.titlePinyin}"`);
    }
    if (typeof t.recommendedSpeed !== 'number' || t.recommendedSpeed <= 0 || t.recommendedSpeed > 2) {
      err(`${label}: invalid recommendedSpeed ${t.recommendedSpeed}`);
    }
    if (![1, 2].includes(t.playLimitHint)) {
      err(`${label}: invalid playLimitHint ${t.playLimitHint}`);
    }

    if (!Array.isArray(t.lines) || t.lines.length < 4) {
      err(`${label}: expected at least 4 dialogue lines, got ${t.lines?.length}`);
    } else {
      totalListeningLines += t.lines.length;
      for (let li = 0; li < t.lines.length; li++) {
        const line = t.lines[li];
        if (!validSpeakers.has(line.speaker)) {
          err(`${label} line[${li}]: invalid speaker "${line.speaker}"`);
        }
        if (!line.speakerLabel || !line.zh || !line.pinyin || !line.vi) {
          err(`${label} line[${li}]: empty speakerLabel/zh/pinyin/vi`);
        }
        if (line.zh && !hanziRegex.test(line.zh)) {
          err(`${label} line[${li}]: zh has no Chinese`);
        }
        if (line.pinyin && /\d/.test(line.pinyin)) {
          err(`${label} line[${li}]: pinyin contains digits "${line.pinyin}"`);
        }
      }
    }

    if (!Array.isArray(t.questions) || t.questions.length < 2) {
      err(`${label}: expected at least 2 questions, got ${t.questions?.length}`);
    } else {
      totalListeningQuestions += t.questions.length;
      for (let qi = 0; qi < t.questions.length; qi++) {
        const q = t.questions[qi];
        if (!q.id || listenQuestionIds.has(q.id)) {
          err(`${label} question[${qi}]: invalid or duplicate id "${q?.id}"`);
        } else {
          listenQuestionIds.add(q.id);
        }
        if (!q.promptZh || !q.promptPinyin || !q.promptVi || !q.explanationVi) {
          err(`${label} question[${qi}]: missing promptZh/promptPinyin/promptVi/explanationVi`);
        }
        if (q.promptPinyin && /\d/.test(q.promptPinyin)) {
          err(`${label} question[${qi}]: promptPinyin contains digits "${q.promptPinyin}"`);
        }
        if (!Array.isArray(q.options) || q.options.length !== 4) {
          err(`${label} question[${qi}]: expected exactly 4 options`);
        } else {
          const uniqueOpts = new Set(q.options.map((o) => (typeof o === 'string' ? o.trim() : '')));
          if (uniqueOpts.size !== 4 || uniqueOpts.has('')) {
            err(`${label} question[${qi}]: options must be 4 distinct non-empty strings`);
          }
        }
        if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex > 3) {
          err(`${label} question[${qi}]: invalid correctIndex ${q.correctIndex}`);
        }
      }
    }
  }

  for (const lvl of ALL_HSK_LEVELS) {
    if (listeningCounts[lvl] !== 4) {
      err(`HSK ${lvl} listening tracks: expected 4, got ${listeningCounts[lvl]}`);
    }
  }
}

console.log('\n=== XueHanzi Data Validation Summary ===');
let grand30Total = 0;
for (const level of ALL_HSK_LEVELS) {
  if (hsk30Summary[level]) {
    grand30Total += hsk30Summary[level].count;
    console.log(
      `HSK 3.0 L${level}: ${hsk30Summary[level].count}/${expectedHsk30Counts[level]} words across ${hsk30Summary[level].lessons.size}/${hsk30Summary[level].expectedUnits} units`
    );
  }
}
console.log(`Total HSK 3.0 words: ${grand30Total} / 10969 | Unique IDs: ${hsk30Ids.size} | Unique Hanzi: ${hsk30Hanzi.size}`);

console.log(`Daily-life words: ${dailyWordCount} / 480 across ${Object.keys(dailyThemeCounts).length}/12 themes (unique hanzi: ${dailyHanzi.size})`);
console.log(`Reading passages (HSK 3.0): ${ALL_HSK_LEVELS.map((l) => `L${l}=${readingCounts[l]}`).join(', ')} (total ${totalReadingPassages}/176, ${totalReadingSentences} sentences, ${totalReadingKeyVocab} keyVocab, ${totalReadingQuestions} questions)`);
console.log(`Listening tracks (HSK 3.0): ${ALL_HSK_LEVELS.map((l) => `L${l}=${listeningCounts[l]}`).join(', ')} (total ${totalListeningTracks}/36, ${totalListeningLines} lines, ${totalListeningQuestions} questions)`);
console.log(`Unique CJK chars covered in charInfo.ts: ${coveredChars} / ${uniqueCjkChars.size} (map size: ${charInfoCount})`);
console.log(`Grammar points: ${ALL_HSK_LEVELS.map((l) => `L${l}=${grammarCounts[l]}`).join(', ')} (total ${Object.values(grammarCounts).reduce((a, b) => a + b, 0)}/78)`);
console.log(`Sentence orders: ${ALL_HSK_LEVELS.map((l) => `L${l}=${soCounts[l]}`).join(', ')} (total ${Object.values(soCounts).reduce((a, b) => a + b, 0)}/110)`);
console.log(`Special polyphone/polysemy notes: ${specialNoteCount} (all ${requiredSpecialKeys.length} required keys checked)`);
console.log(`Errors: ${errors} | Warnings: ${warnings}`);

if (errors > 0) {
  process.exit(1);
}
console.log('ALL VALIDATIONS PASSED!');
