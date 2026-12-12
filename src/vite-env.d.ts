/// <reference types="vite/client" />

declare const __APP_VERSION__: string;

type UpdateStage = 'downloading' | 'applying' | 'restarting' | 'error';
type UpdateMode = 'asar' | 'installer';

interface UpdateCheckResult {
  status: 'available' | 'up-to-date' | 'error';
  currentVersion: string;
  latestVersion: string;
  releaseUrl: string;
  releaseNotes: string;
  downloadUrl: string;
  assetName: string;
  assetSize: number;
  asarUrl: string;
  asarName: string;
  asarSize?: number;
  canHotUpdate: boolean;
  error?: string;
}

interface UpdateProgressPayload {
  stage: UpdateStage;
  mode: UpdateMode;
  percent: number;
  transferred: number;
  total: number;
  message: string;
}

interface UpdateDownloadOptions {
  downloadUrl: string;
  assetName?: string;
  asarUrl?: string;
  asarName?: string;
  latestVersion?: string;
}

interface UpdateDownloadResult {
  ok: boolean;
  mode?: UpdateMode;
  filePath?: string;
  error?: string;
}

interface XueHanziUpdaterBridge {
  checkForUpdate: () => Promise<UpdateCheckResult>;
  downloadAndInstall: (
    options: UpdateDownloadOptions | string,
    legacyAssetName?: string,
  ) => Promise<UpdateDownloadResult>;
  onDownloadProgress: (
    callback: (payload: UpdateProgressPayload) => void,
  ) => () => void;
  openReleasesPage: (url?: string) => Promise<{ ok: boolean; url: string }>;
}

interface TtsSynthesizeResult {
  ok: boolean;
  mimeType?: string;
  data?: Uint8Array;
  error?: string;
}

interface XuehanziTtsBridge {
  synthesize: (text: string) => Promise<TtsSynthesizeResult>;
}

type DictTranslateDirection = 'zh-vi' | 'vi-zh';

interface DictHandwritingResult {
  ok: boolean;
  candidates: string[];
  error?: string;
}

interface DictTranslateResult {
  ok: boolean;
  translated: string;
  pinyin: string;
  error?: string;
}

interface XueHanziDictBridge {
  recognizeHandwriting: (
    ink: number[][][],
    width?: number,
    height?: number,
  ) => Promise<DictHandwritingResult>;
  translate: (
    text: string,
    direction: DictTranslateDirection,
  ) => Promise<DictTranslateResult>;
}

type TrayWordStatus = 'new' | 'learning' | 'mastered';

interface TrayDailyWordPayload {
  id: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  status: TrayWordStatus;
}

interface XuehanziTrayBridge {
  setEnabled: (enabled: boolean) => Promise<{ ok: boolean; enabled: boolean }>;
  syncDailyWords: (payload: {
    dateKey: string;
    words: TrayDailyWordPayload[];
  }) => Promise<{ ok: boolean }>;
  consumePendingToggles: () => Promise<Record<string, TrayWordStatus>>;
  onWordToggled: (
    callback: (payload: { id: string; status: TrayWordStatus }) => void,
  ) => () => void;
}

type SpeechModelId = 'sense-voice' | 'paraformer-zh';

interface SpeechModelInfo {
  id: SpeechModelId;
  name: string;
  sizeMB: number;
  description: string;
  installed: boolean;
}

interface SpeechStatusResult {
  engineInstalled: boolean;
  engineAccelerated?: boolean;
  engineVersion: string;
  installedModels: SpeechModelId[];
  downloading: boolean;
  transcribing: boolean;
  legacyCleanedMB?: number;
  models: SpeechModelInfo[];
}

interface SpeechSetupProgressPayload {
  stage:
    | 'downloading-engine'
    | 'extracting-engine'
    | 'downloading-model'
    | 'ready'
    | 'error';
  percent: number;
  transferred: number;
  total: number;
  message: string;
}

interface SpeechTranscribeProgressPayload {
  percent: number;
  message: string;
}

interface SpeechSegment {
  from: string;
  to: string;
  text: string;
}

interface SpeechTranscribeResult {
  ok: boolean;
  text: string;
  segments: SpeechSegment[];
  tokens?: string[];
  timestamps?: number[];
  durationMs?: number;
  error?: string;
}

interface XueHanziSpeechBridge {
  getStatus: () => Promise<SpeechStatusResult>;
  setup: (
    modelId?: SpeechModelId,
    options?: { upgradeEngine?: boolean },
  ) => Promise<{
    ok: boolean;
    modelId?: SpeechModelId;
    installedModels?: SpeechModelId[];
    error?: string;
  }>;
  deleteModel: (
    modelId: SpeechModelId,
  ) => Promise<{
    ok: boolean;
    installedModels?: SpeechModelId[];
    error?: string;
  }>;
  cancel: () => Promise<{ ok: boolean }>;
  transcribe: (
    wavBuffer: Uint8Array,
    modelId: SpeechModelId,
  ) => Promise<SpeechTranscribeResult>;
  onSetupProgress: (
    callback: (payload: SpeechSetupProgressPayload) => void,
  ) => () => void;
  onTranscribeProgress: (
    callback: (payload: SpeechTranscribeProgressPayload) => void,
  ) => () => void;
}

interface XueHanziMemoryBridge {
  trim: () => Promise<{ ok: boolean; throttled?: boolean }>;
}

interface XueHanziPlatformInfo {
  platform: string;
  arch: string;
  isMac: boolean;
  isWindows: boolean;
}

interface Window {
  xuehanziUpdater?: XueHanziUpdaterBridge;
  xuehanziTts?: XuehanziTtsBridge;
  xuehanziDict?: XueHanziDictBridge;
  xuehanziTray?: XuehanziTrayBridge;
  xuehanziSpeech?: XueHanziSpeechBridge;
  xuehanziMemory?: XueHanziMemoryBridge;
  xuehanziPlatform?: XueHanziPlatformInfo;
}
