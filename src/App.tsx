import React, { useState, useEffect } from 'react';
import { MCPProvider } from './contexts/MCPContext';
import { ChatProvider } from './contexts/ChatContext';
import { ThemeProvider } from './contexts/ThemeContext';
import DesktopLayout from './components/DesktopLayout';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

function App() {
  const [isElectron, setIsElectron] = useState(false);

  useEffect(() => {
    // Check if running in Electron
    setIsElectron(window.electronAPI !== undefined);
    
    // Set up Electron menu handlers if available
    if (window.electronAPI) {
      const handleNewChat = () => {
        // Trigger new chat action
        window.dispatchEvent(new CustomEvent('electron-new-chat'));
      };

      const handleSettings = () => {
        window.dispatchEvent(new CustomEvent('electron-settings'));
      };

      const handleServerStatus = () => {
        window.dispatchEvent(new CustomEvent('electron-server-status'));
      };

      const handleAbout = () => {
        window.dispatchEvent(new CustomEvent('electron-about'));
      };

      // Set up menu listeners
      window.electronAPI.onMenuNewChat(handleNewChat);
      window.electronAPI.onMenuSettings(handleSettings);
      window.electronAPI.onMenuServerStatus(handleServerStatus);
      window.electronAPI.onMenuAbout(handleAbout);

      // Cleanup on unmount
      return () => {
        window.electronAPI?.removeAllListeners('menu-new-chat');
        window.electronAPI?.removeAllListeners('menu-settings');
        window.electronAPI?.removeAllListeners('menu-server-status');
        window.electronAPI?.removeAllListeners('menu-about');
      };
    }
  }, []);

  return (
    <div className={`App ${isElectron ? 'electron' : 'web'} h-screen overflow-hidden`}>
      <ThemeProvider>
        <MCPProvider>
          <ChatProvider>
            <DesktopLayout />
            
            {/* Toast notifications */}
            <ToastContainer
              position="top-right"
              autoClose={5000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="colored"
            />
          </ChatProvider>
        </MCPProvider>
      </ThemeProvider>
    </div>
  );
}

export default App;
