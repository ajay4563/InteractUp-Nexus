import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Sparkles, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Initiatives', to: '/initiatives' },
  { label: 'Events', to: '/events' },
  { label: 'Live Projects', to: '/live-projects' },
  { label: 'Community', to: '/community' },
  { label: 'Our Impact', to: '/our-impact' },
];

/**
 * Sticky glassmorphic navigation bar with active-route pill indicator and responsive mobile drawer.
 */
export default function Navbar({ onJoinClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-lavender-300/15 bg-[#050816]/82 backdrop-blur-xl shadow-[0_12px_40px_-15px_rgba(2,6,23,0.9)]'
          : 'border-b border-white/5 bg-[#050816]/55 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* InteractUp Logo */}
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500 via-violet-600 to-electric-400 p-[1px] shadow-lg shadow-violet-600/25">
            <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#070b1f] transition group-hover:bg-[#0d1436]">
              <span className="font-display text-sm font-extrabold tracking-tight text-white">
                IU
              </span>
            </div>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white">
              INTERACT<span className="text-electric-400">UP</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-lavender-300/80">
              Nexus Ecosystem
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nexus-nav-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-electric-500/35 via-violet-600/40 to-electric-400/25 border border-lavender-300/25"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onJoinClick}
            className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric-500 via-violet-600 to-electric-400 animate-gradient-x px-4 sm:px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition hover:scale-[1.03] hover:shadow-electric-500/40 cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Join Us</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white transition cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-white/10 bg-[#070c22]/98 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-1.5 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? 'bg-gradient-to-r from-electric-500/20 to-violet-600/25 text-white border border-lavender-300/25'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" />
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onJoinClick?.();
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric-500 via-violet-600 to-electric-400 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>Join InteractUp Free</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
