# AGENTS.md — XueHanzi Architecture, Guardrails & Safe-Extension Guide

Complete engineering handbook for AI coding agents maintaining, customizing, or extending **XueHanzi** (MIT-licensed Vietnamese-UI Chinese learning **Windows Desktop (Electron)** app: **HSK 3.0 Levels 1–4 New Standard**, Everyday Spoken Vocabulary, Graded Short Reading, Radicals, Grammar, Offline Khải/Hành Calligraphy, SM-2 SRS, and 9 Quiz Modes). HSK 2.0 has been completely removed (`v1.4.0+`), and standalone web browser usage is intentionally disabled in `src/main.tsx` (`DesktopOnlyNotice` when Electron preload bridges are absent).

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
|  - Preload IPC bridges: window.xuehanziUpdater (app.asar hot-update via      |
|    original-fs + detached wscript.exe/.vbs + PS .bak rollback),              |
|    window.xuehanziTts (Mandarin MP3 proxy), window.xuehanziTray              |
|  - BrowserWindow 1280x820 (min 960x640), sandbox:true, contextIsolation:true |
+--------------------------------------+---------------------------------------+
                                       | loads app://xuehanzi/index.html
                                       v
+------------------------------------------------------------------------------+
|  src/main.tsx -> src/App.tsx                                                 |
|  └── SettingsProvider ('xuehanzi_settings_v1')                               |
|        └── ProgressProvider ('xuehanzi_progress_v1') + TrayBridgeSync        |
|              └── Layout (src/components/layout/Layout.tsx)                   |
|                    ├── Header (sliding tab pill, ≡ SettingsDrawer, Flame)    |
|                    ├── OnboardingTour + DailyStreakCelebration + Click FX    |
|                    ├── UpdateBanner + UpdateScreen + AboutLicenseModal       |
|                    └── Active Page (AppPage union):                          |
|                         1. DashboardPage  (HSK 2.0 & 3.0 KPIs, SRS, history) |
|                         2. VocabPage      (HSK 2.0/3.0/Daily, SRS, Flashcard)|
|                         3. ReadingPage    (100 passages HSK 2.0/3.0 + Reader)|
|                         4. RadicalsPage   (Associative radical explorer)     |
|                         5. GrammarPage    (48 HSK 1-4 formulas + mistakes)   |
|                         6. WritingPage    (HSK 2.0/3.0, Offline Khải + Hành) |
|                         7. QuizPage       (9 modes, smart length distractors)|
+--------------------------+-------------------------------+-------------------+
                           |                               |
                           v                               v
+------------------------------------------+  +--------------------------------+
|  src/data/* (barrel: src/data/index.ts)  |  |  src/utils/* & public/*        |
|  - hsk1..4.ts (1,200 words, 70 lessons)  |  |  - hanziLoader.ts (local first |
|  - hsk30_1..4.ts (3,181 w, 129 units)    |  |    -> public/hanzi-data/*.json |
|  - dailyLifeVocab.ts (8 themes, 120 w)   |  |    -> jsDelivr CDN fallback)   |
|  - readingPassages.ts + readingHsk30_1..4|  |  - tts.ts (IPC MP3 + LRU + WS) |
|    (100 passages: 24 HSK2 + 76 HSK3, 12d)|  |  - soundEffects.ts (Web Audio) |
|  - charInfo.ts (1,446 chars, 100% CJK)   |  |  - dailyTrayWords.ts (10/day)  |
|  - grammar.ts (48) | sentenceOrders (60) |  |  - pinyin.ts (tone matcher)    |
|  - specialNotes.ts (61 polyphone/polysem)|  |  - public/hanzi-data/ (1,446)  |
+------------------------------------------+  +--------------------------------+
```

---

## 2. Golden Rules — Non-Negotiable Invariants ("DO NOT BREAK")

1. **Persistence Contract (`xuehanzi_progress_v1` & `app://xuehanzi`)**:
   - NEVER rename `STORAGE_KEY = 'xuehanzi_progress_v1'` in `src/store/useProgressStore.ts` or change `APP_SCHEME`/`APP_HOST` (`app://xuehanzi`) or `app.setName('XueHanzi')` in `electron/main.cjs`. User progress lives in `%APPDATA%\XueHanzi` bound to that exact origin and MUST survive installer upgrades and uninstalls (`deleteAppDataOnUninstall: false`).
   - NEVER delete existing keys in `StoredProgressData`. Any new top-level or `WordProgress` fields MUST be optional/defaulted safely in both `loadFromStorage()` and `createEmptyState()`.
   - ALWAYS mutate store state through `commit(...)` so `localStorage.setItem` runs synchronously on every user click.
2. **Single Source of Truth for Types**:
   - Define/extend all shared domain interfaces and unions ONLY in `src/types/index.ts`.
   - `tsc -b` (strict mode + `verbatimModuleSyntax`) MUST exit `0` with zero errors or `@ts-ignore` hacks.
3. **Data Integrity & Validator Contract**:
   - `node scripts/validate_data.mjs` MUST exit `0` with **0 errors**.
   - Keep top-level data exports as literal expressions matching `export const NAME: Type = [...]` (or `{...}`) so `parseTsExport` in `scripts/validate_data.mjs` parses them cleanly.
   - Maintain **100% CJK character coverage** in `CHAR_INFO_MAP` (`src/data/charInfo.ts` — 1,446 chars) for every character in `hsk1..4.ts`, `hsk30_1..4.ts`, `dailyLifeVocab.ts`, `readingPassages.ts`, and `readingHsk30_1..4.ts` `keyVocab`.
   - Maintain **zero duplicate IDs**, **zero duplicate Hanzi** within HSK 2.0, within HSK 3.0, and within Daily-Life, **zero digits in Pinyin** (use UTF-8 tone marks), and **100% exact substring match** for every reading passage `keyVocab[j].hanzi` in its passage sentences.
4. **Offline Khải thư & React 19 StrictMode Safety**:
   - Every `HanziWriter.create(...)` call (`KaiWriter.tsx`, `WritingRecallQuestion.tsx`, or any new writing view) MUST pass `charDataLoader: loadHanziCharData` from `src/utils/hanziLoader.ts` so HSK/Daily-Life chars load 100% offline from `./hanzi-data/<char>.json` with automatic CDN fallback.
   - ALWAYS clear the target DOM container (`container.innerHTML = ''`) and guard async callbacks with a `let cancelled = false` cleanup flag inside `useEffect` to prevent duplicate SVGs under React 19 StrictMode.
   - Whenever new CJK chars are added to `src/data/charInfo.ts`, run `npm.cmd run bundle:hanzi` (also runs automatically during `prebuild`) so `public/hanzi-data/` stays synced.
5. **Electron Packaging, Splash, Auto-Updater & Licensing Rules**:
   - `package.json` `"build.files"` intentionally includes `"dist/**/*"`, `"electron/**/*"`, `"build/icon.png"`, `"LICENSE"`, and `"!node_modules/**/*"` with `"npmRebuild": false` because Vite bundles all frontend dependencies into `dist/` and `electron/{main.cjs,preload.cjs}` use ONLY Node/Electron built-ins (`fs`, `original-fs`, `path`, `electron` — including rate-limit-free `net.request` HEAD `redirect: 'manual'` & `net.fetch` for the zero-dependency GitHub Releases updater). NEVER `require()` an npm package inside `electron/` unless you also update `"build.files"`.
   - **ASAR Hot-Update Rule (`original-fs` + `wscript.exe`)**: Electron patches Node `fs` so `.asar` paths behave as read-only virtual filesystems (`fs.accessSync(..., W_OK)` throws `EACCES`). ALWAYS use Electron built-in `require('original-fs')` for real-disk `resources/app.asar` writability probes, `.asar` streaming, and magic-header validation (`04 00 00 00`). Launch the swap PowerShell script via detached `System32\wscript.exe //nologo <utf16le-bom.vbs>` (NOT direct `powershell.exe` / `cmd /c start`, which Windows kills on parent Electron exit), use cross-drive `Copy-Item` + `Remove-Item`, preserve `.bak` rollback + auto-relaunch, and keep silent `/S /D=<installDir>` installer fallback when `resources/` is non-writable.
   - Keep `electron/preload.cjs` strictly `contextIsolation: true` + `sandbox: true` compatible (only exposing narrow IPC bridges: `window.xuehanziUpdater`, `window.xuehanziTts`, `window.xuehanziTray`), and keep strict host allowlist validation (`github.com/phucnv1206/xuehanzi/`, `objects.githubusercontent.com`, `release-assets.githubusercontent.com`) in `updater:download-and-install` and `updater:open-releases`.
   - Keep `electron/splash.html` 100% self-contained offline (inline CSS/SVG, zero external fonts/URLs) so the splash paints in <100ms, and preserve `mainWindow` reveal synchronization (`ready-to-show` + `did-finish-load` + `8000ms` fallback) before `destroySplash()`.
   - Keep assisted NSIS installer settings (`oneClick: false`, `allowToChangeInstallationDirectory: true`, `allowElevation: true`, `perMachine: false`, `deleteAppDataOnUninstall: false`), `"electronLanguages": ["vi", "en-US", "zh-CN"]`, and `"compression": "maximum"` so users can pick any install path (default `%LOCALAPPDATA%\Programs\xuehanzi` without UAC, or elevated paths like `C:\Program Files\...`) while keeping `XueHanzi-Setup.exe` lean (~109 MB) with fast ~1–2s installed launches.
   - Add new static file extensions (e.g. `.mp3`, `.ogg`, `.wav`) to `MIME_TYPES` in `electron/main.cjs` or Electron will serve them as `application/octet-stream`.
   - Keep root `LICENSE` (MIT + `THIRD-PARTY NOTICES`), `"license": "MIT"` in `package.json`, and `AboutLicenseModal.tsx` intact when redistributing or customizing.
6. **Fork / Derivative App Identity & Auto-Updater Isolation (MANDATORY for Forks)**:
   - If an agent or developer forks XueHanzi to build/distribute a **separate derivative app** and wants to keep **Auto-Updater** or Windows installer packaging, they **MUST** replace ALL upstream identity & update targets with their own repo/app BEFORE building or shipping:
     - **Auto-Updater target (`electron/main.cjs`)**: Change `GITHUB_OWNER`, `GITHUB_REPO`, `RELEASES_URL`, and the `github.com/phucnv1206/xuehanzi/` host allowlist check in `updater:download-and-install` / `updater:open-releases` to point to the fork's own GitHub repository (or disable/remove the auto-updater if not used). NEVER leave a forked build pointing at `phucnv1206/xuehanzi`, or users will silently overwrite the fork with upstream releases.
     - **App Identity & Storage (`package.json`, `electron/main.cjs`)**: Change `name`, `build.appId` (`com.xuehanzi.desktop`), `build.productName`, `app.setAppUserModelId(...)`, `app.setName('XueHanzi')`, and `APP_SCHEME`/`APP_HOST` (`app://xuehanzi`) so the fork does not collide with upstream `%APPDATA%\XueHanzi` or installer shortcuts.
     - **UI Links (`src/components/layout/AboutLicenseModal.tsx`)**: Update the GitHub repository URL and developer attribution while preserving the original MIT copyright notice in `LICENSE`.

---

## 3. Environment & Exact Commands (Windows PowerShell)

Portable Node.js (`v22.23.5`) is installed at `%LOCALAPPDATA%\Programs\nodejs`. Windows PowerShell blocks `.ps1` shims by default — **always invoke `npm.cmd` / `npx.cmd`**:

```powershell
# Only needed if current shell PATH predates Node install:
$env:PATH = "$env:LOCALAPPDATA\Programs\nodejs;$env:PATH"

npm.cmd run dev                 # Vite dev server (http://localhost:5173)
node scripts/validate_data.mjs  # Validate all datasets & 100% CJK coverage (must exit 0)
npm.cmd run bundle:hanzi        # Copy all CJK stroke JSONs from hanzi-writer-data -> public/hanzi-data/
npm.cmd run build               # prebuild (bundle:hanzi) -> tsc -b -> vite build (0 errors required)
npm.cmd run electron:dev        # Launch Electron against app://xuehanzi/ (or $env:ELECTRON_DEV_URL)
npm.cmd run electron:build      # Full build -> release/XueHanzi-Setup-vX.Y.Z.exe -> root XueHanzi-Setup.exe + release/app-vX.Y.Z.asar
```

> **Windows NSIS Installer Note**: `electron:build` builds the assisted NSIS installer `release/XueHanzi-Setup-v${version}.exe` and copies it to root `XueHanzi-Setup.exe` (`oneClick: false`, `allowToChangeInstallationDirectory: true`, `allowElevation: true`, `perMachine: false` — lets users choose any install path, defaulting to `%LOCALAPPDATA%\Programs\xuehanzi\XueHanzi.exe` without UAC, creates Desktop + Start Menu shortcuts, and preserves `%APPDATA%\XueHanzi` across upgrades/uninstalls). Close any running `XueHanzi.exe` before upgrading locally (`Start-Process .\XueHanzi-Setup.exe -ArgumentList '/S' -Wait` for silent install to default path, or `/S /D=C:\Custom\Path`).

---

## 4. Complete File Map & Public API Reference

| Path | Responsibility & Key Exports |
| --- | --- |
| `LICENSE`, `package.json`, `vite.config.ts` | MIT license (`phucnv126`) + notices; build scripts, `electron-builder` config, `__APP_VERSION__` define, `manualChunks` (`vendor`, `hanzi-writer`, `icons`, `hsk-data`, `hsk30-data`, `hsk-charinfo`, `hsk-reading`, `hsk30-reading`). |
| `electron/main.cjs` | Single-instance lock, frameless `splashWindow` → maximized `mainWindow` (`ready-to-show` + `did-finish-load` + 8s fallback) handoff, low-RAM Windows Tray background mode (`%APPDATA%\XueHanzi\tray-state.json`, destroys `mainWindow` on close, native Tray menu with 10 daily words + 2-way sync), `app://xuehanzi/` protocol + path-traversal guard + `MIME_TYPES`, `tts:synthesize` IPC (Google Translate TTS ↔ Youdao DictVoice MP3 proxy), zero-dep GitHub Releases IPC updater (`updater:check` via rate-limit-free `net.request` HEAD `redirect: 'manual'`, `updater:download-and-install` with `original-fs` `app-vX.Y.Z.asar` hot-update + detached `wscript.exe` UTF-16LE `.vbs` → hidden PS `.bak` rollback & relaunch + silent `/S /D=<installDir>` fallback, `updater:open-releases`), external link guard (`shell.openExternal`). |
| `electron/preload.cjs` | Context-isolated, sandbox-safe preload exposing `window.xuehanziUpdater`, `window.xuehanziTts`, and `window.xuehanziTray` (typed in `src/vite-env.d.ts`). |
| `electron/splash.html` | Self-contained offline startup splash (`420×270`, `#FAF8F5` card, inline SVG `#C83E37` seal `学`, dynamic `?v=` version pill, animated progress bar, `"Đang khởi động..."`). |
| `build/icon.{png,ico}` | 256×256 PNG + multi-res ICO (16..256px) cinnabar `#C83E37` seal with STKaiti `学`. |
| `scripts/validate_data.mjs` | Zero-dep validator checking 1,200 HSK 2.0 words (70 lessons), 3,181 HSK 3.0 words (`hsk30_1..4.ts`, 129 units), 120 daily-life words, 100 reading passages (24 HSK 2.0 + 76 HSK 3.0 across 12 domains), 1,446 `charInfo` chars (100% CJK), 48 grammar points, 60 sentence orders, 61 special notes. |
| `scripts/bundle_hanzi_data.mjs` | Extracts all 1,446 CJK keys from `src/data/charInfo.ts` and copies stroke JSONs from `node_modules/hanzi-writer-data` into `public/hanzi-data/` (auto-runs in `prebuild`). |
| `src/types/index.ts` | All shared types: `HskLevel`, `HskStandard` (`'2.0' \| '3.0'`), `WordStatus`, `SrsRating`, `VocabExample`, `VocabWord`, `LessonMeta`, `CharInfo`, `SpecialReading`, `SpecialWordNote`, `RadicalGroup`, `GrammarPoint`, `SentenceOrderItem`, `DailyLifeThemeId`, `DailyLifeThemeMeta`, `DailyLifeWord`, `ReadingSentence`, `ReadingVocabNote`, `ReadingQuestion`, `ReadingPassage`, `WordProgress`, `QuizMode`, `QuizHistoryEntry`, `AppPage`, `AppTheme`, `CustomThemeColors`, `ClickEffectStyle`, `ClickSoundStyle`, `AppSettings`. |
| `src/index.css` | Tailwind v4 `@import "tailwindcss"`, `@theme` palette tokens (`#FAF8F5`, `#1C1917`, `#C83E37`, `#A9322C`, `#15803D`, `#D97706`), 8 preset themes + custom CSS variables, `.font-kai`, `.font-xing-1/2/3`, 3D flashcard helpers, click FX & Flame streak animations. |
| `src/store/useProgressStore.ts` & `useSettingsStore.ts` | `ProgressProvider` (`xuehanzi_progress_v1`: progress, SRS, quizHistory, `recordDailyCheckIn()`, grammar/reading flags) and `SettingsProvider` (`xuehanzi_settings_v1`: speechRate, autoPlayFlashcard, theme, customColors, fontScale, clickEffect, clickSound, runInBackground). |
| `src/utils/hanziLoader.ts` | `loadHanziCharData(char, onComplete, onError?)` — memory cache → `./hanzi-data/<char>.json` → jsDelivr CDN fallback. |
| `src/utils/tts.ts` | `speakChinese(text, rate?)`, `stopSpeaking()`, `isSpeechSupported()` — Electron IPC Mandarin MP3 + 200-entry LRU Blob cache + `playbackSeq` anti-overlap guard + local `zh` Web Speech fallback. |
| `src/utils/soundEffects.ts` & `dailyTrayWords.ts` | Offline Web Audio synthesizer (`soft-pop`, `wood-tap`, `chime`, `mechanical`, `playStreakChime`) and deterministic 10-word daily tray selector (`xuehanzi_daily10_v1`). |
| `src/utils/pinyin.ts` | `stripPinyinTones(pinyin)`, `numberedToToneMarks(input)`, `matchPinyin(userInput, targetPinyin, strictTones?)`. |
| `src/data/index.ts` | Barrel exporting `HSK1_WORDS`..`HSK4_WORDS`, `ALL_WORDS`, `HSK30_1_WORDS`..`HSK30_4_WORDS`, `HSK30_ALL_WORDS`, `LESSONS`, `CHAR_INFO_MAP`, `GRAMMAR_POINTS`, `SENTENCE_ORDER_ITEMS`, `SPECIAL_NOTES`, `DAILY_LIFE_THEMES`, `DAILY_LIFE_WORDS`, `READING_PASSAGES` (24 HSK 2.0 + 76 HSK 3.0 from `readingHsk30_1..4.ts`), plus lookup helpers (`getWordsByLevel`, `getHsk30WordsByLevel`, `getWordById`, `getRadicalGroups`, `getReadingByLevel`, `lookupWordByHanzi`, etc.). |
| `src/components/layout/` | `Layout.tsx` (7-tab shell with sliding active tab pill + `≡` SettingsDrawer button + clickable Flame streak badge), `SettingsDrawer.tsx` (speech rate, auto-play, 8 themes + custom color picker, font scale, click FX/sound, Windows tray toggle, replay onboarding, update check, license, reset), `OnboardingTour.tsx` (7-step first-launch spotlight tour, `xuehanzi_onboarding_v1`), `InteractionEffects.tsx`, `DailyStreakCelebration.tsx`, `UpdateBanner.tsx`, `UpdateScreen.tsx`, `AboutLicenseModal.tsx` (`phucnv126`, MIT license, manual update check). |
| `src/pages/DashboardPage.tsx` | Overall HSK 2.0 & HSK 3.0 (Chuẩn mới) KPIs/bars, SRS due banner, Daily-Life/Reading/Grammar KPIs, quick actions, review queue, quiz history. |
| `src/pages/VocabPage.tsx` + `src/components/vocab/*` | 3-way switcher (`HSK 2.0 (1.200)` ↔ `HSK 3.0 Mới (3.181)` ↔ `Đời sống (120)`), `VocabListView`, `VocabFlashcardView` (SM-2 SRS buttons + side `‹ Trước`/`Sau ›` buttons), `CharEtymologyPanel`, `SpecialNotesBox`, `StatusPills`. |
| `src/pages/ReadingPage.tsx` + `src/components/reading/*` | `ReadingLibrary` (HSK 2.0 / 3.0 switcher, 12 domains, pagination), `ReadingRoom` (Pinyin/translation toggles, per-sentence eye peek, sequential TTS), `WordLookupCard`, `ReadingComprehension`, `readingHelpers.ts` (`segmentSentence`, `speakSentenceTracked`). |
| `src/pages/RadicalsPage.tsx` + `src/components/radicals/*` | Associative explorer (`RadicalExplorerSidebar`, `RadicalWordCard`, `SpecialNotesCard`). |
| `src/pages/GrammarPage.tsx` | HSK 1–4 filter, mastery filter, formula cards, Vietnamese mistake warnings, TTS examples. |
| `src/pages/WritingPage.tsx` + `src/components/writing/*` | `WordPickerSidebar` (`HSK 2.0` / `HSK 3.0` switcher + unit filter + search), `KaiWriter`, `XingCanvas`, `XingGuidePanel` (4 rules + 16 radicals), `CharEtymologyCard`, `StyleComparePanel`, `GridBackground`. |
| `src/pages/QuizPage.tsx` + `src/components/quiz/*` | `QuizSetup` (9 modes + `HSK 2.0` / `HSK 3.0 (Mới)` / `Đời sống` / `Tất cả` source selector), `MultipleChoiceQuestion`, `PinyinInputQuestion`, `MatchingRound`, `WritingRecallQuestion`, `FillBlankQuestion`, `SentenceOrderQuestion`, `FeedbackCard`, `QuizSummary`, `quizHelpers.ts`. |

---

## 5. Safe-Extension Playbooks

### Playbook 1: Adding HSK 5–6 or Custom Vocabulary
1. **Types**: Extend `export type HskLevel = 1 | 2 | 3 | 4 | 5 | 6;` in `src/types/index.ts`.
2. **Data**: Create `src/data/hsk5.ts` (`export const HSK5_WORDS: VocabWord[] = [...]` with IDs `"hsk5-001"..`, unique `hanzi`, tone-marked `pinyin` with NO digits, valid `pos`, `lesson`, and `example.hanzi` containing `hanzi`). Append lessons to `LESSONS` in `src/data/lessons.ts`.
3. **Wire Barrel & Radicals**: Export `HSK5_WORDS` and add to `ALL_WORDS` / `WORDS_BY_LEVEL` in `src/data/index.ts`, and include `...HSK5_WORDS` inside `getRadicalGroups()` in `src/data/charInfo.ts`.
4. **100% CJK & Offline Strokes**: Add every new CJK character to `CHAR_INFO_MAP` in `src/data/charInfo.ts` (`char`, uppercase `hanViet`, `radical`, `components`, `mnemonicVi`). Run `npm.cmd run bundle:hanzi` to copy new stroke JSONs into `public/hanzi-data/`.
5. **UI Level Arrays**: Update hardcoded `[1, 2, 3, 4]` level pill arrays in `DashboardPage.tsx`, `VocabPage.tsx`, `ReadingLibrary.tsx`, `RadicalsPage.tsx`, `GrammarPage.tsx`, `WordPickerSidebar.tsx`, and `QuizSetup.tsx` (search workspace for `[1, 2, 3, 4]`).
6. **Validator**: Update `expectedCounts`, `expectedLessons`, and `[1, 2, 3, 4]` loops in `scripts/validate_data.mjs`, then run `node scripts/validate_data.mjs`.

### Playbook 2: Adding Daily-Life Themes & Words
1. Append to `DAILY_LIFE_WORDS` in `src/data/dailyLifeVocab.ts`:
   ```ts
   { id: 'life-121', hanzi: '...', pinyin: '...', meaningVi: '...', pos: 'Danh từ',
     level: 2, theme: 'food-drink', usageNoteVi: '...', example: { hanzi: '...', pinyin: '...', meaningVi: '...' } }
   ```
2. If adding a new theme: add its ID to `DailyLifeThemeId` (`src/types/index.ts`), append to `DAILY_LIFE_THEMES` (`src/data/dailyLifeVocab.ts`), map its Lucide `iconName` in `DAILY_THEME_ICONS` (`src/pages/VocabPage.tsx`), and add it to `validDailyThemes` in `scripts/validate_data.mjs`.
3. Add any new CJK characters to `CHAR_INFO_MAP` (`src/data/charInfo.ts`), update the expected count (`120`) in `scripts/validate_data.mjs`, and run `node scripts/validate_data.mjs` + `npm.cmd run bundle:hanzi`.

### Playbook 3: Adding Graded Short Reading Passages
1. Append a `ReadingPassage` (`id: "read-hsk{1..4}-{2-digit}"`) to `READING_PASSAGES` in `src/data/readingPassages.ts`:
   ```ts
   {
     id: 'read-hsk2-07', // or 'read-hsk30-2-20' with standard: '3.0' in src/data/readingHsk30_2.ts
     level: 2,
     category: 'Đời sống', // Đời sống | Ẩm thực | Hội thoại | Công sở | Du lịch | Văn hóa | Công nghệ | Sức khỏe | Giáo dục | Kinh doanh | Môi trường | Thể thao
     titleZh: '...', titlePinyin: '...', titleVi: '...', summaryVi: '...', estimatedMin: 2,
     sentences: [{ zh: '...', pinyin: '...', vi: '...' }],
     keyVocab: [{ hanzi: '...', pinyin: '...', meaningVi: '...', isDailyLife: true, wordId: 'life-001' }],
     questions: [{ questionVi: '...', options: ['A', 'B', 'C', 'D'], correctIndex: 0, explanationVi: '...' }],
   }
   ```
   - **Strict invariants**: `pinyin` has NO numeric tones; **every `keyVocab[i].hanzi` MUST appear as an exact substring** of `sentences.map(s => s.zh).join('')`; link `wordId` to an existing `hsk*`, `hsk30-*`, or `life-*` ID when present (enables 1-click mastery & "Tập viết" in `WordLookupCard`); every MCQ has exactly 4 `options` and `0 <= correctIndex <= 3`.
2. Add any new CJK chars in `keyVocab` to `CHAR_INFO_MAP`, update passage count expectations (`100` total: `24` HSK 2.0 + `76` HSK 3.0) in `scripts/validate_data.mjs`, and verify `ReadingLibrary.tsx` category pills include your category.

### Playbook 4: Adding Grammar, Sentence Orders, or Polyphone/Polysemy Notes
- **Grammar (`src/data/grammar.ts`)**: Append `GrammarPoint` (`id: "g-hsk{1..4}-{2-digit}"`):
  ```ts
  { id: 'g-hsk2-13', level: 2, lesson: 10, title: '...', pattern: '...',
    explanationVi: '...', notesVi: 'Lỗi hay gặp của người Việt...', examples: [{ hanzi: '...', pinyin: '...', meaningVi: '...' }] }
  ```
  Update expected counts (`48` / `12` per level) in `scripts/validate_data.mjs`.
- **Sentence Ordering (`src/data/sentenceOrders.ts`)**: Append `SentenceOrderItem` (`id: "so-hsk{1..4}-{2-digit}"`, 4–6 ordered `chunks`, `pinyin`, `meaningVi`, `grammarHintVi`). Attach final punctuation (`。`/`？`/`！`) consistently to the last chunk; update expected counts (`60` / `15` per level) in `scripts/validate_data.mjs`.
- **Special Notes (`src/data/specialNotes.ts`)**: Add entry keyed by `char` or `word` (`kind: 'polyphone' | 'polysemy' | 'both'`, `titleVi`, 2+ `readings: [{ pinyin, meaningVi, examples }]`, `tipVi`). `getSpecialNotesForWord(hanzi)` automatically surfaces it across Vocab, Radicals, Writing, and Reading!

### Playbook 5: Adding Real Audio (MP3 / OGG / WAV with Web Speech Fallback)
1. Place audio files under `public/audio/` (e.g. `public/audio/words/hsk1-001.mp3`, `public/audio/reading/read-hsk1-01-s0.mp3`). Vite copies `public/` into `dist/`, so Electron serves them at `app://xuehanzi/audio/...`.
2. Add MIME entries to `MIME_TYPES` in `electron/main.cjs`:
   ```js
   '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.m4a': 'audio/mp4',
   ```
3. Hook both playback points while keeping `window.speechSynthesis` as automatic fallback on 404/error:
   - Single words/examples: `src/utils/tts.ts` (`speakChinese(text, rate)` & `stopSpeaking()`) — play via a shared `HTMLAudioElement` (`audio.playbackRate = rate`), stop it inside `stopSpeaking()`, fall back to Web Speech on error.
   - Sequential reading player: `src/components/reading/readingHelpers.ts` (`speakSentenceTracked(text, rate, onEnd, onError)`) — bind `audio.onended` / `audio.onerror` identically so live sentence highlighting and speed control remain intact.

### Playbook 6: Adding a New Navigation Tab, Quiz Mode, or UI Theme (e.g. Dark Mode)
- **New Navigation Tab**: Add literal to `AppPage` (`src/types/index.ts`) → add item to `NAV_ITEMS` (`src/components/layout/Layout.tsx` and adjust mobile bottom bar `grid-cols-7` → `grid-cols-8` or horizontal scroll so icons never clip!) → create `src/pages/<Name>Page.tsx` → render in `src/App.tsx`.
- **New Quiz Mode**: Add literal to `QuizMode` (`src/types/index.ts`) → add metadata & question builder in `src/components/quiz/quizHelpers.ts` → add card in `QuizSetup.tsx` → build component in `src/components/quiz/` → wire in `QuizPage.tsx`, `QuizSummary.tsx`, and `QUIZ_MODE_LABELS` in `DashboardPage.tsx`.
- **UI Theme / Dark Mode**: Use CSS custom properties inside `src/index.css` (do NOT break `@theme` tokens `#FAF8F5`, `#1C1917`, `#C83E37`, `#15803D`, `#D97706` or `.font-kai` / `.font-xing-*`). Persist theme choice under a SEPARATE `localStorage` key (e.g. `'xuehanzi_theme_v1'`) so `xuehanzi_progress_v1` stays strictly learning data. Update `BrowserWindow.backgroundColor` in `electron/main.cjs` only if needed to avoid white flash.

### Playbook 7: Safely Extending `localStorage` Progress Schema (`StoredProgressData`)
Current persisted shape under `'xuehanzi_progress_v1'` (`src/store/useProgressStore.ts`):
```ts
interface StoredProgressData {
  version: 1;
  progress: Record<string, WordProgress>; // keyed by "hsk1-001".."hsk4-600", "hsk30-1-001".."hsk30-4-972" & "life-001".."life-120"
  quizHistory: QuizHistoryEntry[];        // capped at 100 newest
  studyDates: string[];                   // local "YYYY-MM-DD", capped at 365
  masteredGrammarIds: string[];           // e.g. ["g-hsk1-01"]
  readPassageIds: string[];               // e.g. ["read-hsk1-01"]
}
```
1. Keep `STORAGE_KEY = 'xuehanzi_progress_v1'` and `version: 1` unchanged.
2. Add any new field as optional/defaulted defensively in BOTH `createEmptyState()` AND `loadFromStorage()` (guarding with `Array.isArray(...)` or `typeof ... === 'object'`).
3. Expose clean getters/mutators on `ProgressStoreValue` and ALWAYS update through `commit((prev) => ({ ...prev, ... }))` so synchronous save + cross-tab `storage` sync + `lastSavedAt` indicator work automatically.

### Playbook 8: Versioning & Releasing a New `XueHanzi-Setup.exe` (Assisted NSIS + `app.asar` Hot-Update)
1. Bump `"version"` in `package.json` (e.g. `"1.2.1"`). Vite automatically injects `__APP_VERSION__` into `Layout.tsx` and `AboutLicenseModal.tsx`, `electron/main.cjs` passes `?v=${app.getVersion()}` to `electron/splash.html`, and `electron-builder` embeds it into installer metadata, `release/XueHanzi-Setup-v1.2.1.exe`, and `release/app-v1.2.1.asar`.
2. Close any running `XueHanzi.exe` window so Windows releases file locks during build/install.
3. Run `node scripts/validate_data.mjs` → `npm.cmd run electron:build` (outputs `release/XueHanzi-Setup-vX.Y.Z.exe` → copied to root `XueHanzi-Setup.exe`, plus `release/app-vX.Y.Z.asar` ~6.4 MB for in-app hot-updates).
4. Double-click `XueHanzi-Setup.exe` to run the interactive wizard with directory picker (or test silently via `Start-Process .\XueHanzi-Setup.exe -ArgumentList '/S' -Wait` → installs to `%LOCALAPPDATA%\Programs\xuehanzi\XueHanzi.exe`), updates Desktop & Start Menu shortcuts, and preserves `%APPDATA%\XueHanzi` (`deleteAppDataOnUninstall: false`).
5. **Publishing a GitHub Release (`vX.Y.Z` on `phucnv1206/xuehanzi`)**: Create a browser-friendly zip (`Compress-Archive release/XueHanzi-Setup-vX.Y.Z.exe release/XueHanzi-Setup-vX.Y.Z.zip -Force`) and upload ALL **3 assets** to the GitHub Release:
   - `app-vX.Y.Z.asar` (~6.4 MB — primary fast in-app hot-update via `original-fs` + PowerShell `.bak` rollback swap & auto-relaunch)
   - `XueHanzi-Setup-vX.Y.Z.exe` (full installer + automatic silent `/S /D=<installDir>` fallback when `resources/` is not writable)
   - `XueHanzi-Setup-vX.Y.Z.zip` (browser-friendly download for fresh installs)

---

## 6. Common Failure Modes & Troubleshooting

| Symptom | Root Cause | Fix |
| --- | --- | --- |
| Duplicate Khải thư SVGs in Writing/Quiz | React 19 StrictMode mounts `useEffect` twice | Always reset `container.innerHTML = ''` + guard async load with `let cancelled = false` cleanup. |
| `validate_data.mjs` fails to parse export | Data file uses helper function or non-literal export | Keep top-level data as `export const NAME: Type = [...]` (or `{...}`). |
| Installer build/install fails with `EBUSY` / lock | Existing `XueHanzi.exe` process is running | Close running XueHanzi window before `npm.cmd run electron:build` or running `XueHanzi-Setup.exe`. |
| Splash screen lingers or never closes | `mainWindow` failed to fire `ready-to-show` / `did-finish-load` | Keep `SPLASH_FALLBACK_MS` (8000ms) + `did-fail-load` fallback in `electron/main.cjs`; keep `electron/splash.html` 100% offline. |
| New character fails offline Khải thư | Missing JSON in `public/hanzi-data/` | Add char to `CHAR_INFO_MAP` (`src/data/charInfo.ts`) and run `npm.cmd run bundle:hanzi`. |
| Custom static asset (e.g. `.mp3`) fails in Electron | Missing extension in `MIME_TYPES` | Add extension + MIME type to `MIME_TYPES` in `electron/main.cjs`. |
| PowerShell blocks `npm` / `npx` scripts | Windows default `.ps1` ExecutionPolicy | Always invoke `npm.cmd` and `npx.cmd` instead of bare `npm` / `npx`. |

---

## 7. Mandatory Pre-Ship Verification Checklist

Before declaring any change complete, verify ALL of the following:
- [ ] `node scripts/validate_data.mjs` exits `0` with **0 errors** (100% CJK char coverage, valid IDs, pinyin, reading `keyVocab` substrings, questions).
- [ ] `npm.cmd run build` (`bundle:hanzi` + `tsc -b` + `vite build`) exits `0` with **0 TypeScript / Vite errors**.
- [ ] New/modified pages smoke-tested in browser or Electron with **0 console errors, 0 page exceptions, 0 failed network requests** (especially verifying `app://xuehanzi/hanzi-data/<char>.json` returns `200 OK` offline).
- [ ] `localStorage` persistence verified across reload/restart on `xuehanzi_progress_v1` (existing user data still loads without error).
- [ ] If shipping desktop app: `npm.cmd run electron:build` produces root `XueHanzi-Setup.exe`, installed `%LOCALAPPDATA%\Programs\xuehanzi\XueHanzi.exe` shows splash screen (`electron/splash.html`) → hands off cleanly to `app://xuehanzi/index.html`, version badge & `AboutLicenseModal` show the new version, Desktop/Start Menu shortcuts resolve, and `LICENSE` remains intact.
