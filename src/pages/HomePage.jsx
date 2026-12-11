import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  GraduationCap,
  Briefcase,
  Rocket,
  Trophy,
  Building2,
  MapPin,
  ArrowRight,
  ChevronDown,
  Brain,
  ShieldCheck,
  Bell,
  Mail,
  CheckCircle2,
  Compass,
  Image as ImageIcon,
  Award,
} from 'lucide-react';
import HeroSection from '../components/HeroSection';
import SectionHeading from '../components/SectionHeading';
import StatisticCard from '../components/StatisticCard';
import FeatureCard from '../components/FeatureCard';
import EventCard from '../components/EventCard';
import InitiativeCard from '../components/InitiativeCard';
import SpeakerBooth from '../components/SpeakerBooth';
import StreakSystem from '../components/StreakSystem';
import LinkedInBuilder from '../components/LinkedInBuilder';
import QuizComponent from '../components/QuizComponent';
import StartupLaunchpad from '../components/StartupLaunchpad';
import ApplicationPortal from '../components/ApplicationPortal';
import CTASection from '../components/CTASection';
import Modal from '../components/Modal';
import { NexusIllustration } from '../components/GalleryArtwork';
import {
  PUBLISHED_STATS,
  WORK_PROMISE_PATHWAYS,
  EVENTS,
  LIVE_PROJECTS,
  INITIATIVES,
  INITIATIVE_CATEGORIES,
  COLLEGE_BENEFITS,
  GALLERY_ITEMS,
  ANNOUNCEMENTS,
  COMMITTEE_DIVISIONS,
  GOVERNANCE_PRIVILEGES,
} from '../data/interactupData';

const PATHWAY_ICONS = [GraduationCap, Briefcase, Rocket];

const SECTION_JUMP = [
  { label: 'Work Promise', href: '#work-promise' },
  { label: 'Competitions', href: '#active-competitions' },
  { label: 'Live Projects', href: '#live-projects' },
  { label: 'Initiatives', href: '#initiatives-showcase' },
  { label: 'Speaker Booth', href: '#speaker-booth' },
  { label: 'Streak Ladder', href: '#streak-arena' },
  { label: 'LinkedIn Lab', href: '#linkedin-builder' },
  { label: 'Circle Quiz', href: '#circle-quiz' },
  { label: 'Apply Free', href: '#application-portal' },
];

export default function HomePage({ onOpenJoin }) {
  const [selectedLiveProject, setSelectedLiveProject] = useState(LIVE_PROJECTS[0]);
  const [initiativeCategory, setInitiativeCategory] = useState('All Initiatives');
  const [showAllInitiatives, setShowAllInitiatives] = useState(false);
  const [activeBenefitIdx, setActiveBenefitIdx] = useState(0);
  const [galleryCategory, setGalleryCategory] = useState('All Archive');
  const [activeModalItem, setActiveModalItem] = useState(null);
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [showAllPrivileges, setShowAllPrivileges] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);

  const filteredInitiatives =
    initiativeCategory === 'All Initiatives'
      ? INITIATIVES
      : INITIATIVES.filter((item) => item.category === initiativeCategory);

  const visibleInitiatives = showAllInitiatives
    ? filteredInitiatives
    : filteredInitiatives.slice(0, 6);

  const filteredGallery =
    galleryCategory === 'All Archive'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === galleryCategory);

  const handleRegisterEvent = (ev) => {
    setRegisteredEvents((prev) =>
      prev.includes(ev.id) ? prev : [...prev, ev.id]
    );
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSaved(true);
    setNewsletterEmail('');
  };

  const scrollToSection = (id) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative">
      {/* 3-8: Hero Section (Headline, Intro, Animated BG, Primary/Secondary CTAs, Highlights) */}
      <HeroSection onFindCircleClick={() => scrollToSection('#circle-quiz')} />

      {/* Section Quick-Jump Bar to prevent crowding and improve navigation */}
      <div className="border-y border-white/10 bg-[#070b1f]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8 no-scrollbar">
          <span className="shrink-0 text-[11px] font-bold uppercase tracking-widest text-lavender-300 mr-2">
            Explore Sections:
          </span>
          {SECTION_JUMP.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 text-xs font-medium text-slate-300 transition hover:border-electric-400/50 hover:bg-electric-500/15 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>

      {/* 9: Community Statistics */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Published Community Scale"
            icon={Sparkles}
            title="Real Reach Across"
            highlight="Campuses & Cities"
            description="Every figure below reflects InteractUp's published community footprint—connecting students, working professionals, and builders across India and globally."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PUBLISHED_STATS.map((stat, idx) => (
              <StatisticCard key={stat.id} stat={stat} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 10 & 11: Our Work Promise + Student, Professional & Startup Pathways */}
      <section id="work-promise" className="py-16 sm:py-20 border-t border-white/5 bg-[#070b1d]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Work Promise • Development & Happiness"
            icon={Compass}
            title="Dedicated Pathways for"
            highlight="Every Stage of Growth"
            description="Whether you are discovering your voice on campus, accelerating a corporate career, or validating an early-stage startup—InteractUp equips you with practical execution."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {WORK_PROMISE_PATHWAYS.map((pathway, idx) => {
              const Icon = PATHWAY_ICONS[idx % PATHWAY_ICONS.length];
              return (
                <FeatureCard
                  key={pathway.id}
                  icon={Icon}
                  badge={pathway.badge}
                  title={pathway.title}
                  description={pathway.summary}
                  bullets={pathway.bullets}
                  index={idx}
                  footer={
                    <Link
                      to={pathway.route}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-electric-400 hover:text-white transition"
                    >
                      <span>{pathway.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  }
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* 12: Active Competitions */}
      <section id="active-competitions" className="py-16 sm:py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Competitions & Arenas"
              icon={Trophy}
              title="Active"
              highlight="Competitions & Showcases"
              description="Step into national hackathons, Turncoat debate battles, fluency batches, and critical-thinking leagues."
            />
            <Link
              to="/events"
              className="shrink-0 inline-flex items-center gap-2 rounded-full border border-lavender-300/25 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white hover:border-electric-400/50 transition"
            >
              <span>View All Events</span>
              <ArrowRight className="h-4 w-4 text-electric-400" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {EVENTS.slice(0, 3).map((event, idx) => (
              <EventCard
                key={event.id}
                event={event}
                index={idx}
                isRegistered={registeredEvents.includes(event.id)}
                onRegister={handleRegisterEvent}
                onExplore={(ev) => setActiveModalItem({ type: 'event', data: ev })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 13: Live Projects Showcase */}
      <section id="live-projects" className="py-16 sm:py-20 border-t border-white/5 bg-[#070b1d]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Pan-India Reach • 45+ Cities"
              icon={Briefcase}
              title="Hands-On Live Projects"
              highlight="Beyond Textbooks"
              description="Our vetted pan-India cohorts of multidisciplinary student leaders across all branches execute structured on-ground industry audits and youth research."
            />
            <Link
              to="/live-projects"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric-500/25 to-violet-600/25 border border-lavender-300/25 px-5 py-2.5 text-sm font-semibold text-white hover:from-electric-500 hover:to-violet-600 transition"
            >
              <span>Explore Live Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 items-start">
            {/* Left Interactive Track Selector */}
            <div className="lg:col-span-5 space-y-2.5">
              {LIVE_PROJECTS.map((proj) => {
                const active = selectedLiveProject.id === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setSelectedLiveProject(proj)}
                    className={`w-full rounded-2xl border p-4 text-left transition cursor-pointer ${
                      active
                        ? 'border-electric-400/60 bg-gradient-to-r from-electric-500/20 to-violet-600/20 shadow-lg'
                        : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-base font-bold text-white">{proj.title}</span>
                      <span className="text-[11px] font-semibold text-electric-400">{proj.status}</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{proj.shortDesc}</p>
                  </button>
                );
              })}
            </div>

            {/* Right Selected Preview Card */}
            <div className="lg:col-span-7 glass-panel rounded-[2rem] p-6 sm:p-8">
              <div className="grid gap-6 md:grid-cols-12 items-center">
                <div className="md:col-span-7 space-y-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                    {selectedLiveProject.status}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                    {selectedLiveProject.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {selectedLiveProject.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedLiveProject.cities.map((city) => (
                      <span
                        key={city}
                        className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-lavender-200"
                      >
                        <MapPin className="h-3 w-3 text-electric-400" />
                        {city}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-5">
                  <NexusIllustration variant="pan-india" className="rounded-2xl border border-white/10" />
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="text-xs font-semibold uppercase tracking-wider text-lavender-300 mb-2.5">
                  Execution Deliverables
                </div>
                <div className="grid gap-2 sm:grid-cols-3">
                  {selectedLiveProject.deliverables.map((del) => (
                    <div
                      key={del}
                      className="rounded-xl border border-white/10 bg-white/[0.02] p-3 text-xs text-slate-300"
                    >
                      {del}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14: Initiatives Showcase (13+ Ecosystems) */}
      <section id="initiatives-showcase" className="py-16 sm:py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="13+ Specialized Ecosystems"
            icon={Sparkles}
            title="Everything"
            highlight="Under One Roof"
            description="From conquering stage fear and financial valuation to live industry projects and global exchanges—filter our 13 initiatives by track."
          />

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {INITIATIVE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setInitiativeCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                  initiativeCategory === cat
                    ? 'border-electric-400/60 bg-gradient-to-r from-electric-500/25 to-violet-600/25 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleInitiatives.map((init, idx) => (
              <InitiativeCard
                key={init.id}
                initiative={init}
                index={idx}
                onExplore={(item) => setActiveModalItem({ type: 'initiative', data: item })}
              />
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {filteredInitiatives.length > 6 && (
              <button
                type="button"
                onClick={() => setShowAllInitiatives((p) => !p)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-2.5 text-sm font-semibold text-white hover:bg-white/[0.08] cursor-pointer"
              >
                <span>{showAllInitiatives ? 'Show Fewer Initiatives' : `Show All ${filteredInitiatives.length} Initiatives`}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showAllInitiatives ? 'rotate-180' : ''}`} />
              </button>
            )}
            <Link
              to="/initiatives"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric-500 to-violet-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25"
            >
              <span>Open Initiatives Explorer</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 15: College Partnerships Section */}
      <section id="college-partnerships" className="py-16 sm:py-20 border-t border-white/5 bg-[#070b1d]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-lavender-300/25 bg-violet-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-widest text-lavender-200">
                <Building2 className="h-3.5 w-3.5 text-electric-400" />
                <span>College &amp; University Partnerships</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                Launch an Official <span className="nexus-gradient-text">InteractUp College Chapter</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                Partner with our National Committees to bring verified campus visibility, student-support R&amp;D, live industry projects, curated internships, and international delegation pathways directly to students across every academic stream.
              </p>

              {/* University Immersion Spotlight */}
              <div className="rounded-2xl border border-electric-400/25 bg-gradient-to-br from-electric-500/15 to-violet-600/15 p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-electric-400">
                  Flagship University Immersion Program
                </div>
                <div className="mt-1 font-display text-lg font-bold text-white">
                  New Delhi Edition (2–7 Day Cohorts)
                </div>
                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                  4-stage experiential learning cycle: Applied Simulation, Facilitated Debrief, 360° Observation &amp; Faculty Insights.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenJoin?.('college', 'Official Campus Chapter')}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electric-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-lg cursor-pointer"
              >
                <span>Request Partner Chapter Details</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* 7 Interactive Benefit Cards */}
            <div className="lg:col-span-7 glass-panel rounded-[2rem] p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                    Benefits That You Cannot Ignore
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">
                    7 Chapter Unlocks for Partner Campuses
                  </h3>
                </div>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-bold text-lavender-200">
                  {COLLEGE_BENEFITS[activeBenefitIdx].step}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {COLLEGE_BENEFITS.map((b, i) => (
                  <button
                    key={b.step}
                    type="button"
                    onClick={() => setActiveBenefitIdx(i)}
                    className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer ${
                      activeBenefitIdx === i
                        ? 'border-electric-400/60 bg-electric-500/20 text-white'
                        : 'border-white/10 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    <div className="text-[10px] text-lavender-300">{b.step}</div>
                    <div className="truncate">{b.title}</div>
                  </button>
                ))}
              </div>

              <motion.div
                key={activeBenefitIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border border-lavender-300/20 bg-[#080d22]/85 p-6"
              >
                <span className="inline-block rounded-full bg-violet-500/15 px-3 py-1 text-xs font-semibold text-lavender-200 border border-lavender-300/20">
                  {COLLEGE_BENEFITS[activeBenefitIdx].tag}
                </span>
                <h4 className="mt-3 font-display text-2xl font-bold text-white">
                  {COLLEGE_BENEFITS[activeBenefitIdx].title}
                </h4>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-300">
                  {COLLEGE_BENEFITS[activeBenefitIdx].description}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 16: 30-Second Speaker Booth */}
      <section id="speaker-booth" className="py-16 sm:py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Stage Anxiety Annihilator"
            icon={Sparkles}
            title="The 30-Second"
            highlight="Speaker Booth"
            description="Ditch speech jitters. Start the challenge, draw a spontaneous topic, speak for 30 seconds, and review your simulated confidence scorecard."
          />
          <div className="mt-10">
            <SpeakerBooth />
          </div>
        </div>
      </section>

      {/* 17: Live Experience Gallery */}
      <section id="experience-gallery" className="py-16 sm:py-20 border-t border-white/5 bg-[#070b1d]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Community Live Archive"
            icon={ImageIcon}
            title="The Live"
            highlight="Experience Gallery"
            description="Glimpses of InteractUp masterclasses, mock presses, debate battles, New Delhi immersions, and offline city chapters."
          />

          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {['All Archive', 'Leader Talks', 'Debates & Battles', 'Reels & Clips', 'Workshops & Meetups'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setGalleryCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold border transition cursor-pointer ${
                  galleryCategory === cat
                    ? 'border-electric-400/60 bg-electric-500/20 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveModalItem({ type: 'gallery', data: item })}
                className="group glass-panel overflow-hidden rounded-3xl text-left transition hover:-translate-y-1 hover:border-lavender-300/40 cursor-pointer"
              >
                <div className={`relative h-44 bg-gradient-to-br ${item.palette} p-5 flex flex-col justify-between`}>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#050816]/70 border border-white/15 px-3 py-1 text-[11px] font-semibold text-white">
                      {item.category}
                    </span>
                    <span className="text-[11px] font-semibold text-lavender-200">{item.tag}</span>
                  </div>
                  <div className="font-display text-lg font-bold text-white leading-snug">
                    {item.metric}
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-display text-lg font-bold text-white group-hover:text-electric-400 transition">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-400">{item.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 18: Certificate Streak System */}
      <section id="streak-arena" className="py-16 sm:py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StreakSystem />
        </div>
      </section>

      {/* 19: LinkedIn Portfolio Builder */}
      <section id="linkedin-builder" className="py-16 sm:py-20 border-t border-white/5 bg-[#070b1d]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LinkedInBuilder />
        </div>
      </section>

      {/* 20: Find Your Perfect Circle Quiz */}
      <section id="circle-quiz" className="py-16 sm:py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <QuizComponent onJoinCircle={(circle) => onOpenJoin?.('student', circle)} />
        </div>
      </section>

      {/* 21: Announcements and Newsletters */}
      <section id="announcements" className="py-16 sm:py-20 border-t border-white/5 bg-[#070b1d]/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Live Hub Console"
            icon={Bell}
            title="Announcements &"
            highlight="Newsletters"
            description="Stay updated with published community milestones, open Mon/Wed fluency slots, and city chapter meetups."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {ANNOUNCEMENTS.map((ann) => (
              <div key={ann.id} className="glass-panel rounded-3xl p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-electric-400/30 bg-electric-500/10 px-3 py-1 text-[11px] font-semibold text-electric-400">
                      {ann.badge}
                    </span>
                    <span className="text-xs font-medium text-slate-400">{ann.date}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white leading-snug">
                    {ann.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{ann.body}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenJoin?.('student', ann.title)}
                  className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-lavender-200 hover:text-white transition cursor-pointer"
                >
                  <span>{ann.cta}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Newsletter Capture */}
          <div className="mt-8 glass-panel-light rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-electric-400">
                <Mail className="h-3.5 w-3.5" />
                <span>Community Dispatch</span>
              </div>
              <h4 className="mt-1 font-display text-xl font-bold text-white">
                Get Weekly Debate Prompts &amp; Live Project Alerts
              </h4>
            </div>

            {newsletterSaved ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-200">
                <CheckCircle2 className="h-4 w-4" />
                <span>Subscribed (Frontend Demo Confirmation)</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex w-full md:w-auto flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full sm:w-72 rounded-full border border-white/15 bg-[#050816] px-5 py-3 text-sm text-white placeholder:text-slate-500 focus:border-electric-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-full bg-gradient-to-r from-electric-500 to-violet-600 px-6 py-3 text-sm font-semibold text-white cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 22: National Core Committee Showcase */}
      <section id="core-committee" className="py-16 sm:py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership & Governance"
            icon={Award}
            title="National Core Committee"
            highlight="& Executive Charter"
            description="Recognizing the student leaders, campus chapter directors, and alumni governance teams steering InteractUp across operational tenures."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COMMITTEE_DIVISIONS.map((div) => (
              <div key={div.role} className="glass-panel rounded-3xl p-6">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-electric-400">
                  {div.scope}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-white">{div.role}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">{div.focus}</p>
              </div>
            ))}
          </div>

          {/* Collapsible Career Vault & Executive Privileges */}
          <div className="mt-8 glass-panel rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lavender-300">
                  <ShieldCheck className="h-4 w-4 text-electric-400" />
                  <span>Executive &amp; Volunteer Privilege Charter</span>
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  Career Vault &amp; Tenure Endowments
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAllPrivileges((p) => !p)}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10 cursor-pointer"
              >
                <span>{showAllPrivileges ? 'Collapse Charter' : 'Inspect All 6 Privileges'}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showAllPrivileges ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {(showAllPrivileges ? GOVERNANCE_PRIVILEGES : GOVERNANCE_PRIVILEGES.slice(0, 3)).map((priv) => (
                <div key={priv.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                  <span className="text-[11px] font-semibold text-electric-400">{priv.status}</span>
                  <h4 className="mt-1 font-display text-base font-bold text-white">{priv.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{priv.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 23: Startup Launchpad */}
      <section id="startup-launchpad" className="py-16 sm:py-20 border-t border-white/5 bg-[#070b1d]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StartupLaunchpad />
        </div>
      </section>

      {/* 24: Mind Nutrients Section */}
      <section id="mind-nutrients" className="py-16 sm:py-20 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-[2rem] p-6 sm:p-10 grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-lavender-300/25 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-lavender-200">
                <Brain className="h-3.5 w-3.5 text-electric-400" />
                <span>Peer Intellectual Hub</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                Mind <span className="nexus-gradient-text">Nutrients</span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                Weekly invite-only peer-learning batches where groups of 6–7 student builders across disciplines pick complex modern topics—AI workflows, financial valuation, policy &amp; law, healthcare/tech systems, and business strategy—to study independently and teach in 10 minutes.
              </p>

              <div className="grid gap-3 sm:grid-cols-3 pt-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-xs text-slate-200">
                  Refines rapid thought structuring under strict 10-minute timers.
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-xs text-slate-200">
                  Accelerates upskilling by teaching peers what you master.
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 text-xs text-slate-200">
                  Builds lasting, zero-jealousy multidisciplinary networks.
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl border border-lavender-300/20 bg-[#080d22]/90 p-6 space-y-4">
              <span className="inline-block rounded-full bg-electric-500/15 border border-electric-400/30 px-3 py-1 text-xs font-semibold text-electric-400">
                Invite-Only Peer Circle
              </span>
              <h3 className="font-display text-xl font-bold text-white">
                Apply to Invite-Only Batch
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                To preserve high-quality sharing, Mind Nutrients batches are capped at 6–7 builders. Apply through the weekend active showcase to unlock your invite badge.
              </p>
              <button
                type="button"
                onClick={() => onOpenJoin?.('mind', 'Mind Nutrients Invite-Only Batch')}
                className="w-full rounded-full bg-gradient-to-r from-electric-500 to-violet-600 py-3 text-sm font-semibold text-white shadow-lg cursor-pointer"
              >
                Apply for Invite Allocation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 25: Centralized Application Portal */}
      <section id="application-portal" className="py-16 sm:py-20 border-t border-white/5 bg-[#070b1d]/50">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Centralized Application Portal"
            icon={Sparkles}
            title="Start Your Journey"
            highlight="In 60 Seconds"
            description="Access free student circles, launch an official campus chapter, or collaborate on Pan-India live audits and youth research."
          />

          <div className="mt-10 glass-panel rounded-[2rem] p-6 sm:p-10">
            <ApplicationPortal />
          </div>
        </div>
      </section>

      {/* 26: Final CTA */}
      <CTASection onPrimaryClick={() => onOpenJoin?.('student', 'InteractUp Community Membership')} />

      {/* Shared Detail Modal for Events, Initiatives, and Gallery */}
      <Modal
        isOpen={Boolean(activeModalItem)}
        onClose={() => setActiveModalItem(null)}
        title={activeModalItem?.data?.title || activeModalItem?.data?.name}
        badge={
          activeModalItem?.type === 'event'
            ? activeModalItem.data.category
            : activeModalItem?.type === 'initiative'
              ? activeModalItem.data.category
              : activeModalItem?.data?.category
        }
        subtitle={
          activeModalItem?.type === 'event'
            ? `${activeModalItem.data.dateLabel} • ${activeModalItem.data.format}`
            : activeModalItem?.type === 'initiative'
              ? `${activeModalItem.data.cadence} • ${activeModalItem.data.access}`
              : activeModalItem?.data?.tag
        }
      >
        {activeModalItem?.type === 'event' && (
          <div className="space-y-4 text-sm text-slate-300">
            <p>{activeModalItem.data.description}</p>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                Eligibility &amp; Soft Skill Focus
              </div>
              <p className="mt-1 text-white">{activeModalItem.data.eligibility}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {activeModalItem.data.focus.map((f) => (
                  <span key={f} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs">
                    {f}
                  </span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                handleRegisterEvent(activeModalItem.data);
                setActiveModalItem(null);
              }}
              className="w-full rounded-full bg-gradient-to-r from-electric-500 to-violet-600 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              {registeredEvents.includes(activeModalItem.data.id)
                ? 'Already Registered (Demo)'
                : 'Register for Event (Frontend Demo)'}
            </button>
          </div>
        )}

        {activeModalItem?.type === 'initiative' && (
          <div className="space-y-4 text-sm text-slate-300">
            <p>{activeModalItem.data.description}</p>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-lavender-300">
                Key Initiative Highlights
              </div>
              {activeModalItem.data.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2 text-slate-200">
                  <CheckCircle2 className="h-4 w-4 text-electric-400 shrink-0" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                const name = activeModalItem.data.name;
                setActiveModalItem(null);
                onOpenJoin?.('student', name);
              }}
              className="w-full rounded-full bg-gradient-to-r from-electric-500 to-violet-600 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              Join {activeModalItem.data.name}
            </button>
          </div>
        )}

        {activeModalItem?.type === 'gallery' && (
          <div className="space-y-4 text-sm text-slate-300">
            <NexusIllustration variant="stage" className="rounded-2xl border border-white/10" />
            <p className="text-white font-medium">{activeModalItem.data.subtitle}</p>
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-xs">
              <span className="text-slate-400">Archive Highlight</span>
              <span className="font-semibold text-electric-400">{activeModalItem.data.metric}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
