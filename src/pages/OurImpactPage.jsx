import React from 'react';
import { Award, Building2, Globe, Sparkles, ShieldCheck, Layers } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import StatisticCard from '../components/StatisticCard';
import TestimonialCard from '../components/TestimonialCard';
import CTASection from '../components/CTASection';
import {
  PUBLISHED_STATS,
  COMMITTEE_DIVISIONS,
  GOVERNANCE_PRIVILEGES,
  ANNOUNCEMENTS,
} from '../data/interactupData';

const IMPACT_STORIES = [
  {
    badge: 'Stage Anxiety Breakthrough',
    title: '300+ Builders Conquering Stage Fear',
    quote:
      'Pairing supportive peer-led Connect Circles with 30-second Speaker Booth drills and Turncoat debates has helped over 300 students move from hesitation to confident stage presence.',
    context: 'Published Milestone • May 2026 Community Update',
  },
  {
    badge: 'Analytical Execution',
    title: '400+ Business Casing Outlines Solved',
    quote:
      'Through Signal, Mind Nutrients peer batches, and collaborative case leagues, community cohorts have structured and solved over 400 real-world business casing outlines.',
    context: 'Published Milestone • InteractUp Case & Strategy Ecosystem',
  },
  {
    badge: 'Pan-India Field Footprint',
    title: '45+ Cities & Campus Chapters',
    quote:
      'Multidisciplinary student observers across Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, and Tier-2/3 hubs execute mystery audits, fixed asset audits, stock audits, and campus activations.',
    context: 'Published Footprint • Live Projects & Official Chapters',
  },
];

export default function OurImpactPage({ onOpenJoin }) {
  return (
    <div className="pt-12">
      {/* Visual Statistics */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Verified Platform Footprint"
            icon={Globe}
            title="Our Community"
            highlight="Impact & Reach"
            description="Every metric below is grounded directly in InteractUp's published ecosystem figures—without fabricated claims or invented partnerships."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PUBLISHED_STATS.map((stat, idx) => (
              <StatisticCard key={stat.id} stat={stat} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Campus Presence & Immersion */}
      <section className="py-16 border-t border-white/5 bg-[#070b1d]/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-lavender-300/25 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-lavender-200">
                <Building2 className="h-3.5 w-3.5 text-electric-400" />
                <span>Campus Presence &amp; Immersions</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                45+ Campuses &amp; <span className="nexus-gradient-text">New Delhi Immersion</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                InteractUp partners with academic institutions across Management, Engineering, Law, Medical, Commerce, and Liberal Arts to run official campus chapters, R&amp;D skill workflows, and multi-day University Immersion Programs (2–7 days) centered in New Delhi.
              </p>
            </div>

            <div className="lg:col-span-6 grid gap-4 sm:grid-cols-2">
              {[
                { label: 'Campus Reach', value: '45+ Chapters', sub: 'Across metros & Tier-2/3 hubs' },
                { label: 'Corporate Network', value: '200+ Orgs', sub: '400+ working professionals connected' },
                { label: 'Immersion Format', value: '2–7 Days', sub: 'Applied simulation & 360° debriefs' },
                { label: 'Global Exchanges', value: 'Monthly Meets', sub: 'InteractUp International delegates' },
              ].map((card) => (
                <div key={card.label} className="glass-panel rounded-2xl p-5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                    {card.label}
                  </div>
                  <div className="mt-1 font-display text-2xl font-extrabold text-white">
                    {card.value}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">{card.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stories / Community Activities */}
      <section className="py-16 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="National Showcases & Activities"
            icon={Sparkles}
            title="Verified Community"
            highlight="Milestones"
            description="Highlights drawn directly from InteractUp's published showcases, casing counts, and live project tracks."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {IMPACT_STORIES.map((story, idx) => (
              <TestimonialCard key={story.title} {...story} index={idx} />
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {ANNOUNCEMENTS.map((ann) => (
              <div key={ann.id} className="glass-panel-light rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-semibold text-electric-400">{ann.badge}</span>
                  <span className="text-slate-400">{ann.date}</span>
                </div>
                <h3 className="font-display text-base font-bold text-white">{ann.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{ann.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team & Governance Showcase */}
      <section className="py-16 border-t border-white/5 bg-[#070b1d]/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership & Accountability"
            icon={Award}
            title="National Core Committee"
            highlight="& Career Vault"
            description="Structured student and alumni governance driving operational tenures, selection challenges, and long-term executive privileges."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMMITTEE_DIVISIONS.map((div) => (
              <div key={div.role} className="glass-panel rounded-3xl p-6">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-electric-400">
                  {div.scope}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{div.role}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{div.focus}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 glass-panel rounded-3xl p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lavender-300 mb-4">
              <ShieldCheck className="h-4 w-4 text-electric-400" />
              <span>Executive &amp; Volunteer Privilege Charter</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GOVERNANCE_PRIVILEGES.map((p) => (
                <div key={p.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <span className="text-[11px] font-semibold text-electric-400">{p.status}</span>
                  <h4 className="mt-1 font-display text-base font-bold text-white">{p.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Join the Movement"
        title="Bring InteractUp to Your Campus or Cohort"
        primaryLabel="Open Application Portal"
        onPrimaryClick={() => onOpenJoin?.('college', 'Campus Partnership / Impact')}
      />
    </div>
  );
}
