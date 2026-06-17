// src/hooks/useWebSocket.ts
import { useEffect, useState, useCallback } from 'react';
import webSocketService from '../services/websocket';

export const useWebSocket = (userId: string) => {
  const [lastMessage, setLastMessage] = useState<any>(null);
  const [isConnected, setIsConnected] = useState(false);

  const handleMessage = useCallback((data: any) => {
    setLastMessage(data);
    // Show toast notification
    if (data.severity === 'CRITICAL') {
      // You can integrate react-hot-toast here
      console.log('🔴 CRITICAL ALERT:', data);
    }
  }, []);

  useEffect(() => {
    if (userId) {
      webSocketService.connect(userId, handleMessage);

      const interval = setInterval(() => {
        setIsConnected(webSocketService.isConnected());
      }, 1000);

      return () => {
        clearInterval(interval);
        webSocketService.disconnect();
      };
    }
  }, [userId, handleMessage]);

  const sendEvent = useCallback((eventType: string, data: any) => {
    webSocketService.sendMessage('events', { eventType, data, timestamp: new Date() });
  }, []);

  return { lastMessage, isConnected, sendEvent };
};