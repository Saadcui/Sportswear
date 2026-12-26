'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, FileText, ChevronDown } from 'lucide-react';
import { useApp } from './AppProvider';
import { SITE_IMAGES } from '@/lib/constants';

export default function Hero() {
  const { openQuoteModal } = useApp();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] w-full bg-[#0D0D0F] text-white overflow-hidden flex items-center pt-20"
    >
      {/* Parallax Background Image */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={SITE_IMAGES.hero}
          alt="Athlete sprinting in Fitera custom sportswear"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-85"
        />
      </motion.div>

      {/* High-Contrast Gradient Scrims */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0F] via-[#0D0D0F]/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0F] via-transparent to-[#0D0D0F]/40" />

      {/* Accent Vertical Stripe */}
      <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-1.5 bg-[#E63946]" />

      {/* Main Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full"
      >
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex w-fit max-w-[18rem] items-start gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-2.5 py-1 mb-4 sm:max-w-none sm:items-center sm:gap-2 sm:px-4 sm:py-1.5 sm:mb-6"
          >
            <span className="mt-1 w-1.5 h-1.5 shrink-0 rounded-full bg-[#E63946] animate-pulse sm:mt-0 sm:w-2 sm:h-2" />
            <span className="min-w-0 text-[9px] sm:text-[11px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.2em] leading-snug text-zinc-200">
              Pro-Grade Custom Teamwear · Global Export
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-5xl sm:text-7xl lg:text-[6.25rem] font-extrabold uppercase leading-[0.88] tracking-tight"
          >
            Built For <span className="text-[#E63946]">Victory.</span>
            <br />
            Tailored For Teams.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed"
          >
            Custom jerseys, padded uniforms, tracksuits, and training gear for 7 major team sports. Choose your colors, add club crests and player details, and outfit your team for match day and training.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/products"
              className="group inline-flex items-center gap-2.5 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] text-white font-bold text-sm uppercase tracking-wider px-8 py-4 shadow-[0_12px_32px_rgba(230,57,70,0.4)] transition-all"
            >
              Shop Customized Sportswear
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={() => openQuoteModal()}
              className="inline-flex items-center gap-2.5 rounded-lg bg-white/10 hover:bg-white text-white hover:text-[#0D0D0F] border border-white/25 backdrop-blur-md font-bold text-sm uppercase tracking-wider px-8 py-4 transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              Request Quote
            </button>
          </motion.div>

          {/* Compact Metric Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-14 pt-8 border-t border-white/15 grid grid-cols-3 gap-6 max-w-lg"
          >
            <div>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold text-white leading-none">
                11+
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mt-1">
                Sport & Gear Lines
              </p>
            </div>
            <div>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold text-[#E63946] leading-none">
                100%
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mt-1">
                Customized Sportswear
              </p>
            </div>
            <div>
              <p className="font-heading text-3xl sm:text-4xl font-extrabold text-white leading-none">
                24H
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 mt-1">
                Quote Turnaround
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#customized-sportswear"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        aria-label="Scroll to customized sportswear"
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-zinc-400 hover:text-white transition-colors z-10"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.25em]">Explore</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.a>
    </section>
  );
}
