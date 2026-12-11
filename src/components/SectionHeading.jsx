import React from 'react';
import { motion } from 'framer-motion';

/**
 * Consistent editorial section header with eyebrow badge, gradient title emphasis, and scroll reveal.
 */
export default function SectionHeading({
  eyebrow,
  icon: Icon,
  title,
  highlight,
  description,
  align = 'center',
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'} ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full border border-lavender-300/20 bg-violet-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-lavender-200 ${
            isCenter ? 'justify-center' : ''
          }`}
        >
          {Icon && <Icon className="h-3.5 w-3.5 text-electric-400" />}
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
        {title}{' '}
        {highlight && <span className="nexus-gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className={`mt-4 text-base sm:text-lg text-slate-300/90 leading-relaxed ${isCenter ? 'mx-auto max-w-2xl' : ''}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
