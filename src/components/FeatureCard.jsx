import React from 'react';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';

/**
 * Reusable glassmorphic feature card with tilt spotlight and staggered entrance.
 */
export default function FeatureCard({ icon: Icon, badge, title, description, bullets, footer, index = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className={className}
    >
      <TiltCard className="glass-panel h-full rounded-3xl p-6 sm:p-7 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            {Icon && (
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-electric-500/25 to-violet-600/25 border border-lavender-300/20 text-electric-400">
                <Icon className="h-6 w-6" />
              </div>
            )}
            {badge && (
              <span className="rounded-full border border-lavender-300/20 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-lavender-200">
                {badge}
              </span>
            )}
          </div>

          <h3 className="mt-5 font-display text-xl font-bold text-white">{title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">{description}</p>

          {bullets && bullets.length > 0 && (
            <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
              {bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-electric-400" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {footer && <div className="mt-6 pt-4 border-t border-white/10">{footer}</div>}
      </TiltCard>
    </motion.div>
  );
}
