import React from 'react';
import { motion } from 'framer-motion';

/**
 * Circular SVG countdown timer used in the 30-Second Speaker Booth and timed speaking drills.
 */
export default function CountdownTimer({ secondsLeft, totalSeconds = 30, isRunning = false, label = 'sec' }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, secondsLeft / totalSeconds));
  const strokeDashoffset = circumference * (1 - progress);

  const urgencyColor =
    secondsLeft <= 5 && isRunning
      ? '#f43f5e'
      : secondsLeft <= 12 && isRunning
        ? '#38bdf8'
        : '#8b5cf6';

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120" aria-label={`${secondsLeft} seconds remaining`}>
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="8"
        />
        <motion.circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke={urgencyColor}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-3xl font-extrabold text-white tabular-nums">
          {secondsLeft}s
        </span>
        <span className="text-[11px] uppercase tracking-widest text-slate-400">
          {isRunning ? 'Live' : label}
        </span>
      </div>
    </div>
  );
}
