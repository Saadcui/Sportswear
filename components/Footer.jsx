'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MessageCircle, ArrowUpRight, MapPin } from 'lucide-react';
import {
  TEAM_SPORTS,
  APPAREL_MEGA_MENU,
  COMPANY_INFO,
  buildWhatsAppUrl,
} from '@/lib/constants';
import { useApp } from './AppProvider';

export default function Footer() {
  const pathname = usePathname();
  const { openQuoteModal, openSizeChart } = useApp();

  if (pathname?.startsWith('/admin')) return null;

  return (
    <footer id="contact" className="bg-[#0D0D0F] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-lg bg-[#E63946] flex items-center justify-center transform -skew-x-6">
                <span className="font-heading text-white text-2xl font-extrabold leading-none skew-x-6">
                  F
                </span>
              </div>
              <div>
                <span className="font-heading text-2xl font-extrabold tracking-tight text-white uppercase block leading-none">
                  FITERA
                </span>
                <span className="text-[10px] font-bold tracking-[0.26em] text-zinc-400 uppercase block mt-0.5">
                  SPORTS
                </span>
              </div>
            </Link>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              Engineered custom teamwear, sublimated match kits, and elite off-field apparel built for clubs, academies, and athletes worldwide.
            </p>
            <div className="space-y-2.5 pt-1 text-sm">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="flex items-center gap-2.5 text-zinc-300 hover:text-[#E63946] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#E63946] shrink-0" />
                {COMPANY_INFO.email}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-zinc-300 hover:text-[#25D366] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0" />
                {COMPANY_INFO.whatsappDisplay}
              </a>
              <div className="flex items-center gap-2.5 text-zinc-400">
                <MapPin className="w-4 h-4 text-zinc-500 shrink-0" />
                Global Export & Worldwide Delivery
              </div>
            </div>
          </div>

          {/* Team Sports */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-lg font-extrabold uppercase tracking-wider text-white mb-4">
              Team Sports
            </h3>
            <ul className="space-y-2">
              {TEAM_SPORTS.map((sport) => (
                <li key={sport.slug}>
                  <Link
                    href={`/products?category=${encodeURIComponent(sport.slug)}`}
                    className="text-sm text-zinc-400 hover:text-[#E63946] transition-colors inline-flex items-center gap-1"
                  >
                    {sport.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Apparel & Gear */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-lg font-extrabold uppercase tracking-wider text-white mb-4">
              Apparel & Gear
            </h3>
            <ul className="space-y-2">
              {APPAREL_MEGA_MENU.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/products?category=${encodeURIComponent(item.slug)}`}
                    className="text-sm text-zinc-400 hover:text-[#E63946] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading text-lg font-extrabold uppercase tracking-wider text-white">
              Custom Team Orders
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Need custom sublimation, player numbers, or bulk squad pricing? Get a tailored quote within 24 hours.
            </p>
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => openQuoteModal()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-xs uppercase tracking-widest py-3 px-4 transition-colors cursor-pointer"
              >
                Request Quote
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => openSizeChart('regular')}
                className="w-full inline-flex items-center justify-center rounded-lg border border-white/15 hover:border-white/40 text-zinc-200 font-bold text-xs uppercase tracking-widest py-3 px-4 transition-colors cursor-pointer"
              >
                Size Chart & Fit Guide
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/products" className="hover:text-zinc-300 transition-colors">
              Full Catalog
            </Link>
            <Link href="/admin" className="hover:text-zinc-300 transition-colors">
              Admin Login
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#25D366] transition-colors"
            >
              WhatsApp Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
