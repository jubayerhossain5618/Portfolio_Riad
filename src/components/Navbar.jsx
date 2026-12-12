import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { label: 'Home', href: '#top', id: 'top' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Contact', href: '#contact', id: 'contact' }
];

export default function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('top');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 160) {
        setActiveId('top');
        return;
      }
      const scrollPos = window.scrollY + 200;
      let current = 'top';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-50 bg-gradient-to-r from-[#7127BA] via-[#9857D3] to-[#C084FC] no-print"
      />

      <header className="sticky top-0 z-40 w-full bg-white/85 dark:bg-[#1A0B2E]/95 border-b border-purple-500/15 dark:border-[#2C1250] backdrop-blur-xl transition-colors duration-300 no-print">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-4 sm:px-6 h-[64px] sm:h-[74px]">
          {/* Animated Glowing Pill Brand (Name Only + Orbiting Border Beam) */}
          <motion.a
            href="#top"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="relative inline-flex items-center group"
            aria-label={PROFILE.name}
          >
            <span className="brand-beam-pill">
              <span className="brand-beam-inner">
                <span className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-white whitespace-nowrap">
                  {PROFILE.name}
                </span>
              </span>
            </span>

            {/* Signature Glowing 4-Point Star Sparkle Flare (Image 2 Accent) */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="brand-star-flare pointer-events-none absolute -top-1.5 -right-1.5 z-20"
            >
              <path
                d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z"
                fill="#FFFFFF"
              />
            </svg>
          </motion.a>

          {/* Desktop Navigation — Clean Spaced Links like Reference */}
          <nav className="hidden md:flex items-center gap-10" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`relative text-[15px] font-display font-medium transition-colors ${
                    isActive
                      ? 'text-[#7127BA] dark:text-[#C084FC]'
                      : 'text-slate-700 dark:text-white/85 hover:text-[#7127BA] dark:hover:text-[#C084FC]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-[#7127BA] dark:bg-[#9857D3]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + Mobile Menu */}
          <div className="flex items-center gap-2.5">
            <motion.button
              whileTap={{ scale: 0.92 }}
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-purple-500/25 dark:border-[#693B93]/60 bg-purple-100/70 dark:bg-[#2C1250]/70 text-[#7127BA] dark:text-purple-200 hover:border-[#9857D3] transition"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Sun className="h-4 w-4 text-amber-300" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Moon className="h-4 w-4 text-[#7127BA]" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-full border border-purple-500/25 dark:border-[#693B93]/60 bg-purple-100/70 dark:bg-[#2C1250]/70 text-[#1A0B2E] dark:text-white active:scale-95 transition"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="md:hidden overflow-hidden border-t border-purple-500/15 dark:border-[#2C1250] bg-white/95 dark:bg-[#1A0B2E]/95 backdrop-blur-xl shadow-xl"
            >
              <nav className="mx-auto max-w-5xl flex flex-col gap-1 px-4 py-3">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-display font-medium transition ${
                      activeId === item.id
                        ? 'bg-purple-100 dark:bg-[#2C1250] text-[#7127BA] dark:text-[#C084FC]'
                        : 'text-slate-700 dark:text-white/85 hover:bg-purple-50 dark:hover:bg-[#2C1250]/60'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" />
                  </a>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
