import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/portfolioData';

export default function FloatingWhatsApp() {
  const whatsappHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    'Hello Riad, I reviewed your portfolio and would like to chat with you.'
  )}`;

  return (
    <motion.a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Riad Rahman on WhatsApp"
      initial={{ opacity: 0, y: 24, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 sm:gap-2.5 rounded-full border border-emerald-200/45 bg-gradient-to-r from-[#128C7E] via-[#25D366] to-[#20BD5A] px-3.5 py-2.5 sm:px-5 sm:py-3 text-xs sm:text-sm font-display font-semibold text-white shadow-[0_12px_34px_-6px_rgba(37,211,102,0.65)] hover:brightness-110 transition no-print"
    >
      {/* Official WhatsApp Vector Logo */}
      <svg
        viewBox="0 0 32 32"
        className="h-5 w-5 shrink-0 fill-current"
        aria-hidden="true"
      >
        <path d="M16.002 3.2c-7.058 0-12.8 5.742-12.8 12.8 0 2.254.588 4.455 1.706 6.392L3.2 28.8l6.588-1.727a12.744 12.744 0 0 0 6.214 1.61h.005c7.057 0 12.798-5.742 12.798-12.8 0-3.42-1.332-6.634-3.75-9.051a12.716 12.716 0 0 0-9.053-3.632Zm0 23.318h-.004a10.61 10.61 0 0 1-5.41-1.482l-.388-.23-3.91 1.025 1.044-3.812-.252-.402a10.588 10.588 0 0 1-1.622-5.617c0-5.862 4.77-10.631 10.636-10.631 2.84 0 5.51 1.107 7.518 3.116a10.562 10.562 0 0 1 3.114 7.519c-.002 5.863-4.772 10.632-10.634 10.632Zm5.832-7.964c-.32-.16-1.892-.934-2.185-1.04-.293-.107-.507-.16-.72.16-.214.32-.826 1.04-1.013 1.254-.187.213-.374.24-.694.08-.32-.16-1.35-.498-2.572-1.588-.951-.848-1.593-1.895-1.78-2.215-.186-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.187.213-.32.32-.533.106-.214.053-.4-.027-.56-.08-.16-.72-1.734-.987-2.374-.26-.623-.523-.538-.72-.548l-.613-.011c-.213 0-.56.08-.853.4-.293.32-1.12 1.094-1.12 2.668s1.147 3.095 1.307 3.308c.16.213 2.257 3.446 5.468 4.832.764.33 1.36.527 1.825.674.767.244 1.465.21 2.017.127.615-.092 1.892-.774 2.159-1.52.266-.747.266-1.387.186-1.52-.08-.134-.293-.214-.613-.374Z" />
      </svg>
      <span>Chat with me</span>
    </motion.a>
  );
}
