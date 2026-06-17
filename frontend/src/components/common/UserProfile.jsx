import React, { useState } from 'react';
import { User, Mail, Lock, UserCircle, AlertTriangle, Eye, EyeOff, CheckCircle, Shield, X } from 'lucide-react';
import { useNotification } from '../../context/NotificationContext';

export default function UserProfile({ user, onClose }) {
  const { success, error: showError } = useNotification();
  const [activeTab, setActiveTab] = useState('view');
  const [editForm, setEditForm] = useState({ name: user?.name || '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [showPasswords, setShowPasswords] = useState({ current: false, new: false, confirm: false });
  const [loadingEdit, setLoadingEdit] = useState(false);
  const [loadingPassword, setLoadingPassword] = useState(false);

  const token = localStorage.getItem('token');
  const API_BASE = 'http://localhost:5000/api';

  const handleEditProfile = async (e) => {
    e.preventDefault();
    setLoadingEdit(true);
    try {
      const res = await fetch(`${API_BASE}/auth/update-profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ name: editForm.name }),
      });

      if (res.ok) {
        const updatedUser = await res.json();
        localStorage.setItem('user', JSON.stringify(updatedUser));
        success('Profile updated successfully!');
        setActiveTab('view');
      } else {
        const data = await res.json();
        showError(data.message || 'Failed to update profile');
      }
    } catch (err) {
      showError('Network error. Please try again.');
    } finally {
      setLoadingEdit(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showError('Passwords do not match');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      showError('Password must be at least 6 characters');
      return;
    }

    setLoadingPassword(true);
    try {
      const res = await fetch(`${API_BASE}/auth/change-password`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      });

      if (res.ok) {
        success('Password changed successfully!');
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
        setActiveTab('view');
      } else {
        const data = await res.json();
        showError(data.message || 'Failed to change password');
      }
    } catch (err) {
      showError('Network error. Please try again.');
    } finally {
      setLoadingPassword(false);
    }
  };

  const getRoleStyles = (role) => {
    const styles = {
      admin: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-200' },
      teacher: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
      student: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' },
      leader: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200' },
    };
    return styles[role] || styles.student;
  };

  const roleStyle = getRoleStyles(user?.role);
  const statusColor = user?.status === 'active' ? 'bg-emerald-100 text-emerald-700 border-emerald-200' : 'bg-yellow-100 text-yellow-700 border-yellow-200';

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-slate-200/40">
        
        {/* Gradient Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-700 text-white p-8 border-b border-slate-700/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
                <User className="h-7 w-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-tight">{user?.name}</h2>
                <p className="text-slate-400 text-sm mt-1">Manage your profile settings</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-slate-700/50 transition-all duration-200 group"
            >
              <X className="h-6 w-6 group-hover:text-cyan-400 transition-colors" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100/50">
          {['view', 'edit', 'password'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-6 py-4 font-semibold text-sm transition-all duration-200 border-b-2 uppercase tracking-wide ${
                activeTab === tab
                  ? 'border-cyan-500 text-cyan-600 bg-cyan-50/30'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab === 'view' && 'View Profile'}
              {tab === 'edit' && 'Edit Profile'}
              {tab === 'password' && 'Change Password'}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-220px)]">
          {activeTab === 'view' && (
            <div className="p-8 space-y-6">
              {/* Profile Info */}
              <div className="space-y-4">
                <div className="bg-gradient-to-r from-slate-50 to-blue-50/30 rounded-xl p-6 border border-slate-200/50">
                  <div className="flex items-center gap-3 mb-4">
                    <UserCircle className="h-5 w-5 text-cyan-600" />
                    <h3 className="font-semibold text-slate-900">Name</h3>
                  </div>
                  <p className="text-slate-700 text-lg font-medium">{user?.name}</p>
                </div>

                <div className="bg-gradient-to-r from-slate-50 to-purple-50/30 rounded-xl p-6 border border-slate-200/50">
                  <div className="flex items-center gap-3 mb-4">
                    <Mail className="h-5 w-5 text-purple-600" />
                    <h3 className="font-semibold text-slate-900">Email</h3>
                  </div>
                  <p className="text-slate-700 text-lg font-medium">{user?.email}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-r from-slate-50 to-orange-50/30 rounded-xl p-6 border border-slate-200/50">
                    <div className="flex items-center gap-3 mb-4">
                      <Shield className="h-5 w-5 text-orange-600" />
                      <h3 className="font-semibold text-slate-900 text-sm">Role</h3>
                    </div>
                    <span className={`inline-block px-4 py-2 rounded-lg font-semibold text-sm border ${roleStyle.bg} ${roleStyle.text} ${roleStyle.border}`}>
                      {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
                    </span>
                  </div>

                  <div className="bg-gradient-to-r from-slate-50 to-emerald-50/30 rounded-xl p-6 border border-slate-200/50">
                    <div className="flex items-center gap-3 mb-4">
                      <CheckCircle className="h-5 w-5 text-emerald-600" />
                      <h3 className="font-semibold text-slate-900 text-sm">Status</h3>
                    </div>
                    <span className={`inline-block px-4 py-2 rounded-lg font-semibold text-sm border ${statusColor}`}>
                      {user?.status?.charAt(0).toUpperCase() + user?.status?.slice(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'edit' && (
            <div className="p-8">
              <form onSubmit={handleEditProfile} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Full Name</label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all bg-slate-50"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loadingEdit}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 shadow-lg hover:shadow-cyan-500/30"
                >
                  {loadingEdit ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      Saving Changes...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-5 w-5" />
                      Save Changes
                    </>
                  )}
                </button>
              </form>
            </div>
          )}

          {activeTab === 'password' && (
            <div className="p-8">
              <form onSubmit={handleChangePassword} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Current Password</label>
                  <div className="relative">
                    <input
                      type={showPasswords.current ? 'text' : 'password'}
                      value={passwordForm.currentPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                      className="w-full px-4 py-3 pr-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all bg-slate-50"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswords({ ...showPasswords, current: !showPasswords.current })}
                      className="absolute right-3 top-3 text-slate-500 hover:text-slate-700 transition-colors"
                    >
                      {showPasswords.current ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">New Password</label>
                  <div className="relative">
                    <input
                      type={showPasswords.new ? 'text' : 'password'}
                      value={passwordForm.newPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                      className="w-full px-4 py-3 pr-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all bg-slate-50"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswords({ ...showPasswords, new: !showPasswords.new })}
                      className="absolute right-3 top-3 text-slate-500 hover:text-slate-700 transition-colors"
                    >
                      {showPasswords.new ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">Confirm New Password</label>
                  <div className="relative">
                    <input
                      type={showPasswords.confirm ? 'text' : 'password'}
                      value={passwordForm.confirmPassword}
                      onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                      className="w-full px-4 py-3 pr-10 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all bg-slate-50"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswords({ ...showPasswords, confirm: !showPasswords.confirm })}
                      className="absolute right-3 top-3 text-slate-500 hover:text-slate-700 transition-colors"
                    >
                      {showPasswords.confirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loadingPassword}
                  className="w-full bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 shadow-lg hover:shadow-red-500/30"
                >
                  {loadingPassword ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      Changing Password...
                    </>
                  ) : (
                    <>
                      <Lock className="h-5 w-5" />
                      Change Password
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
