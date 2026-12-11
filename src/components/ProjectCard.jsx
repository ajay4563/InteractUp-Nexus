import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowUpRight, Briefcase } from 'lucide-react';
import TiltCard from './TiltCard';

/**
 * Reusable Live Project showcase card with Pan-India city badges and detailed preview trigger.
 */
export default function ProjectCard({ project, onPreview, isActive = false, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
    >
      <TiltCard
        className={`glass-panel h-full rounded-3xl p-6 flex flex-col justify-between transition ${
          isActive ? 'border-electric-400/60 ring-1 ring-electric-400/35' : 'hover:border-lavender-300/35'
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-lavender-300/20 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold text-lavender-200">
              <Briefcase className="h-3 w-3 text-electric-400" />
              {project.category}
            </span>
            <span className="text-[11px] font-medium text-emerald-300">{project.status}</span>
          </div>

          <h3 className="mt-4 font-display text-xl font-bold text-white">{project.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300/90">{project.description}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.cities.slice(0, 4).map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300"
              >
                <MapPin className="h-3 w-3 text-electric-400" />
                {city}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          <span className="text-xs text-slate-400 truncate pr-3">{project.cohortProfile}</span>
          <button
            type="button"
            onClick={() => onPreview?.(project)}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-electric-500/25 to-violet-600/25 border border-lavender-300/25 px-3.5 py-1.5 text-xs font-semibold text-white hover:from-electric-500 hover:to-violet-600 transition cursor-pointer"
          >
            <span>Preview</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </TiltCard>
    </motion.div>
  );
}
