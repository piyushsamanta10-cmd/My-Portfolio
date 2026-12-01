export interface SkillItem {
  id: string;
  name: string;
  iconKey:
  | 'c'
  | 'python'
  | 'javascript'
  | 'react'
  | 'tailwindcss'
  | 'nodejs'
  | 'mongodb'
  | 'mysql';
  tag: string;
  summary: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  statusLabel: string;
  description: string;
  highlights: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshotUrl?: string;
  screenshotWebpUrl?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
  screenshotAlt?: string;
  screenshotFit?: 'cover' | 'contain';
  placeholderCategories?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  category?: string;
  credentialCode?: string;
  summary: string;
  assetType: 'image' | 'pdf';
  assetUrl: string;
  thumbnailUrl: string;
  thumbnailWebpUrl?: string;
  thumbnailWidth: number;
  thumbnailHeight: number;
  imageAlt: string;
  pageCount?: number;
  sourceUrl: string;
}

export const SITE_CONFIG = {
  brandMonogram: 'PS.',
  projectIdentity: 'Emerald Nexus',
  name: 'Piyush Samanta',
  title: 'CSE Student & Aspiring Software Developer',
  tagline: 'Building ideas into digital experiences.',
  heroIntro:
    'Computer Science & Engineering undergraduate exploring software architecture, problem-solving, and modern web & backend systems.',
  statusIndicator: 'CSE Undergrad · Exploring & Building',
  email: 'piyushsamanta0@gmail.com',
  githubUrl: 'https://github.com/piyushsamanta10-cmd',
  linkedinUrl: 'https://www.linkedin.com/in/piyush-samanta-7aaa082bb/',
  resumeUrl: '/resume/Piyush_Samanta_Resume.pdf',
  resumeFilename: 'Piyush_Samanta_Resume.pdf',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_CONTENT = {
  heading: 'A Little About Me',
  paragraphs: [
    "I'm Piyush, a Computer Science and Engineering student with a strong interest in software development and problem-solving. I enjoy exploring programming, learning new technologies, and turning ideas into practical digital experiences.",
    "I'm continuously working on improving my technical skills and building projects that help me grow as a developer.",
  ],
};

/**
 * Technical Skills — Organized by domain.
 * Expandable architecture: append new SkillItem objects or SkillCategory blocks here.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core languages used for foundational logic, scripting, and interactive applications.',
    items: [
      {
        id: 'c-lang',
        name: 'C',
        iconKey: 'c',
        tag: 'Systems & Foundations',
        summary: 'Procedural programming, memory concepts, and algorithmic problem-solving.',
      },
      {
        id: 'python',
        name: 'Python',
        iconKey: 'python',
        tag: 'Logic & Scripting',
        summary: 'Clean syntax for general-purpose development, automation, and problem-solving.',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        iconKey: 'javascript',
        tag: 'Web & Interactive UI',
        summary: 'Dynamic frontend interactions, asynchronous logic, and full-stack web scripting.',
      },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Component-driven interfaces and utility-first styling for responsive web applications.',
    items: [
      {
        id: 'react',
        name: 'React',
        iconKey: 'react',
        tag: 'UI Library',
        summary: 'Declarative component architecture, hooks, and interactive single-page user interfaces.',
      },
      {
        id: 'tailwindcss',
        name: 'Tailwind CSS',
        iconKey: 'tailwindcss',
        tag: 'Utility Styling',
        summary: 'Responsive layout systems, consistent design tokens, and modern dark glassmorphism styling.',
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Server-side runtime for building APIs and application logic.',
    items: [
      {
        id: 'nodejs',
        name: 'Node.js',
        iconKey: 'nodejs',
        tag: 'Runtime Environment',
        summary: 'Event-driven JavaScript runtime for server applications and backend services.',
      },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured and document-oriented persistence layers.',
    items: [
      {
        id: 'mongodb',
        name: 'MongoDB',
        iconKey: 'mongodb',
        tag: 'NoSQL Document Store',
        summary: 'Flexible JSON-like document schemas for modern web applications.',
      },
      {
        id: 'mysql',
        name: 'MySQL',
        iconKey: 'mysql',
        tag: 'Relational SQL',
        summary: 'Structured relational tables, schema design, and SQL querying.',
      },
    ],
  },
];

/**
 * Selected Projects — Centralized Project Data
 * Verified project summaries, stack tags, screenshots, and connected GitHub repositories.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'flight-management-system',
    index: '01',
    title: 'Flight Management System',
    statusLabel: 'CLI · MySQL',
    description:
      'Menu-driven Python CLI connected to a MySQL database via mysql.connector for browsing flights and food details, entering and booking tickets, managing customer records, and operating admin data-management menus.',
    highlights: [
      'View flights and onboard food details',
      'Ticket entry, booking, and customer records',
      'Admin data-management menus via MySQL',
    ],
    techStack: ['Python', 'MySQL', 'mysql.connector'],
    githubUrl: 'https://github.com/piyushsamanta10-cmd/FLight-Management-System',
    screenshotUrl: '/projects/flight-management-system.png',
    screenshotWebpUrl: '/projects/flight-management-system.webp',
    screenshotWidth: 1672,
    screenshotHeight: 941,
    screenshotAlt:
      'Flight Management System terminal execution showing Python CLI and MySQL database output',
  },
  {
    id: 'mini-project-1',
    index: '02',
    title: 'Mini Project 1 — DF YouTube',
    statusLabel: 'Static HTML',
    description:
      'Static category-based homepage built with HTML featuring embedded YouTube videos organized across music, cars, news, and coding for distraction-free browsing.',
    highlights: [
      'Static category-based homepage layout',
      'Embedded YouTube videos by topic',
      'Covers music, cars, news, and coding',
    ],
    techStack: ['HTML'],
    githubUrl: 'https://github.com/piyushsamanta10-cmd/Mini-Project-1',
    screenshotUrl: '/projects/mini-project-1.png',
    screenshotWebpUrl: '/projects/mini-project-1.webp',
    screenshotWidth: 801,
    screenshotHeight: 946,
    screenshotAlt: 'Mini Project 1 — DF YouTube static HTML homepage showing Music, Cars, News, and Coding categories',
    screenshotFit: 'contain',
  },
  {
    id: 'data-bridge',
    index: '03',
    title: 'Data Bridge',
    statusLabel: 'In-Memory Store',
    description:
      'Data processing and analytics workspace supporting CSV/XLSX uploads, parsing and normalization, duplicate and inconsistency detection, record traceability, metrics visualization, exports, and PDF audit reports using an in-memory store.',
    highlights: [
      'CSV/XLSX ingestion, parsing, and normalization',
      'Duplicate/inconsistency detection and traceability',
      'Recharts metrics, exports, and PDFKit audit reports (in-memory store)',
    ],
    techStack: [
      'React',
      'Vite',
      'Recharts',
      'Node.js',
      'Express',
      'Multer',
      'SheetJS',
      'PDFKit',
    ],
    githubUrl: 'https://github.com/piyushsamanta10-cmd/data-bridge',
    screenshotUrl: '/projects/data-bridge.png',
    screenshotWebpUrl: '/projects/data-bridge.webp',
    screenshotWidth: 1918,
    screenshotHeight: 996,
    screenshotAlt: 'Data Bridge interface showing CSV and Excel file ingestion',
  },
  {
    id: 'serve-smart',
    index: '04',
    title: 'ServeSmart',
    statusLabel: 'In-Memory Store',
    description:
      'Campus maintenance request portal featuring seeded role-based demo accounts, technician ticket queues and filters, status update actions, and admin ticket assignment and reassignment backed by an in-memory store.',
    highlights: [
      'Campus maintenance requests with seeded role-based demo accounts',
      'Technician ticket queues, filters, and status actions',
      'Admin assignment and reassignment (in-memory store)',
    ],
    techStack: ['Next.js 14', 'React 18', 'CSS'],
    githubUrl: 'https://github.com/piyushsamanta10-cmd/Serve-Smart',
    screenshotUrl: '/projects/serve-smart.png',
    screenshotWebpUrl: '/projects/serve-smart.webp',
    screenshotWidth: 1918,
    screenshotHeight: 967,
    screenshotAlt: 'ServeSmart dashboard showing role-based campus service demo accounts',
  },
];

export const EDUCATION_DATA = [
  {
    id: 'kiit-btech',
    degree: 'Bachelor of Technology (B.Tech)',
    field: 'Computer Science and Engineering',
    institution: 'KIIT, Bhubaneswar',
    expectedGraduation: 'Expected Graduation: 2029',
    status: 'In Progress',
  },
];

/**
 * Certifications & Achievements — Verified credentials ordered by descending issue date,
 * with undated credentials placed last.
 */
export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'ignithon-2-0',
    title: 'Certificate of Participation — IGNITHON 2.0',
    issuer: 'K-1000 · KIIT Deemed University',
    issueDate: '26 September 2026',
    category: 'Participation',
    summary:
      'Participated in a 12-hour offline hackathon focused on collaborative, time-bound problem solving.',
    assetType: 'pdf',
    assetUrl: '/certificates/ignithon-2.0-certificate.pdf',
    thumbnailUrl: '/certificates/ignithon-2.0-preview.png',
    thumbnailWebpUrl: '/certificates/ignithon-2.0-preview.webp',
    thumbnailWidth: 2339,
    thumbnailHeight: 1653,
    imageAlt:
      'Certificate of Participation for IGNITHON 2.0 hackathon issued by K-1000, KIIT Deemed University to Piyush Samanta on 26 September 2026',
    pageCount: 1,
    sourceUrl:
      'https://www.linkedin.com/feed/update/urn:li:activity:7514349029267517440/',
  },
  {
    id: 'deloitte-cyber-job-simulation',
    title: 'Cyber Job Simulation',
    issuer: 'Forage for Deloitte',
    issueDate: '27 May 2026',
    category: 'Certificate of Completion',
    summary:
      'Completed practical cyber security tasks in Deloitte’s job simulation, including analysis and risk assessment.',
    assetType: 'image',
    assetUrl: '/certificates/deloitte-cyber-job-simulation.jpg',
    thumbnailUrl: '/certificates/deloitte-cyber-job-simulation.jpg',
    thumbnailWebpUrl: '/certificates/deloitte-cyber-job-simulation.webp',
    thumbnailWidth: 1028,
    thumbnailHeight: 742,
    imageAlt:
      'Certificate of Completion for Deloitte Cyber Job Simulation issued by Forage to Piyush Samanta on May 27, 2026',
    sourceUrl:
      'https://www.linkedin.com/feed/update/urn:li:activity:7465582228333355009/',
  },
  {
    id: 'introduction-to-generative-ai-studio',
    title: 'Introduction to Generative AI Studio',
    issuer: 'Simplilearn SkillUp · powered by Google Cloud',
    issueDate: '26 May 2026',
    credentialCode: '10272448',
    summary:
      'Completed an online introduction to using generative AI tools to build and deploy innovative solutions.',
    assetType: 'image',
    assetUrl: '/certificates/introduction-to-generative-ai-studio.jpg',
    thumbnailUrl: '/certificates/introduction-to-generative-ai-studio.jpg',
    thumbnailWebpUrl: '/certificates/introduction-to-generative-ai-studio.webp',
    thumbnailWidth: 1286,
    thumbnailHeight: 909,
    imageAlt:
      'Simplilearn SkillUp declaration of completion for Introduction to Generative AI Studio powered by Google Cloud, certificate code 10272448',
    sourceUrl:
      'https://www.linkedin.com/feed/update/urn:li:activity:7465040073357529089/',
  },
  {
    id: 'ai-skills-passport',
    title: 'AI Skills Passport',
    issuer: 'EY and Microsoft',
    summary:
      'Completed the general and employability sections, including at least one pathway in Sustainability, Business & Entrepreneurship, or Technology.',
    assetType: 'image',
    assetUrl: '/certificates/ai-skills-passport.jpg',
    thumbnailUrl: '/certificates/ai-skills-passport.jpg',
    thumbnailWebpUrl: '/certificates/ai-skills-passport.webp',
    thumbnailWidth: 1286,
    thumbnailHeight: 909,
    imageAlt:
      'Certificate of Completion for AI Skills Passport offered by EY and Microsoft issued to Piyush Samanta',
    sourceUrl:
      'https://www.linkedin.com/feed/update/urn:li:activity:7465980519587971072/',
  },
];
