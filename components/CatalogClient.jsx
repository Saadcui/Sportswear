'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X, FileText } from 'lucide-react';
import ProductCard from './ProductCard';
import { ProductCardSkeleton } from './MotionWrappers';
import { CATEGORY_NAMES, TEAM_SPORTS, APPAREL_AND_GEAR } from '@/lib/constants';
import { useApp } from './AppProvider';

export default function CatalogClient({ initialProducts = [] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { openQuoteModal } = useApp();

  const initialCat = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [category, setCategory] = useState(initialCat);
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState('newest');
  const [products, setProducts] = useState(initialProducts);
  const [loading, setLoading] = useState(false);

  // Sync URL query params into state when navigating via mega-menu
  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    const paramSearch = searchParams.get('search') || '';
    setCategory(paramCat);
    setSearch(paramSearch);
  }, [searchParams]);

  // Refetch live products when switching categories/search on mount
  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch('/api/products', { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      } catch {
        // Keep initial SSR products
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCategoryClick = (cat) => {
    setCategory(cat);
    const params = new URLSearchParams();
    if (cat !== 'All') params.set('category', cat);
    if (search.trim()) params.set('search', search.trim());
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : '/products', { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = products.filter((p) => {
      const catMatch =
        category === 'All' ||
        p.category.toLowerCase() === category.toLowerCase();
      if (!catMatch) return false;
      if (!q) return true;
      const hay = [p.title, p.category, p.description, p.fabricSpecs]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    list = [...list];
    if (sort === 'price-asc') {
      list.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sort === 'price-desc') {
      list.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sort === 'title-asc') {
      list.sort((a, b) => a.title.localeCompare(b.title));
    } else {
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    }
    return list;
  }, [products, category, search, sort]);

  const activeCategoryMeta = [...TEAM_SPORTS, ...APPAREL_AND_GEAR].find(
    (c) => c.name.toLowerCase() === category.toLowerCase()
  );

  const tabs = ['All', ...CATEGORY_NAMES];

  return (
    <div className="min-h-screen bg-[#F4F4F5] pt-20">
      {/* Dark Catalog Header */}
      <section className="bg-[#0D0D0F] text-white py-14 border-b-4 border-[#E63946] bg-athletic-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
              {activeCategoryMeta ? activeCategoryMeta.group : 'Full Performance Catalog'}
            </span>
            <h1 className="font-heading text-5xl sm:text-6xl font-extrabold uppercase tracking-tight leading-none mt-2">
              {category === 'All' ? 'All Teamwear & Gear' : category}
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 mt-3 max-w-2xl">
              {activeCategoryMeta
                ? activeCategoryMeta.tagline
                : 'Explore customizable team jerseys, pro-cut padded kits, and elite training apparel ready for sublimation and embroidery.'}
            </p>
          </div>
          <button
            onClick={() =>
              openQuoteModal(
                category !== 'All' ? { category } : null
              )
            }
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 transition-colors cursor-pointer shrink-0"
          >
            <FileText className="w-4 h-4" />
            Custom Order Quote
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Search & Sort Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-white rounded-2xl p-4 border border-zinc-200 shadow-xs">
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by sport, product title, or fabric spec..."
              className="w-full rounded-lg border border-zinc-200 bg-[#F4F4F5] pl-10 pr-9 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white transition-colors"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-[#0D0D0F]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-zinc-500 whitespace-nowrap">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </span>
            <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-[#F4F4F5] px-3 py-2">
              <SlidersHorizontal className="w-4 h-4 text-zinc-500 shrink-0" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort products"
                className="text-xs font-bold uppercase tracking-wider bg-transparent focus:outline-none text-[#0D0D0F] cursor-pointer"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="title-asc">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Animated layoutId Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map((tab) => {
            const isActive = category.toLowerCase() === tab.toLowerCase();
            return (
              <button
                key={tab}
                onClick={() => handleCategoryClick(tab)}
                className={`relative shrink-0 px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-zinc-700 bg-white border border-zinc-200 hover:border-[#0D0D0F]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="catalogCategoryPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0D0D0F]"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {loading && filteredProducts.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-white border border-dashed border-zinc-300 py-20 px-6 text-center space-y-4">
            <h2 className="font-heading text-3xl font-extrabold uppercase text-[#0D0D0F]">
              No Matching Products
            </h2>
            <p className="text-sm text-zinc-500 max-w-md mx-auto">
              We couldn&apos;t find any products matching your filters. Try clearing your search or request a custom design tailored to your team.
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-2">
              <button
                onClick={() => {
                  setSearch('');
                  handleCategoryClick('All');
                }}
                className="px-6 py-2.5 rounded-lg bg-[#0D0D0F] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Reset Filters
              </button>
              <button
                onClick={() => openQuoteModal(category !== 'All' ? { category } : null)}
                className="px-6 py-2.5 rounded-lg bg-[#E63946] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
              >
                Request Custom Design
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
