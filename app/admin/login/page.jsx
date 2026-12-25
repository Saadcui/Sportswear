'use client';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Lock, User, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { useApp } from '@/components/AppProvider';

function LoginFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useApp();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const nextUrl = searchParams.get('next') || '/admin';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Invalid credentials.');
      } else {
        showToast('Welcome back to Fitera Admin!');
        router.push(nextUrl.startsWith('/admin') ? nextUrl : '/admin');
        router.refresh();
      }
    } catch {
      setError('Unable to reach server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-md rounded-2xl bg-[#16161A] border border-white/10 shadow-2xl overflow-hidden"
    >
      <div className="p-8 border-b-4 border-[#E63946] bg-[#0D0D0F] text-center">
        <div className="w-12 h-12 mx-auto rounded-xl bg-[#E63946] flex items-center justify-center transform -skew-x-6 mb-4">
          <span className="font-heading text-white text-3xl font-extrabold skew-x-6">
            F
          </span>
        </div>
        <h1 className="font-heading text-3xl font-extrabold uppercase tracking-tight text-white">
          Admin Portal
        </h1>
        <p className="text-xs text-zinc-400 mt-1">
          Sign in to manage Fitera Sports catalog & Cloudinary assets
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-8 space-y-5">
        {error && (
          <div className="flex items-start gap-2.5 rounded-lg bg-[#E63946]/15 border border-[#E63946]/40 p-3 text-xs text-red-200">
            <AlertCircle className="w-4 h-4 text-[#E63946] shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
            Username
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
              className="w-full rounded-lg bg-[#0D0D0F] border border-white/15 pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#E63946]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-300 mb-1.5">
            Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full rounded-lg bg-[#0D0D0F] border border-white/15 pl-10 pr-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-[#E63946]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] disabled:opacity-60 text-white font-bold text-xs uppercase tracking-widest py-3.5 transition-colors cursor-pointer"
        >
          {loading && <Loader2 className="w-4 h-4 animate-spin" />}
          {loading ? 'Verifying...' : 'Sign In to Dashboard'}
        </button>

        <div className="text-center pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Storefront
          </Link>
        </div>
      </form>
    </motion.div>
  );
}

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-[#0D0D0F] bg-athletic-grid flex items-center justify-center p-4">
      <Suspense fallback={<div className="text-white text-sm">Loading...</div>}>
        <LoginFormInner />
      </Suspense>
    </div>
  );
}
