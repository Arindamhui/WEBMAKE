'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { apiRequest } from '../../lib/api';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);

  // Simulated notifications for the shell
  const notifications = [
    { id: 1, title: 'Welcome to WEBMAKE!', body: 'Start assembling your first project in the Marketplace.', date: 'Just now' },
    { id: 2, title: 'Database Connected', body: 'Local SQLite database successfully generated.', date: '10m ago' },
  ];

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('accessToken');
      const savedUser = localStorage.getItem('user');

      if (!token || !savedUser) {
        router.push('/login');
        return;
      }

      try {
        // Optionally fetch fresh /me context
        const res = await apiRequest('/v1/auth/me');
        if (res.success && res.data) {
          setUser(res.data);
          localStorage.setItem('user', JSON.stringify(res.data));
        } else {
          throw new Error('Verification failed');
        }
      } catch {
        // Clear auth and redirect
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        router.push('/login');
        return;
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await apiRequest('/v1/auth/logout', { method: 'POST' });
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      router.push('/login');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#09090b]">
        <div className="w-12 h-12 border-4 border-t-zinc-400 border-zinc-800 rounded-full animate-spin mb-4" />
        <p className="text-zinc-400 text-sm">Verifying session details...</p>
      </div>
    );
  }

  const navLinks = [
    { label: 'Dashboard', href: '/dashboard', icon: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z' },
    { label: 'Projects', href: '/dashboard/projects', icon: 'M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z' },
    { label: 'Domains', href: '/dashboard/domains', icon: 'M12 2a10 10 0 00-7.37 16.76c.15.15.34.24.54.24h13.66a.75.75 0 00.54-.24A10 10 0 0012 2zm1 15.25h-2v-2h2v2zm0-4h-2v-6h2v6z' },
    { label: 'Billing', href: '/dashboard/billing', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
    { label: 'Support', href: '/dashboard/support', icon: 'M18.36 12.86a6 6 0 11-8.48-8.48l1.41 1.41a4 4 0 105.66 5.66l1.41-1.41z M21 3l-6 6m0-6h6v6' },
    { label: 'Settings', href: '/dashboard/settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z' },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-zinc-800 bg-[#09090b]/80 backdrop-blur flex flex-col justify-between p-4 hidden md:flex">
        <div>
          <div className="py-6 px-4 mb-6">
            <Link href="/dashboard" className="text-xl font-bold bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
              WEBMAKE
            </Link>
            <span className="block text-zinc-600 text-xs mt-1">Software Factory</span>
          </div>

          <nav className="space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-zinc-800/60 text-zinc-100'
                      : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={link.icon} />
                  </svg>
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="border-t border-zinc-800 pt-4 px-2">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-sm font-bold text-zinc-100">
              {user?.firstName?.[0] || 'U'}
            </div>
            <div className="overflow-hidden">
              <span className="block text-zinc-200 text-sm font-medium truncate">
                {user?.firstName} {user?.lastName}
              </span>
              <span className="block text-zinc-500 text-xs truncate">
                {user?.email}
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-3 py-2 text-zinc-500 hover:text-red-400 hover:bg-red-950/10 rounded-lg text-sm font-medium transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
            </svg>
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-6 bg-[#09090b]/80 backdrop-blur z-20">
          <div className="flex items-center">
            {/* Mobile Nav Toggle Icon */}
            <button className="md:hidden text-zinc-400 hover:text-zinc-200 mr-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="text-zinc-400 text-sm font-medium hidden md:block">
              {pathname === '/dashboard' ? 'Overview' : pathname.split('/').pop()?.toUpperCase()}
            </div>
          </div>

          {/* User Controls */}
          <div className="flex items-center space-x-4">
            {/* Notifications Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-10 h-10 border border-zinc-800 rounded-lg flex items-center justify-center hover:bg-zinc-900 transition-colors relative text-zinc-400 hover:text-zinc-100"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a9.049 9.049 0 01-5.137-1.111l-3.21-1.07a1 1 0 00-.73 0l-3.21 1.07A9.052 9.052 0 011.5 13.5v-1a9.052 9.052 0 014.072-7.582l3.21-1.07a1 1 0 00.73 0l3.21 1.07a9.049 9.049 0 015.137 1.111v11.082z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 14v2a3 3 0 01-3 3H8a3 3 0 01-3-3v-2" />
                </svg>
                <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-indigo-500 rounded-full" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-[#18181b] border border-zinc-800 rounded-xl shadow-2xl overflow-hidden z-50">
                  <div className="p-4 border-b border-zinc-800 flex justify-between items-center bg-[#1e1e22]">
                    <span className="text-zinc-200 text-xs font-semibold uppercase">Notifications</span>
                    <button className="text-zinc-500 hover:text-zinc-300 text-xs">Clear all</button>
                  </div>
                  <div className="divide-y divide-zinc-800 max-h-72 overflow-y-auto">
                    {notifications.map((notif) => (
                      <div key={notif.id} className="p-4 hover:bg-zinc-900/50 transition-colors">
                        <span className="block text-zinc-200 text-xs font-semibold">{notif.title}</span>
                        <span className="block text-zinc-400 text-xs mt-1 leading-snug">{notif.body}</span>
                        <span className="block text-zinc-600 text-[10px] mt-2">{notif.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Profile trigger */}
            <Link href="/dashboard/settings" className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-sm font-bold text-zinc-100 md:hidden">
              {user?.firstName?.[0] || 'U'}
            </Link>
          </div>
        </header>

        {/* Content area */}
        <main className="flex-1 overflow-y-auto p-6 bg-[#09090b]">
          {children}
        </main>
      </div>
    </div>
  );
}
