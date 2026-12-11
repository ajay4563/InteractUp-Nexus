import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Rocket, Users, Presentation, PlusCircle, CheckCircle2, Info, Sparkles } from 'lucide-react';
import { STARTUP_LAUNCHPAD_IDEAS } from '../data/interactupData';
import Modal from './Modal';

/**
 * Interactive Startup Launchpad featuring MVP Testing, Co-Founder Matchmaking, and Pitch Deck showcase.
 */
export default function StartupLaunchpad() {
  const [ideas, setIdeas] = useState(STARTUP_LAUNCHPAD_IDEAS);
  const [streamFilter, setStreamFilter] = useState('All');
  const [selectedPitch, setSelectedPitch] = useState(null);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [formState, setFormState] = useState({ title: '', seeking: '', stream: 'Engineering', summary: '' });
  const [matchedIds, setMatchedIds] = useState([]);

  const streams = ['All', 'Engineering', 'Management', 'Medical', 'Law', 'Tech', 'Arts & Sciences'];

  const visibleIdeas =
    streamFilter === 'All'
      ? ideas
      : ideas.filter((item) => item.streams.includes(streamFilter));

  const handleSubmitIdea = (e) => {
    e.preventDefault();
    if (!formState.title.trim()) return;
    const newIdea = {
      id: `idea-${Date.now()}`,
      stage: 'Co-Founder Matchmaking',
      title: formState.title.trim(),
      seeking: formState.seeking.trim() || 'Multidisciplinary Co-Builder',
      streams: [formState.stream],
      summary: formState.summary.trim() || 'Early-stage concept submitted for peer check-in and MVP feedback.',
    };
    setIdeas((prev) => [newIdea, ...prev]);
    setFormState({ title: '', seeking: '', stream: 'Engineering', summary: '' });
    setIsSubmitOpen(false);
  };

  const toggleMatch = (id) => {
    setMatchedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="glass-panel rounded-[2rem] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-electric-400">
            <Rocket className="h-3.5 w-3.5" />
            Builders Launchpad
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-white">Startup Launchpad</h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-200">
            <Info className="h-3 w-3" />
            Simulated Matchmaking Demo
          </span>
          <button
            type="button"
            onClick={() => setIsSubmitOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-electric-500 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-violet-600/25 hover:scale-[1.02] transition cursor-pointer"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            <span>Submit Pitch Outline</span>
          </button>
        </div>
      </div>

      {/* 3 Core Guidelines */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-electric-400">MVP Testing</div>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
            Launch a functional, simple mockup of your business to the community for rapid peer validation.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-lavender-300">Co-Founder Matchmaking</div>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
            Connect with peers across engineering, medicine, law, design, and business who complement your strengths.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">Venture Pitching</div>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
            Share outlines and pitch decks inside safe weekend showcases—zero transactional card-swapping.
          </p>
        </div>
      </div>

      {/* Stream Filters */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-400 mr-1">Filter by Discipline:</span>
        {streams.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStreamFilter(st)}
            className={`rounded-full px-3 py-1 text-xs font-medium border transition cursor-pointer ${
              streamFilter === st
                ? 'border-electric-400/50 bg-electric-500/15 text-white'
                : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Startup Idea Cards */}
      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {visibleIdeas.map((idea) => {
          const isMatched = matchedIds.includes(idea.id);
          return (
            <motion.div
              layout
              key={idea.id}
              className="rounded-2xl border border-white/10 bg-[#080d22]/85 p-5 flex flex-col justify-between hover:border-lavender-300/35 transition"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-violet-500/15 border border-lavender-300/20 px-2.5 py-0.5 text-[11px] font-semibold text-lavender-200">
                    {idea.stage}
                  </span>
                  <div className="flex gap-1">
                    {idea.streams.map((s) => (
                      <span key={s} className="text-[10px] text-electric-400 font-medium">
                        #{s}
                      </span>
                    ))}
                  </div>
                </div>
                <h4 className="mt-3 font-display text-lg font-bold text-white">{idea.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{idea.summary}</p>
                <div className="mt-3 rounded-xl bg-white/[0.03] px-3 py-2 text-xs text-slate-300 border border-white/5">
                  <span className="text-slate-500">Seeking:</span>{' '}
                  <span className="font-semibold text-white">{idea.seeking}</span>
                </div>
              </div>

              <div className="mt-4 flex gap-2 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setSelectedPitch(idea)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
                >
                  <Presentation className="h-3.5 w-3.5 text-electric-400" />
                  <span>Pitch Brief</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleMatch(idea.id)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                    isMatched
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                      : 'bg-gradient-to-r from-electric-500 to-violet-600 text-white'
                  }`}
                >
                  {isMatched ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Interest Sent</span>
                    </>
                  ) : (
                    <>
                      <Users className="h-3.5 w-3.5" />
                      <span>Co-Build</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Pitch Brief Modal */}
      <Modal
        isOpen={Boolean(selectedPitch)}
        onClose={() => setSelectedPitch(null)}
        title={selectedPitch?.title}
        badge={selectedPitch?.stage}
        subtitle="Simulated Pitch Deck Showcase • Weekend Check-in Format"
      >
        {selectedPitch && (
          <div className="space-y-4 text-sm text-slate-300">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                Problem &amp; Concept Overview
              </div>
              <p className="mt-1.5">{selectedPitch.summary}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-lavender-300">
                  Co-Founder Roles Needed
                </div>
                <p className="mt-1 text-white font-semibold">{selectedPitch.seeking}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  Target Disciplines
                </div>
                <p className="mt-1 text-white font-semibold">{selectedPitch.streams.join(', ')}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-500/10 p-3 text-xs text-amber-200">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>Demo pitch deck preview powered by local React state. Submit your own concept to test live matching!</span>
            </div>
          </div>
        )}
      </Modal>

      {/* Submit Pitch Idea Modal */}
      <Modal
        isOpen={isSubmitOpen}
        onClose={() => setIsSubmitOpen(false)}
        title="Submit Startup Outline"
        badge="Co-Founder Matching Portal"
        subtitle="Add your idea to the simulated launchpad board to test multidisciplinary matching."
      >
        <form onSubmit={handleSubmitIdea} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Concept Title *
            </label>
            <input
              type="text"
              required
              value={formState.title}
              onChange={(e) => setFormState((s) => ({ ...s, title: e.target.value }))}
              placeholder="e.g., Campus Legal & Compliance Navigator"
              className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-2.5 text-sm text-white focus:border-electric-400 focus:outline-none"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Primary Stream
              </label>
              <select
                value={formState.stream}
                onChange={(e) => setFormState((s) => ({ ...s, stream: e.target.value }))}
                className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-2.5 text-sm text-white focus:border-electric-400 focus:outline-none"
              >
                {streams.filter((s) => s !== 'All').map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Skills Seeking
              </label>
              <input
                type="text"
                value={formState.seeking}
                onChange={(e) => setFormState((s) => ({ ...s, seeking: e.target.value }))}
                placeholder="e.g., Frontend + Finance"
                className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-2.5 text-sm text-white focus:border-electric-400 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              1-Sentence Pitch Summary
            </label>
            <textarea
              rows={3}
              value={formState.summary}
              onChange={(e) => setFormState((s) => ({ ...s, summary: e.target.value }))}
              placeholder="Describe the problem you are solving and your MVP plan..."
              className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-2.5 text-sm text-white focus:border-electric-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-electric-500 to-violet-600 py-3 text-sm font-semibold text-white shadow-lg cursor-pointer"
          >
            Add to Launchpad Preview
          </button>
        </form>
      </Modal>
    </div>
  );
}
