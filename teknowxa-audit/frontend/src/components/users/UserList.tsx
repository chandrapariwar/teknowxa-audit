import React, { useState, useEffect } from 'react';
import api from '../../services/api';

interface User {
    id: string;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    department: string;
    jobTitle: string;
    roles: string[];
    isActive: boolean;
}

export const UserList: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        firstName: '',
        lastName: '',
        department: '',
        jobTitle: '',
        roles: ['ROLE_VIEWER']
    });

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await api.get('/users');
            setUsers(response.data.data || []);
        } catch (error) {
            console.error('Error fetching users:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/users', formData);
            setShowModal(false);
            fetchUsers();
            setFormData({
                username: '',
                email: '',
                password: '',
                firstName: '',
                lastName: '',
                department: '',
                jobTitle: '',
                roles: ['ROLE_VIEWER']
            });
        } catch (error: any) {
            alert('Error creating user: ' + error.response?.data?.message);
        }
    };

    const handleDelete = async (userId: string) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            try {
                await api.delete(`/users/${userId}`);
                fetchUsers();
            } catch (error) {
                alert('Error deleting user');
            }
        }
    };

    const availableRoles = ['ROLE_ADMIN', 'ROLE_MANAGER', 'ROLE_AUDITOR', 'ROLE_VIEWER'];

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
                >
                    + Add User
                </button>
            </div>

            {loading ? (
                <div className="text-center py-10">Loading...</div>
            ) : (
                <div className="bg-white rounded-lg shadow overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">User</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Department</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Role</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {users.map((user) => (
                                <tr key={user.id}>
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{user.username}</div>
                                        <div className="text-sm text-gray-500">{user.firstName} {user.lastName}</div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{user.email}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{user.department || '-'}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                                            {user.roles?.join(', ') || 'VIEWER'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs rounded-full ${user.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {user.isActive ? 'Active' : 'Inactive'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => handleDelete(user.id)}
                                            className="text-red-600 hover:text-red-800 text-sm"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md">
                        <h2 className="text-xl font-bold mb-4">Add New User</h2>
                        <form onSubmit={handleSubmit}>
                            <input type="text" placeholder="Username" className="w-full p-2 border rounded mb-3"
                                value={formData.username} onChange={(e) => setFormData({...formData, username: e.target.value})} required />
                            <input type="email" placeholder="Email" className="w-full p-2 border rounded mb-3"
                                value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                            <input type="password" placeholder="Password" className="w-full p-2 border rounded mb-3"
                                value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                            <input type="text" placeholder="First Name" className="w-full p-2 border rounded mb-3"
                                value={formData.firstName} onChange={(e) => setFormData({...formData, firstName: e.target.value})} />
                            <input type="text" placeholder="Last Name" className="w-full p-2 border rounded mb-3"
                                value={formData.lastName} onChange={(e) => setFormData({...formData, lastName: e.target.value})} />
                            <select className="w-full p-2 border rounded mb-3"
                                value={formData.roles[0]} onChange={(e) => setFormData({...formData, roles: [e.target.value]})}>
                                {availableRoles.map(role => <option key={role} value={role}>{role}</option>)}
                            </select>
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};