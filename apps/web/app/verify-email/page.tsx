'use client';

import React, { useEffect, useState, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { getErrorMessage } from '@repo/utils';
import { apiRequest } from '../../lib/api';

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('Verifying your email address...');
  const hasCalled = useRef(false);

  useEffect(() => {
    if (hasCalled.current) return;
    hasCalled.current = true;

    if (!token) {
      setStatus('error');
      setMessage('Missing verification token. Please check your verification link.');
      return;
    }

    const verify = async () => {
      try {
        const res = await apiRequest('/v1/auth/verify-email', {
          method: 'POST',
          body: JSON.stringify({ token }),
        });

        if (res.success) {
          setStatus('success');
          setMessage('Your email has been verified! You can now log in to your account.');
        } else {
          setStatus('error');
          setMessage(res.data?.message || 'Verification failed. The token may be invalid or expired.');
        }
      } catch (err: unknown) {
        setStatus('error');
        setMessage(getErrorMessage(err, 'An error occurred during verification.'));
      }
    };

    verify();
  }, [token]);

  return (
    <div className="mb-8">
      {status === 'loading' && (
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 border-4 border-t-zinc-400 border-zinc-800 rounded-full animate-spin mb-4" />
          <p className="text-zinc-400 text-sm">{message}</p>
        </div>
      )}

      {status === 'success' && (
        <div className="p-4 bg-emerald-950/30 border border-emerald-900/50 rounded-lg text-emerald-200 text-sm">
          {message}
        </div>
      )}

      {status === 'error' && (
        <div className="p-4 bg-red-950/30 border border-red-900/50 rounded-lg text-red-200 text-sm">
          {message}
        </div>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4 py-12 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-md bg-[#18181b]/50 backdrop-blur-xl border border-zinc-800 p-8 rounded-2xl shadow-2xl relative z-10 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-100 to-zinc-400 bg-clip-text text-transparent mb-6">
          Email Verification
        </h1>

        <Suspense fallback={
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 border-4 border-t-zinc-400 border-zinc-800 rounded-full animate-spin mb-4" />
            <p className="text-zinc-400 text-sm">Loading verification details...</p>
          </div>
        }>
          <VerifyEmailContent />
        </Suspense>

        <Link
          href="/login"
          className="inline-block w-full py-3 px-4 bg-zinc-100 hover:bg-zinc-200 text-zinc-950 font-semibold rounded-lg transition-colors"
        >
          Go to Sign In
        </Link>
      </div>
    </div>
  );
}
