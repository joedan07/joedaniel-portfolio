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
    title: 'Thermal Watch — Industrial Fire Detection Console',
    status: 'LIVE',
    description:
      'Smart India Hackathon 2026 console (SIH26162, NTRO) that detects and triages industrial fires from NASA FIRMS and satellite data — severity queue, heat fields and event replay.',
    tags: ['React + TypeScript', 'MapLibre GL', 'Geospatial', 'NASA FIRMS'],
    link: 'https://thermalwatch.vercel.app',
    linkLabel: 'Open Console'
  },
  {
    unit: 'MODULE 02',
    title: 'B.Tech Freshers 2026 — Ticketing Platform',
    status: 'LIVE',
    description:
      "Ticketing for Woxsen's freshers night: Razorpay payments, emailed QR passes and an offline-capable gate scanner that admits each QR exactly once.",
    tags: ['Next.js 15', 'Neon Postgres', 'Razorpay', 'QR / Offline'],
    link: 'https://btechfreshers-woxsen.vercel.app',
    linkLabel: 'View Live Site'
  },
  {
    unit: 'MODULE 03',
    title: 'SoT Orientation — Woxsen University',
    status: 'LIVE',
    description:
      "Official guide to SoT's three-day orientation — timetables, campus handbook, wayfinding and FAQ — with an admin dashboard that edits the site live.",
    tags: ['Next.js 15', 'Neon Postgres', 'Admin CMS', 'Mobile-first'],
    link: 'https://sotorientationatwoxsen.vercel.app',
    linkLabel: 'View Live Site'
  },
  {
    unit: 'MODULE 04',
    title: 'Freshers Got Talent — Registration & Live Voting',
    status: 'LIVE',
    description:
      'Registration, performer passes and live audience voting for Freshers Got Talent, with an organiser scoreboard. Ran live on show night.',
    tags: ['Next.js 15', 'Neon Postgres', 'Google Sheets API', 'Live Voting'],
    link: 'https://fgt-woxsen.vercel.app',
    linkLabel: 'View Live Site'
  },
  {
    unit: 'MODULE 05',
    title: 'ClassHub — SaaS Educational Platform',
    status: 'LIVE',
    description:
      'A hackathon prototype grown into a deployment-ready SaaS platform with role-based access control and real-time sync.',
    tags: ['React + TypeScript', 'Supabase', 'RBAC Security', 'WebSockets'],
    link: 'https://class-hub-beta.vercel.app/',
    linkLabel: 'View Live Project'
  },
  {
    unit: 'MODULE 06',
    title: 'Password Generator & Chrome Extension',
    status: 'SHIPPED',
    description:
      'A secure password generator in Python, extended into a published Chrome extension with custom options and strength validation.',
    tags: ['Python', 'JavaScript', 'Chrome Extension API', 'HTML/CSS'],
    link: 'https://chromewebstore.google.com/detail/maegmkhebhpiholepepddohpfgjfkahc',
    linkLabel: 'View Extension'
  },
  {
    unit: 'MODULE 07',
    title: 'FraudLens — Digital Wallet Fraud Study',
    status: 'RESEARCH',
    description:
      'Co-authored study of digital wallet fraud in India — UPI scams, phishing and social engineering — using surveys, NCRB data and ML/NLP.',
    tags: ['Cybersecurity Research', 'UPI / FinTech', 'Machine Learning', 'NLP'],
    link: 'https://www.linkedin.com/posts/joe-daniel-527b0b36a_cybersecurity-fintech-digitalfraud-activity-7460901796128010240-xBL9',
    linkLabel: 'View LinkedIn Post'
  },
  {
    unit: 'MODULE 08',
    title: 'Flutter + AppSheet Application',
    status: 'BUILT',
    description:
      'A mobile app integrating Flutter with AppSheet to streamline structured data management and user workflows.',
    tags: ['Flutter', 'Dart', 'AppSheet', 'Mobile Dev'],
    link: null,
    linkLabel: null
  }
];

export const EXPERIENCE = [
  {
    unit: 'U-01',
    title: 'Production Executive — Digital Office (FLUX)',
    body: 'Selected as Production Executive, collaborating with some of the most creative and talented individuals on campus. Deep exposure to high-level team management while executing large-scale digital productions.'
  },
  {
    unit: 'U-02',
    title: 'Tech Lead — School Student Council',
    body: 'Led technical initiatives and managed digital infrastructure. Successfully livestreamed an inter-school event for the first time and ensured smooth technical coordination.'
  },
  {
    unit: 'U-03',
    title: 'Digital Media & Instagram Management',
    body: "Managed the School Student Council's Instagram page, improving digital communication and engagement through structured content and consistent updates."
  },
  {
    unit: 'U-04',
    title: 'TEDx Event Videography Collaboration',
    body: 'Collaborated with peers on videography production for a TEDx event, contributing to technical execution and media coordination.'
  }
];

export const SKILLS_JSON = `{
  "languages":    ["JavaScript", "TypeScript", "Python", "SQL", "Dart"],
  "frontend":     ["React.js", "Next.js", "HTML5/CSS3", "Tailwind CSS"],
  "backend":      ["Node.js", "Supabase", "Neon Postgres", "PostgreSQL RPCs"],
  "architecture": ["WebSockets", "Row Level Security", "REST APIs", "Payments"],
  "domains":      ["Full-Stack Dev", "Cybersecurity", "Blockchain"],
  "tools":        ["Git/GitHub", "Vercel", "Figma"]
}`;
