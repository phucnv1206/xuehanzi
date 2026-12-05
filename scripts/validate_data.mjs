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

const expectedCounts = { 1: 150, 2: 150, 3: 300, 4: 600 };
const expectedLessons = { 1: 15, 2: 15, 3: 20, 4: 20 };
const expectedHsk30Counts = { 1: 506, 2: 750, 3: 953, 4: 972 };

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
]);

const pinyinRegex = /^[a-zA-ZāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüÜ'’\s,.;:!?…—·()/-]+$/;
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

// 1. Validate lessons.ts
const lessons = parseTsExport(path.join(dataDir, 'lessons.ts'), 'LESSONS');
console.log(`Loaded lessons.ts: ${lessons.length} lessons`);
if (lessons.length !== 70) {
  err(`Expected 70 lessons, found ${lessons.length}`);
}

const lessonKeys = new Set();
for (const l of lessons) {
  const key = `${l.level}-${l.lesson}`;
  if (lessonKeys.has(key)) err(`Duplicate lesson meta: ${key}`);
  lessonKeys.add(key);
  if (!l.titleZh || !l.titlePinyin || !l.titleVi) {
    err(`Empty field in lesson ${key}`);
  }
}

// 2. Validate hsk1.ts .. hsk4.ts (HSK 2.0)
const allIds = new Set();
const allHanzi = new Map();
const uniqueCjkChars = new Set();
const summary = {};

for (const level of [1, 2, 3, 4]) {
  const filePath = path.join(dataDir, `hsk${level}.ts`);
  if (!fs.existsSync(filePath)) {
    err(`Missing file: ${filePath}`);
    continue;
  }
  const words = parseTsExport(filePath, `HSK${level}_WORDS`);
  summary[level] = { count: words.length, lessons: new Set() };

  if (words.length !== expectedCounts[level]) {
    err(`HSK ${level}: expected ${expectedCounts[level]} words, got ${words.length}`);
  }

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const label = `HSK${level}[${i}] (${w?.id ?? 'no-id'})`;

    if (!w.id || typeof w.id !== 'string') err(`${label}: missing id`);
    else if (allIds.has(w.id)) err(`${label}: duplicate id ${w.id}`);
    else allIds.add(w.id);

    const expectedPrefix = `hsk${level}-`;
    if (w.id && !w.id.startsWith(expectedPrefix)) {
      err(`${label}: id does not start with ${expectedPrefix}`);
    }

    if (!w.hanzi || !hanziRegex.test(w.hanzi) || /\s/.test(w.hanzi)) {
      err(`${label}: invalid hanzi "${w.hanzi}"`);
    } else if (allHanzi.has(w.hanzi)) {
      err(`${label}: duplicate hanzi "${w.hanzi}" (already in ${allHanzi.get(w.hanzi)})`);
    } else {
      allHanzi.set(w.hanzi, w.id);
      for (const ch of w.hanzi) {
        if (/[\u4e00-\u9fff]/.test(ch)) uniqueCjkChars.add(ch);
      }
    }

    if (!w.pinyin || !pinyinRegex.test(w.pinyin) || /\d/.test(w.pinyin)) {
      err(`${label}: invalid pinyin "${w.pinyin}"`);
    }

    if (!w.meaningVi || w.meaningVi.trim().length < 1) {
      err(`${label}: empty meaningVi`);
    } else if (!viCharRegex.test(w.meaningVi) && w.meaningVi.length > 6) {
      warn(`${label}: meaningVi might lack Vietnamese diacritics: "${w.meaningVi}"`);
    }

    if (!validPos.has(w.pos)) {
      err(`${label}: invalid pos "${w.pos}"`);
    }

    if (w.level !== level) {
      err(`${label}: wrong level ${w.level}, expected ${level}`);
    }

    if (!Number.isInteger(w.lesson) || w.lesson < 1 || w.lesson > expectedLessons[level]) {
      err(`${label}: invalid lesson ${w.lesson}`);
    } else {
      summary[level].lessons.add(w.lesson);
    }

    if (!w.example || !w.example.hanzi || !w.example.pinyin || !w.example.meaningVi) {
      err(`${label}: incomplete example`);
    } else {
      if (!hanziRegex.test(w.example.hanzi)) err(`${label}: example.hanzi has no Chinese`);
      if (/\d/.test(w.example.pinyin)) err(`${label}: example.pinyin has digits "${w.example.pinyin}"`);
    }
  }

  for (let l = 1; l <= expectedLessons[level]; l++) {
    if (!summary[level].lessons.has(l)) {
      err(`HSK ${level} Lesson ${l} has 0 words!`);
    }
  }
}

// 2b. Validate hsk30_1.ts .. hsk30_4.ts (HSK 3.0 L1-4)
const hsk30Ids = new Set();
const hsk30Hanzi = new Map();
const hsk30Summary = {};

for (const level of [1, 2, 3, 4]) {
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
    else if (hsk30Ids.has(w.id) || allIds.has(w.id)) err(`${label}: duplicate id ${w.id}`);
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

    if (!w.pinyin || /\d/.test(w.pinyin)) {
      err(`${label}: invalid pinyin "${w.pinyin}"`);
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
      if (/\d/.test(w.example.pinyin)) err(`${label}: example.pinyin has digits "${w.example.pinyin}"`);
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

  if (themes.length !== 8) err(`Expected 8 DAILY_LIFE_THEMES, got ${themes.length}`);
  for (const t of themes) {
    if (!validDailyThemes.has(t.id)) err(`Invalid theme id "${t.id}"`);
    if (!t.nameVi || !t.descriptionVi) err(`Theme "${t.id}" has empty nameVi/descriptionVi`);
  }

  if (dailyWords.length !== 120) {
    err(`Expected 120 DAILY_LIFE_WORDS, got ${dailyWords.length}`);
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
    if (!w.pinyin || /\d/.test(w.pinyin)) err(`${label}: invalid pinyin "${w.pinyin}"`);
    if (!w.meaningVi || !w.usageNoteVi) err(`${label}: empty meaningVi or usageNoteVi`);
    if (!validPos.has(w.pos)) err(`${label}: invalid pos "${w.pos}"`);
    if (![1, 2, 3, 4].includes(w.level)) err(`${label}: invalid level ${w.level}`);
    if (!validDailyThemes.has(w.theme)) err(`${label}: invalid theme "${w.theme}"`);
    else dailyThemeCounts[w.theme] = (dailyThemeCounts[w.theme] || 0) + 1;
    if (!w.example || !w.example.hanzi || !w.example.pinyin || !w.example.meaningVi) {
      err(`${label}: incomplete example`);
    } else if (/\d/.test(w.example.pinyin)) {
      err(`${label}: example.pinyin has digits "${w.example.pinyin}"`);
    }
  }

  for (const themeId of validDailyThemes) {
    if (!dailyThemeCounts[themeId]) err(`DailyLife theme "${themeId}" has 0 words!`);
  }
}

// 4. Validate readingPassages.ts (24 HSK 2.0) + readingHsk30_1..4.ts (76 HSK 3.0) = 100 passages (25/level)
const readingPath = path.join(dataDir, 'readingPassages.ts');
const readingCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
const reading20Counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
const reading30Counts = { 1: 0, 2: 0, 3: 0, 4: 0 };
let totalReadingPassages = 0;
let totalReadingSentences = 0;
let totalReadingKeyVocab = 0;
let totalReadingQuestions = 0;
const rIds = new Set();

function validatePassageList(passages, expectedTotal, expectedPerLevel, standardTag, levelCounter) {
  if (passages.length !== expectedTotal) {
    err(`Expected ${expectedTotal} ${standardTag} reading passages, got ${passages.length}`);
  }
  for (const p of passages) {
    const label = `Reading(${p?.id ?? 'no-id'})`;
    if (!p.id || rIds.has(p.id)) err(`${label}: invalid/duplicate id`);
    else rIds.add(p.id);
    if (![1, 2, 3, 4].includes(p.level)) err(`${label}: invalid level ${p.level}`);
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
    if (!Array.isArray(p.keyVocab) || p.keyVocab.length < 6) {
      err(`${label}: expected 6+ keyVocab, got ${p.keyVocab?.length}`);
    } else {
      totalReadingKeyVocab += p.keyVocab.length;
      for (const kv of p.keyVocab) {
        if (!kv.hanzi || !kv.pinyin || !kv.meaningVi) err(`${label}: incomplete keyVocab`);
        if (kv.pinyin && /\d/.test(kv.pinyin)) err(`${label}: keyVocab "${kv.hanzi}" pinyin has digits "${kv.pinyin}"`);
        if (kv.hanzi && !joinedZh.includes(kv.hanzi)) {
          err(`${label}: keyVocab "${kv.hanzi}" does NOT appear in passage sentences!`);
        }
        if (kv.wordId && !allIds.has(kv.wordId) && !dailyIds.has(kv.wordId) && !hsk30Ids.has(kv.wordId)) {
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
  for (const lvl of [1, 2, 3, 4]) {
    if (levelCounter[lvl] !== expectedPerLevel) {
      err(`${standardTag} HSK ${lvl} reading passages: expected ${expectedPerLevel}, got ${levelCounter[lvl]}`);
    }
  }
}

if (!fs.existsSync(readingPath)) {
  err(`Missing file: ${readingPath}`);
} else {
  const passages20 = parseTsExport(readingPath, 'READING_PASSAGES');
  validatePassageList(passages20, 24, 6, 'HSK 2.0', reading20Counts);
}

const passages30All = [];
for (const lvl of [1, 2, 3, 4]) {
  const p30Path = path.join(dataDir, `readingHsk30_${lvl}.ts`);
  if (!fs.existsSync(p30Path)) {
    err(`Missing file: ${p30Path}`);
    continue;
  }
  const arr = parseTsExport(p30Path, `READING_HSK30_${lvl}`);
  if (arr.length !== 19) err(`readingHsk30_${lvl}.ts: expected 19 passages, got ${arr.length}`);
  passages30All.push(...arr);
}
validatePassageList(passages30All, 76, 19, 'HSK 3.0', reading30Counts);

if (totalReadingPassages !== 100) {
  err(`Expected 100 total reading passages (24 HSK 2.0 + 76 HSK 3.0), got ${totalReadingPassages}`);
}
for (const lvl of [1, 2, 3, 4]) {
  if (readingCounts[lvl] !== 25) {
    err(`Combined HSK ${lvl} reading passages: expected 25, got ${readingCounts[lvl]}`);
  }
}

// 5. Validate charInfo.ts (100% unique CJK coverage across HSK 2.0 + HSK 3.0 + DailyLife + Reading keyVocab)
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

// 6. Validate grammar.ts (48 points, 12 per level)
const grammarPath = path.join(dataDir, 'grammar.ts');
const grammarCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
if (!fs.existsSync(grammarPath)) {
  err(`Missing file: ${grammarPath}`);
} else {
  const grammarPoints = parseTsExport(grammarPath, 'GRAMMAR_POINTS');
  const gIds = new Set();
  for (const g of grammarPoints) {
    if (!g.id || gIds.has(g.id)) err(`grammar.ts invalid/duplicate id: "${g.id}"`);
    else gIds.add(g.id);
    if (![1, 2, 3, 4].includes(g.level)) err(`grammar ${g.id}: invalid level ${g.level}`);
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
  if (grammarPoints.length !== 48) err(`Expected 48 grammar points, got ${grammarPoints.length}`);
  for (const lvl of [1, 2, 3, 4]) {
    if (grammarCounts[lvl] !== 12) err(`HSK ${lvl} grammar: expected 12, got ${grammarCounts[lvl]}`);
  }
}

// 7. Validate sentenceOrders.ts (60 items, 15 per level)
const soPath = path.join(dataDir, 'sentenceOrders.ts');
const soCounts = { 1: 0, 2: 0, 3: 0, 4: 0 };
if (!fs.existsSync(soPath)) {
  err(`Missing file: ${soPath}`);
} else {
  const soItems = parseTsExport(soPath, 'SENTENCE_ORDER_ITEMS');
  const soIds = new Set();
  for (const item of soItems) {
    if (!item.id || soIds.has(item.id)) err(`sentenceOrders.ts invalid/duplicate id: "${item.id}"`);
    else soIds.add(item.id);
    if (![1, 2, 3, 4].includes(item.level)) err(`sentenceOrder ${item.id}: invalid level ${item.level}`);
    else soCounts[item.level]++;
    if (!Array.isArray(item.chunks) || item.chunks.length < 4 || item.chunks.length > 6) {
      err(`sentenceOrder ${item.id}: expected 4-6 chunks, got ${item.chunks?.length}`);
    }
    if (!item.pinyin || !item.meaningVi || !item.grammarHintVi) {
      err(`sentenceOrder ${item.id}: empty pinyin/meaningVi/grammarHintVi`);
    }
  }
  if (soItems.length !== 60) err(`Expected 60 sentence order items, got ${soItems.length}`);
  for (const lvl of [1, 2, 3, 4]) {
    if (soCounts[lvl] !== 15) err(`HSK ${lvl} sentence orders: expected 15, got ${soCounts[lvl]}`);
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

console.log('\n=== XueHanzi Data Validation Summary ===');
let grandTotal = 0;
for (const level of [1, 2, 3, 4]) {
  if (summary[level]) {
    grandTotal += summary[level].count;
    console.log(
      `HSK 2.0 L${level}: ${summary[level].count}/${expectedCounts[level]} words across ${summary[level].lessons.size}/${expectedLessons[level]} lessons`
    );
  }
}
console.log(`Total HSK 2.0 words: ${grandTotal} / 1200 | Unique IDs: ${allIds.size} | Unique Hanzi: ${allHanzi.size}`);

let grand30Total = 0;
for (const level of [1, 2, 3, 4]) {
  if (hsk30Summary[level]) {
    grand30Total += hsk30Summary[level].count;
    console.log(
      `HSK 3.0 L${level}: ${hsk30Summary[level].count}/${expectedHsk30Counts[level]} words across ${hsk30Summary[level].lessons.size}/${hsk30Summary[level].expectedUnits} units`
    );
  }
}
console.log(`Total HSK 3.0 words: ${grand30Total} / 3181 | Unique IDs: ${hsk30Ids.size} | Unique Hanzi: ${hsk30Hanzi.size}`);

console.log(`Daily-life words: ${dailyWordCount} / 120 across ${Object.keys(dailyThemeCounts).length}/8 themes (unique hanzi: ${dailyHanzi.size})`);
console.log(`Reading passages: HSK1=${readingCounts[1]}, HSK2=${readingCounts[2]}, HSK3=${readingCounts[3]}, HSK4=${readingCounts[4]} (total ${totalReadingPassages}/100: 24 HSK 2.0 + 76 HSK 3.0, ${totalReadingSentences} sentences, ${totalReadingKeyVocab} keyVocab, ${totalReadingQuestions} questions)`);
console.log(`Unique CJK chars covered in charInfo.ts: ${coveredChars} / ${uniqueCjkChars.size} (map size: ${charInfoCount})`);
console.log(`Grammar points: HSK1=${grammarCounts[1]}, HSK2=${grammarCounts[2]}, HSK3=${grammarCounts[3]}, HSK4=${grammarCounts[4]} (total ${Object.values(grammarCounts).reduce((a, b) => a + b, 0)}/48)`);
console.log(`Sentence orders: HSK1=${soCounts[1]}, HSK2=${soCounts[2]}, HSK3=${soCounts[3]}, HSK4=${soCounts[4]} (total ${Object.values(soCounts).reduce((a, b) => a + b, 0)}/60)`);
console.log(`Special polyphone/polysemy notes: ${specialNoteCount} (all ${requiredSpecialKeys.length} required keys checked)`);
console.log(`Errors: ${errors} | Warnings: ${warnings}`);

if (errors > 0) {
  process.exit(1);
}
console.log('ALL VALIDATIONS PASSED!');
