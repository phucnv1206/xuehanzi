const {
  app,
  BrowserWindow,
  ipcMain,
  Menu,
  nativeImage,
  net,
  protocol,
  session,
  shell,
  systemPreferences,
  Tray,
} = require('electron');
const { spawn, spawnSync } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const nodeNet = require('node:net');
const os = require('node:os');
const origFs = (() => {
  try {
    return require('original-fs');
  } catch {
    return fs;
  }
})();
const path = require('node:path');

const APP_SCHEME = 'app';
const APP_HOST = 'xuehanzi';
const APP_ORIGIN = `${APP_SCHEME}://${APP_HOST}`;
const SPLASH_FALLBACK_MS = 8000;

const GITHUB_OWNER = 'phucnv1206';
const GITHUB_REPO = 'xuehanzi';
const GITHUB_REPO_PREFIX = `/${GITHUB_OWNER}/${GITHUB_REPO}`.toLowerCase();
const GITHUB_RELEASES_URL = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases`;
const GITHUB_LATEST_WEB = `${GITHUB_RELEASES_URL}/latest`;
const GITHUB_LATEST_API = `https://api.github.com/repos/${GITHUB_OWNER}/${GITHUB_REPO}/releases/latest`;
const UPDATE_CHECK_TIMEOUT_MS = 8000;
const API_ENRICH_TIMEOUT_MS = 3000;
const MIN_VALID_ASAR_BYTES = 1_000_000;
const TTS_TIMEOUT_MS = 6000;
const TTS_MAX_CHARS = 300;
const TTS_BROWSER_UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

// Bản Beta (đóng gói bằng `npm run electron:build:beta`, xem electron-builder.beta.cjs)
// được đánh dấu bằng trường "xuehanziChannel": "beta" trong package.json đóng gói kèm.
// Bản chính thức không có trường này nên IS_BETA_BUILD = false và mọi thứ như cũ.
const PACKAGED_META = (() => {
  try {
    return JSON.parse(
      fs.readFileSync(path.join(app.getAppPath(), 'package.json'), 'utf8'),
    );
  } catch {
    return {};
  }
})();
const IS_BETA_BUILD = PACKAGED_META.xuehanziChannel === 'beta';
const APP_DISPLAY_NAME = IS_BETA_BUILD ? 'XueHanzi Beta' : 'XueHanzi';

// Kênh Beta tự cập nhật: bản Beta do GitHub Actions build (beta-channel.yml) mang
// số build > 0 và tự cập nhật từ Pre-release cố định "beta-channel". Bản Beta tự build
// trên máy có số build = 0 và không tự cập nhật. Bản chính thức không dùng kênh này
// (GitHub không bao giờ coi Pre-release là "latest").
const BETA_BUILD_NUMBER =
  IS_BETA_BUILD && Number.isInteger(PACKAGED_META.xuehanziBetaBuild)
    ? PACKAGED_META.xuehanziBetaBuild
    : 0;
const BETA_CHANNEL_TAG = 'beta-channel';
const BETA_CHANNEL_PAGE = `${GITHUB_RELEASES_URL}/tag/${BETA_CHANNEL_TAG}`;
const BETA_CHANNEL_DOWNLOAD = `${GITHUB_RELEASES_URL}/download/${BETA_CHANNEL_TAG}`;
const BETA_MANIFEST_NAME = 'beta-manifest.json';
const BETA_ASAR_NAME = 'app-beta.asar';
const BETA_INSTALLER_NAME = 'XueHanzi-Beta-Setup.exe';

// Ensure consistent %APPDATA%\XueHanzi storage directory across installs/upgrades
app.setName('XueHanzi');

// Thư mục dữ liệu theo từng kiểu chạy (bản chính thức KHÔNG đổi):
// - Bản chính thức đã cài: %APPDATA%\XueHanzi (như cũ).
// - Bản Beta đã cài:       %APPDATA%\XueHanzi-Beta (tách hẳn, kể cả mô hình giọng nói).
// - Chạy từ mã nguồn (npm run electron:dev, chưa đóng gói): %APPDATA%\XueHanzi-Dev,
//   riêng mô hình giọng nói (speech\) dùng chung thư mục của bản chính thức để
//   khỏi phải tải lại vài trăm MB (xem getSpeechBaseDir).
const SHARED_USER_DATA_DIR = app.getPath('userData');
if (IS_BETA_BUILD) {
  app.setPath('userData', path.join(app.getPath('appData'), 'XueHanzi-Beta'));
} else if (!app.isPackaged) {
  app.setPath('userData', path.join(app.getPath('appData'), 'XueHanzi-Dev'));
}
const SPEECH_USER_DATA_DIR = app.isPackaged
  ? app.getPath('userData')
  : SHARED_USER_DATA_DIR;

if (process.platform === 'win32') {
  app.setAppUserModelId(
    IS_BETA_BUILD ? 'com.xuehanzi.desktop.beta' : 'com.xuehanzi.desktop',
  );
}

// Chromium & V8 memory-reduction switches (must run before app.whenReady)
app.commandLine.appendSwitch('js-flags', '--max-old-space-size=256');
app.commandLine.appendSwitch(
  'disable-features',
  'Translate,MediaRouter,CalculateNativeWinOcclusion,SpareRendererForSitePerProcess,BackForwardCache',
);
app.commandLine.appendSwitch('disk-cache-size', '20971520');
app.commandLine.appendSwitch('renderer-process-limit', '2');

// Register privileged custom protocol BEFORE app is ready so localStorage is
// always bound to the fixed origin app://xuehanzi (persisted in %APPDATA%\XueHanzi)
protocol.registerSchemesAsPrivileged([
  {
    scheme: APP_SCHEME,
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true,
    },
  },
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.cjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.wasm': 'application/wasm',
};

let mainWindow = null;
let splashWindow = null;
let tray = null;
let isQuitting = false;
let isDownloadingUpdate = false;

const VALID_WORD_STATUSES = new Set(['new', 'learning', 'mastered']);
let trayState = {
  enabled: false,
  dateKey: '',
  words: [],
  pendingToggles: {},
};

function getDistDir() {
  return path.join(app.getAppPath(), 'dist');
}

function getIconPath() {
  const pngPath = path.join(app.getAppPath(), 'build', 'icon.png');
  if (fs.existsSync(pngPath)) return pngPath;
  return undefined;
}

function canHotUpdateNow() {
  if (
    !app.isPackaged ||
    (process.platform !== 'win32' && process.platform !== 'darwin')
  ) {
    return false;
  }
  try {
    const resourcesDir = process.resourcesPath;
    if (
      process.platform === 'darwin' &&
      resourcesDir.includes('/AppTranslocation/')
    ) {
      return false;
    }
    const asarPath = path.join(resourcesDir, 'app.asar');
    if (!origFs.existsSync(asarPath)) return false;
    // Probe real OS ACL writability on resourcesDir via unpatched original-fs
    const probePath = path.join(resourcesDir, `.update-probe-${process.pid}`);
    origFs.writeFileSync(probePath, '');
    origFs.unlinkSync(probePath);
    return true;
  } catch {
    return false;
  }
}

function parseSemver(raw) {
  const cleaned = String(raw || '').trim().replace(/^v/i, '');
  const [core, prerelease = ''] = cleaned.split('-', 2);
  const parts = core.split('.').map((n) => {
    const parsed = Number.parseInt(n, 10);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
  });
  return {
    major: parts[0] || 0,
    minor: parts[1] || 0,
    patch: parts[2] || 0,
    prerelease,
  };
}

function compareSemver(a, b) {
  const va = parseSemver(a);
  const vb = parseSemver(b);
  if (va.major !== vb.major) return va.major > vb.major ? 1 : -1;
  if (va.minor !== vb.minor) return va.minor > vb.minor ? 1 : -1;
  if (va.patch !== vb.patch) return va.patch > vb.patch ? 1 : -1;
  if (va.prerelease === vb.prerelease) return 0;
  if (!va.prerelease) return 1;
  if (!vb.prerelease) return -1;
  return va.prerelease.localeCompare(vb.prerelease);
}

function isAllowedDownloadUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || ''));
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (host === 'github.com') {
      return parsed.pathname.toLowerCase().startsWith(`${GITHUB_REPO_PREFIX}/`);
    }
    return (
      host === 'objects.githubusercontent.com' ||
      host === 'release-assets.githubusercontent.com'
    );
  } catch {
    return false;
  }
}

function sanitizeGithubUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || ''));
    if (
      parsed.protocol === 'https:' &&
      parsed.hostname.toLowerCase() === 'github.com' &&
      parsed.pathname.toLowerCase().startsWith(GITHUB_REPO_PREFIX)
    ) {
      return parsed.toString();
    }
  } catch {
    // Fallback below
  }
  return GITHUB_RELEASES_URL;
}

function escapePsSingleQuote(str) {
  return String(str).replace(/'/g, "''");
}

function emitUpdateProgress(payload) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send('updater:progress', payload);
  }
}

function resolveGithubLatestRedirect(method, userAgent, timeoutMs) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const req = net.request({
      url: GITHUB_LATEST_WEB,
      method,
      redirect: 'manual',
    });
    req.setHeader('User-Agent', userAgent);

    const finish = (fn, value) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn(value);
    };

    const timer = setTimeout(() => {
      const err = new Error('Hết thời gian kết nối máy chủ cập nhật');
      err.name = 'AbortError';
      finish(reject, err);
      try {
        req.abort();
      } catch {
        // Ignore abort errors
      }
    }, timeoutMs);

    req.on('redirect', (statusCode, _method, redirectUrl) => {
      let location = '';
      if (redirectUrl) {
        try {
          location = new URL(redirectUrl, GITHUB_LATEST_WEB).toString();
        } catch {
          location = String(redirectUrl);
        }
      }
      finish(resolve, { statusCode: statusCode || 302, location });
      try {
        req.abort();
      } catch {
        // Ignore abort errors after resolving redirect target
      }
    });

    req.on('response', (res) => {
      const rawLoc = res.headers?.location;
      const locStr = Array.isArray(rawLoc) ? rawLoc[0] : rawLoc || '';
      let location = '';
      if (locStr) {
        try {
          location = new URL(locStr, GITHUB_LATEST_WEB).toString();
        } catch {
          location = String(locStr);
        }
      }
      finish(resolve, { statusCode: res.statusCode || 0, location });
      try {
        req.abort();
      } catch {
        // Ignore abort errors
      }
    });

    req.on('error', (err) => {
      finish(reject, err);
    });

    req.end();
  });
}

async function streamDownloadFile(url, destPath, mode, initialMessage) {
  if (!isAllowedDownloadUrl(url)) {
    return {
      ok: false,
      status: 0,
      error: 'Liên kết tải xuống không hợp lệ hoặc không thuộc kho GitHub chính thức.',
    };
  }

  let fileStream = null;
  try {
    const response = await net.fetch(url, {
      method: 'GET',
      redirect: 'follow',
      headers: {
        'User-Agent': `XueHanzi/${app.getVersion()}`,
        Accept: 'application/octet-stream',
      },
    });

    if (!response.ok || !response.body) {
      return {
        ok: false,
        status: response.status,
        error: `Không thể tải gói cập nhật (HTTP ${response.status})`,
      };
    }

    if (response.url && !isAllowedDownloadUrl(response.url)) {
      return {
        ok: false,
        status: 0,
        error: 'Máy chủ chuyển hướng tải xuống không được phép.',
      };
    }

    const total = Number.parseInt(
      response.headers.get('content-length') || '0',
      10,
    );
    const totalBytes = Number.isFinite(total) && total > 0 ? total : 0;

    fileStream = origFs.createWriteStream(destPath);
    const reader = response.body.getReader();
    let transferred = 0;
    let lastEmitAt = 0;

    const emit = (force = false) => {
      const now = Date.now();
      if (!force && now - lastEmitAt < 120) return;
      lastEmitAt = now;
      const percent =
        totalBytes > 0
          ? Math.min(100, Math.round((transferred / totalBytes) * 100))
          : 0;
      emitUpdateProgress({
        stage: 'downloading',
        mode,
        percent,
        transferred,
        total: totalBytes,
        message: initialMessage,
      });
    };

    emit(true);

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value && value.byteLength > 0) {
        const buf = Buffer.from(value);
        transferred += buf.byteLength;
        if (!fileStream.write(buf)) {
          await new Promise((resolve) => fileStream.once('drain', resolve));
        }
        emit(false);
      }
    }

    await new Promise((resolve, reject) => {
      fileStream.on('finish', resolve);
      fileStream.on('error', reject);
      fileStream.end();
    });
    fileStream = null;

    const stat = await origFs.promises.stat(destPath);
    emit(true);

    return { ok: true, status: response.status, size: stat.size };
  } catch (err) {
    if (fileStream) {
      try {
        fileStream.destroy();
      } catch {
        // Ignore close error
      }
    }
    try {
      if (origFs.existsSync(destPath)) origFs.unlinkSync(destPath);
    } catch {
      // Ignore cleanup error
    }
    return {
      ok: false,
      status: 0,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

async function isValidAsarFile(filePath) {
  try {
    const stat = await origFs.promises.stat(filePath);
    if (!stat || stat.size <= MIN_VALID_ASAR_BYTES) return false;
    const fd = await origFs.promises.open(filePath, 'r');
    try {
      const header = Buffer.alloc(4);
      const { bytesRead } = await fd.read(header, 0, 4, 0);
      if (bytesRead < 4) return false;
      // Valid Chromium/Electron ASAR pickle header starts with uint32 LE === 4
      return header.readUInt32LE(0) === 4;
    } finally {
      await fd.close();
    }
  } catch {
    return false;
  }
}

function escapeVbsString(str) {
  return String(str).replace(/"/g, '""');
}

function spawnDetachedPsScript(scriptPath, scriptContent) {
  const vbsPath = `${scriptPath}.vbs`;
  const systemRoot = process.env.SystemRoot || 'C:\\Windows';
  const psExe = path.join(
    systemRoot,
    'System32',
    'WindowsPowerShell',
    'v1.0',
    'powershell.exe',
  );
  const wscriptExe = path.join(systemRoot, 'System32', 'wscript.exe');

  // Ensure companion .vbs launcher is also cleaned up after the .ps1 runs
  const fullPsContent = `${scriptContent.trimEnd()}\r\nRemove-Item -LiteralPath '${escapePsSingleQuote(vbsPath)}' -Force -ErrorAction SilentlyContinue\r\nRemove-Item -LiteralPath $PSCommandPath -Force -ErrorAction SilentlyContinue\r\n`;

  // Write .ps1 with UTF-8 BOM so Windows PowerShell 5.1 reads accented paths cleanly
  origFs.writeFileSync(scriptPath, `\uFEFF${fullPsContent}`, 'utf8');

  // Write companion .vbs launcher in UTF-16LE with BOM so wscript.exe handles Unicode paths cleanly
  const cmd = `""${escapeVbsString(psExe)}"" -NoProfile -NonInteractive -WindowStyle Hidden -ExecutionPolicy Bypass -File ""${escapeVbsString(scriptPath)}""`;
  const vbsContent = `CreateObject("WScript.Shell").Run "${cmd}", 0, False\r\n`;
  const vbsBuf = Buffer.concat([
    Buffer.from([0xff, 0xfe]),
    Buffer.from(vbsContent, 'utf16le'),
  ]);
  origFs.writeFileSync(vbsPath, vbsBuf);

  const child = spawn(wscriptExe, ['//nologo', vbsPath], {
    detached: true,
    stdio: 'ignore',
    windowsHide: true,
  });
  child.unref();
}

function escapePosixSingleQuote(str) {
  return String(str).replace(/'/g, "'\\''");
}

function getMacAppBundlePath() {
  if (process.platform !== 'darwin' || !process.resourcesPath) return '';
  const candidate = path.resolve(process.resourcesPath, '..', '..');
  return candidate.endsWith('.app') ? candidate : '';
}

function spawnDetachedMacScript(scriptPath, scriptContent) {
  const fullShContent = `${scriptContent.trimEnd()}\nrm -f -- '${escapePosixSingleQuote(scriptPath)}' >/dev/null 2>&1 || true\n`;
  origFs.writeFileSync(scriptPath, fullShContent, { encoding: 'utf8', mode: 0o700 });
  const child = spawn('/bin/sh', [scriptPath], {
    detached: true,
    stdio: 'ignore',
  });
  child.unref();
}

// Kiểm tra kênh Beta: đọc beta-manifest.json trong Pre-release "beta-channel",
// so số build (số nguyên, không dùng compareSemver vì "beta.9" > "beta.12" theo chữ).
// Trả về cùng dạng kết quả với updater:check của bản chính thức để giao diện dùng chung.
async function checkBetaChannelUpdate(currentVersion, hotUpdateEligible) {
  const baseResult = {
    currentVersion,
    latestVersion: currentVersion,
    releaseUrl: BETA_CHANNEL_PAGE,
    releaseNotes: '',
    downloadUrl: '',
    assetName: '',
    assetSize: 0,
    asarUrl: '',
    asarName: '',
    asarSize: 0,
    canHotUpdate: hotUpdateEligible,
  };

  // Beta tự build trên máy, hoặc không phải Windows: không tự cập nhật.
  if (!BETA_BUILD_NUMBER || process.platform !== 'win32') {
    return { ...baseResult, status: 'up-to-date' };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), UPDATE_CHECK_TIMEOUT_MS);
  try {
    const res = await net.fetch(`${BETA_CHANNEL_DOWNLOAD}/${BETA_MANIFEST_NAME}`, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
      headers: { 'User-Agent': `XueHanzi-Beta/${currentVersion}` },
    });
    if (res.status === 404) {
      // Kênh chưa có bản nào.
      return { ...baseResult, status: 'up-to-date' };
    }
    if (!res.ok) {
      return {
        ...baseResult,
        status: 'error',
        error: `Kênh Beta trả về mã lỗi ${res.status}`,
      };
    }

    const manifest = await res.json();
    const latestBuild = Number.isInteger(manifest?.build) ? manifest.build : 0;
    if (latestBuild <= BETA_BUILD_NUMBER) {
      return { ...baseResult, status: 'up-to-date' };
    }

    const latestVersion =
      typeof manifest?.version === 'string' && manifest.version.trim()
        ? manifest.version.trim()
        : `${currentVersion} (build ${latestBuild})`;
    // Chỉ thay app.asar khi bản mới dùng cùng phiên bản Electron; nếu khác thì
    // cài lại bằng file cài đầy đủ cho an toàn.
    const sameElectron =
      typeof manifest?.electron === 'string' &&
      manifest.electron === process.versions.electron;
    const asarSize = Number.isFinite(manifest?.asarSize) ? manifest.asarSize : 0;
    const installerSize = Number.isFinite(manifest?.installerSize)
      ? manifest.installerSize
      : 0;

    return {
      ...baseResult,
      status: 'available',
      latestVersion,
      releaseNotes: typeof manifest?.notes === 'string' ? manifest.notes : '',
      downloadUrl: `${BETA_CHANNEL_DOWNLOAD}/${BETA_INSTALLER_NAME}`,
      assetName: BETA_INSTALLER_NAME,
      assetSize: installerSize,
      asarUrl: sameElectron ? `${BETA_CHANNEL_DOWNLOAD}/${BETA_ASAR_NAME}` : '',
      asarName: sameElectron ? BETA_ASAR_NAME : '',
      asarSize: sameElectron ? asarSize : 0,
      canHotUpdate: hotUpdateEligible && sameElectron,
    };
  } catch (err) {
    const message =
      err && err.name === 'AbortError'
        ? 'Hết thời gian kết nối kênh Beta'
        : err instanceof Error
          ? err.message
          : String(err);
    return { ...baseResult, status: 'error', error: message };
  } finally {
    clearTimeout(timer);
  }
}

function registerUpdaterIpc() {
  ipcMain.handle('updater:check', async () => {
    const currentVersion = app.getVersion();
    const hotUpdateEligible = canHotUpdateNow();

    // Bản Beta KHÔNG bao giờ xem bản chính thức (nếu không sẽ bị code chính thức
    // đè lên code đang thử); nó chỉ xem kênh beta-channel.
    if (IS_BETA_BUILD) {
      return checkBetaChannelUpdate(currentVersion, hotUpdateEligible);
    }

    try {
      const userAgent = `XueHanzi/${currentVersion}`;
      const tagRe = /\/releases\/tag\/([^/?#]+)$/;
      const isRedirectStatus = (status) =>
        status === 301 ||
        status === 302 ||
        status === 303 ||
        status === 307 ||
        status === 308;

      // Primary check via Electron net.request redirect event
      // (zero GitHub API rate limit, respects Windows system proxies, single round-trip!)
      let result = await resolveGithubLatestRedirect(
        'HEAD',
        userAgent,
        UPDATE_CHECK_TIMEOUT_MS,
      );

      // Fallback to GET if HEAD wasn't redirected or rejected (e.g. 405)
      if (
        result.statusCode !== 404 &&
        !tagRe.test(result.location) &&
        !/\/releases\/?$/i.test(result.location)
      ) {
        result = await resolveGithubLatestRedirect(
          'GET',
          userAgent,
          UPDATE_CHECK_TIMEOUT_MS,
        );
      }

      const resolvedUrl = result.location;

      if (result.statusCode === 404 || /\/releases\/?$/i.test(resolvedUrl)) {
        return {
          status: 'up-to-date',
          currentVersion,
          latestVersion: currentVersion,
          releaseUrl: GITHUB_RELEASES_URL,
          releaseNotes: '',
          downloadUrl: '',
          assetName: '',
          assetSize: 0,
          asarUrl: '',
          asarName: '',
          asarSize: 0,
          canHotUpdate: hotUpdateEligible,
        };
      }

      if (
        !(result.statusCode >= 200 && result.statusCode < 300) &&
        !isRedirectStatus(result.statusCode)
      ) {
        return {
          status: 'error',
          currentVersion,
          latestVersion: currentVersion,
          releaseUrl: GITHUB_RELEASES_URL,
          releaseNotes: '',
          downloadUrl: '',
          assetName: '',
          assetSize: 0,
          asarUrl: '',
          asarName: '',
          asarSize: 0,
          canHotUpdate: hotUpdateEligible,
          error: `GitHub trả về mã lỗi ${result.statusCode}`,
        };
      }

      const tagMatch = resolvedUrl.match(tagRe);
      if (!tagMatch) {
        return {
          status: 'error',
          currentVersion,
          latestVersion: currentVersion,
          releaseUrl: GITHUB_RELEASES_URL,
          releaseNotes: '',
          downloadUrl: '',
          assetName: '',
          assetSize: 0,
          asarUrl: '',
          asarName: '',
          asarSize: 0,
          canHotUpdate: hotUpdateEligible,
          error: 'Không xác định được phiên bản phát hành mới nhất.',
        };
      }

      const tagName = decodeURIComponent(tagMatch[1]);
      const latestVersion = tagName.replace(/^v/i, '');
      const releaseUrl = sanitizeGithubUrl(resolvedUrl);
      const encodedTag = encodeURIComponent(tagName);
      const isMac = process.platform === 'darwin';
      const macArch = process.arch === 'arm64' ? 'arm64' : 'x64';
      let assetName = isMac
        ? `XueHanzi-${tagName}-mac-${macArch}.dmg`
        : `XueHanzi-Setup-${tagName}.exe`;
      let downloadUrl = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/download/${encodedTag}/${encodeURIComponent(assetName)}`;
      let asarName = `app-${tagName}.asar`;
      let asarUrl = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/download/${encodedTag}/${encodeURIComponent(asarName)}`;
      let releaseNotes = '';
      let assetSize = 0;
      let asarSize = 0;

      const isNewer =
        Boolean(latestVersion) &&
        compareSemver(latestVersion, currentVersion) > 0;

      // Optional non-blocking enrichment from GitHub API (never fails on 403/429!)
      if (isNewer) {
        const apiController = new AbortController();
        const apiTimer = setTimeout(
          () => apiController.abort(),
          API_ENRICH_TIMEOUT_MS,
        );
        try {
          const apiRes = await net.fetch(GITHUB_LATEST_API, {
            method: 'GET',
            signal: apiController.signal,
            headers: {
              'User-Agent': `XueHanzi/${currentVersion}`,
              Accept: 'application/vnd.github+json',
            },
          });
          if (apiRes.ok) {
            const data = await apiRes.json();
            if (typeof data?.body === 'string') {
              releaseNotes = data.body;
            }
            const assets = Array.isArray(data?.assets) ? data.assets : [];
            const installerAsset = isMac
              ? assets.find(
                  (a) =>
                    typeof a?.name === 'string' &&
                    new RegExp(`mac-${macArch}\\.dmg$`, 'i').test(a.name) &&
                    typeof a?.browser_download_url === 'string',
                ) ||
                assets.find(
                  (a) =>
                    typeof a?.name === 'string' &&
                    /universal.*\.dmg$/i.test(a.name) &&
                    typeof a?.browser_download_url === 'string',
                ) ||
                assets.find(
                  (a) =>
                    typeof a?.name === 'string' &&
                    a.name.toLowerCase().endsWith('.dmg') &&
                    !new RegExp(
                      macArch === 'arm64' ? '(?:^|[-_])x64' : '(?:^|[-_])arm64',
                      'i',
                    ).test(a.name) &&
                    typeof a?.browser_download_url === 'string',
                )
              : assets.find(
                  (a) =>
                    typeof a?.name === 'string' &&
                    /^XueHanzi-Setup.*\.exe$/i.test(a.name) &&
                    typeof a?.browser_download_url === 'string',
                ) ||
                assets.find(
                  (a) =>
                    typeof a?.name === 'string' &&
                    a.name.toLowerCase().endsWith('.exe') &&
                    typeof a?.browser_download_url === 'string',
                );
            if (installerAsset) {
              assetName = installerAsset.name;
              downloadUrl = installerAsset.browser_download_url;
              if (typeof installerAsset.size === 'number') {
                assetSize = installerAsset.size;
              }
            }

            const asarAsset = assets.find(
              (a) =>
                typeof a?.name === 'string' &&
                a.name.toLowerCase().endsWith('.asar') &&
                typeof a?.browser_download_url === 'string',
            );
            if (asarAsset) {
              asarName = asarAsset.name;
              asarUrl = asarAsset.browser_download_url;
              if (typeof asarAsset.size === 'number') {
                asarSize = asarAsset.size;
              }
            }
          }
        } catch {
          // Silently fall back to direct releases/download URLs when API is rate-limited
        } finally {
          clearTimeout(apiTimer);
        }
      }

      return {
        status: isNewer ? 'available' : 'up-to-date',
        currentVersion,
        latestVersion: latestVersion || currentVersion,
        releaseUrl,
        releaseNotes,
        downloadUrl: isNewer ? downloadUrl : '',
        assetName: isNewer ? assetName : '',
        assetSize: isNewer ? assetSize : 0,
        asarUrl: isNewer ? asarUrl : '',
        asarName: isNewer ? asarName : '',
        asarSize: isNewer ? asarSize : 0,
        canHotUpdate: hotUpdateEligible,
      };
    } catch (err) {
      const message =
        err && err.name === 'AbortError'
          ? 'Hết thời gian kết nối máy chủ cập nhật'
          : err instanceof Error
            ? err.message
            : String(err);
      return {
        status: 'error',
        currentVersion,
        latestVersion: currentVersion,
        releaseUrl: GITHUB_RELEASES_URL,
        releaseNotes: '',
        downloadUrl: '',
        assetName: '',
        assetSize: 0,
        asarUrl: '',
        asarName: '',
        asarSize: 0,
        canHotUpdate: hotUpdateEligible,
        error: message,
      };
    }
  });

  ipcMain.handle(
    'updater:download-and-install',
    async (_event, payload = {}) => {
      if (IS_BETA_BUILD && !BETA_BUILD_NUMBER) {
        return {
          ok: false,
          error:
            'Bản Beta tự build trên máy không tự cập nhật. Cài bản từ trang beta-channel để nhận bản mới tự động.',
        };
      }
      if (isDownloadingUpdate) {
        return { ok: false, error: 'Đang tải bản cập nhật...' };
      }

      const downloadUrl =
        typeof payload?.downloadUrl === 'string' ? payload.downloadUrl : '';
      const rawExeName =
        typeof payload?.assetName === 'string' && payload.assetName.trim()
          ? payload.assetName.trim()
          : 'XueHanzi-Setup.exe';
      const asarUrl =
        typeof payload?.asarUrl === 'string' ? payload.asarUrl : '';
      const rawAsarName =
        typeof payload?.asarName === 'string' && payload.asarName.trim()
          ? payload.asarName.trim()
          : 'app-update.asar';

      isDownloadingUpdate = true;

      try {
        // 1. Primary Path: Ultra-lightweight app.asar hot-update (~6.4 MB, ~2s, zero wizard!)
        if (canHotUpdateNow() && asarUrl && isAllowedDownloadUrl(asarUrl)) {
          let safeAsarName = path
            .basename(rawAsarName)
            .replace(/[^a-zA-Z0-9._-]/g, '_');
          if (!safeAsarName.toLowerCase().endsWith('.asar')) {
            safeAsarName = `${safeAsarName}.asar`;
          }
          const tempAsarPath = path.join(app.getPath('temp'), safeAsarName);

          const dl = await streamDownloadFile(
            asarUrl,
            tempAsarPath,
            'asar',
            'Đang tải gói cập nhật nhanh...',
          );

          if (dl.ok) {
            const validAsar = await isValidAsarFile(tempAsarPath);
            if (validAsar) {
              emitUpdateProgress({
                stage: 'applying',
                mode: 'asar',
                percent: 100,
                transferred: dl.size,
                total: dl.size,
                message:
                  'Đang áp dụng bản cập nhật (bảo toàn 100% dữ liệu học)...',
              });

              const targetAsar = path.join(process.resourcesPath, 'app.asar');
              const backupAsar = path.join(
                process.resourcesPath,
                'app.asar.bak',
              );
              const exePath = process.execPath;

              if (process.platform === 'win32') {
                const scriptPath = path.join(
                  app.getPath('temp'),
                  'xuehanzi-apply-update.ps1',
                );

                const psScript = `
$ErrorActionPreference = 'Stop'
$targetPid = ${process.pid}
$tempAsar = '${escapePsSingleQuote(tempAsarPath)}'
$targetAsar = '${escapePsSingleQuote(targetAsar)}'
$backupAsar = '${escapePsSingleQuote(backupAsar)}'
$exePath = '${escapePsSingleQuote(exePath)}'
$logPath = Join-Path $env:TEMP 'xuehanzi-update.log'

for ($i = 0; $i -lt 75; $i++) {
  if (-not (Get-Process -Id $targetPid -ErrorAction SilentlyContinue)) { break }
  Start-Sleep -Milliseconds 200
}
Start-Sleep -Milliseconds 300

$backedUp = $false
try {
  # Retry up to 25 times (7.5s) while Electron GPU/Renderer child processes release app.asar
  for ($attempt = 0; $attempt -lt 25; $attempt++) {
    try {
      if (Test-Path -LiteralPath $backupAsar) {
        Remove-Item -LiteralPath $backupAsar -Force -ErrorAction SilentlyContinue
      }
      Move-Item -LiteralPath $targetAsar -Destination $backupAsar -Force
      $backedUp = $true
      break
    } catch {
      Start-Sleep -Milliseconds 300
    }
  }
  if (-not $backedUp) { throw 'Could not back up existing app.asar (file lock timeout)' }

  # Use Copy-Item so cross-drive installs (e.g. C: temp -> D: install dir) never fail
  $copied = $false
  for ($attempt = 0; $attempt -lt 25; $attempt++) {
    try {
      Copy-Item -LiteralPath $tempAsar -Destination $targetAsar -Force
      $copied = $true
      break
    } catch {
      Start-Sleep -Milliseconds 300
    }
  }
  if (-not $copied) { throw 'Could not copy updated app.asar into place' }

  Remove-Item -LiteralPath $tempAsar -Force -ErrorAction SilentlyContinue
  Remove-Item -LiteralPath $backupAsar -Force -ErrorAction SilentlyContinue
} catch {
  $errMsg = "$(Get-Date -Format 'o') [ASAR Hot-Update Error] $($_.Exception.Message)"
  try { Set-Content -LiteralPath $logPath -Value $errMsg -Encoding UTF8 } catch {}
  if ($backedUp -and (Test-Path -LiteralPath $backupAsar)) {
    for ($r = 0; $r -lt 10; $r++) {
      try {
        if (-not (Test-Path -LiteralPath $targetAsar)) {
          Move-Item -LiteralPath $backupAsar -Destination $targetAsar -Force
        } else {
          Copy-Item -LiteralPath $backupAsar -Destination $targetAsar -Force
          Remove-Item -LiteralPath $backupAsar -Force -ErrorAction SilentlyContinue
        }
        break
      } catch {
        Start-Sleep -Milliseconds 300
      }
    }
  }
  Remove-Item -LiteralPath $tempAsar -Force -ErrorAction SilentlyContinue
}

if (Test-Path -LiteralPath $exePath) {
  Start-Process -FilePath $exePath
}
`.trimStart();

                spawnDetachedPsScript(scriptPath, psScript);
              } else if (process.platform === 'darwin') {
                const appBundle = getMacAppBundlePath();
                const scriptPath = path.join(
                  app.getPath('temp'),
                  'xuehanzi-apply-update.sh',
                );
                const shScript = `#!/bin/sh
TARGET_PID=${process.pid}
TEMP_ASAR='${escapePosixSingleQuote(tempAsarPath)}'
TARGET_ASAR='${escapePosixSingleQuote(targetAsar)}'
BACKUP_ASAR='${escapePosixSingleQuote(backupAsar)}'
APP_BUNDLE='${escapePosixSingleQuote(appBundle)}'
EXE_PATH='${escapePosixSingleQuote(exePath)}'
LOG_PATH='/tmp/xuehanzi-update.log'

i=0
while [ "$i" -lt 75 ]; do
  if ! kill -0 "$TARGET_PID" 2>/dev/null; then
    break
  fi
  sleep 0.2
  i=$((i + 1))
done
sleep 0.3

BACKED_UP=0
if mv -f "$TARGET_ASAR" "$BACKUP_ASAR" 2>/dev/null; then
  BACKED_UP=1
  if cp -f "$TEMP_ASAR" "$TARGET_ASAR" 2>/dev/null; then
    rm -f "$TEMP_ASAR" "$BACKUP_ASAR" 2>/dev/null || true
    if [ -n "$APP_BUNDLE" ] && [ -d "$APP_BUNDLE" ]; then
      /usr/bin/xattr -dr com.apple.quarantine "$APP_BUNDLE" >/dev/null 2>&1 || true
      /usr/bin/codesign --force --deep --sign - "$APP_BUNDLE" >/dev/null 2>&1 || true
    fi
  else
    echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) [ASAR Hot-Update Error] Failed to copy updated app.asar" > "$LOG_PATH"
    if [ "$BACKED_UP" -eq 1 ] && [ -f "$BACKUP_ASAR" ]; then
      mv -f "$BACKUP_ASAR" "$TARGET_ASAR" 2>/dev/null || cp -f "$BACKUP_ASAR" "$TARGET_ASAR" 2>/dev/null || true
    fi
    rm -f "$TEMP_ASAR" 2>/dev/null || true
  fi
else
  echo "$(date -u +%Y-%m-%dT%H:%M:%SZ) [ASAR Hot-Update Error] Failed to back up existing app.asar" > "$LOG_PATH"
  rm -f "$TEMP_ASAR" 2>/dev/null || true
fi

if [ -n "$APP_BUNDLE" ] && [ -d "$APP_BUNDLE" ]; then
  /usr/bin/open -n "$APP_BUNDLE" >/dev/null 2>&1 || "$EXE_PATH" >/dev/null 2>&1 &
elif [ -x "$EXE_PATH" ]; then
  "$EXE_PATH" >/dev/null 2>&1 &
fi
`;
                spawnDetachedMacScript(scriptPath, shScript);
              }

              emitUpdateProgress({
                stage: 'restarting',
                mode: 'asar',
                percent: 100,
                transferred: dl.size,
                total: dl.size,
                message: 'Đang khởi động lại XueHanzi...',
              });

              setTimeout(() => {
                isQuitting = true;
                app.quit();
              }, 600);

              return { ok: true, mode: 'asar', filePath: tempAsarPath };
            }

            // Invalid/corrupted ASAR downloaded -> clean up and fall back to installer
            try {
              if (origFs.existsSync(tempAsarPath)) {
                origFs.unlinkSync(tempAsarPath);
              }
            } catch {
              // Ignore cleanup error
            }
          }
        }

        // 2. Fallback Path: Silent in-place NSIS installer on Windows, or .dmg mount on macOS
        if (!downloadUrl || !isAllowedDownloadUrl(downloadUrl)) {
          throw new Error(
            'Liên kết tải bộ cài đặt không hợp lệ hoặc không thuộc kho GitHub chính thức.',
          );
        }

        if (process.platform === 'darwin') {
          let safeDmgName = path
            .basename(rawExeName || 'XueHanzi-mac.dmg')
            .replace(/[^a-zA-Z0-9._-]/g, '_');
          if (!safeDmgName.toLowerCase().endsWith('.dmg')) {
            safeDmgName = `${safeDmgName}.dmg`;
          }
          let destDir = app.getPath('temp');
          try {
            destDir = app.getPath('downloads') || destDir;
          } catch {
            // fallback to temp
          }
          const destDmgPath = path.join(destDir, safeDmgName);

          const dlDmg = await streamDownloadFile(
            downloadUrl,
            destDmgPath,
            'installer',
            'Đang tải bộ cài đặt .dmg bản mới...',
          );

          if (!dlDmg.ok || !dlDmg.size || dlDmg.size <= 0) {
            throw new Error(
              dlDmg.error || 'Không thể tải tệp cài đặt .dmg bản cập nhật.',
            );
          }

          emitUpdateProgress({
            stage: 'applying',
            mode: 'installer',
            percent: 100,
            transferred: dlDmg.size,
            total: dlDmg.size,
            message: 'Đang mở tệp cài đặt .dmg...',
          });

          const openErr = await shell.openPath(destDmgPath);
          if (openErr) {
            throw new Error(`Không thể mở tệp cài đặt .dmg: ${openErr}`);
          }

          emitUpdateProgress({
            stage: 'restarting',
            mode: 'installer',
            percent: 100,
            transferred: dlDmg.size,
            total: dlDmg.size,
            message:
              'Đã tải và mở bộ cài .dmg — hãy kéo XueHanzi vào Applications để hoàn tất cập nhật.',
          });

          return { ok: true, mode: 'installer', filePath: destDmgPath };
        }

        let safeExeName = path
          .basename(rawExeName)
          .replace(/[^a-zA-Z0-9._-]/g, '_');
        if (!safeExeName.toLowerCase().endsWith('.exe')) {
          safeExeName = `${safeExeName}.exe`;
        }
        const tempExePath = path.join(app.getPath('temp'), safeExeName);

        const dlExe = await streamDownloadFile(
          downloadUrl,
          tempExePath,
          'installer',
          'Đang tải bộ cài đặt bản mới...',
        );

        if (!dlExe.ok || !dlExe.size || dlExe.size <= 0) {
          throw new Error(
            dlExe.error || 'Không thể tải tệp cài đặt bản cập nhật.',
          );
        }

        emitUpdateProgress({
          stage: 'applying',
          mode: 'installer',
          percent: 100,
          transferred: dlExe.size,
          total: dlExe.size,
          message:
            'Đang cài đặt bản cập nhật mới (bảo toàn 100% dữ liệu học)...',
        });

        const exePath = process.execPath;
        const installDir = path.dirname(exePath);
        const scriptPath = path.join(
          app.getPath('temp'),
          'xuehanzi-install-update.ps1',
        );

        const psInstallerScript = `
$ErrorActionPreference = 'SilentlyContinue'
$targetPid = ${process.pid}
$installerPath = '${escapePsSingleQuote(tempExePath)}'
$installDir = '${escapePsSingleQuote(installDir)}'
$exePath = '${escapePsSingleQuote(exePath)}'

for ($i = 0; $i -lt 75; $i++) {
  if (-not (Get-Process -Id $targetPid -ErrorAction SilentlyContinue)) { break }
  Start-Sleep -Milliseconds 200
}
Start-Sleep -Milliseconds 300

if (Test-Path -LiteralPath $installerPath) {
  Start-Process -FilePath $installerPath -ArgumentList "/S /D=$installDir" -Wait
  Remove-Item -LiteralPath $installerPath -Force -ErrorAction SilentlyContinue
}

if (Test-Path -LiteralPath $exePath) {
  Start-Process -FilePath $exePath
}
`.trimStart();

        spawnDetachedPsScript(scriptPath, psInstallerScript);

        emitUpdateProgress({
          stage: 'restarting',
          mode: 'installer',
          percent: 100,
          transferred: dlExe.size,
          total: dlExe.size,
          message: 'Đang khởi động lại XueHanzi...',
        });

        setTimeout(() => {
          isQuitting = true;
          app.quit();
        }, 600);

        return { ok: true, mode: 'installer', filePath: tempExePath };
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        emitUpdateProgress({
          stage: 'error',
          mode: canHotUpdateNow() ? 'asar' : 'installer',
          percent: 0,
          transferred: 0,
          total: 0,
          message,
        });
        return { ok: false, error: message };
      } finally {
        isDownloadingUpdate = false;
      }
    },
  );

  ipcMain.handle('updater:open-releases', async (_event, url) => {
    const safeUrl = sanitizeGithubUrl(url);
    await shell.openExternal(safeUrl);
    return { ok: true, url: safeUrl };
  });
}

function isLikelyMp3Buffer(buf) {
  if (!buf || buf.byteLength <= 256) return false;
  // ID3v2 header ("ID3") or MPEG audio frame sync (0xFF 0xE0..0xFF)
  const hasId3 = buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33;
  const hasMpegSync = buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0;
  return hasId3 || hasMpegSync;
}

async function fetchTtsAudio(url, timeoutMs, extraHeaders = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await net.fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': TTS_BROWSER_UA,
        Accept: 'audio/mpeg, audio/*;q=0.9, */*;q=0.8',
        ...extraHeaders,
      },
    });
    if (!res.ok) {
      return { ok: false, error: `HTTP ${res.status}` };
    }
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('text/html')) {
      return { ok: false, error: 'Non-audio HTML response' };
    }
    const arrayBuf = await res.arrayBuffer();
    const buf = Buffer.from(arrayBuf);
    if (buf.byteLength <= 256) {
      return { ok: false, error: 'Audio payload too small' };
    }
    const isAudioContentType =
      contentType.includes('audio/') ||
      contentType.includes('application/octet-stream');
    if (!isAudioContentType && !isLikelyMp3Buffer(buf)) {
      return { ok: false, error: `Unexpected content-type: ${contentType}` };
    }
    return {
      ok: true,
      mimeType: 'audio/mpeg',
      data: new Uint8Array(buf),
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  } finally {
    clearTimeout(timer);
  }
}

function registerTtsIpc() {
  ipcMain.handle('tts:synthesize', async (_event, rawText) => {
    const trimmed = typeof rawText === 'string' ? rawText.trim() : '';
    if (!trimmed) {
      return { ok: false, error: 'empty' };
    }

    const text =
      trimmed.length > TTS_MAX_CHARS ? trimmed.slice(0, TTS_MAX_CHARS) : trimmed;
    const encoded = encodeURIComponent(text);

    // Primary: Baidu Fanyi native Mainland Mandarin TTS (accurate tones, erhua & polyphones)
    // Fallback #2 (short words): Youdao Dictionary Voice (studio Mandarin word pronunciation)
    // Fallback #3: Google Translate TTS
    const baiduProvider = {
      url: `https://fanyi.baidu.com/gettts?lan=zh&text=${encoded}&spd=4&source=web`,
      headers: { Referer: 'https://fanyi.baidu.com/' },
    };
    const youdaoProvider = {
      url: `https://dict.youdao.com/dictvoice?audio=${encoded}&le=zh&type=2`,
      headers: { Referer: 'https://dict.youdao.com/' },
    };
    const googleProvider = {
      url: `https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-CN&client=tw-ob&q=${encoded}`,
      headers: {},
    };
    const providers =
      text.length <= 12
        ? [baiduProvider, youdaoProvider, googleProvider]
        : [baiduProvider, googleProvider];

    let lastError = 'TTS unavailable';
    for (const provider of providers) {
      const result = await fetchTtsAudio(
        provider.url,
        TTS_TIMEOUT_MS,
        provider.headers,
      );
      if (result.ok) {
        return result;
      }
      lastError = result.error || lastError;
    }

    return { ok: false, error: lastError };
  });
}

const DICT_TIMEOUT_MS = 6000;
const DICT_MAX_STROKES = 40;
const DICT_MAX_TRANSLATE_CHARS = 300;
const DICT_TRANSLATE_CACHE_MAX = 80;
const dictTranslateCache = new Map();

function registerDictIpc() {
  ipcMain.handle('dict:handwriting', async (_event, payload) => {
    if (!payload || typeof payload !== 'object') {
      return { ok: false, candidates: [], error: 'invalid_payload' };
    }

    const rawInk = payload.ink;
    if (
      !Array.isArray(rawInk) ||
      rawInk.length === 0 ||
      rawInk.length > DICT_MAX_STROKES
    ) {
      return { ok: false, candidates: [], error: 'invalid_ink' };
    }

    const normalizedInk = [];
    for (const stroke of rawInk) {
      let xs;
      let ys;
      let ts;
      if (Array.isArray(stroke) && stroke.length >= 2) {
        xs = stroke[0];
        ys = stroke[1];
        ts = Array.isArray(stroke[2]) ? stroke[2] : undefined;
      } else if (stroke && typeof stroke === 'object') {
        xs = stroke.xs;
        ys = stroke.ys;
        ts = Array.isArray(stroke.ts) ? stroke.ts : undefined;
      }
      if (
        !Array.isArray(xs) ||
        !Array.isArray(ys) ||
        xs.length === 0 ||
        xs.length !== ys.length
      ) {
        return { ok: false, candidates: [], error: 'invalid_ink' };
      }
      normalizedInk.push(ts && ts.length === xs.length ? [xs, ys, ts] : [xs, ys]);
    }

    const rawWidth = Number(payload.width);
    const rawHeight = Number(payload.height);
    const width =
      Number.isFinite(rawWidth) && rawWidth >= 50 && rawWidth <= 1000
        ? rawWidth
        : 300;
    const height =
      Number.isFinite(rawHeight) && rawHeight >= 50 && rawHeight <= 1000
        ? rawHeight
        : 300;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), DICT_TIMEOUT_MS);
    try {
      const res = await net.fetch(
        'https://inputtools.google.com/request?ime=handwriting&app=autodraw&dbg=1&cs=1&oe=UTF-8',
        {
          method: 'POST',
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            'User-Agent': TTS_BROWSER_UA,
          },
          body: JSON.stringify({
            options: 'enable_pre_space',
            requests: [
              {
                writing_guide: {
                  writing_area_width: width,
                  writing_area_height: height,
                },
                ink: normalizedInk,
                language: 'zh-Hans',
              },
            ],
          }),
        },
      );

      if (!res.ok) {
        return { ok: false, candidates: [], error: `HTTP ${res.status}` };
      }

      const json = await res.json();
      const rawCandidates = Array.isArray(json?.[1]?.[0]?.[1])
        ? json[1][0][1]
        : [];

      const seenCjk = new Set();
      const cjkList = [];
      const seenFallback = new Set();
      const fallbackList = [];

      for (const item of rawCandidates) {
        if (typeof item !== 'string') continue;
        const trimmed = item.trim();
        if (!trimmed) continue;
        if (/^[\u4e00-\u9fff]$/.test(trimmed)) {
          if (!seenCjk.has(trimmed)) {
            seenCjk.add(trimmed);
            cjkList.push(trimmed);
          }
        } else if (!seenFallback.has(trimmed)) {
          seenFallback.add(trimmed);
          fallbackList.push(trimmed);
        }
      }

      const candidates = (cjkList.length > 0 ? cjkList : fallbackList).slice(
        0,
        12,
      );
      return { ok: true, candidates };
    } catch (err) {
      return {
        ok: false,
        candidates: [],
        error: err instanceof Error ? err.message : String(err),
      };
    } finally {
      clearTimeout(timer);
    }
  });

  ipcMain.handle('dict:translate', async (_event, payload) => {
    if (!payload || typeof payload !== 'object') {
      return { ok: false, translated: '', pinyin: '', error: 'invalid_payload' };
    }

    const rawText = typeof payload.text === 'string' ? payload.text.trim() : '';
    if (!rawText) {
      return { ok: false, translated: '', pinyin: '', error: 'empty' };
    }
    const text =
      rawText.length > DICT_MAX_TRANSLATE_CHARS
        ? rawText.slice(0, DICT_MAX_TRANSLATE_CHARS)
        : rawText;

    const direction = payload.direction;
    if (direction !== 'zh-vi' && direction !== 'vi-zh') {
      return {
        ok: false,
        translated: '',
        pinyin: '',
        error: 'invalid_direction',
      };
    }

    const cacheKey = `${direction}:${text}`;
    if (dictTranslateCache.has(cacheKey)) {
      const cached = dictTranslateCache.get(cacheKey);
      dictTranslateCache.delete(cacheKey);
      dictTranslateCache.set(cacheKey, cached);
      return cached;
    }

    const sl = direction === 'zh-vi' ? 'zh-CN' : 'vi';
    const tl = direction === 'zh-vi' ? 'vi' : 'zh-CN';
    const encoded = encodeURIComponent(text);

    const cacheAndReturn = (result) => {
      if (result.ok && result.translated) {
        dictTranslateCache.set(cacheKey, result);
        while (dictTranslateCache.size > DICT_TRANSLATE_CACHE_MAX) {
          const oldest = dictTranslateCache.keys().next().value;
          if (oldest === undefined) break;
          dictTranslateCache.delete(oldest);
        }
      }
      return result;
    };

    let lastError = 'Translate unavailable';

    // Provider 1: Google Translate GTX (includes Pinyin)
    {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), DICT_TIMEOUT_MS);
      try {
        const res = await net.fetch(
          `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&dt=rm&q=${encoded}`,
          {
            method: 'GET',
            signal: controller.signal,
            headers: { 'User-Agent': TTS_BROWSER_UA },
          },
        );
        if (res.ok) {
          const json = await res.json();
          const segments = Array.isArray(json?.[0]) ? json[0] : [];
          const translatedParts = [];
          const pinyinParts = [];
          const pinyinIdx = direction === 'zh-vi' ? 3 : 2;
          for (const seg of segments) {
            if (!Array.isArray(seg)) continue;
            if (typeof seg[0] === 'string') translatedParts.push(seg[0]);
            if (typeof seg[pinyinIdx] === 'string' && seg[pinyinIdx].trim()) {
              pinyinParts.push(seg[pinyinIdx].trim());
            }
          }
          const translated = translatedParts.join('').trim();
          if (translated) {
            return cacheAndReturn({
              ok: true,
              translated,
              pinyin: pinyinParts.join(' ').trim(),
            });
          }
        } else {
          lastError = `HTTP ${res.status}`;
        }
      } catch (err) {
        lastError = err instanceof Error ? err.message : String(err);
      } finally {
        clearTimeout(timer);
      }
    }

    // Provider 2: Google Clients5 fallback (separate rate-limit bucket)
    {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), DICT_TIMEOUT_MS);
      try {
        const res = await net.fetch(
          `https://clients5.google.com/translate_a/t?client=dict-chrome-ex&sl=${sl}&tl=${tl}&q=${encoded}`,
          {
            method: 'GET',
            signal: controller.signal,
            headers: { 'User-Agent': TTS_BROWSER_UA },
          },
        );
        if (res.ok) {
          const json = await res.json();
          const translated = Array.isArray(json)
            ? json
                .map((item) =>
                  typeof item === 'string'
                    ? item
                    : Array.isArray(item) && typeof item[0] === 'string'
                      ? item[0]
                      : '',
                )
                .join('')
                .trim()
            : '';
          if (translated) {
            return cacheAndReturn({ ok: true, translated, pinyin: '' });
          }
        } else {
          lastError = `HTTP ${res.status}`;
        }
      } catch (err) {
        lastError = err instanceof Error ? err.message : String(err);
      } finally {
        clearTimeout(timer);
      }
    }

    // Provider 3: MyMemory Translation API (independent non-Google fallback)
    {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), DICT_TIMEOUT_MS);
      try {
        const res = await net.fetch(
          `https://api.mymemory.translated.net/get?q=${encoded}&langpair=${sl}|${tl}`,
          {
            method: 'GET',
            signal: controller.signal,
            headers: { 'User-Agent': TTS_BROWSER_UA },
          },
        );
        if (res.ok) {
          const json = await res.json();
          const translated =
            typeof json?.responseData?.translatedText === 'string'
              ? json.responseData.translatedText.trim()
              : '';
          if (translated) {
            return cacheAndReturn({ ok: true, translated, pinyin: '' });
          }
        } else {
          lastError = `HTTP ${res.status}`;
        }
      } catch (err) {
        lastError = err instanceof Error ? err.message : String(err);
      } finally {
        clearTimeout(timer);
      }
    }

    return { ok: false, translated: '', pinyin: '', error: lastError };
  });
}

function getTrayStatePath() {
  return path.join(app.getPath('userData'), 'tray-state.json');
}

function sanitizeTrayWord(item) {
  if (!item || typeof item !== 'object') return null;
  const id = typeof item.id === 'string' ? item.id.trim().slice(0, 64) : '';
  const hanzi =
    typeof item.hanzi === 'string' ? item.hanzi.trim().slice(0, 32) : '';
  const pinyin =
    typeof item.pinyin === 'string' ? item.pinyin.trim().slice(0, 80) : '';
  const meaningVi =
    typeof item.meaningVi === 'string'
      ? item.meaningVi.trim().slice(0, 140)
      : '';
  if (!id || !hanzi) return null;
  const status = VALID_WORD_STATUSES.has(item.status) ? item.status : 'new';
  return { id, hanzi, pinyin, meaningVi, status };
}

function loadTrayState() {
  try {
    const filePath = getTrayStatePath();
    if (!origFs.existsSync(filePath)) return;
    const raw = origFs.readFileSync(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return;

    const enabled = Boolean(parsed.enabled);
    const dateKey =
      typeof parsed.dateKey === 'string' ? parsed.dateKey.slice(0, 32) : '';
    const words = Array.isArray(parsed.words)
      ? parsed.words.map(sanitizeTrayWord).filter(Boolean).slice(0, 10)
      : [];
    const pendingToggles = {};
    if (parsed.pendingToggles && typeof parsed.pendingToggles === 'object') {
      for (const [id, status] of Object.entries(parsed.pendingToggles)) {
        if (typeof id === 'string' && id && VALID_WORD_STATUSES.has(status)) {
          pendingToggles[id] = status;
        }
      }
    }

    trayState = { enabled, dateKey, words, pendingToggles };
  } catch {
    trayState = { enabled: false, dateKey: '', words: [], pendingToggles: {} };
  }
}

function saveTrayState() {
  try {
    const filePath = getTrayStatePath();
    origFs.mkdirSync(path.dirname(filePath), { recursive: true });
    origFs.writeFileSync(filePath, JSON.stringify(trayState, null, 2), 'utf8');
  } catch {
    // Ignore disk write errors to never crash background tray
  }
}

function truncateText(text, maxLen) {
  const str = String(text || '').trim();
  if (str.length <= maxLen) return str;
  return `${str.slice(0, Math.max(1, maxLen - 1)).trimEnd()}…`;
}

function escapeMenuLabel(text) {
  return String(text || '').replace(/&/g, '&&');
}

function getTrayIconImage() {
  const candidates = [
    path.join(__dirname, '..', 'build', 'icon.png'),
    getIconPath(),
  ].filter(Boolean);

  for (const iconPath of candidates) {
    try {
      const img = nativeImage.createFromPath(iconPath);
      if (img && !img.isEmpty()) {
        const size = process.platform === 'darwin' ? 18 : 16;
        return img.resize({ width: size, height: size });
      }
    } catch {
      // Try next candidate
    }
  }
  return nativeImage.createEmpty();
}

function ensureMainWindowOpen() {
  if (mainWindow && !mainWindow.isDestroyed()) {
    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }
    mainWindow.show();
    mainWindow.focus();
  } else {
    createMainWindow();
  }
}

function handleTrayWordToggle(wordId) {
  const word = trayState.words.find((w) => w.id === wordId);
  if (!word) return;

  const nextStatus = word.status === 'mastered' ? 'new' : 'mastered';
  word.status = nextStatus;

  if (
    mainWindow &&
    !mainWindow.isDestroyed() &&
    !mainWindow.webContents.isLoadingMainFrame()
  ) {
    delete trayState.pendingToggles[wordId];
    mainWindow.webContents.send('tray:word-toggled', {
      id: wordId,
      status: nextStatus,
    });
  } else {
    trayState.pendingToggles[wordId] = nextStatus;
  }

  saveTrayState();
  refreshTrayMenu();
}

function buildTrayContextMenu() {
  const words = Array.isArray(trayState.words)
    ? trayState.words.slice(0, 10)
    : [];
  const masteredCount = words.filter((w) => w.status === 'mastered').length;
  const totalCount = words.length > 0 ? words.length : 10;

  const template = [
    {
      label: `📚 Gợi ý 10 từ hôm nay (${masteredCount}/${totalCount} đã thuộc)`,
      enabled: false,
    },
    {
      label: 'Bấm vào từ để đánh dấu Thuộc / Chưa thuộc',
      enabled: false,
    },
    { type: 'separator' },
  ];

  if (words.length === 0) {
    template.push({
      label: 'Mở XueHanzi để đồng bộ 10 từ hôm nay...',
      enabled: false,
    });
  } else {
    for (const w of words) {
      const statusIcon =
        w.status === 'mastered' ? '✅' : w.status === 'learning' ? '📖' : '⬜';
      const pinyinPart = w.pinyin ? ` (${w.pinyin})` : '';
      const meaningPart = truncateText(w.meaningVi, 34);
      template.push({
        label: escapeMenuLabel(
          `${statusIcon} ${w.hanzi}${pinyinPart} — ${meaningPart}`,
        ),
        click: () => handleTrayWordToggle(w.id),
      });
    }
  }

  template.push(
    { type: 'separator' },
    {
      label: '🚀 Mở XueHanzi',
      click: () => ensureMainWindowOpen(),
    },
    {
      label: '❌ Thoát hoàn toàn',
      click: () => {
        isQuitting = true;
        app.quit();
      },
    },
  );

  return Menu.buildFromTemplate(template);
}

function refreshTrayMenu() {
  if (!tray || tray.isDestroyed()) return;
  tray.setContextMenu(buildTrayContextMenu());
}

function ensureTray() {
  if (tray && !tray.isDestroyed()) {
    refreshTrayMenu();
    return;
  }
  const icon = getTrayIconImage();
  tray = new Tray(icon);
  tray.setToolTip(`${APP_DISPLAY_NAME} — 10 từ gợi ý mỗi ngày`);
  refreshTrayMenu();
  if (process.platform !== 'darwin') {
    tray.on('click', () => {
      refreshTrayMenu();
      tray.popUpContextMenu();
    });
  }
}

function destroyTray() {
  if (tray && !tray.isDestroyed()) {
    tray.destroy();
  }
  tray = null;
}

function registerTrayIpc() {
  ipcMain.handle('tray:set-enabled', (_event, enabled) => {
    trayState.enabled = Boolean(enabled);
    saveTrayState();
    if (trayState.enabled) {
      ensureTray();
    } else {
      destroyTray();
    }
    return { ok: true, enabled: trayState.enabled };
  });

  ipcMain.handle('tray:sync-daily-words', (_event, payload) => {
    if (!payload || typeof payload !== 'object') {
      return { ok: false };
    }
    const dateKey =
      typeof payload.dateKey === 'string' ? payload.dateKey.slice(0, 32) : '';
    const words = Array.isArray(payload.words)
      ? payload.words.map(sanitizeTrayWord).filter(Boolean).slice(0, 10)
      : [];

    // Preserve any not-yet-consumed offline toggles so a fast sync never clobbers them
    for (const w of words) {
      const pendingStatus = trayState.pendingToggles[w.id];
      if (pendingStatus && VALID_WORD_STATUSES.has(pendingStatus)) {
        w.status = pendingStatus;
      }
    }

    trayState.dateKey = dateKey;
    trayState.words = words;
    saveTrayState();
    refreshTrayMenu();
    return { ok: true };
  });

  ipcMain.handle('tray:consume-pending-toggles', () => {
    const pending = { ...trayState.pendingToggles };
    if (Object.keys(pending).length > 0) {
      trayState.pendingToggles = {};
      saveTrayState();
    }
    return pending;
  });
}

// ============================================================================
// Offline Speech Recognition (Whisper.cpp OpenBLAS + Ephemeral Warm Server)
// ============================================================================
const SPEECH_ENGINE_RELEASE = 'v2.0.3';
const SPEECH_ENGINE_VERSION = 'sherpa-onnx-v2.0.3';
const SPEECH_MAX_WAV_BYTES = 26 * 1024 * 1024; // ~13.5 minutes at 16 kHz mono 16-bit PCM
const SPEECH_WARM_IDLE_MS = 90 * 1000;

function getSpeechEngineSpec() {
  if (process.platform === 'darwin') {
    const macArch = process.arch === 'arm64' ? 'arm64' : 'x64';
    return {
      url: `https://github.com/k2-fsa/sherpa-onnx/releases/download/${SPEECH_ENGINE_RELEASE}/sherpa-onnx-${SPEECH_ENGINE_RELEASE}-osx-${macArch}-shared-no-tts.tar.bz2`,
      serverFile: 'sherpa-onnx-offline-websocket-server',
      cliFile: 'sherpa-onnx-offline',
      runtimeLib: 'libonnxruntime.dylib',
      approxSizeMB: macArch === 'arm64' ? 19 : 22,
    };
  }
  return {
    url: `https://github.com/k2-fsa/sherpa-onnx/releases/download/${SPEECH_ENGINE_RELEASE}/sherpa-onnx-${SPEECH_ENGINE_RELEASE}-win-x64-shared-MT-Release-no-tts.tar.bz2`,
    serverFile: 'sherpa-onnx-offline-websocket-server.exe',
    cliFile: 'sherpa-onnx-offline.exe',
    runtimeLib: 'onnxruntime.dll',
    requiredFiles: [
      'sherpa-onnx-offline-websocket-server.exe',
      'sherpa-onnx-offline.exe',
      'onnxruntime.dll',
      'onnxruntime_providers_shared.dll',
    ],
    approxSizeMB: 29,
  };
}

const SPEECH_MODELS = {
  'sense-voice': {
    id: 'sense-voice',
    name: 'Khuyên dùng · Siêu tốc (SenseVoice)',
    dirName: 'sense-voice',
    sizeMB: 156,
    minBytes: 180 * 1024 * 1024,
    url: 'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17.tar.bz2',
    description:
      'Nhận diện tiếng Trung siêu tốc (~0.2 giây), chuẩn xác cao cho từ ngắn 1–2 chữ, câu giao tiếp lẫn môi trường có tạp âm nền.',
  },
  'paraformer-zh': {
    id: 'paraformer-zh',
    name: 'Chuyên sâu Phổ thông (Paraformer-zh)',
    dirName: 'paraformer-zh',
    sizeMB: 218,
    minBytes: 180 * 1024 * 1024,
    url: 'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-paraformer-zh-int8-2025-10-07.tar.bz2',
    description:
      'Mô hình thuần 100% tiếng Phổ thông Trung Quốc (FunASR), phản hồi ~0.2 giây, sắc bén nhất cho câu dài, thành ngữ và đoạn văn HSK 5–9.',
  },
};

let activeSpeechProc = null;
let activeSpeechWsCancel = null;
let activeSpeechDownloadAbort = null;
let speechSetupInFlight = false;
let speechTranscribeInFlight = false;
let lastMemoryTrimAt = 0;

// Ephemeral warm sherpa-onnx-offline-websocket-server.exe state (auto-killed after idle or tab leave -> 0 MB idle RAM)
let warmServerProc = null;
let warmServerPort = 0;
let warmServerModelId = null;
let warmServerIdleTimer = null;
let warmServerStartingPromise = null;

function getSpeechBaseDir() {
  return path.join(SPEECH_USER_DATA_DIR, 'speech');
}

function getSpeechBinDir() {
  return path.join(getSpeechBaseDir(), 'sherpa-bin');
}

function getSpeechModelsDir() {
  return path.join(getSpeechBaseDir(), 'sherpa-models');
}

function getSpeechModelDir(modelId) {
  const spec = SPEECH_MODELS[modelId];
  return path.join(getSpeechModelsDir(), spec ? spec.dirName : modelId);
}

function findFileRecursive(rootDir, targetFileName) {
  if (!fs.existsSync(rootDir)) return null;
  const targetLower = targetFileName.toLowerCase();
  const stack = [rootDir];
  while (stack.length > 0) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.name.toLowerCase() === targetLower) {
        return full;
      }
    }
  }
  return null;
}

function findSherpaServerExe(binDir) {
  const { serverFile } = getSpeechEngineSpec();
  if (process.platform === 'darwin') {
    const inBin = path.join(binDir, 'bin', serverFile);
    if (fs.existsSync(inBin)) return inBin;
  }
  const direct = path.join(binDir, serverFile);
  if (fs.existsSync(direct)) return direct;
  return findFileRecursive(binDir, serverFile);
}

function findSherpaCliExe(binDir) {
  const { cliFile } = getSpeechEngineSpec();
  if (process.platform === 'darwin') {
    const inBin = path.join(binDir, 'bin', cliFile);
    if (fs.existsSync(inBin)) return inBin;
  }
  const direct = path.join(binDir, cliFile);
  if (fs.existsSync(direct)) return direct;
  return findFileRecursive(binDir, cliFile);
}

function isSherpaEngineReady(binDir) {
  const serverExe = findSherpaServerExe(binDir);
  const cliExe = findSherpaCliExe(binDir);
  if (!serverExe || !cliExe) return false;
  const { runtimeLib } = getSpeechEngineSpec();
  const exeDir = path.dirname(serverExe);
  if (process.platform === 'darwin') {
    return (
      fs.existsSync(path.join(binDir, 'lib', runtimeLib)) ||
      fs.existsSync(path.resolve(exeDir, '..', 'lib', runtimeLib)) ||
      Boolean(findFileRecursive(binDir, runtimeLib))
    );
  }
  return fs.existsSync(path.join(exeDir, runtimeLib));
}

function buildSherpaSpawnEnv(exePath) {
  if (process.platform !== 'darwin') return undefined;
  const binLibDir = path.join(getSpeechBinDir(), 'lib');
  const siblingLibDir = path.resolve(path.dirname(exePath), '..', 'lib');
  const libDirs = [binLibDir];
  if (siblingLibDir !== binLibDir) {
    libDirs.push(siblingLibDir);
  }
  const existing = process.env.DYLD_LIBRARY_PATH;
  return {
    ...process.env,
    DYLD_LIBRARY_PATH: existing
      ? `${libDirs.join(':')}:${existing}`
      : libDirs.join(':'),
  };
}

function isSherpaModelInstalled(modelId) {
  const spec = SPEECH_MODELS[modelId];
  if (!spec) return false;
  const dir = getSpeechModelDir(modelId);
  const modelFile = path.join(dir, 'model.int8.onnx');
  const tokensFile = path.join(dir, 'tokens.txt');
  try {
    return (
      fs.existsSync(modelFile) &&
      fs.existsSync(tokensFile) &&
      fs.statSync(modelFile).size >= spec.minBytes &&
      fs.statSync(tokensFile).size > 1024
    );
  } catch {
    return false;
  }
}

let legacyWhisperCleanedBytes = 0;

function getPathSizeBytes(targetPath) {
  let total = 0;
  try {
    const st = fs.statSync(targetPath);
    if (st.isFile()) return st.size;
    if (st.isDirectory()) {
      for (const entry of fs.readdirSync(targetPath, { withFileTypes: true })) {
        total += getPathSizeBytes(path.join(targetPath, entry.name));
      }
    }
  } catch {
    // ignore stat errors
  }
  return total;
}

/**
 * Automatically detects and removes legacy Whisper v1.8.0 - v1.8.3 engine binaries
 * and GGML model files (tiny/base/small/large-v3-turbo) from %APPDATA%\XueHanzi\speech
 * so upgrading users never accumulate orphaned storage on disk.
 */
function cleanupLegacyWhisperDirs() {
  const base = getSpeechBaseDir();
  if (!fs.existsSync(base)) return 0;

  let freedBytes = 0;

  // 1. Legacy Whisper folders from v1.8.0 - v1.8.3 (bin/ and models/)
  for (const legacyName of ['bin', 'models']) {
    const p = path.join(base, legacyName);
    try {
      if (fs.existsSync(p)) {
        const size = getPathSizeBytes(p);
        fs.rmSync(p, { recursive: true, force: true });
        if (!fs.existsSync(p)) {
          freedBytes += size;
        }
      }
    } catch {
      // ignore cleanup failure (e.g. transient antivirus lock)
    }
  }

  // 2. Legacy stray Whisper archives, partial downloads, or orphaned extraction dirs
  try {
    const entries = fs.readdirSync(base, { withFileTypes: true });
    for (const entry of entries) {
      const lower = entry.name.toLowerCase();
      const full = path.join(base, entry.name);
      const isLegacyWhisperFile =
        lower.startsWith('whisper-bin-') ||
        lower.startsWith('ggml-') ||
        lower.endsWith('.ggml') ||
        (lower.endsWith('.zip') && lower.includes('whisper')) ||
        (lower.endsWith('.zip.part') && lower.includes('whisper')) ||
        (lower.endsWith('.bin.part') && lower.includes('ggml'));
      const isOrphanedExtract =
        !speechSetupInFlight && entry.isDirectory() && lower.startsWith('_extract_');

      if (isLegacyWhisperFile || isOrphanedExtract) {
        try {
          const size = getPathSizeBytes(full);
          fs.rmSync(full, { recursive: true, force: true });
          if (!fs.existsSync(full)) {
            freedBytes += size;
          }
        } catch {
          // ignore
        }
      }
    }
  } catch {
    // ignore
  }

  if (freedBytes > 0) {
    legacyWhisperCleanedBytes += freedBytes;
  }
  return freedBytes;
}

function stopWarmSpeechServer() {
  if (warmServerIdleTimer) {
    clearTimeout(warmServerIdleTimer);
    warmServerIdleTimer = null;
  }
  warmServerStartingPromise = null;
  warmServerPort = 0;
  warmServerModelId = null;
  if (warmServerProc) {
    const proc = warmServerProc;
    warmServerProc = null;
    try {
      proc.kill('SIGKILL');
    } catch {
      try {
        proc.kill();
      } catch {
        // ignore
      }
    }
  }
}

function scheduleWarmServerIdleShutdown() {
  if (warmServerIdleTimer) clearTimeout(warmServerIdleTimer);
  warmServerIdleTimer = setTimeout(() => {
    if (!speechTranscribeInFlight) {
      stopWarmSpeechServer();
    }
  }, SPEECH_WARM_IDLE_MS);
}

function getFreeLocalPort() {
  return new Promise((resolve, reject) => {
    const srv = nodeNet.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 0;
      srv.close(() => resolve(port));
    });
  });
}

function waitForTcpPortReady(port, proc, timeoutMs = 15000) {
  return new Promise((resolve, reject) => {
    const deadline = Date.now() + timeoutMs;
    let settled = false;

    const onExit = (code) => {
      if (!settled) {
        settled = true;
        reject(new Error(`Bộ nhận diện giọng nói thoát sớm (mã ${code})`));
      }
    };
    proc.once('exit', onExit);

    const probe = () => {
      if (settled) return;
      if (Date.now() > deadline) {
        settled = true;
        proc.removeListener('exit', onExit);
        reject(new Error('Khởi động bộ nhận diện giọng nói quá thời gian chờ.'));
        return;
      }
      const sock = nodeNet.createConnection({ host: '127.0.0.1', port }, () => {
        sock.destroy();
        if (!settled) {
          settled = true;
          proc.removeListener('exit', onExit);
          resolve();
        }
      });
      sock.on('error', () => {
        sock.destroy();
        if (!settled) setTimeout(probe, 80);
      });
    };

    setTimeout(probe, 80);
  });
}

function buildSherpaModelArgs(modelId, modelDir) {
  const modelFile = path.join(modelDir, 'model.int8.onnx');
  const tokensFile = path.join(modelDir, 'tokens.txt');
  if (modelId === 'paraformer-zh') {
    return [`--paraformer=${modelFile}`, `--tokens=${tokensFile}`];
  }
  return [
    `--sense-voice-model=${modelFile}`,
    '--sense-voice-language=zh',
    '--sense-voice-use-itn=false',
    `--tokens=${tokensFile}`,
  ];
}

function cleanSherpaText(raw) {
  return String(raw || '')
    .replace(/<\|[^|]*\|>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseWavToFloat32(wavBuf) {
  let sampleRate = 16000;
  let bitsPerSample = 16;
  let dataOffset = 44;
  let dataSize = Math.max(0, wavBuf.byteLength - 44);
  let offset = 12;

  while (offset + 8 <= wavBuf.byteLength) {
    const id = wavBuf.toString('ascii', offset, offset + 4);
    const size = wavBuf.readUInt32LE(offset + 4);
    if (id === 'fmt ' && offset + 24 <= wavBuf.byteLength) {
      sampleRate = wavBuf.readUInt32LE(offset + 12) || 16000;
      bitsPerSample = wavBuf.readUInt16LE(offset + 22) || 16;
    } else if (id === 'data') {
      dataOffset = offset + 8;
      dataSize = Math.min(size, wavBuf.byteLength - dataOffset);
      break;
    }
    offset += 8 + size + (size % 2);
  }

  if (bitsPerSample !== 16) {
    throw new Error('Chỉ hỗ trợ tệp WAV PCM 16-bit.');
  }

  const numSamples = Math.floor(dataSize / 2);
  const samples = new Float32Array(numSamples);
  for (let i = 0; i < numSamples; i += 1) {
    samples[i] = wavBuf.readInt16LE(dataOffset + i * 2) / 32768.0;
  }
  return { sampleRate, samples };
}

function splitAudioForSherpa(samples, sampleRate) {
  const maxSingleSamples = Math.floor(22 * sampleRate);
  if (samples.length <= maxSingleSamples) {
    return [
      {
        samples,
        startSec: 0,
        endSec: samples.length / sampleRate,
        leadPadSec: 0,
      },
    ];
  }

  // Silence-aware chunking for long multi-sentence passages (16-22s per chunk)
  const chunks = [];
  const minChunkSamples = Math.floor(13 * sampleRate);
  const targetChunkSamples = Math.floor(18 * sampleRate);
  const maxChunkSamples = Math.floor(22 * sampleRate);
  const winSamples = Math.floor(0.16 * sampleRate);
  const padSamples = Math.floor(0.12 * sampleRate);
  const leadPadSec = padSamples / sampleRate;

  let pos = 0;
  while (pos < samples.length) {
    const remaining = samples.length - pos;
    let cutEnd = samples.length;

    if (remaining > maxChunkSamples) {
      const searchStart = pos + minChunkSamples;
      const searchEnd = Math.min(samples.length - winSamples, pos + maxChunkSamples);
      let bestPos = Math.min(samples.length, pos + targetChunkSamples);
      let bestEnergy = Infinity;

      for (let p = searchStart; p <= searchEnd; p += Math.floor(winSamples / 2)) {
        let sumSq = 0;
        for (let k = 0; k < winSamples; k += 4) {
          const v = samples[p + k];
          sumSq += v * v;
        }
        if (sumSq < bestEnergy) {
          bestEnergy = sumSq;
          bestPos = p + Math.floor(winSamples / 2);
        }
      }
      cutEnd = bestPos;
    }

    const slice = samples.subarray(pos, cutEnd);
    const padded = new Float32Array(padSamples + slice.length + padSamples);
    padded.set(slice, padSamples);
    chunks.push({
      samples: padded,
      startSec: pos / sampleRate,
      endSec: cutEnd / sampleRate,
      leadPadSec,
    });
    pos = cutEnd;
  }

  return chunks;
}

async function ensureWarmSherpaServer(modelId, modelDir) {
  const serverExe = findSherpaServerExe(getSpeechBinDir());
  if (!serverExe) return null;

  if (
    warmServerProc &&
    !warmServerProc.killed &&
    warmServerPort > 0 &&
    warmServerModelId === modelId
  ) {
    scheduleWarmServerIdleShutdown();
    return { port: warmServerPort };
  }

  if (warmServerStartingPromise && warmServerModelId === modelId) {
    return warmServerStartingPromise;
  }

  stopWarmSpeechServer();
  warmServerModelId = modelId;

  const startPromise = (async () => {
    const port = await getFreeLocalPort();
    const cpuCount = Math.max(2, os.cpus().length || 4);
    const threads = Math.max(2, Math.min(6, Math.floor(cpuCount * 0.75)));

    const args = [
      `--port=${port}`,
      '--num-io-threads=1',
      '--num-work-threads=2',
      `--num-threads=${threads}`,
      ...buildSherpaModelArgs(modelId, modelDir),
    ];

    const proc = spawn(serverExe, args, {
      cwd: path.dirname(serverExe),
      env: buildSherpaSpawnEnv(serverExe),
      windowsHide: true,
      stdio: ['ignore', 'ignore', 'pipe'],
    });
    warmServerProc = proc;
    warmServerPort = port;

    proc.stderr.resume();
    proc.on('exit', () => {
      if (warmServerProc === proc) {
        warmServerProc = null;
        warmServerPort = 0;
        warmServerModelId = null;
      }
    });

    await waitForTcpPortReady(port, proc);
    scheduleWarmServerIdleShutdown();
    return { port };
  })();

  warmServerStartingPromise = startPromise;
  try {
    return await startPromise;
  } catch {
    stopWarmSpeechServer();
    return null;
  } finally {
    if (warmServerStartingPromise === startPromise) {
      warmServerStartingPromise = null;
    }
  }
}

function formatSecondsToTimestamp(sec) {
  const safe = Math.max(0, Number.isFinite(sec) ? sec : 0);
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = Math.floor(safe % 60);
  const ms = Math.floor((safe - Math.floor(safe)) * 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
}

function transcribeChunkViaSherpaWs(port, sampleRate, samples) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const ws = new WebSocket(`ws://127.0.0.1:${port}`);
    ws.binaryType = 'arraybuffer';

    const finish = (err, val) => {
      if (settled) return;
      settled = true;
      activeSpeechWsCancel = null;
      clearTimeout(timeoutId);
      try {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send('Done');
        }
        ws.close();
      } catch {
        // ignore close errors
      }
      if (err) reject(err);
      else resolve(val);
    };

    const timeoutId = setTimeout(() => {
      finish(new Error('Nhận diện giọng nói quá thời gian chờ.'));
    }, 30000);

    activeSpeechWsCancel = () => {
      finish(new Error('CANCELLED'));
    };

    ws.onopen = () => {
      try {
        const sampleBytes = Buffer.from(
          samples.buffer,
          samples.byteOffset,
          samples.byteLength,
        );
        const header = Buffer.alloc(8);
        header.writeInt32LE(sampleRate, 0);
        header.writeInt32LE(sampleBytes.byteLength, 4);
        const payload = Buffer.concat([header, sampleBytes]);
        const CHUNK = 10240;
        for (let off = 0; off < payload.byteLength; off += CHUNK) {
          ws.send(payload.subarray(off, Math.min(off + CHUNK, payload.byteLength)));
        }
      } catch (sendErr) {
        finish(sendErr instanceof Error ? sendErr : new Error(String(sendErr)));
      }
    };

    ws.onmessage = (ev) => {
      try {
        const raw = typeof ev.data === 'string' ? ev.data : Buffer.from(ev.data).toString('utf8');
        const parsed = JSON.parse(raw);
        const tokens = Array.isArray(parsed?.tokens)
          ? parsed.tokens.map((t) => String(t))
          : [];
        const timestamps = Array.isArray(parsed?.timestamps)
          ? parsed.timestamps.map((n) => Number(n) || 0)
          : [];
        finish(null, {
          text: cleanSherpaText(parsed?.text || ''),
          tokens,
          timestamps,
        });
      } catch (parseErr) {
        finish(parseErr instanceof Error ? parseErr : new Error('Lỗi đọc kết quả nhận diện.'));
      }
    };

    ws.onerror = () => {
      finish(new Error('Lỗi kết nối bộ nhận diện giọng nói.'));
    };

    ws.onclose = () => {
      if (!settled) {
        finish(new Error('Kết nối bộ nhận diện đã đóng đột ngột.'));
      }
    };
  });
}

function isAllowedSpeechHost(rawUrl) {
  try {
    const u = new URL(rawUrl);
    if (u.protocol !== 'https:') return false;
    const h = u.hostname.toLowerCase();
    return (
      h === 'github.com' ||
      h === 'objects.githubusercontent.com' ||
      h === 'release-assets.githubusercontent.com' ||
      h === 'github-releases.githubusercontent.com' ||
      h === 'huggingface.co' ||
      h.endsWith('.huggingface.co') ||
      h.endsWith('.hf.co')
    );
  } catch {
    return false;
  }
}

function getInstalledSpeechModels() {
  const result = [];
  for (const key of Object.keys(SPEECH_MODELS)) {
    if (isSherpaModelInstalled(key)) {
      result.push(key);
    }
  }
  return result;
}

function emitSpeechProgress(channel, payload) {
  if (mainWindow && !mainWindow.isDestroyed()) {
    mainWindow.webContents.send(channel, payload);
  }
}

function killActiveSpeechWork(keepWarmServer = false) {
  if (activeSpeechDownloadAbort) {
    try {
      activeSpeechDownloadAbort.abort();
    } catch {
      // ignore
    }
    activeSpeechDownloadAbort = null;
  }
  if (activeSpeechWsCancel) {
    try {
      activeSpeechWsCancel();
    } catch {
      // ignore
    }
    activeSpeechWsCancel = null;
  }
  if (activeSpeechProc) {
    try {
      activeSpeechProc.kill('SIGKILL');
    } catch {
      try {
        activeSpeechProc.kill();
      } catch {
        // ignore
      }
    }
    activeSpeechProc = null;
  }
  if (!keepWarmServer) {
    stopWarmSpeechServer();
  }
}

async function downloadFileWithProgress(url, destPath, signal, onProgress) {
  if (!isAllowedSpeechHost(url)) {
    throw new Error('URL tải xuống không nằm trong danh sách cho phép.');
  }

  const response = await net.fetch(url, {
    method: 'GET',
    redirect: 'follow',
    signal,
    headers: {
      'User-Agent': `XueHanzi/${app.getVersion()}`,
    },
  });

  if (response.url && !isAllowedSpeechHost(response.url)) {
    throw new Error('Máy chủ chuyển hướng không hợp lệ.');
  }

  if (!response || !response.ok || !response.body) {
    throw new Error(`Tải xuống thất bại (HTTP ${response ? response.status : 0})`);
  }

  const total = Number(response.headers.get('content-length') || '0');
  const partPath = `${destPath}.part`;
  fs.mkdirSync(path.dirname(destPath), { recursive: true });

  const fileStream = fs.createWriteStream(partPath);
  const reader = response.body.getReader();
  let transferred = 0;
  let lastEmit = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value && value.byteLength > 0) {
        const chunk = Buffer.from(value);
        if (!fileStream.write(chunk)) {
          await new Promise((resolve) => fileStream.once('drain', resolve));
        }
        transferred += chunk.byteLength;
        const now = Date.now();
        if (now - lastEmit >= 120) {
          lastEmit = now;
          const percent =
            total > 0 ? Math.min(99, Math.round((transferred / total) * 100)) : 0;
          onProgress(percent, transferred, total);
        }
      }
    }

    await new Promise((resolve, reject) => {
      fileStream.on('error', reject);
      fileStream.end(resolve);
    });
    onProgress(100, transferred, total || transferred);

    if (fs.existsSync(destPath)) {
      fs.unlinkSync(destPath);
    }
    fs.renameSync(partPath, destPath);
    return transferred;
  } catch (err) {
    try {
      fileStream.destroy();
    } catch {
      // ignore
    }
    try {
      if (fs.existsSync(partPath)) fs.unlinkSync(partPath);
    } catch {
      // ignore
    }
    throw err;
  }
}

function moveFileSafe(srcPath, destPath) {
  if (fs.existsSync(destPath)) {
    fs.unlinkSync(destPath);
  }
  try {
    fs.renameSync(srcPath, destPath);
  } catch {
    fs.copyFileSync(srcPath, destPath);
    try {
      fs.unlinkSync(srcPath);
    } catch {
      // ignore source cleanup error
    }
  }
}

function extractTarBz2(archivePath, destDir) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(destDir, { recursive: true });
    const tarExe =
      process.platform === 'win32'
        ? path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'tar.exe')
        : '/usr/bin/tar';
    const proc = spawn(tarExe, ['-xjf', archivePath, '-C', destDir], {
      windowsHide: true,
    });
    activeSpeechProc = proc;
    let stderr = '';
    proc.stderr.on('data', (d) => {
      stderr += d.toString();
    });
    proc.on('error', (err) => {
      if (activeSpeechProc === proc) activeSpeechProc = null;
      reject(err);
    });
    proc.on('close', (code, signal) => {
      if (activeSpeechProc === proc) activeSpeechProc = null;
      if (signal === 'SIGKILL' || signal === 'SIGTERM') {
        const abortErr = new Error('Đã hủy tải xuống.');
        abortErr.name = 'AbortError';
        reject(abortErr);
        return;
      }
      if (code === 0) resolve();
      else reject(new Error(stderr.trim() || `Giải nén thất bại (mã ${code})`));
    });
  });
}

function registerMediaPermissions() {
  const ses = session.defaultSession;
  if (!ses) return;

  const isAllowedOrigin = (rawUrl) => {
    if (!rawUrl || typeof rawUrl !== 'string') return false;
    const devUrl = process.env.ELECTRON_DEV_URL;
    return (
      rawUrl.startsWith(APP_ORIGIN) ||
      (devUrl ? rawUrl.startsWith(devUrl) : false)
    );
  };

  ses.setPermissionCheckHandler((_webContents, permission, requestingOrigin) => {
    if (permission === 'media' || permission === 'audioCapture') {
      return isAllowedOrigin(requestingOrigin);
    }
    return false;
  });

  ses.setPermissionRequestHandler(
    (webContents, permission, callback, details) => {
      const origin =
        details?.requestingUrl || webContents?.getURL?.() || '';
      if (
        (permission === 'media' || permission === 'audioCapture') &&
        isAllowedOrigin(origin)
      ) {
        if (
          process.platform === 'darwin' &&
          typeof systemPreferences?.askForMediaAccess === 'function'
        ) {
          systemPreferences
            .askForMediaAccess('microphone')
            .then((granted) => callback(Boolean(granted)))
            .catch(() => callback(false));
          return;
        }
        callback(true);
        return;
      }
      callback(false);
    },
  );
}

function registerSpeechIpc() {
  ipcMain.handle('speech:status', async () => {
    if (!speechSetupInFlight) {
      cleanupLegacyWhisperDirs();
    }
    const binDir = getSpeechBinDir();
    const engineInstalled = isSherpaEngineReady(binDir);
    const installedModels = getInstalledSpeechModels();
    return {
      engineInstalled,
      engineAccelerated: engineInstalled,
      engineVersion: SPEECH_ENGINE_VERSION,
      installedModels,
      downloading: speechSetupInFlight,
      transcribing: speechTranscribeInFlight,
      legacyCleanedMB:
        legacyWhisperCleanedBytes > 0
          ? Math.max(1, Math.round(legacyWhisperCleanedBytes / (1024 * 1024)))
          : 0,
      models: Object.values(SPEECH_MODELS).map((m) => ({
        id: m.id,
        name: m.name,
        sizeMB: m.sizeMB,
        description: m.description,
        installed: installedModels.includes(m.id),
      })),
    };
  });

  ipcMain.handle('speech:setup', async (_event, payload) => {
    const requestedModel =
      payload && typeof payload.modelId === 'string' && SPEECH_MODELS[payload.modelId]
        ? payload.modelId
        : null;
    const upgradeEngineOnly = Boolean(payload && payload.upgradeEngine && !requestedModel);
    const modelId = requestedModel || 'sense-voice';
    const modelSpec = SPEECH_MODELS[modelId];

    if (speechSetupInFlight) {
      return { ok: false, error: 'Đang tải bộ nhận diện giọng nói, vui lòng chờ.' };
    }

    speechSetupInFlight = true;
    const ac = new AbortController();
    activeSpeechDownloadAbort = ac;

    try {
      const binDir = getSpeechBinDir();
      const needsEngine =
        !isSherpaEngineReady(binDir) || Boolean(payload && payload.upgradeEngine);

      if (needsEngine) {
        stopWarmSpeechServer();
        const engineSpec = getSpeechEngineSpec();
        const archivePath = path.join(
          getSpeechBaseDir(),
          `sherpa-bin-${SPEECH_ENGINE_RELEASE}.tar.bz2`,
        );
        const extractTmp = path.join(getSpeechBaseDir(), '_extract_bin');

        emitSpeechProgress('speech:setup-progress', {
          stage: 'downloading-engine',
          percent: 0,
          transferred: 0,
          total: engineSpec.approxSizeMB * 1024 * 1024,
          message: `Đang tải bộ xử lý Sherpa-ONNX siêu tốc (~${engineSpec.approxSizeMB} MB)...`,
        });

        await downloadFileWithProgress(
          engineSpec.url,
          archivePath,
          ac.signal,
          (percent, transferred, total) => {
            emitSpeechProgress('speech:setup-progress', {
              stage: 'downloading-engine',
              percent,
              transferred,
              total,
              message: `Đang tải bộ xử lý Sherpa-ONNX (${percent}%)...`,
            });
          },
        );

        emitSpeechProgress('speech:setup-progress', {
          stage: 'extracting-engine',
          percent: 100,
          transferred: 0,
          total: 0,
          message: 'Đang giải nén bộ xử lý Sherpa-ONNX...',
        });

        try {
          if (fs.existsSync(extractTmp)) {
            fs.rmSync(extractTmp, { recursive: true, force: true });
          }
          await extractTarBz2(archivePath, extractTmp);
          fs.mkdirSync(binDir, { recursive: true });
          if (process.platform === 'darwin') {
            const outBinDir = path.join(binDir, 'bin');
            const outLibDir = path.join(binDir, 'lib');
            fs.mkdirSync(outBinDir, { recursive: true });
            fs.mkdirSync(outLibDir, { recursive: true });

            for (const exeName of [engineSpec.serverFile, engineSpec.cliFile]) {
              const found = findFileRecursive(extractTmp, exeName);
              if (found) {
                const dest = path.join(outBinDir, exeName);
                fs.copyFileSync(found, dest);
                fs.chmodSync(dest, 0o755);
              }
            }

            const runtimeLibFound = findFileRecursive(
              extractTmp,
              engineSpec.runtimeLib,
            );
            const extractedLibDir = runtimeLibFound
              ? path.dirname(runtimeLibFound)
              : null;
            if (extractedLibDir && fs.existsSync(extractedLibDir)) {
              for (const entry of fs.readdirSync(extractedLibDir, {
                withFileTypes: true,
              })) {
                if (
                  (entry.isFile() || entry.isSymbolicLink()) &&
                  entry.name.includes('.dylib')
                ) {
                  const dest = path.join(outLibDir, entry.name);
                  fs.copyFileSync(
                    path.join(extractedLibDir, entry.name),
                    dest,
                  );
                  fs.chmodSync(dest, 0o755);
                }
              }
            }

            try {
              spawnSync('/usr/bin/xattr', ['-dr', 'com.apple.quarantine', binDir], {
                stdio: 'ignore',
              });
            } catch {
              // ignore quarantine removal error
            }
          } else {
            for (const fileName of engineSpec.requiredFiles) {
              const found = findFileRecursive(extractTmp, fileName);
              if (found) {
                fs.copyFileSync(found, path.join(binDir, fileName));
              }
            }
          }
        } finally {
          try {
            if (fs.existsSync(extractTmp)) {
              fs.rmSync(extractTmp, { recursive: true, force: true });
            }
            if (fs.existsSync(archivePath)) fs.unlinkSync(archivePath);
          } catch {
            // ignore cleanup error
          }
        }

        if (!isSherpaEngineReady(binDir)) {
          throw new Error('Không tìm thấy tệp thực thi Sherpa-ONNX sau khi giải nén.');
        }
      }

      if (!upgradeEngineOnly && !isSherpaModelInstalled(modelId)) {
        const archivePath = path.join(
          getSpeechBaseDir(),
          `model-${modelSpec.dirName}.tar.bz2`,
        );
        const extractTmp = path.join(
          getSpeechBaseDir(),
          `_extract_${modelSpec.dirName}`,
        );
        const targetDir = getSpeechModelDir(modelId);

        emitSpeechProgress('speech:setup-progress', {
          stage: 'downloading-model',
          percent: 0,
          transferred: 0,
          total: modelSpec.sizeMB * 1024 * 1024,
          message: `Đang tải mô hình ${modelSpec.name} (~${modelSpec.sizeMB} MB)...`,
        });

        await downloadFileWithProgress(
          modelSpec.url,
          archivePath,
          ac.signal,
          (percent, transferred, total) => {
            emitSpeechProgress('speech:setup-progress', {
              stage: 'downloading-model',
              percent,
              transferred,
              total,
              message: `Đang tải mô hình ${modelSpec.name} (${percent}%)...`,
            });
          },
        );

        emitSpeechProgress('speech:setup-progress', {
          stage: 'extracting-engine',
          percent: 99,
          transferred: 0,
          total: 0,
          message: `Đang giải nén mô hình ${modelSpec.name}...`,
        });

        try {
          if (fs.existsSync(extractTmp)) {
            fs.rmSync(extractTmp, { recursive: true, force: true });
          }
          await extractTarBz2(archivePath, extractTmp);
          const modelSrc = findFileRecursive(extractTmp, 'model.int8.onnx');
          const tokensSrc = findFileRecursive(extractTmp, 'tokens.txt');
          if (!modelSrc || !tokensSrc) {
            throw new Error('Gói mô hình giải nén thiếu tệp dữ liệu.');
          }
          fs.mkdirSync(targetDir, { recursive: true });
          const modelDest = path.join(targetDir, 'model.int8.onnx');
          const tokensDest = path.join(targetDir, 'tokens.txt');
          moveFileSafe(modelSrc, modelDest);
          moveFileSafe(tokensSrc, tokensDest);
        } finally {
          try {
            if (fs.existsSync(extractTmp)) {
              fs.rmSync(extractTmp, { recursive: true, force: true });
            }
            if (fs.existsSync(archivePath)) fs.unlinkSync(archivePath);
          } catch {
            // ignore cleanup error
          }
        }

        if (!isSherpaModelInstalled(modelId)) {
          try {
            fs.rmSync(targetDir, { recursive: true, force: true });
          } catch {
            // ignore
          }
          throw new Error('Tệp mô hình tải về không đầy đủ, vui lòng thử lại.');
        }

        // Reclaim obsolete Whisper folders from pre-v1.9.0 installs
        cleanupLegacyWhisperDirs();
      }

      emitSpeechProgress('speech:setup-progress', {
        stage: 'ready',
        percent: 100,
        transferred: 0,
        total: 0,
        message: 'Bộ nhận diện giọng nói đã sẵn sàng!',
      });

      return {
        ok: true,
        modelId: upgradeEngineOnly ? undefined : modelId,
        installedModels: getInstalledSpeechModels(),
      };
    } catch (err) {
      const msg =
        err && err.name === 'AbortError'
          ? 'Đã hủy tải xuống.'
          : err instanceof Error
            ? err.message
            : 'Không thể tải bộ nhận diện giọng nói.';
      emitSpeechProgress('speech:setup-progress', {
        stage: 'error',
        percent: 0,
        transferred: 0,
        total: 0,
        message: msg,
      });
      return { ok: false, error: msg };
    } finally {
      speechSetupInFlight = false;
      activeSpeechDownloadAbort = null;
    }
  });

  ipcMain.handle('speech:delete-model', async (_event, payload) => {
    const modelId =
      payload && typeof payload.modelId === 'string' && SPEECH_MODELS[payload.modelId]
        ? payload.modelId
        : null;
    if (!modelId) return { ok: false, error: 'invalid_model' };
    if (warmServerModelId === modelId) {
      stopWarmSpeechServer();
    }
    const dir = getSpeechModelDir(modelId);
    try {
      if (fs.existsSync(dir)) {
        fs.rmSync(dir, { recursive: true, force: true });
      }
      return { ok: true, installedModels: getInstalledSpeechModels() };
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'delete_failed',
      };
    }
  });

  ipcMain.handle('speech:cancel', async () => {
    killActiveSpeechWork(false);
    return { ok: true };
  });

  ipcMain.handle('speech:transcribe', async (_event, payload) => {
    if (!payload || !payload.wavBuffer) {
      return { ok: false, text: '', segments: [], error: 'Không có dữ liệu âm thanh.' };
    }

    const modelId =
      typeof payload.modelId === 'string' && SPEECH_MODELS[payload.modelId]
        ? payload.modelId
        : 'sense-voice';
    const binDir = getSpeechBinDir();
    const modelDir = getSpeechModelDir(modelId);

    if (!isSherpaEngineReady(binDir) || !isSherpaModelInstalled(modelId)) {
      return {
        ok: false,
        text: '',
        segments: [],
        error: 'Bộ nhận diện giọng nói chưa được cài đặt.',
      };
    }

    const buf = Buffer.from(payload.wavBuffer);
    if (buf.byteLength < 44 || buf.byteLength > SPEECH_MAX_WAV_BYTES) {
      return {
        ok: false,
        text: '',
        segments: [],
        error:
          buf.byteLength > SPEECH_MAX_WAV_BYTES
            ? 'Đoạn ghi âm vượt quá giới hạn 13 phút.'
            : 'Đoạn ghi âm quá ngắn hoặc không hợp lệ.',
      };
    }
    if (buf.toString('ascii', 0, 4) !== 'RIFF') {
      return { ok: false, text: '', segments: [], error: 'Định dạng WAV không hợp lệ.' };
    }

    if (activeSpeechProc || activeSpeechWsCancel) {
      killActiveSpeechWork(true);
    }

    speechTranscribeInFlight = true;
    const stamp = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const wavPath = path.join(os.tmpdir(), `xuehanzi-speech-${stamp}.wav`);
    const startedAt = Date.now();

    try {
      emitSpeechProgress('speech:transcribe-progress', {
        percent: 12,
        message: 'Đang phân tích giọng nói...',
      });

      const { sampleRate, samples } = parseWavToFloat32(buf);
      const audioChunks = splitAudioForSherpa(samples, sampleRate);

      // Fast path: ephemeral warm sherpa-onnx-offline-websocket-server.exe (~0.1-0.4s!)
      const warmSrv = await ensureWarmSherpaServer(modelId, modelDir);
      if (warmSrv && warmSrv.port > 0) {
        try {
          const segments = [];
          const allTokens = [];
          const allTimestamps = [];
          for (let i = 0; i < audioChunks.length; i += 1) {
            const ch = audioChunks[i];
            const pct = Math.min(
              95,
              25 + Math.round((i / audioChunks.length) * 68),
            );
            emitSpeechProgress('speech:transcribe-progress', {
              percent: pct,
              message:
                audioChunks.length > 1
                  ? `Đang nhận diện đoạn ${i + 1}/${audioChunks.length}...`
                  : 'Đang nhận diện giọng nói...',
            });
            const chunkRes = await transcribeChunkViaSherpaWs(
              warmSrv.port,
              sampleRate,
              ch.samples,
            );
            if (chunkRes.text) {
              segments.push({
                from: formatSecondsToTimestamp(ch.startSec),
                to: formatSecondsToTimestamp(ch.endSec),
                text: chunkRes.text,
              });
            }
            if (
              Array.isArray(chunkRes.tokens) &&
              Array.isArray(chunkRes.timestamps) &&
              chunkRes.tokens.length > 0 &&
              chunkRes.tokens.length === chunkRes.timestamps.length
            ) {
              const offsetSec = ch.startSec - (ch.leadPadSec || 0);
              for (let k = 0; k < chunkRes.tokens.length; k += 1) {
                allTokens.push(chunkRes.tokens[k]);
                allTimestamps.push(
                  Math.max(0, Math.round((chunkRes.timestamps[k] + offsetSec) * 1000) / 1000),
                );
              }
            }
          }

          scheduleWarmServerIdleShutdown();
          const fullText = segments.map((s) => s.text).join('').trim();
          emitSpeechProgress('speech:transcribe-progress', {
            percent: 100,
            message: 'Hoàn tất nhận diện!',
          });
          return {
            ok: true,
            text: fullText,
            segments,
            tokens: allTokens,
            timestamps: allTimestamps,
            durationMs: Date.now() - startedAt,
          };
        } catch (srvErr) {
          if (srvErr && srvErr.message === 'CANCELLED') {
            throw srvErr;
          }
          // Reset server and fall through cleanly to CLI fallback
          stopWarmSpeechServer();
        }
      }

      // Fallback path: direct sherpa-onnx-offline.exe CLI
      const cliExe = findSherpaCliExe(binDir);
      if (!cliExe) {
        throw new Error('Không tìm thấy bộ nhận diện ngoại tuyến.');
      }

      await fs.promises.writeFile(wavPath, buf);
      const cpuCount = Math.max(2, os.cpus().length || 4);
      const threads = Math.max(2, Math.min(6, Math.floor(cpuCount * 0.75)));
      const args = [
        `--num-threads=${threads}`,
        ...buildSherpaModelArgs(modelId, modelDir),
        wavPath,
      ];

      emitSpeechProgress('speech:transcribe-progress', {
        percent: 45,
        message: 'Đang nhận diện giọng nói...',
      });

      const combinedOut = await new Promise((resolve, reject) => {
        const proc = spawn(cliExe, args, {
          cwd: path.dirname(cliExe),
          env: buildSherpaSpawnEnv(cliExe),
          windowsHide: true,
        });
        activeSpeechProc = proc;
        let outBuf = '';
        let errBuf = '';

        proc.stdout.on('data', (c) => {
          outBuf += c.toString('utf8');
        });
        proc.stderr.on('data', (c) => {
          errBuf += c.toString('utf8');
        });
        proc.on('error', (err) => {
          activeSpeechProc = null;
          reject(err);
        });
        proc.on('close', (code, signal) => {
          activeSpeechProc = null;
          if (signal === 'SIGKILL' || signal === 'SIGTERM') {
            reject(new Error('CANCELLED'));
            return;
          }
          if (code !== 0) {
            reject(
              new Error(
                errBuf.slice(-300).trim() ||
                  `Bộ nhận diện kết thúc với mã lỗi ${code}`,
              ),
            );
            return;
          }
          resolve(`${outBuf}\n${errBuf}`);
        });
      });

      // Extract JSON result line emitted by sherpa-onnx-offline.exe
      let parsedText = '';
      let cliTokens = [];
      let cliTimestamps = [];
      const lines = combinedOut.split(/\r?\n/);
      for (let i = lines.length - 1; i >= 0; i -= 1) {
        const line = lines[i].trim();
        if (line.startsWith('{') && line.includes('"text"')) {
          try {
            const obj = JSON.parse(line);
            parsedText = cleanSherpaText(obj?.text || '');
            if (
              Array.isArray(obj?.tokens) &&
              Array.isArray(obj?.timestamps) &&
              obj.tokens.length === obj.timestamps.length
            ) {
              cliTokens = obj.tokens.map((t) => String(t));
              cliTimestamps = obj.timestamps.map((n) => Number(n) || 0);
            }
            break;
          } catch {
            // keep scanning
          }
        }
      }

      const segments = parsedText
        ? [
            {
              from: '00:00:00,000',
              to: formatSecondsToTimestamp(samples.length / sampleRate),
              text: parsedText,
            },
          ]
        : [];

      emitSpeechProgress('speech:transcribe-progress', {
        percent: 100,
        message: 'Hoàn tất nhận diện!',
      });

      return {
        ok: true,
        text: parsedText,
        segments,
        tokens: cliTokens,
        timestamps: cliTimestamps,
        durationMs: Date.now() - startedAt,
      };
    } catch (err) {
      const msg =
        err instanceof Error && err.message === 'CANCELLED'
          ? 'Đã hủy nhận diện.'
          : err instanceof Error
            ? err.message
            : 'Lỗi khi xử lý giọng nói.';
      return {
        ok: false,
        text: '',
        segments: [],
        error: msg,
      };
    } finally {
      speechTranscribeInFlight = false;
      activeSpeechProc = null;
      activeSpeechWsCancel = null;
      try {
        if (fs.existsSync(wavPath)) fs.unlinkSync(wavPath);
      } catch {
        // ignore
      }
    }
  });
}

function registerMemoryIpc() {
  ipcMain.handle('memory:trim', async () => {
    const now = Date.now();
    if (now - lastMemoryTrimAt < 8000) {
      return { ok: true, throttled: true };
    }
    lastMemoryTrimAt = now;
    if (dictTranslateCache.size > 40) {
      dictTranslateCache.clear();
    }
    if (mainWindow && !mainWindow.isDestroyed()) {
      trimWindowMemory(mainWindow);
    }
    return { ok: true, throttled: false };
  });
}

function registerAppProtocol() {
  const distDir = path.resolve(getDistDir());
  const indexHtmlPath = path.join(distDir, 'index.html');

  protocol.handle(APP_SCHEME, async (request) => {
    try {
      const url = new URL(request.url);
      let reqPath = decodeURIComponent(url.pathname || '/');
      if (reqPath === '/' || reqPath === '') {
        reqPath = '/index.html';
      }

      // Normalize and guard against path traversal outside dist/
      const normalizedRel = path.normalize(reqPath).replace(/^([/\\])+/, '');
      let filePath = path.resolve(distDir, normalizedRel);

      if (
        !filePath.startsWith(distDir + path.sep) &&
        filePath !== distDir
      ) {
        return new Response('Forbidden', { status: 403 });
      }

      // SPA fallback to index.html if file does not exist or is a directory
      let stat = fs.existsSync(filePath) ? fs.statSync(filePath) : null;
      if (!stat || stat.isDirectory()) {
        if (path.extname(filePath)) {
          return new Response('Not Found', { status: 404 });
        }
        filePath = indexHtmlPath;
        stat = fs.existsSync(filePath) ? fs.statSync(filePath) : null;
      }

      if (!stat) {
        return new Response('Application bundle not found', { status: 404 });
      }

      const data = await fs.promises.readFile(filePath);
      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';

      return new Response(data, {
        status: 200,
        headers: {
          'Content-Type': contentType,
          'Cache-Control':
            ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
        },
      });
    } catch (err) {
      return new Response(
        `Internal error: ${err instanceof Error ? err.message : String(err)}`,
        { status: 500 },
      );
    }
  });
}

function destroySplash() {
  if (splashWindow && !splashWindow.isDestroyed()) {
    splashWindow.destroy();
  }
  splashWindow = null;
}

function trimWindowMemory(win) {
  if (
    !win ||
    win.isDestroyed() ||
    !win.webContents ||
    win.webContents.isDestroyed()
  ) {
    return;
  }
  const ses = win.webContents.session;
  if (!ses) return;
  ses.clearCache().catch(() => {});
  if (typeof ses.clearCodeCaches === 'function') {
    ses.clearCodeCaches({}).catch(() => {});
  }
}

function createSplashWindow() {
  const splash = new BrowserWindow({
    width: 420,
    height: 270,
    frame: false,
    resizable: false,
    minimizable: false,
    maximizable: false,
    center: true,
    backgroundColor: '#FAF8F5',
    show: true,
    icon: getIconPath(),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      enableWebSQL: false,
      backgroundThrottling: true,
    },
  });

  if (process.platform !== 'darwin') {
    splash.setMenuBarVisibility(false);
  }
  splash.loadFile(path.join(app.getAppPath(), 'electron', 'splash.html'), {
    query: { v: app.getVersion() },
  });

  splash.on('closed', () => {
    splashWindow = null;
    // If splash was closed manually before main window was ever shown, quit cleanly
    if (mainWindow && !mainWindow.isDestroyed() && !mainWindow.isVisible()) {
      mainWindow.destroy();
      mainWindow = null;
    }
  });

  splashWindow = splash;
  return splash;
}

function createMainWindow() {
  const devUrl = process.env.ELECTRON_DEV_URL;

  const win = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 960,
    minHeight: 640,
    title: `${APP_DISPLAY_NAME} — Học tiếng Trung`,
    autoHideMenuBar: true,
    backgroundColor: '#FAF8F5',
    show: false,
    icon: getIconPath(),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      enableWebSQL: false,
      backgroundThrottling: true,
    },
  });

  // Hide default menu completely (Alt still reveals if autoHideMenuBar is used)
  if (process.platform !== 'darwin') {
    win.setMenuBarVisibility(false);
  }

  let readyToShow = false;
  let finishedLoad = false;
  let revealed = false;

  const fallbackTimer = setTimeout(() => {
    revealMainWindow();
  }, SPLASH_FALLBACK_MS);

  function revealMainWindow() {
    if (revealed) return;
    revealed = true;
    clearTimeout(fallbackTimer);
    if (win && !win.isDestroyed()) {
      win.maximize();
      win.show();
      win.focus();
    }
    destroySplash();
  }

  function tryReveal() {
    if (readyToShow && finishedLoad) {
      revealMainWindow();
    }
  }

  win.once('ready-to-show', () => {
    readyToShow = true;
    tryReveal();
  });

  win.webContents.once('did-finish-load', () => {
    finishedLoad = true;
    tryReveal();
  });

  win.webContents.once('did-fail-load', () => {
    revealMainWindow();
  });

  // Keep app title consistent
  win.on('page-title-updated', (event) => {
    event.preventDefault();
  });

  // Safely open external http/https links in the default OS browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) {
      shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    const isAppUrl = url.startsWith(APP_ORIGIN);
    const isDevUrl = devUrl ? url.startsWith(devUrl) : false;
    if (!isAppUrl && !isDevUrl) {
      event.preventDefault();
      if (/^https?:\/\//i.test(url)) {
        shell.openExternal(url);
      }
    }
  });

  win.on('minimize', () => {
    trimWindowMemory(win);
  });

  win.on('hide', () => {
    trimWindowMemory(win);
  });

  win.on('closed', () => {
    clearTimeout(fallbackTimer);
    mainWindow = null;
    destroySplash();
  });

  if (devUrl) {
    win.loadURL(devUrl);
  } else {
    win.loadURL(`${APP_ORIGIN}/index.html`);
  }

  mainWindow = win;
}

const gotSingleInstanceLock = app.requestSingleInstanceLock();

if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on('before-quit', () => {
    isQuitting = true;
    killActiveSpeechWork();
  });

  app.on('will-quit', () => {
    killActiveSpeechWork();
    destroyTray();
  });

  app.on('second-instance', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) {
        mainWindow.restore();
      }
      if (mainWindow.isVisible()) {
        mainWindow.focus();
      } else if (splashWindow && !splashWindow.isDestroyed()) {
        splashWindow.focus();
      } else {
        mainWindow.show();
        mainWindow.focus();
      }
    } else if (splashWindow && !splashWindow.isDestroyed()) {
      splashWindow.focus();
    } else {
      createMainWindow();
    }
  });

  function setupMacApplicationMenu() {
    if (process.platform !== 'darwin') return;
    const template = [
      {
        label: 'XueHanzi',
        submenu: [
          { role: 'about', label: 'Giới thiệu XueHanzi' },
          { type: 'separator' },
          { role: 'hide', label: 'Ẩn XueHanzi' },
          { role: 'hideOthers', label: 'Ẩn các ứng dụng khác' },
          { role: 'unhide', label: 'Hiện tất cả' },
          { type: 'separator' },
          { role: 'quit', label: 'Thoát XueHanzi' },
        ],
      },
      {
        label: 'Chỉnh sửa',
        submenu: [
          { role: 'undo', label: 'Hoàn tác' },
          { role: 'redo', label: 'Làm lại' },
          { type: 'separator' },
          { role: 'cut', label: 'Cắt' },
          { role: 'copy', label: 'Sao chép' },
          { role: 'paste', label: 'Dán' },
          { role: 'selectAll', label: 'Chọn tất cả' },
        ],
      },
      {
        label: 'Cửa sổ',
        submenu: [
          { role: 'minimize', label: 'Thu nhỏ' },
          { role: 'zoom', label: 'Phóng to / Thu gọn' },
          { type: 'separator' },
          { role: 'close', label: 'Đóng cửa sổ' },
        ],
      },
    ];
    Menu.setApplicationMenu(Menu.buildFromTemplate(template));
  }

  app.whenReady().then(() => {
    setupMacApplicationMenu();
    loadTrayState();
    registerMediaPermissions();
    registerAppProtocol();
    registerUpdaterIpc();
    registerTtsIpc();
    registerDictIpc();
    registerTrayIpc();
    registerSpeechIpc();
    registerMemoryIpc();
    if (trayState.enabled) {
      ensureTray();
    }
    createSplashWindow();
    createMainWindow();

    // Auto-detect & reclaim legacy v1.8.x Whisper model/engine files cleanly after startup
    setTimeout(() => {
      if (!speechSetupInFlight) {
        cleanupLegacyWhisperDirs();
      }
    }, 1500);

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createMainWindow();
      }
    });
  });

  app.on('window-all-closed', () => {
    if (!trayState.enabled || isQuitting) {
      if (process.platform !== 'darwin' || isQuitting) {
        app.quit();
      }
    }
  });
}
