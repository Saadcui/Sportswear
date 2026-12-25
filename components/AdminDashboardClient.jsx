'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Plus,
  Trash2,
  LogOut,
  Package,
  Layers,
  ExternalLink,
  Search,
  X,
  Loader2,
  ArrowLeft,
  Inbox,
  MessageCircle,
  Mail,
  Users,
  Calendar,
} from 'lucide-react';
import AdminProductForm from './AdminProductForm';
import { useApp } from './AppProvider';
import { formatPrice, CATEGORY_NAMES } from '@/lib/constants';

const QUOTE_STATUSES = ['New', 'Contacted', 'Quoted', 'Closed'];

const STATUS_BADGE_STYLES = {
  New: 'bg-[#E63946]/15 text-[#E63946] border-[#E63946]/30',
  Contacted: 'bg-blue-100 text-blue-700 border-blue-200',
  Quoted: 'bg-amber-100 text-amber-800 border-amber-200',
  Closed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
};

function formatDate(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return iso;
  }
}

export default function AdminDashboardClient({
  initialProducts = [],
  initialQuotes = [],
  username = 'admin',
}) {
  const router = useRouter();
  const { showToast } = useApp();

  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'quotes'
  const [products, setProducts] = useState(initialProducts);
  const [quotes, setQuotes] = useState(initialQuotes);

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [quoteStatusFilter, setQuoteStatusFilter] = useState('All');
  const [quoteSearch, setQuoteSearch] = useState('');

  const [showAddModal, setShowAddModal] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [deletingQuoteId, setDeletingQuoteId] = useState(null);
  const [updatingQuoteId, setUpdatingQuoteId] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const uniqueCategoriesCount = useMemo(
    () => new Set(products.map((p) => p.category)).size,
    [products]
  );

  const newQuotesCount = useMemo(
    () => quotes.filter((q) => q.status === 'New').length,
    [quotes]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = categoryFilter === 'All' || p.category === categoryFilter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [products, search, categoryFilter]);

  const filteredQuotes = useMemo(() => {
    const q = quoteSearch.trim().toLowerCase();
    return quotes.filter((item) => {
      const statusOk =
        quoteStatusFilter === 'All' || item.status === quoteStatusFilter;
      if (!statusOk) return false;
      if (!q) return true;
      const hay = [
        item.fullName,
        item.email,
        item.phone,
        item.teamName,
        item.category,
        item.productTitle,
        item.message,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [quotes, quoteSearch, quoteStatusFilter]);

  const handleCreated = (newProduct) => {
    setProducts((prev) => [newProduct, ...prev]);
    setShowAddModal(false);
  };

  const handleDeleteProduct = async (product) => {
    const confirmed = window.confirm(
      `Delete "${product.title}"?\n\nThis will permanently remove it from MongoDB and delete all associated Cloudinary images.`
    );
    if (!confirmed) return;

    setDeletingId(product.id);
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Failed to delete product.', 'error');
      } else {
        setProducts((prev) => prev.filter((p) => p.id !== product.id));
        showToast(`Deleted "${product.title}" and cleaned up images.`);
      }
    } catch {
      showToast('Network error while deleting product.', 'error');
    } finally {
      setDeletingId(null);
    }
  };

  const handleUpdateQuoteStatus = async (quoteId, nextStatus) => {
    setUpdatingQuoteId(quoteId);
    try {
      const res = await fetch(`/api/quotes/${quoteId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Failed to update quote status.', 'error');
      } else {
        setQuotes((prev) =>
          prev.map((q) => (q.id === quoteId ? data.quote : q))
        );
        showToast(`Quote status updated to "${nextStatus}".`);
      }
    } catch {
      showToast('Network error while updating status.', 'error');
    } finally {
      setUpdatingQuoteId(null);
    }
  };

  const handleDeleteQuote = async (quote) => {
    const confirmed = window.confirm(
      `Delete quote request from "${quote.fullName}"?\n\nThis will permanently remove it from MongoDB.`
    );
    if (!confirmed) return;

    setDeletingQuoteId(quote.id);
    try {
      const res = await fetch(`/api/quotes/${quote.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) {
        showToast(data.error || 'Failed to delete quote.', 'error');
      } else {
        setQuotes((prev) => prev.filter((q) => q.id !== quote.id));
        showToast('Quote request deleted.');
      }
    } catch {
      showToast('Network error while deleting quote.', 'error');
    } finally {
      setDeletingQuoteId(null);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      showToast('Signed out successfully.');
      router.push('/admin/login');
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F4F5]">
      {/* Dark Admin Header */}
      <header className="bg-[#0D0D0F] text-white border-b-4 border-[#E63946] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg bg-[#E63946] flex items-center justify-center transform -skew-x-6">
              <span className="font-heading text-white text-2xl font-extrabold skew-x-6">
                F
              </span>
            </div>
            <div className="leading-none">
              <span className="font-heading text-xl font-extrabold uppercase tracking-tight block">
                FITERA ADMIN
              </span>
              <span className="text-[10px] font-semibold text-zinc-400 uppercase tracking-widest">
                Signed in as {username}
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-white/15 hover:border-white/40 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-zinc-200 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Storefront
            </Link>
            <button
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add New Product</span>
              <span className="sm:hidden">Add</span>
            </button>
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider px-3.5 py-2.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-white border border-zinc-200 p-6 flex items-center justify-between shadow-xs">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Total Products
              </p>
              <p className="font-heading text-5xl font-extrabold text-[#0D0D0F] mt-1 leading-none">
                {products.length}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#0D0D0F] text-white flex items-center justify-center">
              <Package className="w-6 h-6" />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-zinc-200 p-6 flex items-center justify-between shadow-xs">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Active Categories
              </p>
              <p className="font-heading text-5xl font-extrabold text-[#0D0D0F] mt-1 leading-none">
                {uniqueCategoriesCount}
                <span className="text-xl text-zinc-400 font-bold ml-1">/ 11</span>
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-zinc-100 text-[#0D0D0F] flex items-center justify-center">
              <Layers className="w-6 h-6" />
            </div>
          </div>

          <button
            onClick={() => setActiveTab('quotes')}
            className="text-left rounded-2xl bg-white border border-zinc-200 hover:border-[#E63946] p-6 flex items-center justify-between shadow-xs transition-colors cursor-pointer"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Quote Requests
              </p>
              <p className="font-heading text-5xl font-extrabold text-[#E63946] mt-1 leading-none">
                {quotes.length}
                {newQuotesCount > 0 && (
                  <span className="text-xs font-sans font-bold uppercase tracking-wider bg-[#E63946] text-white px-2 py-0.5 rounded-full ml-2 align-middle">
                    {newQuotesCount} New
                  </span>
                )}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#E63946]/10 text-[#E63946] flex items-center justify-center">
              <Inbox className="w-6 h-6" />
            </div>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="inline-flex items-center gap-1 rounded-xl bg-white border border-zinc-200 p-1.5 shadow-xs">
          <button
            onClick={() => setActiveTab('products')}
            className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'products'
                ? 'text-white'
                : 'text-zinc-600 hover:text-[#0D0D0F]'
            }`}
          >
            {activeTab === 'products' && (
              <motion.span
                layoutId="adminTabPill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[#0D0D0F]"
              />
            )}
            <Package className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Products ({products.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('quotes')}
            className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
              activeTab === 'quotes'
                ? 'text-white'
                : 'text-zinc-600 hover:text-[#0D0D0F]'
            }`}
          >
            {activeTab === 'quotes' && (
              <motion.span
                layoutId="adminTabPill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[#0D0D0F]"
              />
            )}
            <Inbox className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Quote Requests ({quotes.length})</span>
            {newQuotesCount > 0 && (
              <span className="relative z-10 min-w-[18px] h-[18px] px-1 rounded-full bg-[#E63946] text-white text-[10px] font-extrabold flex items-center justify-center">
                {newQuotesCount}
              </span>
            )}
          </button>
        </div>

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter inventory by title or category..."
                  className="w-full rounded-lg border border-zinc-200 bg-[#F4F4F5] pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                />
              </div>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="rounded-lg border border-zinc-200 bg-[#F4F4F5] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#0D0D0F] focus:outline-none focus:ring-2 focus:ring-[#E63946]"
              >
                <option value="All">All Categories</option>
                {CATEGORY_NAMES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-2xl bg-white border border-zinc-200 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0D0D0F] text-white text-[11px] uppercase tracking-widest">
                      <th className="py-4 px-5 font-bold">Product</th>
                      <th className="py-4 px-5 font-bold">Category</th>
                      <th className="py-4 px-5 font-bold">Price</th>
                      <th className="py-4 px-5 font-bold">Sizes</th>
                      <th className="py-4 px-5 font-bold">Images</th>
                      <th className="py-4 px-5 font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-16 text-center text-zinc-500 text-sm">
                          No products found. Click <strong>Add New Product</strong> to publish one.
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((product) => (
                        <tr
                          key={product.id}
                          className="border-b border-zinc-100 hover:bg-[#F4F4F5]/60 transition-colors"
                        >
                          <td className="py-3.5 px-5">
                            <div className="flex items-center gap-3.5">
                              <div className="relative w-12 h-14 rounded-lg overflow-hidden bg-zinc-900 shrink-0 border border-zinc-200">
                                <Image
                                  src={product.images?.[0]?.url || '/images/sport-soccer.jpg'}
                                  alt={product.title}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <p className="font-heading text-lg font-extrabold uppercase text-[#0D0D0F] leading-tight truncate max-w-xs">
                                  {product.title}
                                </p>
                                <div className="flex items-center gap-2 mt-0.5">
                                  {product.featured && (
                                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">
                                      Featured
                                    </span>
                                  )}
                                  {product.isSeed && (
                                    <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-zinc-200 text-zinc-600">
                                      Sample
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-5">
                            <span className="inline-block px-2.5 py-1 rounded-md bg-[#0D0D0F] text-white text-[10px] font-bold uppercase tracking-wider">
                              {product.category}
                            </span>
                          </td>
                          <td className="py-3.5 px-5 font-heading text-xl font-extrabold text-[#0D0D0F]">
                            {formatPrice(product.price)}
                          </td>
                          <td className="py-3.5 px-5 text-xs text-zinc-600">
                            {(product.sizes || []).join(', ')}
                          </td>
                          <td className="py-3.5 px-5 text-xs font-semibold text-zinc-600">
                            {(product.images || []).length}
                          </td>
                          <td className="py-3.5 px-5 text-right">
                            <div className="inline-flex items-center gap-2">
                              <Link
                                href={`/products/${product.id}`}
                                target="_blank"
                                className="p-2 rounded-lg border border-zinc-200 text-zinc-600 hover:text-[#0D0D0F] hover:border-[#0D0D0F] transition-colors"
                                title="View live product page"
                              >
                                <ExternalLink className="w-4 h-4" />
                              </Link>
                              <button
                                onClick={() => handleDeleteProduct(product)}
                                disabled={deletingId === product.id}
                                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-red-50 hover:bg-[#E63946] text-[#E63946] hover:text-white border border-red-200 hover:border-[#E63946] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
                              >
                                {deletingId === product.id ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <Trash2 className="w-3.5 h-3.5" />
                                )}
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* QUOTES TAB */}
        {activeTab === 'quotes' && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-white border border-zinc-200 p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={quoteSearch}
                  onChange={(e) => setQuoteSearch(e.target.value)}
                  placeholder="Search quotes by name, team, email, sport..."
                  className="w-full rounded-lg border border-zinc-200 bg-[#F4F4F5] pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:bg-white"
                />
              </div>
              <select
                value={quoteStatusFilter}
                onChange={(e) => setQuoteStatusFilter(e.target.value)}
                className="rounded-lg border border-zinc-200 bg-[#F4F4F5] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#0D0D0F] focus:outline-none focus:ring-2 focus:ring-[#E63946]"
              >
                <option value="All">All Statuses</option>
                {QUOTE_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {filteredQuotes.length === 0 ? (
              <div className="rounded-2xl bg-white border border-dashed border-zinc-300 py-16 text-center space-y-2">
                <Inbox className="w-10 h-10 text-zinc-300 mx-auto" />
                <p className="font-heading text-2xl font-bold uppercase text-zinc-700">
                  No Quote Requests Yet
                </p>
                <p className="text-sm text-zinc-500">
                  Every quote submitted from the storefront Request Quote modal is stored here in MongoDB.
                </p>
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredQuotes.map((q) => {
                  const whatsappDigits = (q.phone || '').replace(/\D/g, '');
                  const badgeStyle =
                    STATUS_BADGE_STYLES[q.status] || STATUS_BADGE_STYLES.New;
                  return (
                    <div
                      key={q.id}
                      className="rounded-2xl bg-white border border-zinc-200 p-5 sm:p-6 shadow-xs space-y-4"
                    >
                      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-heading text-2xl font-extrabold uppercase text-[#0D0D0F] leading-none">
                              {q.fullName}
                            </h3>
                            <span
                              className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeStyle}`}
                            >
                              {q.status}
                            </span>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-[#0D0D0F] text-white">
                              {q.category}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-zinc-500 pt-1">
                            {q.teamName && (
                              <span className="inline-flex items-center gap-1 font-semibold text-zinc-700">
                                <Users className="w-3.5 h-3.5 text-[#E63946]" />
                                {q.teamName}
                              </span>
                            )}
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {formatDate(q.createdAt)}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={q.status}
                            disabled={updatingQuoteId === q.id}
                            onChange={(e) =>
                              handleUpdateQuoteStatus(q.id, e.target.value)
                            }
                            aria-label="Update quote status"
                            className="rounded-lg border border-zinc-300 bg-[#F4F4F5] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#0D0D0F] focus:outline-none focus:ring-2 focus:ring-[#E63946] cursor-pointer"
                          >
                            {QUOTE_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                          <button
                            onClick={() => handleDeleteQuote(q)}
                            disabled={deletingQuoteId === q.id}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-red-50 hover:bg-[#E63946] text-[#E63946] hover:text-white border border-red-200 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer disabled:opacity-50"
                          >
                            {deletingQuoteId === q.id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Trash2 className="w-3.5 h-3.5" />
                            )}
                            Delete
                          </button>
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs bg-[#F4F4F5] rounded-xl p-4">
                        <div>
                          <span className="text-zinc-500 font-bold uppercase block text-[10px] tracking-wider">
                            Email
                          </span>
                          <span className="font-semibold text-[#0D0D0F] break-all">
                            {q.email}
                          </span>
                        </div>
                        <div>
                          <span className="text-zinc-500 font-bold uppercase block text-[10px] tracking-wider">
                            Phone / WhatsApp
                          </span>
                          <span className="font-semibold text-[#0D0D0F]">{q.phone}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500 font-bold uppercase block text-[10px] tracking-wider">
                            Product Reference
                          </span>
                          <span className="font-semibold text-[#0D0D0F]">
                            {q.productTitle || 'General / Custom'}
                          </span>
                        </div>
                        <div>
                          <span className="text-zinc-500 font-bold uppercase block text-[10px] tracking-wider">
                            Qty & Preferences
                          </span>
                          <span className="font-semibold text-[#0D0D0F]">
                            {q.quantity ? `${q.quantity} pcs` : 'TBD'}
                            {q.preferences ? ` · ${q.preferences}` : ''}
                          </span>
                        </div>
                      </div>

                      {q.message && (
                        <div className="text-sm text-zinc-700 bg-white border-l-4 border-[#E63946] pl-4 py-1 whitespace-pre-line">
                          {q.message}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-2 pt-1">
                        {whatsappDigits && (
                          <a
                            href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                              `Hi ${q.fullName}, thanks for reaching out to Fitera Sports regarding your ${q.category} quote request!`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#25D366] hover:bg-[#1fb858] text-[#0D0D0F] font-bold text-xs uppercase tracking-wider px-4 py-2 transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            Reply on WhatsApp
                          </a>
                        )}
                        <a
                          href={`mailto:${q.email}?subject=${encodeURIComponent(
                            `Re: Your Fitera Sports Quote Request (${q.category})`
                          )}`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D0D0F] hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider px-4 py-2 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Email Customer
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Add New Product Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowAddModal(false)}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
            >
              <div className="bg-[#0D0D0F] text-white px-6 py-5 flex items-center justify-between border-b-4 border-[#E63946] shrink-0">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E63946]">
                    Catalog Manager
                  </span>
                  <h2 className="font-heading text-3xl font-extrabold uppercase tracking-tight leading-none mt-1">
                    Add New Product
                  </h2>
                </div>
                <button
                  onClick={() => setShowAddModal(false)}
                  aria-label="Close modal"
                  className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 overflow-y-auto">
                <AdminProductForm
                  onCreated={handleCreated}
                  onCancel={() => setShowAddModal(false)}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
