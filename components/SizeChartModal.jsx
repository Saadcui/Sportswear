'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Ruler, ShieldAlert, Zap, Shirt } from 'lucide-react';
import { useApp } from './AppProvider';
import { SIZE_CHART_PROFILES } from '@/lib/constants';

const TAB_ICONS = {
  slim: Zap,
  regular: Shirt,
  padded: ShieldAlert,
};

export default function SizeChartModal() {
  const { sizeChartState, closeSizeChart } = useApp();
  const [activeTab, setActiveTab] = useState('regular');

  useEffect(() => {
    if (sizeChartState.isOpen && sizeChartState.defaultTab) {
      setActiveTab(sizeChartState.defaultTab);
    }
  }, [sizeChartState.isOpen, sizeChartState.defaultTab]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && sizeChartState.isOpen) closeSizeChart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [sizeChartState.isOpen, closeSizeChart]);

  const profile = SIZE_CHART_PROFILES[activeTab] || SIZE_CHART_PROFILES.regular;
  const tabs = Object.values(SIZE_CHART_PROFILES);

  return (
    <AnimatePresence>
      {sizeChartState.isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeSizeChart}
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#0D0D0F] text-white px-6 py-5 flex items-center justify-between border-b-4 border-[#E63946]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#E63946]/15 border border-[#E63946]/40 flex items-center justify-center">
                  <Ruler className="w-5 h-5 text-[#E63946]" />
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-extrabold uppercase tracking-tight leading-none">
                    Size Chart & Fit Guide
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Compare slim match fits, regular training cuts & padded pro silhouettes
                  </p>
                </div>
              </div>
              <button
                onClick={closeSizeChart}
                aria-label="Close size chart"
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              {/* Animated Fit Tabs */}
              <div className="flex flex-wrap gap-2 bg-[#F4F4F5] p-1.5 rounded-xl">
                {tabs.map((tab) => {
                  const Icon = TAB_ICONS[tab.id];
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative flex-1 min-w-[140px] flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors ${
                        isActive ? 'text-white' : 'text-zinc-600 hover:text-[#0D0D0F]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="sizeChartActiveTab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-[#0D0D0F] rounded-lg"
                        />
                      )}
                      <Icon className={`w-4 h-4 relative z-10 ${isActive ? 'text-[#E63946]' : ''}`} />
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Fit Profile Note */}
              <div className="rounded-xl bg-[#F4F4F5] border border-zinc-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#E63946]">
                    Recommended For
                  </span>
                  <h3 className="font-heading text-xl font-bold uppercase text-[#0D0D0F]">
                    {profile.sports}
                  </h3>
                  <p className="text-sm text-zinc-600 mt-1">{profile.note}</p>
                </div>
              </div>

              {/* Measurements Table */}
              <div className="overflow-x-auto rounded-xl border border-zinc-200">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0D0D0F] text-white text-xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 font-bold">Size</th>
                      <th className="py-3.5 px-4 font-bold">Chest</th>
                      <th className="py-3.5 px-4 font-bold">Waist</th>
                      <th className="py-3.5 px-4 font-bold">Body Length</th>
                      <th className="py-3.5 px-4 font-bold">Shoulder</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profile.rows.map((row, idx) => (
                      <tr
                        key={row.size}
                        className={`text-sm border-b border-zinc-200 last:border-0 ${
                          idx % 2 === 0 ? 'bg-white' : 'bg-[#F4F4F5]/60'
                        }`}
                      >
                        <td className="py-3 px-4 font-bold text-[#0D0D0F]">{row.size}</td>
                        <td className="py-3 px-4 text-zinc-700">{row.chest}</td>
                        <td className="py-3 px-4 text-zinc-700">{row.waist}</td>
                        <td className="py-3 px-4 text-zinc-700">{row.length}</td>
                        <td className="py-3 px-4 text-zinc-700">{row.shoulder}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 text-xs text-zinc-600">
                <div className="rounded-lg border border-zinc-200 p-3">
                  <strong className="text-[#0D0D0F] block mb-0.5">Youth & Women&apos;s Cuts</strong>
                  Custom graded patterns available for all teamwear orders (10+ pieces).
                </div>
                <div className="rounded-lg border border-zinc-200 p-3">
                  <strong className="text-[#0D0D0F] block mb-0.5">Padded Fit Tip</strong>
                  Measure over shoulder pads for American Football & Ice Hockey orders.
                </div>
                <div className="rounded-lg border border-zinc-200 p-3">
                  <strong className="text-[#0D0D0F] block mb-0.5">Measurement Tolerance</strong>
                  All garments are cut and sewn within ±0.5&quot; industry tolerance.
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
