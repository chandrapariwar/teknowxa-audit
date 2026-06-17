import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, Eye, Search, X } from 'lucide-react';

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    department: '',
    jobTitle: ''
  });
  const [password, setPassword] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8080/api/v1/users');
      const data = await response.json();
      const usersArray = data?.data?.content || [];
      setUsers(usersArray);
    } catch (error) {
      console.error('Failed to fetch users:', error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddUser = async () => {
    if (!formData.username || !formData.email || !password) {
      alert('Please fill username, email and password');
      return;
    }

    try {
      const userToCreate = {
        username: formData.username,
        email: formData.email,
        password: password,
        firstName: formData.firstName || '',
        lastName: formData.lastName || '',
        phoneNumber: formData.phoneNumber || '',
        department: formData.department || '',
        jobTitle: formData.jobTitle || '',
        active: true,
        locked: false
      };

      const response = await fetch('http://localhost:8080/api/v1/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userToCreate)
      });

      const data = await response.json();

      if (response.ok || response.status === 201) {
        alert('User added successfully');
        setShowAddModal(false);
        resetForm();
        fetchUsers();
      } else {
        alert(data.message || data.error || 'Failed to add user');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to add user');
    }
  };

  const handleEditClick = (user: any) => {
    setEditingUser(user);
    setFormData({
      username: user.username || '',
      email: user.email || '',
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      phoneNumber: user.phoneNumber || '',
      department: user.department || '',
      jobTitle: user.jobTitle || ''
    });
    setPassword('');
    setShowEditModal(true);
  };

  const handleUpdateUser = async () => {
    if (!formData.username || !formData.email) {
      alert('Username and email are required');
      return;
    }

    try {
      const userToUpdate = {
        username: formData.username,
        email: formData.email,
        firstName: formData.firstName || '',
        lastName: formData.lastName || '',
        phoneNumber: formData.phoneNumber || '',
        department: formData.department || '',
        jobTitle: formData.jobTitle || '',
        active: editingUser.active,
        locked: editingUser.locked
      };

      console.log('Updating user:', userToUpdate);

      const response = await fetch(`http://localhost:8080/api/v1/users/${editingUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userToUpdate)
      });

      const data = await response.json();
      console.log('Update response:', data);

      if (response.ok) {
        alert('User updated successfully');
        setShowEditModal(false);
        setEditingUser(null);
        resetForm();
        fetchUsers();
      } else {
        alert(data.message || data.error || 'Failed to update user');
      }
    } catch (error) {
      console.error('Update failed:', error);
      alert('Failed to update user');
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this user?')) {
      try {
        const response = await fetch(`http://localhost:8080/api/v1/users/${id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          alert('User deleted successfully');
          fetchUsers();
        } else {
          const data = await response.json();
          alert(data.message || 'Failed to delete user');
        }
      } catch (error) {
        console.error('Delete failed:', error);
        alert('Failed to delete user');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      username: '',
      email: '',
      firstName: '',
      lastName: '',
      phoneNumber: '',
      department: '',
      jobTitle: ''
    });
    setPassword('');
  };

  const filteredUsers = users.filter(user =>
    (user.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     user.email?.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Users</h1>
          <p className="text-sm text-slate-400">Manage system users and permissions</p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowAddModal(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition"
        >
          <Plus className="w-4 h-4" /> Add User
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
        />
      </div>

      {/* Users Table */}
      <div className="bg-slate-800/40 rounded-xl border border-slate-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-800/80 border-b border-slate-700">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-slate-400">User</th>
              <th className="text-left p-4 text-sm font-medium text-slate-400">Email</th>
              <th className="text-left p-4 text-sm font-medium text-slate-400">Role</th>
              <th className="text-left p-4 text-sm font-medium text-slate-400">Status</th>
              <th className="text-left p-4 text-sm font-medium text-slate-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="text-center p-8 text-slate-400">Loading...</td></tr>
            ) : filteredUsers.length === 0 ? (
              <tr><td colSpan={5} className="text-center p-8 text-slate-400">No users found</td></tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-slate-700/50 hover:bg-slate-800/30 transition">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {user.firstName?.[0] || user.username?.[0] || user.email?.[0] || 'U'}
                      </div>
                      <span className="text-white">{user.firstName} {user.lastName} ({user.username})</span>
                    </div>
                  </td>
                  <td className="p-4 text-slate-300">{user.email}</td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded-full text-xs bg-blue-500/20 text-blue-400">
                      {user.roles?.join(', ') || 'USER'}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-1 rounded-full text-xs bg-green-500/20 text-green-400">
                      {user.active !== false ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button onClick={() => handleEditClick(user)} className="p-1 text-slate-400 hover:text-blue-400 transition">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(user.id)} className="p-1 text-slate-400 hover:text-red-400 transition">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Add User Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={() => setShowAddModal(false)}>
          <div className="bg-slate-800 rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">Add New User</h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              type="text"
              placeholder="Username *"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />

            <input
              type="email"
              placeholder="Email *"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />

            <input
              type="password"
              placeholder="Password *"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <input
              type="text"
              placeholder="First Name"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
            />

            <input
              type="text"
              placeholder="Last Name"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.lastName}
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
            />

            <input
              type="text"
              placeholder="Department"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.department}
              onChange={(e) => setFormData({...formData, department: e.target.value})}
            />

            <input
              type="text"
              placeholder="Job Title"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.jobTitle}
              onChange={(e) => setFormData({...formData, jobTitle: e.target.value})}
            />

            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-slate-700 rounded text-white">
                Cancel
              </button>
              <button onClick={handleAddUser} className="px-4 py-2 bg-blue-600 rounded text-white">
                Create User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit User Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={() => setShowEditModal(false)}>
          <div className="bg-slate-800 rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">Edit User</h2>
              <button onClick={() => setShowEditModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <input
              type="text"
              placeholder="Username *"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.username}
              onChange={(e) => setFormData({...formData, username: e.target.value})}
            />

            <input
              type="email"
              placeholder="Email *"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
            />

            <input
              type="text"
              placeholder="First Name"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.firstName}
              onChange={(e) => setFormData({...formData, firstName: e.target.value})}
            />

            <input
              type="text"
              placeholder="Last Name"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.lastName}
              onChange={(e) => setFormData({...formData, lastName: e.target.value})}
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.phoneNumber}
              onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
            />

            <input
              type="text"
              placeholder="Department"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.department}
              onChange={(e) => setFormData({...formData, department: e.target.value})}
            />

            <input
              type="text"
              placeholder="Job Title"
              className="w-full mb-3 p-2 rounded bg-slate-700 text-white"
              value={formData.jobTitle}
              onChange={(e) => setFormData({...formData, jobTitle: e.target.value})}
            />

            <div className="flex justify-end gap-2 mt-4">
              <button onClick={() => setShowEditModal(false)} className="px-4 py-2 bg-slate-700 rounded text-white">
                Cancel
              </button>
              <button onClick={handleUpdateUser} className="px-4 py-2 bg-blue-600 rounded text-white">
                Update User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}