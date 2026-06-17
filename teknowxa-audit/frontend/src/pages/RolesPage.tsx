import React, { useState, useEffect } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

interface Role {
    id: number;
    name: string;
    description: string;
    permissions: Permission[];
}

interface Permission {
    id: number;
    name: string;
    module: string;
    description: string;
}

const RolesPage: React.FC = () => {
    const [roles, setRoles] = useState<Role[]>([]);
    const [permissions, setPermissions] = useState<Permission[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [showPermModal, setShowPermModal] = useState(false);
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [formData, setFormData] = useState({
        name: '',
        description: ''
    });

    useEffect(() => {
        fetchRoles();
        fetchPermissions();
    }, []);

    const fetchRoles = async () => {
        try {
            const response = await api.get('/roles');
            setRoles(response.data.data || []);
        } catch (error) {
            console.error('Error fetching roles:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchPermissions = async () => {
        try {
            const response = await api.get('/permissions');
            setPermissions(response.data.data || []);
        } catch (error) {
            console.error('Error fetching permissions:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await api.post('/roles', formData);
            toast.success('Role created successfully');
            setShowModal(false);
            fetchRoles();
            setFormData({ name: '', description: '' });
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Error creating role');
        }
    };

    const handleDelete = async (roleId: number, roleName: string) => {
        if (roleName.startsWith('ROLE_')) {
            toast.error('Cannot delete system roles');
            return;
        }
        if (window.confirm('Are you sure you want to delete this role?')) {
            try {
                await api.delete(`/roles/${roleId}`);
                toast.success('Role deleted successfully');
                fetchRoles();
            } catch (error) {
                toast.error('Error deleting role');
            }
        }
    };

    const handleAssignPermission = async (roleId: number, permissionId: number) => {
        try {
            await api.post(`/roles/${roleId}/permissions/${permissionId}`);
            toast.success('Permission assigned successfully');
            fetchRoles();
            setShowPermModal(false);
        } catch (error) {
            toast.error('Error assigning permission');
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-200">Role Management</h1>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition"
                >
                    + Create Role
                </button>
            </div>

            {loading ? (
                <div className="text-center py-10 text-gray-400">Loading...</div>
            ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {roles.map((role) => (
                        <div key={role.id} className="bg-surface-800 rounded-lg shadow p-4 border border-surface-700">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-200">{role.name}</h3>
                                    <p className="text-gray-400 text-sm mt-1">{role.description || 'No description'}</p>
                                </div>
                                <button
                                    onClick={() => handleDelete(role.id, role.name)}
                                    className="text-red-400 hover:text-red-300 text-sm"
                                    disabled={role.name.startsWith('ROLE_')}
                                >
                                    Delete
                                </button>
                            </div>
                            <div className="mt-3">
                                <button
                                    onClick={() => {
                                        setSelectedRole(role);
                                        setShowPermModal(true);
                                    }}
                                    className="text-primary-400 hover:text-primary-300 text-sm"
                                >
                                    Manage Permissions ({role.permissions?.length || 0})
                                </button>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1">
                                {role.permissions?.slice(0, 3).map((perm) => (
                                    <span key={perm.id} className="px-2 py-0.5 text-xs rounded-full bg-surface-700 text-gray-300">
                                        {perm.name}
                                    </span>
                                ))}
                                {(role.permissions?.length || 0) > 3 && (
                                    <span className="px-2 py-0.5 text-xs rounded-full bg-surface-700 text-gray-300">
                                        +{role.permissions!.length - 3} more
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Create Role Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
                    <div className="bg-surface-800 rounded-lg p-6 w-full max-w-md border border-surface-700">
                        <h2 className="text-xl font-bold mb-4 text-gray-200">Create New Role</h2>
                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                placeholder="Role Name"
                                className="w-full p-2 border border-surface-700 rounded mb-3 bg-surface-900 text-gray-200"
                                value={formData.name}
                                onChange={(e) => setFormData({...formData, name: e.target.value})}
                                required
                            />
                            <textarea
                                placeholder="Description"
                                rows={3}
                                className="w-full p-2 border border-surface-700 rounded mb-3 bg-surface-900 text-gray-200"
                                value={formData.description}
                                onChange={(e) => setFormData({...formData, description: e.target.value})}
                            />
                            <div className="flex justify-end gap-2">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border border-surface-700 rounded">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded">Create</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Assign Permissions Modal */}
            {showPermModal && selectedRole && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
                    <div className="bg-surface-800 rounded-lg p-6 w-full max-w-lg border border-surface-700">
                        <h2 className="text-xl font-bold mb-4 text-gray-200">
                            Assign Permissions to {selectedRole.name}
                        </h2>
                        <div className="max-h-96 overflow-y-auto">
                            {permissions.map((perm) => {
                                const isAssigned = selectedRole.permissions?.some(p => p.id === perm.id);
                                return (
                                    <div key={perm.id} className="flex items-center justify-between p-2 hover:bg-surface-700 rounded">
                                        <div>
                                            <span className="text-gray-200">{perm.name}</span>
                                            <p className="text-xs text-gray-400">{perm.description}</p>
                                        </div>
                                        <button
                                            onClick={() => handleAssignPermission(selectedRole.id, perm.id)}
                                            disabled={isAssigned}
                                            className={`px-3 py-1 rounded text-sm ${
                                                isAssigned
                                                    ? 'bg-green-600/20 text-green-400 cursor-not-allowed'
                                                    : 'bg-primary-600 text-white hover:bg-primary-700'
                                            }`}
                                        >
                                            {isAssigned ? 'Assigned' : 'Assign'}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="mt-4 flex justify-end">
                            <button onClick={() => setShowPermModal(false)} className="px-4 py-2 border border-surface-700 rounded">Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RolesPage;