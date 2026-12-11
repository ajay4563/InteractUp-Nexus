import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  Target,
  Eye,
  Layers,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  Users,
  Mic,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import FeatureCard from '../components/FeatureCard';
import CTASection from '../components/CTASection';
import { NexusIllustration } from '../components/GalleryArtwork';
import { PUBLIC_SPEAKING_FAQS, WORK_PROMISE_PATHWAYS } from '../data/interactupData';

const OBJECTIVES = [
  {
    icon: Mic,
    badge: '01 • Stage Confidence',
    title: 'Eliminate Stage Fear at Zero Cost',
    description:
      'Provide a 100% free global speaking and debate arena where hesitant learners transform into composed communicators.',
  },
  {
    icon: Layers,
    badge: '02 • Execution Bridge',
    title: 'Bridge Academia & Real-World Execution',
    description:
      'Replace passive theory with pan-India live audits, market research, case outlines, and multidisciplinary teamwork.',
  },
  {
    icon: Users,
    badge: '03 • Zero-Ego Circles',
    title: 'Unite All Streams & Disciplines',
    description:
      'Connect Engineering, Medical, Law, Management, Commerce, and Arts & Sciences builders alongside working professionals.',
  },
];

const APPROACH_STAGES = [
  {
    step: 'Stage 01',
    title: 'Applied Simulation',
    detail: 'Impromptu 30s booth drills, live market challenges, Turncoat debates, and strategic mind games.',
  },
  {
    step: 'Stage 02',
    title: 'Facilitated Debrief',
    detail: 'Immediate constructive pacing, filler-word, and logic feedback from mentors and peers.',
  },
  {
    step: 'Stage 03',
    title: '360° Observation',
    detail: 'Structured behavioral tracking across leadership, collaboration, and composure under pressure.',
  },
  {
    step: 'Stage 04',
    title: 'Real-World Deployment',
    detail: 'Transitioning skills into Pan-India live audits, Mind Nutrients batches, and startup launches.',
  },
];

export default function AboutPage({ onOpenJoin }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="pt-10">
      {/* Editorial Intro */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className="lg:col-span-7 space-y-5"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-lavender-300/25 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-lavender-200">
                <Sparkles className="h-3.5 w-3.5 text-electric-400" />
                <span>About InteractUp</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
                A Free Global Ecosystem for{' '}
                <span className="nexus-gradient-text">Voice, Leadership &amp; Execution</span>
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                InteractUp is a youth-driven national NGO and experiential learning network built to help students across every academic discipline, working professionals, and early-stage founders conquer stage anxiety, build fluency, and execute real-world industry projects.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-slate-400">
                Guided by our core ethos—<span className="text-white font-semibold">&ldquo;You Don&apos;t Have to Be Great to Start, But You Have to Start to Be Great&rdquo;</span>—we ensure every essential speaking circle, debate table, and mentorship track stays 100% accessible.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="lg:col-span-5 glass-panel rounded-[2rem] p-5"
            >
              <NexusIllustration variant="stage" className="rounded-2xl" />
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-xl bg-white/[0.03] p-3 border border-white/10">
                  <div className="font-display text-lg font-extrabold text-white">6,000+</div>
                  <div className="text-[11px] text-slate-400">Members</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] p-3 border border-white/10">
                  <div className="font-display text-lg font-extrabold text-electric-400">45+</div>
                  <div className="text-[11px] text-slate-400">Campuses</div>
                </div>
                <div className="rounded-xl bg-white/[0.03] p-3 border border-white/10">
                  <div className="font-display text-lg font-extrabold text-lavender-200">13+</div>
                  <div className="text-[11px] text-slate-400">Ecosystems</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-14 border-t border-white/5 bg-[#070b1d]/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-6 md:grid-cols-2">
          <FeatureCard
            icon={Target}
            badge="Mission"
            title="Democratize Confidence & Real-World Execution"
            description="To bridge the gap between classroom theory and practical industry readiness through free public speaking arenas, peer-led circles, case sprints, and pan-India live projects across every stream."
            bullets={[
              'Zero-cost speaking & leadership access for all disciplines',
              'Safe, zero-ego Connect Circles to beat stress & isolation',
              'Structured soft-skill + hard-skill progression ladders',
            ]}
          />
          <FeatureCard
            icon={Eye}
            badge="Vision"
            title="Cultivate Future-Ready Global Builders"
            description="To empower a worldwide network of articulate leaders, ethical operators, and multidisciplinary founders connected across 45+ campus chapters, corporate circles, and international delegations."
            bullets={[
              'Campus-to-corporate readiness via live industry assignments',
              'Cross-border youth dialogue via InteractUp International',
              'Long-term community accountability and executive stewardship',
            ]}
          />
        </div>
      </section>

      {/* Community Objectives */}
      <section className="py-16 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Community Objectives"
            icon={Compass}
            title="Why InteractUp"
            highlight="Exists"
            description="Three foundational pillars power every session, live project, and campus partnership."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {OBJECTIVES.map((obj, idx) => (
              <FeatureCard key={obj.title} {...obj} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach (4-Stage Experiential Learning) */}
      <section className="py-16 border-t border-white/5 bg-[#070b1d]/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Experiential Methodology"
            icon={Layers}
            title="Our 4-Stage"
            highlight="Learning Approach"
            description="Adapted across our University Immersion Programs and weekly peer cohorts so growth is measurable, not abstract."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STAGES.map((item) => (
              <div key={item.step} className="glass-panel rounded-3xl p-6">
                <span className="text-xs font-bold uppercase tracking-widest text-electric-400">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Benefits */}
      <section className="py-16 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Platform Benefits"
            icon={ShieldCheck}
            title="What Members Unlock"
            highlight="Across Pathways"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {WORK_PROMISE_PATHWAYS.map((p, idx) => (
              <FeatureCard
                key={p.id}
                badge={p.badge}
                title={p.title}
                description={p.summary}
                bullets={p.bullets}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Public Speaking FAQ */}
      <section className="py-16 border-t border-white/5 bg-[#070b1d]/40">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Public Speaking Guide & FAQ"
            icon={Mic}
            title="Frequently Asked"
            highlight="Questions"
          />

          <div className="mt-10 space-y-3">
            {PUBLIC_SPEAKING_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question} className="glass-panel rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-electric-400 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-5 pb-5 pt-3 text-sm leading-relaxed text-slate-300">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection onPrimaryClick={() => onOpenJoin?.('student', 'InteractUp Membership')} />
    </div>
  );
}
