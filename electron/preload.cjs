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
