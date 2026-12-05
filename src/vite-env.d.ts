/// <reference types="vite/client" />

declare const __APP_VERSION__: string;

interface UpdateCheckResult {
  status: 'available' | 'up-to-date' | 'error';
  currentVersion: string;
  latestVersion: string;
  releaseUrl: string;
  releaseNotes: string;
  downloadUrl: string;
  assetName: string;
  assetSize: number;
  error?: string;
}

interface UpdateProgressPayload {
  percent: number;
  transferred: number;
  total: number;
}

interface UpdateDownloadResult {
  ok: boolean;
  filePath?: string;
  error?: string;
}

interface XueHanziUpdaterBridge {
  checkForUpdate: () => Promise<UpdateCheckResult>;
  downloadAndInstall: (
    downloadUrl: string,
    assetName?: string,
  ) => Promise<UpdateDownloadResult>;
  onDownloadProgress: (
    callback: (payload: UpdateProgressPayload) => void,
  ) => () => void;
  openReleasesPage: (url?: string) => Promise<{ ok: boolean; url: string }>;
}

interface Window {
  xuehanziUpdater?: XueHanziUpdaterBridge;
}
