import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mic, BarChart3, Rocket, Globe } from 'lucide-react';
import TiltCard from './TiltCard';

const CATEGORY_ICON = {
  'Soft Skills & Stage': Mic,
  'Hard Skills & Careers': BarChart3,
  'Execution & Startups': Rocket,
  'Wellness & Global': Globe,
};

/**
 * Interactive initiative card supporting category color accents and click-to-inspect details.
 */
export default function InitiativeCard({ initiative, onExplore, index = 0 }) {
  const Icon = CATEGORY_ICON[initiative.category] || Mic;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.28) }}
    >
      <TiltCard className="group glass-panel h-full rounded-3xl p-6 flex flex-col justify-between transition-colors hover:border-lavender-300/35">
        <div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-500/20 to-violet-600/25 border border-white/10 text-electric-400 group-hover:scale-105 transition">
              <Icon className="h-5 w-5" />
            </div>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-semibold text-lavender-200">
              {initiative.category}
            </span>
          </div>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-electric-400">
            {initiative.tagline}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-white group-hover:text-lavender-200 transition">
            {initiative.name}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
            {initiative.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-xs font-medium text-slate-400">{initiative.access}</span>
          <button
            type="button"
            onClick={() => onExplore?.(initiative)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-white border border-white/10 transition group-hover:bg-gradient-to-r group-hover:from-electric-500 group-hover:to-violet-600 group-hover:border-transparent cursor-pointer"
          >
            <span>Explore</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </TiltCard>
    </motion.div>
  );
}
