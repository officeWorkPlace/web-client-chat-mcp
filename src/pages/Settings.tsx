import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useMCP } from '../contexts/MCPContext';
import { 
  MoonIcon, 
  SunIcon, 
  ComputerDesktopIcon,
  ServerIcon,
  WifiIcon
} from '@heroicons/react/24/outline';

const Settings: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const { reconnect, resetConversation } = useMCP();

  const themeOptions = [
    { value: 'light', label: 'Light', icon: SunIcon },
    { value: 'dark', label: 'Dark', icon: MoonIcon },
    { value: 'system', label: 'System', icon: ComputerDesktopIcon },
  ] as const;

  const handleResetConversation = async () => {
    if (window.confirm('Are you sure you want to clear the conversation history?')) {
      await resetConversation();
    }
  };

  const handleReconnect = () => {
    if (window.confirm('Are you sure you want to reconnect to the MCP server?')) {
      reconnect();
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Configure your MCP Desktop client preferences
        </p>
      </div>

      <div className="space-y-6">
        {/* Appearance Settings */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Appearance</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Theme
              </label>
              <div className="grid grid-cols-3 gap-3">
                {themeOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.value}
                      onClick={() => setTheme(option.value)}
                      className={`
                        flex flex-col items-center p-4 rounded-lg border-2 transition-colors
                        ${theme === option.value
                          ? 'border-mcp-500 bg-mcp-50 dark:bg-mcp-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                        }
                      `}
                    >
                      <Icon className="w-6 h-6 mb-2 text-gray-700 dark:text-gray-300" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Connection Settings */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center">
              <ServerIcon className="w-5 h-5 mr-2" />
              MCP Server Connection
            </h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">WebSocket URL</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  ws://localhost:8765
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <WifiIcon className="w-5 h-5 text-green-500" />
                <span className="text-sm text-green-500 font-medium">Connected</span>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button
                onClick={handleReconnect}
                className="btn-secondary"
              >
                Reconnect to Server
              </button>
            </div>
          </div>
        </div>

        {/* Chat Settings */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Chat</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900 dark:text-white">Conversation History</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Clear your conversation history with the AI assistant
                </p>
              </div>
              <button
                onClick={handleResetConversation}
                className="btn-danger"
              >
                Clear History
              </button>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">About</h2>
          </div>
          
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <h3 className="font-medium text-gray-900 dark:text-white mb-1">Version</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">1.0.0</p>
              </div>
              
              <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <h3 className="font-medium text-gray-900 dark:text-white mb-1">Platform</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {typeof navigator !== 'undefined' ? navigator.platform : 'Desktop'}
                </p>
              </div>
            </div>
            
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <p>
                MCP Desktop Client - A cross-platform desktop application for interacting with 
                Model Context Protocol servers. Built with React, Electron, and Tailwind CSS.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
