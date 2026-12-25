'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  FileText,
  MessageCircle,
  ShieldCheck,
  Layers,
  Truck,
} from 'lucide-react';
import { useApp } from './AppProvider';
import ProductCard from './ProductCard';
import {
  formatPrice,
  buildWhatsAppUrl,
  COMPANY_INFO,
} from '@/lib/constants';

export default function ProductDetailClient({ product, relatedProducts = [] }) {
  const { openQuoteModal } = useApp();

  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [{ url: '/images/sport-soccer.jpg', public_id: 'fallback' }];

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const activeImage = images[activeImageIdx] || images[0];

  const handleOpenQuote = () => {
    openQuoteModal({
      category: product.category,
      productTitle: product.title,
    });
  };

  const whatsappInquiryUrl = buildWhatsAppUrl(
    `Hi ${COMPANY_INFO.name}! I'm interested in:\n• Product: ${product.title}\n• Category: ${product.category}\n• Unit Price: ${formatPrice(product.price)}\n\nCould you share customization options and bulk pricing?`
  );

  return (
    <div className="min-h-screen bg-white pt-24 pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-xs font-semibold text-zinc-500 mb-8 flex-wrap">
          <Link href="/" className="hover:text-[#0D0D0F] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link href="/products" className="hover:text-[#0D0D0F] transition-colors">
            Catalog
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <Link
            href={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-[#0D0D0F] transition-colors"
          >
            {product.category}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#0D0D0F] truncate max-w-xs">{product.title}</span>
        </nav>

        {/* Main 2-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#0D0D0F] border border-zinc-200">
              <motion.div
                key={activeImage.url}
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="relative w-full h-full"
              >
                <Image
                  src={activeImage.url}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
              <span className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-[#0D0D0F]/85 backdrop-blur-md text-white text-[11px] font-bold uppercase tracking-widest">
                {product.category}
              </span>
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
                {images.map((img, idx) => (
                  <button
                    key={img.public_id || idx}
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                      idx === activeImageIdx
                        ? 'border-[#E63946] ring-2 ring-[#E63946]/30'
                        : 'border-zinc-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={`${product.title} view ${idx + 1}`}
                      fill
                      sizes="100px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details & Controls */}
          <div className="lg:col-span-6 space-y-6 lg:sticky lg:top-24">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                {product.category} · Custom Ready
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl font-extrabold uppercase tracking-tight text-[#0D0D0F] leading-[0.95] mt-2">
                {product.title}
              </h1>
              <div className="flex items-baseline gap-3 mt-4">
                <span className="font-heading text-4xl font-extrabold text-[#0D0D0F]">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                  Base unit price · Bulk discounts on 10+ sets
                </span>
              </div>
            </div>

            {product.description && (
              <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
                {product.description}
              </p>
            )}

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <p className="text-xs text-zinc-500">
                Share your preferred sizes, colors, and custom details in the quote request.
              </p>
              <button
                type="button"
                onClick={handleOpenQuote}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-xs uppercase tracking-widest py-4 px-6 shadow-[0_10px_24px_rgba(230,57,70,0.35)] transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                Request Quote
              </button>

              <a
                href={whatsappInquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1fb858] text-[#0D0D0F] font-extrabold text-xs uppercase tracking-widest py-4 px-6 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp about this Product
              </a>
            </div>

            {/* Fabric Specs */}
            {product.fabricSpecs && (
              <div className="rounded-2xl bg-[#F4F4F5] border border-zinc-200 p-5 space-y-2">
                <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide text-[#0D0D0F]">
                  Fabric & Construction Specs
                </h3>
                <p className="text-sm text-zinc-700 leading-relaxed">
                  {product.fabricSpecs}
                </p>
              </div>
            )}

            {/* Quick Guarantees */}
            <div className="grid grid-cols-3 gap-3 pt-2 text-center">
              <div className="rounded-xl border border-zinc-200 p-3">
                <Layers className="w-5 h-5 mx-auto text-[#E63946] mb-1" />
                <p className="text-[11px] font-bold uppercase text-[#0D0D0F]">Sublimation</p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-3">
                <ShieldCheck className="w-5 h-5 mx-auto text-[#E63946] mb-1" />
                <p className="text-[11px] font-bold uppercase text-[#0D0D0F]">Pro Quality</p>
              </div>
              <div className="rounded-xl border border-zinc-200 p-3">
                <Truck className="w-5 h-5 mx-auto text-[#E63946] mb-1" />
                <p className="text-[11px] font-bold uppercase text-[#0D0D0F]">Global Ship</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20 pt-14 border-t border-zinc-200">
            <div className="flex items-end justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#E63946]">
                  Complete The Kit
                </span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#0D0D0F] mt-1">
                  You May Also Like
                </h2>
              </div>
              <Link
                href="/products"
                className="text-xs font-bold uppercase tracking-widest text-zinc-600 hover:text-[#E63946] transition-colors"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0D0D0F]/95 backdrop-blur-lg border-t border-white/15 px-4 py-3 flex gap-2.5 shadow-2xl">
        <button
          type="button"
          onClick={handleOpenQuote}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#E63946] text-white font-bold text-xs uppercase tracking-wider py-3"
        >
          <FileText className="w-4 h-4" />
          Request Quote
        </button>
        <a
          href={whatsappInquiryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] text-[#0D0D0F] font-extrabold text-xs uppercase tracking-wider py-3"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
