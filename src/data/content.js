export const SECTIONS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'stack', label: 'STACK' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'experience', label: 'XP' },
  { id: 'contact', label: 'CONTACT' }
];

export const ROLES = [
  'FULL-STACK DEVELOPER',
  'SOFTWARE ENGINEER',
  'INFOSEC ENTHUSIAST',
  'BLOCKCHAIN BUILDER',
  'IOT TINKERER'
];

export const TAGLINE = 'Building secure, scalable, real-world technology solutions.';

export const LINKS = {
  github: 'https://github.com/joedan07',
  linkedin: 'https://www.linkedin.com/in/joe-daniel-527b0b36a/',
  email: 'joedaniel7260@gmail.com'
};

export const PROJECTS = [
  {
    unit: 'MODULE 01',
    title: 'Innovex 2026 — National Hackathon Platform',
    status: 'LIVE',
    active: true,
    description:
      'Registration-to-check-in platform for a 24-hour national hackathon (1 lakh prize pool): team console, UPI reconciliation, PDF badges and an admin control room with a scanner.',
    tags: ['Next.js 15', 'Neon Postgres', 'QR Badges', 'Admin Console'],
    link: 'https://innovexbysotatwoxsen.vercel.app',
    linkLabel: 'View Live Site'
  },
  {
    unit: 'MODULE 02',
    title: 'Woxsen Sports Academy — Official Site',
    status: 'LIVE',
    active: true,
    description:
      'Site for Woxsen Sports Academy with Apex, a Claude-powered assistant, and a dashboard that drafts fixtures and news updates from source feeds.',
    tags: ['Next.js', 'Claude API', 'GSAP + Lenis', 'Tailwind v4'],
    link: 'https://wsa-woxsen.vercel.app',
    linkLabel: 'View Live Site'
  },
  {
    unit: 'MODULE 03',
    title: 'SmartQ Watcher — Ordering Window Monitor',
    status: 'SHIPPED',
    active: true,
    description:
      'Watches a campus food app and alerts the moment it opens or a dish returns — polling its API, falling back to driving the Android UI over ADB with OCR.',
    tags: ['Python', 'ADB / uiautomator', 'OCR', 'Automation'],
    link: 'https://github.com/joedan07/smartq-watcher',
    linkLabel: 'View Source'
  },
  {
    unit: 'MODULE 04',
    title: 'WFL Display — Stadium Scoreboard',
    status: 'LIVE',
    description:
      'LED wall scoreboard and pitch-side operator panel for the Woxsen Football League — live score, cards, clock and named goal celebrations driven from a phone.',
    tags: ['Next.js', 'libSQL / Turso', 'Framer Motion', 'Live Ops'],
    link: 'https://wfl-display.vercel.app',
    linkLabel: 'Open Scoreboard'
  },
  {
    unit: 'MODULE 05',
    title: 'Thermal Watch — Industrial Fire Detection Console',
    status: 'LIVE',
    description:
      'Smart India Hackathon 2026 console (SIH26162, NTRO) that detects and triages industrial fires from NASA FIRMS and satellite data — severity queue, heat fields and event replay.',
    tags: ['React + TypeScript', 'MapLibre GL', 'Geospatial', 'NASA FIRMS'],
    link: 'https://thermalwatch.vercel.app',
    linkLabel: 'Open Console'
  },
  {
    unit: 'MODULE 06',
    title: 'B.Tech Freshers 2026 — Ticketing Platform',
    status: 'LIVE',
    description:
      "Ticketing for Woxsen's freshers night: Razorpay payments, emailed QR passes and an offline-capable gate scanner that admits each QR exactly once.",
    tags: ['Next.js 15', 'Neon Postgres', 'Razorpay', 'QR / Offline'],
    link: 'https://btechfreshers-woxsen.vercel.app',
    linkLabel: 'View Live Site'
  },
  {
    unit: 'MODULE 07',
    title: 'SoT Orientation — Woxsen University',
    status: 'LIVE',
    description:
      "Official guide to SoT's three-day orientation — timetables, campus handbook, wayfinding and FAQ — with an admin dashboard that edits the site live.",
    tags: ['Next.js 15', 'Neon Postgres', 'Admin CMS', 'Mobile-first'],
    link: 'https://sotorientationatwoxsen.vercel.app',
    linkLabel: 'View Live Site'
  },
  {
    unit: 'MODULE 08',
    title: 'Freshers Got Talent — Registration & Live Voting',
    status: 'LIVE',
    description:
      'Registration, performer passes and live audience voting for Freshers Got Talent, with an organiser scoreboard. Ran live on show night.',
    tags: ['Next.js 15', 'Neon Postgres', 'Google Sheets API', 'Live Voting'],
    link: 'https://fgt-woxsen.vercel.app',
    linkLabel: 'View Live Site'
  },
  {
    unit: 'MODULE 09',
    title: 'ClassHub — SaaS Educational Platform',
    status: 'LIVE',
    description:
      'A hackathon prototype grown into a deployment-ready SaaS platform with role-based access control and real-time sync.',
    tags: ['React + TypeScript', 'Supabase', 'RBAC Security', 'WebSockets'],
    link: 'https://class-hub-beta.vercel.app/',
    linkLabel: 'View Live Project'
  },
  {
    unit: 'MODULE 10',
    title: 'Password Generator & Chrome Extension',
    status: 'SHIPPED',
    description:
      'A secure password generator in Python, extended into a published Chrome extension with custom options and strength validation.',
    tags: ['Python', 'JavaScript', 'Chrome Extension API', 'HTML/CSS'],
    link: 'https://chromewebstore.google.com/detail/maegmkhebhpiholepepddohpfgjfkahc',
    linkLabel: 'View Extension'
  },
  {
    unit: 'MODULE 11',
    title: 'FraudLens — Digital Wallet Fraud Study',
    status: 'RESEARCH',
    description:
      'Co-authored study of digital wallet fraud in India — UPI scams, phishing and social engineering — using surveys, NCRB data and ML/NLP.',
    tags: ['Cybersecurity Research', 'UPI / FinTech', 'Machine Learning', 'NLP'],
    link: 'https://www.linkedin.com/posts/joe-daniel-527b0b36a_cybersecurity-fintech-digitalfraud-activity-7460901796128010240-xBL9',
    linkLabel: 'View LinkedIn Post'
  }
];

export const EXPERIENCE = [
  {
    unit: 'U-01',
    title: 'Software Engineer (Tech Team) — Werkenn',
    body: 'Building user-facing flows for an ed-tech platform: sign-up and login, onboarding, the planner and Learn tab. Designed and shipped the school class-code join flow end to end — roster model, rate limiting, parent-OTP verification and bilingual screens — reviewed and merged through the team\u2019s PR process.'
  },
  {
    unit: 'U-02',
    title: 'Production Executive — Digital Office (FLUX)',
    body: 'Selected as Production Executive, collaborating with some of the most creative and talented individuals on campus. Deep exposure to high-level team management while executing large-scale digital productions.'
  },
  {
    unit: 'U-03',
    title: 'Tech Lead — School Student Council',
    body: 'Led technical initiatives and managed digital infrastructure. Successfully livestreamed an inter-school event for the first time and ensured smooth technical coordination.'
  },
  {
    unit: 'U-04',
    title: 'Digital Media & Instagram Management',
    body: "Managed the School Student Council's Instagram page, improving digital communication and engagement through structured content and consistent updates."
  },
  {
    unit: 'U-05',
    title: 'TEDx Event Videography Collaboration',
    body: 'Collaborated with peers on videography production for a TEDx event, contributing to technical execution and media coordination.'
  }
];

export const SKILLS_JSON = `{
  "languages":    ["JavaScript", "TypeScript", "Python", "SQL", "Dart"],
  "frontend":     ["React.js", "Next.js", "HTML5/CSS3", "Tailwind CSS"],
  "backend":      ["Node.js", "Neon Postgres", "Drizzle ORM", "Supabase"],
  "motion":       ["GSAP", "Motion", "Lenis", "three.js / R3F"],
  "architecture": ["WebSockets", "Row Level Security", "REST APIs", "Payments"],
  "domains":      ["Full-Stack Dev", "Cybersecurity", "Blockchain", "AI / LLM APIs"],
  "tools":        ["Git/GitHub", "Vercel", "Figma"]
}`;
