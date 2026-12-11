import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Mic,
  Building2,
  Briefcase,
  Sparkles,
  Users,
  Trophy,
} from 'lucide-react';
import { HERO_DATA } from '../data/interactupData';

const HIGHLIGHT_ICONS = [Mic, Building2, Briefcase];

/**
 * Futuristic Hero Section with animated orbital visuals, floating badges, and clear primary/secondary CTAs.
 */
export default function HeroSection({ onFindCircleClick }) {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28 nexus-grid-bg">
      {/* Animated gradient & ambient orbs */}
      <div className="pointer-events-none absolute -top-36 left-1/4 h-96 w-96 rounded-full bg-electric-500/20 blur-[120px] animate-pulse-glow" />
      <div className="pointer-events-none absolute top-20 right-1/5 h-[26rem] w-[26rem] rounded-full bg-violet-600/25 blur-[130px] animate-pulse-glow" />
      <div className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 h-72 w-3/4 rounded-full bg-lavender-300/10 blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Hero Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-lavender-300/25 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-lavender-200">
              <Sparkles className="h-3.5 w-3.5 text-electric-400" />
              <span>{HERO_DATA.eyebrow}</span>
            </div>

            <h1 className="mt-6 font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-white leading-[1.09]">
              You Don&apos;t Have to Be{' '}
              <span className="nexus-gradient-text">Great to Start</span>, But You Have to{' '}
              <span className="bg-gradient-to-r from-electric-400 via-lavender-200 to-violet-500 bg-clip-text text-transparent">
                Start to Be Great.
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300">
              {HERO_DATA.intro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onFindCircleClick}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-electric-500 via-violet-600 to-electric-400 animate-gradient-x px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_12px_36px_-8px_rgba(124,58,237,0.65)] transition hover:scale-[1.03] cursor-pointer"
              >
                <Compass className="h-5 w-5" />
                <span>Find Your Circle</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                to="/initiatives"
                className="inline-flex items-center gap-2.5 rounded-full border border-lavender-300/25 bg-white/[0.04] px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition hover:border-electric-400/50 hover:bg-white/[0.08]"
              >
                <span>Explore Opportunities</span>
                <ArrowRight className="h-4 w-4 text-electric-400" />
              </Link>
            </div>

            {/* Quick trust row */}
            <div className="mt-8 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-electric-400" />
                6,000+ Community Members
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span className="inline-flex items-center gap-2">
                <Trophy className="h-4 w-4 text-lavender-300" />
                120+ Speaking &amp; Debate Showcases
              </span>
              <span className="h-1 w-1 rounded-full bg-slate-600" />
              <span className="text-emerald-300 font-medium">100% Free Ecosystem</span>
            </div>
          </motion.div>

          {/* Right Orbital Interactive Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="relative lg:col-span-5"
          >
            <div className="relative mx-auto flex max-w-md items-center justify-center py-6">
              {/* Orbital Rings */}
              <div className="pointer-events-none absolute h-72 w-72 sm:h-88 sm:w-88 rounded-full border border-lavender-300/15 animate-[spin_28s_linear_infinite]">
                <div className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-electric-400 shadow-[0_0_16px_#38bdf8]" />
              </div>
              <div className="pointer-events-none absolute h-52 w-52 sm:h-64 sm:w-64 rounded-full border border-dashed border-electric-400/25 animate-[spin_20s_linear_infinite_reverse]">
                <div className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-violet-500 shadow-[0_0_14px_#8b5cf6]" />
              </div>

              {/* Center Glass Nexus Console Card */}
              <div className="glass-panel relative z-10 w-full rounded-3xl p-6 sm:p-7">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-electric-400">
                      Nexus Live Pulse
                    </p>
                    <h2 className="font-display text-lg font-bold text-white">
                      Don&apos;t Just Watch. Jump In!
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 border border-emerald-400/25">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    Active
                  </span>
                </div>

                <div className="mt-5 space-y-3">
                  <a
                    href="#speaker-booth"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-electric-400/40 hover:bg-white/[0.08]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-electric-500/20 text-electric-400">
                        <Mic className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">30-Second Speaker Booth</div>
                        <div className="text-xs text-slate-400">Instant impromptu confidence check</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </a>

                  <Link
                    to="/live-projects"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-violet-500/40 hover:bg-white/[0.08]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/20 text-lavender-300">
                        <Briefcase className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">Pan-India Live Projects</div>
                        <div className="text-xs text-slate-400">Audits &amp; Research in 45+ cities</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </Link>

                  <Link
                    to="/events"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:border-lavender-300/40 hover:bg-white/[0.08]"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-lavender-300/15 text-lavender-200">
                        <Trophy className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">Active Competitions</div>
                        <div className="text-xs text-slate-400">Nexus Hackathon, Signal &amp; Debates</div>
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </Link>
                </div>

                {/* Floating Stat Chip */}
                <div className="mt-5 grid grid-cols-2 gap-3 pt-2">
                  <div className="rounded-2xl border border-white/10 bg-[#070b1e]/80 p-3 text-center">
                    <div className="font-display text-xl font-extrabold text-white">400+</div>
                    <div className="text-[11px] text-slate-400">Cases Solved</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-[#070b1e]/80 p-3 text-center">
                    <div className="font-display text-xl font-extrabold text-electric-400">300+</div>
                    <div className="text-[11px] text-slate-400">Stage Fears Conquered</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Platform Highlights Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="mt-14 grid gap-4 sm:grid-cols-3"
        >
          {HERO_DATA.highlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
            return (
              <Link
                key={item.title}
                to={item.route}
                className="group glass-panel-light relative overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-lavender-300/30"
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                <div className="relative flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-electric-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-lavender-300">
                      {item.title}
                    </span>
                    <h3 className="font-display text-base font-bold text-white">{item.subtitle}</h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-400 group-hover:text-slate-200 transition">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
