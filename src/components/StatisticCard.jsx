import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from './AnimatedCounter';

/**
 * Animated KPI statistic card grounded strictly in InteractUp's published figures.
 */
export default function StatisticCard({ stat, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      className="glass-panel rounded-3xl p-6 transition hover:-translate-y-1 hover:border-electric-400/35"
    >
      <div className="font-display text-3xl sm:text-4xl font-extrabold nexus-gradient-text">
        <AnimatedCounter value={stat.value} suffix={stat.suffix || ''} prefix={stat.prefix || ''} />
      </div>
      <h3 className="mt-2 font-display text-sm sm:text-base font-bold text-white">{stat.label}</h3>
      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-400">{stat.detail}</p>
    </motion.div>
  );
}
