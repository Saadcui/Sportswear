'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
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
        <svg
          viewBox="0 0 32 32"
          aria-hidden="true"
          className="w-8 h-8"
          fill="currentColor"
        >
          <path d="M16.04 3.2A12.72 12.72 0 0 0 5.2 22.16L3.5 28.8l6.78-1.78A12.74 12.74 0 1 0 16.04 3.2Zm0 23.3a10.53 10.53 0 0 1-5.36-1.47l-.38-.23-4.02 1.05 1.07-3.92-.25-.4A10.56 10.56 0 1 1 16.04 26.5Zm5.79-7.9c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1 1.24-.19.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65 0 1.56 1.14 3.07 1.3 3.28.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
        </svg>
      </motion.a>
    </div>
  );
}
