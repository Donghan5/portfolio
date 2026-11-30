import type { ToolGroup } from './types';

export const toolchain: ToolGroup[] = [
  {
    layer: 'network',
    tools: [
      { name: 'GNS3', detail: 'network simulation', evidence: ['badass'] },
      {
        name: 'FRRouting',
        detail: 'routing in lab containers',
        evidence: ['badass'],
      },
      {
        name: 'BGP EVPN',
        detail: 'route exchange for vxlan',
        evidence: ['badass'],
      },
      { name: 'VXLAN', detail: 'layer 2 overlay', evidence: ['badass'] },
    ],
  },
  {
    layer: 'systems',
    tools: [
      {
        name: 'C',
        detail: 'shared library implementation',
        evidence: ['malloc'],
      },
      { name: 'mmap', detail: 'heap memory mapping', evidence: ['malloc'] },
      {
        name: 'pthread',
        detail: 'mutex for allocator state',
        evidence: ['malloc'],
      },
    ],
  },
  {
    layer: 'services',
    tools: [
      {
        name: 'epoll',
        detail: 'event loop · non-blocking i/o',
        evidence: ['webserv'],
      },
      {
        name: 'CGI',
        detail: 'external scripts via non-blocking pipes',
        evidence: ['webserv'],
      },
    ],
  },
  {
    layer: 'platform',
    tools: [
      {
        name: 'Vagrant',
        detail: 'virtual machine provisioning',
        evidence: ['inception-of-things'],
      },
      {
        name: 'K3s',
        detail: 'kubernetes clusters on virtual machines',
        evidence: ['inception-of-things'],
      },
      {
        name: 'k3d',
        detail: 'local kubernetes for gitops',
        evidence: ['inception-of-things'],
      },
      {
        name: 'Argo CD',
        detail: 'gitops application deployment',
        evidence: ['inception-of-things'],
      },
      {
        name: 'Ansible',
        detail: 'ubuntu host deployment',
        evidence: ['cloud-1'],
      },
      {
        name: 'Docker Compose',
        detail: 'wordpress service deployment',
        evidence: ['cloud-1'],
      },
    ],
  },
];
