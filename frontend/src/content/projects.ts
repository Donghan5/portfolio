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
      en: 'The project provisions K3s clusters with Vagrant and deploys an application to k3d through Argo CD.',
      fr: 'Le projet provisionne des clusters K3s avec Vagrant et déploie une application sur k3d via Argo CD.',
      ko: 'Vagrant로 K3s 클러스터를 구성하고 Argo CD로 k3d에 애플리케이션을 배포합니다.',
    },
    stack: ['k3s', 'k3d', 'argo cd', 'vagrant'],
    repoUrl: 'https://github.com/Donghan5/inception-of-things',
    featured: true,
  },
  {
    slug: 'cloud-1',
    title: 'cloud-1',
    layer: 'platform',
    status: 'done',
    language: 'YAML',
    summary: {
      en: 'Ansible and Docker Compose deploy WordPress to an Ubuntu host, with Nginx terminating TLS.',
      fr: 'Ansible et Docker Compose déploient WordPress sur un hôte Ubuntu où Nginx termine les connexions TLS.',
      ko: 'Ansible과 Docker Compose로 Ubuntu 호스트에 WordPress를 배포하고 Nginx에서 TLS 연결을 종료합니다.',
    },
    stack: ['ansible', 'docker compose', 'nginx', 'wordpress'],
    repoUrl: 'https://github.com/Donghan5/cloud-1',
    featured: true,
  },
  {
    slug: 'ecommerce_api',
    title: 'E-commerce API',
    layer: 'services',
    status: 'done',
    language: 'TypeScript',
    summary: {
      en: 'This e-commerce backend handles orders in NestJS and manages inventory in a Go service.',
      fr: 'Ce backend de commerce en ligne traite les commandes avec NestJS et gère les stocks dans un service Go.',
      ko: 'NestJS로 주문을 처리하고 Go 서비스로 재고를 관리하는 전자상거래 백엔드입니다.',
    },
    stack: ['nestjs', 'go', 'postgresql', 'redis'],
    repoUrl: 'https://github.com/Donghan5/ecommerce_api',
    featured: true,
  },
  {
    slug: 'malloc',
    title: 'malloc',
    layer: 'systems',
    status: 'done',
    language: 'C',
    summary: {
      en: 'This C shared library implements malloc, free, and realloc with mmap and size classes.',
      fr: 'Cette bibliothèque partagée en C implémente malloc, free et realloc avec mmap et des classes de taille.',
      ko: 'mmap과 크기 등급을 사용해 malloc, free, realloc을 구현한 C 공유 라이브러리입니다.',
    },
    stack: ['c', 'mmap', 'pthread'],
    repoUrl: 'https://github.com/Donghan5/malloc',
    featured: true,
  },
  {
    slug: 'badass',
    title: 'BADASS',
    layer: 'network',
    status: 'in-progress',
    language: 'Shell',
    summary: {
      en: 'This GNS3 and Docker lab models a data center network with BGP EVPN and VXLAN.',
      fr: 'Ce labo GNS3 et Docker modélise un réseau de centre de données avec BGP EVPN et VXLAN.',
      ko: 'GNS3와 Docker로 BGP EVPN과 VXLAN을 사용하는 데이터센터 네트워크를 구성하는 실습입니다.',
    },
    stack: ['gns3', 'frrouting', 'bgp evpn', 'vxlan'],
    repoUrl: 'https://github.com/Donghan5/badass',
    featured: true,
  },
  {
    // TODO(donghan): README가 없으므로 지원 옵션과 소켓 동작을 확인한다.
    slug: 'ft_ping',
    title: 'ft_ping',
    layer: 'network',
    status: 'done',
    language: 'C',
    summary: {
      en: 'This ping utility in C has separate modules for ICMP and socket handling.',
      fr: 'Cet utilitaire ping en C sépare le traitement ICMP et la gestion des sockets.',
      ko: 'ICMP 처리와 소켓 처리를 별도 모듈로 나눈 C 기반 ping 도구입니다.',
    },
    stack: ['c', 'icmp', 'sockets'],
    repoUrl: 'https://github.com/Donghan5/ft_ping',
    featured: true,
  },
  {
    slug: 'portfolio',
    title: 'Portfolio Website',
    layer: 'services',
    status: 'done',
    language: 'TypeScript',
    summary: {
      en: 'This static portfolio for backend, infrastructure, and DevOps internship applications keeps its content in TypeScript.',
      fr: 'Ce portfolio statique pour des candidatures en backend, infrastructure et DevOps centralise son contenu dans des fichiers TypeScript.',
      ko: '백엔드·인프라·DevOps 인턴십 지원용 정적 포트폴리오로, 콘텐츠를 TypeScript 파일에 모아 관리합니다.',
    },
    stack: ['typescript', 'vite'],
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
