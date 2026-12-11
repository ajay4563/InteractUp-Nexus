import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

/**
 * Ecosystem Reflection / Community Outcome Card grounded strictly in InteractUp published programs
 * (never invents fake individuals or unverified customer quotes).
 */
export default function TestimonialCard({ badge, title, quote, context, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      className="glass-panel rounded-3xl p-6 flex flex-col justify-between"
    >
      <div>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-lavender-300/20 bg-violet-500/10 px-3 py-1 text-[11px] font-semibold text-lavender-200">
          <Sparkles className="h-3 w-3 text-electric-400" />
          <span>{badge}</span>
        </div>
        <h3 className="mt-4 font-display text-lg font-bold text-white">{title}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">&ldquo;{quote}&rdquo;</p>
      </div>
      <div className="mt-5 border-t border-white/10 pt-3 text-xs font-medium text-electric-400">
        {context}
      </div>
    </motion.div>
  );
}
