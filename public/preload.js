const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // App info
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  getPlatform: () => ipcRenderer.invoke('get-platform'),

  // Menu events
  onMenuNewChat: (callback) => ipcRenderer.on('menu-new-chat', callback),
  onMenuSettings: (callback) => ipcRenderer.on('menu-settings', callback),
  onMenuServerStatus: (callback) => ipcRenderer.on('menu-server-status', callback),
  onMenuReconnectServers: (callback) => ipcRenderer.on('menu-reconnect-servers', callback),
  onMenuViewLogs: (callback) => ipcRenderer.on('menu-view-logs', callback),
  onMenuAbout: (callback) => ipcRenderer.on('menu-about', callback),

  // Remove listeners
  removeAllListeners: (channel) => ipcRenderer.removeAllListeners(channel),
});
