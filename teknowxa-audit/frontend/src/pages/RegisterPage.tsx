import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/auth/register', formData);
      toast.success('Registration successful! Please login.');
      navigate('/login');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-96 border border-gray-700">
        <h1 className="text-2xl font-bold text-white text-center mb-6">Register</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Username" className="w-full p-3 mb-3 bg-gray-700 text-white rounded"
            value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} required />
          <input type="email" placeholder="Email" className="w-full p-3 mb-3 bg-gray-700 text-white rounded"
            value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
          <input type="text" placeholder="First Name" className="w-full p-3 mb-3 bg-gray-700 text-white rounded"
            value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
          <input type="text" placeholder="Last Name" className="w-full p-3 mb-3 bg-gray-700 text-white rounded"
            value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
          <input type="password" placeholder="Password" className="w-full p-3 mb-6 bg-gray-700 text-white rounded"
            value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
          <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700">
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="text-center text-gray-400 mt-4">
          Already have an account? <a href="/login" className="text-blue-400">Login</a>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;