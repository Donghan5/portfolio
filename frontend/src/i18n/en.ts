// UI strings. Command labels (`$ ls projects/`), nav path names, and
// project status stamps (`done`, `in progress`) are not translated.
export const en = {
  meta: {
    homeTitle: 'Donghan Kim — Backend / Infrastructure / DevOps intern',
    statusTitle: 'Status — donghank.website',
    description:
      'Donghan Kim, 42 Paris student, seeking a backend, infrastructure, or DevOps internship in Paris or Seoul from July 2027, 6 months or longer.',
  },
  skip: 'Skip to content',
  nav: {
    label: 'Main',
    language: 'Language',
    languageNames: { en: 'English', fr: 'Français', ko: '한국어' },
  },
  sections: {
    rail: 'Sections',
    man: 'Introduction',
  },
  man: {
    header: 'Systems Engineering Reference',
    name: 'student at 42 Paris, from packets to platforms',
  },
  toolchain: {
    intro:
      'Grouped by stack layer. Each tool links to the projects that use it.',
    evidence: 'evidence',
    layers: {
      network: {
        title: 'Network',
        blurb: 'Packets, routing, and the protocols between machines.',
      },
      systems: {
        title: 'Systems',
        blurb: 'Memory, processes, and the C underneath.',
      },
      services: {
        title: 'Services',
        blurb: 'Servers and APIs that answer requests.',
      },
      platform: {
        title: 'Platform',
        blurb: 'Clusters, provisioning, and delivery.',
      },
    },
  },
  contact: {
    open: 'Open',
  },
  hero: {
    contact: 'Get in touch',
    availability: 'Availability',
    github: 'GitHub',
  },
  projects: {
    code: 'repo',
    evidence: 'verification',
    spotlight: 'spotlight',
    more: 'more projects',
  },
  notes: {
    tagline: '— write-ups on Medium',
    all: 'All notes on Medium',
    planned: 'planned',
    published: 'read',
  },
  career: {
    now: 'Looking for a backend / infra / DevOps internship',
  },
  availability: {
    title: 'Availability',
    role: 'Looking for',
    when: 'When',
    where: 'Where',
    languages: 'Languages',
  },
  notFound: {
    title: 'Page not found',
    body: 'There is nothing at this address. It may have moved, or the link has a typo.',
    home: 'Go to the home page',
    status: 'System status',
  },
  footer: {
    cta: 'Hiring an intern? Let’s talk.',
    contact: 'Contact',
  },
  status: {
    back: '← donghank.website',
    liveMetrics: 'Live metrics: planned',
    title: 'System status',
    banner: 'Website operational',
    builtAt: 'built',
    components: 'Components',
    columns: {
      component: 'Component',
      status: 'Status',
      latency: 'Latency p50',
      uptime: 'Uptime 30d',
    },
    rows: {
      website: 'Website',
      websiteDetail: 'vercel · static build',
      domain: 'Domain & TLS',
      domainDetail: 'donghank.website · https',
      ci: 'CI pipeline',
      ciDetail: 'github actions',
      cd: 'CD pipeline',
      cdDetail: 'github actions → vercel',
      probe: 'Uptime probe',
      probeDetail: 'scheduled check',
    },
    operational: 'Operational',
    notMonitored: 'Not monitored',
    planned: 'planned',
    history: 'Website · last 60 days',
    noData: 'No data yet',
    historyLabel: 'Daily uptime bars, no data collected yet',
    daysAgo: '60 days ago',
    today: 'today',
    lastDeploy: 'Last deploy',
    localBuild: 'local build, not deployed',
    ciTitle: 'CI / CD on main',
    ciBadgeAlt: 'GitHub Actions CI status for main',
    cdBadgeAlt: 'GitHub Actions CD status for main',
    pipeline: 'push → CI → vercel deploy → smoke test → rollback on failure',
    ciLink: 'GitHub Actions',
    checks: 'Checks',
    tls: 'TLS certificate expires',
    probeFrequency: 'uptime probe frequency',
    staticValue: 'Static',
    staticDetail: 'no server, no database, no secrets at runtime',
    howItRuns: 'How it runs',
    architecture: 'Architecture',
    runbookDown: 'Runbook: site is down',
    runbookRollback: 'Runbook: roll back a deploy',
    runbookDomain: 'Runbook: domain & TLS renewal',
  },
};

export type Dictionary = typeof en;
