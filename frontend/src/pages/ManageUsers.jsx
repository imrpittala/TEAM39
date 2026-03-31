import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { users as usersApi, auth as authApi } from '../services/api';
import { UserCog, Plus, Trash2, Shield, Save, X, Users, AlertCircle } from 'lucide-react';

export default function ManageUsers() {
  const { isAdmin } = useAuth();
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'faculty', department: '' });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (isAdmin) loadUsers();
  }, [isAdmin]);

  const loadUsers = async () => {
    try {
      const data = await usersApi.list();
      setUsersList(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setCreating(true);
    try {
      await authApi.register(formData);
      setShowForm(false);
      setFormData({ name: '', email: '', password: '', role: 'faculty', department: '' });
      loadUsers();
    } catch (err) {
      alert(err.message);
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this user?')) return;
    try {
      await usersApi.delete(id);
      loadUsers();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRoleChange = async (id, role) => {
    try {
      await usersApi.update(id, { role });
      loadUsers();
    } catch (err) {
      alert(err.message);
    }
  };

  if (!isAdmin) {
    return (
      <div className="text-center py-16">
        <AlertCircle size={48} className="text-red-400 mx-auto mb-4" />
        <p className="text-surface-400 font-medium">Admin access required</p>
      </div>
    );
  }

  const roleBadges = {
    admin: 'bg-red-500/10 text-red-400 border-red-500/20',
    coordinator: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    faculty: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <UserCog size={24} className="text-brand-400" />
            Manage Users
          </h1>
          <p className="text-surface-500 text-sm mt-1">{usersList.length} registered users</p>
        </div>
        <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2" id="btn-add-user">
          <Plus size={18} />
          Add User
        </button>
      </div>

      {/* Create User Form */}
      {showForm && (
        <div className="glass-card p-6 animate-slide-up border-brand-500/20">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-white">Create New User</h2>
            <button onClick={() => setShowForm(false)} className="p-1.5 rounded-lg text-surface-400 hover:text-white hover:bg-surface-800 transition-colors">
              <X size={18} />
            </button>
          </div>
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Full Name</label>
              <input type="text" value={formData.name} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} className="input-field" required />
            </div>
            <div>
              <label className="label-text">Email</label>
              <input type="email" value={formData.email} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} className="input-field" required />
            </div>
            <div>
              <label className="label-text">Password</label>
              <input type="password" value={formData.password} onChange={e => setFormData(p => ({ ...p, password: e.target.value }))} className="input-field" required />
            </div>
            <div>
              <label className="label-text">Role</label>
              <select value={formData.role} onChange={e => setFormData(p => ({ ...p, role: e.target.value }))} className="select-field">
                <option value="faculty">Faculty</option>
                <option value="coordinator">Coordinator</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="label-text">Department</label>
              <input type="text" value={formData.department} onChange={e => setFormData(p => ({ ...p, department: e.target.value }))} className="input-field" placeholder="Computer Science & Engineering" />
            </div>
            <div className="md:col-span-2 flex gap-3 pt-2">
              <button type="submit" disabled={creating} className="btn-primary flex items-center gap-2">
                <Save size={16} />
                {creating ? 'Creating...' : 'Create User'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Users Table */}
      {loading ? (
        <div className="flex items-center justify-center h-32">
          <div className="w-8 h-8 border-3 border-brand-500/30 border-t-brand-500 rounded-full animate-spin" />
        </div>
      ) : (
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-surface-700/50">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">User</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">Email</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">Department</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-surface-500 uppercase tracking-wider">Role</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-surface-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-800/50">
                {usersList.map(u => (
                  <tr key={u.id} className="hover:bg-surface-800/30 transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-500 flex items-center justify-center">
                          <span className="text-white font-bold text-xs">{u.name?.charAt(0)}</span>
                        </div>
                        <span className="text-sm font-medium text-surface-200">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-surface-400">{u.email}</td>
                    <td className="px-4 py-3 text-sm text-surface-400">{u.department || '—'}</td>
                    <td className="px-4 py-3">
                      <select
                        value={u.role}
                        onChange={e => handleRoleChange(u.id, e.target.value)}
                        className={`section-badge border cursor-pointer ${roleBadges[u.role]} px-2 py-1 rounded-lg text-xs bg-transparent`}
                      >
                        <option value="faculty">Faculty</option>
                        <option value="coordinator">Coordinator</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button onClick={() => handleDelete(u.id)} className="p-1.5 rounded-lg text-surface-400 hover:text-red-400 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100" title="Delete user">
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
