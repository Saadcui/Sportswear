'use client';

import React from 'react';
import Link from 'next/link';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function GlobalError({ error, reset }) {
  return (
    <div className="min-h-screen bg-[#0D0D0F] text-white flex items-center justify-center p-6 pt-28">
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#E63946]/15 border border-[#E63946]/40 flex items-center justify-center">
          <AlertTriangle className="w-8 h-8 text-[#E63946]" />
        </div>
        <h1 className="font-heading text-4xl font-extrabold uppercase tracking-tight">
          Something Went Wrong
        </h1>
        <p className="text-sm text-zinc-400">
          {error?.message || 'An unexpected error occurred while loading this page.'}
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <button
            onClick={() => reset?.()}
            className="inline-flex items-center gap-2 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg border border-white/20 hover:border-white text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
