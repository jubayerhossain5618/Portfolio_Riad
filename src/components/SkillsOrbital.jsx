import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Globe, ArrowUpRight } from 'lucide-react';
import {
  ORBITAL_SKILLS_ROW_1,
  ORBITAL_SKILLS_ROW_2,
  SKILL_LIVE_LINKS
} from '../data/portfolioData';
import SkillLogo from './SkillLogo';

export default function SkillsOrbital() {
  const [selectedSkill, setSelectedSkill] = useState(ORBITAL_SKILLS_ROW_1[0]);

  // Cursor-reactive 3D tilt for the entire orbital stage
  const stageRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const stageRotateX = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 22
  });
  const stageRotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 22
  });

  const handleStageMove = (e) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const renderSkillCoin = (skill, idx, rowOffset = 0) => {
    const isSelected = selectedSkill.id === skill.id;
    return (
      <motion.div
        key={skill.id}
        style={{ perspective: 700 }}
        animate={{
          y: [0, -6, 0],
          rotateX: [0, 7, 0],
          rotateY: [0, idx % 2 === 0 ? 8 : -8, 0]
        }}
        transition={{
          duration: 3.6 + ((idx + rowOffset) % 4) * 0.45,
          delay: (idx + rowOffset) * 0.16,
          repeat: Infinity,
          ease: 'easeInOut'
        }}
      >
        <motion.button
          type="button"
          whileHover={{ scale: 1.2, rotateY: 16, rotateX: -12, y: -6 }}
          whileTap={{ scale: 0.94 }}
          onMouseEnter={() => setSelectedSkill(skill)}
          onClick={() => setSelectedSkill(skill)}
          title={`${skill.label}: ${skill.detail}`}
          style={{ transformStyle: 'preserve-3d' }}
          className={`relative flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-2xl border transition-all duration-300 ${
            isSelected
              ? 'border-[#C084FC] bg-gradient-to-br from-[#7127BA]/90 via-[#4F228D]/95 to-[#1E0A38] shadow-[0_14px_30px_-6px_rgba(168,85,247,0.85),inset_0_1px_1px_rgba(255,255,255,0.45)]'
              : 'border-purple-500/25 dark:border-[#4F228D]/75 bg-white/90 dark:bg-gradient-to-br dark:from-[#26183D] dark:to-[#140A24] shadow-[0_10px_24px_-10px_rgba(113,39,186,0.45),inset_0_1px_1px_rgba(255,255,255,0.18)] hover:border-[#C084FC]'
          }`}
        >
          <span style={{ transform: 'translateZ(12px)' }} className="flex items-center justify-center">
            <SkillLogo id={skill.id} className="w-6 h-6 sm:w-8 sm:h-8 drop-shadow-md" />
          </span>
        </motion.button>
      </motion.div>
    );
  };

  return (
    <section id="skills" className="relative py-14 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div className="mx-auto max-w-5xl text-center">
        {/* Clean Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl mx-auto mb-8 sm:mb-10"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7127BA] dark:text-[#C084FC] mb-2">
            Skills &amp; Toolkit
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold leading-snug text-[#1A0B2E] dark:text-white">
            Core tools I use across{' '}
            <span className="text-[#7127BA] dark:text-[#C084FC]">
              analytics, audit &amp; digital growth
            </span>
          </h2>
        </motion.div>

        {/* 3D Floating Logo Buttons (Balanced Flex Grid on Mobile, 7+6 Pyramid on Desktop) */}
        <div className="relative z-20 flex flex-col items-center gap-3 sm:gap-4">
          {/* Mobile balanced centered rows (5 + 5 + 3, zero single-icon orphan) */}
          <div className="flex sm:hidden flex-wrap justify-center gap-2.5 max-w-[270px]">
            {[...ORBITAL_SKILLS_ROW_1, ...ORBITAL_SKILLS_ROW_2].map((skill, idx) =>
              renderSkillCoin(skill, idx, 0)
            )}
          </div>

          {/* Desktop 7 + 6 pyramid rows */}
          <div className="hidden sm:flex flex-wrap justify-center gap-4">
            {ORBITAL_SKILLS_ROW_1.map((skill, idx) => renderSkillCoin(skill, idx, 0))}
          </div>

          <div className="hidden sm:flex flex-wrap justify-center gap-4">
            {ORBITAL_SKILLS_ROW_2.map((skill, idx) => renderSkillCoin(skill, idx, 7))}
          </div>
        </div>

        {/* Active Skill Readout Pill with Matching Logo */}
        <motion.div
          key={selectedSkill.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="relative z-20 inline-flex flex-wrap items-center justify-center gap-2.5 mt-6 rounded-full border border-purple-500/25 dark:border-[#693B93]/60 bg-white/90 dark:bg-[#1A0B2E]/90 px-4 py-1.5 text-xs backdrop-blur-md shadow-sm"
        >
          <SkillLogo id={selectedSkill.id} className="w-4 h-4 shrink-0" />
          <span className="font-mono font-bold text-[#7127BA] dark:text-[#C084FC]">
            {selectedSkill.label}
          </span>
          <span className="text-slate-400">·</span>
          <span className="text-slate-600 dark:text-[#CCD6F6]">{selectedSkill.detail}</span>
        </motion.div>

        {/* Live Connected Platforms */}
        <div className="relative z-20 flex flex-wrap items-center justify-center gap-3 mt-4 mb-2">
          {SKILL_LIVE_LINKS.map((item) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-2 rounded-full border border-[#7127BA]/40 dark:border-[#9857D3]/60 bg-purple-100/80 dark:bg-[#2C1250]/85 px-4 py-2 text-xs font-display font-semibold text-[#1A0B2E] dark:text-white hover:bg-[#7127BA] hover:text-white hover:border-[#C084FC] shadow-neon transition"
            >
              <Globe className="h-3.5 w-3.5 text-[#7127BA] dark:text-[#C084FC] group-hover:text-white transition" />
              <span>{item.name}</span>
              <span className="hidden sm:inline font-mono text-[10px] text-slate-500 dark:text-purple-200/75 group-hover:text-purple-100">
                · {item.tag}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#7127BA] dark:text-[#C084FC] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </motion.a>
          ))}
        </div>

        {/* True 3D Revolving Orbital Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleStageMove}
          onMouseLeave={handleStageLeave}
          style={{ perspective: 1100 }}
          className="relative mx-auto w-full max-w-[760px] h-[250px] sm:h-[360px] flex items-center justify-center"
        >
          {/* Centered Purple Cosmic Halo */}
          <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
            <motion.div
              animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="h-[200px] sm:h-[260px] w-[260px] sm:w-[350px] rounded-full purple-aura blur-2xl"
            />
          </div>

          {/* Interactive 3D Tilted Stage Wrapper */}
          <motion.div
            style={{
              rotateX: stageRotateX,
              rotateY: stageRotateY,
              transformStyle: 'preserve-3d'
            }}
            className="relative w-full h-full flex items-center justify-center"
          >
            {/* Animated Flowing Energy Beams Converging to Center */}
            <svg
              viewBox="0 0 760 350"
              fill="none"
              className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="beamGrad3d" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C084FC" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#7127BA" stopOpacity="0.1" />
                </linearGradient>
              </defs>
              {[
                'M220 4 C265 80 340 140 374 205',
                'M285 4 C312 80 352 140 377 205',
                'M350 4 C360 80 372 140 379 205',
                'M410 4 C400 80 388 140 381 205',
                'M475 4 C448 80 408 140 383 205',
                'M540 4 C495 80 420 140 386 205'
              ].map((d, idx) => (
                <g key={idx}>
                  <path d={d} stroke="url(#beamGrad3d)" strokeWidth="1.2" opacity="0.55" />
                  <path
                    d={d}
                    stroke="#E879F9"
                    strokeWidth="1.6"
                    className="beam-flow-line"
                    opacity="0.7"
                  />
                </g>
              ))}
            </svg>

            {/* 3D Revolving Planetary Rings Around the Central RR Orb */}
            <div
              style={{ transformStyle: 'preserve-3d' }}
              className="relative mt-12 sm:mt-24 flex items-center justify-center w-[280px] sm:w-[620px] h-[180px] sm:h-[220px]"
            >
              {/* Outer 3D Orbit Ring (CW Slow) */}
              <div className="orbit-ring-3d orbit-cw-slow w-[260px] h-[260px] sm:w-[560px] sm:h-[560px]">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 orbit-node-cw-slow">
                  <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-[#C084FC]/50 bg-[#1A0B2E]/95 shadow-neon">
                    <SkillLogo id="excel" className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 orbit-node-cw-slow">
                  <div className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-[#C084FC]/50 bg-[#1A0B2E]/95 shadow-neon">
                    <SkillLogo id="meta" className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>
              </div>

              {/* Middle 3D Orbit Ring (CCW Medium) */}
              <div className="orbit-ring-3d orbit-ccw-med w-[200px] h-[200px] sm:w-[430px] sm:h-[430px]">
                <div className="absolute top-1/2 -right-3.5 sm:-right-4 -translate-y-1/2 orbit-node-ccw-med">
                  <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl border border-[#C084FC]/50 bg-[#1A0B2E]/95 shadow-neon">
                    <SkillLogo id="sheets" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>
                <div className="absolute top-1/2 -left-3.5 sm:-left-4 -translate-y-1/2 orbit-node-ccw-med">
                  <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl border border-[#C084FC]/50 bg-[#1A0B2E]/95 shadow-neon">
                    <SkillLogo id="canva" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>
              </div>

              {/* Inner 3D Orbit Ring (CW Fast) */}
              <div className="orbit-ring-3d orbit-cw-fast w-[144px] h-[144px] sm:w-[300px] sm:h-[300px]">
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 orbit-node-cw-fast">
                  <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl border border-[#E879F9]/55 bg-[#1A0B2E]/95 shadow-neon">
                    <SkillLogo id="capcut" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>
                <div className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 orbit-node-cw-fast">
                  <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-xl border border-[#E879F9]/55 bg-[#1A0B2E]/95 shadow-neon">
                    <SkillLogo id="ppt" className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>
              </div>

              {/* Central Dead-Center 3D Glowing RR Sphere */}
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                  y: [0, -5, 0]
                }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transform: 'translateZ(30px)' }}
                className="relative z-20 flex h-24 w-24 sm:h-32 sm:w-32 items-center justify-center rounded-full bg-gradient-to-b from-[#9857D3] via-[#5B21B6] to-[#240B47] border border-[#E9D5FF]/60 shadow-[0_0_75px_rgba(168,85,247,0.9),inset_0_4px_14px_rgba(255,255,255,0.45)]"
              >
                <span className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_2px_16px_rgba(255,255,255,0.7)]">
                  RR
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
