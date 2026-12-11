import React, { useState } from 'react';
import { Sparkles, ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';

/**
 * Top announcement strip showcasing active InteractUp Nexus updates and community scale.
 */
export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="relative z-50 border-b border-lavender-300/15 bg-gradient-to-r from-[#0b1230] via-[#1b1444] to-[#0b1938] px-4 py-2 text-xs sm:text-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <div className="flex flex-1 items-center justify-center gap-2 text-center text-slate-200">
          <span className="inline-flex items-center gap-1 rounded-full bg-violet-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-lavender-200 border border-lavender-300/20">
            <Sparkles className="h-3 w-3 text-electric-400" />
            LIVE
          </span>
          <p className="truncate font-medium">
            <span className="text-white font-semibold">6,000+ Members</span> across{' '}
            <span className="text-electric-400 font-semibold">45+ Campuses</span> &bull; Fluency Mon/Wed Slots &amp; Nexus Hackathon Active
          </p>
          <Link
            to="/events"
            className="hidden sm:inline-flex items-center gap-1 font-semibold text-lavender-200 hover:text-white transition"
          >
            Explore Events <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white transition cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
