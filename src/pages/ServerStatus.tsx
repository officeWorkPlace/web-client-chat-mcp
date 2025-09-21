import React, { useEffect } from 'react';
import { useMCP } from '../contexts/MCPContext';
import { 
  ServerIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  WrenchScrewdriverIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const ServerStatus: React.FC = () => {
  const { 
    servers, 
    tools, 
    totalServers, 
    healthyServers, 
    totalTools,
    isConnected,
    isConnecting,
    connectionError,
    healthCheck,
    getServerInfo 
  } = useMCP();

  // Refresh server info when component mounts
  useEffect(() => {
    if (isConnected) {
      getServerInfo();
      healthCheck();
    }
  }, [isConnected, getServerInfo, healthCheck]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case 'connecting':
        return <ClockIcon className="w-5 h-5 text-yellow-500 animate-pulse" />;
      case 'unhealthy':
      default:
        return <XCircleIcon className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'text-green-500 bg-green-50 dark:bg-green-900/20';
      case 'connecting':
        return 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
      case 'unhealthy':
      default:
        return 'text-red-500 bg-red-50 dark:bg-red-900/20';
    }
  };

  if (!isConnected) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <div className="text-center py-12">
          <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-yellow-500" />
          <h2 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">
            Not Connected
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {isConnecting ? 'Connecting to MCP server...' : 'Unable to connect to MCP server'}
          </p>
          {connectionError && (
            <p className="mt-2 text-sm text-red-500">
              Error: {connectionError}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Server Status</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor the health and status of your connected MCP servers
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="card">
          <div className="flex items-center">
            <ServerIcon className="w-8 h-8 text-mcp-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Servers</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalServers}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <CheckCircleIcon className="w-8 h-8 text-green-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Healthy</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{healthyServers}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <WrenchScrewdriverIcon className="w-8 h-8 text-blue-500" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Tools</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalTools}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-mcp-500 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">
                {totalServers > 0 ? Math.round((healthyServers / totalServers) * 100) : 0}%
              </span>
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">Health Score</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {totalServers > 0 ? `${Math.round((healthyServers / totalServers) * 100)}%` : 'N/A'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Servers List */}
      <div className="card mb-8">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Connected Servers</h2>
            <button
              onClick={healthCheck}
              className="btn-secondary"
            >
              Refresh Status
            </button>
          </div>
        </div>

        {servers.length === 0 ? (
          <div className="text-center py-12">
            <ServerIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">No servers</h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              No MCP servers are currently connected
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Server
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Tools
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Uptime
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Errors
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                {servers.map((server) => (
                  <tr key={server.name}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <ServerIcon className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {server.name}
                          </div>
                          {server.description && (
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {server.description}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getStatusIcon(server.status)}
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(server.status)}`}>
                          {server.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {server.tools}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {server.uptime ? `${Math.round(server.uptime)}s` : 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {server.errors || 0}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Available Tools */}
      {tools.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Available Tools</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tools.map((tool) => (
              <div key={`${tool.server}-${tool.name}`} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900 dark:text-white">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Server: {tool.server}
                    </p>
                    {tool.description && (
                      <p className="text-xs text-gray-600 dark:text-gray-300 mt-2 line-clamp-2">
                        {tool.description}
                      </p>
                    )}
                  </div>
                  <WrenchScrewdriverIcon className="w-4 h-4 text-gray-400 ml-2 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ServerStatus;
