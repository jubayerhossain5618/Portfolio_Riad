import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ArrowUpRight,
  GraduationCap,
  Trophy,
  Medal,
  Globe2,
  Briefcase
} from 'lucide-react';
import { WORK_EXPERIENCE_CARDS, EDUCATION_AND_HONOURS } from '../data/portfolioData';
import Tilt3DCard from './Tilt3DCard';

export default function WorkExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = WORK_EXPERIENCE_CARDS.length;

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);
  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);

  // Smooth auto-glide (resets cleanly on manual navigation and pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4600);
    return () => clearInterval(timer);
  }, [isPaused, total, activeIndex]);

  // Compute shortest circular offset (-1, 0, +1, +2) for seamless 3D coverflow
  const getRelativeOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const activeCard = WORK_EXPERIENCE_CARDS[activeIndex];

  const renderCardBody = (card, idx) => (
    <div className="p-5 sm:p-8">
      {/* Top Header Row: Official Logo + Title + Period + Live/FB Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 sm:pb-5 mb-4 sm:mb-5 border-b border-purple-500/15 dark:border-[#2C1250]">
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <div
            className={`flex h-12 w-16 sm:h-16 sm:w-24 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl border overflow-hidden shadow-neon ${
              card.logoBg === 'light'
                ? 'bg-white border-purple-300/60 p-1 sm:p-1.5'
                : card.logoBg === 'dark'
                  ? 'bg-[#222327] border-purple-400/40 p-1'
                  : 'bg-purple-100/70 dark:bg-[#2C1250]/80 border-purple-500/25 p-2'
            }`}
          >
            <img
              src={card.icon}
              alt={card.title}
              className={`h-full w-full ${
                card.logoBg === 'dark' ? 'object-cover rounded-lg sm:rounded-xl' : 'object-contain'
              }`}
            />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-0.5 sm:mb-1">
              <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#7127BA] dark:text-[#C084FC]">
                0{idx + 1} / 0{total}
              </span>
              <span className="text-slate-400">·</span>
              <span className="font-mono text-[10px] sm:text-[11px] text-slate-500 dark:text-purple-200/75">
                {card.period}
              </span>
            </div>
            <h3 className="font-display text-lg sm:text-2xl font-bold text-[#1A0B2E] dark:text-white tracking-tight leading-snug">
              {card.title}
            </h3>
            <p className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#7127BA] dark:text-[#C084FC] mt-0.5">
              <Briefcase className="h-3.5 w-3.5 shrink-0" />
              <span className="line-clamp-1">{card.role}</span>
            </p>
          </div>
        </div>

        {(card.liveUrl || card.facebookUrl) && (
          <div className="self-start sm:self-center flex flex-wrap items-center gap-2 shrink-0">
            {card.liveUrl && (
              <a
                href={card.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#7127BA] hover:bg-[#8233D1] px-3.5 sm:px-4 py-1.5 text-xs font-display font-semibold text-white shadow-neon transition"
              >
                <span>Visit Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            {card.facebookUrl && (
              <a
                href={card.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${card.title} on Facebook`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] hover:bg-[#166FE5] px-3 sm:px-3.5 py-1.5 text-xs font-display font-semibold text-white shadow-[0_8px_22px_-6px_rgba(24,119,242,0.65)] transition"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 fill-current shrink-0"
                  aria-hidden="true"
                >
                  <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.86c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.89h-2.34v6.99C18.34 21.2 22 17.06 22 12.07Z" />
                </svg>
                <span>Facebook</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
      </div>

      {/* Balanced 2-Column Content: Scope vs Key Outcomes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5">
        <div className="rounded-2xl border border-purple-500/15 dark:border-white/10 bg-purple-50/70 dark:bg-[#11071F]/70 p-4 sm:p-5">
          <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-widest text-[#7127BA] dark:text-[#C084FC] font-semibold mb-2.5 sm:mb-3">
            {card.leftHeading}
          </p>
          <ul className="space-y-2 sm:space-y-2.5">
            {card.leftPoints.slice(0, 4).map((pt) => (
              <li
                key={pt}
                className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-snug"
              >
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#9857D3] shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-purple-500/20 dark:border-[#693B93]/55 bg-gradient-to-br from-purple-100/80 to-fuchsia-50/70 dark:from-[#261046]/85 dark:to-[#16092B]/90 p-4 sm:p-5">
          <p className="font-mono text-[10.5px] sm:text-[11px] uppercase tracking-widest text-[#7127BA] dark:text-[#E879F9] font-semibold mb-2.5 sm:mb-3">
            {card.rightHeading}
          </p>
          <ul className="space-y-2 sm:space-y-2.5">
            {card.rightPoints.slice(0, 4).map((pt) => (
              <li
                key={pt}
                className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-800 dark:text-[#EDE9FE] leading-snug"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[#7127BA] dark:text-[#C084FC] shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Clean Tags Footer */}
      <div className="mt-4 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2">
        {card.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg border border-purple-500/25 bg-purple-100/70 dark:bg-[#2C1250]/75 px-2.5 sm:px-3 py-1 font-mono text-[10.5px] sm:text-[11px] text-[#7127BA] dark:text-purple-200"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <section id="experience" className="relative pt-16 sm:pt-24 pb-16 sm:pb-20 overflow-hidden">
      {/* Ambient Violet Aura */}
      <div className="pointer-events-none absolute left-1/2 top-28 -translate-x-1/2 h-[360px] sm:h-[420px] w-[360px] sm:w-[620px] rounded-full purple-aura blur-3xl opacity-80 -z-10" />

      {/* Section Header + Carousel Controls */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7127BA] dark:text-[#C084FC] mb-2">
            Career &amp; Ventures
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55 }}
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#1A0B2E] dark:text-white"
          >
            Work Experience
          </motion.h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-white/65 mt-1.5">
            Swipe horizontally or tap arrows to rotate through each role
          </p>
        </div>

        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume auto slide' : 'Pause auto slide'}
            className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 dark:border-[#693B93] bg-white/80 dark:bg-[#1A0B2E] px-3.5 py-2 text-xs font-mono text-[#7127BA] dark:text-purple-200 hover:bg-[#7127BA] hover:text-white transition"
          >
            {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            <span>{isPaused ? 'Play' : 'Auto'}</span>
          </button>

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous role"
            className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-purple-500/30 dark:border-[#693B93] bg-white/80 dark:bg-[#1A0B2E] text-[#1A0B2E] dark:text-white hover:bg-[#7127BA] hover:text-white transition"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next role"
            className="flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-purple-500/30 dark:border-[#693B93] bg-white/80 dark:bg-[#1A0B2E] text-[#1A0B2E] dark:text-white hover:bg-[#7127BA] hover:text-white transition"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Mobile Natural-Flow 3D Swipe Card Deck (Zero Height Clipping or Overlap) */}
      <div
        onTouchStart={() => setIsPaused(true)}
        style={{ perspective: 1100 }}
        className="md:hidden mx-auto max-w-5xl px-4"
      >
        <AnimatePresence mode="wait">
          <motion.article
            key={activeCard.id}
            initial={{ opacity: 0, x: 48, rotateY: -14, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, x: -48, rotateY: 14, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 220, damping: 25 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.2}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) handleNext();
              else if (info.offset.x > 50) handlePrev();
            }}
            className="relative rounded-3xl border border-purple-500/40 dark:border-[#9857D3]/70 bg-white/95 dark:bg-gradient-to-br dark:from-[#1B0B33]/95 dark:via-[#140826]/95 dark:to-[#240F42]/95 shadow-[0_24px_60px_-18px_rgba(124,58,237,0.5)] backdrop-blur-xl cursor-grab active:cursor-grabbing"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C084FC] to-transparent opacity-80"
            />
            {renderCardBody(activeCard, activeIndex)}
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Desktop True 3D Perspective Sliding Coverflow Stage */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="hidden md:block relative mx-auto max-w-[1280px] px-6"
      >
        <div
          style={{ perspective: 1400 }}
          className="relative flex items-center justify-center min-h-[470px]"
        >
          {WORK_EXPERIENCE_CARDS.map((card, idx) => {
            const offset = getRelativeOffset(idx);
            const isActive = offset === 0;
            const isLeft = offset === -1;
            const isRight = offset === 1;
            const isVisible = isActive || isLeft || isRight;

            const xShift = isActive ? '0%' : isLeft ? '-54%' : isRight ? '54%' : '0%';
            const rotateY = isActive ? 0 : isLeft ? 28 : isRight ? -28 : 0;
            const scale = isActive ? 1 : isVisible ? 0.8 : 0.62;
            const opacity = isActive ? 1 : isVisible ? 0.45 : 0;
            const zIndex = isActive ? 30 : isVisible ? 15 : 0;

            return (
              <motion.article
                key={card.id}
                initial={false}
                animate={{
                  x: xShift,
                  rotateY,
                  scale,
                  opacity,
                  zIndex
                }}
                transition={{
                  type: 'spring',
                  stiffness: 185,
                  damping: 24,
                  mass: 0.9
                }}
                drag={isActive ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={(_, info) => {
                  if (!isActive) return;
                  if (info.offset.x < -55) handleNext();
                  else if (info.offset.x > 55) handlePrev();
                }}
                onClick={() => {
                  if (!isActive) setActiveIndex(idx);
                }}
                style={{
                  transformStyle: 'preserve-3d',
                  pointerEvents: isVisible ? 'auto' : 'none'
                }}
                className={`absolute w-full max-w-[780px] rounded-[28px] border backdrop-blur-xl transition-colors duration-300 ${
                  isActive
                    ? 'cursor-grab active:cursor-grabbing border-purple-500/40 dark:border-[#9857D3]/70 bg-white/95 dark:bg-gradient-to-br dark:from-[#1B0B33]/95 dark:via-[#140826]/95 dark:to-[#240F42]/95 shadow-[0_30px_80px_-20px_rgba(124,58,237,0.55)]'
                    : 'cursor-pointer border-purple-500/20 dark:border-[#4F228D]/50 bg-white/75 dark:bg-[#140826]/85 hover:opacity-75'
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#C084FC] to-transparent opacity-80"
                />
                {renderCardBody(card, idx)}
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Stage Selector Pills (Cleanly Centered on Both Mobile & Desktop) */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 mt-6 flex flex-wrap items-center justify-center gap-2 no-print">
        {WORK_EXPERIENCE_CARDS.map((item, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`rounded-full px-3.5 sm:px-4 py-1.5 font-mono text-[11px] sm:text-xs font-semibold transition ${
                active
                  ? 'bg-gradient-to-r from-[#7127BA] via-[#9333EA] to-[#CC1E6B] text-white shadow-neon'
                  : 'border border-purple-500/25 dark:border-[#4F228D]/70 bg-white/80 dark:bg-[#1A0B2E]/80 text-slate-600 dark:text-purple-200/80 hover:border-[#9857D3]'
              }`}
            >
              0{idx + 1}. {item.title}
            </button>
          );
        })}
      </div>

      {/* 3D Interactive Education & National Honours Strip */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 mt-12 sm:mt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 3D Education & Languages Card */}
          <Tilt3DCard delay={0.05} glareColor="rgba(168, 85, 247, 0.28)">
            <div
              style={{ transform: 'translateZ(34px)' }}
              className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[#7127BA] dark:text-[#C084FC] mb-5"
            >
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-purple-500/35 bg-purple-100 dark:bg-[#2C1250] text-[#7127BA] dark:text-[#C084FC] shadow-neon"
              >
                <GraduationCap className="h-4 w-4" />
              </motion.span>
              <span>Education &amp; Languages</span>
            </div>

            <div style={{ transform: 'translateZ(24px)' }} className="space-y-4 flex-1">
              {EDUCATION_AND_HONOURS.education.map((edu, idx) => {
                const barWidth = idx === 0 ? '72.5%' : '90%';
                return (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-purple-500/15 dark:border-white/10 bg-purple-50/70 dark:bg-[#11071F]/70 p-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-sm font-bold text-[#1A0B2E] dark:text-white">
                        {edu.degree}
                      </h4>
                      <span className="rounded-full border border-purple-500/30 bg-purple-100 dark:bg-[#2C1250] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#7127BA] dark:text-[#C084FC]">
                        {edu.grade}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-white/65 mt-1 mb-2.5">
                      {edu.institution} · {edu.period}
                    </p>
                    <div className="h-1.5 rounded-full bg-purple-200 dark:bg-[#2C1250] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: barWidth }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: 0.15 + idx * 0.12, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-[#7127BA] via-[#A855F7] to-[#E879F9]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{ transform: 'translateZ(30px)' }}
              className="flex flex-wrap items-center gap-2.5 pt-5 mt-4 border-t border-purple-500/15 dark:border-[#2C1250]"
            >
              <Globe2 className="h-4 w-4 text-[#7127BA] dark:text-[#C084FC]" />
              {EDUCATION_AND_HONOURS.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="rounded-lg border border-purple-500/30 bg-purple-100/80 dark:bg-[#2C1250]/85 px-3 py-1 text-[11px] font-mono text-[#1A0B2E] dark:text-purple-100 shadow-sm"
                >
                  {lang.name}: {lang.level}
                </span>
              ))}
            </div>
          </Tilt3DCard>

          {/* 3D National Achievements & Sports Card */}
          <Tilt3DCard delay={0.14} glareColor="rgba(232, 121, 249, 0.28)">
            <div
              style={{ transform: 'translateZ(34px)' }}
              className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[#7127BA] dark:text-[#C084FC] mb-5"
            >
              <motion.span
                animate={{ y: [0, -3, 0], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-fuchsia-400/40 bg-fuchsia-100 dark:bg-fuchsia-500/20 text-fuchsia-700 dark:text-fuchsia-300 shadow-neon"
              >
                <Trophy className="h-4 w-4" />
              </motion.span>
              <span>National Achievements &amp; Sports</span>
            </div>

            <div style={{ transform: 'translateZ(24px)' }} className="space-y-4 flex-1">
              {EDUCATION_AND_HONOURS.honours.map((h, idx) => (
                <div
                  key={h.title}
                  className="rounded-xl border border-purple-500/15 dark:border-white/10 bg-purple-50/70 dark:bg-[#11071F]/70 p-4 flex items-start gap-3.5"
                >
                  <div
                    style={{ transform: 'translateZ(14px)' }}
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/40 bg-amber-400/15 text-amber-500 dark:text-amber-300 shadow-[0_0_18px_rgba(251,191,36,0.28)]"
                  >
                    {idx === 0 ? <Trophy className="h-4 w-4" /> : <Medal className="h-4 w-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-sm font-bold text-[#1A0B2E] dark:text-white">
                        {h.title}
                      </h4>
                      <span className="rounded-full border border-fuchsia-400/35 bg-fuchsia-100 dark:bg-fuchsia-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-fuchsia-700 dark:text-fuchsia-300 shrink-0">
                        {h.year}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-white/70 mt-1 leading-relaxed">
                      {h.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Tilt3DCard>
        </div>
      </div>
    </section>
  );
}
