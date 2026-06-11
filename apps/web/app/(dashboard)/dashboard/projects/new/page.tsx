'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import type { Template } from '@repo/types';
import { getErrorMessage } from '@repo/utils';
import { apiRequest } from '../../../../../lib/api';

export default function TemplateBrowserPage() {
  const router = useRouter();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [filteredTemplates, setFilteredTemplates] = useState<Template[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form states
  const [projectName, setProjectName] = useState('');
  const [projectDesc, setProjectDesc] = useState('');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        const res = await apiRequest('/v1/templates');
        if (res.success && res.data) {
          const list = res.data as Template[];
          setTemplates(list);
          setFilteredTemplates(list);
        } else {
          throw new Error(res.message || 'Failed to fetch templates');
        }
      } catch (err: unknown) {
        setError(getErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    };
    fetchTemplates();
  }, []);

  // Filter templates whenever category, search query, or templates array changes
  useEffect(() => {
    let result = templates;

    if (activeCategory !== 'all') {
      result = result.filter(
        (t) => t.category.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          (t.tags ?? []).some((tag) => tag.toLowerCase().includes(q))
      );
    }

    setFilteredTemplates(result);
  }, [activeCategory, searchQuery, templates]);

  const handleNext = () => {
    if (!selectedSlug || !projectName.trim()) return;
    const params = new URLSearchParams({
      template: selectedSlug,
      name: projectName.trim(),
      desc: projectDesc.trim(),
    });
    router.push(`/dashboard/projects/new/modules?${params.toString()}`);
  };

  const categories = [
    { key: 'all', label: 'All Frameworks' },
    { key: 'ecommerce', label: 'E-Commerce' },
    { key: 'education', label: 'LMS & Education' },
    { key: 'health', label: 'Healthcare' },
    { key: 'food', label: 'Food & Dining' },
    { key: 'business', label: 'Business & CRM' },
  ];

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-10 h-10 border-4 border-t-zinc-400 border-zinc-800 rounded-full animate-spin mb-4" />
        <p className="text-zinc-400 text-sm">Loading software templates...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-6 bg-[#18181b]/30 border border-zinc-800 rounded-2xl max-w-xl mx-auto">
        <div className="w-12 h-12 bg-red-950/20 border border-red-900 rounded-2xl flex items-center justify-center text-red-400 mb-4 font-bold text-xl">
          !
        </div>
        <h3 className="text-zinc-200 font-bold mb-1">Failed to Load Templates</h3>
        <p className="text-zinc-500 text-sm mb-6">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="py-2.5 px-5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 font-medium rounded-lg text-sm transition-colors"
        >
          Retry Connection
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      {/* Header breadcrumb */}
      <div className="flex items-center space-x-2 text-xs text-zinc-500">
        <Link href="/dashboard" className="hover:text-zinc-300">Dashboard</Link>
        <span>/</span>
        <span className="text-zinc-300">New Project</span>
      </div>

      {/* Main headings */}
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent">
            Assemble New Project
          </h1>
          <p className="text-zinc-400 text-sm mt-1.5">
            Step 1 of 2: Define your project attributes and select a base template.
          </p>
        </div>
        
        {/* Next step button */}
        <button
          onClick={handleNext}
          disabled={!selectedSlug || !projectName.trim()}
          className={`py-3 px-6 rounded-lg text-sm font-semibold transition-all shadow-md ${
            selectedSlug && projectName.trim()
              ? 'bg-gradient-to-r from-zinc-100 to-zinc-300 hover:from-zinc-200 hover:to-zinc-400 text-zinc-950 cursor-pointer'
              : 'bg-zinc-800/50 text-zinc-600 border border-zinc-900 cursor-not-allowed'
          }`}
        >
          Configure Modules &rarr;
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Project setup form & filters */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#18181b]/40 border border-zinc-800/80 rounded-xl p-6 space-y-5 shadow-sm">
            <h3 className="text-zinc-200 font-bold text-sm border-b border-zinc-800/80 pb-2">
              1. Project Details
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  Project Name <span className="text-indigo-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., My Awesome App"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full bg-zinc-900/60 border border-zinc-800 rounded-lg py-2.5 px-3.5 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-700 transition-colors"
                />
              </div>

              <div>
                <label className="block text-zinc-400 text-xs font-semibold uppercase tracking-wider mb-2">
                  Description
                </label>
                <textarea
                  placeholder="e.g., A client-facing reservations portal for salon slots."
                  rows={3}
                  value={projectDesc}
                  onChange={(e) => setProjectDesc(e.target.value)}
                  className="w-full bg-zinc-900/60 border border-zinc-800 rounded-lg py-2.5 px-3.5 text-sm text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-700 transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* Quick instructions */}
          <div className="bg-[#18181b]/20 border border-zinc-800/50 rounded-xl p-6 text-zinc-400 text-xs leading-relaxed space-y-3">
            <h4 className="font-semibold text-zinc-300">How assembly works:</h4>
            <ul className="list-disc list-inside space-y-1.5 text-zinc-500">
              <li>Choose a pre-built foundation template.</li>
              <li>Add custom backend & frontend feature modules.</li>
              <li>We will automatically generate code for your project.</li>
              <li>Deploy to production VPS server with a single click.</li>
            </ul>
          </div>
        </div>

        {/* Template Browser Grid */}
        <div className="lg:col-span-2 space-y-6">
          {/* Filters and search */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Category tabs */}
            <div className="flex flex-wrap gap-1.5 bg-zinc-900/80 p-1 border border-zinc-800/80 rounded-xl overflow-x-auto w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`py-1.5 px-3 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    activeCategory === cat.key
                      ? 'bg-zinc-800 text-zinc-100 shadow'
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-64">
              <input
                type="text"
                placeholder="Search templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-zinc-900/40 border border-zinc-800 rounded-lg py-1.5 pl-8 pr-3 text-xs text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-zinc-700 transition-colors"
              />
              <svg
                className="absolute left-2.5 top-2 w-3.5 h-3.5 text-zinc-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Grid of Templates */}
          {filteredTemplates.length === 0 ? (
            <div className="text-center py-16 bg-zinc-900/10 border border-zinc-800/80 rounded-xl">
              <p className="text-zinc-500 text-sm">No templates match your search filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTemplates.map((template) => {
                const isSelected = selectedSlug === template.slug;
                return (
                  <div
                    key={template.id}
                    onClick={() => setSelectedSlug(template.slug)}
                    className={`bg-[#18181b]/30 border rounded-xl p-5 cursor-pointer hover:border-zinc-700 transition-all flex flex-col justify-between select-none relative group ${
                      isSelected
                        ? 'border-zinc-100 shadow-md shadow-zinc-100/5 ring-1 ring-zinc-500/10'
                        : 'border-zinc-800/80'
                    }`}
                  >
                    {/* Glowing point on selected */}
                    {isSelected && (
                      <span className="absolute top-3 right-3 w-2 h-2 bg-indigo-400 rounded-full shadow shadow-indigo-400 animate-pulse" />
                    )}

                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-zinc-500 text-[10px] font-bold rounded uppercase tracking-wider">
                          {template.category}
                        </span>
                        <span className="text-zinc-200 text-sm font-extrabold font-mono">
                          ${Number(template.basePrice).toFixed(2)}
                        </span>
                      </div>

                      <h3 className="text-zinc-200 font-bold group-hover:text-zinc-100 transition-colors">
                        {template.name}
                      </h3>
                      <p className="text-zinc-400 text-xs leading-relaxed mt-2 line-clamp-3">
                        {template.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-800/50 flex items-center justify-between text-[11px] text-zinc-500">
                      <div className="flex items-center space-x-1.5">
                        {(template.tags ?? []).slice(0, 3).map((tag) => (
                          <span key={tag} className="text-zinc-600 bg-zinc-900/50 px-1.5 py-0.5 rounded">
                            #{tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-zinc-400 font-medium">
                        {template.recommendedModuleIds.length} modules
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
