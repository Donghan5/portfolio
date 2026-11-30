// TODO(donghan): 번역 검토 — fr / ko 문구는 초안이다.
import type { MentionedProject, Project } from './types';

export const projects: Project[] = [
  {
    slug: 'webserv',
    title: 'webserv',
    layer: 'services',
    status: 'done',
    language: 'C++',
    summary: {
      en: 'HTTP/1.1 server in C++98: epoll loop, non-blocking CGI, virtual hosts, graceful shutdown.',
      fr: 'Serveur HTTP/1.1 en C++98 : boucle epoll, CGI non bloquant, virtual hosts, arrêt propre.',
      ko: 'C++98로 만든 HTTP/1.1 서버: epoll 루프, non-blocking CGI, virtual host, graceful shutdown.',
    },
    stack: ['c++98', 'epoll', 'cgi'],
    repoUrl: 'https://github.com/Donghan5/webserv',
    featured: true,
  },
  {
    slug: 'inception-of-things',
    title: 'Inception of Things',
    layer: 'platform',
    status: 'done',
    language: 'Shell',
    summary: {
      en: 'K3s and k3d clusters provisioned with Vagrant, apps delivered through Argo CD.',
      fr: 'Clusters K3s et k3d provisionnés avec Vagrant, applications livrées via Argo CD.',
      ko: 'Vagrant로 K3s·k3d 클러스터를 프로비저닝하고, Argo CD로 앱을 배포.',
    },
    stack: ['kubernetes', 'argo cd', 'vagrant'],
    repoUrl: 'https://github.com/Donghan5/inception-of-things',
    featured: true,
  },
  {
    // TODO(donghan): 확인 필요 — 예전 portfolio.json 문구(Scaleway, Nginx, WordPress, MariaDB, TLS)를 바탕으로 썼다.
    slug: 'cloud-1',
    title: 'cloud-1',
    layer: 'platform',
    status: 'done',
    language: 'YAML',
    summary: {
      en: 'Ansible playbooks that provision Scaleway VMs and deploy Nginx, WordPress, and MariaDB with TLS.',
      fr: 'Playbooks Ansible qui provisionnent des VM Scaleway et déploient Nginx, WordPress et MariaDB avec TLS.',
      ko: 'Scaleway VM을 프로비저닝하고 Nginx, WordPress, MariaDB를 TLS와 함께 배포하는 Ansible playbook.',
    },
    stack: ['ansible', 'nginx', 'scaleway'],
    repoUrl: 'https://github.com/Donghan5/cloud-1',
    featured: true,
  },
  {
    slug: 'chatapp',
    title: 'chatapp',
    layer: 'services',
    status: 'done',
    language: 'TypeScript',
    summary: {
      en: 'Real-time chat with PostgreSQL and Kafka, deployed on Kubernetes.',
      fr: 'Chat en temps réel avec PostgreSQL et Kafka, déployé sur Kubernetes.',
      ko: 'PostgreSQL과 Kafka를 쓰는 실시간 채팅, Kubernetes에 배포.',
    },
    stack: ['typescript', 'kafka', 'postgres'],
    repoUrl: 'https://github.com/Donghan5/chatapp',
    featured: true,
  },
  {
    // TODO(donghan): 할당 전략(zone, bin 크기 등)을 한 줄로 적고, 저장소 URL을 넣을 것.
    slug: 'malloc',
    title: 'malloc',
    layer: 'systems',
    status: 'done',
    language: 'C',
    summary: {
      en: 'A replacement for the libc allocator, built on mmap.',
      fr: 'Un remplaçant de l’allocateur de la libc, construit sur mmap.',
      ko: 'mmap 위에 만든 libc allocator 대체 구현.',
    },
    stack: ['c', 'mmap'],
    repoUrl: 'https://github.com/Donghan5',
    featured: true,
  },
  {
    // TODO(donghan): 저장소 URL을 넣을 것.
    slug: 'badass',
    title: 'BADASS',
    layer: 'network',
    status: 'in-progress',
    language: 'Shell',
    summary: {
      en: 'BGP EVPN over VXLAN in a simulated network.',
      fr: 'BGP EVPN sur VXLAN dans un réseau simulé.',
      ko: '시뮬레이션 네트워크에서 VXLAN 위에 BGP EVPN 구성.',
    },
    stack: ['bgp', 'evpn', 'vxlan'],
    repoUrl: 'https://github.com/Donghan5',
    featured: true,
  },
  {
    // TODO(donghan): 챗봇 제거 후 메인에서 내림(featured: false). 다시 올릴지, 문구가 맞는지 확인.
    slug: 'portfolio',
    title: 'Portfolio Website',
    layer: 'services',
    status: 'done',
    language: 'TypeScript',
    summary: {
      en: 'This site: a static React and TypeScript build on Vercel, with one typed source for its content.',
      fr: 'Ce site : un build statique React et TypeScript sur Vercel, avec une seule source typée pour le contenu.',
      ko: '이 사이트: Vercel에 올린 React·TypeScript 정적 빌드, 내용은 타입이 있는 한 곳에서 관리.',
    },
    stack: ['react', 'typescript', 'vercel'],
    repoUrl: 'https://github.com/Donghan5/portfolio',
    featured: false,
  },
];

// ML projects: mentioned under the grid as GitHub links only.
export const mentionedProjects: MentionedProject[] = [
  {
    title: 'Total Perspective Vortex',
    repoUrl: 'https://github.com/Donghan5/total-perspective-vortex',
  },
  {
    title: 'Multilayer Perceptron',
    repoUrl: 'https://github.com/Donghan5/multilayer_perceptron',
  },
];
