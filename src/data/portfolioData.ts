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
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshotUrl?: string;
  screenshotAlt?: string;
  featured?: boolean;
  isPlaceholder: boolean;
}

export interface CredentialCategory {
  id: 'certifications' | 'courses' | 'hackathons' | 'achievements';
  title: string;
  description: string;
  items: Array<{
    title: string;
    issuer: string;
    date: string;
    credentialUrl?: string;
  }>;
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
 * GitHub repository URLs are connected below.
 * Supply screenshotUrl, description, techStack, and optional liveUrl here as project details are finalized.
 */
export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'flight-management-system',
    index: '01',
    title: 'Flight Management System',
    statusLabel: 'Details Pending',
    description:
      '[Editable Placeholder] Project overview, problem statement, and key features for Flight Management System have not been supplied yet. Update src/data/portfolioData.ts when ready.',
    techStack: ['Stack TBD'],
    githubUrl: 'https://github.com/piyushsamanta10-cmd/FLight-Management-System',
    liveUrl: '',
    screenshotUrl: '',
    screenshotAlt: 'Flight Management System project preview',
    featured: true,
    isPlaceholder: true,
  },
  {
    id: 'mini-project-1',
    index: '02',
    title: 'Mini Project 1',
    statusLabel: 'Details Pending',
    description:
      '[Editable Placeholder] Project summary, architecture notes, and outcomes for Mini Project 1 will be added here once details are provided.',
    techStack: ['Stack TBD'],
    githubUrl: 'https://github.com/piyushsamanta10-cmd/Mini-Project-1',
    liveUrl: '',
    screenshotUrl: '',
    screenshotAlt: 'Mini Project 1 project preview',
    isPlaceholder: true,
  },
  {
    id: 'data-bridge',
    index: '03',
    title: 'Data Bridge',
    statusLabel: 'Details Pending',
    description:
      '[Editable Placeholder] Project overview, workflow design, and implementation details for Data Bridge are awaiting input.',
    techStack: ['Stack TBD'],
    githubUrl: 'https://github.com/piyushsamanta10-cmd/data-bridge',
    liveUrl: '',
    screenshotUrl: '',
    screenshotAlt: 'Data Bridge project preview',
    isPlaceholder: true,
  },
  {
    id: 'serve-smart',
    index: '04',
    title: 'Serve Smart',
    statusLabel: 'Details Pending',
    description:
      '[Editable Placeholder] Project scope, core capabilities, and technical highlights for Serve Smart can be filled in once finalized.',
    techStack: ['Stack TBD'],
    githubUrl: 'https://github.com/piyushsamanta10-cmd/Serve-Smart',
    liveUrl: '',
    screenshotUrl: '',
    screenshotAlt: 'Serve Smart project preview',
    isPlaceholder: true,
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
 * Certifications & Achievements — Expandable & ready for future entries.
 * Intentionally empty until verified credentials are supplied.
 */
export const CREDENTIAL_CATEGORIES: CredentialCategory[] = [
  {
    id: 'certifications',
    title: 'Certifications',
    description: 'Verified technical certifications and credentials will be listed here as they are completed.',
    items: [],
  },
  {
    id: 'courses',
    title: 'Courses',
    description: 'Specialized coursework and developer bootcamps will appear here once added.',
    items: [],
  },
  {
    id: 'hackathons',
    title: 'Hackathons',
    description: 'Hackathon participation, prototypes, and team builds will be documented here.',
    items: [],
  },
  {
    id: 'achievements',
    title: 'Technical Achievements',
    description: 'Notable technical milestones and coding achievements will be added here over time.',
    items: [],
  },
];
