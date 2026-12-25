'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Eye, FileText } from 'lucide-react';
import { formatPrice } from '@/lib/constants';
import { useApp } from './AppProvider';

export default function ProductCard({ product }) {
  const { openQuoteModal } = useApp();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);

  const imageUrl = product.images?.[0]?.url || '/images/sport-basketball.jpg';
  const colors = Array.isArray(product.colors) ? product.colors : [];
  const activeColor = colors[selectedColorIdx] || null;

  const handleQuickQuote = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openQuoteModal({
      category: product.category,
      productTitle: product.title,
      preferences: activeColor ? `Color: ${activeColor.name}` : '',
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col rounded-2xl bg-white border border-zinc-200 hover:border-[#0D0D0F] overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300"
    >
      {/* Image Area */}
      <Link href={`/products/${product.id}`} className="relative aspect-[3/4] bg-[#16161A] overflow-hidden block">
        <Image
          src={imageUrl}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />

        {/* Subtle Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 opacity-70 group-hover:opacity-90 transition-opacity" />

        {/* Category Badge */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-md bg-[#0D0D0F]/85 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
            {product.category}
          </span>
          {product.featured && (
            <span className="px-2.5 py-1 rounded-md bg-[#E63946] text-white text-[10px] font-bold uppercase tracking-wider">
              Featured
            </span>
          )}
        </div>

        {/* Slide-up Hover Actions Overlay */}
        <div className="absolute inset-x-3 bottom-3 flex flex-col gap-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex gap-2">
            <span className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-white text-[#0D0D0F] font-bold text-[11px] uppercase tracking-wider py-2.5 shadow-lg">
              <Eye className="w-3.5 h-3.5" />
              Quick View
            </span>
            <button
              type="button"
              onClick={handleQuickQuote}
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-[11px] uppercase tracking-wider py-2.5 shadow-lg transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              Quote
            </button>
          </div>
        </div>
      </Link>

      {/* Details */}
      <div className="p-4 flex flex-col flex-1 justify-between gap-3">
        <div>
          <Link href={`/products/${product.id}`}>
            <h3 className="font-heading text-xl font-extrabold uppercase tracking-tight text-[#0D0D0F] group-hover:text-[#E63946] transition-colors leading-tight line-clamp-2">
              {product.title}
            </h3>
          </Link>
          {product.sizes?.length > 0 && (
            <p className="text-[11px] text-zinc-500 mt-1">
              Sizes: {product.sizes.slice(0, 4).join(', ')}
              {product.sizes.length > 4 ? ` +${product.sizes.length - 4}` : ''}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-zinc-100">
          <div>
            <span className="font-heading text-2xl font-extrabold text-[#0D0D0F] leading-none">
              {formatPrice(product.price)}
            </span>
            <span className="text-[10px] font-semibold text-zinc-400 ml-1 uppercase">
              / Unit
            </span>
          </div>

          {/* Interactive Color Swatches */}
          {colors.length > 0 && (
            <div className="flex items-center gap-1.5" aria-label="Color options">
              {colors.slice(0, 4).map((swatch, idx) => {
                const isSelected = idx === selectedColorIdx;
                return (
                  <motion.button
                    key={`${swatch.name}-${idx}`}
                    type="button"
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedColorIdx(idx)}
                    title={swatch.name}
                    aria-label={`Select color ${swatch.name}`}
                    className={`w-4 h-4 rounded-full transition-all cursor-pointer ${
                      isSelected
                        ? 'ring-2 ring-offset-2 ring-[#E63946]'
                        : 'ring-1 ring-zinc-300'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
