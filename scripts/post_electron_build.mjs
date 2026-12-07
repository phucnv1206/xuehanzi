import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const pkg = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'),
);
const version = process.env.npm_package_version || pkg.version;
const releaseDir = path.join(rootDir, 'release');

const setupSrc = path.join(releaseDir, `XueHanzi-Setup-v${version}.exe`);
const setupRoot = path.join(rootDir, 'XueHanzi-Setup.exe');
fs.copyFileSync(setupSrc, setupRoot);
console.log(`Copied release/XueHanzi-Setup-v${version}.exe -> XueHanzi-Setup.exe`);

const asarSrc = path.join(releaseDir, 'win-unpacked', 'resources', 'app.asar');
const asarOut = path.join(releaseDir, `app-v${version}.asar`);
fs.copyFileSync(asarSrc, asarOut);
console.log(`Copied app.asar -> release/app-v${version}.asar`);

// Auto-prune older versioned build artifacts in release/ so disk space stays lean
const versionedPattern =
  /^(?:app-v|XueHanzi-Setup-v)(\d+\.\d+\.\d+)\.(?:asar|exe|exe\.blockmap|zip)$/i;

let removedCount = 0;
let freedBytes = 0;
for (const entry of fs.readdirSync(releaseDir, { withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const match = entry.name.match(versionedPattern);
  if (!match || match[1] === version) continue;
  const fullPath = path.join(releaseDir, entry.name);
  try {
    freedBytes += fs.statSync(fullPath).size;
    fs.unlinkSync(fullPath);
    removedCount += 1;
  } catch (err) {
    console.warn(`Could not remove old release file ${entry.name}:`, err.message);
  }
}

if (removedCount > 0) {
  console.log(
    `Pruned ${removedCount} old release artifact(s) (${(freedBytes / 1048576).toFixed(2)} MB freed).`,
  );
}
