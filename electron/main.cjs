const { app, BrowserWindow, ipcMain, net, protocol, shell } = require('electron');
const fs = require('node:fs');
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

// Ensure consistent %APPDATA%\XueHanzi storage directory across installs/upgrades
app.setName('XueHanzi');
if (process.platform === 'win32') {
  app.setAppUserModelId('com.xuehanzi.desktop');
}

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
let isDownloadingUpdate = false;

function getDistDir() {
  return path.join(app.getAppPath(), 'dist');
}

function getIconPath() {
  const pngPath = path.join(app.getAppPath(), 'build', 'icon.png');
  if (fs.existsSync(pngPath)) return pngPath;
  return undefined;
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

function registerUpdaterIpc() {
  ipcMain.handle('updater:check', async () => {
    const currentVersion = app.getVersion();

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
          error: 'Không xác định được phiên bản phát hành mới nhất.',
        };
      }

      const tagName = decodeURIComponent(tagMatch[1]);
      const latestVersion = tagName.replace(/^v/i, '');
      const releaseUrl = sanitizeGithubUrl(resolvedUrl);
      let assetName = `XueHanzi-Setup-${tagName}.exe`;
      let downloadUrl = `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}/releases/download/${encodeURIComponent(tagName)}/${encodeURIComponent(assetName)}`;
      let releaseNotes = '';
      let assetSize = 0;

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
            const exeAsset =
              assets.find(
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
            if (exeAsset) {
              assetName = exeAsset.name;
              downloadUrl = exeAsset.browser_download_url;
              if (typeof exeAsset.size === 'number') {
                assetSize = exeAsset.size;
              }
            }
          }
        } catch {
          // Silently fall back to direct releases/download URL when API is rate-limited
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
        error: message,
      };
    }
  });

  ipcMain.handle(
    'updater:download-and-install',
    async (_event, payload = {}) => {
      if (isDownloadingUpdate) {
        return { ok: false, error: 'Đang tải bản cập nhật...' };
      }

      const downloadUrl =
        typeof payload?.downloadUrl === 'string' ? payload.downloadUrl : '';
      const rawName =
        typeof payload?.assetName === 'string' && payload.assetName.trim()
          ? payload.assetName.trim()
          : 'XueHanzi-Setup.exe';

      if (!isAllowedDownloadUrl(downloadUrl)) {
        return {
          ok: false,
          error: 'Liên kết tải xuống không hợp lệ hoặc không thuộc kho GitHub chính thức.',
        };
      }

      let safeName = path
        .basename(rawName)
        .replace(/[^a-zA-Z0-9._-]/g, '_');
      if (!safeName.toLowerCase().endsWith('.exe')) {
        safeName = `${safeName}.exe`;
      }

      const destPath = path.join(app.getPath('temp'), safeName);
      isDownloadingUpdate = true;
      let fileStream = null;

      try {
        const response = await net.fetch(downloadUrl, {
          method: 'GET',
          redirect: 'follow',
          headers: {
            'User-Agent': `XueHanzi/${app.getVersion()}`,
            Accept: 'application/octet-stream',
          },
        });

        if (!response.ok || !response.body) {
          throw new Error(`Không thể tải tệp cài đặt (HTTP ${response.status})`);
        }

        if (response.url && !isAllowedDownloadUrl(response.url)) {
          throw new Error('Máy chủ chuyển hướng tải xuống không được phép.');
        }

        const total = Number.parseInt(
          response.headers.get('content-length') || '0',
          10,
        );
        const totalBytes = Number.isFinite(total) && total > 0 ? total : 0;

        fileStream = fs.createWriteStream(destPath);
        const reader = response.body.getReader();
        let transferred = 0;
        let lastEmitAt = 0;

        const emitProgress = (force = false) => {
          const now = Date.now();
          if (!force && now - lastEmitAt < 120) return;
          lastEmitAt = now;
          const percent =
            totalBytes > 0
              ? Math.min(100, Math.round((transferred / totalBytes) * 100))
              : 0;
          if (mainWindow && !mainWindow.isDestroyed()) {
            mainWindow.webContents.send('updater:progress', {
              percent,
              transferred,
              total: totalBytes,
            });
          }
        };

        emitProgress(true);

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value && value.byteLength > 0) {
            const buf = Buffer.from(value);
            transferred += buf.byteLength;
            if (!fileStream.write(buf)) {
              await new Promise((resolve) => fileStream.once('drain', resolve));
            }
            emitProgress(false);
          }
        }

        await new Promise((resolve, reject) => {
          fileStream.on('finish', resolve);
          fileStream.on('error', reject);
          fileStream.end();
        });
        fileStream = null;

        const stat = await fs.promises.stat(destPath);
        if (!stat || stat.size <= 0) {
          throw new Error('Tệp cài đặt tải về bị rỗng.');
        }

        emitProgress(true);

        const openError = await shell.openPath(destPath);
        if (openError) {
          throw new Error(`Không thể mở trình cài đặt: ${openError}`);
        }

        setTimeout(() => {
          app.quit();
        }, 600);

        return { ok: true, filePath: destPath };
      } catch (err) {
        if (fileStream) {
          try {
            fileStream.destroy();
          } catch {
            // Ignore close error
          }
        }
        try {
          if (fs.existsSync(destPath)) {
            fs.unlinkSync(destPath);
          }
        } catch {
          // Ignore cleanup error
        }
        return {
          ok: false,
          error: err instanceof Error ? err.message : String(err),
        };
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
    },
  });

  splash.setMenuBarVisibility(false);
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
    title: 'XueHanzi — Học Tiếng Trung HSK 1–4',
    autoHideMenuBar: true,
    backgroundColor: '#FAF8F5',
    show: false,
    icon: getIconPath(),
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // Hide default menu completely (Alt still reveals if autoHideMenuBar is used)
  win.setMenuBarVisibility(false);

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
  app.on('second-instance', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      if (mainWindow.isMinimized()) {
        mainWindow.restore();
      }
      if (mainWindow.isVisible()) {
        mainWindow.focus();
      } else if (splashWindow && !splashWindow.isDestroyed()) {
        splashWindow.focus();
      }
    } else if (splashWindow && !splashWindow.isDestroyed()) {
      splashWindow.focus();
    }
  });

  app.whenReady().then(() => {
    registerAppProtocol();
    registerUpdaterIpc();
    createSplashWindow();
    createMainWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createSplashWindow();
        createMainWindow();
      }
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });
}
