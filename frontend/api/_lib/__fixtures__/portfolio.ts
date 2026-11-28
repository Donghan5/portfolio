import type { Portfolio } from '../types';


export const portfolio: Portfolio = {
  profile: {
    name: 'Example Candidate',
    headline: 'Synthetic portfolio for local testing',
    summary: 'This fixture contains fictional portfolio data.',
    location: 'Example City',
    availability: 'Open to remote software engineering roles.',
    focusAreas: ['Software Engineering'],
    interests: ['Robotics'],
    links: [
      { label: 'Email', href: 'mailto:candidate@example.com' },
      { label: 'Repository', href: 'https://example.com/candidate' },
    ],
  },
  projects: [{
    slug: 'example-dashboard',
    title: 'Example Dashboard',
    tracks: ['Software Engineering'],
    label: 'Web development',
    description: 'A dashboard for fictional inventory.',
    evidence: 'Added filters to an inventory report.',
    tags: ['TypeScript'],
    featured: true,
  }],
  experience: [{
    org: 'Example Lab',
    role: 'Developer',
    period: '2024',
    summary: 'Maintained internal tools.',
    highlights: ['Built a reporting tool.'],
  }],
  skills: [{ group: 'Languages', items: ['TypeScript'] }],
  faq: [{ q: 'Is remote work an option?', a: 'Yes, remote roles are welcome.' }],
};
