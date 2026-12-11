import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Flame, ShieldCheck, Trophy, RotateCcw, PauseCircle, Info } from 'lucide-react';
import { STREAK_LADDER } from '../data/interactupData';

/**
 * Interactive Certificate Streak Simulator demonstrating InteractUp's "Pauses on Loss" progression
 * and verifiable LinkedIn achievement certificate preview.
 */
export default function StreakSystem() {
  const [wins, setWins] = useState(2);
  const [paused, setPaused] = useState(false);
  const [feed, setFeed] = useState([
    'Welcome to the InteractUp Streak Simulator! Win or lose matches to test the Pause-on-Loss ladder.',
  ]);

  const currentTier =
    [...STREAK_LADDER].reverse().find((tier) => wins >= tier.minWins) || STREAK_LADDER[0];
  const nextTier = STREAK_LADDER.find((tier) => tier.minWins > wins);
  const progressPct = Math.min(100, Math.round((wins / 9) * 100));

  const handleWin = () => {
    const nextWins = wins + 1;
    setWins(nextWins);
    setPaused(false);
    const unlocked = [...STREAK_LADDER].reverse().find((t) => nextWins >= t.minWins);
    setFeed((prev) => [
      `Won speaking/debate round! Streak advanced to ${nextWins} (${unlocked.title}).`,
      ...prev.slice(0, 3),
    ]);
  };

  const handleLoss = () => {
    setPaused(true);
    setFeed((prev) => [
      `Match paused at ${wins} wins — your rank (${currentTier.title}) is safely locked!`,
      ...prev.slice(0, 3),
    ]);
  };

  const handleReset = () => {
    setWins(0);
    setPaused(false);
    setFeed(['Simulator reset to Newcomer (0 wins). Ready for your next winning streak.']);
  };

  return (
    <div className="glass-panel rounded-[2rem] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-electric-400">
            <Flame className="h-3.5 w-3.5" />
            Streak Rewards Ladder
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-white">
            Certificate Streak System
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-200">
          <Info className="h-3 w-3" />
          Simulated Interactive Ladder
        </span>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left Controls & Ladder */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs font-semibold text-electric-400">Pauses on Loss</div>
              <p className="mt-1 text-xs text-slate-300">Losing does NOT reset your rank. Your level stays saved.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs font-semibold text-lavender-300">Resume Journey</div>
              <p className="mt-1 text-xs text-slate-300">Your next victory picks up right where your streak paused.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs font-semibold text-emerald-300">LinkedIn Verified</div>
              <p className="mt-1 text-xs text-slate-300">Every unlocked certificate carries a verification ID.</p>
            </div>
          </div>

          {/* Simulator Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleWin}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric-500 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 hover:scale-[1.02] transition cursor-pointer"
            >
              <Trophy className="h-4 w-4" />
              <span>Win Match (+1)</span>
            </button>

            <button
              type="button"
              onClick={handleLoss}
              className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-5 py-2.5 text-sm font-semibold text-amber-200 hover:bg-amber-500/20 transition cursor-pointer"
            >
              <PauseCircle className="h-4 w-4" />
              <span>Lose Match (Pause)</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </button>
          </div>

          {/* Progress Bar + Ladder Steps */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">
                Current Level: <span className="text-electric-400">{currentTier.title}</span>{' '}
                {paused && <span className="ml-1 text-amber-300">(Safely Paused)</span>}
              </span>
              <span className="text-slate-400">
                {nextTier ? `${nextTier.minWins - wins} wins to ${nextTier.title}` : 'Max Tier Unlocked'}
              </span>
            </div>

            <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35 }}
                className="h-full rounded-full bg-gradient-to-r from-electric-400 via-violet-500 to-lavender-300"
              />
            </div>

            <div className="grid gap-2 sm:grid-cols-5 pt-2">
              {STREAK_LADDER.map((tier) => {
                const unlocked = wins >= tier.minWins;
                return (
                  <div
                    key={tier.level}
                    className={`rounded-xl border p-3 text-left transition ${
                      unlocked
                        ? 'border-electric-400/45 bg-electric-500/12'
                        : 'border-white/10 bg-white/[0.02] opacity-65'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-lavender-300">
                      {tier.minWins}+ Wins
                    </div>
                    <div className="mt-1 font-display text-xs font-bold text-white">{tier.title}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feed */}
          <div className="rounded-2xl border border-white/10 bg-[#060a1b] p-4 space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Simulation Feed
            </div>
            {feed.map((entry, idx) => (
              <p key={idx} className={`text-xs ${idx === 0 ? 'text-slate-100 font-medium' : 'text-slate-400'}`}>
                &bull; {entry}
              </p>
            ))}
          </div>
        </div>

        {/* Right Certificate Preview UI */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-lavender-300/30 bg-gradient-to-br from-[#131c49] via-[#0b112c] to-[#060919] p-6 shadow-2xl">
            <div className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-violet-500/25 blur-2xl" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="font-display text-xs font-extrabold tracking-widest text-electric-400">
                  INTERACTUP VERIFIED
                </span>
                <Award className="h-6 w-6 text-lavender-200" />
              </div>

              <p className="mt-5 text-[11px] uppercase tracking-widest text-slate-400">
                Certificate Preview (Simulated)
              </p>
              <h4 className="mt-1 font-display text-2xl font-extrabold text-white">
                {currentTier.title}
              </h4>
              <p className="mt-2 text-sm text-slate-300">
                Awarded for sustaining <span className="font-bold text-white">{wins}</span> verified competition &amp; fluency wins without streak resets.
              </p>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Unlocked Privilege</span>
                  <span className="font-semibold text-lavender-200">{currentTier.perk}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Verification ID</span>
                  <span className="font-mono text-electric-400">
                    IU-NEXUS-2026-L{currentTier.level}W{wins}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-emerald-300">
                <ShieldCheck className="h-4 w-4" />
                <span>Ready for LinkedIn Licenses &amp; Certifications (Demo Preview)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
