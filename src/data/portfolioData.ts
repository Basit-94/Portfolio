export type DoorId = 'ai-systems' | 'full-stack' | 'backend' | 'algorithms' | 'terminal';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  doorId: Exclude<DoorId, 'terminal'>;
  category: string;
  featured: boolean;
  award?: string;
  metrics: string;
  description: string;
  longDescription: string;
  architecturePoints: string[];
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  // Optional: drop an .mp4 in public/videos/ and set videoUrl to play it inside the 3D PC monitor
  videoUrl?: string;
  posterUrl?: string;
}

export interface DoorSpec {
  id: DoorId;
  navLabel: string;
  plateTop: string;
  plateBottom: string;
  color: string;
  colorDark: string;
  spillColor: string;
  tagline: string;
  description: string;
  highlights: string[];
  secret?: boolean;
}

export interface StoryChapter {
  id: string;
  year: string;
  when: string;
  role: string;
  org: string;
  location: string;
  badge?: string;
  bullets: string[];
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  badge: string;
  items: { name: string; detail: string }[];
}

export const PROFILE = {
  firstName: 'Basit',
  fullName: 'Abdul Basit Siddiqui',
  shortRole: 'Software Engineer',
  location: 'Kolkata, India',
  timezone: 'Asia/Kolkata',
  email: 'abdulsiddiqui0605@gmail.com',
  phone: '+91-8777476187',
  resumePath: '/Abdul_Basit_Siddiqui_Resume.pdf',
  github: 'https://github.com/Basit-94',
  linkedin: 'https://linkedin.com/in/abdul-basit-siddiqui-7a3a38309',
  leetcode: 'https://leetcode.com/u/Basit_ABS/',
  wapsiUrl: 'https://wapsi-amber.vercel.app/',
  // Drop your cutout image at public/portrait.webp and set this to '/portrait.webp'
  portraitSrc: null as string | null,
};

export const FLIP_ROLES = [
  'AI Systems Builder',
  'Full-Stack Engineer',
  'Java Backend Dev',
  'DSA Problem Solver',
  'Wapsi Co-Creator',
];

export const LOADER_PILLS = [
  { label: 'Abdul Basit', bg: '#1F1C1C', fg: '#ECE8E4', dir: 1 },
  { label: 'AI Systems', bg: '#22304a', fg: '#ECE8E4', dir: -1 },
  { label: 'Full-Stack Web', bg: '#4a3540', fg: '#ECE8E4', dir: 1 },
  { label: 'Java & Backend', bg: '#7a8670', fg: '#F3EEEC', dir: -1 },
  { label: 'Algorithms & DSA', bg: '#a4552c', fg: '#F3EEEC', dir: 1 },
  { label: 'Terminal Shell', bg: '#C4B0B0', fg: '#1A1818', dir: -1 },
];

export const DOORS: DoorSpec[] = [
  {
    id: 'ai-systems',
    navLabel: 'AI Systems',
    plateTop: 'AI SYSTEMS',
    plateBottom: 'ARCHITECT',
    color: '#22304a',
    colorDark: '#192338',
    spillColor: 'rgba(58, 92, 152, 0.34)',
    tagline: 'Conversational AI & Statutory Intelligence',
    description:
      'Production-minded AI applications built for real human workflows — from multi-lingual tax filing across 23 Indic languages to autonomous regulatory diffing.',
    highlights: [
      'Wapsi — Top 250 / 13,000+ teams across India',
      'RegDiff — Semantic AST statutory compliance engine',
      'RAG pipelines with Spring AI, pgvector & Pinecone',
    ],
  },
  {
    id: 'full-stack',
    navLabel: 'Full-Stack',
    plateTop: 'FULL-STACK',
    plateBottom: 'DEVELOPER',
    color: '#4a3540',
    colorDark: '#36262e',
    spillColor: 'rgba(138, 86, 114, 0.32)',
    tagline: 'Fast, Accessible Web Products End to End',
    description:
      'Clean React, Next.js & TypeScript products backed by real databases, thoughtful interaction design, and reliable edge deployments.',
    highlights: [
      'ForeverInvites (foreverinvites.in) — live SaaS builder',
      'Next.js, React 19, TypeScript, Drizzle ORM & Cloudflare',
      'Aura-Attendance real-time REST logging engine',
    ],
  },
  {
    id: 'backend',
    navLabel: 'Backend & Java',
    plateTop: 'JAVA &',
    plateBottom: 'BACKEND',
    color: '#7a8670',
    colorDark: '#606b57',
    spillColor: 'rgba(145, 168, 128, 0.34)',
    tagline: 'Resilient Distributed Systems & Internals',
    description:
      'Strong foundation in Java, Spring Boot internals, PostgreSQL indexing, concurrency control, and distributed transaction pipelines.',
    highlights: [
      'Zetheta HTTPE pipeline (Java, Spring Boot, Kafka)',
      'CockroachDB OCC & Redis distributed locks',
      'Spring Security (JWT), JPA/Hibernate L2 caching',
    ],
  },
  {
    id: 'algorithms',
    navLabel: 'DSA & Tools',
    plateTop: 'ALGORITHMS',
    plateBottom: '& TOOLS',
    color: '#a4552c',
    colorDark: '#824120',
    spillColor: 'rgba(208, 116, 62, 0.34)',
    tagline: 'Core CS Depth & Developer Automation',
    description:
      'LeetCode Medium/Hard mastery across dynamic programming, graphs, and segment trees — plus Python utilities built to improve everyday developer ergonomics.',
    highlights: [
      'Multi-dimensional DP, Dijkstra, DSU & Segment Trees',
      'BreakHeal smart ergonomic break daemon in Python',
      'Strong OS, DBMS (ACID/Normalization) & Networks',
    ],
  },
  {
    id: 'terminal',
    navLabel: 'Terminal',
    plateTop: 'SECRET',
    plateBottom: 'TERMINAL',
    color: '#262523',
    colorDark: '#1b1a18',
    spillColor: 'rgba(212, 180, 117, 0.3)',
    tagline: 'Interactive CLI Shell (Ctrl+K)',
    description:
      'Skip the scroll and talk directly to my portfolio shell. Run commands like wapsi, projects, skills, cat resume, or sudo hire basit.',
    highlights: [
      'Keyboard-first CLI with history & Tab completion',
      'Direct links to live apps, GitHub & Resume PDF',
      'Hidden Easter egg handshake protocol',
    ],
    secret: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'wapsi',
    title: 'Wapsi (वापसी) — AI Tax Intelligence Platform',
    subtitle: 'Conversational Tax Filing & Refund Engine across 23 Languages',
    doorId: 'ai-systems',
    category: 'Flagship AI',
    featured: true,
    award: 'Top 250 out of 13,000+ Teams Across India',
    metrics: '23 Indic Languages • Conversational • Form 16 Parser',
    description:
      'A breakthrough conversational tax platform tailored for first-time salary earners. Powered by "Munshi ji", an AI CA that reads employer-reported data, verifies rebates, and speaks 23 languages.',
    longDescription:
      'Wapsi addresses the steep intimidation barrier faced by millions filing their first tax returns in India. Instead of confronting users with confusing multi-page ITR schedules, Wapsi introduces "Munshi ji"—a friendly, localized AI tax concierge that initiates a human dialogue in 23 languages. Munshi ji cross-checks Form 16 deductions, simulates returns under both Old and New regimes, identifies unclaimed rebates (Section 87A, HRA, 80C), and displays transparent audit trails for every rupee before filing.',
    architecturePoints: [
      'Multi-lingual conversational flow engine supporting 23 Indian languages with phonetic transliteration.',
      'Intelligent Form 16 data extractor isolating TDS, Gross Salary, and Chapter VI-A deductions.',
      'Dynamic tax calculation engine computing dual-regime comparative liability in real time.',
      'Stateful interactive dialog system explaining tax rebates and refunds step by step.',
      'Sandboxed filing simulator ensuring privacy with zero unauthorized data transmission.',
    ],
    techStack: ['React', 'TypeScript', 'Node.js', 'AI / NLP', 'Tailwind CSS', 'Vercel'],
    demoUrl: 'https://wapsi-amber.vercel.app/',
    githubUrl: 'https://github.com/Basit-94/IncomeTax',
  },
  {
    id: 'regdiff',
    title: 'RegDiff — Autonomous Statutory Intelligence',
    subtitle: 'Continuous Regulatory Compliance & Difference Enclave',
    doorId: 'ai-systems',
    category: 'Flagship AI',
    featured: true,
    metrics: 'Semantic AST Diffing • Statutory Versioning • TypeScript',
    description:
      'An autonomous regulatory intelligence engine that tracks, parses, and identifies semantic statutory diffs across legal clauses and compliance frameworks.',
    longDescription:
      'RegDiff is a statutory intelligence engine designed to eliminate the manual overhead of legal compliance audits. It continuously monitors legislative revisions, decomposes legal texts into structured semantic clauses, and generates high-fidelity difference enclaves highlighting compliance impacts and mandated updates.',
    architecturePoints: [
      'Semantic differential parsing for legislative text changes and statutory clauses.',
      'Enclave architecture isolating compliance audit rules for reproducible verification.',
      'Structured change tree generation so teams can inspect delta impacts cleanly.',
    ],
    techStack: ['TypeScript', 'Node.js', 'System Architecture', 'AI / LLM'],
    githubUrl: 'https://github.com/Basit-94/RegDiff',
  },
  {
    id: 'foreverinvites',
    title: 'ForeverInvites — Wedding Website & E-Invite Builder',
    subtitle: 'Full-Stack SaaS Platform · foreverinvites.in',
    doorId: 'full-stack',
    category: 'Full-Stack SaaS',
    featured: true,
    award: 'Live Production SaaS · foreverinvites.in',
    metrics: 'Next.js • Drizzle ORM • LibSQL • Cloudflare Edge',
    description:
      'A full-stack wedding website and digital e-invitation platform where couples design interactive 3D invitations with live RSVP tracking, ceremony maps, timelines, music, and one-link WhatsApp sharing.',
    longDescription:
      'ForeverInvites (foreverinvites.in) empowers couples to build and publish luxury digital wedding invitations in minutes. It features a free core design studio with optional premium couture upgrades, a live visual canvas editor with mobile touch gestures, real-time RSVP tracking backed by Drizzle ORM & LibSQL, Google Maps venue directions, background music integration, and automated QA scripts deployed on Cloudflare Workers.',
    architecturePoints: [
      'Interactive visual canvas studio with drag/touch mobile gestures and live copy persistence.',
      'Real-time RSVP tracking and invitation management powered by Drizzle ORM & LibSQL.',
      'Cinematic 3D invitation reveals with Framer Motion, Lenis smooth scroll, and background audio.',
      'Deployed at the edge using OpenNext + Cloudflare Workers with automated dark-mode & SEO test suites.',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Drizzle ORM', 'LibSQL', 'Cloudflare'],
    demoUrl: 'https://foreverinvites.in',
    githubUrl: 'https://github.com/Basit-94/wedding-e-invitation',
  },
  {
    id: 'aura-attendance',
    title: 'Aura-Attendance: Real-Time Tracker',
    subtitle: 'Dynamic Logging & Strict REST Validation Engine',
    doorId: 'full-stack',
    category: 'Full-Stack',
    featured: false,
    metrics: 'Sub-50ms REST API • Input Validation • Structured Store',
    description:
      'High-reliability attendance logging engine with structured input validation, dynamic entry records, and low-latency API endpoints.',
    longDescription:
      'Built a streamlined attendance infrastructure system to manage, track, and log organizational attendance records. Implemented RESTful API endpoints with rigorous input validation schemas for dynamic data insertion and rapid query retrieval.',
    architecturePoints: [
      'Strict schema validation preventing corrupt or duplicate check-in payloads.',
      'Optimized query patterns for rapid timestamp range aggregation and daily roll calls.',
      'Responsive client dashboard for real-time presence visualization.',
    ],
    techStack: ['JavaScript', 'REST APIs', 'HTML5', 'CSS3', 'Backend Architecture'],
    githubUrl: 'https://github.com/Basit-94/Aura-Attendance',
  },
  {
    id: 'zetheta-httpe',
    title: 'HTTPE Distributed Transaction Pipeline',
    subtitle: 'High-Throughput Payment Engine (Zetheta Externship)',
    doorId: 'backend',
    category: 'Backend & Distributed',
    featured: true,
    metrics: 'Java • Spring Boot • Apache Kafka • CockroachDB',
    description:
      'Architected a fault-tolerant distributed transaction pipeline with Optimistic Concurrency Control and Redis distributed locks to eliminate double-charges.',
    longDescription:
      'Delivered during a 15-day Software Engineer externship at Zetheta Algorithms Private Limited. Focused on correctness under concurrent load, idempotent event processing with Kafka, and deadlock-free writes in CockroachDB.',
    architecturePoints: [
      'Event-driven transaction processing pipeline built with Java, Spring Boot, and Apache Kafka.',
      'CockroachDB Optimistic Concurrency Control (OCC) preventing write skew and deadlocks.',
      'Redis distributed locks enforcing strict idempotency to eliminate double-charge race conditions.',
    ],
    techStack: ['Java', 'Spring Boot', 'Apache Kafka', 'CockroachDB', 'Redis'],
  },
  {
    id: 'dsa-leetcode',
    title: 'Advanced DSA & Algorithmic Problem Solving',
    subtitle: 'Graph Theory, Segment Trees & Multi-Dimensional DP',
    doorId: 'algorithms',
    category: 'Algorithms',
    featured: false,
    metrics: 'LeetCode Med/Hard • O(N log N) • Java',
    description:
      'Comprehensive repository of optimal algorithmic solutions in Java focusing on Dynamic Programming, Dijkstra, Segment Trees, and Graph Traversal.',
    longDescription:
      'Deep-dive algorithmic challenge repository containing optimal solutions for complex computational problems. Specializes in multi-dimensional Dynamic Programming, Dijkstra and Bellman-Ford graph algorithms, Segment Trees with lazy propagation, and tree decomposition.',
    architecturePoints: [
      'Optimal time-complexity implementations with strict space bounds (O(V+E), O(N log N)).',
      'State-compressed Dynamic Programming matrices for memory optimization.',
      'Disjoint Set Union (DSU) and Segment Tree templates for range queries and cycle detection.',
    ],
    techStack: ['Java', 'Algorithms', 'Data Structures', 'Graph Theory', 'DP'],
    githubUrl: 'https://github.com/Basit-94/DSA-Leetcode',
    demoUrl: 'https://leetcode.com/u/Basit_ABS/',
  },
  {
    id: 'breakheal',
    title: 'BreakHeal — Developer Wellness Automation',
    subtitle: 'Smart Ergonomic Break Reminder & Session Scheduler',
    doorId: 'algorithms',
    category: 'Python & Tools',
    featured: false,
    metrics: 'Python • Event Scheduling • CLI Daemon',
    description:
      'A lightweight Python utility to prevent developer burnout and RSI by scheduling context-aware ergonomic breaks and tracking focused sessions.',
    longDescription:
      'BreakHeal is a cross-platform productivity and health companion built for engineers spending extended sessions in the terminal or IDE. Features configurable Pomodoro and 20-20-20 eye rest intervals with native desktop alerts.',
    architecturePoints: [
      'Background daemon monitoring active user session duration.',
      'Configurable threshold curves adapted to deep work workflows.',
      'Native system notifications and subtle sound chimes.',
    ],
    techStack: ['Python', 'Automation', 'CLI', 'System APIs'],
    githubUrl: 'https://github.com/Basit-94/BreakHeal',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'wapsi-2026',
    year: '2026',
    when: '2026 — National Recognition',
    role: 'Co-Creator & Full-Stack Architect',
    org: 'Wapsi (वापसी) — AI Tax Platform',
    location: 'India (National)',
    badge: 'Top 250 / 13,000+ Teams',
    bullets: [
      'Recognized among the Top 250 teams out of 13,000+ engineering teams across India.',
      'Engineered "Munshi ji", a conversational AI tax concierge supporting 23 Indian languages.',
      'Built automated Form 16 deduction parsing and dual-regime refund simulation with transparent audit trails.',
    ],
  },
  {
    id: 'zetheta-2026',
    year: '2026',
    when: 'Aug 2026',
    role: 'Software Engineer (Project Externship)',
    org: 'Zetheta Algorithms Private Limited',
    location: 'Remote / Bangalore',
    badge: 'Backend Systems',
    bullets: [
      'Completed the HTTPE distributed transaction project across an intensive 15-day engineering cycle.',
      'Architected an event-driven pipeline with Java, Spring Boot, and Apache Kafka.',
      'Implemented CockroachDB OCC and Redis distributed locks to eliminate double-charges and deadlocks.',
    ],
  },
  {
    id: 'codeflow-2025',
    year: '2025',
    when: '2025 — 36-hr Sprint',
    role: 'Hackathon Finalist & Lead Builder',
    org: 'CodeFlow (SREY 2K25)',
    location: 'Kolkata, India',
    badge: 'Finalist (32 Teams)',
    bullets: [
      'Built a full Cultural Heritage Preservation platform from scratch inside a 36-hour sprint.',
      'Designed a searchable artifact catalog to index, preserve, and browse regional heritage digitally.',
    ],
  },
  {
    id: 'education-2024',
    year: '2024',
    when: '2024 — 2028 · Ongoing',
    role: 'B.Tech in Computer Science & Engineering',
    org: "St. Thomas' College of Engineering & Technology (MAKAUT)",
    location: 'Kolkata, India',
    badge: 'B.Tech CSE',
    bullets: [
      'Deep coursework in Operating Systems, DBMS (ACID, Normalization), Computer Networks, and OOP.',
      'Consistent LeetCode Medium/Hard problem solver specializing in multi-dimensional DP and Graph Theory.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'backend',
    index: '01',
    title: 'Backend & Spring Internals',
    badge: 'Core Specialization',
    items: [
      { name: 'Java & Advanced DSA', detail: 'Collections, concurrency, memory model' },
      { name: 'Spring Boot & MVC', detail: 'REST controllers, profiles, Actuator' },
      { name: 'JPA / Hibernate', detail: 'L1/L2 caching, N+1 query resolution' },
      { name: 'Spring Security (JWT)', detail: 'Stateless auth filters, RBAC' },
      { name: 'Apache Kafka & Redis', detail: 'Event pipelines, distributed locks' },
    ],
  },
  {
    id: 'fullstack',
    index: '02',
    title: 'Full-Stack & Web Craft',
    badge: 'Modern Web',
    items: [
      { name: 'React 19', detail: 'Hooks, state architecture, portals' },
      { name: 'TypeScript & JS (ES6+)', detail: 'Strict typing, async patterns' },
      { name: 'Tailwind CSS', detail: 'Responsive design systems, motion' },
      { name: 'RESTful API Design', detail: 'Validation schemas, clean contracts' },
      { name: 'Node.js & Vite', detail: 'Tooling, bundling, fast DX' },
    ],
  },
  {
    id: 'data-ai',
    index: '03',
    title: 'Databases & AI Systems',
    badge: 'Data & RAG',
    items: [
      { name: 'PostgreSQL & SQL', detail: 'B-Tree/GIN indexing, ACID, normalization' },
      { name: 'CockroachDB', detail: 'Optimistic Concurrency Control (OCC)' },
      { name: 'Spring AI & pgvector', detail: 'Embeddings, similarity search, RAG' },
      { name: 'Pinecone', detail: 'Scalable vector retrieval' },
    ],
  },
  {
    id: 'cloud-cs',
    index: '04',
    title: 'Cloud, DevOps & Core CS',
    badge: 'Foundations',
    items: [
      { name: 'Docker & CI/CD', detail: 'Multi-stage builds, GitHub Actions' },
      { name: 'AWS (EC2, S3) & Vercel', detail: 'Deployments, object storage, edge' },
      { name: 'Git & Version Control', detail: 'Branch workflows, rebase, reviews' },
      { name: 'OS, DBMS & Networks', detail: 'Paging, threads, TCP/IP, HTTP/2' },
    ],
  },
];
