import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * High-impact closing Call-to-Action banner reused across pages.
 */
export default function CTASection({
  eyebrow = 'Ready to Start?',
  title = 'Step Onto the Stage. Build With 6,000+ Peers.',
  description = 'Join InteractUp at zero cost—practice in the 30-Second Speaker Booth, join weekly Fluency & Connect Circles, or partner your campus for national initiatives.',
  primaryLabel = 'Open Application Portal',
  onPrimaryClick,
  secondaryLabel = 'Explore 13+ Initiatives',
  secondaryTo = '/initiatives',
}) {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative overflow-hidden rounded-[2rem] border border-lavender-300/25 bg-gradient-to-br from-[#121a45] via-[#1b1145] to-[#0a1938] p-8 sm:p-12 lg:p-16 shadow-[0_30px_90px_-20px_rgba(124,58,237,0.5)]"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-electric-400/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-600/30 blur-3xl" />

          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-lavender-200">
                <Sparkles className="h-3.5 w-3.5 text-electric-400" />
                <span>{eyebrow}</span>
              </div>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
                {title}
              </h2>
              <p className="mt-4 text-base sm:text-lg text-slate-200/90 leading-relaxed">
                {description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={onPrimaryClick}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm sm:text-base font-bold text-[#070b1f] shadow-xl transition hover:scale-[1.03] hover:bg-lavender-200 cursor-pointer"
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link
                to={secondaryTo}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/15"
              >
                <span>{secondaryLabel}</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
