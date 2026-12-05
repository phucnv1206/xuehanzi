# AGENTS.md — XueHanzi Architecture, Guardrails & Safe-Extension Guide

Complete engineering handbook for AI coding agents and team contributors maintaining, customizing, or releasing **XueHanzi** (`v1.6.3+`, MIT-licensed Vietnamese-UI Chinese learning **Windows Desktop (Electron)** app: **HSK 3.0 Levels 1–9 New Standard**, 122 Structured Course Lessons, 480 Everyday Spoken Words, 176 Graded Short Readings, Vietnamese ↔ Chinese Dictionary with Handwriting & Online Translate, Radicals, Grammar, Offline Khải/Hành Calligraphy, SM-2 SRS, 9 Quiz Modes, and 2-Layer Guided Tours). HSK 2.0 has been completely removed (`v1.4.0+`), and standalone web browser usage is intentionally disabled in `src/main.tsx` (`DesktopOnlyNotice` when Electron preload bridges are absent).

---

## 1. Quick Orientation & Architecture Diagram

- **Frontend**: React 19 + TypeScript 5.8 (`strict`) + Vite 6 (`manualChunks` code splitting + `__APP_VERSION__` from `package.json`) + Tailwind CSS 4 (`@tailwindcss/vite`) + `lucide-react` + `hanzi-writer`.
- **Desktop**: Electron 45 (`electron/main.cjs` + `electron/preload.cjs` + `electron/splash.html`, Windows `AppUserModelId: com.xuehanzi.desktop`, zero-dependency GitHub Releases auto-updater → `phucnv1206/xuehanzi`) + `electron-builder` 26 (`win32 x64` assisted NSIS installer `XueHanzi-Setup.exe`, `oneClick: false`, `allowToChangeInstallationDirectory: true`, `allowElevation: true`, `perMachine: false`, `compression: "maximum"`, `electronLanguages: ["vi", "en-US", "zh-CN"]`, `deleteAppDataOnUninstall: false`).
- **License**: MIT (`LICENSE` at repo root) with third-party attributions (`React`, `Electron`, `Hanzi Writer`, `MakeMeAHanzi`, `Lucide`, Google Fonts OFL). All UI text is natural Vietnamese.

```text
+------------------------------------------------------------------------------+
|  Windows Desktop Shell: electron/{main.cjs, preload.cjs, splash.html}        |
|  - Single-instance lock | app.setName('XueHanzi') -> %APPDATA%\XueHanzi      |
|  - Startup Splash: frameless 420x270 splashWindow (splash.html?v=X.Y.Z)      |
|    paints <100ms offline -> mainWindow (maximized, show:false) reveals once  |
|    BOTH 'ready-to-show' & 'did-finish-load' fire (8s fallback) -> destroy    |
|  - Low-RAM Windows Tray Mode: optional close-to-tray destroys mainWindow     |
|    (~30 MB RAM), native Tray menu with 10 daily words + 2-way sync           |
|  - Privileged protocol: app://xuehanzi/  ---> serves dist/ (+ SPA fallback)  |
|  - Preload IPC bridges:                                                      |
|      * window.xuehanziUpdater (app.asar hot-update via original-fs +         |
|        detached wscript.exe/.vbs + PS .bak rollback + /S installer fallback) |
|      * window.xuehanziTts     (Baidu Fanyi Mandarin -> Youdao -> Google MP3) |
|      * window.xuehanziTray    (Tray 10-word daily sync & window toggle)      |
|      * window.xuehanziDict    (Google Handwriting + 3-provider Translate)    |
|  - BrowserWindow 1280x820 (min 960x640), sandbox:true, contextIsolation:true |
+--------------------------------------+---------------------------------------+
                                       | loads app://xuehanzi/index.html
                                       v
+------------------------------------------------------------------------------+
|  src/main.tsx -> src/App.tsx                                                 |
|  └── SettingsProvider ('xuehanzi_settings_v1')                               |
|        └── ProgressProvider ('xuehanzi_progress_v1') + TrayBridgeSync        |
|              └── Layout (src/components/layout/Layout.tsx)                   |
|                    ├── Header (9-tab pill, Ctrl+K QuickDict, ≡ Settings, 🔥) |
|                    ├── 2-Layer OnboardingTour (main + 9 tabs + Settings)     |
|                    ├── DailyStreakCelebration + Click FX + Update UI + About |
|                    └── Active Page (AppPage union — 9 tabs):                 |
|                         1. DashboardPage  (HSK 3.0 L1-9 KPIs, SRS, history)  |
|                         2. LessonsPage    (122 structured HSK 1-9 lessons)   |
|                         3. VocabPage      (HSK 3.0 10,969 + Daily 480, SRS)  |
|                         4. ReadingPage    (176 passages HSK 1-9 + Reader)    |
|                         5. DictionaryPage (Vi<->Zh, Handwriting, Translate)  |
|                         6. RadicalsPage   (Associative radical explorer)     |
|                         7. GrammarPage    (78 HSK 1-9 formulas + mistakes)   |
|                         8. WritingPage    (HSK 3.0, Offline Khải + Hành)     |
|                         9. QuizPage       (9 modes + post-answer TTS button) |
+--------------------------+-------------------------------+-------------------+
                           |                               |
                           v                               v
+------------------------------------------+  +--------------------------------+
|  src/data/* (barrel: src/data/index.ts)  |  |  src/utils/* & public/*        |
|  - hsk30_1..9.ts (10,969 unique words)   |  |  - hanziLoader.ts (local first |
|  - courseLessons_*.ts (122 lessons)      |  |    -> public/hanzi-data/*.json |
|  - dailyLifeVocab.ts (12 themes, 480 w)  |  |    -> jsDelivr CDN fallback)   |
|  - readingHsk30_1..9.ts (176 passages)   |  |  - dictionary.ts (lazy index)  |
|  - charInfo.ts (3,026 chars, 100% CJK)   |  |  - tts.ts (IPC MP3 + LRU + WS) |
|  - grammar.ts (78) | sentenceOrders (60) |  |  - soundEffects.ts (Web Audio) |
|  - specialNotes.ts (61) | tourGuides (11)|  |  - dailyTrayWords.ts (10/day)  |
+------------------------------------------+  |  - pinyin.ts (tone matcher)    |
                                              |  - public/hanzi-data/ (3,026)  |
                                              +--------------------------------+
```

---

## 2. Golden Rules — Non-Negotiable Invariants ("DO NOT BREAK")

1. **Persistence Contract (`xuehanzi_progress_v1` & `app://xuehanzi`)**:
   - NEVER rename `STORAGE_KEY = 'xuehanzi_progress_v1'` in `src/store/useProgressStore.ts` or change `APP_SCHEME`/`APP_HOST` (`app://xuehanzi`) or `app.setName('XueHanzi')` in `electron/main.cjs`. User progress lives in `%APPDATA%\XueHanzi` bound to that exact origin and MUST survive installer upgrades and uninstalls (`deleteAppDataOnUninstall: false`).
   - Preserve all existing `localStorage` keys (`xuehanzi_progress_v1`, `xuehanzi_settings_v1`, `xuehanzi_daily10_v1`, `xuehanzi_onboarding_v1`, `xuehanzi_tours_seen_v1`, `xuehanzi_dict_history_v1`).
   - NEVER delete existing keys in `StoredProgressData`. Any new top-level or `WordProgress` fields MUST be optional/defaulted safely in both `loadFromStorage()` and `createEmptyState()`.
   - ALWAYS mutate store state through `commit(...)` so `localStorage.setItem` runs synchronously on every user click.
2. **Single Source of Truth for Types**:
   - Define/extend all shared domain interfaces and unions ONLY in `src/types/index.ts`.
   - `tsc -b` (strict mode + `verbatimModuleSyntax`) MUST exit `0` with zero errors or `@ts-ignore` hacks.
3. **Data Integrity & Validator Contract**:
   - `node scripts/validate_data.mjs` MUST exit `0` with **0 errors**.
   - Keep top-level data exports as literal expressions matching `export const NAME: Type = [...]` (or `{...}`) so `parseTsExport` in `scripts/validate_data.mjs` parses them cleanly.
   - Maintain **100% CJK character coverage** in `CHAR_INFO_MAP` (`src/data/charInfo.ts` — 3,026 chars) for every character in `hsk30_1..9.ts`, `dailyLifeVocab.ts`, and `readingHsk30_1..9.ts` `keyVocab`.
   - Maintain **zero duplicate IDs**, **zero duplicate Hanzi** within HSK 3.0 and within Daily-Life, **zero digits in Pinyin** (use UTF-8 tone marks), and **100% exact substring match** for every reading passage `keyVocab[j].hanzi` in its passage sentences.
4. **Offline Khải thư & React 19 StrictMode Safety**:
   - Every `HanziWriter.create(...)` call (`KaiWriter.tsx`, `WritingRecallQuestion.tsx`, or any new writing view) MUST pass `charDataLoader: loadHanziCharData` from `src/utils/hanziLoader.ts` so HSK/Daily-Life chars load 100% offline from `./hanzi-data/<char>.json` with automatic CDN fallback.
   - ALWAYS clear the target DOM container (`container.innerHTML = ''`) and guard async callbacks with a `let cancelled = false` cleanup flag inside `useEffect` to prevent duplicate SVGs under React 19 StrictMode.
   - Whenever new CJK chars are added to `src/data/charInfo.ts`, run `npm.cmd run bundle:hanzi` (also runs automatically during `prebuild`) so `public/hanzi-data/` stays synced.
5. **Electron Packaging, Splash, Auto-Updater & Licensing Rules**:
   - `package.json` `"build.files"` intentionally includes `"dist/**/*"`, `"electron/**/*"`, `"build/icon.png"`, `"LICENSE"`, and `"!node_modules/**/*"` with `"npmRebuild": false` because Vite bundles all frontend dependencies into `dist/` and `electron/{main.cjs,preload.cjs}` use ONLY Node/Electron built-ins (`fs`, `original-fs`, `path`, `electron`). NEVER `require()` an npm package inside `electron/` unless you also update `"build.files"`.
   - **ASAR Hot-Update Rule (`original-fs` + `wscript.exe`)**: Electron patches Node `fs` so `.asar` paths behave as read-only virtual filesystems (`fs.accessSync(..., W_OK)` throws `EACCES`). ALWAYS use Electron built-in `require('original-fs')` for real-disk `resources/app.asar` writability probes, `.asar` streaming, and magic-header validation (`04 00 00 00`). Launch the swap PowerShell script via detached `System32\wscript.exe //nologo <utf16le-bom.vbs>` (NOT direct `powershell.exe` / `cmd /c start`, which Windows kills on parent Electron exit), use cross-drive `Copy-Item` + `Remove-Item`, preserve `.bak` rollback + auto-relaunch, and keep silent `/S /D=<installDir>` installer fallback when `resources/` is non-writable.
   - Keep `electron/preload.cjs` strictly `contextIsolation: true` + `sandbox: true` compatible (only exposing narrow IPC bridges: `window.xuehanziUpdater`, `window.xuehanziTts`, `window.xuehanziTray`, `window.xuehanziDict`), and keep strict host allowlist validation (`github.com/phucnv1206/xuehanzi/`, `objects.githubusercontent.com`, `release-assets.githubusercontent.com`) in `updater:download-and-install` and `updater:open-releases`.
   - Keep `electron/splash.html` 100% self-contained offline (inline CSS/SVG, zero external fonts/URLs) so the splash paints in <100ms, and preserve `mainWindow` reveal synchronization (`ready-to-show` + `did-finish-load` + `8000ms` fallback) before `destroySplash()`.
   - Keep assisted NSIS installer settings (`oneClick: false`, `allowToChangeInstallationDirectory: true`, `allowElevation: true`, `perMachine: false`, `deleteAppDataOnUninstall: false`), `"electronLanguages": ["vi", "en-US", "zh-CN"]`, and `"compression": "maximum"`.
   - Add new static file extensions (e.g. `.mp3`, `.ogg`, `.wav`) to `MIME_TYPES` in `electron/main.cjs` or Electron will serve them as `application/octet-stream`.
   - Keep root `LICENSE` (MIT + `THIRD-PARTY NOTICES`), `"license": "MIT"` in `package.json`, and `AboutLicenseModal.tsx` intact when redistributing or customizing.
6. **Mandatory Detailed Changelog on Every Version Commit & Release**:
   - Every time you commit a new version (`vX.Y.Z`) or publish a GitHub Release, you **MUST** write a clear, detailed summary of everything changed (features added, bugs fixed, data/count updates, and key files modified) in **both** the `git commit` message body AND the GitHub Release notes so every team member immediately understands what changed without digging through diffs.
   - NEVER commit binary build artifacts (`release/`, `dist/`, `public/hanzi-data/`, `XueHanzi-Setup.exe`, `*.asar`, `*.zip`) into Git — they are `.gitignore`d and belong strictly to **GitHub Releases**.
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
npm.cmd run bundle:hanzi        # Copy all 3,026 CJK stroke JSONs -> public/hanzi-data/
npm.cmd run build               # prebuild (bundle:hanzi) -> tsc -b -> vite build (0 errors required)
npm.cmd run electron:dev        # Launch Electron against app://xuehanzi/ (or $env:ELECTRON_DEV_URL)
npm.cmd run electron:build      # Full build -> release/XueHanzi-Setup-vX.Y.Z.exe -> root XueHanzi-Setup.exe + release/app-vX.Y.Z.asar
```

> **Windows NSIS Installer Note**: Close any running `XueHanzi.exe` before building or upgrading locally (`Start-Process .\XueHanzi-Setup.exe -ArgumentList '/S' -Wait` for silent install to `%LOCALAPPDATA%\Programs\xuehanzi\XueHanzi.exe`, or `/S /D=C:\Custom\Path`).

---

## 4. Complete File Map & Public API Reference (`v1.6.3`)

| Path | Responsibility & Key Exports |
| --- | --- |
| `LICENSE`, `package.json`, `vite.config.ts` | MIT license (`phucnv126`) + notices; build scripts, `electron-builder` config, `__APP_VERSION__` define, `manualChunks` code splitting. |
| `electron/main.cjs` | Single-instance lock, frameless `splashWindow` → maximized `mainWindow`, low-RAM Windows Tray mode (`%APPDATA%\XueHanzi\tray-state.json`), `app://xuehanzi/` protocol + path-traversal guard + `MIME_TYPES`, `tts:synthesize` IPC (Baidu Fanyi Mandarin primary → Youdao DictVoice short-word fallback → Google TTS fallback), `dict:handwriting` IPC (Google Input Tools Handwriting, accepts both `[xs, ys, ts]` & `{ xs, ys, ts }`), `dict:translate` IPC (3-provider fallback: Google GTX → Google Clients5 → MyMemory + 200-entry LRU cache), zero-dep GitHub Releases updater (`updater:check`, `updater:download-and-install` via `original-fs` + `wscript.exe` `.vbs` swap + `/S` fallback, `updater:open-releases`). |
| `electron/preload.cjs` | Context-isolated, sandbox-safe preload exposing `window.xuehanziUpdater`, `window.xuehanziTts`, `window.xuehanziTray`, `window.xuehanziDict` (typed in `src/vite-env.d.ts`). |
| `electron/splash.html` | Self-contained offline startup splash (`420×270`, `#FAF8F5` card, inline SVG `#C83E37` seal `学`, dynamic `?v=` version pill with static fallback text). |
| `build/icon.{png,ico}` | 256×256 PNG + multi-res ICO (16..256px) cinnabar `#C83E37` seal with STKaiti `学`. |
| `scripts/validate_data.mjs` | Zero-dep validator checking 10,969 HSK 3.0 L1–9 words, 122 course lessons, 480 daily-life words (12 themes × 40), 176 reading passages (L1–4: 19/lvl, L5–9: 20/lvl, 12 domains), 3,026 `charInfo` chars (100% CJK), 78 grammar points, 60 sentence orders, 61 special notes. |
| `scripts/bundle_hanzi_data.mjs` | Extracts all 3,026 CJK keys from `src/data/charInfo.ts` and copies stroke JSONs from `node_modules/hanzi-writer-data` into `public/hanzi-data/` (~8.07 MB, auto-runs in `prebuild`). |
| `src/types/index.ts` | All shared types: `HskLevel` (`1..9`), `WordStatus`, `SrsRating`, `VocabWord`, `CourseLesson`, `CharInfo`, `SpecialWordNote`, `RadicalGroup`, `GrammarPoint`, `SentenceOrderItem`, `DailyLifeThemeId` (12 themes), `DailyLifeWord`, `ReadingPassage`, `WordProgress`, `QuizMode`, `QuizHistoryEntry`, `AppPage` (9 tabs), `AppTheme`, `AppSettings`, `DictHandwritingResult`, `DictTranslateResult`. |
| `src/index.css` | Tailwind v4 `@import "tailwindcss"`, `@theme` palette tokens (`#FAF8F5`, `#1C1917`, `#C83E37`, `#A9322C`, `#15803D`, `#D97706`), 8 preset themes + custom CSS variables, `.font-kai`, `.font-xing-1/2/3`, 3D flashcard helpers, click FX & Flame streak animations. |
| `src/store/useProgressStore.ts` & `useSettingsStore.ts` | `ProgressProvider` (`xuehanzi_progress_v1`) and `SettingsProvider` (`xuehanzi_settings_v1`). |
| `src/utils/` | `hanziLoader.ts` (offline-first stroke JSON loader), `dictionary.ts` (lazy index over 10,969 HSK + 480 Daily-Life + 3,026 chars + `xuehanzi_dict_history_v1`), `tts.ts` (IPC MP3 + 200-entry LRU Blob cache + `preservesPitch` + anti-overlap + Web Speech fallback), `soundEffects.ts`, `dailyTrayWords.ts`, `pinyin.ts`. |
| `src/data/` | `index.ts` barrel, `hsk30_1..9.ts`, `courseLessons*.ts`, `dailyLifeVocab.ts`, `readingHsk30_1..9.ts`, `charInfo.ts`, `grammar.ts`, `sentenceOrders.ts`, `specialNotes.ts`, `tourGuides.ts` (11 tour scopes, 35 `data-tour` anchors). |
| `src/components/layout/` | `Layout.tsx` (9-tab shell, `Ctrl+K` QuickDict trigger, `≡` SettingsDrawer, Flame streak badge, per-tab first-visit tour auto-trigger), `OnboardingTour.tsx` (2-layer spotlight engine, `xuehanzi_tours_seen_v1`), `SettingsDrawer.tsx` (includes "Hướng dẫn trang này" & "Xem lại từ đầu"), `InteractionEffects.tsx`, `DailyStreakCelebration.tsx`, `UpdateBanner.tsx`, `UpdateScreen.tsx`, `AboutLicenseModal.tsx`. |
| `src/components/dictionary/` | `HandwritingCanvas.tsx`, `DictionaryDetailPanel.tsx`, `OnlineTranslateCard.tsx` (850ms debounce), `DictResultItem.tsx`, `QuickDictModal.tsx` (`Ctrl+K`). |
| `src/pages/` | `DashboardPage.tsx`, `LessonsPage.tsx`, `VocabPage.tsx`, `ReadingPage.tsx`, `DictionaryPage.tsx`, `RadicalsPage.tsx`, `GrammarPage.tsx`, `WritingPage.tsx`, `QuizPage.tsx`. |

---

## 5. Safe-Extension Playbooks

### Playbook 1: Adding Vocabulary, Daily-Life Words, or Reading Passages
1. **Daily-Life (`src/data/dailyLifeVocab.ts`)**: Append `DailyLifeWord` (`life-481`..). If adding a new theme: update `DailyLifeThemeId` (`src/types/index.ts`), `DAILY_LIFE_THEMES`, `DAILY_THEME_ICONS` (`src/pages/VocabPage.tsx`), and `validDailyThemes` (`scripts/validate_data.mjs`).
2. **Reading Passages (`src/data/readingHsk30_{1..9}.ts`)**:
   - Strict invariants: NO numeric tones in `pinyin`; **every `keyVocab[i].hanzi` MUST appear as an exact substring** of `sentences.map(s => s.zh).join('')`; every MCQ has 4 `options` and `0 <= correctIndex <= 3`.
3. **100% CJK & Offline Strokes**: Add every new CJK character to `CHAR_INFO_MAP` (`src/data/charInfo.ts`), update expected counts in `scripts/validate_data.mjs`, then run `node scripts/validate_data.mjs` and `npm.cmd run bundle:hanzi`.

### Playbook 2: Adding Grammar, Sentence Orders, or Special Notes
- **Grammar (`src/data/grammar.ts`)**: Append `GrammarPoint`, update expected count in `scripts/validate_data.mjs`.
- **Sentence Ordering (`src/data/sentenceOrders.ts`)**: Append `SentenceOrderItem` (4–6 ordered `chunks`, attach final punctuation to last chunk), update expected count in `scripts/validate_data.mjs`.
- **Special Notes (`src/data/specialNotes.ts`)**: Keyed by `char` or `word`; `getSpecialNotesForWord(hanzi)` automatically surfaces across Vocab, Radicals, Writing, Reading, and Dictionary.

### Playbook 3: Adding a New Navigation Tab, Quiz Mode, or Guided Tour Anchor
- **New Navigation Tab**: Add literal to `AppPage` (`src/types/index.ts`) → add to `NAV_ITEMS` (`src/components/layout/Layout.tsx`) → create `src/pages/<Name>Page.tsx` → render in `src/App.tsx` → add `data-tour` anchors and a matching tab guide in `src/data/tourGuides.ts` (update both `main` overview and the new per-tab guide).
- **New Quiz Mode**: Add literal to `QuizMode` (`src/types/index.ts`) → builder in `src/components/quiz/quizHelpers.ts` → card in `QuizSetup.tsx` → component in `src/components/quiz/` (include post-answer `Volume2` speaker buttons on Chinese option cards!) → wire in `QuizPage.tsx`, `QuizSummary.tsx`, and `DashboardPage.tsx`.

### Playbook 4: Safely Extending `localStorage` Progress Schema (`StoredProgressData`)
1. Keep `STORAGE_KEY = 'xuehanzi_progress_v1'` and `version: 1` unchanged.
2. Add any new field as optional/defaulted defensively in BOTH `createEmptyState()` AND `loadFromStorage()`.
3. ALWAYS update through `commit((prev) => ({ ...prev, ... }))` in `src/store/useProgressStore.ts`.

### Playbook 5: Versioning, Detailed Git Commit & GitHub Release Workflow (`.asar`, `.exe`, `.zip`)

> [!IMPORTANT]
> **Git Repo vs. GitHub Releases — Critical Rule for All Contributors**:
> - **DO NOT** `git add` or commit `release/`, `dist/`, `public/hanzi-data/`, `XueHanzi-Setup.exe`, `*.asar`, or `*.zip`. They are ignored in `.gitignore` (and GitHub rejects files >100 MB in Git history).
> - **Commit ONLY source code, data `.ts`, scripts, and config files** to `main`, create a version tag `vX.Y.Z`, and upload the **3 compiled release assets** (`app-vX.Y.Z.asar`, `XueHanzi-Setup-vX.Y.Z.exe`, `XueHanzi-Setup-vX.Y.Z.zip`) to **GitHub Releases**.
> - **Mandatory Detailed Changelog**: Every release commit message AND GitHub Release body **MUST** list clearly what changed (new features, bug fixes, data updates, key files) so all team members can review the version at a glance.

#### Step-by-Step Release Checklist (`vX.Y.Z`)

1. **Bump Version**:
   - Update `"version": "X.Y.Z"` in `package.json`.
   - Update the fallback version text in `electron/splash.html` (e.g. `vX.Y.Z`).
2. **Validate & Build Desktop Artifacts** (close any running `XueHanzi.exe` first):
   ```powershell
   $env:PATH = "$env:LOCALAPPDATA\Programs\nodejs;$env:PATH"
   node scripts/validate_data.mjs   # MUST exit 0 with 0 errors
   npm.cmd run electron:build       # Builds dist/ -> release/XueHanzi-Setup-vX.Y.Z.exe, root XueHanzi-Setup.exe, release/app-vX.Y.Z.asar
   ```
3. **Create Browser-Friendly `.zip` Archive**:
   ```powershell
   $v = (Get-Content package.json -Raw | ConvertFrom-Json).version
   Compress-Archive -Path "release/XueHanzi-Setup-v$v.exe" -DestinationPath "release/XueHanzi-Setup-v$v.zip" -Force
   Get-ChildItem "release/app-v$v.asar", "release/XueHanzi-Setup-v$v.exe", "release/XueHanzi-Setup-v$v.zip" | Select-Object Name, Length
   ```
   Verify all **3 assets** exist:
   - `release/app-vX.Y.Z.asar` (~16 MB — fast in-app hot-update via `original-fs` + PowerShell `.bak` swap)
   - `release/XueHanzi-Setup-vX.Y.Z.exe` (~112 MB — full NSIS installer + silent `/S /D=<installDir>` fallback)
   - `release/XueHanzi-Setup-vX.Y.Z.zip` (~112 MB — browser-friendly download for fresh installs)
4. **Commit Source Code with Detailed Changelog & Tag `vX.Y.Z`**:
   Check `git status` first to confirm no binary/build files are staged. Write a **structured, detailed commit message** (title + bulleted changelog covering Features / Fixes / Data / Files):
   ```powershell
   git status
   git add -A
   git commit -m "release: vX.Y.Z — <tổng quan ngắn gọn>" -m @"
   ### Tính năng mới
   - <Mô tả rõ tính năng 1 & cách hoạt động>
   - <Mô tả rõ tính năng 2>

   ### Sửa lỗi & Cải tiến
   - <Lỗi đã fix, nguyên nhân và cách xử lý>

   ### Dữ liệu & Kiến trúc (nếu có)
   - <Cập nhật bộ dữ liệu / số lượng từ / bài đọc / IPC / storage keys>

   ### File thay đổi chính
   - <Liệt kê các file/module trọng tâm để thành viên dễ review>
   "@
   git tag -a "vX.Y.Z" -m "XueHanzi vX.Y.Z — <tổng quan ngắn gọn>"
   git push origin main
   git push origin "vX.Y.Z"
   ```
   > **Security Note**: Never hardcode a GitHub Personal Access Token (PAT) in `.git/config` or commit files. Use Windows Credential Manager (`git push`) or inject an auth header transiently at runtime.
5. **Publish GitHub Release (`vX.Y.Z` on `phucnv1206/xuehanzi`) & Upload All 3 Assets**:
   - **Option A — GitHub CLI (`gh`)** (recommended if installed):
     ```powershell
     gh release create "vX.Y.Z" `
       "release/app-vX.Y.Z.asar" `
       "release/XueHanzi-Setup-vX.Y.Z.exe" `
       "release/XueHanzi-Setup-vX.Y.Z.zip" `
       --title "XueHanzi vX.Y.Z — <Tiêu đề ngắn gọn>" `
       --notes-file RELEASE_NOTES.md   # Or --notes "..." with full Vietnamese changelog
     ```
   - **Option B — GitHub Web UI**: Open `https://github.com/phucnv1206/xuehanzi/releases/new`, choose tag `vX.Y.Z`, paste the full detailed changelog in the description, drag-and-drop all 3 files (`app-vX.Y.Z.asar`, `XueHanzi-Setup-vX.Y.Z.exe`, `XueHanzi-Setup-vX.Y.Z.zip`), and click **Publish release**.
   - **Option C — GitHub REST API**: `POST /repos/phucnv1206/xuehanzi/releases` (returns `upload_url`), then `POST` each of the 3 assets (`Content-Type: application/octet-stream` / `application/zip`) and verify `HTTP 201` for all 3.
6. **Post-Release Sanity Check**:
   - Confirm `https://github.com/phucnv1206/xuehanzi/releases/tag/vX.Y.Z` shows the full changelog and all **3 downloadable assets** with exact filenames (`app-vX.Y.Z.asar`, `XueHanzi-Setup-vX.Y.Z.exe`, `XueHanzi-Setup-vX.Y.Z.zip`) — the in-app auto-updater matches `app-v<ver>.asar` and `XueHanzi-Setup-v<ver>.exe` by exact naming convention.

---

## 6. Common Failure Modes & Troubleshooting

| Symptom | Root Cause | Fix |
| --- | --- | --- |
| Duplicate Khải thư SVGs in Writing/Quiz | React 19 StrictMode mounts `useEffect` twice | Always reset `container.innerHTML = ''` + guard async load with `let cancelled = false` cleanup. |
| `validate_data.mjs` fails to parse export | Data file uses helper function or non-literal export | Keep top-level data as `export const NAME: Type = [...]` (or `{...}`). |
| Installer build/install fails with `EBUSY` / lock | Existing `XueHanzi.exe` process is running | Close running XueHanzi window before `npm.cmd run electron:build` or running `XueHanzi-Setup.exe`. |
| Splash screen lingers or never closes | `mainWindow` failed to fire `ready-to-show` / `did-finish-load` | Keep `SPLASH_FALLBACK_MS` (8000ms) + `did-fail-load` fallback in `electron/main.cjs`; keep `electron/splash.html` 100% offline. |
| New character fails offline Khải thư | Missing JSON in `public/hanzi-data/` | Add char to `CHAR_INFO_MAP` (`src/data/charInfo.ts`) and run `npm.cmd run bundle:hanzi`. |
| Handwriting falls back to stroke-count offline | Ink payload format mismatch or network offline | Send `number[][][]` (`[xs, ys, ts]`) from renderer; `electron/main.cjs` accepts both tuple and `{ xs, ys, ts }`. |
| Online Translate returns `HTTP 429` | Too-frequent requests while typing | Keep `850ms` debounce in `OnlineTranslateCard.tsx` and 3-provider fallback (`GTX` → `Clients5` → `MyMemory`) + LRU cache in `electron/main.cjs`. |
| PowerShell blocks `npm` / `npx` scripts | Windows default `.ps1` ExecutionPolicy | Always invoke `npm.cmd` and `npx.cmd` instead of bare `npm` / `npx`. |
| `git push` rejected (>100 MB file) | Binary `.exe`/`.zip` accidentally staged | Remove from index (`git rm --cached ...`), verify `.gitignore`, upload binaries only to GitHub Releases. |

---

## 7. Mandatory Pre-Ship Verification Checklist

Before declaring any change or release complete, verify ALL of the following:
- [ ] `node scripts/validate_data.mjs` exits `0` with **0 errors** (100% CJK char coverage, valid IDs, pinyin, reading `keyVocab` substrings, questions).
- [ ] `npm.cmd run build` (`bundle:hanzi` + `tsc -b` + `vite build`) exits `0` with **0 TypeScript / Vite errors**.
- [ ] New/modified pages smoke-tested in Electron with **0 console errors, 0 page exceptions, 0 failed network requests** (verifying `app://xuehanzi/hanzi-data/<char>.json` returns `200 OK` offline).
- [ ] `localStorage` persistence verified across reload/restart on `xuehanzi_progress_v1` (existing user data still loads without error).
- [ ] If shipping a new version (`vX.Y.Z`): `npm.cmd run electron:build` succeeds, `.zip` created, **detailed changelog** written in both `git commit` and GitHub Release notes, tag `vX.Y.Z` pushed, and all **3 assets** (`app-vX.Y.Z.asar`, `XueHanzi-Setup-vX.Y.Z.exe`, `XueHanzi-Setup-vX.Y.Z.zip`) uploaded to GitHub Releases.
