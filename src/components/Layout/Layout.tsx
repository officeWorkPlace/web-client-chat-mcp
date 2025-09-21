import React, { useState } from 'react';
import { useMCP } from '../../contexts/MCPContext';
import { useTheme } from '../../contexts/ThemeContext';
import { 
  Bars3Icon, 
  XMarkIcon, 
  ServerIcon,
  WifiIcon,
  ExclamationTriangleIcon,
  MoonIcon,
  SunIcon,
  ComputerDesktopIcon
} from '@heroicons/react/24/outline';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isConnected, isConnecting, servers, totalTools, connectionError } = useMCP();
  const { theme, actualTheme, setTheme } = useTheme();

  const getConnectionStatus = () => {
    if (isConnecting) return { icon: 'connecting', text: 'Connecting...', color: 'text-yellow-500' };
    if (!isConnected) return { icon: 'offline', text: 'Offline', color: 'text-red-500' };
    if (connectionError) return { icon: 'error', text: 'Error', color: 'text-red-500' };
    return { icon: 'online', text: 'Connected', color: 'text-green-500' };
  };

  const status = getConnectionStatus();

  const toggleTheme = () => {
    const themes: Array<'light' | 'dark' | 'system'> = ['light', 'dark', 'system'];
    const currentIndex = themes.indexOf(theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme);
  };

  const getThemeIcon = () => {
    if (theme === 'system') return <ComputerDesktopIcon className="w-5 h-5" />;
    if (actualTheme === 'dark') return <MoonIcon className="w-5 h-5" />;
    return <SunIcon className="w-5 h-5" />;
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:inset-0
      `}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <ServerIcon className="w-8 h-8 text-mcp-500" />
            <span className="text-lg font-semibold text-gray-900 dark:text-white">
              MCP Desktop
            </span>
          </div>
          
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <XMarkIcon className="w-5 h-5" />
          </button>
        </div>

        {/* Connection Status */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            {status.icon === 'connecting' && <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />}
            {status.icon === 'offline' && <div className="w-2 h-2 bg-red-500 rounded-full" />}
            {status.icon === 'error' && <ExclamationTriangleIcon className="w-4 h-4 text-red-500" />}
            {status.icon === 'online' && <div className="w-2 h-2 bg-green-500 rounded-full" />}
            <span className={`text-sm font-medium ${status.color}`}>
              {status.text}
            </span>
          </div>
          
          {isConnected && (
            <div className="mt-2 text-xs text-gray-500 dark:text-gray-400">
              <div>{servers.length} servers • {totalTools} tools</div>
            </div>
          )}
        </div>

        {/* Server List */}
        <div className="flex-1 overflow-y-auto p-4">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
            Connected Servers
          </h3>
          
          {servers.length === 0 ? (
            <div className="text-sm text-gray-500 dark:text-gray-400 italic">
              No servers connected
            </div>
          ) : (
            <div className="space-y-2">
              {servers.map((server) => (
                <div
                  key={server.name}
                  className="flex items-center justify-between p-2 rounded-lg bg-gray-50 dark:bg-gray-700/50"
                >
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${
                      server.status === 'healthy' ? 'bg-green-500' : 
                      server.status === 'connecting' ? 'bg-yellow-500 animate-pulse' : 
                      'bg-red-500'
                    }`} />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {server.name}
                    </span>
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {server.tools} tools
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Theme Toggle */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Theme: {theme}
            </span>
            {getThemeIcon()}
          </button>
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0">
        {/* Top Bar */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Bars3Icon className="w-5 h-5" />
            </button>
            
            <div className="flex items-center space-x-2">
              <WifiIcon className={`w-5 h-5 ${status.color}`} />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                MCP Client
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
