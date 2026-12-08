import type { SkillGroup } from './types';

// Shown as plain text, in this order. List a skill only when a project shows it.
export const skills: SkillGroup[] = [
  {
    group: 'systems',
    skills: [
      { name: 'C', evidence: ['malloc'] },
      { name: 'Linux', evidence: ['malloc', 'webserv'] },
      { name: 'mmap', evidence: ['malloc'] },
      { name: 'epoll', evidence: ['webserv'] },
      { name: 'pthread', evidence: ['malloc'] },
      { name: 'System V IPC', evidence: ['lem-ipc'] },
      { name: 'ELF', evidence: ['nm'] },
    ],
  },
  {
    group: 'networking',
    skills: [
      { name: 'HTTP/1.1', evidence: ['webserv'] },
      { name: 'BGP EVPN', evidence: ['badass'] },
      { name: 'VXLAN', evidence: ['badass'] },
      { name: 'FRRouting', evidence: ['badass'] },
      { name: 'GNS3', evidence: ['badass'] },
    ],
  },
  {
    group: 'infrastructure',
    skills: [
      { name: 'Docker', evidence: ['badass', 'cloud-1'] },
      { name: 'Kubernetes (K3s, k3d)', evidence: ['inception-of-things'] },
      { name: 'Argo CD', evidence: ['inception-of-things'] },
      { name: 'Vagrant', evidence: ['inception-of-things'] },
      { name: 'Ansible', evidence: ['cloud-1'] },
      { name: 'Nginx', evidence: ['cloud-1'] },
      { name: 'GitHub Actions', evidence: ['portfolio'] },
    ],
  },
  {
    group: 'development',
    skills: [
      { name: 'C++98', evidence: ['webserv'] },
      { name: 'TypeScript', evidence: ['ft_transcendence', 'portfolio'] },
      {
        name: 'Python',
        evidence: ['total-perspective-vortex', 'multilayer_perceptron'],
      },
      { name: 'Shell', evidence: ['inception-of-things', 'badass'] },
    ],
  },
];
