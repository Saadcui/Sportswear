'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronDown,
  Search,
  Menu,
  X,
  ArrowRight,
  FileText,
} from 'lucide-react';
import { TEAM_SPORTS, APPAREL_MEGA_MENU, COMPANY_INFO } from '@/lib/constants';
import { useApp } from './AppProvider';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { openQuoteModal } = useApp();

  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null); // 'sports' | 'gear' | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState('sports');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const closeTimerRef = useRef(null);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  const handleMenuEnter = (key) => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setActiveMenu(key);
  };

  const handleMenuLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 160);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    if (q) {
      router.push(`/products?search=${encodeURIComponent(q)}`);
    } else {
      router.push('/products');
    }
  };

  // Hide storefront navbar inside /admin dashboard routes (login keeps a link back)
  if (pathname?.startsWith('/admin')) return null;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0D0D0F]/95 backdrop-blur-xl shadow-xl border-b border-white/10'
          : 'bg-[#0D0D0F]/80 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3 gap-4">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="relative w-9 h-9 rounded-lg bg-[#E63946] flex items-center justify-center transform -skew-x-6 group-hover:skew-x-0 transition-transform">
              <span className="font-heading text-white text-2xl font-extrabold leading-none tracking-tighter skew-x-6 group-hover:skew-x-0 transition-transform">
                F
              </span>
            </div>
            <div className="leading-none">
              <span className="font-heading text-2xl font-extrabold tracking-tight text-white uppercase block">
                FITERA
              </span>
              <span className="text-[9px] font-bold tracking-[0.26em] text-zinc-400 uppercase block -mt-0.5">
                SPORTS
              </span>
            </div>
          </Link>

          {/* Desktop Center Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* Team Sports Mega Menu Trigger */}
            <div
              onMouseEnter={() => handleMenuEnter('sports')}
              onMouseLeave={handleMenuLeave}
              className="relative"
            >
              <button
                onClick={() =>
                  setActiveMenu((prev) => (prev === 'sports' ? null : 'sports'))
                }
                className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeMenu === 'sports'
                    ? 'text-[#E63946] bg-white/5'
                    : 'text-zinc-200 hover:text-white hover:bg-white/5'
                }`}
              >
                Team Sports
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === 'sports' ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {/* Apparel & Gear Mega Menu Trigger */}
            <div
              onMouseEnter={() => handleMenuEnter('gear')}
              onMouseLeave={handleMenuLeave}
              className="relative"
            >
              <button
                onClick={() => setActiveMenu((prev) => (prev === 'gear' ? null : 'gear'))}
                className={`flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeMenu === 'gear'
                    ? 'text-[#E63946] bg-white/5'
                    : 'text-zinc-200 hover:text-white hover:bg-white/5'
                }`}
              >
                Apparel & Gear
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    activeMenu === 'gear' ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            <button
              onClick={() => openQuoteModal()}
              className="px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-zinc-200 hover:text-[#E63946] hover:bg-white/5 transition-colors cursor-pointer"
            >
              Custom Orders
            </button>
            <Link
              href="/#about"
              className="px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-zinc-200 hover:text-white hover:bg-white/5 transition-colors"
            >
              About
            </Link>
            <Link
              href="/#contact"
              className="px-3.5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider text-zinc-200 hover:text-white hover:bg-white/5 transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search Toggle */}
            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search catalog"
              className="p-2.5 rounded-lg text-zinc-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {/* Desktop Quote CTA */}
            <button
              onClick={() => openQuoteModal()}
              className="hidden md:inline-flex items-center gap-1.5 ml-1 px-4 py-2 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              Request Quote
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="lg:hidden p-2.5 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Slide-Down Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="bg-[#16161A] border-t border-white/10 px-4 py-3.5"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto flex items-center gap-2"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search jerseys, tracksuits, hoodies, soccer, hockey..."
                  className="w-full rounded-lg bg-[#0D0D0F] border border-white/15 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#E63946]"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2.5 rounded-lg text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Mega-Menus */}
      <AnimatePresence>
        {activeMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => handleMenuEnter(activeMenu)}
            onMouseLeave={handleMenuLeave}
            className="hidden lg:block absolute left-0 right-0 top-full bg-[#0D0D0F]/98 backdrop-blur-xl border-b border-white/10 shadow-2xl"
          >
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
              {activeMenu === 'sports' ? (
                <div className="grid grid-cols-12 gap-8">
                  <div className="col-span-9">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E63946]">
                        Team Sports — 7 Disciplines
                      </span>
                      <Link
                        href="/products"
                        onClick={() => setActiveMenu(null)}
                        className="text-xs font-semibold text-zinc-400 hover:text-white inline-flex items-center gap-1 transition-colors"
                      >
                        View All Products <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-4 gap-3.5">
                      {TEAM_SPORTS.map((sport) => (
                        <Link
                          key={sport.slug}
                          href={`/products?category=${encodeURIComponent(sport.slug)}`}
                          onClick={() => setActiveMenu(null)}
                          className="group flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 hover:border-[#E63946]/50 transition-all"
                        >
                          <div className="relative w-12 h-14 rounded-lg overflow-hidden shrink-0 bg-zinc-800">
                            <Image
                              src={sport.image}
                              alt={sport.name}
                              fill
                              sizes="48px"
                              className="object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-heading text-lg font-bold uppercase text-white group-hover:text-[#E63946] transition-colors leading-tight">
                              {sport.name}
                            </p>
                            <p className="text-[11px] text-zinc-400 truncate">
                              {sport.fitProfile}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Promo Callout */}
                  <div className="col-span-3 rounded-xl bg-gradient-to-br from-[#E63946] to-[#991B1B] p-5 text-white flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-white/80">
                        Custom Sublimation
                      </span>
                      <h3 className="font-heading text-2xl font-extrabold uppercase leading-tight mt-1">
                        Outfit Your Entire Squad
                      </h3>
                      <p className="text-xs text-white/90 mt-2 leading-relaxed">
                        Free digital mockups, pro-cut sizing & bulk pricing starting at 10 sets.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setActiveMenu(null);
                        openQuoteModal();
                      }}
                      className="mt-4 w-full py-2.5 rounded-lg bg-[#0D0D0F] hover:bg-black text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      Request Quote
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-5">
                  {APPAREL_MEGA_MENU.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/products?category=${encodeURIComponent(item.slug)}`}
                      onClick={() => setActiveMenu(null)}
                      className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-zinc-900 border border-white/10 hover:border-[#E63946] transition-all"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="300px"
                        className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E63946]">
                          Apparel & Gear
                        </span>
                        <h3 className="font-heading text-2xl font-extrabold uppercase text-white flex items-center justify-between">
                          {item.name}
                          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-[#0D0D0F] border-t border-white/10 overflow-hidden max-h-[82vh] overflow-y-auto"
          >
            <div className="px-4 py-5 space-y-2">
              {/* Team Sports Accordion */}
              <div className="rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden">
                <button
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'sports' ? null : 'sports'))
                  }
                  className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-bold uppercase tracking-wider text-white"
                >
                  <span>Team Sports</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileAccordion === 'sports' ? 'rotate-180 text-[#E63946]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileAccordion === 'sports' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-white/10"
                    >
                      <div className="grid grid-cols-2 gap-1 p-2">
                        {TEAM_SPORTS.map((sport) => (
                          <Link
                            key={sport.slug}
                            href={`/products?category=${encodeURIComponent(sport.slug)}`}
                            onClick={() => setMobileOpen(false)}
                            className="px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
                          >
                            {sport.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Apparel & Gear Accordion */}
              <div className="rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden">
                <button
                  onClick={() =>
                    setMobileAccordion((prev) => (prev === 'gear' ? null : 'gear'))
                  }
                  className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-bold uppercase tracking-wider text-white"
                >
                  <span>Apparel & Gear</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileAccordion === 'gear' ? 'rotate-180 text-[#E63946]' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileAccordion === 'gear' && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-white/10"
                    >
                      <div className="grid grid-cols-2 gap-1 p-2">
                        {APPAREL_MEGA_MENU.map((item) => (
                          <Link
                            key={item.slug}
                            href={`/products?category=${encodeURIComponent(item.slug)}`}
                            onClick={() => setMobileOpen(false)}
                            className="px-3 py-2.5 rounded-lg text-sm font-medium text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
                          >
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider text-zinc-200 hover:bg-white/10"
              >
                All Products
              </Link>
              <Link
                href="/#about"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider text-zinc-200 hover:bg-white/10"
              >
                About {COMPANY_INFO.name}
              </Link>
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="block px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-wider text-zinc-200 hover:bg-white/10"
              >
                Contact
              </Link>

              <div className="pt-2">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    openQuoteModal();
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-sm uppercase tracking-wider transition-colors"
                >
                  Request Custom Team Quote
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
