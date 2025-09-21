import React, { useEffect, useState } from 'react';
import { ServerIcon, CodeBracketIcon, LinkIcon } from '@heroicons/react/24/outline';

const About: React.FC = () => {
  const [appVersion, setAppVersion] = useState('1.0.0');
  const [platform, setPlatform] = useState('Desktop');

  useEffect(() => {
    // Get app info from Electron if available
    if (window.electronAPI) {
      window.electronAPI.getAppVersion().then(setAppVersion).catch(() => {});
      window.electronAPI.getPlatform().then(setPlatform).catch(() => {});
    }
  }, []);

  const features = [
    {
      title: 'Multi-Server Support',
      description: 'Connect to multiple MCP servers simultaneously and manage them from a single interface.'
    },
    {
      title: 'AI-Powered Chat',
      description: 'Interactive chatbot interface with support for Anthropic Claude, OpenAI GPT, and Google Gemini.'
    },
    {
      title: 'Cross-Platform',
      description: 'Native desktop application that works on Windows, macOS, and Linux.'
    },
    {
      title: 'Real-Time Monitoring',
      description: 'Monitor server health, tool availability, and connection status in real-time.'
    },
    {
      title: 'Modern UI',
      description: 'Beautiful, responsive interface with dark mode support and customizable themes.'
    },
    {
      title: 'Production Ready',
      description: 'Comprehensive logging, error handling, and automatic reconnection capabilities.'
    }
  ];

  const technologies = [
    { name: 'React', description: 'Frontend library for building user interfaces' },
    { name: 'TypeScript', description: 'Type-safe JavaScript for better development experience' },
    { name: 'Electron', description: 'Cross-platform desktop application framework' },
    { name: 'Tailwind CSS', description: 'Utility-first CSS framework for styling' },
    { name: 'WebSocket', description: 'Real-time communication with MCP servers' },
    { name: 'Model Context Protocol', description: 'Standard for AI model-server communication' }
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-mcp-500 to-mcp-700 rounded-2xl flex items-center justify-center">
            <ServerIcon className="w-10 h-10 text-white" />
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          MCP Desktop Client
        </h1>
        
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-6 max-w-3xl mx-auto">
          A powerful, cross-platform desktop application for interacting with Model Context Protocol servers. 
          Built with modern web technologies and designed for professional use.
        </p>
        
        <div className="flex items-center justify-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
          <div className="flex items-center space-x-2">
            <span className="font-medium">Version:</span>
            <span>{appVersion}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-medium">Platform:</span>
            <span>{platform}</span>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Key Features
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="card">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Technology Stack */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Technology Stack
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {technologies.map((tech, index) => (
            <div key={index} className="flex items-start p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
              <CodeBracketIcon className="w-5 h-5 text-mcp-500 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-sm">
                  {tech.name}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  {tech.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture */}
      <div className="mb-16">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 text-center">
          Architecture
        </h2>
        
        <div className="card">
          <div className="text-center mb-6">
            <div className="inline-flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="px-4 py-2 bg-mcp-100 dark:bg-mcp-900/20 text-mcp-700 dark:text-mcp-300 rounded text-sm font-medium">
                Desktop UI
              </div>
              <div className="text-gray-400">↔</div>
              <div className="px-4 py-2 bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded text-sm font-medium">
                WebSocket
              </div>
              <div className="text-gray-400">↔</div>
              <div className="px-4 py-2 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded text-sm font-medium">
                MCP Client
              </div>
              <div className="text-gray-400">↔</div>
              <div className="px-4 py-2 bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300 rounded text-sm font-medium">
                MCP Servers
              </div>
            </div>
          </div>
          
          <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
            <p>
              <strong>Desktop UI:</strong> Modern React application running in Electron for native desktop experience
            </p>
            <p>
              <strong>WebSocket Layer:</strong> Real-time communication between the UI and MCP client
            </p>
            <p>
              <strong>MCP Client:</strong> Python-based client that manages connections to multiple MCP servers
            </p>
            <p>
              <strong>MCP Servers:</strong> Individual servers providing tools and capabilities (databases, APIs, etc.)
            </p>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
          Learn More
        </h2>
        
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="https://modelcontextprotocol.io"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-mcp-500 hover:bg-mcp-600 text-white rounded-lg transition-colors"
          >
            <LinkIcon className="w-4 h-4 mr-2" />
            Model Context Protocol
          </a>
          
          <a
            href="https://github.com/your-org/mcp-desktop-client"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 bg-gray-800 hover:bg-gray-900 dark:bg-gray-700 dark:hover:bg-gray-600 text-white rounded-lg transition-colors"
          >
            <CodeBracketIcon className="w-4 h-4 mr-2" />
            View on GitHub
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>
          Built with ❤️ using React, TypeScript, Electron, and Tailwind CSS
        </p>
        <p className="mt-2">
          © 2024 MCP Desktop Client. Licensed under MIT License.
        </p>
      </div>
    </div>
  );
};

export default About;
