const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('xuehanziUpdater', {
  checkForUpdate: () => ipcRenderer.invoke('updater:check'),
  downloadAndInstall: (optionsOrUrl, legacyAssetName) => {
    const payload =
      typeof optionsOrUrl === 'string'
        ? { downloadUrl: optionsOrUrl, assetName: legacyAssetName }
        : optionsOrUrl || {};
    return ipcRenderer.invoke('updater:download-and-install', payload);
  },
  onDownloadProgress: (callback) => {
    if (typeof callback !== 'function') {
      return () => {};
    }
    const handler = (_event, payload) => {
      callback(payload);
    };
    ipcRenderer.on('updater:progress', handler);
    return () => {
      ipcRenderer.removeListener('updater:progress', handler);
    };
  },
  openReleasesPage: (url) => ipcRenderer.invoke('updater:open-releases', url),
});

contextBridge.exposeInMainWorld('xuehanziTts', {
  synthesize: (text) => ipcRenderer.invoke('tts:synthesize', text),
});

contextBridge.exposeInMainWorld('xuehanziDict', {
  recognizeHandwriting: (ink, width, height) =>
    ipcRenderer.invoke('dict:handwriting', { ink, width, height }),
  translate: (text, direction) =>
    ipcRenderer.invoke('dict:translate', { text, direction }),
});

contextBridge.exposeInMainWorld('xuehanziTray', {
  setEnabled: (enabled) =>
    ipcRenderer.invoke('tray:set-enabled', Boolean(enabled)),
  syncDailyWords: (payload) =>
    ipcRenderer.invoke('tray:sync-daily-words', payload),
  consumePendingToggles: () =>
    ipcRenderer.invoke('tray:consume-pending-toggles'),
  onWordToggled: (callback) => {
    if (typeof callback !== 'function') {
      return () => {};
    }
    const handler = (_event, payload) => {
      callback(payload);
    };
    ipcRenderer.on('tray:word-toggled', handler);
    return () => {
      ipcRenderer.removeListener('tray:word-toggled', handler);
    };
  },
});

contextBridge.exposeInMainWorld('xuehanziSpeech', {
  getStatus: () => ipcRenderer.invoke('speech:status'),
  setup: (modelId, options) =>
    ipcRenderer.invoke('speech:setup', {
      modelId: modelId || undefined,
      upgradeEngine: Boolean(options && options.upgradeEngine),
    }),
  deleteModel: (modelId) =>
    ipcRenderer.invoke('speech:delete-model', { modelId }),
  cancel: () => ipcRenderer.invoke('speech:cancel'),
  transcribe: (wavBuffer, modelId) =>
    ipcRenderer.invoke('speech:transcribe', { wavBuffer, modelId }),
  onSetupProgress: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, payload) => callback(payload);
    ipcRenderer.on('speech:setup-progress', handler);
    return () => {
      ipcRenderer.removeListener('speech:setup-progress', handler);
    };
  },
  onTranscribeProgress: (callback) => {
    if (typeof callback !== 'function') return () => {};
    const handler = (_event, payload) => callback(payload);
    ipcRenderer.on('speech:transcribe-progress', handler);
    return () => {
      ipcRenderer.removeListener('speech:transcribe-progress', handler);
    };
  },
});

contextBridge.exposeInMainWorld('xuehanziMemory', {
  trim: () => ipcRenderer.invoke('memory:trim'),
});

contextBridge.exposeInMainWorld('xuehanziPlatform', {
  platform: process.platform,
  arch: process.arch,
  isMac: process.platform === 'darwin',
  isWindows: process.platform === 'win32',
});
