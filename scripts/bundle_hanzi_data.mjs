import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const charInfoPath = path.join(rootDir, 'src', 'data', 'charInfo.ts');
const srcDataDir = path.join(rootDir, 'node_modules', 'hanzi-writer-data');
const outDir = path.join(rootDir, 'public', 'hanzi-data');

if (!fs.existsSync(srcDataDir)) {
  console.error(
    `[bundle_hanzi_data] Missing ${srcDataDir}. Run "npm.cmd install -D hanzi-writer-data" first.`,
  );
  process.exit(1);
}

const charInfoSrc = fs.readFileSync(charInfoPath, 'utf8');
// Extract all unique CJK characters defined as keys in CHAR_INFO_MAP
const charSet = new Set();
const keyRe = /['"]([\u3400-\u9FFF])['"]\s*:\s*\{/g;
let match;
while ((match = keyRe.exec(charInfoSrc)) !== null) {
  charSet.add(match[1]);
}

fs.mkdirSync(outDir, { recursive: true });

let copied = 0;
let skipped = 0;
let totalBytes = 0;

for (const ch of charSet) {
  const srcFile = path.join(srcDataDir, `${ch}.json`);
  if (!fs.existsSync(srcFile)) {
    skipped += 1;
    continue;
  }
  const destFile = path.join(outDir, `${ch}.json`);
  fs.copyFileSync(srcFile, destFile);
  totalBytes += fs.statSync(destFile).size;
  copied += 1;
}

const totalMB = (totalBytes / (1024 * 1024)).toFixed(2);
console.log(
  `[bundle_hanzi_data] Extracted ${charSet.size} unique CJK chars -> copied ${copied} JSON files (${totalMB} MB) into public/hanzi-data/ (skipped ${skipped} unavailable).`,
);
