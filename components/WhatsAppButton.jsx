'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_INFO } from '@/lib/constants';

export default function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;

  const href = buildWhatsAppUrl(
    `Hi ${COMPANY_INFO.name}! I'm browsing your website and would like to inquire about custom sportswear and teamwear.`
  );

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center group max-md:bottom-20">
      {/* Hover Tooltip */}
      <div className="pointer-events-none mr-3 hidden sm:flex items-center rounded-lg bg-[#0D0D0F] text-white text-xs font-semibold tracking-wide px-3.5 py-2 shadow-xl border border-white/10 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 whitespace-nowrap">
        Chat on WhatsApp
        <span className="ml-2 text-emerald-400 font-normal">{COMPANY_INFO.whatsappDisplay}</span>
      </div>

      {/* Animated Floating Button */}
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: 'spring', stiffness: 320, damping: 24 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="whatsapp-pulse relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.45)] hover:bg-[#1fb858] transition-colors"
      >
        <MessageCircle className="w-7 h-7 fill-white/15" />
      </motion.a>
    </div>
  );
}
