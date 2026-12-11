import React, { useState } from 'react';
import { Users, Compass, HeartHandshake, Briefcase, Rocket, Sparkles, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import FeatureCard from '../components/FeatureCard';
import QuizComponent from '../components/QuizComponent';
import StartupLaunchpad from '../components/StartupLaunchpad';
import LinkedInBuilder from '../components/LinkedInBuilder';
import CTASection from '../components/CTASection';

const COMMUNITY_CIRCLES = [
  {
    id: 'students',
    icon: Users,
    badge: 'Student Networking',
    title: 'Core Student & Fluency Circles',
    description:
      'Welcoming peer tables uniting Engineering, Medical, Law, Management, Commerce, and Arts & Sciences students to conquer stage fear and build lifelong friendships.',
    bullets: [
      'Weekly Fluency & Weekend Sessions (100% free)',
      'Connect Circle tables to beat isolation & exam stress',
      'Theatre Group, mock interviews & Turncoat debate nights',
    ],
  },
  {
    id: 'professionals',
    icon: Briefcase,
    badge: '400+ Working Professionals',
    title: 'InteractUp Professionals & Domain Circles',
    description:
      'Connect with 400+ working professionals from 200+ organizations across Engineering, Medical, Law, Management, Finance & Tech.',
    bullets: [
      'Zero-ego referrals & career transition clinics',
      'Saving & Investment Community for financial literacy',
      'Online & offline city chapter networking mixers (e.g., Bengaluru)',
    ],
  },
  {
    id: 'startups',
    icon: Rocket,
    badge: 'Startup Communities',
    title: 'Start-Up Group & Blueprint Syndicate',
    description:
      'Hands-on builder community where early-stage founders test MVPs, find multidisciplinary co-founders, and pitch at weekend arenas.',
    bullets: [
      'Weekly startup check-ins & roadblock teardowns',
      'Co-founder matching across tech, law, design & business',
      'Venture exposure, pitch arenas & international testing ground',
    ],
  },
];

const COMMUNITY_CATEGORIES = [
  { label: 'Public Speaking & Fluency', count: '120+ Showcases', target: '#circle-finder' },
  { label: 'Connect Circle & Wellbeing', count: 'City Mixers & Safe Tables', target: '#connect-spotlight' },
  { label: 'Professional & Domain Guilds', count: '200+ Organizations', target: '#linkedin-lab' },
  { label: 'Startup & Co-Builder Hub', count: 'MVP & Pitch Arenas', target: '#startup-hub' },
];

export default function CommunityPage({ onOpenJoin }) {
  const [activeCircleFilter, setActiveCircleFilter] = useState('all');

  const visibleCircles =
    activeCircleFilter === 'all'
      ? COMMUNITY_CIRCLES
      : COMMUNITY_CIRCLES.filter((c) => c.id === activeCircleFilter);

  return (
    <div className="pt-12">
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Community Discovery"
            icon={HeartHandshake}
            title="Find Your People."
            highlight="Grow Without Ego."
            description="Do you want to make genuine friends, practice speaking without judgment, or collaborate with builders across India? Discover your corner of InteractUp."
          />

          {/* Quick Category Cards */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COMMUNITY_CATEGORIES.map((cat) => (
              <a
                key={cat.label}
                href={cat.target}
                className="glass-panel rounded-2xl p-5 transition hover:-translate-y-1 hover:border-electric-400/50"
              >
                <div className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                  {cat.count}
                </div>
                <div className="mt-1 font-display text-base font-bold text-white flex items-center justify-between gap-2">
                  <span>{cat.label}</span>
                  <ArrowRight className="h-4 w-4 text-lavender-300 shrink-0" />
                </div>
              </a>
            ))}
          </div>

          {/* Circle Type Filter */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All Communities' },
              { id: 'students', label: 'Student Networking' },
              { id: 'professionals', label: 'Professional Circles' },
              { id: 'startups', label: 'Startup Communities' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCircleFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold border transition cursor-pointer ${
                  activeCircleFilter === tab.id
                    ? 'border-electric-400/60 bg-electric-500/20 text-white'
                    : 'border-white/10 bg-white/[0.03] text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {visibleCircles.map((circle, idx) => (
              <FeatureCard
                key={circle.id}
                icon={circle.icon}
                badge={circle.badge}
                title={circle.title}
                description={circle.description}
                bullets={circle.bullets}
                index={idx}
                footer={
                  <button
                    type="button"
                    onClick={() => onOpenJoin?.('student', circle.title)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-electric-400 hover:text-white cursor-pointer"
                  >
                    <span>Join {circle.badge}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Connect Circle Welcome Spotlight */}
      <section id="connect-spotlight" className="py-12 border-t border-white/5 bg-[#070b1d]/45">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-[2rem] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                Connect Circle • Wellbeing &amp; Friendships
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                Where Strangers Become Supportive Builders
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                Beyond resumes and competitions, Connect Circle creates warm online tables and offline city mixers (such as our Bangalore Chapter meetup) where students and professionals beat stress, share honest feedback, and build real friendships.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenJoin?.('student', 'Connect Circle')}
              className="shrink-0 rounded-full bg-gradient-to-r from-electric-500 to-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg cursor-pointer"
            >
              Join Connect Circle Free
            </button>
          </div>
        </div>
      </section>

      {/* Find Your Circle Quiz */}
      <section id="circle-finder" className="py-16 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Personalized Matching"
            icon={Compass}
            title="Find Your"
            highlight="Perfect Circle"
            description="Answer 3 quick questions to discover the InteractUp circles aligned with your profile and weekly schedule."
          />
          <div className="mt-10">
            <QuizComponent onJoinCircle={(circle) => onOpenJoin?.('student', circle)} />
          </div>
        </div>
      </section>

      {/* Startup Launchpad */}
      <section id="startup-hub" className="py-16 border-t border-white/5 bg-[#070b1d]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StartupLaunchpad />
        </div>
      </section>

      {/* LinkedIn Builder */}
      <section id="linkedin-lab" className="py-16 border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <LinkedInBuilder />
        </div>
      </section>

      <CTASection onPrimaryClick={() => onOpenJoin?.('student', 'InteractUp Community')} />
    </div>
  );
}
