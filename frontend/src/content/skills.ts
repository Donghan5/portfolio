import type { SkillGroup } from './types';

// The three capability groups shown in the About section, in display order.
export const capabilities: SkillGroup[] = [
  {
    group: 'Software engineering',
    items: [
      'C/C++',
      'Python',
      'TypeScript',
      'APIs',
      'networking',
      'concurrency',
      'systems design',
    ],
  },
  {
    group: 'Machine learning',
    items: [
      'Signal processing',
      'model training',
      'evaluation',
      'retrieval systems',
      'ML fundamentals',
    ],
  },
  {
    group: 'Forward deployment',
    items: [
      'Docker',
      'Kubernetes',
      'GitOps',
      'cloud provisioning',
      'observability',
      'pragmatic integration',
    ],
  },
];

const toolGroups: SkillGroup[] = [
  {
    group: 'Languages',
    items: ['C', 'C++', 'Python', 'Go', 'TypeScript', 'Bash', 'Assembly'],
  },
  {
    group: 'Web and backend',
    items: [
      'React',
      'Tailwind CSS',
      'Node.js',
      'NestJS',
      'FastAPI',
      'Gin',
      'Socket.io',
      'REST APIs',
    ],
  },
  {
    group: 'Data and messaging',
    items: ['PostgreSQL', 'MariaDB', 'Redis', 'Kafka'],
  },
  {
    group: 'Infrastructure and DevOps',
    items: [
      'Linux',
      'Docker',
      'Kubernetes',
      'K3s',
      'Argo CD',
      'Vagrant',
      'Ansible',
      'Scaleway',
      'Nginx',
      'CI/CD',
      'Git',
    ],
  },
  {
    group: 'ML libraries and methods',
    items: [
      'NumPy',
      'pandas',
      'scikit-learn',
      'MNE',
      'Backpropagation',
      'Deep learning',
      'Linear regression',
    ],
  },
];

export const skills: SkillGroup[] = [...capabilities, ...toolGroups];
