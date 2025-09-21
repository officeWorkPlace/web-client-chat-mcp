import React from 'react';
import { useMCP } from '../contexts/MCPContext';
import { 
  WifiIcon, 
  ExclamationTriangleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

const ConnectionStatus: React.FC = () => {
  const { 
    isConnected, 
    isConnecting, 
    connectionError, 
    servers, 
    totalTools,
    reconnect 
  } = useMCP();

  if (isConnected) {
    return (
      <div className="bg-green-50 dark:bg-green-900/20 border-b border-green-200 dark:border-green-800 px-4 py-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <WifiIcon className="w-4 h-4 text-green-600" />
            <span className="text-sm text-green-800 dark:text-green-200">
              Connected to MCP servers
            </span>
            <span className="text-xs text-green-600 dark:text-green-400">
              {servers.length} servers • {totalTools} tools
            </span>
          </div>
          <button
            onClick={reconnect}
            className="text-xs text-green-700 dark:text-green-300 hover:text-green-800 dark:hover:text-green-200 flex items-center space-x-1"
          >
            <ArrowPathIcon className="w-3 h-3" />
            <span>Refresh</span>
          </button>
        </div>
      </div>
    );
  }

  if (isConnecting) {
    return (
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border-b border-yellow-200 dark:border-yellow-800 px-4 py-2">
        <div className="flex items-center space-x-2">
          <div className="animate-spin">
            <ArrowPathIcon className="w-4 h-4 text-yellow-600" />
          </div>
          <span className="text-sm text-yellow-800 dark:text-yellow-200">
            Connecting to MCP servers...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-red-50 dark:bg-red-900/20 border-b border-red-200 dark:border-red-800 px-4 py-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <ExclamationTriangleIcon className="w-4 h-4 text-red-600" />
          <span className="text-sm text-red-800 dark:text-red-200">
            Not connected to MCP servers
          </span>
          {connectionError && (
            <span className="text-xs text-red-600 dark:text-red-400">
              {connectionError}
            </span>
          )}
        </div>
        <button
          onClick={reconnect}
          className="text-xs text-red-700 dark:text-red-300 hover:text-red-800 dark:hover:text-red-200 flex items-center space-x-1"
        >
          <ArrowPathIcon className="w-3 h-3" />
          <span>Retry</span>
        </button>
      </div>
    </div>
  );
};

export default ConnectionStatus;
