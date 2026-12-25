'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Send, CheckCircle2, Loader2, MessageCircle, AlertCircle } from 'lucide-react';
import { useApp } from './AppProvider';
import { CATEGORY_NAMES, COMPANY_INFO, buildWhatsAppUrl } from '@/lib/constants';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  teamName: '',
  category: 'Soccer',
  productTitle: '',
  quantity: '20',
  preferences: '',
  message: '',
};

export default function QuoteModal() {
  const { quoteModalState, closeQuoteModal, showToast } = useApp();
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (quoteModalState.isOpen) {
      setSubmitted(false);
      setError('');
      const pre = quoteModalState.prefill || {};
      setForm({
        ...INITIAL_FORM,
        category: pre.category && CATEGORY_NAMES.includes(pre.category) ? pre.category : 'Soccer',
        productTitle: pre.productTitle || '',
        quantity: pre.quantity ? String(pre.quantity) : '20',
        preferences: pre.preferences || '',
        message: pre.message || '',
      });
    }
  }, [quoteModalState.isOpen, quoteModalState.prefill]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && quoteModalState.isOpen) closeQuoteModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quoteModalState.isOpen, closeQuoteModal]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to save quote request. Please try WhatsApp.');
        showToast('Could not submit quote — try WhatsApp for instant help.', 'error');
      } else {
        setSubmitted(true);
        showToast('Quote request saved! Our team will contact you shortly.');
      }
    } catch {
      setError('Network error while sending your request. Please try again or use WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const productWhatsAppMessage = `Hi ${COMPANY_INFO.name}! I'd like a quote for:\n• Category: ${form.category}\n${form.productTitle ? `• Product: ${form.productTitle}\n` : ''}${form.quantity ? `• Qty: ${form.quantity}\n` : ''}${form.preferences ? `• Sizes/Colors: ${form.preferences}\n` : ''}${form.teamName ? `• Team: ${form.teamName}\n` : ''}${form.message ? `• Notes: ${form.message}` : ''}`;
  const whatsappUrl = buildWhatsAppUrl(productWhatsAppMessage);

  return (
    <AnimatePresence>
      {quoteModalState.isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeQuoteModal}
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 24 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col"
          >
            {/* Header */}
            <div className="bg-[#0D0D0F] text-white px-6 py-5 flex items-center justify-between border-b-4 border-[#E63946] shrink-0">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#E63946]">
                  Custom Team Orders & Bulk Pricing
                </p>
                <h2 className="font-heading text-3xl font-extrabold uppercase tracking-tight leading-none mt-1">
                  Request a Quote
                </h2>
              </div>
              <button
                onClick={closeQuoteModal}
                aria-label="Close quote modal"
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center space-y-5"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <div>
                    <h3 className="font-heading text-3xl font-extrabold uppercase text-[#0D0D0F]">
                      Quote Request Received
                    </h3>
                    <p className="text-sm text-zinc-600 max-w-md mx-auto mt-2 leading-relaxed">
                      Thank you, <strong>{form.fullName}</strong>! Your quote request has been saved for our team. We&apos;ll review your details and reach out to{' '}
                      <strong>{form.phone}</strong> / <strong>{form.email}</strong> within 24 hours.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#25D366] hover:bg-[#1fb858] text-[#0D0D0F] font-bold text-sm px-6 py-3 uppercase tracking-wide transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Fast-Track on WhatsApp
                    </a>
                    <button
                      onClick={closeQuoteModal}
                      className="inline-flex items-center justify-center rounded-lg bg-[#0D0D0F] hover:bg-zinc-800 text-white font-bold text-sm px-6 py-3 uppercase tracking-wide transition-colors"
                    >
                      Continue Browsing
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="flex items-start gap-2.5 rounded-lg bg-red-50 border border-red-200 p-3.5 text-sm text-red-700">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#E63946]" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        required
                        value={form.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Alex Morgan"
                        className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="alex@teamclub.com"
                        className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 555 234 5678"
                        className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        Team / Organization
                      </label>
                      <input
                        type="text"
                        name="teamName"
                        value={form.teamName}
                        onChange={handleChange}
                        placeholder="e.g. Metro United FC"
                        className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        Sport / Category *
                      </label>
                      <select
                        name="category"
                        required
                        value={form.category}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent"
                      >
                        {CATEGORY_NAMES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        Estimated Quantity
                      </label>
                      <input
                        type="number"
                        min="1"
                        name="quantity"
                        value={form.quantity}
                        onChange={handleChange}
                        placeholder="20"
                        className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        Product Reference (Optional)
                      </label>
                      <input
                        type="text"
                        name="productTitle"
                        value={form.productTitle}
                        onChange={handleChange}
                        placeholder="e.g. Apex Pro Soccer Kit"
                        className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                        Preferred Sizes / Colors
                      </label>
                      <input
                        type="text"
                        name="preferences"
                        value={form.preferences}
                        onChange={handleChange}
                        placeholder="e.g. S-2XL, Black & Red"
                        className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1.5">
                      Custom Branding & Notes
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us about player names/numbers, sponsor logos, sublimation artwork, target delivery date..."
                      className="w-full rounded-lg border border-zinc-300 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:border-transparent resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#E63946] hover:bg-[#c92d3a] disabled:opacity-70 text-white font-bold text-sm uppercase tracking-wider py-3.5 px-6 transition-colors cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Sending Quote Request...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Submit Quote Request
                        </>
                      )}
                    </button>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-[#0D0D0F] text-[#0D0D0F] hover:bg-[#0D0D0F] hover:text-white font-bold text-sm uppercase tracking-wider py-3 px-5 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#25D366]" />
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
