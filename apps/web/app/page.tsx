'use client';

import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 relative overflow-hidden">
      {/* Background radial glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] bg-pink-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Navigation Header */}
      <nav className="border-b border-zinc-900 bg-black/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
              W
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400 bg-clip-text text-transparent tracking-tight">
              WEBMAKE
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-8 text-sm text-zinc-400">
            <a href="#how-it-works" className="hover:text-zinc-200 transition-colors">How it Works</a>
            <a href="#features" className="hover:text-zinc-200 transition-colors">Platform Modules</a>
            <a href="#pricing" className="hover:text-zinc-200 transition-colors">Pricing</a>
          </div>

          <div className="flex items-center space-x-4">
            <Link 
              href="/login" 
              className="text-sm font-medium text-zinc-300 hover:text-zinc-100 px-4 py-2 rounded-lg hover:bg-zinc-900/60 transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/register" 
              className="text-sm font-semibold text-zinc-950 bg-zinc-100 hover:bg-zinc-200 px-4 py-2 rounded-lg transition-colors shadow-md shadow-zinc-100/10"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 max-w-7xl mx-auto text-center space-y-8 z-10">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-950/10 text-indigo-400 text-xs font-semibold tracking-wider uppercase mb-4 shadow-inner">
          <span>✨ Nexsembly v1.0 Launching</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight max-w-4xl mx-auto leading-[1.1] bg-gradient-to-b from-zinc-50 via-zinc-100 to-zinc-500 bg-clip-text text-transparent">
          Build Production Software <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-500 bg-clip-text text-transparent">
            by Assembly, Not Code.
          </span>
        </h1>

        <p className="text-zinc-400 text-base md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
          The first Software Factory as a Service (SFaaS). Describe your idea, select a template, snap features together like Lego bricks, and get a fully hosted codebase deployed in minutes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/register"
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-95 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-500/25 flex items-center justify-center space-x-2"
          >
            <span>Start Building Now</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-8 py-3.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-200 hover:text-zinc-100 font-bold rounded-xl transition-all flex items-center justify-center space-x-2"
          >
            <span>How it Works</span>
          </a>
        </div>

        {/* Hero Interactive App Teaser */}
        <div className="pt-16 max-w-5xl mx-auto relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
          
          <div className="relative bg-[#0d0d10] border border-zinc-800/80 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
            {/* Window chrome header */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6">
              <div className="flex space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="px-3 py-1 bg-zinc-900 rounded-md text-xs text-zinc-500 font-mono">
                webmake.app/dashboard/builder
              </div>
              <div className="w-12" />
            </div>

            {/* Simulated UI assembly area */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              {/* Left pane: Templates */}
              <div className="bg-[#121215] border border-zinc-900 rounded-xl p-4 space-y-4">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">1. Select Frame</span>
                <div className="p-3 bg-zinc-900/60 border border-indigo-500/30 rounded-lg space-y-1 shadow-inner">
                  <div className="text-sm font-semibold text-zinc-200">E-Commerce Base</div>
                  <div className="text-[11px] text-zinc-500">NextJS + Prisma + Stripe checkout</div>
                </div>
                <div className="p-3 bg-zinc-900/20 border border-zinc-900 rounded-lg space-y-1">
                  <div className="text-sm font-semibold text-zinc-400">LMS / Course Portal</div>
                  <div className="text-[11px] text-zinc-600">Video streaming & quiz modules</div>
                </div>
              </div>

              {/* Middle pane: Snap Modules */}
              <div className="bg-[#121215] border border-zinc-900 rounded-xl p-4 space-y-4">
                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">2. Snap Modules</span>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2.5 bg-indigo-950/20 border border-indigo-900/40 rounded-lg">
                    <span className="text-xs font-semibold text-zinc-200">🔑 Authentication</span>
                    <span className="text-[10px] text-indigo-400 font-bold">SNAPPED</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-purple-950/20 border border-purple-900/40 rounded-lg">
                    <span className="text-xs font-semibold text-zinc-200">💳 Stripe Wallet</span>
                    <span className="text-[10px] text-purple-400 font-bold">SNAPPED</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 bg-zinc-900 border border-zinc-850 rounded-lg group-hover:border-zinc-700 transition-colors">
                    <span className="text-xs font-semibold text-zinc-400">💬 AI Chatbot Assistant</span>
                    <span className="text-[10px] text-zinc-500 hover:text-zinc-300 cursor-pointer">+ Add</span>
                  </div>
                </div>
              </div>

              {/* Right pane: Deploy Output */}
              <div className="bg-[#121215] border border-zinc-900 rounded-xl p-4 space-y-4 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider block mb-4">3. Deploy Status</span>
                  <div className="space-y-3 font-mono text-[11px]">
                    <div className="flex items-center space-x-2 text-zinc-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                      <span>Resolving dependencies...</span>
                    </div>
                    <div className="text-green-400/90">✓ Schema push completed successfully.</div>
                    <div className="text-indigo-400/90">→ Code generated (109 packages linked)</div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-900">
                  <button className="w-full py-2.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white text-xs font-bold rounded-lg shadow-md">
                    Assemble & Go Live
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="border-t border-zinc-900 bg-black/20 py-24 px-6 relative z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-100">The 3-Step Assembly Loop</h2>
            <p className="text-zinc-500 text-sm md:text-base max-w-xl mx-auto">
              How WEBMAKE builds custom software products without writing custom developer code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-950 border border-zinc-900/60 p-8 rounded-2xl space-y-4 hover:border-zinc-800 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center font-bold text-indigo-400 text-lg group-hover:scale-105 transition-transform">
                1
              </div>
              <h3 className="text-lg font-bold text-zinc-200">Select Template Frame</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Choose the structural framework of your app (e.g., store backend, user directory, dashboard setup) optimized for speed and scaling.
              </p>
            </div>

            <div className="bg-zinc-950 border border-zinc-900/60 p-8 rounded-2xl space-y-4 hover:border-zinc-800 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center font-bold text-purple-400 text-lg group-hover:scale-105 transition-transform">
                2
              </div>
              <h3 className="text-lg font-bold text-zinc-200">Snap Feature Modules</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Add verified functional blocks like Stripe checkouts, user authentication, chat modules, or notifications with zero database schema mismatch.
              </p>
            </div>

            <div className="bg-zinc-950 border border-zinc-900/60 p-8 rounded-2xl space-y-4 hover:border-zinc-800 transition-all group">
              <div className="w-12 h-12 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center font-bold text-pink-400 text-lg group-hover:scale-105 transition-transform">
                3
              </div>
              <h3 className="text-lg font-bold text-zinc-200">Instant Automated Deploy</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                The factory builds, generates type-safe database schemas, provisions servers, links custom domains, and rolls out your project instantly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature / Module Catalog section */}
      <section id="features" className="py-24 px-6 border-t border-zinc-900 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-zinc-100">Ready-To-Snap Modules</h2>
          <p className="text-zinc-500 text-sm md:text-base max-w-xl mx-auto">
            Choose from 100+ production-grade modules to snap directly into your software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 bg-zinc-900/30 border border-zinc-850 rounded-xl space-y-3">
            <span className="text-2xl">🔑</span>
            <h4 className="text-base font-bold text-zinc-200">Auth & User Roles</h4>
            <p className="text-zinc-500 text-xs leading-relaxed">JWT, OAuth2 (Google/GitHub), email verification, and two-factor auth.</p>
          </div>

          <div className="p-6 bg-zinc-900/30 border border-zinc-850 rounded-xl space-y-3">
            <span className="text-2xl">💳</span>
            <h4 className="text-base font-bold text-zinc-200">Stripe Payment Gateway</h4>
            <p className="text-zinc-500 text-xs leading-relaxed">One-time billing, pricing tables, auto-invoices, and subscriptions.</p>
          </div>

          <div className="p-6 bg-zinc-900/30 border border-zinc-850 rounded-xl space-y-3">
            <span className="text-2xl">💬</span>
            <h4 className="text-base font-bold text-zinc-200">Real-Time Chat & Support</h4>
            <p className="text-zinc-500 text-xs leading-relaxed">Websocket-enabled live chat, admin support tickets, and chat rooms.</p>
          </div>

          <div className="p-6 bg-zinc-900/30 border border-zinc-850 rounded-xl space-y-3">
            <span className="text-2xl">🤖</span>
            <h4 className="text-base font-bold text-zinc-200">Gemini AI Assistant</h4>
            <p className="text-zinc-500 text-xs leading-relaxed">Integrate interactive LLM recommendation engines and auto-processing.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-900 bg-black/60 py-12 px-6 text-zinc-600 text-center text-xs space-y-4">
        <p>© 2026 WEBMAKE Platform. Powered by Nexsembly (SFaaS).</p>
        <div className="flex justify-center space-x-6">
          <a href="#" className="hover:text-zinc-400">Terms</a>
          <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
          <a href="https://github.com" className="hover:text-zinc-400">GitHub Docs</a>
        </div>
      </footer>
    </div>
  );
}
