import type { ToolGroup } from './types';

// Grouped by stack layer (L1 → L4). Each tool lists the projects that use it.
// Placeholder until refactor/github-content fills this from the GitHub repos.
export const toolchain: ToolGroup[] = [
  {
    layer: 'services',
    tools: [
      {
        name: 'epoll',
        detail: 'event loop · non-blocking i/o',
        evidence: ['webserv'],
      },
    ],
  },
  {
    layer: 'platform',
    tools: [
      {
        name: 'Kubernetes',
        detail: 'k3s · k3d · argo cd',
        evidence: ['inception-of-things'],
      },
    ],
  },
];
