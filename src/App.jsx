import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WorkExperience from './components/WorkExperience';
import SkillsOrbital from './components/SkillsOrbital';
import FeaturedProjects from './components/FeaturedProjects';
import ContactSection from './components/ContactSection';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { PROFILE } from './data/portfolioData';

export default function App() {
  const [toast, setToast] = useState('');
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = localStorage.getItem('riad-theme');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const showToast = useCallback((msg) => setToast(msg), []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('riad-theme', theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      showToast(next === 'dark' ? 'Switched to Cosmic Dark mode' : 'Switched to Lavender Light mode');
      return next;
    });
  }, [showToast]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  // Always start at the Home section on page reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    window.scrollTo(0, 0);
  }, []);

  const handleCopy = useCallback(
    async (text) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(text);
      }
    },
    [showToast]
  );

  return (
    <div className="relative min-h-screen bg-[#F6F2FF] dark:bg-[#11071F] text-[#1A0B2E] dark:text-white transition-colors duration-300">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero onCopy={handleCopy} />
        <WorkExperience />
        <SkillsOrbital />
        <FeaturedProjects />
        <ContactSection onCopy={handleCopy} />
      </main>

      <footer className="border-t border-purple-500/15 dark:border-[#2C1250] pt-7 pb-24 sm:py-7 px-4 sm:px-6">
        <div className="mx-auto max-w-5xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-white/50">
          <span>
            &copy; {new Date().getFullYear()} {PROFILE.name}. All rights reserved.
          </span>
          <a
            href="#top"
            className="text-[#7127BA] dark:text-[#C084FC] hover:underline no-print"
          >
            Back to top &uarr;
          </a>
        </div>
      </footer>

      <FloatingWhatsApp />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            className="fixed bottom-20 right-5 z-50 inline-flex items-center gap-2 rounded-xl border border-[#9857D3]/50 bg-white/95 dark:bg-[#1A0B2E]/95 px-4 py-3 text-xs font-medium text-[#1A0B2E] dark:text-white shadow-neon backdrop-blur-xl no-print"
          >
            <CheckCircle2 className="h-4 w-4 text-[#7127BA] dark:text-[#C084FC]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
