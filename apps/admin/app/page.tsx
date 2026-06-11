'use client';

import React, { useCallback, useEffect, useState } from 'react';
import type { PlatformModuleSummary, Template, User } from '@repo/types';
import { getErrorMessage } from '@repo/utils';

// API request helper for admin
const API_URL = 'http://localhost:3001';

async function adminRequest(path: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('adminToken') : null;
  const headers = new Headers(options.headers || {});
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.error?.message || data?.message || 'Admin request failed');
  }
  return data;
}

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Login form states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Tab state: 'templates' | 'modules'
  const [activeTab, setActiveTab] = useState<'templates' | 'modules'>('templates');

  // List states
  const [templates, setTemplates] = useState<Template[]>([]);
  const [modules, setModules] = useState<PlatformModuleSummary[]>([]);
  const [isLoadingLists, setIsLoadingLists] = useState(false);

  // CRUD Modal Form states
  const [showTemplateForm, setShowTemplateForm] = useState(false);
  const [editingTemplateId, setEditingTemplateId] = useState<string | null>(null);
  const [templateName, setTemplateName] = useState('');
  const [templateSlug, setTemplateSlug] = useState('');
  const [templateDesc, setTemplateDesc] = useState('');
  const [templateLongDesc, setTemplateLongDesc] = useState('');
  const [templateCategory, setTemplateCategory] = useState('');
  const [templatePrice, setTemplatePrice] = useState(0);
  const [templateTags, setTemplateTags] = useState('');
  const [templateImages, setTemplateImages] = useState('');
  const [templateRecommendedModules, setTemplateRecommendedModules] = useState('');
  const [templateIsActive, setTemplateIsActive] = useState(true);

  const [showModuleForm, setShowModuleForm] = useState(false);
  const [editingModuleId, setEditingModuleId] = useState<string | null>(null);
  const [moduleKey, setModuleKey] = useState('');
  const [moduleName, setModuleName] = useState('');
  const [moduleDesc, setModuleDesc] = useState('');
  const [moduleCategory, setModuleCategory] = useState('');
  const [modulePrice, setModulePrice] = useState(0);
  const [moduleMonthlyPrice, setModuleMonthlyPrice] = useState(0);
  const [moduleTags, setModuleTags] = useState('');
  const [moduleDependencies, setModuleDependencies] = useState('');
  const [moduleHasFrontend, setModuleHasFrontend] = useState(true);
  const [moduleHasBackend, setModuleHasBackend] = useState(true);
  const [moduleHasDatabase, setModuleHasDatabase] = useState(true);
  const [moduleIsActive, setModuleIsActive] = useState(true);

  const fetchLists = useCallback(async () => {
    setIsLoadingLists(true);
    try {
      const [tplRes, modRes] = await Promise.all([
        adminRequest('/v1/templates'),
        adminRequest('/v1/modules'),
      ]);
      if (tplRes.success) setTemplates(tplRes.data as Template[]);
      if (modRes.success) setModules(modRes.data as PlatformModuleSummary[]);
    } catch (err) {
      console.error('Failed to load admin data lists:', err);
    } finally {
      setIsLoadingLists(false);
    }
  }, []);

  const checkAdminAuth = useCallback(async () => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      setIsAdmin(false);
      setCheckingAuth(false);
      return;
    }

    try {
      const res = await adminRequest('/v1/auth/me');
      const me = res.data as User;
      if (res.success && (me.role === 'ADMIN' || me.role === 'SUPER_ADMIN')) {
        setUser(me);
        setIsAdmin(true);
        fetchLists();
      } else {
        localStorage.removeItem('adminToken');
        setIsAdmin(false);
      }
    } catch {
      localStorage.removeItem('adminToken');
      setIsAdmin(false);
    } finally {
      setCheckingAuth(false);
    }
  }, [fetchLists]);

  useEffect(() => {
    checkAdminAuth();
  }, [checkAdminAuth]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);

    try {
      const res = await fetch(`${API_URL}/v1/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      if (data.success && data.data) {
        const loggedUser = data.data.user;
        if (loggedUser.role === 'ADMIN' || loggedUser.role === 'SUPER_ADMIN') {
          localStorage.setItem('adminToken', data.data.accessToken);
          setUser(loggedUser);
          setIsAdmin(true);
          fetchLists();
        } else {
          throw new Error('Access Denied: Admin privileges required.');
        }
      }
    } catch (err: unknown) {
      setLoginError(getErrorMessage(err));
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setIsAdmin(false);
    setUser(null);
  };

  // Template CRUD actions
  const openTemplateAdd = () => {
    setEditingTemplateId(null);
    setTemplateName('');
    setTemplateSlug('');
    setTemplateDesc('');
    setTemplateLongDesc('');
    setTemplateCategory('ecommerce');
    setTemplatePrice(0);
    setTemplateTags('');
    setTemplateImages('');
    setTemplateRecommendedModules('');
    setTemplateIsActive(true);
    setShowTemplateForm(true);
  };

  const openTemplateEdit = (tpl: Template) => {
    setEditingTemplateId(tpl.id);
    setTemplateName(tpl.name);
    setTemplateSlug(tpl.slug);
    setTemplateDesc(tpl.description);
    setTemplateLongDesc(tpl.longDescription || '');
    setTemplateCategory(tpl.category);
    setTemplatePrice(Number(tpl.basePrice));
    setTemplateTags(tpl.tags?.join(', ') || '');
    setTemplateImages(tpl.previewImages?.join(', ') || '');
    setTemplateRecommendedModules(tpl.recommendedModuleIds?.join(', ') || '');
    setTemplateIsActive(tpl.isActive ?? true);
    setShowTemplateForm(true);
  };

  const saveTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: templateName,
      slug: templateSlug,
      description: templateDesc,
      longDescription: templateLongDesc || undefined,
      category: templateCategory,
      basePrice: Number(templatePrice),
      tags: templateTags.split(',').map((t) => t.trim()).filter(Boolean),
      previewImages: templateImages.split(',').map((t) => t.trim()).filter(Boolean),
      recommendedModuleIds: templateRecommendedModules.split(',').map((t) => t.trim()).filter(Boolean),
      isActive: templateIsActive,
    };

    try {
      if (editingTemplateId) {
        await adminRequest(`/v1/templates/${editingTemplateId}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } else {
        await adminRequest('/v1/templates', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }
      setShowTemplateForm(false);
      fetchLists();
    } catch (err: unknown) {
      alert(getErrorMessage(err, 'Failed to save template'));
    }
  };

  const deleteTemplate = async (id: string) => {
    if (!confirm('Are you sure you want to delete this template?')) return;
    try {
      await adminRequest(`/v1/templates/${id}`, {
        method: 'DELETE',
      });
      fetchLists();
    } catch (err: unknown) {
      alert(getErrorMessage(err, 'Failed to delete template'));
    }
  };

  // Module CRUD actions
  const openModuleAdd = () => {
    setEditingModuleId(null);
    setModuleKey('');
    setModuleName('');
    setModuleDesc('');
    setModuleCategory('core');
    setModulePrice(0);
    setModuleMonthlyPrice(0);
    setModuleTags('');
    setModuleDependencies('');
    setModuleHasFrontend(true);
    setModuleHasBackend(true);
    setModuleHasDatabase(true);
    setModuleIsActive(true);
    setShowModuleForm(true);
  };

  const openModuleEdit = (mod: PlatformModuleSummary) => {
    setEditingModuleId(mod.id);
    setModuleKey(mod.moduleKey);
    setModuleName(mod.name);
    setModuleDesc(mod.description);
    setModuleCategory(mod.category);
    setModulePrice(Number(mod.price));
    setModuleMonthlyPrice(Number(mod.monthlyPrice || 0));
    setModuleTags(mod.tags?.join(', ') || '');
    setModuleDependencies(mod.dependencies?.join(', ') || '');
    setModuleHasFrontend(mod.hasFrontend);
    setModuleHasBackend(mod.hasBackend);
    setModuleHasDatabase(mod.hasDatabase);
    setModuleIsActive(mod.isActive ?? true);
    setShowModuleForm(true);
  };

  const saveModule = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      moduleKey,
      name: moduleName,
      description: moduleDesc,
      category: moduleCategory,
      price: Number(modulePrice),
      monthlyPrice: Number(moduleMonthlyPrice),
      tags: moduleTags.split(',').map((t) => t.trim()).filter(Boolean),
      dependencies: moduleDependencies.split(',').map((t) => t.trim()).filter(Boolean),
      hasFrontend: moduleHasFrontend,
      hasBackend: moduleHasBackend,
      hasDatabase: moduleHasDatabase,
      isActive: moduleIsActive,
    };

    try {
      if (editingModuleId) {
        await adminRequest(`/v1/modules/${editingModuleId}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } else {
        await adminRequest('/v1/modules', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      }
      setShowModuleForm(false);
      fetchLists();
    } catch (err: unknown) {
      alert(getErrorMessage(err, 'Failed to save platform module'));
    }
  };

  const deleteModule = async (id: string) => {
    if (!confirm('Are you sure you want to delete this module?')) return;
    try {
      await adminRequest(`/v1/modules/${id}`, {
        method: 'DELETE',
      });
      fetchLists();
    } catch (err: unknown) {
      alert(getErrorMessage(err, 'Failed to delete module'));
    }
  };

  // Loading Session Gate
  if (checkingAuth) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#09090b]">
        <div className="w-12 h-12 border-4 border-t-zinc-400 border-zinc-800 rounded-full animate-spin mb-4" />
        <p className="text-zinc-500 text-sm">Verifying administrator context...</p>
      </div>
    );
  }

  // Admin Login Portal
  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4">
        <div className="w-full max-w-md bg-[#18181b]/50 border border-zinc-800 rounded-2xl p-8 space-y-6 shadow-2xl backdrop-blur-md">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
              WEBMAKE Control Center
            </h1>
            <p className="text-zinc-500 text-xs mt-1">Authorized Administrators Only</p>
          </div>

          {loginError && (
            <div className="p-3 bg-red-950/20 border border-red-900 rounded-lg text-red-400 text-xs text-center">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Admin Email
              </label>
              <input
                type="email"
                required
                placeholder="admin@webmake.app"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full bg-zinc-900/60 border border-zinc-800 rounded-lg py-2.5 px-3.5 text-sm text-zinc-200 focus:outline-none focus:border-zinc-700 transition-colors"
              />
            </div>

            <div>
              <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full bg-zinc-900/60 border border-zinc-800 rounded-lg py-2.5 px-3.5 text-sm text-zinc-200 focus:outline-none focus:border-zinc-700 transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-bold rounded-lg text-sm transition-colors mt-2"
            >
              {isLoggingIn ? 'Verifying Admin...' : 'Authenticate'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Admin Panel Dashboard Shell
  return (
    <div className="min-h-screen bg-[#09090b] flex flex-col">
      {/* Header */}
      <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 bg-[#09090b]/80 backdrop-blur z-20">
        <div className="flex items-center space-x-4">
          <span className="text-xl font-bold bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            WEBMAKE
          </span>
          <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-400 text-[10px] font-bold rounded">
            ADMIN PORTAL
          </span>
        </div>

        <div className="flex items-center space-x-6">
          <div className="text-right">
            <span className="block text-zinc-300 text-xs font-semibold">
              {user?.firstName} {user?.lastName}
            </span>
            <span className="block text-zinc-500 text-[10px]">{user?.email}</span>
          </div>

          <button
            onClick={handleLogout}
            className="py-1.5 px-3 bg-zinc-900 border border-zinc-800 hover:border-red-950 text-zinc-400 hover:text-red-400 rounded-lg text-xs font-medium transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-8 space-y-6">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-zinc-100">Factory Elements Library</h1>
            <p className="text-zinc-500 text-xs mt-1">
              Add, update, or remove application frames and snap modules in the main registry.
            </p>
          </div>

          {/* Action triggers */}
          <div>
            {activeTab === 'templates' ? (
              <button
                onClick={openTemplateAdd}
                className="py-2.5 px-4 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 text-xs font-semibold rounded-lg shadow transition-colors"
              >
                + Create Template
              </button>
            ) : (
              <button
                onClick={openModuleAdd}
                className="py-2.5 px-4 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 text-xs font-semibold rounded-lg shadow transition-colors"
              >
                + Create Module
              </button>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex space-x-2 border-b border-zinc-800 pb-0.5">
          <button
            onClick={() => setActiveTab('templates')}
            className={`py-2 px-4 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'templates'
                ? 'border-zinc-100 text-zinc-100'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Application Templates ({templates.length})
          </button>
          <button
            onClick={() => setActiveTab('modules')}
            className={`py-2 px-4 text-sm font-semibold border-b-2 transition-colors ${
              activeTab === 'modules'
                ? 'border-zinc-100 text-zinc-100'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            Platform Modules ({modules.length})
          </button>
        </div>

        {isLoadingLists ? (
          <div className="text-center py-20">
            <div className="w-8 h-8 border-2 border-t-zinc-400 border-zinc-800 rounded-full animate-spin mx-auto mb-3" />
            <p className="text-zinc-500 text-xs">Querying database registry...</p>
          </div>
        ) : activeTab === 'templates' ? (
          /* Templates Table */
          <div className="bg-[#18181b]/20 border border-zinc-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#18181b]/50 text-zinc-400 font-semibold">
                  <th className="p-4">Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Base Price</th>
                  <th className="p-4">Modules Count</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                {templates.map((tpl) => (
                  <tr key={tpl.id} className="hover:bg-zinc-900/40 transition-colors">
                    <td className="p-4">
                      <span className="block text-zinc-200 font-bold">{tpl.name}</span>
                      <span className="block text-zinc-500 text-[10px] mt-0.5">{tpl.slug}</span>
                    </td>
                    <td className="p-4 capitalize">{tpl.category}</td>
                    <td className="p-4 font-mono font-medium">${Number(tpl.basePrice).toFixed(2)}</td>
                    <td className="p-4">{tpl.recommendedModuleIds?.length || 0} recommended</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        tpl.isActive ? 'bg-green-950/20 text-green-400 border border-green-900/50' : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
                      }`}>
                        {tpl.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => openTemplateEdit(tpl)}
                        className="py-1 px-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded font-medium transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTemplate(tpl.id)}
                        className="py-1 px-2.5 bg-red-950/10 hover:bg-red-950/40 text-red-400 border border-red-900/30 rounded font-medium transition-colors"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Modules Table */
          <div className="bg-[#18181b]/20 border border-zinc-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-zinc-800 bg-[#18181b]/50 text-zinc-400 font-semibold">
                  <th className="p-4">Module Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">One-Time</th>
                  <th className="p-4">Monthly</th>
                  <th className="p-4">Dependencies</th>
                  <th className="p-4">Capabilities</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                {modules.map((mod) => (
                  <tr key={mod.id} className="hover:bg-zinc-900/40 transition-colors">
                    <td className="p-4">
                      <span className="block text-zinc-200 font-bold">{mod.name}</span>
                      <span className="block text-zinc-500 text-[10px] mt-0.5">{mod.moduleKey} (v{mod.version})</span>
                    </td>
                    <td className="p-4 capitalize">{mod.category}</td>
                    <td className="p-4 font-mono">${Number(mod.price).toFixed(2)}</td>
                    <td className="p-4 font-mono">${Number(mod.monthlyPrice || 0).toFixed(2)}/mo</td>
                    <td className="p-4">
                      {mod.dependencies?.length > 0 ? mod.dependencies.join(', ') : <span className="text-zinc-600">None</span>}
                    </td>
                    <td className="p-4">
                      <div className="flex space-x-1">
                        {mod.hasFrontend && <span className="px-1 bg-zinc-850 rounded text-[9px]">FE</span>}
                        {mod.hasBackend && <span className="px-1 bg-zinc-850 rounded text-[9px]">BE</span>}
                        {mod.hasDatabase && <span className="px-1 bg-zinc-850 rounded text-[9px]">DB</span>}
                      </div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        mod.isActive ? 'bg-green-950/20 text-green-400 border border-green-900/50' : 'bg-zinc-900 text-zinc-500 border border-zinc-800'
                      }`}>
                        {mod.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => openModuleEdit(mod)}
                        className="py-1 px-2.5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded font-medium transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteModule(mod.id)}
                        className="py-1 px-2.5 bg-red-950/10 hover:bg-red-950/40 text-red-400 border border-red-900/30 rounded font-medium transition-colors"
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
      </main>

      {/* Template Edit Form Dialog overlay */}
      {showTemplateForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-[#18181b] border border-zinc-800 rounded-2xl w-full max-w-2xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="text-zinc-200 font-bold text-base">
                {editingTemplateId ? 'Edit Application Template' : 'Add Application Template'}
              </h3>
              <button onClick={() => setShowTemplateForm(false)} className="text-zinc-500 hover:text-zinc-300 text-lg">&times;</button>
            </div>

            <form onSubmit={saveTemplate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Name</label>
                  <input
                    type="text"
                    required
                    value={templateName}
                    onChange={(e) => setTemplateName(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Slug</label>
                  <input
                    type="text"
                    required
                    value={templateSlug}
                    onChange={(e) => setTemplateSlug(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Short Description</label>
                <input
                  type="text"
                  required
                  value={templateDesc}
                  onChange={(e) => setTemplateDesc(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Long Description</label>
                <textarea
                  value={templateLongDesc}
                  onChange={(e) => setTemplateLongDesc(e.target.value)}
                  rows={3}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={templateCategory}
                    onChange={(e) => setTemplateCategory(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200 focus:outline-none"
                  >
                    <option value="ecommerce">ecommerce</option>
                    <option value="education">education</option>
                    <option value="health">health</option>
                    <option value="food">food</option>
                    <option value="business">business</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Base Price ($)</label>
                  <input
                    type="number"
                    required
                    value={templatePrice}
                    onChange={(e) => setTemplatePrice(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={templateTags}
                    onChange={(e) => setTemplateTags(e.target.value)}
                    placeholder="store, shop"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Image URLs (comma-sep)</label>
                  <input
                    type="text"
                    value={templateImages}
                    onChange={(e) => setTemplateImages(e.target.value)}
                    placeholder="/url1.jpg, /url2.jpg"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Recommended Modules (comma-sep)</label>
                  <input
                    type="text"
                    value={templateRecommendedModules}
                    onChange={(e) => setTemplateRecommendedModules(e.target.value)}
                    placeholder="authentication, payments"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="templateIsActive"
                  checked={templateIsActive}
                  onChange={(e) => setTemplateIsActive(e.target.checked)}
                  className="rounded border-zinc-800 bg-zinc-900 text-zinc-100"
                />
                <label htmlFor="templateIsActive" className="text-zinc-400 text-xs">This template is active in the customer catalog</label>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowTemplateForm(false)}
                  className="py-2 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-5 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-bold rounded text-xs transition-colors"
                >
                  Save Template
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Module Edit Form Dialog overlay */}
      {showModuleForm && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className="bg-[#18181b] border border-zinc-800 rounded-2xl w-full max-w-2xl p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-zinc-800 pb-3">
              <h3 className="text-zinc-200 font-bold text-base">
                {editingModuleId ? 'Edit Platform Module' : 'Add Platform Module'}
              </h3>
              <button onClick={() => setShowModuleForm(false)} className="text-zinc-500 hover:text-zinc-300 text-lg">&times;</button>
            </div>

            <form onSubmit={saveModule} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Module Key</label>
                  <input
                    type="text"
                    required
                    value={moduleKey}
                    onChange={(e) => setModuleKey(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Module Name</label>
                  <input
                    type="text"
                    required
                    value={moduleName}
                    onChange={(e) => setModuleName(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Description</label>
                <input
                  type="text"
                  required
                  value={moduleDesc}
                  onChange={(e) => setModuleDesc(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={moduleCategory}
                    onChange={(e) => setModuleCategory(e.target.value)}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200 focus:outline-none"
                  >
                    <option value="core">core</option>
                    <option value="payment">payment</option>
                    <option value="communication">communication</option>
                    <option value="analytics">analytics</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">One-Time Price ($)</label>
                  <input
                    type="number"
                    required
                    value={modulePrice}
                    onChange={(e) => setModulePrice(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Monthly Cost ($)</label>
                  <input
                    type="number"
                    value={moduleMonthlyPrice}
                    onChange={(e) => setModuleMonthlyPrice(Number(e.target.value))}
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={moduleTags}
                    onChange={(e) => setModuleTags(e.target.value)}
                    placeholder="stripe, auth"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider mb-1">Dependencies (comma-separated)</label>
                  <input
                    type="text"
                    value={moduleDependencies}
                    onChange={(e) => setModuleDependencies(e.target.value)}
                    placeholder="authentication"
                    className="w-full bg-zinc-900 border border-zinc-800 rounded py-2 px-3 text-xs text-zinc-200"
                  />
                </div>
              </div>

              {/* Capabilities and active flags */}
              <div className="border-t border-zinc-800/80 pt-3 space-y-2">
                <span className="block text-zinc-400 text-[10px] font-bold uppercase tracking-wider">Module Capabilities</span>
                <div className="flex space-x-6">
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="moduleHasFE"
                      checked={moduleHasFrontend}
                      onChange={(e) => setModuleHasFrontend(e.target.checked)}
                      className="rounded border-zinc-800 bg-zinc-900 text-zinc-100"
                    />
                    <label htmlFor="moduleHasFE" className="text-zinc-400 text-xs">Has Frontend Components</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="moduleHasBE"
                      checked={moduleHasBackend}
                      onChange={(e) => setModuleHasBackend(e.target.checked)}
                      className="rounded border-zinc-800 bg-zinc-900 text-zinc-100"
                    />
                    <label htmlFor="moduleHasBE" className="text-zinc-400 text-xs">Has API Endpoints</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="moduleHasDB"
                      checked={moduleHasDatabase}
                      onChange={(e) => setModuleHasDatabase(e.target.checked)}
                      className="rounded border-zinc-800 bg-zinc-900 text-zinc-100"
                    />
                    <label htmlFor="moduleHasDB" className="text-zinc-400 text-xs">Has Database Schema</label>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2 pt-2">
                <input
                  type="checkbox"
                  id="moduleIsActive"
                  checked={moduleIsActive}
                  onChange={(e) => setModuleIsActive(e.target.checked)}
                  className="rounded border-zinc-800 bg-zinc-900 text-zinc-100"
                />
                <label htmlFor="moduleIsActive" className="text-zinc-400 text-xs">This module is active in the marketplace</label>
              </div>

              <div className="flex justify-end space-x-3 pt-4 border-t border-zinc-800">
                <button
                  type="button"
                  onClick={() => setShowModuleForm(false)}
                  className="py-2 px-4 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded text-xs transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-5 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-bold rounded text-xs transition-colors"
                >
                  Save Module
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
