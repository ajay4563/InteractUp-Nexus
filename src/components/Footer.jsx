import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Globe, MessageCircle, Share2, ShieldCheck } from 'lucide-react';

/**
 * Multi-column glassmorphic footer anchored to InteractUp's real pathways and official links.
 */
export default function Footer({ onJoinClick }) {
  return (
    <footer className="relative border-t border-lavender-300/15 bg-[#040713] pt-16 pb-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric-400/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500 via-violet-600 to-electric-400 font-display text-sm font-extrabold text-white shadow-lg shadow-violet-600/30">
                IU
              </div>
              <div>
                <div className="font-display text-lg font-extrabold text-white">
                  INTERACT<span className="text-electric-400">UP</span>
                </div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-lavender-300/80">
                  Accelerating Potential
                </div>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              A global community of student builders, professionals, and creative minds—upskilling,
              speaking, executing live projects, and growing beyond limits at zero cost.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              100% Free Global Community
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/about" className="hover:text-lavender-200 transition">
                  About InteractUp
                </Link>
              </li>
              <li>
                <Link to="/initiatives" className="hover:text-lavender-200 transition">
                  13+ Initiatives
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-lavender-200 transition">
                  Events &amp; Competitions
                </Link>
              </li>
              <li>
                <Link to="/live-projects" className="hover:text-lavender-200 transition">
                  Pan-India Live Projects
                </Link>
              </li>
              <li>
                <Link to="/community" className="hover:text-lavender-200 transition">
                  Community &amp; Circle Quiz
                </Link>
              </li>
              <li>
                <Link to="/our-impact" className="hover:text-lavender-200 transition">
                  Our Impact &amp; Governance
                </Link>
              </li>
            </ul>
          </div>

          {/* Interactive Labs */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Interactive Nexus Labs
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/#speaker-booth" className="hover:text-electric-400 transition">
                  30-Second Speaker Booth
                </Link>
              </li>
              <li>
                <Link to="/#streak-arena" className="hover:text-electric-400 transition">
                  Certificate Streak System
                </Link>
              </li>
              <li>
                <Link to="/#linkedin-builder" className="hover:text-electric-400 transition">
                  LinkedIn Portfolio Builder
                </Link>
              </li>
              <li>
                <Link to="/#circle-quiz" className="hover:text-electric-400 transition">
                  Find Your Perfect Circle
                </Link>
              </li>
              <li>
                <Link to="/#startup-launchpad" className="hover:text-electric-400 transition">
                  Startup Launchpad
                </Link>
              </li>
              <li>
                <Link to="/#mind-nutrients" className="hover:text-electric-400 transition">
                  Mind Nutrients
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Channels */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Connect With InteractUp
            </h3>
            <p className="mt-4 text-sm text-slate-400">
              Have campus partnership, corporate audit, or membership queries? Connect directly with our ecosystem.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={onJoinClick}
                className="inline-flex items-center justify-between rounded-xl border border-lavender-300/25 bg-gradient-to-r from-electric-500/20 to-violet-600/20 px-4 py-2.5 text-sm font-semibold text-white hover:border-electric-400/50 transition cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-electric-400" />
                  Open Application Portal
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href="https://interactup.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/[0.07] hover:text-white transition"
              >
                <span className="inline-flex items-center gap-2">
                  <Globe className="h-4 w-4 text-lavender-300" />
                  Reference: interactup.in
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <Link
                to="/community"
                className="inline-flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/[0.07] hover:text-white transition"
              >
                <span className="inline-flex items-center gap-2">
                  <Share2 className="h-4 w-4 text-electric-400" />
                  LinkedIn &amp; Community Hub
                </span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500">
          <p>&copy; 2026 InteractUp Community. Created for students, professionals &amp; builders. InteractUp Nexus UI/UX Reimagination.</p>
          <p className="text-slate-400">
            Frontend Interactive Prototype &bull; Simulated Labs Clearly Labeled
          </p>
        </div>
      </div>
    </footer>
  );
}
