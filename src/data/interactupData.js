// Grounded local mock data for InteractUp Nexus (sourced from https://interactup.in/)
// All interactive labs (Speaker Booth, Circle Quiz, Streak Simulator, LinkedIn Builder, Co-Founder Match)
// operate strictly on frontend state with clearly labeled simulated outputs.

export const HERO_DATA = {
  eyebrow: 'GLOBAL & PAN-INDIA ECOSYSTEM • 6,000+ MEMBERS • 45+ CAMPUSES',
  headline: "You Don't Have to Be Great to Start, But You Have to Start to Be Great.",
  intro:
    'A 100% free global public speaking & leadership community built for students across every discipline (Engineering, Medical, Law, Management, Commerce, Arts & Sciences), working professionals, and founders to conquer stage fear, master impromptu speaking and debates, execute live industry projects, and connect worldwide.',
  highlights: [
    {
      title: 'For Students',
      subtitle: 'Free Clubs & Debates',
      description: 'Weekly fluency batches, JAM rounds, mock press, and peer-led confidence circles at zero cost.',
      accent: 'from-electric-500/25 to-violet-600/20',
      route: '/community',
    },
    {
      title: 'For Colleges',
      subtitle: 'Campus Chapters',
      description: 'Official chapters across 45+ campuses unlocking R&D, competitions, internships, and immersions.',
      accent: 'from-violet-600/25 to-lavender-300/15',
      route: '/our-impact',
    },
    {
      title: 'Live Projects',
      subtitle: 'Pan-India Execution',
      description: 'On-ground mystery audits, fixed asset audits, stock audits, and youth market research across 45+ cities.',
      accent: 'from-electric-400/25 to-electric-500/20',
      route: '/live-projects',
    },
  ],
};

export const PUBLISHED_STATS = [
  {
    id: 'members',
    value: 6000,
    suffix: '+',
    label: 'Community Members Pan-India',
    detail: 'Students across all streams, working professionals, and early-stage builders',
  },
  {
    id: 'campuses',
    value: 45,
    suffix: '+',
    label: 'Campus Chapters & Cities',
    detail: 'Active pan-India university reach across metros and Tier-2/3 hubs',
  },
  {
    id: 'showcases',
    value: 120,
    suffix: '+',
    label: 'Speaking & Debate Showcases',
    detail: 'Live impromptu stages, Turncoat battles, mock press, and international meets',
  },
  {
    id: 'casings',
    value: 400,
    suffix: '+',
    label: 'Business Casing Outlines Solved',
    detail: 'Collaborative casework, valuation frameworks, and analytical problem-solving',
  },
  {
    id: 'anxiety',
    value: 300,
    suffix: '+',
    label: 'Builders Overcame Stage Anxiety',
    detail: 'Guided step-by-step from hesitant speakers to confident presenters',
  },
  {
    id: 'ecosystems',
    value: 13,
    suffix: '+',
    label: 'Specialized Ecosystems',
    detail: 'Soft skills, hard skills, live execution, startup launchpad & global wellness',
  },
];

export const WORK_PROMISE_PATHWAYS = [
  {
    id: 'students',
    badge: 'Student Pathway',
    title: 'Leadership, Careers & Real Execution',
    summary: 'Bridge academic theory and real-world industry readiness without financial barriers.',
    bullets: [
      'Leadership skills & future-ready communication mastery',
      'CV building, LinkedIn branding & interview crack preparation',
      'Pan-India live projects, curated internships & freelancing pathways',
      'Volunteering opportunities & resource packs with latest AI updates',
    ],
    ctaLabel: 'Explore Student Circles',
    route: '/community',
  },
  {
    id: 'professionals',
    badge: 'Professional Pathway',
    title: 'Domain Circles, Wealth & Meetups',
    summary: 'Join 400+ working professionals across 200+ organizations for zero-ego peer growth.',
    bullets: [
      'Online & offline city chapter networking meetups',
      'Domain-specific circles across Engineering, Medical, Law, Management, Finance & Tech',
      'Saving & Investment Community for wealth-building literacy',
      'Additional advisory projects, referrals & freelancing opportunities',
    ],
    ctaLabel: 'Explore Professional Circles',
    route: '/initiatives',
  },
  {
    id: 'startups',
    badge: 'Startup & Builder Pathway',
    title: 'Funding, Summits & Global Testing Ground',
    summary: 'Turn rough theories into validated MVPs with multidisciplinary co-builders.',
    bullets: [
      'Venture funding expos, pitch arenas & investor readiness',
      'Startup summits, founder check-ins & real business exposure',
      'Multidisciplinary co-founder matching across tech, law & business',
      'Live testing ground where new ideas are tried internationally',
    ],
    ctaLabel: 'Launch in Startup Hub',
    route: '/community#launchpad',
  },
];

export const INITIATIVES = [
  {
    id: 'core-student-community',
    name: 'Core Student Community',
    category: 'Soft Skills & Stage',
    tagline: 'Mock Interviews & Contests',
    description:
      'Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.',
    cadence: 'Weekly Cohorts & National Contests',
    access: '100% Free Open Access',
    highlights: ['All-stream peer tables', 'Structured mock interview drills', 'National speaking contests'],
  },
  {
    id: 'interactup-professionals',
    name: 'InteractUp Professionals',
    category: 'Hard Skills & Careers',
    tagline: 'Networking & Career Moves',
    description:
      'Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.',
    cadence: 'Bi-Weekly & City Mixers',
    access: 'Verified Professionals & Alumni',
    highlights: ['400+ cross-industry members', 'Zero-ego referral exchanges', 'Career transition roundtables'],
  },
  {
    id: 'fluency-weekend-sessions',
    name: 'Fluency and Weekend Sessions',
    category: 'Soft Skills & Stage',
    tagline: 'Soft & Interpersonal Skills',
    description:
      'Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.',
    cadence: 'Mon/Wed & Weekend Batches',
    access: '100% Free • Batch Capped',
    highlights: ['Small-group fluency diagnostics', 'Turncoat & extempore drills', 'Filler-word & pacing feedback'],
  },
  {
    id: 'mind-nutrients',
    name: 'Mind Nutrients',
    category: 'Hard Skills & Careers',
    tagline: 'Valuations, AI & Strategy',
    description:
      'Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.',
    cadence: 'Weekly 6–7 Builder Batches',
    access: 'Invite-Only Peer Circle',
    highlights: ['10-minute rapid teaching format', 'AI tools & practical workflows', 'Valuation & strategy sprints'],
  },
  {
    id: 'live-projects',
    name: 'Live Projects',
    category: 'Execution & Startups',
    tagline: 'Audits, Research & Corporate',
    description:
      'Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.',
    cadence: 'Project-Based Deployment',
    access: 'Vetted Pan-India Cohorts',
    highlights: ['45+ cities field readiness', 'Verified completion credentials', 'Cross-disciplinary execution teams'],
  },
  {
    id: 'inspiretalk',
    name: 'InspireTalk',
    category: 'Hard Skills & Careers',
    tagline: 'Leaders & Founders',
    description:
      'Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.',
    cadence: 'Monthly Live Masterclasses',
    access: 'Open Community Sessions',
    highlights: ['Unfiltered Q&A with leaders', 'Real execution playbooks', 'Career inflection breakdowns'],
  },
  {
    id: 'theatre-group',
    name: 'Theatre Group',
    category: 'Soft Skills & Stage',
    tagline: 'Stage Acting & Expression',
    description:
      'Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.',
    cadence: 'Weekly Creative Rehearsals',
    access: 'Open to All Builders',
    highlights: ['Vocal projection & modulation', 'Storytelling & dramatic framing', 'Commanding physical presence'],
  },
  {
    id: 'linkedin-personal-branding',
    name: 'LinkedIn Personal Branding',
    category: 'Hard Skills & Careers',
    tagline: 'Profile & Audience Growth',
    description:
      'Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.',
    cadence: 'Weekly Branding Clinics',
    access: 'Free Member Resource',
    highlights: ['CV & headline optimization', 'Proof-of-work content frameworks', 'Organic audience growth circles'],
  },
  {
    id: 'blueprint-syndicate',
    name: 'Blueprint Syndicate',
    category: 'Execution & Startups',
    tagline: 'Build & Test New Ideas',
    description:
      'Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.',
    cadence: 'Weekly Product Sprints',
    access: 'Builder Application',
    highlights: ['Business model teardowns', 'Rapid prototype feedback', 'Peer execution accountability'],
  },
  {
    id: 'start-up-group',
    name: 'Start-Up Group',
    category: 'Execution & Startups',
    tagline: 'Funding Expos & Summits',
    description:
      'Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.',
    cadence: 'Weekly Check-ins & Pitch Arenas',
    access: 'Founders & Co-Builders',
    highlights: ['Co-founder matchmaking', 'MVP validation feedback', 'Venture pitch showcases'],
  },
  {
    id: 'connect-circle',
    name: 'Connect Circle',
    category: 'Wellness & Global',
    tagline: 'Friendships & Wellbeing',
    description:
      'Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.',
    cadence: 'Weekly & City Chapter Mixers',
    access: '100% Free Safe Space',
    highlights: ['Zero-judgment peer tables', 'Offline city chapter meetups', 'Authentic human connection'],
  },
  {
    id: 'interactup-social',
    name: 'InteractUp Social',
    category: 'Wellness & Global',
    tagline: 'Schools & Community Care',
    description:
      'Grassroots social welfare drives across schools and local communities delivering education support and civic impact.',
    cadence: 'Monthly Community Drives',
    access: 'Volunteer Driven',
    highlights: ['School outreach & mentoring', 'Youth civic awareness', 'Grassroots volunteering impact'],
  },
  {
    id: 'interactup-international',
    name: 'InteractUp International',
    category: 'Wellness & Global',
    tagline: 'Global Delegates & Summits',
    description:
      'Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.',
    cadence: 'Monthly Global Meets',
    access: 'Global Open & Chapter Delegates',
    highlights: ['Cross-border youth dialogue', 'International speaking cohorts', 'Campus delegate nominations'],
  },
];

export const INITIATIVE_CATEGORIES = [
  'All Initiatives',
  'Soft Skills & Stage',
  'Hard Skills & Careers',
  'Execution & Startups',
  'Wellness & Global',
];

export const LIVE_PROJECTS = [
  {
    id: 'mystery-audit',
    title: 'Mystery Audit',
    category: 'Field Audit & CX',
    status: 'Past Live Project • Pan-India',
    shortDesc: 'Pan-India store, branch & customer experience audits',
    description:
      'On-ground customer experience evaluations, branch service-quality checks, and compliance reporting executed seamlessly across multiple Indian cities by trained student & campus observers.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', 'Tier-2/3 Hubs'],
    deliverables: [
      'Standardized service-quality observation rubrics',
      'Time-stamped branch visit & compliance logs',
      'Executive gap synthesis & experience scorecards',
    ],
    cohortProfile: 'Vetted multidisciplinary student observers across 45+ cities',
  },
  {
    id: 'fixed-asset-audit',
    title: 'Fixed Asset Audit',
    category: 'Verification & Compliance',
    status: 'Past Live Project • Pan-India',
    shortDesc: 'Physical asset verification, tagging & location reconciliation',
    description:
      'Structured on-site fixed asset tagging, condition verification, register matching, and location reconciliation across distributed offices, campuses, and commercial sites.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Tier-2/3 Hubs'],
    deliverables: [
      'Physical-to-register asset reconciliation sheets',
      'Barcode/QR asset tagging & condition flags',
      'Discrepancy reporting with photo evidence',
    ],
    cohortProfile: 'Commerce, finance, engineering & operations student squads',
  },
  {
    id: 'stock-audit',
    title: 'Stock Audit',
    category: 'Inventory & Retail',
    status: 'Past Live Project • Pan-India',
    shortDesc: 'Warehouse & retail physical inventory verification',
    description:
      'End-to-end physical inventory counts, SKU batch checks, variance reconciliation, and storage compliance audits across retail outlets and regional warehouses.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Kolkata', 'Tier-2/3 Hubs'],
    deliverables: [
      'SKU-level physical count & variance logs',
      'Damaged / expired stock segregation summaries',
      'Fast multi-location audit turnaround',
    ],
    cohortProfile: 'Trained inventory verification teams with regional leads',
  },
  {
    id: 'market-youth-research',
    title: 'Market and Youth Research',
    category: 'Consumer Insights',
    status: 'Pan-India Track',
    shortDesc: 'Primary field surveys, retail checks & youth consumer insights',
    description:
      'Primary qualitative and quantitative field research capturing real Gen-Z consumer behavior, campus adoption trends, pricing elasticity, and retail availability.',
    cities: ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Kolkata', '45+ Campuses'],
    deliverables: [
      'Structured primary interviews & digital survey capture',
      'Campus-segment sentiment & adoption breakdowns',
      'Actionable market entry & positioning insights',
    ],
    cohortProfile: 'Campus researchers across management, humanities & STEM',
  },
  {
    id: 'campus-activation',
    title: 'Campus Activation',
    category: 'Outreach & Brand Drives',
    status: 'Pan-India Track',
    shortDesc: '45+ campus outreach, product launches & brand awareness drives',
    description:
      'High-energy campus activations, student ambassador campaigns, interactive product trials, and youth awareness drives anchored by official InteractUp chapters.',
    cities: ['45+ Partner Campuses', 'Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune'],
    deliverables: [
      'On-campus engagement booths & live demos',
      'Verified footfall & student feedback metrics',
      'Peer-led digital amplification across student circles',
    ],
    cohortProfile: 'Official InteractUp campus chapters & student leads',
  },
  {
    id: 'corporate-collaborations',
    title: 'Corporate Collaborations',
    category: 'Case Leagues & Advisory',
    status: 'Pan-India Track',
    shortDesc: 'Custom corporate collaborations, case leagues & managed competitions',
    description:
      'End-to-end design and execution of national case study competitions, talent discovery challenges, innovation sprints, and custom youth engagement programs.',
    cities: ['Pan-India Digital + Hybrid', 'New Delhi Flagship Hub'],
    deliverables: [
      'Custom problem statements & multi-round evaluation',
      'Pan-India student reach across 6,000+ community members',
      'Top-performer shortlisting & pre-placement engagement',
    ],
    cohortProfile: 'National Core Committees & cross-disciplinary student talent',
  },
];

export const EVENTS = [
  {
    id: 'nexus-hackathon',
    title: 'InteractUp Nexus National Hackathon',
    category: 'National Competition',
    status: 'Active Flagship',
    dateLabel: 'Active National Challenge',
    format: 'Multi-Round Hybrid / Online',
    description:
      'Pan-India UI/UX, product design, and creative frontend challenge inviting builders to reimagine digital community experiences for youth leadership.',
    focus: ['Product Thinking', 'UI/UX Craft', 'Execution Speed'],
    eligibility: 'Students & Builders across all disciplines',
  },
  {
    id: 'fluency-mon-wed',
    title: "Mrs. Shukla's Fluency Chapters",
    category: 'Speaking Challenges',
    status: 'Active Slots (2 Left)',
    dateLabel: 'May 2026 • Mon / Wed Slots',
    format: 'Live Small-Group Cohort (Max 4)',
    description:
      'Intensive impromptu speaking and operations coaching led by Mrs. Shweta Shukla. Batch sizes are strictly capped at 4 people to maximize personal diagnostics.',
    focus: ['Impromptu Speaking', 'Operations Clarity', 'Live Diagnostics'],
    eligibility: 'Open to Students & Early Professionals',
  },
  {
    id: 'turncoat-debates',
    title: 'Turncoat & Extempore Debate Battles',
    category: 'Debate Competitions',
    status: 'Weekly Recurring',
    dateLabel: 'Every Weekend',
    format: 'Live Online Arena',
    description:
      'High-intensity speaking rounds where participants argue both sides of policy, tech, and business motions on the spot with real-time pace and filler feedback.',
    focus: ['Structured Rebuttal', 'Perspective Agility', 'Stage Composure'],
    eligibility: '100% Free for All Members',
  },
  {
    id: 'signal-critical-thinking',
    title: 'Signal — Critical Thinking Competition',
    category: 'Active Competitions',
    status: 'National Challenge',
    dateLabel: 'Rolling Seasonal Edition',
    format: 'Pan-India Case & Logic Rounds',
    description:
      'National-level analytical reasoning and business logic challenge designed to sharpen executive decision-making under ambiguity.',
    focus: ['Analytical Reasoning', 'Case Structuring', 'Strategic Logic'],
    eligibility: 'Undergraduate & Postgraduate Students',
  },
  {
    id: 'network-to-net-worth',
    title: 'Network to Net Worth Challenge',
    category: 'Networking Events',
    status: 'Community Challenge',
    dateLabel: 'Seasonal Cohort',
    format: 'Guided Networking Sprint',
    description:
      'Structured networking competition teaching authentic relationship building, personal positioning, and zero-ego value exchange across disciplines.',
    focus: ['Relationship Capital', 'LinkedIn Positioning', 'Outreach Craft'],
    eligibility: 'Students, Professionals & Founders',
  },
  {
    id: 'bangalore-connect-mixer',
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    category: 'Networking Events',
    status: 'Community Update',
    dateLabel: 'May 2026 • Weekend Mixer',
    format: 'Offline City Chapter Meetup',
    description:
      'Offline Bangalore Chapter mixer for students and professionals across all streams to exchange zero-ego referrals, share CV diagnostics, and build genuine support.',
    focus: ['Zero-Ego Referrals', 'CV Diagnostics', 'Peer Support'],
    eligibility: 'Students & Working Professionals in Bengaluru',
  },
  {
    id: 'university-immersion-delhi',
    title: 'University Immersion Program — New Delhi Edition',
    category: 'Workshops',
    status: 'Institutional Flagship',
    dateLabel: '2–7 Day Customizable Cohort',
    format: 'In-Person Experiential Learning (New Delhi)',
    description:
      'Multi-day institutional immersion combining live market challenges, strategic mind games, 360° behavioral observation, and facilitated faculty debriefs.',
    focus: ['Applied Simulation', 'Behavioral Observation', 'Leadership Pedagogy'],
    eligibility: 'Partner Colleges, Deans & Student Delegations',
  },
  {
    id: 'ncc-selection-challenge',
    title: 'National Core Committees Selection Challenge',
    category: 'Active Competitions',
    status: 'Governance Track',
    dateLabel: 'Annual Tenure Intake',
    format: 'Multi-Stage Evaluation',
    description:
      'Competitive leadership track scouting dedicated student managers, directors, and campus leads to steer InteractUp national operations.',
    focus: ['Executive Ownership', 'Operations Leadership', 'Community Building'],
    eligibility: 'Driven Student Leaders & Alumni',
  },
];

export const EVENT_CATEGORIES = [
  'All Events',
  'National Competition',
  'Active Competitions',
  'Debate Competitions',
  'Speaking Challenges',
  'Workshops',
  'Networking Events',
];

export const COLLEGE_BENEFITS = [
  {
    step: '01 / 07',
    tag: 'Skill & Leadership',
    title: 'Campus Competitions',
    description:
      'Structured campus competitions built to cultivate soft skills, leadership, and future-leader readiness for students across every academic discipline.',
  },
  {
    step: '02 / 07',
    tag: 'Campus R&D',
    title: 'Research & Development (R&D) Integration',
    description:
      'InteractUp continuously researches new skill workflows; campus management can collaborate in R&D and deploy proven student-support techniques on campus.',
  },
  {
    step: '03 / 07',
    tag: 'Campus Impact',
    title: 'Campus Live Projects',
    description:
      'Industry live projects brought directly to campus, tailored to campus requirements for measurable student impact and elevated campus visibility.',
  },
  {
    step: '04 / 07',
    tag: 'Career Pathways',
    title: 'Campus Internships',
    description:
      'Curated internship pathways aligned to campus schedules and student specializations across Engineering, Medical, Law, Management, Commerce, and Arts.',
  },
  {
    step: '05 / 07',
    tag: 'Global Delegates',
    title: 'International Delegation Exposure',
    description:
      'InteractUp International hosts monthly meets with global delegates; selected campus students receive exclusive international delegation opportunities.',
  },
  {
    step: '06 / 07',
    tag: 'Flagship Immersions',
    title: 'Campus Immersion Programs',
    description:
      'Structured immersion programs, including flagship cohorts like the New Delhi Edition, hosted for partner campuses and student delegates.',
  },
  {
    step: '07 / 07',
    tag: 'Disclosed to Partner Colleges',
    title: 'Many Other Evolving Benefits',
    description:
      'Ongoing national initiatives, summits, and opportunities disclosed directly to official partner colleges as new programs roll out.',
  },
];

export const ANNOUNCEMENTS = [
  {
    id: 'shukla-fluency',
    badge: 'Active Slots',
    date: 'May 2026',
    title: "Mrs. Shukla's Fluency Chapters: Mon/Wed Slots Open",
    body: 'Mrs. Shweta Shukla has opened 2 remaining slot allocations for the intensive impromptu speaking and operations coaching batches. Batch sizes are strictly capped at 4 people to maximize diagnostics.',
    cta: 'Book Slot Allocation',
  },
  {
    id: 'blr-meetup',
    badge: 'Community Update',
    date: 'May 2026',
    title: 'Connect Circle: City Chapter Bangalore Meetup',
    body: 'Announcing the offline Bangalore Chapter mixer for students and professionals across all streams. Exchange zero-ego referrals, share CV diagnostics, and build real human support chapters.',
    cta: 'Request Invite',
  },
  {
    id: 'milestone-5000',
    badge: 'Global Achievement',
    date: 'May 2026',
    title: 'InteractUp Crosses 5,000+ & Scales Toward 6,000+ Builders',
    body: 'Celebrating crossing 5,000+ active members and scaling past 6,000+ builders across India—solving over 400 business casing outlines and helping 300+ students conquer stage anxiety.',
    cta: 'Explore Impact',
  },
];

export const SPEAKER_TOPICS = [
  'Why execution beats perfection when starting your first campus or startup project',
  'Is AI replacing entry-level analytical jobs or multiplying builders who know how to ask better questions?',
  'How 30 seconds of courage can change the trajectory of an introvert student’s career',
  'Why multidisciplinary teams (Engineering + Law + Commerce + Arts) outperform siloed groups',
  'What college classrooms never teach you about real-world accountability and leadership',
  'Should every college student learn public speaking before learning how to code or build financial models?',
];

export const STREAK_LADDER = [
  { level: 0, title: 'Newcomer', minWins: 0, perk: 'Open Fluency & Booth Access' },
  { level: 1, title: 'Voice Igniter', minWins: 2, perk: 'Verified Participation Badge' },
  { level: 2, title: 'Stage Contender', minWins: 4, perk: 'Debate & Mock Press Qualification' },
  { level: 3, title: 'Nexus Orator', minWins: 6, perk: 'LinkedIn-Verified Streak Certificate' },
  { level: 4, title: 'National Fellow', minWins: 9, perk: 'Priority Live Project & Delegation Shortlist' },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    category: 'Leader Talks',
    title: 'InspireTalk — Executive Playbooks & Founder Q&A',
    subtitle: 'Candid execution lessons from industry VPs and founders',
    tag: 'Masterclass Series',
    palette: 'from-electric-500/35 via-violet-600/25 to-navy-900',
    metric: 'Monthly Live Sessions',
  },
  {
    id: 'g2',
    category: 'Debates & Battles',
    title: 'Turncoat & Mock Press Arena',
    subtitle: 'High-stakes impromptu pivots with live pace & filler feedback',
    tag: '120+ Showcases',
    palette: 'from-violet-600/40 via-fuchsia-500/20 to-navy-900',
    metric: '300+ Anxiety Breakthroughs',
  },
  {
    id: 'g3',
    category: 'Reels & Clips',
    title: '30-Second Speaker Booth Highlights',
    subtitle: 'Rapid-fire confidence transformations shared by campus builders',
    tag: 'Daily Drills',
    palette: 'from-electric-400/35 via-electric-500/20 to-navy-900',
    metric: 'Instant Diagnostic Cards',
  },
  {
    id: 'g4',
    category: 'Workshops & Meetups',
    title: 'University Immersion — New Delhi Edition',
    subtitle: '4-stage cycle: Applied Simulation, Debrief, 360° Observation & Insights',
    tag: 'Flagship Immersion',
    palette: 'from-lavender-300/30 via-violet-600/25 to-navy-900',
    metric: '2–7 Day Programs',
  },
  {
    id: 'g5',
    category: 'Workshops & Meetups',
    title: 'Connect Circle City Chapter Mixers',
    subtitle: 'Zero-ego referrals, CV diagnostics & authentic human friendships',
    tag: 'Offline Chapters',
    palette: 'from-indigo-500/35 via-electric-500/20 to-navy-900',
    metric: 'Bengaluru • Delhi NCR • Pan-India',
  },
  {
    id: 'g6',
    category: 'Debates & Battles',
    title: 'InteractUp International Global Meets',
    subtitle: 'Cross-border youth dialogue uniting delegates across time zones',
    tag: 'Global Cohort',
    palette: 'from-cyan-400/30 via-violet-600/25 to-navy-900',
    metric: 'Monthly Summits',
  },
];

export const GOVERNANCE_PRIVILEGES = [
  {
    title: 'Official Executive Offer Letter',
    status: 'Onboarding Credential',
    description:
      'Authenticated appointment letter certifying tenure, executive role, and community credentials across National Core Committees.',
  },
  {
    title: 'Certificate of Tenure Completion',
    status: 'End-of-Tenure Accreditation',
    description:
      'Formal institutional accreditation awarded upon successful completion of official executive tenure with a verifiable ID.',
  },
  {
    title: 'Performance-Based Letter of Recommendation',
    status: 'Standing >= Tier 1',
    description:
      'Bespoke executive reference letter authored strictly on verified appreciation standing and leadership execution during tenure.',
  },
  {
    title: 'InteractUp Executive Alum Guild',
    status: 'Post-Tenure Access',
    description:
      'Closed executive alumni network connecting past committee leaders with corporate mentors, venture syndicates, and mixers.',
  },
  {
    title: '20-Year Sovereign Board Fund',
    status: 'Long-Term Endowment',
    description:
      'Board-share endowment framework recognizing net appreciation points, leadership tenure, and zero-infraction standing.',
  },
  {
    title: 'Annual Community Fund Pool',
    status: 'Contribution Ratio',
    description:
      'Dedicated annual contribution pool distributed at tenure completion in proportion to verified committee contribution.',
  },
];

export const COMMITTEE_DIVISIONS = [
  {
    role: 'National Core Committees',
    scope: 'Pan-India Governance & Execution',
    focus: 'Steers operational tenures, selection challenges, and cross-campus quality benchmarks.',
  },
  {
    role: 'Campus Chapter Directors',
    scope: '45+ Universities & Colleges',
    focus: 'Leads official college chapters, campus competitions, R&D integration, and immersion cohorts.',
  },
  {
    role: 'Live Projects & Audit Leads',
    scope: '45+ Cities Field Operations',
    focus: 'Coordinates multidisciplinary student cohorts across mystery audits, stock audits, and research.',
  },
  {
    role: 'Fluency, Debate & Wellness Leads',
    scope: 'Global & Online Tables',
    focus: 'Facilitates Mon/Wed fluency cohorts, Turncoat debates, Mind Nutrients, and Connect Circles.',
  },
];

export const PUBLIC_SPEAKING_FAQS = [
  {
    question: 'How can I practice public speaking online for free on InteractUp?',
    answer:
      'Start immediately inside our free 30-Second Speaker Booth for instant speaking diagnostics, then join weekly Fluency Batches, Turncoat debates, extempore battles, and InteractUp International meets at zero cost.',
  },
  {
    question: 'Can students and working professionals anywhere in the world join?',
    answer:
      'Yes. Alongside 45+ campus chapters across India, InteractUp International hosts online monthly global meets and open speaking cohorts so participants worldwide can speak, network, and collaborate across time zones.',
  },
  {
    question: 'How does InteractUp help overcome stage fear and speaking anxiety?',
    answer:
      'InteractUp pairs supportive peer-led Connect Circles with progressive live speaking rounds (JAM, Debate, Mock Press, Storytelling, Theatre) and instant pace and filler-word feedback so hesitant talkers build real stage presence step by step.',
  },
  {
    question: 'How can universities or companies partner with InteractUp?',
    answer:
      'Universities can launch an official InteractUp College Chapter for competitions, skill research, internships, and international delegations, while companies collaborate on national events, youth engagement, market research, and Pan-India live audits.',
  },
];

export const STARTUP_LAUNCHPAD_IDEAS = [
  {
    id: 'mvp-track',
    stage: 'MVP Testing',
    title: 'Campus Skill & Audit Tracker',
    seeking: 'UI/UX Designer + Operations Lead',
    streams: ['Engineering', 'Management'],
    summary: 'Lightweight checklist tool for multidisciplinary student cohorts executing weekend field audits.',
  },
  {
    id: 'cofounder-track',
    stage: 'Co-Founder Matchmaking',
    title: 'MedLaw Compliance Briefs',
    seeking: 'Full-Stack Builder + Policy Researcher',
    streams: ['Medical', 'Law', 'Tech'],
    summary: 'Cross-disciplinary knowledge hub translating healthcare compliance updates for emerging clinics.',
  },
  {
    id: 'pitch-track',
    stage: 'Venture Pitching',
    title: 'Vernacular Fluency Companion',
    seeking: 'Growth Strategist + Audio/AI Builder',
    streams: ['Arts & Sciences', 'Engineering'],
    summary: 'Peer-assisted impromptu speaking warmups tailored for Tier-2/3 college placement readiness.',
  },
];
