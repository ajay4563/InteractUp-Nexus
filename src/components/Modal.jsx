import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

/**
 * Accessible glassmorphic modal with smooth Framer Motion transitions and Escape-key support.
 */
export default function Modal({ isOpen, onClose, title, subtitle, badge, maxWidth = 'max-w-2xl', children }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="nexus-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#030612]/80 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={`relative z-10 w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-3xl border border-lavender-300/20 bg-gradient-to-br from-[#0e1533]/95 via-[#090e26]/95 to-[#050816]/98 p-6 sm:p-8 shadow-[0_24px_80px_-12px_rgba(124,58,237,0.4)]`}
          >
            <div className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-violet-600/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-electric-500/20 blur-3xl" />

            <div className="relative flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                {badge && (
                  <span className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-electric-400/30 bg-electric-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-electric-400">
                    {badge}
                  </span>
                )}
                {title && (
                  <h3 id="nexus-modal-title" className="font-display text-xl sm:text-2xl font-bold text-white">
                    {title}
                  </h3>
                )}
                {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-lavender-300/40 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative mt-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
