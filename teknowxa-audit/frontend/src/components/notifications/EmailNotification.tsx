// src/components/notifications/EmailNotification.tsx
import { useState } from 'react';
import { useNotification } from '../../contexts/NotificationContext';

export default function EmailNotification() {
  const { sendNotification, resetPasswordNotif } = useNotification();
  const [email, setEmail] = useState('');
  const [notificationData, setNotificationData] = useState({
    userId: '',
    title: '',
    message: '',
    type: 'info'
  });

  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    await resetPasswordNotif(email);
    setEmail('');
  };

  const handleSendAlert = async (e: React.FormEvent) => {
    e.preventDefault();
    // Fixed: sendNotification now only expects message and type (2 arguments)
    sendNotification(notificationData.message, notificationData.type);
    setNotificationData({ userId: '', title: '', message: '', type: 'info' });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Send Notification</h2>

        <form onSubmit={handleSendAlert} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">User ID</label>
            <input
              type="text"
              value={notificationData.userId}
              onChange={(e) => setNotificationData({...notificationData, userId: e.target.value})}
              className="w-full p-2 border rounded dark:bg-gray-700"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              value={notificationData.title}
              onChange={(e) => setNotificationData({...notificationData, title: e.target.value})}
              className="w-full p-2 border rounded dark:bg-gray-700"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea
              value={notificationData.message}
              onChange={(e) => setNotificationData({...notificationData, message: e.target.value})}
              className="w-full p-2 border rounded dark:bg-gray-700"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Type</label>
            <select
              value={notificationData.type}
              onChange={(e) => setNotificationData({...notificationData, type: e.target.value})}
              className="w-full p-2 border rounded dark:bg-gray-700"
            >
              <option value="info">Info</option>
              <option value="success">Success</option>
              <option value="warning">Warning</option>
              <option value="error">Error</option>
            </select>
          </div>

          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Send Notification
          </button>
        </form>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Password Reset</h2>

        <form onSubmit={handlePasswordReset} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2 border rounded dark:bg-gray-700"
              placeholder="user@example.com"
              required
            />
          </div>

          <button type="submit" className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600">
            Send Password Reset Email
          </button>
        </form>
      </div>
    </div>
  );
}