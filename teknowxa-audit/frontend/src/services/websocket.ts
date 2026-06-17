// src/services/websocket.ts
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

class WebSocketService {
  private client: Client | null = null;
  private messageCallbacks: ((data: any) => void)[] = [];

  connect(userId: string, onMessage: (data: any) => void) {
    this.messageCallbacks.push(onMessage);

    this.client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/ws'),
      debug: (str) => console.log('STOMP:', str),
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        console.log('✅ WebSocket Connected for user:', userId);

        // Subscribe to user-specific queue
        this.client?.subscribe(`/queue/notifications/${userId}`, (message) => {
          const data = JSON.parse(message.body);
          this.messageCallbacks.forEach(cb => cb(data));
        });

        // Subscribe to global topic
        this.client?.subscribe('/topic/security-alerts', (message) => {
          const data = JSON.parse(message.body);
          this.messageCallbacks.forEach(cb => cb({ global: true, ...data }));
        });
      },
      onStompError: (frame) => {
        console.error('STOMP Error:', frame);
      },
      onWebSocketError: (error) => {
        console.error('WebSocket Error:', error);
      }
    });

    this.client.activate();
  }

  sendMessage(destination: string, body: any) {
    if (this.client?.connected) {
      this.client.publish({
        destination: `/app/${destination}`,
        body: JSON.stringify(body)
      });
    } else {
      console.warn('WebSocket not connected');
    }
  }

  disconnect() {
    if (this.client) {
      this.client.deactivate();
      this.client = null;
    }
    this.messageCallbacks = [];
  }

  isConnected(): boolean {
    return this.client?.connected || false;
  }
}

const webSocketService = new WebSocketService();
export default webSocketService;