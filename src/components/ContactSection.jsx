import React from 'react';
import { motion } from 'framer-motion';
import { Copy, Phone, MapPin, UserCheck, Mail, ArrowUpRight } from 'lucide-react';
import { PROFILE, REFERENCE } from '../data/portfolioData';
import SocialLinks from './SocialLinks';
import Tilt3DCard from './Tilt3DCard';

export default function ContactSection({ onCopy }) {
  return (
    <section id="contact" className="relative pt-14 pb-16 sm:pt-24 sm:pb-20 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-start">
          {/* Left: Clean Editorial Contact Layout */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7127BA] dark:text-[#C084FC] mb-2">
              Get In Touch
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1A0B2E] dark:text-white mb-6">
              Contact
            </h2>

            <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-white/80 max-w-xl mb-7">
              Open to banking, financial services, digital marketing, and business operations roles.
              Have an opportunity or collaboration in mind? Reach out directly below.
            </p>

            {/* Direct Clickable Email & Phone */}
            <div className="space-y-2.5 mb-7">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-display font-semibold text-sm sm:text-base text-[#1A0B2E] dark:text-white hover:text-[#7127BA] dark:hover:text-[#C084FC] transition break-all"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={() => onCopy(PROFILE.email)}
                  aria-label="Copy email"
                  className="inline-flex items-center gap-1 rounded-md border border-purple-500/25 dark:border-[#693B93]/60 bg-purple-100/70 dark:bg-[#2C1250]/60 px-2 py-0.5 text-[11px] font-mono text-[#7127BA] dark:text-purple-200 hover:bg-[#7127BA] hover:text-white transition no-print"
                >
                  <Copy className="h-3 w-3" />
                  Copy
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 dark:text-white/70">
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#7127BA] dark:hover:text-[#C084FC] transition"
                >
                  <Phone className="h-3.5 w-3.5 text-[#7127BA] dark:text-[#9857D3]" />
                  {PROFILE.phoneDisplay}
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#7127BA] dark:text-[#9857D3]" />
                  {PROFILE.location}
                </span>
              </div>
            </div>

            {/* Clean Social Media Icon Row */}
            <div className="no-print">
              <SocialLinks />
            </div>
          </motion.div>

          {/* Right: Interactive 3D Reference Card */}
          <aside className="md:col-span-5">
            <Tilt3DCard delay={0.08} glareColor="rgba(192, 132, 252, 0.3)">
              {/* Floating Header Eyebrow */}
              <div
                style={{ transform: 'translateZ(34px)' }}
                className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest text-[#7127BA] dark:text-[#C084FC] mb-5"
              >
                <motion.span
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-purple-500/35 bg-purple-100 dark:bg-[#2C1250] text-[#7127BA] dark:text-[#C084FC] shadow-neon"
                >
                  <UserCheck className="h-4 w-4" />
                </motion.span>
                <span>Reference</span>
              </div>

              {/* Elevated Profile Identity */}
              <div
                style={{ transform: 'translateZ(26px)' }}
                className="flex items-center gap-3.5 mb-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/40 bg-gradient-to-br from-[#7127BA] to-[#C026D3] font-display text-sm font-bold text-white shadow-neon">
                  {REFERENCE.initials}
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-[#1A0B2E] dark:text-white leading-tight">
                    {REFERENCE.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#7127BA] dark:text-[#C084FC] mt-0.5">
                    {REFERENCE.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-white/65 mt-0.5 leading-snug">
                    {REFERENCE.organization}
                  </p>
                </div>
              </div>

              {/* Elevated Interactive Contact Links */}
              <div style={{ transform: 'translateZ(22px)' }} className="space-y-2.5 mt-auto">
                <a
                  href={`tel:${REFERENCE.phone.replace(/[^+\d]/g, '')}`}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-purple-500/20 dark:border-white/10 bg-purple-50/75 dark:bg-[#11071F]/75 px-3.5 py-2.5 text-xs font-mono text-slate-700 dark:text-[#CCD6F6] hover:border-[#9857D3] hover:text-[#7127BA] dark:hover:text-white transition"
                >
                  <span className="inline-flex items-center gap-2 min-w-0 truncate">
                    <Phone className="h-3.5 w-3.5 text-[#7127BA] dark:text-[#C084FC] shrink-0" />
                    <span className="truncate">{REFERENCE.phone}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </a>

                <a
                  href={`mailto:${REFERENCE.email}`}
                  className="group flex items-center justify-between gap-2 rounded-xl border border-purple-500/20 dark:border-white/10 bg-purple-50/75 dark:bg-[#11071F]/75 px-3.5 py-2.5 text-xs font-mono text-slate-700 dark:text-[#CCD6F6] hover:border-[#9857D3] hover:text-[#7127BA] dark:hover:text-white transition"
                >
                  <span className="inline-flex items-center gap-2 min-w-0 truncate">
                    <Mail className="h-3.5 w-3.5 text-[#7127BA] dark:text-[#C084FC] shrink-0" />
                    <span className="truncate">{REFERENCE.email}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </a>
              </div>
            </Tilt3DCard>
          </aside>
        </div>
      </div>
    </section>
  );
}
