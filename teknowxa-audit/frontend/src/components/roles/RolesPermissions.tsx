import React, { useState, useEffect } from 'react';
import PermissionGuard from './PermissionGuard';
import api from '../../services/api';

interface User {
  id: string;
  username: string;
  email: string;
  roles: string[];
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions?: string[];
}

export default function RolesPermissions() {
  const [users, setUsers] = useState<User[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, rolesRes] = await Promise.all([
        api.get('/v1/users'),
        api.get('/v1/roles'),
      ]);
      setUsers(usersRes.data.data || usersRes.data || []);
      setRoles(rolesRes.data.data || rolesRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = async (userId: string, roleName: string) => {
    try {
      await api.post(`/v1/users/${userId}/roles`, { role: roleName });
      fetchData();
    } catch (error) {
      console.error('Error assigning role:', error);
    }
  };

  if (loading) {
    return <div className="p-6 text-center text-gray-500">Loading...</div>;
  }

  return (
    <PermissionGuard permission="manage_roles">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-white mb-6">Roles & Permissions Management</h1>

        {/* Users Table */}
        <div className="bg-gray-800 rounded-lg shadow overflow-hidden border border-gray-700 mb-8">
          <div className="px-6 py-4 border-b border-gray-700">
            <h2 className="text-lg font-semibold text-white">User Roles</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700">
                <tr>
                  <th className="p-3 text-left text-xs font-medium text-gray-300 uppercase">User</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-300 uppercase">Email</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-300 uppercase">Current Role</th>
                  <th className="p-3 text-left text-xs font-medium text-gray-300 uppercase">Change Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-700/50">
                    <td className="p-3 text-sm text-gray-200">{user.username}</td>
                    <td className="p-3 text-sm text-gray-400">{user.email}</td>
                    <td className="p-3">
                      <span className="px-2 py-1 text-xs rounded-full bg-blue-600/20 text-blue-400">
                        {user.roles?.join(', ') || 'VIEWER'}
                      </span>
                    </td>
                    <td className="p-3">
                      <select
                        onChange={(e) => handleRoleChange(user.id, e.target.value)}
                        className="px-2 py-1 text-sm bg-gray-700 text-gray-200 rounded border border-gray-600"
                        defaultValue=""
                      >
                        <option value="" disabled>Select Role</option>
                        {roles.map((role) => (
                          <option key={role.id} value={role.name}>
                            {role.name}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Roles & Permissions Matrix */}
        <div className="bg-gray-800 rounded-lg shadow overflow-hidden border border-gray-700">
          <div className="px-6 py-4 border-b border-gray-700">
            <h2 className="text-lg font-semibold text-white">Roles & Permissions Matrix</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-700">
                <tr>
                  <th className="p-3 text-left text-xs font-medium text-gray-300 uppercase">Permission</th>
                  {roles.map((role) => (
                    <th key={role.id} className="p-3 text-center text-xs font-medium text-gray-300 uppercase">
                      {role.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {[
                  'manage_users', 'manage_roles', 'manage_companies', 'manage_subscriptions',
                  'view_audit_logs', 'view_ai_analytics', 'manage_settings', 'view_reports'
                ].map((permission) => (
                  <tr key={permission} className="hover:bg-gray-700/50">
                    <td className="p-3 text-sm text-gray-300 font-mono">{permission}</td>
                    {roles.map((role) => (
                      <td key={role.id} className="p-3 text-center">
                        {role.permissions?.includes(permission) ? (
                          <span className="text-green-400 text-lg">✓</span>
                        ) : (
                          <span className="text-gray-600">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </PermissionGuard>
  );
}