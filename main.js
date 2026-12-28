'use strict';

const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const fs = require('fs/promises');
const path = require('path');

// Keep a global reference of the window object, if you don't, the window will
// be closed automatically when the JavaScript object is garbage collected.
let mainWindow = null;

ipcMain.handle('save-csv', async (event, { defaultPath, fileContent }) => {
  const { canceled, filePath } = await dialog.showSaveDialog(mainWindow, { defaultPath });
  if (canceled || !filePath) {
    return;
  }
  try {
    await fs.writeFile(filePath, fileContent, 'utf8');
  } catch (error) {
    dialog.showErrorBox('TimeTracker', error.message);
  }
});

const createWindow = () => {
  mainWindow = new BrowserWindow({
    width: 700,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // The database belongs to the file:// origin and the app name "time-tracker",
  // changing one of them means to start with an empty database.
  mainWindow.loadFile(path.join(__dirname, 'app.html'));

  // Open the DevTools.
  if (process.argv.includes('debug')) {
    mainWindow.webContents.openDevTools();
  }

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
};

// Quit when all windows are closed.
app.on('window-all-closed', () => {
  // On OS X it is common for applications and their menu bar
  // to stay active until the user quits explicitly with Cmd + Q
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// macOS: reopen the window when the dock icon is clicked
app.on('activate', () => {
  if (app.isReady() && !mainWindow) {
    createWindow();
  }
});

app.whenReady().then(createWindow);
