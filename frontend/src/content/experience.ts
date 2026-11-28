import type { Experience } from './types';

export const experience: Experience[] = [
  {
    org: '42 Paris',
    // TODO(donghan): 확인 필요 — 트랙명이 portfolio.json 안에서 'AI/Data branch'와
    // 'System, Network, Cybersecurity & OS track'으로 엇갈린다. 정확한 트랙을 role 또는 highlights에 추가할 것.
    role: 'RNCP Level 7',
    period: '2024 — present',
    summary:
      'Project-based computer science education spanning systems, infrastructure, web applications, data, and AI.',
    highlights: [
      "Pursuing an RNCP Level 7 (Master's equivalent) qualification.",
      'Built low-level foundations in C and C++ through project-based learning.',
      'Practiced system administration (Born2beRoot) and containerized deployment with Docker (Inception).',
      'Automated cloud infrastructure provisioning with Ansible on Scaleway (cloud-1).',
    ],
  },
  {
    org: 'Republic of Korea Army',
    role: 'Sergeant',
    period: '2020 — 2022',
    summary:
      'Led training and field operations, maintained equipment, and worked under high-accountability safety procedures.',
    highlights: [
      'Trained and led a team of soldiers in the field.',
      'Maintained equipment and facilities and ensured safety and security.',
      'Participated in demining operations.',
    ],
  },
];
