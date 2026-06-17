import React, { useState, useEffect } from 'react';
import webSocketService from '../services/websocket';

interface Notification {
  id: string;
  message: string;
  type: string;
  createdAt: Date;
}

const NotificationBell: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (user?.id) {
      webSocketService.connect(user.id, (notification: Notification) => {
        setNotifications(prev => [notification, ...prev]);
        setUnreadCount(prev => prev + 1);
      });
    }
  }, [user?.id]);

  return (
    <div className="relative">
      <button className="p-2 rounded-full hover:bg-gray-100">
        <span className="sr-only">Notifications</span>
        🔔
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
            {unreadCount}
          </span>
        )}
      </button>
    </div>
  );
};

export default NotificationBell;