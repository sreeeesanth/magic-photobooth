const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs   = require('fs');
const os   = require('os');

app.commandLine.appendSwitch('disable-features', 'DownloadBubble,DownloadBubbleV2');

const SAVE_DIR = path.join(os.homedir(), 'Pictures', 'MagicPhotobooth');

function ensureSaveDir() {
  if (!fs.existsSync(SAVE_DIR)) fs.mkdirSync(SAVE_DIR, { recursive: true });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1200, height: 820,
    minWidth: 900, minHeight: 700,
    backgroundColor: '#0a0808',
    frame: false,
    webPreferences: {
      nodeIntegration: true,        // renderer can use require('fs') directly
      contextIsolation: false,      // needed for nodeIntegration
      webSecurity: false,
    },
  });
  win.loadFile('index.html');

  // Intercept any accidental browser downloads too
  win.webContents.session.on('will-download', (event, item) => {
    ensureSaveDir();
    const p = path.join(SAVE_DIR, item.getFilename());
    item.setSavePath(p);
  });
}

app.whenReady().then(() => {
  ensureSaveDir();
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// Window controls via IPC (still works without contextIsolation)
ipcMain.on('win-close',    () => { const w = BrowserWindow.getFocusedWindow(); if(w) w.close(); });
ipcMain.on('win-minimize', () => { const w = BrowserWindow.getFocusedWindow(); if(w) w.minimize(); });
ipcMain.on('win-maximize', () => { const w = BrowserWindow.getFocusedWindow(); if(w) w.isMaximized() ? w.unmaximize() : w.maximize(); });
