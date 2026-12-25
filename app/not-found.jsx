import Link from 'next/link';
import { ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0D0D0F] text-white flex items-center justify-center p-6 pt-28">
      <div className="max-w-lg w-full text-center space-y-6">
        <p className="font-heading text-8xl font-extrabold text-[#E63946] leading-none">
          404
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl font-extrabold uppercase tracking-tight">
          Page Not Found
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          The page or product you&apos;re looking for may have been moved or removed. Explore our full custom teamwear catalog instead.
        </p>
        <div className="flex flex-wrap gap-3 justify-center pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back Home
          </Link>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 hover:border-white text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 transition-colors"
          >
            <Search className="w-4 h-4" />
            Browse Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}
