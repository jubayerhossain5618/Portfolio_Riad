import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, CheckCircle2, Globe, ExternalLink } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';

export default function FeaturedProjects() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="relative py-14 sm:py-20 px-4 sm:px-6">
      <div className="mx-auto max-w-5xl">
        {/* Clean Editorial Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 sm:mb-12"
        >
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7127BA] dark:text-[#C084FC] mb-2">
            Selected Work
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#1A0B2E] dark:text-white">
            Featured Projects &amp; Ventures
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#CCD6F6]/70 mt-2 max-w-2xl">
            Real platforms, client agencies, and growth initiatives I have founded, launched, or led across Bangladesh.
          </p>
        </motion.div>

        {/* Clean 2x2 Editorial Grid — Zero Overlapping Collisions, High Contrast */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_PROJECTS.map((project, index) => {
            const domainLabel = project.liveUrl
              ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
              : 'Internal Operations & Audit';

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col rounded-2xl border border-purple-500/20 dark:border-[#4F228D]/70 bg-white/90 dark:bg-[#170A29]/90 p-5 sm:p-7 backdrop-blur-md shadow-[0_14px_38px_-16px_rgba(113,39,186,0.22)] hover:border-[#9857D3] hover:shadow-[0_22px_50px_-14px_rgba(152,87,211,0.4)] transition-all"
              >
                {/* Top Row: Index & Live Domain Pill */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4 sm:mb-5">
                  <span className="font-mono text-[11px] sm:text-xs font-semibold text-[#7127BA] dark:text-[#C084FC]">
                    0{index + 1} · {project.mockup.badge}
                  </span>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10.5px] sm:text-[11px] font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition max-w-full"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0" />
                      <span className="truncate max-w-[160px] sm:max-w-none">{domainLabel}</span>
                    </a>
                  ) : (
                    <span className="font-mono text-[10.5px] sm:text-[11px] text-slate-500 dark:text-purple-200/60">
                      {domainLabel}
                    </span>
                  )}
                </div>

                {/* Title & Role with Official Brand Logo */}
                <div className="flex items-center gap-3.5 mb-4">
                  {project.logo && (
                    <div
                      className={`flex h-12 w-16 shrink-0 items-center justify-center rounded-xl border overflow-hidden ${
                        project.logoBg === 'light'
                          ? 'bg-white border-purple-300/60 p-1'
                          : 'bg-[#222327] border-purple-400/40 p-0.5'
                      }`}
                    >
                      <img
                        src={project.logo}
                        alt={project.title}
                        className={`h-full w-full ${
                          project.logoBg === 'dark' ? 'object-cover rounded-lg' : 'object-contain'
                        }`}
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-bold text-[#1A0B2E] dark:text-white tracking-tight group-hover:text-[#7127BA] dark:group-hover:text-[#C084FC] transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-slate-500 dark:text-purple-300/80 mt-0.5">
                      {project.role}
                    </p>
                  </div>
                </div>

                {/* Crisp Readable Description */}
                <p className="text-sm leading-relaxed text-slate-600 dark:text-[#CCD6F6]/90 mb-5">
                  {project.description}
                </p>

                {/* Real Outcomes List (Replaces Fake Bar Charts) */}
                <ul className="space-y-2 mb-6 flex-1">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-snug"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#7127BA] dark:text-[#C084FC] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Clean Tags & Action Footer */}
                <div className="pt-4 border-t border-purple-500/15 dark:border-[#2C1250] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-purple-500/20 bg-purple-100/70 dark:bg-[#2C1250]/75 px-2.5 py-1 font-mono text-[11px] text-[#7127BA] dark:text-purple-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#7127BA] hover:bg-[#8233D1] px-3 py-1.5 text-xs font-display font-semibold text-white transition"
                      >
                        <Globe className="h-3.5 w-3.5" />
                        <span>Visit</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.facebookUrl && (
                      <a
                        href={project.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on Facebook`}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#1877F2] hover:bg-[#166FE5] px-3 py-1.5 text-xs font-display font-semibold text-white transition"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className="h-3.5 w-3.5 fill-current shrink-0"
                          aria-hidden="true"
                        >
                          <path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.66 9.13 8.44 9.88v-6.99H7.9v-2.89h2.54V9.86c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.89h-2.34v6.99C18.34 21.2 22 17.06 22 12.07Z" />
                        </svg>
                        <span>Facebook</span>
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="inline-flex items-center gap-1 rounded-lg border border-purple-500/30 dark:border-[#693B93] bg-transparent hover:bg-purple-100 dark:hover:bg-[#2C1250] px-3 py-1.5 text-xs font-display font-medium text-[#1A0B2E] dark:text-white transition"
                    >
                      <span>Details</span>
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl border border-[#7127BA]/50 bg-white dark:bg-[#1A0B2E] p-7 shadow-neon-lg"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-5 right-5 flex h-8 w-8 items-center justify-center rounded-full border border-purple-500/30 bg-purple-100 dark:bg-[#2C1250] text-[#7127BA] dark:text-white hover:bg-[#7127BA] hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-mono text-xs text-[#7127BA] dark:text-[#C084FC] mb-1">
                {selected.role}
              </p>
              <h3 className="font-display text-2xl font-bold text-[#1A0B2E] dark:text-white mb-3">
                {selected.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-[#CCD6F6] leading-relaxed mb-5">
                {selected.description}
              </p>

              <ul className="space-y-2.5 mb-6">
                {selected.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#CCD6F6]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#7127BA] dark:text-[#C084FC] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-purple-500/15 dark:border-[#2C1250]">
                <div className="flex flex-wrap gap-2">
                  {selected.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-purple-500/30 bg-purple-100/70 dark:bg-[#2C1250] px-2.5 py-1 font-mono text-xs text-[#7127BA] dark:text-purple-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                {selected.liveUrl && (
                  <a
                    href={selected.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#7127BA] hover:bg-[#8233D1] px-4 py-2 text-xs font-display font-semibold text-white transition"
                  >
                    <span>Open Live Site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
