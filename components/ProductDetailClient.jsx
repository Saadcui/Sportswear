'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Ruler,
  FileText,
  MessageCircle,
  ShieldCheck,
  Layers,
  Truck,
  Check,
} from 'lucide-react';
import { useApp } from './AppProvider';
import ProductCard from './ProductCard';
import {
  formatPrice,
  buildWhatsAppUrl,
  getDefaultFitTabForCategory,
  COMPANY_INFO,
} from '@/lib/constants';

export default function ProductDetailClient({ product, relatedProducts = [] }) {
  const { openQuoteModal, openSizeChart } = useApp();

  const images =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [{ url: '/images/sport-soccer.jpg', public_id: 'fallback' }];

  const sizes =
    Array.isArray(product.sizes) && product.sizes.length > 0
      ? product.sizes
      : ['M', 'L', 'XL'];

  const colors = Array.isArray(product.colors) ? product.colors : [];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(sizes[0]);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const selectedColor = colors[selectedColorIdx] || null;
  const activeImage = images[activeImageIdx] || images[0];

  const handleOpenQuote = () => {
    const prefParts = [];
    if (selectedSize) prefParts.push(`Size: ${selectedSize}`);
    if (selectedColor) prefParts.push(`Color: ${selectedColor.name}`);
    openQuoteModal({
      category: product.category,
      productTitle: product.title,
      preferences: prefParts.join(', '),
    });
  };

  const whatsappInquiryUrl = buildWhatsAppUrl(
    `Hi ${COMPANY_INFO.name}! I'm interested in:\n• Product: ${product.title}\n• Category: ${product.category}\n• Selected Size: ${selectedSize}\n${selectedColor ? `• Selected Color: ${selectedColor.name}\n` : ''}• Unit Price: ${formatPrice(product.price)}\n\nCould you share customization options and bulk pricing?`
  );

  const defaultFitTab = getDefaultFitTabForCategory(product.category);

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

            {/* Color Selector */}
            {colors.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0F]">
                    Color:{' '}
                    <span className="text-zinc-500 font-semibold">
                      {selectedColor?.name}
                    </span>
                  </span>
                  <span className="text-[11px] text-zinc-500">
                    Custom Pantone matching available
                  </span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {colors.map((swatch, idx) => {
                    const isSelected = idx === selectedColorIdx;
                    return (
                      <button
                        key={`${swatch.name}-${idx}`}
                        type="button"
                        onClick={() => setSelectedColorIdx(idx)}
                        className={`inline-flex items-center gap-2 rounded-full pl-2 pr-3.5 py-1.5 border text-xs font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? 'border-[#0D0D0F] bg-[#0D0D0F] text-white'
                            : 'border-zinc-300 bg-white text-zinc-700 hover:border-[#0D0D0F]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-zinc-300 flex items-center justify-center"
                          style={{ backgroundColor: swatch.hex }}
                        >
                          {isSelected && (
                            <Check
                              className={`w-2.5 h-2.5 ${
                                swatch.hex.toLowerCase() === '#ffffff'
                                  ? 'text-[#0D0D0F]'
                                  : 'text-white'
                              }`}
                            />
                          )}
                        </span>
                        {swatch.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Selector + Fit Guide */}
            <div className="space-y-2.5 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0D0D0F]">
                  Select Size:{' '}
                  <span className="text-[#E63946]">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => openSizeChart(defaultFitTab)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0D0D0F] hover:text-[#E63946] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  Size Chart & Fit Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {sizes.map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`min-w-[56px] px-4 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0D0D0F] text-white border-[#0D0D0F] shadow-md'
                          : 'bg-white text-[#0D0D0F] border-zinc-300 hover:border-[#0D0D0F]'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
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
