import React, { useState, useEffect } from 'react';
import { CheckCircle2, Send, Info, Sparkles } from 'lucide-react';

const TRACKS = [
  { id: 'student', label: 'Student Community (Free)', desc: 'Join Fluency Batches, Debates, Connect Circle & Events' },
  { id: 'college', label: 'College Chapter / Immersion', desc: 'Launch a Campus Chapter or New Delhi Immersion Cohort' },
  { id: 'corporate', label: 'Live Project / Brand Audit', desc: 'Partner for Mystery Audits, Stock Audits & Youth Research' },
  { id: 'mind', label: 'Mind Nutrients / Startup Hub', desc: 'Apply for invite-only peer teaching or Launchpad check-ins' },
];

/**
 * Centralized Application Portal working purely with frontend state and clearly labeled simulated submission.
 */
export default function ApplicationPortal({ defaultTrack = 'student', prefillInterest = '', onSubmitted }) {
  const [track, setTrack] = useState(defaultTrack);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [org, setOrg] = useState('');
  const [interest, setInterest] = useState(prefillInterest);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultTrack) setTrack(defaultTrack);
  }, [defaultTrack]);

  useEffect(() => {
    if (prefillInterest) setInterest(prefillInterest);
  }, [prefillInterest]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
    onSubmitted?.({ track, name, email, org, interest });
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-6 sm:p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h4 className="mt-4 font-display text-2xl font-bold text-white">
          Application Preview Logged!
        </h4>
        <p className="mt-2 text-sm text-slate-200 max-w-md mx-auto">
          Thank you, <span className="font-semibold text-white">{name}</span>. Your{' '}
          <span className="text-electric-400 font-semibold">
            {TRACKS.find((t) => t.id === track)?.label}
          </span>{' '}
          intake has been simulated in this frontend prototype. All student matches on InteractUp are 100% free.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName('');
            setEmail('');
            setOrg('');
          }}
          className="mt-6 rounded-full border border-white/20 bg-white/10 px-6 py-2.5 text-xs font-semibold text-white hover:bg-white/15 cursor-pointer"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-lavender-300">
          <Sparkles className="h-3.5 w-3.5 text-electric-400" />
          All Student Matches Are 100% Free
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-200">
          <Info className="h-3 w-3" />
          Frontend Demo Submission
        </span>
      </div>

      {/* Track Selector */}
      <div className="grid gap-2.5 sm:grid-cols-2">
        {TRACKS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTrack(item.id)}
            className={`rounded-2xl border p-3.5 text-left transition cursor-pointer ${
              track === item.id
                ? 'border-electric-400/60 bg-gradient-to-r from-electric-500/20 to-violet-600/20'
                : 'border-white/10 bg-white/[0.02] hover:bg-white/[0.05]'
            }`}
          >
            <div className="text-xs sm:text-sm font-bold text-white">{item.label}</div>
            <div className="mt-0.5 text-[11px] text-slate-400">{item.desc}</div>
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Campus / Organization / Stream
          </label>
          <input
            type="text"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder="e.g., B.Tech / Law / Corporate / Startup"
            className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Primary Interest / Circle
          </label>
          <input
            type="text"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            placeholder="e.g., Fluency Sessions, Mystery Audit, Mind Nutrients"
            className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-electric-500 via-violet-600 to-electric-400 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 hover:scale-[1.02] transition cursor-pointer"
      >
        <Send className="h-4 w-4" />
        <span>Submit Free Application</span>
      </button>
    </form>
  );
}
