import React, { useState } from 'react';
import { Briefcase, MapPin, CheckCircle2, Layers } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import Modal from '../components/Modal';
import CTASection from '../components/CTASection';
import { NexusIllustration } from '../components/GalleryArtwork';
import { LIVE_PROJECTS } from '../data/interactupData';

const EXECUTION_STEPS = [
  {
    step: '01',
    title: 'Scope & Rubric Design',
    desc: 'Custom checklists, mystery audit protocols, or research questionnaires aligned to corporate objectives.',
  },
  {
    step: '02',
    title: 'Multidisciplinary Cohort Deployment',
    desc: 'Trained student leaders across Engineering, Commerce, Law, and Management deployed across 45+ cities.',
  },
  {
    step: '03',
    title: 'Verified Field Execution',
    desc: 'Time-stamped store visits, asset tagging, warehouse stock counts, or primary campus research.',
  },
  {
    step: '04',
    title: 'Actionable Executive Synthesis',
    desc: 'Consolidated variance logs, CX scorecards, and youth sentiment insights delivered cleanly.',
  },
];

export default function LiveProjectsPage({ onOpenJoin }) {
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [previewProject, setPreviewProject] = useState(null);

  const cities = ['All Cities', 'Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'];

  const filteredProjects =
    selectedCity === 'All Cities'
      ? LIVE_PROJECTS
      : LIVE_PROJECTS.filter((p) => p.cities.includes(selectedCity));

  return (
    <div className="pt-12">
      {/* Storytelling Header */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-lavender-300/25 bg-violet-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-lavender-200">
                <Briefcase className="h-3.5 w-3.5 text-electric-400" />
                <span>Pan-India Reach • 45+ Cities</span>
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
                Hands-On <span className="nexus-gradient-text">Live Projects</span> Beyond Textbooks
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-slate-300">
                Bridging academics and real corporate execution—vetted pan-India cohorts of multidisciplinary student leaders execute mystery audits, fixed asset audits, stock audits, youth research, and campus activations.
              </p>
            </div>

            <div className="lg:col-span-5 glass-panel rounded-[2rem] p-5">
              <NexusIllustration variant="pan-india" className="rounded-2xl" />
            </div>
          </div>

          {/* City Filter */}
          <div className="mt-10 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 mr-2">
              <MapPin className="h-3.5 w-3.5 text-electric-400" />
              Filter by Footprint:
            </span>
            {cities.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCity(c)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                  selectedCity === c
                    ? 'border-electric-400/60 bg-electric-500/20 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          {/* 6 Live Project Cards */}
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((proj, idx) => (
              <ProjectCard
                key={proj.id}
                project={proj}
                index={idx}
                onPreview={setPreviewProject}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Execution Model */}
      <section className="py-16 border-t border-white/5 bg-[#070b1d]/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Operational Architecture"
            icon={Layers}
            title="How Pan-India"
            highlight="Execution Works"
            description="Every corporate collaboration or field audit follows a disciplined 4-step quality workflow."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXECUTION_STEPS.map((st) => (
              <div key={st.step} className="glass-panel rounded-3xl p-6">
                <div className="font-display text-2xl font-extrabold text-electric-400">{st.step}</div>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{st.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Project Preview Modal */}
      <Modal
        isOpen={Boolean(previewProject)}
        onClose={() => setPreviewProject(null)}
        title={previewProject?.title}
        badge={previewProject?.category}
        subtitle={previewProject?.status}
      >
        {previewProject && (
          <div className="space-y-5 text-sm text-slate-300">
            <p className="leading-relaxed text-slate-200">{previewProject.description}</p>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                Standard Deliverables
              </div>
              {previewProject.deliverables.map((d) => (
                <div key={d} className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>{d}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-lavender-300 mb-2">
                Deployment Cities &amp; Hubs
              </div>
              <div className="flex flex-wrap gap-2">
                {previewProject.cities.map((c) => (
                  <span key={c} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const title = previewProject.title;
                setPreviewProject(null);
                onOpenJoin?.('corporate', title);
              }}
              className="w-full rounded-full bg-gradient-to-r from-electric-500 to-violet-600 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              Inquire / Join {previewProject.title} Track
            </button>
          </div>
        )}
      </Modal>

      <CTASection
        eyebrow="Brand & Audit Collaborations"
        title="Deploy a Vetted Pan-India Cohort"
        description="Collaborate with InteractUp for mystery audits, stock verification, primary youth research, or 45+ campus activations."
        primaryLabel="Request Live Project Collaboration"
        onPrimaryClick={() => onOpenJoin?.('corporate', 'Corporate Live Project Collaboration')}
      />
    </div>
  );
}
