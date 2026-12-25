'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  y = 26,
  duration = 0.55,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className = '', stagger = 0.06 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some' }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="rounded-xl bg-white border border-zinc-200 overflow-hidden animate-pulse">
      <div className="aspect-[3/4] bg-zinc-200" />
      <div className="p-4 space-y-3">
        <div className="h-3 w-20 bg-zinc-200 rounded" />
        <div className="h-5 w-4/5 bg-zinc-200 rounded" />
        <div className="flex items-center justify-between pt-2">
          <div className="h-5 w-16 bg-zinc-200 rounded" />
          <div className="flex gap-1.5">
            <div className="h-4 w-4 rounded-full bg-zinc-200" />
            <div className="h-4 w-4 rounded-full bg-zinc-200" />
            <div className="h-4 w-4 rounded-full bg-zinc-200" />
          </div>
        </div>
      </div>
    </div>
  );
}
