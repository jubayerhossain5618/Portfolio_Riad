import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function Tilt3DCard({
  children,
  className = '',
  glareColor = 'rgba(192, 132, 252, 0.24)',
  delay = 0
}) {
  const cardRef = useRef(null);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [11, -11]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-11, 11]), springConfig);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px - 0.5);
    mouseY.set(py - 0.5);
    setGlarePos({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 34, rotateX: 16 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d'
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ scale: { type: 'spring', stiffness: 260, damping: 22 } }}
        className={`relative h-full rounded-2xl border border-purple-500/25 dark:border-[#693B93]/70 bg-white/85 dark:bg-gradient-to-br dark:from-[#1A0B2E]/95 dark:via-[#140826]/95 dark:to-[#240E42]/90 p-6 sm:p-7 backdrop-blur-xl shadow-[0_20px_50px_-20px_rgba(113,39,186,0.35)] hover:border-[#9857D3] hover:shadow-[0_28px_65px_-16px_rgba(152,87,211,0.55)] transition-colors duration-300 ${className}`}
      >
        {/* Dynamic Cursor-Tracking 3D Holographic Glare */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(360px circle at ${glarePos.x}% ${glarePos.y}%, ${glareColor}, transparent 65%)`
          }}
        />

        {/* Subtle Top Edge Rim Reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#C084FC]/70 to-transparent"
        />

        {/* Foreground Content Preserving 3D Depth */}
        <div style={{ transformStyle: 'preserve-3d' }} className="relative z-10 h-full flex flex-col">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}
