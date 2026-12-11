import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import TiltCard from './TiltCard';

/**
 * Reusable Event & Competition card with Explore and Register interactions.
 */
export default function EventCard({ event, onExplore, onRegister, isRegistered = false, index = 0 }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
    >
      <TiltCard className="glass-panel h-full rounded-3xl p-6 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full border border-electric-400/30 bg-electric-500/10 px-3 py-1 text-[11px] font-semibold text-electric-400">
              {event.category}
            </span>
            <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
              {event.status}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-bold text-white leading-snug">
            {event.title}
          </h3>

          <div className="mt-2.5 flex items-center gap-2 text-xs font-medium text-lavender-200">
            <Calendar className="h-3.5 w-3.5 text-electric-400" />
            <span>{event.dateLabel}</span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
            {event.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {event.focus.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => onExplore?.(event)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition hover:border-lavender-300/40 hover:bg-white/[0.08] cursor-pointer"
          >
            <span>Explore</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onRegister?.(event)}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
              isRegistered
                ? 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                : 'bg-gradient-to-r from-electric-500 to-violet-600 text-white shadow-md shadow-violet-600/25 hover:opacity-95'
            }`}
          >
            {isRegistered ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Registered</span>
              </>
            ) : (
              <span>Register</span>
            )}
          </button>
        </div>
      </TiltCard>
    </motion.div>
  );
}
