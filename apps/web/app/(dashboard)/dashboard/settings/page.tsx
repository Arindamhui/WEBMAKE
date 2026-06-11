'use client';

import React, { useEffect, useState } from 'react';
import type { User } from '@repo/types';
import { getErrorMessage } from '@repo/utils';
import { apiRequest } from '../../../../lib/api';

export default function SettingsPage() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ status: 'success' | 'error', message: string } | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      try {
        const res = await apiRequest('/v1/auth/me');
        if (res.success && res.data) {
          const user = res.data as User;
          setFirstName(user.firstName || '');
          setLastName(user.lastName || '');
          setEmail(user.email || '');
          setRole(user.role || '');
          setPhone(user.phone || '');
        }
      } catch (err: unknown) {
        setFeedback({ status: 'error', message: getErrorMessage(err, 'Failed to load profile details.') });
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setFeedback(null);

    try {
      const res = await apiRequest('/v1/users/me', {
        method: 'PATCH',
        body: JSON.stringify({ firstName, lastName, phone }),
      });

      if (res.success) {
        setFeedback({ status: 'success', message: 'Profile details updated successfully.' });
        // Update stored user details
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
          const u = JSON.parse(savedUser);
          u.firstName = firstName;
          u.lastName = lastName;
          u.phone = phone;
          localStorage.setItem('user', JSON.stringify(u));
        }
      }
    } catch (err: unknown) {
      setFeedback({ status: 'error', message: getErrorMessage(err, 'Error saving profile details.') });
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="w-10 h-10 border-4 border-t-zinc-400 border-zinc-800 rounded-full animate-spin mb-4" />
        <p className="text-zinc-500 text-sm">Loading settings details...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-zinc-100 mb-1">Account Settings</h2>
        <p className="text-zinc-500 text-sm">
          Manage your profile details and settings.
        </p>
      </div>

      {feedback && (
        <div className={`p-4 border rounded-lg text-sm ${
          feedback.status === 'success'
            ? 'bg-emerald-950/30 border-emerald-900/50 text-emerald-200'
            : 'bg-red-950/30 border-red-900/50 text-red-200'
        }`}>
          {feedback.message}
        </div>
      )}

      <form onSubmit={handleSave} className="bg-[#18181b]/30 border border-zinc-800 rounded-xl p-8 space-y-6">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block text-zinc-300 text-sm font-medium mb-2" htmlFor="firstName">
              First Name
            </label>
            <input
              id="firstName"
              type="text"
              required
              className="w-full px-4 py-3 bg-[#09090b] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-zinc-500 transition-colors"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-zinc-300 text-sm font-medium mb-2" htmlFor="lastName">
              Last Name
            </label>
            <input
              id="lastName"
              type="text"
              required
              className="w-full px-4 py-3 bg-[#09090b] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-zinc-500 transition-colors"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-zinc-300 text-sm font-medium mb-2" htmlFor="email">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            disabled
            className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-500 cursor-not-allowed"
            value={email}
          />
          <span className="block text-zinc-600 text-xs mt-1">Contact your system administrator to change your email.</span>
        </div>

        <div>
          <label className="block text-zinc-300 text-sm font-medium mb-2" htmlFor="role">
            Platform Role
          </label>
          <input
            id="role"
            type="text"
            disabled
            className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-500 cursor-not-allowed uppercase font-semibold text-xs tracking-wider"
            value={role}
          />
        </div>

        <div>
          <label className="block text-zinc-300 text-sm font-medium mb-2" htmlFor="phone">
            Phone Number
          </label>
          <input
            id="phone"
            type="tel"
            className="w-full px-4 py-3 bg-[#09090b] border border-zinc-800 rounded-lg text-zinc-100 focus:outline-none focus:border-zinc-500 transition-colors"
            placeholder="+1 (555) 000-0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="border-t border-zinc-800 pt-6 flex justify-end">
          <button
            type="submit"
            disabled={isSaving}
            className="py-3 px-6 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-semibold rounded-lg text-sm transition-colors disabled:opacity-50"
          >
            {isSaving ? 'Saving changes...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}
