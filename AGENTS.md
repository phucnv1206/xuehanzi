# AGENTS.md — XueHanzi Architecture, Guardrails & Safe-Extension Guide

Complete engineering handbook for AI coding agents and team contributors maintaining, customizing, or releasing **XueHanzi** (`v1.10.0+`, MIT-licensed Vietnamese-UI Chinese learning **Windows x64 & macOS (`arm64`/`x64`) Desktop (Electron)** app: **HSK 3.0 Levels 1–9 New Standard**, 122 Structured Course Lessons, 480 Everyday Spoken Words, 176 Graded Short Readings, 36 Graded Listening Tracks, Offline Speaking Lab & Pronunciation Scoring via **Sherpa-ONNX**, Vietnamese ↔ Chinese Dictionary with Handwriting & Online Translate, Radicals (merged into Vocab), Grammar, Offline Khải/Hành Calligraphy, SM-2 SRS, 11 Quiz Modes, HSK 5-Skill Placement & Promotion Exams, 12 Preset Themes + Custom with WebGL/seasonal intros, and 2-Layer Guided Tours). HSK 2.0 has been completely removed (`v1.4.0+`), and standalone web browser usage is intentionally disabled in `src/main.tsx` (`DesktopOnlyNotice` when Electron preload bridges are absent).

---

## 1. Quick Orientation & Architecture Diagram

- **Frontend**: React 19 + TypeScript 5.8 (`strict`) + Vite 6 (`manualChunks` code splitting + `__APP_VERSION__` from `package.json`) + Tailwind CSS 4 (`@tailwindcss/vite`) + `lucide-react` + `hanzi-writer`.
- **Desktop**: Electron 45 (`electron/main.cjs` + `electron/preload.cjs` + `electron/splash.html`, Windows `AppUserModelId: com.xuehanzi.desktop`, zero-dependency GitHub Releases auto-updater → `phucnv1206/xuehanzi`, startup auto-check + hot `app.asar` update) + `electron-builder` 26:
  - **Windows (`win32 x64`)**: assisted NSIS installer `XueHanzi-Setup-vX.Y.Z.exe` (`oneClick: false`, `allowToChangeInstallationDirectory: true`, `allowElevation: true`, `perMachine: false`, `compression: "maximum"`, `electronLanguages: ["vi", "en-US", "zh-CN"]`, `deleteAppDataOnUninstall: false`).
  - **macOS (`darwin arm64` & `x64`)**: `dmg` (`XueHanzi-vX.Y.Z-mac-arm64.dmg` & `XueHanzi-vX.Y.Z-mac-x64.dmg`, `identity: null`, `build/icon-mac.png`, `build/entitlements.mac.plist`) built automatically on `macos-latest` via `.github/workflows/build-macos.yml`.
- **License & Author**: MIT (`LICENSE` at repo root) with third-party attributions (`React`, `Electron`, `Hanzi Writer`, `MakeMeAHanzi`, `Lucide`, Google Fonts OFL). Contact: `phucnv126@gmail.com`. All UI text is natural Vietnamese.

```text
+------------------------------------------------------------------------------+
|  Desktop Shell: electron/{main.cjs, preload.cjs, splash.html}               |
|  - Single-instance lock | app.setName('XueHanzi')                            |
|    -> %APPDATA%\XueHanzi (Win) / ~/Library/Application Support/XueHanzi (Mac)  |
|  - Startup Splash: frameless 420x270 splashWindow (splash.html?v=X.Y.Z)      |
|    paints <100ms offline -> mainWindow (maximized, show:false) reveals once  |
|    BOTH 'ready-to-show' & 'did-finish-load' fire (8s fallback) -> destroy    |
|  - Low-RAM Tray / Menu Bar Mode: optional close-to-tray destroys mainWindow  |
|    (~30 MB RAM), native Tray menu with 10 daily words + 2-way sync           |
|  - Privileged protocol: app://xuehanzi/  ---> serves dist/ (+ SPA fallback)  |
|  - Preload IPC bridges (7 bridges):                                          |
|      * window.xuehanziUpdater (startup auto-check + app.asar hot-update via  |
|        original-fs + detached wscript.exe/.vbs + PS .bak + /S [Win] or       |
|        /bin/sh + ad-hoc codesign + .dmg Finder mount [Mac])                  |
|      * window.xuehanziTts     (Baidu Fanyi Mandarin -> Youdao -> Google MP3) |
|      * window.xuehanziDict    (Google Handwriting + 3-provider Translate)    |
|      * window.xuehanziTray    (Tray 10-word daily sync & window toggle)      |
|      * window.xuehanziSpeech  (Sherpa-ONNX v2.0.3 ephemeral warm WS server:  |
|        SenseVoice & Paraformer-zh in userData/speech/, win-x64 & osx-arm64/x64)|
|      * window.xuehanziMemory  (memory:trim on-demand renderer/main trim)     |
|      * window.xuehanziPlatform (platform, arch, isMac, isWindows)            |
|  - BrowserWindow 1280x820 (min 960x640), sandbox:true, contextIsolation:true |
+--------------------------------------+---------------------------------------+
                                       | loads app://xuehanzi/index.html
                                       v
+------------------------------------------------------------------------------+
|  src/main.tsx -> src/App.tsx                                                 |
|  └── SettingsProvider ('xuehanzi_settings_v1', default theme: 'ink-wash')    |
|        └── ProgressProvider ('xuehanzi_progress_v1') + TrayBridgeSync        |
|              └── Layout (src/components/layout/Layout.tsx)                   |
|                    ├── Header (10-tab pill, Ctrl+K QuickDict, ≡ Settings, 🔥)|
|                    ├── 2-Layer OnboardingTour (13 TourScopes, 52 targets)    |
|                    ├── DailyStreakCelebration + Click FX + PageTransition    |
|                    ├── AppIntroOverlay (WebGL Ink Diffusion / Seasonal FX)   |
|                    ├── HSK Placement & Promotion Modals + Update + About     |
|                    └── Active Page (AppPage union — 10 visible nav tabs):    |
|                         1. DashboardPage  (HSK 3.0 L1-9 KPIs, SRS, exams)    |
|                         2. LessonsPage    (122 structured HSK 1-9 lessons)   |
|                         3. VocabPage      (HSK 10,969 + Daily 480 + Radicals)|
|                         4. DictionaryPage (Vi<->Zh, Handwriting, Translate)  |
|                         5. ListeningPage  (36 tracks: Quiz/Dictation/Podcast)|
|                         6. SpeakingPage   (Offline Sherpa-ONNX + F0/phoneme) |
|                         7. ReadingPage    (176 passages HSK 1-9 + Reader)    |
|                         8. GrammarPage    (78 HSK 1-9 formulas + mistakes)   |
|                         9. WritingPage    (HSK 3.0, Offline Khải + Hành)     |
|                        10. QuizPage       (11 modes incl. Speaking + TTS btn)|
|                        (RadicalsPage kept in AppPage union for compatibility)|
+--------------------------+-------------------------------+-------------------+
                           |                               |
                           v                               v
+------------------------------------------+  +--------------------------------+
|  src/data/* (barrel: src/data/index.ts)  |  |  src/utils/* & public/*        |
|  - hsk30_1..9.ts (10,969 unique words)   |  |  - hanziLoader.ts (local first |
|  - courseLessons_*.ts (122 lessons)      |  |    -> public/hanzi-data/*.json |
|  - dailyLifeVocab.ts (12 themes, 480 w)  |  |    -> jsDelivr CDN fallback)   |
|  - listeningTracks.ts (36 tracks, 196 l) |  |  - dictionary.ts (lazy index)  |
|  - readingHsk30_1..9.ts (176 passages)   |  |  - tts.ts (IPC MP3 + LRU + WS) |
|  - charInfo.ts (3,026 map / 3,020 CJK)   |  |  - speechScoring.ts +          |
|  - grammar.ts (78) | sentenceOrders (110)|  |    pronunciationAnalysis.ts    |
|  - specialNotes.ts (61) | tourGuides (13)|  |  - micDevice.ts (DSP + mic)    |
+------------------------------------------+  |  - soundEffects.ts | pinyin.ts |
                                              |  - dailyTrayWords.ts (10/day)  |
                                              |  - public/hanzi-data/ (3,026)  |
                                              |  - public/assets/donate-qr.jpg |
                                              +--------------------------------+
```

---

## 2. Golden Rules — Non-Negotiable Invariants ("DO NOT BREAK")

1. **Persistence Contract (`xuehanzi_progress_v1` & `app://xuehanzi`)**:
   - NEVER rename `STORAGE_KEY = 'xuehanzi_progress_v1'` in `src/store/useProgressStore.ts` or change `APP_SCHEME`/`APP_HOST` (`app://xuehanzi`) or `app.setName('XueHanzi')` in `electron/main.cjs`. User progress lives in `%APPDATA%\XueHanzi` (Windows) / `~/Library/Application Support/XueHanzi` (macOS) (`Local Storage\leveldb`, `tray-state.json`, `speech\`) bound to that exact origin and MUST survive installer upgrades and uninstalls (`deleteAppDataOnUninstall: false`).
   - **Dev & Beta data isolation (intentional)**: unpackaged runs (`electron:dev`) override `userData` to `%APPDATA%\XueHanzi-Dev` (speech models still shared from `XueHanzi\speech`), and Beta builds (`npm.cmd run electron:build:beta` via `electron-builder.beta.cjs`, detected by `xuehanziChannel: "beta"` in the packaged `package.json`) use `%APPDATA%\XueHanzi-Beta`, appId `com.xuehanzi.desktop.beta`, and NEVER check the official `/releases/latest`. Channel Beta builds (built by `.github/workflows/beta-channel.yml`, carrying `xuehanziBetaBuild > 0`) auto-update only from the `beta-channel` Pre-release; locally built Beta builds (`xuehanziBetaBuild` absent) never auto-update. Official packaged builds are untouched. See **Playbook 6**.
   - Preserve all 9 `localStorage` keys (`xuehanzi_progress_v1`, `xuehanzi_settings_v1`, `xuehanzi_daily10_v1`, `xuehanzi_onboarding_v1`, `xuehanzi_tours_seen_v1`, `xuehanzi_dict_history_v1`, `xuehanzi_speech_model_v1`, `xuehanzi_mic_device_v1`, `xuehanzi_dsp_filter_v1`).
   - NEVER delete existing keys in `StoredProgressData`. Any new top-level or `WordProgress` fields MUST be optional/defaulted safely in both `loadFromStorage()` and `createEmptyState()`.
   - ALWAYS mutate store state through `commit(...)` so `localStorage.setItem` runs synchronously on every user click.
2. **Single Source of Truth for Types**:
   - Define/extend all shared domain interfaces and unions ONLY in `src/types/index.ts`.
   - `tsc -b` (strict mode + `verbatimModuleSyntax`) MUST exit `0` with zero errors or `@ts-ignore` hacks.
3. **Data Integrity & Validator Contract**:
   - `node scripts/validate_data.mjs` MUST exit `0` with **0 errors**.
   - Keep top-level data exports as literal expressions matching `export const NAME: Type = [...]` (or `{...}`) so `parseTsExport` in `scripts/validate_data.mjs` parses them cleanly.
   - Maintain **100% CJK character coverage** in `CHAR_INFO_MAP` (`src/data/charInfo.ts` — 3,020/3,020 unique CJK covered; 3,026 map entries) for every character in `hsk30_1..9.ts`, `dailyLifeVocab.ts`, and `readingHsk30_1..9.ts` `keyVocab`.
   - Maintain **zero duplicate IDs**, **zero duplicate Hanzi** within HSK 3.0 and within Daily-Life, **zero digits in Pinyin** (use UTF-8 tone marks), **100% exact substring match** for every reading passage `keyVocab[j].hanzi` in its passage sentences, and valid `listeningTracks.ts` tracks (`36` tracks, `196` dialogue lines, `93` questions).
4. **Offline Khải thư & React 19 StrictMode Safety**:
   - Every `HanziWriter.create(...)` call (`KaiWriter.tsx`, `WritingRecallQuestion.tsx`, or any new writing view) MUST pass `charDataLoader: loadHanziCharData` from `src/utils/hanziLoader.ts` so HSK/Daily-Life chars load 100% offline from `./hanzi-data/<char>.json` with automatic CDN fallback.
   - ALWAYS clear the target DOM container (`container.innerHTML = ''`) and guard async callbacks with a `let cancelled = false` cleanup flag inside `useEffect` to prevent duplicate SVGs under React 19 StrictMode.
   - Whenever new CJK chars are added to `src/data/charInfo.ts`, run `npm.cmd run bundle:hanzi` (also runs automatically during `prebuild`) so `public/hanzi-data/` stays synced.
5. **Electron Packaging, Splash, Auto-Updater, Speech & UI Theme Rules**:
   - `package.json` `"build.files"` intentionally includes `"dist/**/*"`, `"electron/**/*"`, `"build/icon.png"`, `"LICENSE"`, and `"!node_modules/**/*"` with `"npmRebuild": false` because Vite bundles all frontend dependencies into `dist/` and `electron/{main.cjs,preload.cjs}` use ONLY Node/Electron built-ins (`fs`, `original-fs`, `path`, `electron`, `http`, `child_process`, etc.). NEVER `require()` an npm package inside `electron/` unless you also update `"build.files"`.
   - **Sherpa-ONNX Speech Engine & RAM Isolation**: Native speech binaries (`sherpa-onnx-v2.0.3` `win-x64` on Windows; `osx-arm64` / `osx-x64` on macOS, preserving `bin/` + `lib/*.dylib` + `DYLD_LIBRARY_PATH` + `askForMediaAccess('microphone')` TCC prompt) and ASR models (`sensevoice`, `paraformer-zh`) are downloaded on demand into `app.getPath('userData')/speech/{sherpa-bin,sherpa-models}` — NEVER bundle speech binaries/models into `app.asar`. Keep ephemeral server auto-kill on idle/tab leave (0 MB idle RAM) and legacy v1.8.x Whisper model cleanup intact.
   - **ASAR Hot-Update Rule (`original-fs` + `wscript.exe` / macOS `/bin/sh`)**: Electron patches Node `fs` so `.asar` paths behave as read-only virtual filesystems (`fs.accessSync(..., W_OK)` throws `EACCES`). ALWAYS use Electron built-in `require('original-fs')` for real-disk `resources/app.asar` writability probes, `.asar` streaming, and magic-header validation (`04 00 00 00`). On Windows, launch the swap PowerShell script via detached `System32\wscript.exe //nologo <utf16le-bom.vbs>` (NOT direct `powershell.exe` / `cmd /c start`, which Windows kills on parent Electron exit), use cross-drive `Copy-Item` + `Remove-Item`, preserve `.bak` rollback + auto-relaunch, and keep silent `/S /D=<installDir>` installer fallback when `resources/` is non-writable. On macOS, strictly isolate `darwin` branches (`/bin/sh` swap + `xattr -dr com.apple.quarantine` + ad-hoc `codesign --force --deep --sign -` + `.dmg` Finder fallback, skipping AppTranslocation) so Windows behavior never regresses.
   - Keep `electron/preload.cjs` strictly `contextIsolation: true` + `sandbox: true` compatible (only exposing narrow IPC bridges: `window.xuehanziUpdater`, `window.xuehanziTts`, `window.xuehanziDict`, `window.xuehanziTray`, `window.xuehanziSpeech`, `window.xuehanziMemory`, `window.xuehanziPlatform`), and keep strict host allowlist validation (`github.com/phucnv1206/xuehanzi/`, `objects.githubusercontent.com`, `release-assets.githubusercontent.com`) in `updater:download-and-install` and `updater:open-releases`.
   - **Dark/Tinted Theme `.bg-white` Override Guard**: `src/index.css` overrides `.bg-white` across themes (e.g., `ink-wash`, `sepia`, `slate-dark`, `midnight-ink`). Any scannable image (like `public/assets/donate-qr.jpg` in `SettingsDrawer.tsx`) MUST wrap `<img>` with inline `style={{ backgroundColor: '#FFFFFF' }}` so banking apps always read pure `#FFFFFF` contrast.
   - Keep `electron/splash.html` 100% self-contained offline (inline CSS/SVG, zero external fonts/URLs) so the splash paints in <100ms, and preserve `mainWindow` reveal synchronization (`ready-to-show` + `did-finish-load` + `8000ms` fallback) before `destroySplash()`.
   - Keep assisted NSIS installer settings (`oneClick: false`, `allowToChangeInstallationDirectory: true`, `allowElevation: true`, `perMachine: false`, `deleteAppDataOnUninstall: false`), `"electronLanguages": ["vi", "en-US", "zh-CN"]`, and `"compression": "maximum"`.
   - Add new static file extensions (e.g. `.mp3`, `.ogg`, `.wav`) to `MIME_TYPES` in `electron/main.cjs` or Electron will serve them as `application/octet-stream`.
   - Keep root `LICENSE` (MIT + `THIRD-PARTY NOTICES`), `"license": "MIT"` in `package.json`, `public/assets/donate-qr.jpg`, `phucnv126@gmail.com`, and `AboutLicenseModal.tsx` intact when customizing.
6. **Mandatory Detailed Changelog & Clean Releases (4 Assets: `.asar` + `.exe` + 2 `.dmg`, NO `.zip`)**:
   - Every time you commit a new version (`vX.Y.Z`) or publish a GitHub Release, write a clear summary of changes in **both** the `git commit` body and the GitHub Release notes (including the 1-step macOS Gatekeeper unlock instruction `xattr -cr /Applications/XueHanzi.app` / *System Settings → Privacy & Security → Open Anyway*).
   - GitHub Releases ship **4 compiled assets** (**NO `.zip` files**):
     - Built locally on Windows & uploaded before publishing: `app-vX.Y.Z.asar` (cross-platform hot-update) and `XueHanzi-Setup-vX.Y.Z.exe` (Windows x64 NSIS installer).
     - Built & attached automatically by `.github/workflows/build-macos.yml` (`npm run electron:build:mac` with `--publish never`) when the non-prerelease GitHub Release is published: `XueHanzi-vX.Y.Z-mac-arm64.dmg` (Apple Silicon) and `XueHanzi-vX.Y.Z-mac-x64.dmg` (Intel).
   - NEVER commit binary build artifacts (`release/`, `dist/`, `public/hanzi-data/`, `XueHanzi-Setup.exe`, `*.asar`, `*.exe`, `*.dmg`) into Git — they belong strictly to **GitHub Releases**.
   - `scripts/post_electron_build.mjs` runs automatically at the end of `npm.cmd run electron:build` to delete older versioned artifacts in `release/` so disk usage stays lean.
   - **Only exception — the `beta-channel` Pre-release**: it is created and overwritten ONLY by `.github/workflows/beta-channel.yml` (on push to `main` or manual dispatch). It MUST stay `prerelease: true` and NEVER be marked Latest (the official updater reads `/releases/latest`, which never returns a Pre-release). NEVER upload Beta files to a `vX.Y.Z` release, and NEVER create other Pre-releases by hand.
7. **Fork / Derivative App Identity & Auto-Updater Isolation (MANDATORY for Forks)**:
   - If an agent or developer forks XueHanzi to build/distribute a **separate derivative app**, they **MUST** replace ALL upstream identity & update targets BEFORE building or shipping:
     - **Auto-Updater target (`electron/main.cjs`)**: Change `GITHUB_OWNER`, `GITHUB_REPO`, `RELEASES_URL`, and the `github.com/phucnv1206/xuehanzi/` host allowlist check. NEVER leave a forked build pointing at `phucnv1206/xuehanzi`.
     - **App Identity & Storage (`package.json`, `electron/main.cjs`)**: Change `name`, `build.appId`, `build.productName`, `app.setAppUserModelId(...)`, `app.setName(...)`, and `APP_SCHEME`/`APP_HOST`.
     - **UI Links (`src/components/layout/AboutLicenseModal.tsx`)**: Update repo URL and attribution while preserving the original MIT copyright notice in `LICENSE`.

---

## 3. Environment & Exact Commands (Windows PowerShell)

Portable Node.js (`v22.23.5`) is installed at `%LOCALAPPDATA%\Programs\nodejs`. Windows PowerShell blocks `.ps1` shims by default — **always invoke `npm.cmd` / `npx.cmd`**:

```powershell
# Only needed if current shell PATH predates Node install:
$env:PATH = "$env:LOCALAPPDATA\Programs\nodejs;$env:PATH"

npm.cmd run dev                 # Vite dev server (http://localhost:5173)
node scripts/validate_data.mjs  # Validate all datasets & 100% CJK coverage (must exit 0)
npm.cmd run bundle:hanzi        # Copy all CJK stroke JSONs -> public/hanzi-data/
npm.cmd run build               # prebuild (bundle:hanzi) -> tsc -b -> vite build (0 errors required)
npm.cmd run electron:dev        # Launch Electron against app://xuehanzi/ (or $env:ELECTRON_DEV_URL)
npm.cmd run electron:build      # build -> NSIS -> post_electron_build.mjs (copies XueHanzi-Setup.exe + app-vX.Y.Z.asar & auto-prunes older release/*)
# On macOS (or GitHub Actions macos-latest via .github/workflows/build-macos.yml):
npm run electron:build:mac      # build -> electron-builder --mac dmg --arm64 --x64 --publish never
```

> **Windows Live Preview & NSIS Notes**:
> - Agent shell sessions run in an isolated Windows desktop/job-object context, so Electron windows launched from agent `run_command` will NOT appear on the user's desktop. Always instruct the user to run `.\node_modules\electron\dist\electron.exe .` (or `npm.cmd run electron:dev`) in their own terminal for live visual preview.
> - Close any running `XueHanzi.exe` before building or upgrading locally (`Start-Process .\XueHanzi-Setup.exe -ArgumentList '/S' -Wait` for silent install to `%LOCALAPPDATA%\Programs\xuehanzi\XueHanzi.exe`, or `/S /D=C:\Custom\Path`).

---

## 4. Complete File Map & Public API Reference (`v1.10.0`)

| Path | Responsibility & Key Exports |
| --- | --- |
| `LICENSE`, `package.json`, `vite.config.ts` | MIT license (`phucnv126`) + notices; build scripts (`electron:build` includes `post_electron_build.mjs`; `electron:build:mac` runs `--mac dmg --arm64 --x64 --publish never`), `win32 x64` & `darwin arm64/x64` `electron-builder` config, `__APP_VERSION__` define, `manualChunks` code splitting. |
| `.github/workflows/build-macos.yml` | GitHub Actions workflow (`macos-latest`) triggered on `release: [published]` (or `workflow_dispatch`) to build `XueHanzi-vX.Y.Z-mac-{arm64,x64}.dmg` and upload them via `gh release upload --clobber`. Skips Pre-releases. |
| `.github/workflows/build-beta-windows.yml` | On every PR to `main`: builds a local-style XueHanzi Beta installer and attaches it as a workflow Artifact (14 days) for reviewers. Read-only permissions, never creates a Release. |
| `.github/workflows/beta-channel.yml` | On push to `main` (or manual dispatch): builds a channel Beta (`XUEHANZI_BETA_BUILD = run_number`) and overwrites the `beta-channel` Pre-release with `XueHanzi-Beta-Setup.exe`, `app-beta.asar`, then `beta-manifest.json` (uploaded last). |
| `electron-builder.beta.cjs` | Beta packaging config extending `package.json` `build`: appId `com.xuehanzi.desktop.beta`, productName `XueHanzi Beta`, output `release-beta/`, `extraMetadata.xuehanziChannel = "beta"`; with `XUEHANZI_BETA_BUILD` set it also writes `version: X.Y.Z-beta.N` and `xuehanziBetaBuild: N`. |
| `electron/main.cjs` | Single-instance lock, frameless `splashWindow` → maximized `mainWindow`, low-RAM Tray / macOS Menu Bar mode (`userData/tray-state.json`), `app://xuehanzi/` protocol + path-traversal guard + `MIME_TYPES`, `tts:synthesize` IPC (Baidu Fanyi → Youdao → Google), `dict:handwriting` & `dict:translate` IPC, `speech:*` IPC (Sherpa-ONNX `sherpa-onnx-v2.0.3` SenseVoice & Paraformer-zh warm server, `win-x64` & `osx-arm64/x64` + macOS `askForMediaAccess`), `memory:trim` IPC, zero-dep GitHub Releases updater (`updater:check` for `.exe`/`.dmg`/`.asar`, `updater:download-and-install` via `original-fs` + `wscript.exe`/`.dmg`/`/bin/sh` + `codesign`, `updater:open-releases`). |
| `electron/preload.cjs` | Context-isolated, sandbox-safe preload exposing `window.xuehanziUpdater`, `window.xuehanziTts`, `window.xuehanziDict`, `window.xuehanziTray`, `window.xuehanziSpeech`, `window.xuehanziMemory`, `window.xuehanziPlatform` (typed in `src/vite-env.d.ts`). |
| `electron/splash.html` | Self-contained offline startup splash (`420×270`, `#FAF8F5` card, inline SVG `#C83E37` seal `学`, dynamic `?v=` version pill with static fallback text). |
| `build/icon.{png,ico}`, `build/icon-mac.png`, `build/entitlements.mac.plist` | 256×256 PNG + multi-res ICO for Windows; 1024×1024 Dock-padded PNG + Apple entitlements (`audio-input`, JIT, network client) for macOS. |
| `scripts/validate_data.mjs` | Zero-dep validator checking 10,969 HSK 3.0 L1–9 words, 122 course lessons, 480 daily-life words (12 themes × 40), 176 reading passages (L1–4: 19/lvl, L5–9: 20/lvl), 36 listening tracks (4/lvl, 196 lines, 93 questions), 3,020/3,020 CJK chars (3,026 `charInfo` entries), 78 grammar points, 110 sentence orders, 61 special notes. |
| `scripts/bundle_hanzi_data.mjs` | Extracts all CJK keys from `src/data/charInfo.ts` and copies stroke JSONs from `node_modules/hanzi-writer-data` into `public/hanzi-data/` (auto-runs in `prebuild`). |
| `scripts/post_electron_build.mjs` | Post-build hook copying `release/XueHanzi-Setup-v<v>.exe` → root `XueHanzi-Setup.exe`, `win-unpacked/resources/app.asar` → `release/app-v<v>.asar`, and deleting older versioned `release/` files. |
| `public/assets/donate-qr.jpg` | Developer BIDV VietQR image rendered inside `SettingsDrawer.tsx` (`support` tab). |
| `src/types/index.ts` | All shared types: `HskLevel` (`1..9`), `WordStatus`, `SrsRating`, `VocabWord`, `CourseLesson`, `CharInfo`, `SpecialWordNote`, `RadicalGroup`, `GrammarPoint`, `SentenceOrderItem`, `DailyLifeThemeId` (12), `DailyLifeWord`, `ReadingPassage`, `ListeningMode` (`dialogue-quiz \| dictation \| podcast`), `ListeningTrack`, `HskExamSkillBreakdown`, `HskExamAttempt`, `WordProgress`, `QuizMode` (11 modes incl. `speaking-read`, `speaking-vi-zh`), `AppPage` (11 literals), `AppThemeId` (13 themes), `PageTransitionId`, `IntroAnimationId`, `AppSettings`, `TrayDailyWord`. |
| `src/index.css` | Tailwind v4 `@import "tailwindcss"`, `@theme` palette tokens, 12 preset themes (default `ink-wash` Thủy Mặc) + `custom`, `.font-kai`, `.font-xing-1/2/3`, 3D flashcard helpers, click FX, seasonal decorations & animations. |
| `src/store/useProgressStore.ts` & `useSettingsStore.ts` | `ProgressProvider` (`xuehanzi_progress_v1`) and `SettingsProvider` (`xuehanzi_settings_v1`, default `theme: 'ink-wash'`). |
| `src/utils/` | `hanziLoader.ts`, `dictionary.ts`, `tts.ts` (IPC MP3 + LRU Blob cache + Web Speech fallback), `speechScoring.ts`, `pronunciationAnalysis.ts` (pYIN F0 tone & phoneme analysis), `micDevice.ts` (DSP 5-stage + mic picker), `soundEffects.ts`, `dailyTrayWords.ts`, `pinyin.ts`. |
| `src/data/` | `index.ts` barrel, `hsk30_1..9.ts`, `courseLessons*.ts`, `dailyLifeVocab.ts`, `listeningTracks.ts`, `readingHsk30_1..9.ts`, `charInfo.ts`, `grammar.ts`, `sentenceOrders.ts`, `specialNotes.ts`, `tourGuides.ts` (13 `TourScope`s, 52 `targetSelector` anchors). |
| `src/components/layout/` | `Layout.tsx` (10-tab shell, `Ctrl+K` QuickDict, `≡` SettingsDrawer, Flame streak, tour trigger), `OnboardingTour.tsx`, `SettingsDrawer.tsx` (2-column layout + Speech model setup + **Ủng hộ nhà phát triển** Donate QR + `phucnv126@gmail.com` contact), `AppIntroOverlay.tsx`, `OrganicInkDiffusionCanvas.tsx`, `CinematicChristmasIntro.tsx`, `CinematicSpringNewYearIntro.tsx`, `InkWashBackdrop.tsx`, `SeasonalDecorations.tsx`, `SeasonalLogo.tsx`, `PageTransition.tsx`, `InteractionEffects.tsx`, `DailyStreakCelebration.tsx`, `UpdateBanner.tsx`, `UpdateScreen.tsx`, `AboutLicenseModal.tsx`. |
| `src/components/assessment/` | `HskLevelSetupModal.tsx`, `HskPlacementTestModal.tsx`, `HskPromotionExamModal.tsx`, `AssessmentSpeakingCard.tsx`, `examGenerator.ts`. |
| `src/components/listening/` | `ListeningDialogueQuiz.tsx`, `ListeningDictation.tsx`, `ListeningPodcastPlayer.tsx`, `listeningHelpers.ts`. |
| `src/components/speaking/` | `PronunciationBreakdownPanel.tsx`, `PronunciationGuidePanel.tsx`, `SpeechModelQuickPicker.tsx`, `SpeechSettingsSection.tsx`. |
| `src/components/dictionary/` | `HandwritingCanvas.tsx`, `DictionaryDetailPanel.tsx`, `OnlineTranslateCard.tsx` (850ms debounce), `DictResultItem.tsx`, `QuickDictModal.tsx` (`Ctrl+K`). |
| `src/components/quiz/` | `QuizSetup.tsx`, `QuizSummary.tsx`, `FeedbackCard.tsx`, `QuizFeedbackFx.tsx`, `QuizResultMascot.tsx`, `MultipleChoiceQuestion.tsx`, `PinyinInputQuestion.tsx`, `MatchingRound.tsx`, `WritingRecallQuestion.tsx`, `FillBlankQuestion.tsx`, `SentenceOrderQuestion.tsx`, `SpeakingQuestion.tsx`, `quizHelpers.ts`. |
| `src/pages/` | `DashboardPage.tsx`, `LessonsPage.tsx`, `VocabPage.tsx` (includes Radicals view), `DictionaryPage.tsx`, `ListeningPage.tsx`, `SpeakingPage.tsx`, `ReadingPage.tsx`, `GrammarPage.tsx`, `WritingPage.tsx`, `QuizPage.tsx`, plus legacy `RadicalsPage.tsx`. |

---

## 5. Safe-Extension Playbooks

### Playbook 1: Adding Vocabulary, Daily-Life Words, Listening Tracks, or Reading Passages
1. **Daily-Life (`src/data/dailyLifeVocab.ts`)**: Append `DailyLifeWord` (`life-481`..). If adding a new theme: update `DailyLifeThemeId` (`src/types/index.ts`), `DAILY_LIFE_THEMES`, `DAILY_THEME_ICONS` (`src/pages/VocabPage.tsx`), and `validDailyThemes` (`scripts/validate_data.mjs`).
2. **Listening Tracks (`src/data/listeningTracks.ts`)**: Append `ListeningTrack` (`lines` with `speaker: 'A' | 'B' | 'Narrator'`, `questions` with 4 options and `0 <= correctIndex <= 3`) and update expected counts in `scripts/validate_data.mjs`.
3. **Reading Passages (`src/data/readingHsk30_{1..9}.ts`)**:
   - Strict invariants: NO numeric tones in `pinyin`; **every `keyVocab[i].hanzi` MUST appear as an exact substring** of `sentences.map(s => s.zh).join('')`; every MCQ has 4 `options` and `0 <= correctIndex <= 3`.
4. **100% CJK & Offline Strokes**: Add every new CJK character to `CHAR_INFO_MAP` (`src/data/charInfo.ts`), update expected counts in `scripts/validate_data.mjs`, then run `node scripts/validate_data.mjs` and `npm.cmd run bundle:hanzi`.

### Playbook 2: Adding Grammar, Sentence Orders, or Special Notes
- **Grammar (`src/data/grammar.ts`)**: Append `GrammarPoint`, update expected count in `scripts/validate_data.mjs`.
- **Sentence Ordering (`src/data/sentenceOrders.ts`)**: Append `SentenceOrderItem` (4–6 ordered `chunks`, attach final punctuation to last chunk), update expected count in `scripts/validate_data.mjs`.
- **Special Notes (`src/data/specialNotes.ts`)**: Keyed by `char` or `word`; `getSpecialNotesForWord(hanzi)` automatically surfaces across Vocab, Radicals, Writing, Reading, and Dictionary.

### Playbook 3: Adding a New Navigation Tab, Quiz Mode, or Guided Tour Anchor
- **New Navigation Tab**: Add literal to `AppPage` (`src/types/index.ts`) → add to `NAV_ITEMS` (`src/components/layout/Layout.tsx` — currently 10 visible tabs, Radicals merged into Vocab) → create `src/pages/<Name>Page.tsx` → render in `src/App.tsx` → add `data-tour` anchors and a matching tab guide in `src/data/tourGuides.ts` (update both `main` overview and the new per-tab guide).
- **New Quiz Mode**: Add literal to `QuizMode` (`src/types/index.ts` — currently 11 modes) → builder in `src/components/quiz/quizHelpers.ts` → card in `QuizSetup.tsx` → component in `src/components/quiz/` (include post-answer `Volume2` speaker buttons on Chinese option cards!) → wire in `QuizPage.tsx`, `QuizSummary.tsx`, and `DashboardPage.tsx`.

### Playbook 4: Safely Extending `localStorage` Progress Schema (`StoredProgressData`)
1. Keep `STORAGE_KEY = 'xuehanzi_progress_v1'` and `version: 1` unchanged.
2. Add any new field as optional/defaulted defensively in BOTH `createEmptyState()` AND `loadFromStorage()`.
3. ALWAYS update through `commit((prev) => ({ ...prev, ... }))` in `src/store/useProgressStore.ts`.

### Playbook 5: Versioning, Detailed Git Commit & GitHub Release Workflow (Windows `.exe`/`.asar` + macOS `.dmg`)

> [!IMPORTANT]
> **Git Repo vs. GitHub Releases — Critical Rule for All Contributors**:
> - **DO NOT** `git add` or commit `release/`, `dist/`, `public/hanzi-data/`, `XueHanzi-Setup.exe`, `*.asar`, `*.exe`, or `*.dmg`. They are ignored in `.gitignore` (and GitHub rejects files >100 MB in Git history).
> - **Commit ONLY source code, data `.ts`, scripts, and config files** to `main`, create a version tag `vX.Y.Z`, and push **before** publishing the GitHub Release so `.github/workflows/build-macos.yml` builds from the exact commit.
> - **GitHub Releases ship 4 compiled assets (NEVER `.zip`)**:
>   1. `app-vX.Y.Z.asar` (uploaded from Windows build — shared hot-update for Windows & macOS)
>   2. `XueHanzi-Setup-vX.Y.Z.exe` (uploaded from Windows build)
>   3. `XueHanzi-vX.Y.Z-mac-arm64.dmg` (auto-built & attached by GitHub Actions)
>   4. `XueHanzi-vX.Y.Z-mac-x64.dmg` (auto-built & attached by GitHub Actions)
> - `npm.cmd run electron:build` runs `scripts/post_electron_build.mjs` automatically, copying root `XueHanzi-Setup.exe` & `release/app-vX.Y.Z.asar` and auto-pruning older versioned files in `release/`.

#### Step-by-Step Release Checklist (`vX.Y.Z`)

1. **Bump Version**:
   - Update `"version": "X.Y.Z"` in `package.json`.
   - Update the fallback version text in `electron/splash.html` (e.g. `vX.Y.Z`).
2. **Validate & Build Windows Desktop Artifacts** (close any running `XueHanzi.exe` first):
   ```powershell
   $env:PATH = "$env:LOCALAPPDATA\Programs\nodejs;$env:PATH"
   node scripts/validate_data.mjs   # MUST exit 0 with 0 errors
   npm.cmd run electron:build       # build -> NSIS -> post_electron_build.mjs (keeps release/ lean)
   $v = (Get-Content package.json -Raw | ConvertFrom-Json).version
   Get-ChildItem "release/app-v$v.asar", "release/XueHanzi-Setup-v$v.exe" | Select-Object Name, Length
   ```
   Verify the 2 Windows assets for `vX.Y.Z` exist (and no stale versioned artifacts remain in `release/`):
   - `release/app-vX.Y.Z.asar` (~18 MB — fast in-app hot-update on Windows & macOS)
   - `release/XueHanzi-Setup-vX.Y.Z.exe` (~113 MB — full NSIS installer + silent `/S /D=<installDir>` fallback)
3. **Commit Source Code with Changelog & Tag `vX.Y.Z` (Push BEFORE Creating Release)**:
   Check `git status` first to confirm no binary/build files are staged. On PowerShell, **always use single-quoted here-string `@'...'@`** (NOT `@"..."@`, which corrupts backticks):
   ```powershell
   git status
   git add -A
   $body = @'
   ### Tính năng mới / Cải tiến
   - <Mô tả ngắn gọn, rõ ràng những thay đổi chính>

   ### File thay đổi chính
   - <Liệt kê các file/module trọng tâm>
   '@
   git commit -m "release: vX.Y.Z — <tổng quan ngắn gọn>" -m $body
   git tag -a "vX.Y.Z" -m "XueHanzi vX.Y.Z — <tổng quan ngắn gọn>"
   git push origin main --follow-tags
   ```
   > **Security Note**: Never hardcode a GitHub Personal Access Token (PAT) in `.git/config` or commit files. Use Windows Credential Manager (`git push`) or inject an auth header transiently at runtime.
4. **Create Draft Release → Upload 2 Windows Assets → Publish (`vX.Y.Z` on `phucnv1206/xuehanzi`)**:
   - **Why Draft first?** Creating the release as `draft: true`, uploading `app-vX.Y.Z.asar` and `XueHanzi-Setup-vX.Y.Z.exe`, and then `PATCH`ing `draft: false` (`prerelease: false`) ensures `release: [published]` fires once with Windows assets already present while `.github/workflows/build-macos.yml` builds and attaches the 2 `.dmg` files (~2–3 minutes).
   - Always include in the release notes: changelog for Windows & macOS + the 1-step Gatekeeper unlock note (`System Settings → Privacy & Security → Open Anyway` or `xattr -cr /Applications/XueHanzi.app`).
   - **Option A — GitHub REST API via Node + `curl.exe` (recommended on Windows when `gh` is not installed)**:
     Fetch the token transiently in memory using `execFileSync('git', ['credential', 'fill'], { input: 'protocol=https\nhost=github.com\n\n', encoding: 'utf8' })` (never log/print the token), `POST .../releases` with `draft: true`, upload the 2 Windows binary files via `curl.exe --fail --data-binary @<file>` (`Content-Type: application/octet-stream`), then `PATCH .../releases/<id>` with `{ "draft": false }`.
   - **Option B — GitHub Web UI / CLI (`gh`)**: Create draft release at `https://github.com/phucnv1206/xuehanzi/releases/new` for tag `vX.Y.Z`, attach `app-vX.Y.Z.asar` + `XueHanzi-Setup-vX.Y.Z.exe`, then click **Publish release**.
5. **Post-Release & macOS CI Sanity Check**:
   - Monitor the `Build macOS DMG` workflow run (`GET /repos/phucnv1206/xuehanzi/actions/workflows/build-macos.yml/runs`) until `conclusion === "success"`. (If needed, re-trigger via `workflow_dispatch` with input `release_tag: "vX.Y.Z"`.)
   - Confirm `https://github.com/phucnv1206/xuehanzi/releases/tag/vX.Y.Z` shows the release notes and **all 4 downloadable assets** (`app-vX.Y.Z.asar`, `XueHanzi-Setup-vX.Y.Z.exe`, `XueHanzi-vX.Y.Z-mac-arm64.dmg`, `XueHanzi-vX.Y.Z-mac-x64.dmg` — no `.zip`), as the in-app auto-updater matches these filenames by exact convention.
   - Confirm the new `vX.Y.Z` release (not `beta-channel`) is marked **Latest**.

### Playbook 6: Internal Beta Channel (XueHanzi Beta, Windows only)

Purpose: both developers test every change merged into `main` on a separate **XueHanzi Beta** app before an official release, without passing installers around and without touching real learner data.

| Run mode | How | Data folder | Updates from |
| --- | --- | --- | --- |
| From source | `npm.cmd run build` then `npm.cmd run electron:dev` | `%APPDATA%\XueHanzi-Dev` | Never |
| Local Beta | `npm.cmd run electron:build:beta` → `release-beta\XueHanzi-Beta-Setup-vX.Y.Z.exe` | `%APPDATA%\XueHanzi-Beta` | Never |
| PR Beta | PR → Checks → `Build Windows Beta (PR)` → Artifacts | `%APPDATA%\XueHanzi-Beta` | Never |
| **Channel Beta** | `https://github.com/phucnv1206/xuehanzi/releases/tag/beta-channel` → `XueHanzi-Beta-Setup.exe` (install once) | `%APPDATA%\XueHanzi-Beta` | `beta-channel` (automatic) |
| Official | Playbook 5 | `%APPDATA%\XueHanzi` | `/releases/latest` |

How the channel works:
1. A push to `main` runs `.github/workflows/beta-channel.yml`, which builds with `XUEHANZI_BETA_BUILD = github.run_number` (version shown as `X.Y.Z-beta.N`).
2. It overwrites the `beta-channel` Pre-release: `XueHanzi-Beta-Setup.exe`, `app-beta.asar`, and finally `beta-manifest.json` (`build`, `version`, `sha`, `date`, `electron`, `asarSize`, `installerSize`, `notes`).
3. On startup, a channel Beta (`checkBetaChannelUpdate` in `electron/main.cjs`) downloads `beta-manifest.json` and updates when `manifest.build > xuehanziBetaBuild` (integer compare, NOT `compareSemver`). Same Electron version → `app-beta.asar` hot-update; different Electron version → silent `XueHanzi-Beta-Setup.exe` reinstall. Both reuse the existing `updater:download-and-install` path and URL allowlist.
4. Roll back: Actions → `Beta Channel (main)` → **Run workflow** on an older commit/branch; it gets a higher build number, so Beta apps "update" back to that code.

Rules:
- Keep `beta-channel` a Pre-release and never Latest (see Golden Rule 6). Never rename `BETA_CHANNEL_TAG`, `beta-manifest.json`, `app-beta.asar`, or `XueHanzi-Beta-Setup.exe` without updating both `electron/main.cjs` and `beta-channel.yml` (installed Beta apps look for these exact names).
- The repo is public: `beta-channel` is visible to anyone. Keep its title/notes clearly marked as internal test builds.
- Beta data schema changes affect only `%APPDATA%\XueHanzi-Beta`; still follow Playbook 4 so the official app can load the same data shape later.

---

## 6. Common Failure Modes & Troubleshooting

| Symptom | Root Cause | Fix |
| --- | --- | --- |
| Duplicate Khải thư SVGs in Writing/Quiz | React 19 StrictMode mounts `useEffect` twice | Always reset `container.innerHTML = ''` + guard async load with `let cancelled = false` cleanup. |
| QR or white card appears gray/dark in themes | `src/index.css` overrides `.bg-white` per theme | Add inline `style={{ backgroundColor: '#FFFFFF' }}` on the QR wrapper (`SettingsDrawer.tsx`). |
| `validate_data.mjs` fails to parse export | Data file uses helper function or non-literal export | Keep top-level data as `export const NAME: Type = [...]` (or `{...}`). |
| Installer build/install fails with `EBUSY` / lock | Existing `XueHanzi.exe` process is running | Close running XueHanzi window before `npm.cmd run electron:build` or running `XueHanzi-Setup.exe`. |
| Splash screen lingers or never closes | `mainWindow` failed to fire `ready-to-show` / `did-finish-load` | Keep `SPLASH_FALLBACK_MS` (8000ms) + `did-fail-load` fallback in `electron/main.cjs`; keep `electron/splash.html` 100% offline. |
| New character fails offline Khải thư | Missing JSON in `public/hanzi-data/` | Add char to `CHAR_INFO_MAP` (`src/data/charInfo.ts`) and run `npm.cmd run bundle:hanzi`. |
| Handwriting falls back to stroke-count offline | Ink payload format mismatch or network offline | Send `number[][][]` (`[xs, ys, ts]`) from renderer; `electron/main.cjs` accepts both tuple and `{ xs, ys, ts }`. |
| Online Translate returns `HTTP 429` | Too-frequent requests while typing | Keep `850ms` debounce in `OnlineTranslateCard.tsx` and 3-provider fallback (`GTX` → `Clients5` → `MyMemory`) + LRU cache in `electron/main.cjs`. |
| PowerShell blocks `npm` / `npx` scripts | Windows default `.ps1` ExecutionPolicy | Always invoke `npm.cmd` and `npx.cmd` instead of bare `npm` / `npx`. |
| PowerShell `git commit` corrupts backticks | Double-quoted here-string `@"..."@` expands `` ` `` | Always use single-quoted here-string `@'...'@` for multi-line commit bodies. |
| Agent-launched Electron window not visible | Agent `run_command` runs in an isolated desktop context | Ask user to run `.\node_modules\electron\dist\electron.exe .` in their own terminal for live preview. |
| `git push` rejected (>100 MB file) | Binary `.exe`/`.asar` accidentally staged | Remove from index (`git rm --cached ...`), verify `.gitignore`, upload binaries only to GitHub Releases. |

---

## 7. Mandatory Pre-Ship Verification Checklist

Before declaring any change or release complete, verify ALL of the following:
- [ ] `node scripts/validate_data.mjs` exits `0` with **0 errors** (100% CJK char coverage, valid IDs, pinyin, reading `keyVocab` substrings, listening tracks, questions).
- [ ] `npm.cmd run build` (`bundle:hanzi` + `tsc -b` + `vite build`) exits `0` with **0 TypeScript / Vite errors**.
- [ ] New/modified pages smoke-tested in Electron with **0 console errors, 0 page exceptions, 0 failed network requests** (verifying `app://xuehanzi/hanzi-data/<char>.json` returns `200 OK` offline).
- [ ] `localStorage` persistence verified across reload/restart on `xuehanzi_progress_v1` (existing user data still loads without error).
- [ ] If shipping a new version (`vX.Y.Z`): `npm.cmd run electron:build` succeeds and auto-prunes old `release/` artifacts, release notes + `git commit` written cleanly, tag `vX.Y.Z` + `main` pushed, Draft Release created → Windows assets (`app-vX.Y.Z.asar`, `XueHanzi-Setup-vX.Y.Z.exe`) uploaded → Release published, and GitHub Actions `Build macOS DMG` finishes `success` attaching `XueHanzi-vX.Y.Z-mac-arm64.dmg` & `XueHanzi-vX.Y.Z-mac-x64.dmg` (4 assets total, no `.zip`).
