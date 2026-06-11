'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import type { Project, User } from '@repo/types';
import { apiRequest } from '../../../lib/api';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser) as User);
    }

    const fetchProjects = async () => {
      try {
        const res = await apiRequest('/v1/projects');
        if (res.success && res.data) {
          setProjects(res.data as Project[]);
        }
      } catch (err) {
        console.error('Failed to load user projects:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const templatesList = [
    { name: 'Ecommerce Platform', category: 'Online Store', price: '$99', desc: 'Complete multi-vendor store with Stripe integrations.' },
    { name: 'CRM & Admin Panel', category: 'Management', price: '$149', desc: 'Customer tracking, task management, and sales analytics.' },
    { name: 'LMS Platform', category: 'Education', price: '$129', desc: 'Course management, streaming modules, and student quizzes.' },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-zinc-900 to-[#18181b] border border-zinc-800 rounded-2xl p-8 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/5 rounded-full blur-[80px]" />
        
        <h2 className="text-2xl md:text-3xl font-bold text-zinc-100 mb-2">
          Welcome back, {user?.firstName || 'Builder'}!
        </h2>
        <p className="text-zinc-400 text-sm max-w-xl mb-6">
          Ready to construct your next software product? Snaps templates and modules together to generate clean code and deploy instantly.
        </p>
        <Link
          href="/dashboard/projects/new"
          className="inline-block py-3 px-6 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-semibold rounded-lg text-sm transition-colors shadow-md"
        >
          + Assemble New Project
        </Link>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#18181b]/40 border border-zinc-800 rounded-xl p-6 shadow-sm">
          <span className="block text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">
            Total Projects
          </span>
          <span className="text-3xl font-extrabold text-zinc-100">
            {isLoading ? '...' : projects.length}
          </span>
          <span className="block text-zinc-600 text-xs mt-2">
            {projects.length > 0 ? `${projects.length} configurations saved` : 'No active projects currently'}
          </span>
        </div>

        <div className="bg-[#18181b]/40 border border-zinc-800 rounded-xl p-6 shadow-sm">
          <span className="block text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">
            Active Deployments
          </span>
          <span className="text-3xl font-extrabold text-zinc-100">0</span>
          <span className="block text-zinc-600 text-xs mt-2">Zero active hosting servers</span>
        </div>

        <div className="bg-[#18181b]/40 border border-zinc-800 rounded-xl p-6 shadow-sm">
          <span className="block text-zinc-500 text-xs font-semibold uppercase tracking-wider mb-1">
            Active Domains
          </span>
          <span className="text-3xl font-extrabold text-zinc-100">0</span>
          <span className="block text-zinc-600 text-xs mt-2">No custom domains connected</span>
        </div>
      </div>

      {/* Projects Section */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-zinc-200">Your Projects</h3>
        
        {isLoading ? (
          <div className="text-center py-12 bg-[#18181b]/10 border border-zinc-800 rounded-xl">
            <div className="w-8 h-8 border-2 border-t-zinc-400 border-zinc-800 rounded-full animate-spin mx-auto mb-3" />
            <p className="text-zinc-500 text-xs">Loading project details...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="bg-[#18181b]/20 border border-zinc-800 rounded-xl p-8 text-center shadow-sm">
            <div className="w-16 h-16 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center justify-center mx-auto mb-4 text-zinc-600">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-zinc-200 mb-1">No Projects Found</h3>
            <p className="text-zinc-500 text-sm max-w-sm mx-auto mb-6">
              You haven&apos;t created any projects yet. Select an application template in the marketplace to get started.
            </p>
            <Link
              href="/dashboard/projects/new"
              className="inline-block py-2.5 px-5 bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border border-zinc-700 font-medium rounded-lg text-sm transition-colors"
            >
              Browse Templates
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-[#18181b]/30 border border-zinc-800 hover:border-zinc-700 rounded-xl p-5 flex flex-col md:flex-row justify-between md:items-center gap-4 transition-colors"
              >
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-zinc-100 font-bold text-base">{project.name}</h4>
                    <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-indigo-400 text-[10px] font-bold rounded uppercase tracking-wider">
                      {project.template?.name || 'Custom Base'}
                    </span>
                    <span className="px-2 py-0.5 bg-zinc-900/60 border border-zinc-800/80 text-zinc-500 text-[10px] font-medium rounded">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-zinc-400 text-xs leading-relaxed max-w-2xl">
                    {project.description || 'No description provided.'}
                  </p>
                  
                  {project.modules && project.modules.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 mt-3">
                      <span className="text-[10px] text-zinc-500 mr-1">Modules:</span>
                      {project.modules.map((pm) => (
                        <span key={pm.id} className="text-zinc-500 bg-zinc-900/50 px-1.5 py-0.5 rounded text-[10px]">
                          {pm.module?.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center space-x-3 self-end md:self-auto">
                  <span className="text-zinc-600 text-xs">
                    Created {new Date(project.createdAt).toLocaleDateString()}
                  </span>
                  <Link
                    href={`/dashboard/projects/${project.slug}`}
                    className="py-1.5 px-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-medium rounded-lg text-xs transition-colors"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Recommended Templates */}
      <div className="space-y-4 pt-4">
        <h3 className="text-lg font-bold text-zinc-200">Recommended Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {templatesList.map((tpl) => (
            <div
              key={tpl.name}
              className="bg-[#18181b]/30 border border-zinc-800 rounded-xl p-6 hover:border-zinc-700 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-semibold rounded">
                    {tpl.category}
                  </span>
                  <span className="text-zinc-200 text-sm font-bold">{tpl.price}</span>
                </div>
                <h4 className="text-zinc-200 font-bold mb-2">{tpl.name}</h4>
                <p className="text-zinc-400 text-xs leading-relaxed mb-6">{tpl.desc}</p>
              </div>
              <Link
                href="/dashboard/projects/new"
                className="block text-center py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 font-medium rounded-lg text-xs transition-colors"
              >
                Configure Template
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

