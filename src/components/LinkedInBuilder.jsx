import React, { useState } from 'react';
import { Linkedin, Sparkles, Copy, Check, Info } from 'lucide-react';

const ACCOMPLISHMENTS = [
  'Completed weekly Fluency Debate Session',
  'Unlocked verified Streak Rewards Certificate',
  'Solved a corporate case study casing challenge',
  'Shared a wellness milestone in Connect Circle',
  'Pitched a co-created startup idea at Hub',
];

/**
 * Frontend LinkedIn Portfolio Builder turning InteractUp milestones into formatted personal-branding posts.
 */
export default function LinkedInBuilder() {
  const [selected, setSelected] = useState(ACCOMPLISHMENTS[0]);
  const [winNote, setWinNote] = useState(
    'Spoke for 30 seconds on stage without overthinking and received structured peer feedback on pacing.'
  );
  const [tone, setTone] = useState('Builder Story');
  const [generated, setGenerated] = useState('');
  const [copied, setCopied] = useState(false);

  const buildPost = () => {
    const cleanNote = winNote.trim() || 'Took action before feeling 100% ready and sharpened execution with peers.';
    let body = '';
    if (tone === 'Builder Story') {
      body = `You don't have to be great to start, but you have to start to be great.\n\nThis week inside InteractUp: ${selected}.\n\nKey takeaway: ${cleanNote}\n\nGrateful for a 100% free community of students, professionals, and builders who replace hesitation with live execution.\n\n#InteractUp #PublicSpeaking #Leadership #StudentBuilders #PersonalGrowth`;
    } else if (tone === 'Analytical Breakdown') {
      body = `Milestone Logged: ${selected}\n\nWhat changed in my execution:\n• Context: ${cleanNote}\n• Action: Practiced inside structured peer circles with real-time feedback.\n• Next step: Carrying this momentum into live projects and case sprints.\n\n#InteractUp #CaseSolving #CareerReadiness #SkillExecution`;
    } else {
      body = `Small wins compound fast when you stay consistent.\n\nToday's milestone: ${selected}.\n${cleanNote}\n\nIf you're looking for a supportive circle to beat stage fear or build real projects, just start.\n\n#InteractUp #ConnectCircle #Fluency #GrowthMindset`;
    }
    setGenerated(body);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!generated) return;
    try {
      await navigator.clipboard.writeText(generated);
    } catch {
      // Clipboard fallback ignored gracefully
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-panel rounded-[2rem] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-electric-400">
            <Linkedin className="h-3.5 w-3.5" />
            Personal Branding Lab
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-white">
            Viral LinkedIn Portfolio Builder
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-200">
          <Info className="h-3 w-3" />
          Simulated Frontend Post Generator
        </span>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-12">
        {/* Left Inputs */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              1. Select Your Accomplishment
            </label>
            <div className="space-y-2">
              {ACCOMPLISHMENTS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelected(item)}
                  className={`w-full rounded-xl border px-4 py-2.5 text-left text-xs sm:text-sm transition cursor-pointer ${
                    selected === item
                      ? 'border-electric-400/60 bg-electric-500/15 text-white font-semibold'
                      : 'border-white/10 bg-white/[0.02] text-slate-300 hover:bg-white/[0.06]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="win-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              2. Describe Your Win in 1 Sentence
            </label>
            <textarea
              id="win-input"
              rows={2}
              value={winNote}
              onChange={(e) => setWinNote(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['Builder Story', 'Analytical Breakdown', 'Community Reflection'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTone(t)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition cursor-pointer ${
                  tone === t
                    ? 'border-lavender-300/40 bg-violet-600/30 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={buildPost}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric-500 via-violet-600 to-electric-400 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 hover:scale-[1.02] transition cursor-pointer"
          >
            <Sparkles className="h-4 w-4" />
            <span>Generate Portfolio Post</span>
          </button>
        </div>

        {/* Right LinkedIn Preview */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-white/15 bg-[#0a1026] p-6 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-electric-500 to-violet-600 font-display text-sm font-bold text-white">
                  IB
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">
                    InteractUp Student Builder
                  </div>
                  <div className="text-xs text-slate-400">
                    Upskilling in Soft Skills &amp; Impromptu Debating
                  </div>
                </div>
              </div>

              <div className="mt-4 min-h-[190px] whitespace-pre-line text-sm leading-relaxed text-slate-200">
                {generated ||
                  'Select an accomplishment, refine your 1-sentence win, and click "Generate Portfolio Post" to preview your formatted LinkedIn post.'}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-xs text-slate-500">Demo Post Preview</span>
              <button
                type="button"
                disabled={!generated}
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs font-semibold text-white hover:bg-white/15 disabled:opacity-40 cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Copied!' : 'Copy Post Content'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
