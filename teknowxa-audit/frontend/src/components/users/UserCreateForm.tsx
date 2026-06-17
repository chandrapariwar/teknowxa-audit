import { useState } from 'react';
import { userAPI } from '../../services/api';

interface UserCreateFormProps {
  onSuccess?: (user: any) => void;
}

export default function UserCreateForm({ onSuccess }: UserCreateFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const newUser = await userAPI.create(formData);
      setFormData({ name: '', email: '', password: '', role: 'user' });
      onSuccess?.(newUser);
    } catch (err: any) {
      setError(err.message || 'User create nahi ho paya');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg">
      {error && <div className="text-red-500 text-sm">{error}</div>}

      <input
        type="text" placeholder="Name" value={formData.name}
        onChange={(e) => setFormData({...formData, name: e.target.value})}
        className="w-full p-2 border rounded" required
      />
      <input
        type="email" placeholder="Email" value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        className="w-full p-2 border rounded" required
      />
      <input
        type="password" placeholder="Password" value={formData.password}
        onChange={(e) => setFormData({...formData, password: e.target.value})}
        className="w-full p-2 border rounded" required
      />

      <button type="submit" disabled={loading} className="bg-blue-500 text-white p-2 rounded">
        {loading ? 'Creating...' : 'Create User'}
      </button>
    </form>
  );
}