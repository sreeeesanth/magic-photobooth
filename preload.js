const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  saveStrip: (dataUrl, filename) => ipcRenderer.invoke('save-strip', { dataUrl, filename }),
  getSaveDir: () => ipcRenderer.invoke('get-save-dir'),
  closeWindow: () => ipcRenderer.send('win-close'),
  minimizeWindow: () => ipcRenderer.send('win-minimize'),
  maximizeWindow: () => ipcRenderer.send('win-maximize'),
});
