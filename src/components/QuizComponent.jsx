import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, RotateCcw, ArrowRight, CheckCircle2, Info, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const QUIZ_STEPS = [
  {
    id: 'profile',
    question: '1. What is your current profile?',
    options: [
      { id: 'ug', label: 'Undergraduate Student (All Streams & Disciplines)' },
      { id: 'pg', label: 'Postgraduate or Specialized Degree (Any Field)' },
      { id: 'founder', label: 'Early Stage Founder or Entrepreneur' },
      { id: 'pro', label: 'General Corporate Working Professional' },
      { id: 'creative', label: 'Creative Writer, Actor, or Artist' },
    ],
  },
  {
    id: 'priority',
    question: '2. What is your highest upskilling priority?',
    options: [
      { id: 'speaking', label: 'Impromptu Speaking, Stage Fear & Fluency' },
      { id: 'branding', label: 'Personal Branding & LinkedIn Networks' },
      { id: 'wellness', label: 'Mental Wellness, Support & True Friends' },
      { id: 'cases', label: 'Structured Problem-Solving, Casework & Analytical Skills' },
      { id: 'startups', label: 'Pitching Startups & Raising Venture Funding' },
    ],
  },
  {
    id: 'commitment',
    question: '3. What is your weekly commitment capability?',
    options: [
      { id: 'consistent', label: 'Highly consistent: Active weekly meetings' },
      { id: 'flexible', label: 'Flexible: Bi-weekly workshops & panels' },
      { id: 'casual', label: 'Casual: Weekend debates & open DMs' },
    ],
  },
];

const CIRCLE_RECOMMENDATIONS = {
  speaking: {
    primary: 'Fluency & Weekend Sessions',
    secondary: ['Core Student Community', 'Theatre Group', 'InteractUp International'],
    summary: 'Jump into batch-capped impromptu speaking rounds, Turncoat debates, and stage-presence drills.',
  },
  branding: {
    primary: 'LinkedIn Personal Branding',
    secondary: ['InteractUp Professionals', 'InspireTalk'],
    summary: 'Optimize your LinkedIn narrative, CV structure, and cross-industry referrals with zero-ego peers.',
  },
  wellness: {
    primary: 'Connect Circle',
    secondary: ['InteractUp Social', 'Fluency & Weekend Sessions'],
    summary: 'Build authentic friendships, beat isolation, and join supportive city chapter meetups.',
  },
  cases: {
    primary: 'Mind Nutrients',
    secondary: ['Live Projects', 'Core Student Community'],
    summary: 'Join 6–7 builder peer-learning batches on valuations, AI tools, and pan-India live field projects.',
  },
  startups: {
    primary: 'Start-Up Group',
    secondary: ['Blueprint Syndicate', 'InspireTalk'],
    summary: 'Test MVPs, match with multidisciplinary co-founders, and pitch at weekend venture showcases.',
  },
};

/**
 * Multi-step "Find Your Perfect Circle" quiz matching users to InteractUp's real initiatives.
 */
export default function QuizComponent({ onJoinCircle }) {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentStep = QUIZ_STEPS[stepIdx];
  const isCompleted = stepIdx >= QUIZ_STEPS.length;

  const selectOption = (option) => {
    const nextAnswers = { ...answers, [currentStep.id]: option };
    setAnswers(nextAnswers);
    setStepIdx((prev) => prev + 1);
  };

  const resetQuiz = () => {
    setAnswers({});
    setStepIdx(0);
  };

  const match = CIRCLE_RECOMMENDATIONS[answers.priority?.id || 'speaking'];

  return (
    <div className="glass-panel rounded-[2rem] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-electric-400">
            <Compass className="h-3.5 w-3.5" />
            3-Step Circle Matching Engine
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold text-white">
            Find Your Perfect Circle
          </h3>
        </div>

        <div className="flex items-center gap-2">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className={`h-2 rounded-full transition-all ${
                isCompleted || dot < stepIdx
                  ? 'w-8 bg-electric-400'
                  : dot === stepIdx
                    ? 'w-8 bg-violet-500'
                    : 'w-2.5 bg-white/15'
              }`}
            />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!isCompleted ? (
          <motion.div
            key={currentStep.id}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
            className="mt-6"
          >
            <h4 className="font-display text-lg sm:text-xl font-bold text-white">
              {currentStep.question}
            </h4>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {currentStep.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => selectOption(opt)}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-left text-sm font-medium text-slate-200 transition hover:border-electric-400/50 hover:bg-gradient-to-r hover:from-electric-500/15 hover:to-violet-600/15 hover:text-white cursor-pointer"
                >
                  <span>{opt.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-electric-400" />
                </button>
              ))}
            </div>

            {stepIdx > 0 && (
              <button
                type="button"
                onClick={() => setStepIdx((p) => p - 1)}
                className="mt-5 text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
              >
                &larr; Previous Question
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" />
                <span>Curated Circle Match Ready</span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-200">
                <Info className="h-3 w-3" />
                Simulated Match Output
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7 rounded-2xl border border-lavender-300/25 bg-gradient-to-br from-electric-500/15 via-violet-600/15 to-transparent p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-electric-400">
                  Primary Recommended Initiative
                </span>
                <h4 className="mt-1 font-display text-2xl font-extrabold text-white">
                  {match.primary}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-200">{match.summary}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {match.secondary.map((sec) => (
                    <span
                      key={sec}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-lavender-200"
                    >
                      + {sec}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-[#070b1d]/80 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-lavender-300">
                    <Users className="h-4 w-4 text-electric-400" />
                    Your Selected Profile
                  </div>
                  <ul className="mt-3 space-y-2 text-xs text-slate-300">
                    <li>
                      <span className="text-slate-500">Profile:</span> {answers.profile?.label}
                    </li>
                    <li>
                      <span className="text-slate-500">Goal:</span> {answers.priority?.label}
                    </li>
                    <li>
                      <span className="text-slate-500">Cadence:</span> {answers.commitment?.label}
                    </li>
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => onJoinCircle?.(match.primary)}
                    className="flex-1 rounded-xl bg-gradient-to-r from-electric-500 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Join This Circle
                  </button>
                  <Link
                    to="/initiatives"
                    className="rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    View All 13
                  </Link>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={resetQuiz}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Restart Circle Quiz</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
