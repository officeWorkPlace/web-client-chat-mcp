import React, { createContext, useContext, useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';

// Types
export interface ChatMessage {
  id: string;
  type: 'user' | 'assistant' | 'system' | 'error';
  content: string;
  timestamp: number;
  isProcessing?: boolean;
}

export interface Conversation {
  id: string;
  title?: string;
  messages: ChatMessage[];
  createdAt: number;
  updatedAt: number;
}

export interface ChatContextType {
  // Conversations
  conversations: Conversation[];
  currentConversation: Conversation | null;
  currentConversationId: string | null;
  
  // Methods
  sendMessage: (content: string, type?: 'user' | 'assistant' | 'system' | 'error') => void;
  clearMessages: () => void;
  createNewConversation: () => string;
  switchToConversation: (conversationId: string) => void;
  deleteConversation: (conversationId: string) => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
};

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);
  

  // Get current conversation
  const currentConversation = conversations.find(conv => conv.id === currentConversationId) || null;

  // Create new conversation
  const createNewConversation = useCallback(() => {
    const newConversation: Conversation = {
      id: uuidv4(),
      title: 'New Chat',
      messages: [
        {
          id: uuidv4(),
          type: 'system',
          content: 'Hello! I\'m your MCP assistant. I can help you interact with your MCP servers. What would you like to know?',
          timestamp: Date.now()
        }
      ],
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    
    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
    return newConversation.id;
  }, []);

  // Switch to conversation
  const switchToConversation = useCallback((conversationId: string) => {
    setCurrentConversationId(conversationId);
  }, []);

  // Delete conversation
  const deleteConversation = useCallback((conversationId: string) => {
    setConversations(prev => prev.filter(conv => conv.id !== conversationId));
    if (currentConversationId === conversationId) {
      const remaining = conversations.filter(conv => conv.id !== conversationId);
      setCurrentConversationId(remaining.length > 0 ? remaining[0].id : null);
    }
  }, [currentConversationId, conversations]);

  // Send a message
  const sendMessage = useCallback((content: string, type: 'user' | 'assistant' | 'system' | 'error' = 'user') => {
    if (!content.trim()) return;

    // Create new conversation if none exists
    let targetConversationId = currentConversationId;
    if (!targetConversationId) {
      targetConversationId = createNewConversation();
    }

    const newMessage: ChatMessage = {
      id: uuidv4(),
      type,
      content: content.trim(),
      timestamp: Date.now()
    };

    setConversations(prev => prev.map(conv => {
      if (conv.id === targetConversationId) {
        const updatedMessages = [...conv.messages, newMessage];
        return {
          ...conv,
          messages: updatedMessages,
          updatedAt: Date.now(),
          title: conv.messages.length === 1 && type === 'user' 
            ? content.trim().slice(0, 50) + (content.length > 50 ? '...' : '')
            : conv.title
        };
      }
      return conv;
    }));
  }, [currentConversationId, createNewConversation]);

  // Clear current conversation messages
  const clearMessages = useCallback(() => {
    if (!currentConversationId) return;
    
    setConversations(prev => prev.map(conv => {
      if (conv.id === currentConversationId) {
        return {
          ...conv,
          messages: [{
            id: uuidv4(),
            type: 'system',
            content: 'Chat cleared. How can I help you?',
            timestamp: Date.now()
          }],
          updatedAt: Date.now()
        };
      }
      return conv;
    }));
  }, [currentConversationId]);

  // Create initial conversation if none exists
  React.useEffect(() => {
    if (conversations.length === 0) {
      createNewConversation();
    }
  }, [conversations.length, createNewConversation]);

  const contextValue: ChatContextType = {
    conversations,
    currentConversation,
    currentConversationId,
    sendMessage,
    clearMessages,
    createNewConversation,
    switchToConversation,
    deleteConversation
  };

  return (
    <ChatContext.Provider value={contextValue}>
      {children}
    </ChatContext.Provider>
  );
};
