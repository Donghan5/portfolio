// UI strings. Proper nouns and technical terms (GitHub, CI/CD, smoke test) stay in English.
export const en = {
  meta: {
    homeTitle: 'Donghan Kim — Software Engineer, Systems & Infrastructure',
    statusTitle: 'Status — donghank.website',
    description:
      'Donghan Kim, 42 Paris student, seeking a backend, infrastructure, or DevOps internship in Paris or Seoul from July 2027, 6 months or longer.',
  },
  skip: 'Skip to content',
  nav: {
    label: 'Main',
    language: 'Language',
    languageNames: { en: 'English', fr: 'Français', ko: '한국어' },
    theme: {
      toDark: 'Switch to dark mode',
      toLight: 'Switch to light mode',
    },
    projects: 'Projects',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    viewProjects: 'View projects',
  },
  projects: {
    title: 'Selected projects',
    more: 'Other projects',
    source: 'Source',
    verification: 'Verification',
    inProgress: 'In progress',
  },
  skills: {
    title: 'Technical skills',
    groups: {
      systems: 'Systems',
      networking: 'Networking',
      infrastructure: 'Infrastructure',
      development: 'Development',
    },
  },
  about: {
    title: 'About',
    background: 'Background',
  },
  availability: {
    role: 'Looking for',
    when: 'When',
    where: 'Where',
    languages: 'Languages',
  },
  notes: {
    title: 'Writing',
    all: 'All notes on Medium',
  },
  contact: {
    title: 'Contact',
    lead: 'Hiring an intern? Email is the fastest way to reach me.',
    labels: {
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      medium: 'Medium',
    },
  },
  footer: {
    status: 'Status',
    source: 'Site source',
  },
  notFound: {
    title: 'Page not found',
    body: 'There is nothing at this address. It may have moved, or the link has a typo.',
    home: 'Go to the home page',
    status: 'Site status',
  },
  status: {
    title: 'Status',
    intro:
      'How this site is built and deployed. No uptime or latency monitoring is set up yet, so this page shows build metadata and links to the pipeline, not live measurements.',
    deployment: 'Deployment',
    platform: 'Platform',
    platformValue: 'Vercel · static build, no server, database, or secrets',
    commit: 'Commit',
    branch: 'Branch',
    builtAt: 'Built',
    localBuild: 'Local build, not deployed',
    pipelineTitle: 'CI/CD',
    pipeline:
      'A push to main runs CI. Once CI passes, the CD workflow deploys to Vercel, promotes the deployment, runs a smoke test against the live domain, and rolls back automatically if that test fails.',
    badges: 'Latest workflow runs on main',
    ciBadgeAlt: 'GitHub Actions CI status for main',
    cdBadgeAlt: 'GitHub Actions CD status for main',
    allRuns: 'All runs on GitHub Actions',
    docs: 'Documentation',
    architecture: 'Architecture',
    runbookPipeline: 'Runbook: deploy pipeline',
    cdRecord: 'CD verification record',
    runbookDown: 'Runbook: site is down',
    runbookRollback: 'Runbook: roll back a deploy',
    runbookDomain: 'Runbook: domain & TLS renewal',
  },
};

export type Dictionary = typeof en;
