'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [quoteModalState, setQuoteModalState] = useState({
    isOpen: false,
    prefill: null,
  });

  const [sizeChartState, setSizeChartState] = useState({
    isOpen: false,
    defaultTab: 'regular',
  });

  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const openQuoteModal = useCallback((prefill = null) => {
    setQuoteModalState({ isOpen: true, prefill });
  }, []);

  const closeQuoteModal = useCallback(() => {
    setQuoteModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const openSizeChart = useCallback((defaultTab = 'regular') => {
    setSizeChartState({ isOpen: true, defaultTab });
  }, []);

  const closeSizeChart = useCallback(() => {
    setSizeChartState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        quoteModalState,
        openQuoteModal,
        closeQuoteModal,
        sizeChartState,
        openSizeChart,
        closeSizeChart,
        showToast,
      }}
    >
      {children}

      {/* Global Animated Toast Notifications */}
      <div className="fixed top-20 right-4 z-[90] flex flex-col gap-2 pointer-events-none max-w-sm w-[calc(100vw-2rem)]">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-lg border px-4 py-3 shadow-xl backdrop-blur-md ${
                toast.type === 'error'
                  ? 'bg-[#0D0D0F] text-white border-[#E63946]/60'
                  : 'bg-[#0D0D0F] text-white border-white/15'
              }`}
            >
              {toast.type === 'error' ? (
                <AlertCircle className="w-5 h-5 text-[#E63946] shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              <p className="text-sm font-medium leading-snug flex-1">{toast.message}</p>
              <button
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside an AppProvider.');
  }
  return ctx;
}
