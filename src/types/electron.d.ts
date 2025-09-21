export interface ElectronAPI {
  getAppVersion: () => Promise<string>;
  getPlatform: () => Promise<string>;
  
  // Menu event handlers
  onMenuNewChat: (callback: () => void) => void;
  onMenuSettings: (callback: () => void) => void;
  onMenuServerStatus: (callback: () => void) => void;
  onMenuReconnectServers: (callback: () => void) => void;
  onMenuViewLogs: (callback: () => void) => void;
  onMenuAbout: (callback: () => void) => void;
  
  // Cleanup
  removeAllListeners: (channel: string) => void;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}
