const API_BASE = process.env.REACT_APP_API_URL;

export const emailService = {
  // Send password reset email
  sendPasswordReset: async (email) => {
    const response = await fetch(`${API_BASE}/api/notifications/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });
    if (!response.ok) throw new Error('Failed to send reset email');
    return response.json();
  },

  // Send email alert
  sendAlert: async (userId, title, message, type) => {
    const response = await fetch(`${API_BASE}/api/notifications/alert`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, title, message, type })
    });
    return response.json();
  },

  // Send bulk notification
  sendBulkNotification: async (userIds, title, message) => {
    const response = await fetch(`${API_BASE}/api/notifications/bulk`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userIds, title, message })
    });
    return response.json();
  },

  // Get notification history
  getNotifications: async (userId, page = 1) => {
    const response = await fetch(`${API_BASE}/api/notifications?userId=${userId}&page=${page}`);
    return response.json();
  },

  // Mark as read
  markAsRead: async (notificationId) => {
    const response = await fetch(`${API_BASE}/api/notifications/${notificationId}/read`, {
      method: 'PATCH'
    });
    return response.json();
  }
};