import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Mail, Download, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAME_TEXT = 'Riad Rahman';

const HIGHLIGHTS = [
  { value: '3+ Yrs', label: 'Marketing & Audit' },
  { value: '2', label: 'Ventures Founded' },
  { value: '2×', label: 'National Honours' }
];

export default function Hero({ onCopy }) {
  const [typedName, setTypedName] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;

    if (!isDeleting && typedName.length < NAME_TEXT.length) {
      timer = setTimeout(() => {
        setTypedName(NAME_TEXT.slice(0, typedName.length + 1));
      }, 110);
    } else if (!isDeleting && typedName.length === NAME_TEXT.length) {
      timer = setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && typedName.length > 0) {
      timer = setTimeout(() => {
        setTypedName(NAME_TEXT.slice(0, typedName.length - 1));
      }, 55);
    } else if (isDeleting && typedName.length === 0) {
      timer = setTimeout(() => setIsDeleting(false), 400);
    }

    return () => clearTimeout(timer);
  }, [typedName, isDeleting]);
  // Subtle interactive 3D tilt on the clean rectangular portrait card
  const cardRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), {
    stiffness: 210,
    damping: 22
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 210,
    damping: 22
  });

  const handleMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section id="top" className="relative pt-8 pb-14 sm:pt-20 sm:pb-24 px-4 sm:px-6 overflow-hidden">
      {/* Subtle Ambient Violet Glow on Right & Top */}
      <div className="pointer-events-none absolute -top-24 right-0 h-[360px] sm:h-[480px] w-[360px] sm:w-[480px] rounded-full purple-aura blur-3xl opacity-70 -z-10" />

      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-10 items-center">
          {/* Left Column: Clean Executive Greeting, Intro & CTA (Matching Reference) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 order-2 lg:order-1 text-left"
          >
            <h1 className="font-display text-[34px] sm:text-5xl lg:text-[60px] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#1A0B2E] dark:text-white mb-5 sm:mb-6">
              <span className="block">Hello, I am</span>
              <span className="block mt-1 min-h-[1.15em]">
                <span className="bg-gradient-to-r from-[#7127BA] via-[#A855F7] to-[#EC4899] dark:from-white dark:via-[#E9D5FF] dark:to-[#C084FC] bg-clip-text text-transparent">
                  {typedName}
                </span>
                <span className="inline-block w-[3.5px] h-[0.86em] align-middle ml-1.5 rounded-full bg-gradient-to-b from-[#9333EA] to-[#EC4899] animate-caret" />
              </span>
            </h1>

            <p className="text-sm sm:text-[16px] leading-[1.8] text-slate-600 dark:text-[#CCD6F6]/85 max-w-xl mb-4">
              I&apos;m an{' '}
              <span className="font-semibold text-[#1A0B2E] dark:text-white bg-purple-200/70 dark:bg-[#7127BA]/35 px-1.5 py-0.5 rounded">
                Economics Graduate
              </span>{' '}
              and{' '}
              <span className="font-semibold text-[#1A0B2E] dark:text-white bg-fuchsia-200/65 dark:bg-fuchsia-500/25 px-1.5 py-0.5 rounded">
                Digital Strategist &amp; Auditor
              </span>{' '}
              based in Dhaka &amp; Gopalganj, Bangladesh. Skilled in Microsoft Excel (PivotTables,
              XLOOKUP), Meta Ads, and client communication—focused on banking, financial services,
              and measurable business growth.
            </p>

            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-white/85 flex flex-wrap items-center gap-x-1.5 gap-y-1 mb-8">
              <span>Currently, leading Sales &amp; Marketing at</span>
              <a
                href="https://nustudyhub.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7127BA] dark:text-[#38BDF8] hover:underline underline-offset-4"
              >
                NU Study Hub
              </a>
              <span>· Founder &amp; CEO of</span>
              <a
                href="https://mcqarena00.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7127BA] dark:text-[#F472B6] hover:underline underline-offset-4"
              >
                MCQ Arena
              </a>
              <span>&amp;</span>
              <a
                href="https://dynamic-it-agency.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#7127BA] dark:text-[#C084FC] hover:underline underline-offset-4"
              >
                Dynamic IT Agency.
              </a>
            </p>

            {/* Primary "Say Hello!" Button + Secondary Utilities */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-8 sm:mb-10 no-print">
              <motion.a
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#9333EA] hover:bg-[#7E22CE] px-5 sm:px-6 py-3 min-h-[44px] text-sm font-display font-semibold text-white shadow-[0_12px_30px_-6px_rgba(147,51,234,0.6)] transition"
              >
                <span>Say Hello!</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Hello Riad — Portfolio Inquiry')}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-purple-500/30 dark:border-[#693B93] bg-white/80 dark:bg-[#1E0D36]/80 px-4 py-3 min-h-[44px] text-sm font-display font-medium text-[#1A0B2E] dark:text-white hover:border-[#9857D3] transition"
              >
                <Mail className="h-4 w-4 text-[#7127BA] dark:text-[#C084FC]" />
                <span>Send Email</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                href="./Riad-Rahman-CV.pdf"
                download="Riad-Rahman-CV.pdf"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-purple-500/20 dark:border-white/15 bg-transparent px-4 py-3 min-h-[44px] text-sm font-display font-medium text-slate-600 dark:text-white/75 hover:border-[#9857D3] hover:text-[#1A0B2E] dark:hover:text-white transition"
              >
                <Download className="h-4 w-4 text-[#7127BA] dark:text-[#9857D3]" />
                <span>Download CV</span>
              </motion.a>
            </div>

            {/* Clean 3-Stat Bar */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-md">
              {HIGHLIGHTS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-purple-500/15 dark:border-[#4F228D]/60 bg-purple-100/60 dark:bg-[#1A0B2E]/80 px-2.5 sm:px-3 py-3 sm:py-3.5 text-center"
                >
                  <p className="font-display text-lg sm:text-2xl font-extrabold text-[#1A0B2E] dark:text-white tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[10.5px] sm:text-[11px] text-slate-600 dark:text-[#CCD6F6]/70 mt-0.5 leading-tight">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Seamless Cosmic-Violet Blended Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{ perspective: 1000 }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <motion.div
              ref={cardRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              whileHover={{ scale: 1.02 }}
              className="relative w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[390px] rounded-[24px] sm:rounded-[28px] overflow-hidden border border-purple-500/20 dark:border-[#7127BA]/35 bg-[#11071F] shadow-[0_28px_70px_-22px_rgba(113,39,186,0.45)] dark:shadow-[0_32px_90px_-24px_rgba(118,60,172,0.5)] aspect-[3/4]"
            >
              <img
                src={PROFILE.portrait}
                alt={PROFILE.name}
                className="h-full w-full object-cover object-top"
              />
              {/* Subtle Edge & Bottom Blend into Cosmic Canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#11071F]/70 via-transparent to-transparent dark:from-[#11071F]/85"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-purple-300/15"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
