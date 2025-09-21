import React from 'react';
import { useChat } from '../contexts/ChatContext';
import { useMCP } from '../contexts/MCPContext';
import {
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
  ServerIcon,
  InformationCircleIcon,
  ChevronDoubleLeftIcon,
  ChevronDoubleRightIcon,
  PlusIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  currentView: 'chat' | 'settings' | 'servers' | 'about';
  onViewChange: (view: 'chat' | 'settings' | 'servers' | 'about') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle, currentView, onViewChange }) => {
  const { conversations, currentConversationId, createNewConversation, switchToConversation, deleteConversation } = useChat();
  const { isConnected, servers } = useMCP();

  const navigationItems = [
    { id: 'chat' as const, icon: ChatBubbleLeftRightIcon, label: 'Chat' },
    { id: 'servers' as const, icon: ServerIcon, label: 'Servers' },
    { id: 'settings' as const, icon: Cog6ToothIcon, label: 'Settings' },
    { id: 'about' as const, icon: InformationCircleIcon, label: 'About' }
  ];

  const handleNewChat = () => {
    createNewConversation();
    onViewChange('chat');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <ServerIcon className="w-6 h-6 text-blue-600" />
            <span className="font-semibold text-gray-900 dark:text-white">MCP Client</span>
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        >
          {collapsed ? (
            <ChevronDoubleRightIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          ) : (
            <ChevronDoubleLeftIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="space-y-1">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center ${collapsed ? 'justify-center px-2' : 'px-3'} py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                {!collapsed && <span className="ml-3 text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat History (only show if not collapsed and on chat view) */}
      {!collapsed && (
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white">Conversations</h3>
              <button
                onClick={handleNewChat}
                disabled={!isConnected}
                className="p-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
                title="New Chat"
              >
                <PlusIcon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            {!isConnected ? (
              <div className="text-xs text-gray-500 dark:text-gray-400 text-center py-4">
                Connect to MCP servers to start chatting
              </div>
            ) : conversations.length === 0 ? (
              <div className="text-xs text-gray-500 dark:text-gray-400 text-center py-4">
                No conversations yet
              </div>
            ) : (
              <div className="space-y-1 overflow-y-auto">
                {conversations.map((conv) => (
                  <div
                    key={conv.id}
                    className={`group flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                      currentConversationId === conv.id
                        ? 'bg-blue-100 dark:bg-blue-900/30'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                    onClick={() => {
                      switchToConversation(conv.id);
                      onViewChange('chat');
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {conv.title || 'New Chat'}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {conv.messages.length} messages
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteConversation(conv.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-all"
                    >
                      <TrashIcon className="w-3 h-3 text-red-500" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Connection Info */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
                <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
              </div>
              {isConnected && (
                <div>{servers.length} servers active</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;
