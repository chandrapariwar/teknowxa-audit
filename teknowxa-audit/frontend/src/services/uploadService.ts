const API_BASE = process.env.REACT_APP_API_URL;

export const uploadService = {
  // Upload single file
  uploadFile: async (file, type = 'document') => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);

    const response = await fetch(`${API_BASE}/api/upload/${type}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: formData
    });

    if (!response.ok) throw new Error('Upload failed');
    return response.json();
  },

  // Upload avatar with preview
  uploadAvatar: async (file) => {
    const formData = new FormData();
    formData.append('avatar', file);

    const response = await fetch(`${API_BASE}/api/upload/avatar`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      },
      body: formData
    });

    if (!response.ok) throw new Error('Avatar upload failed');
    return response.json();
  },

  // Get user files
  getUserFiles: async (userId) => {
    const response = await fetch(`${API_BASE}/api/upload/files?userId=${userId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return response.json();
  },

  // Delete file
  deleteFile: async (fileId) => {
    const response = await fetch(`${API_BASE}/api/upload/${fileId}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    return response.json();
  },

  // Download file
  downloadFile: async (fileId) => {
    const response = await fetch(`${API_BASE}/api/upload/download/${fileId}`, {
      headers: {
        'Authorization': `Bearer ${localStorage.getItem('token')}`
      }
    });
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileId;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
  }
};