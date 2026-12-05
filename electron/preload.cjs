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
