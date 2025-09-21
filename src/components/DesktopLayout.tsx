import React, { useState, useEffect } from 'react';
import { useMCP } from '../contexts/MCPContext';
import { useTheme } from '../contexts/ThemeContext';
import ChatInterface from './ChatInterface';
import Sidebar from './Sidebar';
import ConnectionStatus from './ConnectionStatus';

const DesktopLayout: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentView, setCurrentView] = useState<'chat' | 'settings' | 'servers' | 'about'>('chat');

  // Listen for Electron menu events
  useEffect(() => {
    const handleNewChat = () => {
      setCurrentView('chat');
    };

    const handleSettings = () => {
      setCurrentView('settings');
    };

    const handleServerStatus = () => {
      setCurrentView('servers');
    };

    const handleAbout = () => {
      setCurrentView('about');
    };

    window.addEventListener('electron-new-chat', handleNewChat);
    window.addEventListener('electron-settings', handleSettings);
    window.addEventListener('electron-server-status', handleServerStatus);
    window.addEventListener('electron-about', handleAbout);

    return () => {
      window.removeEventListener('electron-new-chat', handleNewChat);
      window.removeEventListener('electron-settings', handleSettings);
      window.removeEventListener('electron-server-status', handleServerStatus);
      window.removeEventListener('electron-about', handleAbout);
    };
  }, []);

  const renderMainContent = () => {
    switch (currentView) {
      case 'chat':
        return <ChatInterface />;
      case 'settings':
        return <SettingsView />;
      case 'servers':
        return <ServerStatusView />;
      case 'about':
        return <AboutView />;
      default:
        return <ChatInterface />;
    }
  };

  return (
    <div className="flex h-screen bg-white dark:bg-gray-900">
      {/* Sidebar */}
      <div className={`${sidebarCollapsed ? 'w-16' : 'w-80'} transition-all duration-300 bg-gray-50 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex-shrink-0`}>
        <Sidebar 
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          currentView={currentView}
          onViewChange={setCurrentView}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Connection Status Bar */}
        <ConnectionStatus />
        
        {/* Main Content */}
        <div className="flex-1 overflow-hidden">
          {renderMainContent()}
        </div>
      </div>
    </div>
  );
};

// Simple placeholder components for other views
const SettingsView: React.FC = () => {
  const { theme, setTheme } = useTheme();
  
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Settings</h1>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Theme
          </label>
          <select
            value={theme}
            onChange={(e) => setTheme(e.target.value as 'light' | 'dark' | 'system')}
            className="block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="system">System</option>
          </select>
        </div>
      </div>
    </div>
  );
};

const ServerStatusView: React.FC = () => {
  const { servers, totalServers, healthyServers, totalTools, isConnected } = useMCP();
  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Server Status</h1>
      
      {!isConnected ? (
        <div className="text-center py-12">
          <div className="text-gray-500 dark:text-gray-400">Not connected to MCP servers</div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="text-2xl font-bold text-gray-900 dark:text-white">{totalServers}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Servers</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="text-2xl font-bold text-green-600">{healthyServers}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Healthy Servers</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
              <div className="text-2xl font-bold text-blue-600">{totalTools}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Total Tools</div>
            </div>
          </div>

          {/* Server List */}
          <div className="space-y-2">
            {servers.map((server) => (
              <div key={server.name} className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      server.status === 'healthy' ? 'bg-green-500' : 
                      server.status === 'connecting' ? 'bg-yellow-500 animate-pulse' : 
                      'bg-red-500'
                    }`} />
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">{server.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{server.description}</div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {server.tools} tools
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const AboutView: React.FC = () => {
  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">About</h1>
      
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">MCP Desktop Client</h2>
          <p className="text-gray-600 dark:text-gray-400">Version 1.0.0</p>
        </div>
        
        <div className="prose dark:prose-invert">
          <p>
            A cross-platform desktop application for interacting with Model Context Protocol (MCP) servers.
            Built with React, Electron, and Tailwind CSS.
          </p>
          
          <h3>Features:</h3>
          <ul>
            <li>Real-time chat with MCP servers</li>
            <li>WebSocket connection management</li>
            <li>Multiple server support</li>
            <li>Dark/Light theme support</li>
            <li>Cross-platform desktop experience</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DesktopLayout;
