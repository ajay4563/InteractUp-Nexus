import React, { useState, useMemo } from 'react';
import { Search, Sparkles, CheckCircle2, Layers } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import InitiativeCard from '../components/InitiativeCard';
import Modal from '../components/Modal';
import CTASection from '../components/CTASection';
import { INITIATIVES, INITIATIVE_CATEGORIES } from '../data/interactupData';

export default function InitiativesPage({ onOpenJoin }) {
  const [category, setCategory] = useState('All Initiatives');
  const [query, setQuery] = useState('');
  const [selectedInitiative, setSelectedInitiative] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INITIATIVES.filter((item) => {
      const catMatch = category === 'All Initiatives' || item.category === category;
      const textMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query]);

  return (
    <div className="pt-12">
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="13 Specialized Ecosystems"
            icon={Layers}
            title="InteractUp"
            highlight="Initiatives Explorer"
            description="Every specialized community, speaking cohort, audit squad, startup syndicate, and global exchange under one roof."
          />

          {/* Filter & Search Bar */}
          <div className="mt-10 glass-panel rounded-3xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {INITIATIVE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold border transition cursor-pointer ${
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
                placeholder="Search 13 initiatives..."
                className="w-full rounded-full border border-white/15 bg-[#060a1c] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Count */}
          <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
            <span>
              Showing <strong className="text-white">{filtered.length}</strong> of {INITIATIVES.length} initiatives
            </span>
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('All Initiatives');
                }}
                className="text-electric-400 hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, idx) => (
                <InitiativeCard
                  key={item.id}
                  initiative={item}
                  index={idx}
                  onExplore={setSelectedInitiative}
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 glass-panel rounded-3xl p-10 text-center">
              <Sparkles className="mx-auto h-8 w-8 text-electric-400" />
              <h3 className="mt-3 font-display text-xl font-bold text-white">No Matching Initiatives</h3>
              <p className="mt-1 text-sm text-slate-400">Try clearing your search or selecting another category.</p>
            </div>
          )}
        </div>
      </section>

      <Modal
        isOpen={Boolean(selectedInitiative)}
        onClose={() => setSelectedInitiative(null)}
        title={selectedInitiative?.name}
        badge={selectedInitiative?.category}
        subtitle={selectedInitiative ? `${selectedInitiative.cadence} • ${selectedInitiative.access}` : ''}
      >
        {selectedInitiative && (
          <div className="space-y-5 text-sm text-slate-300">
            <p className="leading-relaxed text-slate-200">{selectedInitiative.description}</p>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                What You Experience Inside
              </div>
              {selectedInitiative.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2.5 text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                const name = selectedInitiative.name;
                setSelectedInitiative(null);
                onOpenJoin?.('student', name);
              }}
              className="w-full rounded-full bg-gradient-to-r from-electric-500 to-violet-600 py-3 text-sm font-semibold text-white shadow-lg cursor-pointer"
            >
              Join {selectedInitiative.name}
            </button>
          </div>
        )}
      </Modal>

      <CTASection onPrimaryClick={() => onOpenJoin?.('student', 'InteractUp Initiatives')} />
    </div>
  );
}
