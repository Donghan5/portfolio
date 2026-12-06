// TODO(donghan): 번역 검토 — fr / ko 문구는 초안이다.
import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'ft_transcendence',
    title: 'ft_transcendence',
    layer: 'services',
    status: 'done',
    language: 'TypeScript',
    summary: {
      en: 'A real-time multiplayer 3D Pong app with a Babylon.js client and a Fastify server that runs the game simulation and streams updates over WebSocket.',
      fr: 'Une application de Pong 3D multijoueur en temps réel avec un client Babylon.js et un serveur Fastify qui simule les parties et transmet les mises à jour via WebSocket.',
      ko: 'Babylon.js로 화면을 렌더링하고 Fastify 서버에서 게임을 시뮬레이션해 WebSocket으로 상태를 전송하는 실시간 멀티플레이어 3D Pong 앱입니다.',
    },
    stack: ['babylon.js', 'fastify', 'websocket', 'sqlite'],
    repoUrl: 'https://github.com/Donghan5/ft_transcendence',
    featured: true,
  },
  {
    slug: 'webserv',
    title: 'webserv',
    layer: 'services',
    status: 'done',
    language: 'C++',
    summary: {
      en: 'HTTP/1.1 server in C++98 on a single epoll loop: static files, non-blocking CGI, virtual hosts. Load-tested at about 1.7k req/s on one core, with the failure modes it hit written down.',
      fr: 'Serveur HTTP/1.1 en C++98 sur une seule boucle epoll : fichiers statiques, CGI non bloquant, virtual hosts. Testé en charge à environ 1,7k req/s sur un cœur, avec les défaillances observées.',
      ko: 'C++98로 만든 단일 epoll 루프 HTTP/1.1 서버: 정적 파일, non-blocking CGI, virtual host. 한 코어에서 약 1.7k req/s까지 부하 테스트하고, 드러난 한계를 기록했습니다.',
    },
    stack: ['c++98', 'epoll', 'cgi'],
    repoUrl: 'https://github.com/Donghan5/webserv',
    evidenceUrl:
      'https://github.com/Donghan5/portfolio/blob/main/docs/verification/webserv/README.md',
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
    slug: 'malloc',
    title: 'malloc',
    layer: 'systems',
    status: 'done',
    language: 'C',
    summary: {
      en: 'This C shared library replaces malloc, free, and realloc with mmap zones and size classes. Benchmarked against glibc: at most 2.5× slower for short-lived small blocks, 86–155× slower with 1,000 blocks live, because every free walks one list.',
      fr: 'Cette bibliothèque partagée en C remplace malloc, free et realloc avec des zones mmap et des classes de taille. Comparée à glibc : au plus 2,5× plus lente pour des petits blocs de courte durée, 86 à 155× plus lente avec 1 000 blocs alloués, car chaque free parcourt une seule liste.',
      ko: 'mmap 영역과 크기 등급으로 malloc, free, realloc을 대체하는 C 공유 라이브러리입니다. glibc와 비교하면 수명이 짧은 작은 블록에서는 최대 2.5배 느렸고, 블록 1,000개가 할당된 상태에서는 free가 리스트 하나를 끝까지 훑기 때문에 86~155배 느렸습니다.',
    },
    stack: ['c', 'mmap', 'pthread'],
    repoUrl: 'https://github.com/Donghan5/malloc',
    evidenceUrl:
      'https://github.com/Donghan5/portfolio/blob/main/docs/verification/malloc/README.md',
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
    slug: 'total-perspective-vortex',
    title: 'Total Perspective Vortex',
    layer: 'machine learning',
    status: 'done',
    language: 'Python',
    summary: {
      en: 'An EEG classification pipeline that preprocesses EDF recordings, trains subject-specific CSP + LDA models, and evaluates them on held-out runs.',
      fr: 'Un pipeline de classification EEG qui prétraite les enregistrements EDF, entraîne des modèles CSP + LDA par sujet et les évalue sur des sessions exclues de l’entraînement.',
      ko: 'EDF 형식의 EEG 데이터를 전처리하고 참가자별 CSP + LDA 모델을 학습해, 학습에 사용하지 않은 실험 데이터로 평가하는 파이프라인입니다.',
    },
    stack: ['mne', 'scikit-learn', 'csp', 'lda'],
    repoUrl: 'https://github.com/Donghan5/total-perspective-vortex',
    featured: true,
  },
  {
    slug: 'multilayer_perceptron',
    title: 'Multilayer Perceptron',
    layer: 'machine learning',
    status: 'done',
    language: 'Python',
    summary: {
      en: 'A neural network built from scratch in NumPy for binary classification, with backpropagation, early stopping, and a comparison of SGD and Adam.',
      fr: 'Un réseau neuronal de classification binaire implémenté à partir de zéro avec NumPy, avec rétropropagation, arrêt anticipé et comparaison de SGD et Adam.',
      ko: 'NumPy로 이진 분류 신경망을 직접 구현하고, 역전파와 조기 종료를 적용해 SGD와 Adam의 학습 과정을 비교한 프로젝트입니다.',
    },
    stack: ['numpy', 'backpropagation', 'sgd', 'adam'],
    repoUrl: 'https://github.com/Donghan5/multilayer_perceptron',
    featured: true,
  },
  {
    // TODO(donghan): 자동 롤백은 운영에서 한 번 검증한 뒤에 이 문구를 확정한다 (docs/runbooks/deploy-pipeline.md).
    slug: 'portfolio',
    title: 'Portfolio Website',
    layer: 'platform',
    status: 'done',
    language: 'TypeScript',
    summary: {
      en: 'This site: prerendered in three languages, deployed by GitHub Actions only after CI passes, then checked live and rolled back if the check fails.',
      fr: 'Ce site : prérendu en trois langues, déployé par GitHub Actions seulement après la CI, puis vérifié en production et restauré si la vérification échoue.',
      ko: '이 사이트: 세 언어로 사전 렌더링하고, CI를 통과한 커밋만 GitHub Actions로 배포한 뒤 운영에서 확인하며, 실패하면 롤백합니다.',
    },
    stack: ['react', 'prerender', 'github actions', 'vercel'],
    repoUrl: 'https://github.com/Donghan5/portfolio',
    featured: true,
  },
];

// Shown first on the home page, in this order. Every slug must be featured.
export const spotlight = ['webserv', 'malloc', 'portfolio'];
