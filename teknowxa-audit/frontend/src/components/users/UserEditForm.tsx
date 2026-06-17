import { useState, useEffect } from 'react';
import { userAPI } from '../../services/api';

interface UserEditFormProps {
  userId: string;
  onSuccess?: () => void;
}

export default function UserEditForm({ userId, onSuccess }: UserEditFormProps) {
  const [formData, setFormData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (userId) {
      loadUser();
    }
  }, [userId]);

  const loadUser = async () => {
    try {
      const user = await userAPI.getById(userId);
      setFormData(user);
    } catch (err) {
      setError('User load nahi ho paya');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await userAPI.update(userId, formData);
      onSuccess?.();
    } catch (err) {
      setError('Update failed');
    } finally {
      setLoading(false);
    }
  };

  if (!formData) return <div>Loading...</div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <div className="text-red-500">{error}</div>}
      <input 
        value={formData.name} 
        onChange={(e) => setFormData({...formData, name: e.target.value})}
        className="w-full p-2 border rounded"
      />
      <input 
        value={formData.email} 
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        className="w-full p-2 border rounded"
      />
      <button type="submit" disabled={loading} className="bg-blue-500 text-white p-2 rounded">
        {loading ? 'Updating...' : 'Update User'}
      </button>
    </form>
  );
}