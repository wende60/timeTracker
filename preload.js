'use strict';

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronApi', {
  saveCsv: data => ipcRenderer.invoke('save-csv', data)
});
