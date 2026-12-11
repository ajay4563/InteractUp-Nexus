import React, { useState, useMemo } from 'react';
import { Trophy, Search, Calendar, CheckCircle2, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import EventCard from '../components/EventCard';
import Modal from '../components/Modal';
import StreakSystem from '../components/StreakSystem';
import CTASection from '../components/CTASection';
import { EVENTS, EVENT_CATEGORIES } from '../data/interactupData';

export default function EventsPage({ onOpenJoin }) {
  const [category, setCategory] = useState('All Events');
  const [query, setQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [registeredIds, setRegisteredIds] = useState([]);
  const [regModalEvent, setRegModalEvent] = useState(null);
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');

  const filteredEvents = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EVENTS.filter((ev) => {
      const catMatch = category === 'All Events' || ev.category === category;
      const qMatch =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.description.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [category, query]);

  const handleConfirmRegistration = (e) => {
    e.preventDefault();
    if (!regModalEvent || !regName.trim() || !regEmail.trim()) return;
    setRegisteredIds((prev) =>
      prev.includes(regModalEvent.id) ? prev : [...prev, regModalEvent.id]
    );
    setRegModalEvent(null);
    setRegName('');
    setRegEmail('');
  };

  return (
    <div className="pt-12">
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Competitions, Workshops & Networking"
            icon={Trophy}
            title="Events &"
            highlight="Active Competitions"
            description="Explore national hackathons, Turncoat debates, Mon/Wed fluency cohorts, institutional immersions, and city chapter meetups."
          />

          {/* Filters & Search */}
          <div className="mt-10 glass-panel rounded-3xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {EVENT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-3.5 py-2 text-xs font-semibold border transition cursor-pointer ${
                    category === cat
                      ? 'border-electric-400/60 bg-gradient-to-r from-electric-500/25 to-violet-600/25 text-white'
                      : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search events or challenges..."
                className="w-full rounded-full border border-white/15 bg-[#060a1c] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((ev, idx) => (
              <EventCard
                key={ev.id}
                event={ev}
                index={idx}
                isRegistered={registeredIds.includes(ev.id)}
                onExplore={setSelectedEvent}
                onRegister={(item) => setRegModalEvent(item)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Streak System Integration */}
      <section className="py-14 border-t border-white/5 bg-[#070b1d]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StreakSystem />
        </div>
      </section>

      {/* Event Detail Modal */}
      <Modal
        isOpen={Boolean(selectedEvent)}
        onClose={() => setSelectedEvent(null)}
        title={selectedEvent?.title}
        badge={selectedEvent?.category}
        subtitle={selectedEvent ? `${selectedEvent.dateLabel} • ${selectedEvent.format}` : ''}
      >
        {selectedEvent && (
          <div className="space-y-5 text-sm text-slate-300">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-300">
                {selectedEvent.status}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-lavender-200">
                <Calendar className="h-3.5 w-3.5 text-electric-400" />
                {selectedEvent.dateLabel}
              </span>
            </div>

            <p className="leading-relaxed text-slate-200">{selectedEvent.description}</p>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                Eligibility &amp; Format
              </div>
              <p className="mt-1 text-white">{selectedEvent.eligibility}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {selectedEvent.focus.map((f) => (
                  <span key={f} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs">
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const ev = selectedEvent;
                setSelectedEvent(null);
                setRegModalEvent(ev);
              }}
              className="w-full rounded-full bg-gradient-to-r from-electric-500 to-violet-600 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              {registeredIds.includes(selectedEvent.id)
                ? 'Registered (Click to View / Re-register)'
                : 'Proceed to Registration'}
            </button>
          </div>
        )}
      </Modal>

      {/* Registration Modal */}
      <Modal
        isOpen={Boolean(regModalEvent)}
        onClose={() => setRegModalEvent(null)}
        title={`Register: ${regModalEvent?.title || ''}`}
        badge={regModalEvent?.status}
        subtitle={regModalEvent?.dateLabel}
      >
        {regModalEvent && (
          <form onSubmit={handleConfirmRegistration} className="space-y-4">
            <div className="flex items-center gap-2 rounded-xl border border-amber-400/25 bg-amber-500/10 p-3 text-xs text-amber-200">
              <Info className="h-4 w-4 shrink-0" />
              <span>Frontend demo registration — confirmation is stored in local page state.</span>
            </div>

            {registeredIds.includes(regModalEvent.id) && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-3 text-xs font-semibold text-emerald-200">
                <CheckCircle2 className="h-4 w-4" />
                <span>You have already logged a demo registration for this event.</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-2.5 text-sm text-white focus:border-electric-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-white/15 bg-[#060a1c] px-4 py-2.5 text-sm text-white focus:border-electric-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-gradient-to-r from-electric-500 to-violet-600 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              Confirm Demo Registration
            </button>
          </form>
        )}
      </Modal>

      <CTASection onPrimaryClick={() => onOpenJoin?.('student', 'Competitions & Fluency Cohorts')} />
    </div>
  );
}
