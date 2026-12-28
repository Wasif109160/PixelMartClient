'use client';

import React, { useState } from 'react';
import { ProtectedRoute } from '@/components/marketplace/ProtectedRoute';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { authApi } from '@/services/marketplace.service';

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      await authApi.updateProfile({ name, bio, avatar });
      await refreshUser();
      setMsg('Profile updated successfully.');
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="max-w-2xl mx-auto px-4 py-12 space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-white">Account Profile</h1>
          {user && <Badge variant="indigo">{user.role}</Badge>}
        </div>

        <form
          onSubmit={handleSave}
          className="rounded-3xl bg-[#121420] border border-white/10 p-6 sm:p-8 space-y-5"
        >
          <div className="flex items-center gap-4">
            <img
              src={avatar || user?.avatar || 'https://api.dicebear.com/9.x/avataaars/svg?seed=User'}
              alt={user?.name || 'Avatar'}
              className="w-16 h-16 rounded-full bg-slate-800 border border-white/10"
            />
            <div>
              <p className="font-semibold text-white">{user?.name}</p>
              <p className="text-xs text-slate-400">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300">Full Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300">Avatar URL</label>
            <input
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300">Bio</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-[#090a10] border border-white/10 text-sm text-white focus:outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex items-center gap-4">
            <Button type="submit" loading={saving}>
              Save Changes
            </Button>
            {msg && <span className="text-xs text-emerald-300">{msg}</span>}
          </div>
        </form>
      </div>
    </ProtectedRoute>
  );
}
