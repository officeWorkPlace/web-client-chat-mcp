import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { toast } from 'react-toastify';

// WebSocket connection URL - can be configured
const WS_URL = process.env.REACT_APP_MCP_WS_URL || 'ws://localhost:8765';

// Types
export interface MCPServer {
  name: string;
  status: 'healthy' | 'unhealthy' | 'connecting';
  tools: number;
  uptime?: number;
  errors?: number;
  description?: string;
}

export interface MCPTool {
  name: string;
  description: string;
  server: string;
  input_schema?: any;
}

export interface MCPMessage {
  id: string;
  type: string;
  payload: any;
  timestamp: number;
}

export interface MCPContextType {
  // Connection state
  isConnected: boolean;
  isConnecting: boolean;
  connectionError: string | null;
  
  // Server info
  servers: MCPServer[];
  tools: MCPTool[];
  totalServers: number;
  healthyServers: number;
  totalTools: number;
  
  // Methods
  sendMessage: (type: string, payload: any) => Promise<any>;
  sendQuery: (query: string) => Promise<string>;
  getServerInfo: () => Promise<void>;
  healthCheck: () => Promise<void>;
  resetConversation: () => Promise<void>;
  reconnect: () => void;
  disconnect: () => void;
}

const MCPContext = createContext<MCPContextType | undefined>(undefined);

export const useMCP = () => {
  const context = useContext(MCPContext);
  if (!context) {
    throw new Error('useMCP must be used within an MCPProvider');
  }
  return context;
};

export const MCPProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Connection state
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);
  
  // Server state
  const [servers, setServers] = useState<MCPServer[]>([]);
  const [tools, setTools] = useState<MCPTool[]>([]);
  const [totalServers, setTotalServers] = useState(0);
  const [healthyServers, setHealthyServers] = useState(0);
  const [totalTools, setTotalTools] = useState(0);
  
  // WebSocket and message handling
  const wsRef = useRef<WebSocket | null>(null);
  const messageCallbacksRef = useRef<Map<string, (response: any) => void>>(new Map());
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 5;

  // Generate unique message ID
  const generateMessageId = useCallback(() => {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }, []);

  // Send message via WebSocket
  const sendMessage = useCallback((type: string, payload: any): Promise<any> => {
    return new Promise((resolve, reject) => {
      if (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN) {
        reject(new Error('WebSocket not connected'));
        return;
      }

      const messageId = generateMessageId();
      const message: MCPMessage = {
        id: messageId,
        type,
        payload,
        timestamp: Date.now()
      };

      // Store callback for response
      messageCallbacksRef.current.set(messageId, (response) => {
        if (response.type === 'error') {
          reject(new Error(response.payload.error));
        } else {
          resolve(response.payload);
        }
      });

      // Send message
      try {
        wsRef.current.send(JSON.stringify(message));
        
        // Set timeout for response
        setTimeout(() => {
          if (messageCallbacksRef.current.has(messageId)) {
            messageCallbacksRef.current.delete(messageId);
            reject(new Error('Message timeout'));
          }
        }, 30000); // 30 second timeout
        
      } catch (error) {
        messageCallbacksRef.current.delete(messageId);
        reject(error);
      }
    });
  }, [generateMessageId]);

  // Send query to AI
  const sendQuery = useCallback(async (query: string): Promise<string> => {
    try {
      const response = await sendMessage('query', { query });
      return response.response;
    } catch (error) {
      console.error('Query failed:', error);
      throw error;
    }
  }, [sendMessage]);

  // Get server info
  const getServerInfo = useCallback(async () => {
    try {
      const info = await sendMessage('get_server_info', {});
      
      // Update server state
      const serverList: MCPServer[] = info.connected_servers.map((name: string) => ({
        name,
        status: 'healthy' as const,
        tools: info.available_tools.filter((tool: MCPTool) => tool.server === name).length,
        description: `MCP Server: ${name}`
      }));
      
      setServers(serverList);
      setTools(info.available_tools);
      setTotalServers(info.total_servers);
      setTotalTools(info.total_tools);
      
    } catch (error) {
      console.error('Failed to get server info:', error);
      toast.error('Failed to get server information');
    }
  }, [sendMessage]);

  // Health check
  const healthCheck = useCallback(async () => {
    try {
      const health = await sendMessage('health_check', {});
      
      // Update server health status
      const updatedServers = servers.map(server => {
        const serverHealth = health.servers[server.name];
        const status: 'healthy' | 'unhealthy' | 'connecting' = 
          serverHealth?.status === 'healthy' ? 'healthy' : 'unhealthy';
        return {
          ...server,
          status,
          uptime: serverHealth?.uptime,
          errors: serverHealth?.errors
        };
      });
      
      setServers(updatedServers);
      setHealthyServers(health.healthy_servers);
      
    } catch (error) {
      console.error('Health check failed:', error);
      toast.error('Health check failed');
    }
  }, [sendMessage, servers]);

  // Reset conversation
  const resetConversation = useCallback(async () => {
    try {
      await sendMessage('reset_conversation', {});
      toast.success('Conversation history cleared');
    } catch (error) {
      console.error('Failed to reset conversation:', error);
      toast.error('Failed to reset conversation');
    }
  }, [sendMessage]);

  // Handle incoming WebSocket messages
  const handleMessage = useCallback((event: MessageEvent) => {
    try {
      const message: MCPMessage = JSON.parse(event.data);
      
      // Handle response messages
      if (messageCallbacksRef.current.has(message.id)) {
        const callback = messageCallbacksRef.current.get(message.id);
        messageCallbacksRef.current.delete(message.id);
        callback?.(message);
        return;
      }
      
      // Handle broadcast messages
      switch (message.type) {
        case 'server_info':
          // Handle initial server info
          const info = message.payload;
          const serverList: MCPServer[] = info.connected_servers.map((name: string) => ({
            name,
            status: 'healthy' as const,
            tools: info.available_tools.filter((tool: MCPTool) => tool.server === name).length,
            description: `MCP Server: ${name}`
          }));
          
          setServers(serverList);
          setTools(info.available_tools);
          setTotalServers(info.total_servers);
          setTotalTools(info.total_tools);
          setHealthyServers(info.total_servers);
          break;
          
        case 'server_status_update':
          // Handle server status updates
          console.log('Server status update:', message.payload);
          break;
          
        default:
          console.log('Unhandled message type:', message.type);
      }
    } catch (error) {
      console.error('Failed to parse WebSocket message:', error);
    }
  }, []);

  // Connect to WebSocket
  const connect = useCallback(() => {
    if (isConnecting || isConnected) return;
    
    setIsConnecting(true);
    setConnectionError(null);
    
    try {
      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;
      
      ws.onopen = () => {
        setIsConnected(true);
        setIsConnecting(false);
        setConnectionError(null);
        reconnectAttempts.current = 0;
        toast.success('Connected to MCP server');
        
        // Get initial server info
        setTimeout(() => getServerInfo(), 100);
      };
      
      ws.onmessage = handleMessage;
      
      ws.onclose = (event) => {
        setIsConnected(false);
        setIsConnecting(false);
        
        if (!event.wasClean) {
          setConnectionError('Connection lost');
          
          // Auto-reconnect
          if (reconnectAttempts.current < maxReconnectAttempts) {
            const delay = Math.min(1000 * Math.pow(2, reconnectAttempts.current), 10000);
            reconnectTimeoutRef.current = setTimeout(() => {
              reconnectAttempts.current++;
              toast.info(`Reconnecting... (attempt ${reconnectAttempts.current})`);
              connect();
            }, delay);
          } else {
            toast.error('Connection failed after multiple attempts');
          }
        }
      };
      
      ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        setConnectionError('Connection error');
        setIsConnecting(false);
      };
      
    } catch (error) {
      console.error('Failed to create WebSocket:', error);
      setConnectionError('Failed to connect');
      setIsConnecting(false);
    }
  }, [isConnecting, isConnected, handleMessage, getServerInfo]);

  // Disconnect
  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = null;
    }
    
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    
    setIsConnected(false);
    setIsConnecting(false);
    setConnectionError(null);
    messageCallbacksRef.current.clear();
  }, []);

  // Reconnect
  const reconnect = useCallback(() => {
    disconnect();
    setTimeout(() => connect(), 1000);
  }, [disconnect, connect]);

  // Initialize connection on mount
  useEffect(() => {
    connect();
    
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  const contextValue: MCPContextType = {
    // Connection state
    isConnected,
    isConnecting,
    connectionError,
    
    // Server info
    servers,
    tools,
    totalServers,
    healthyServers,
    totalTools,
    
    // Methods
    sendMessage,
    sendQuery,
    getServerInfo,
    healthCheck,
    resetConversation,
    reconnect,
    disconnect
  };

  return (
    <MCPContext.Provider value={contextValue}>
      {children}
    </MCPContext.Provider>
  );
};
