// TODO(donghan): review translation — the fr / ko text is a draft.
import type { Availability, Profile } from './types';

const email = 'donghank@student.42.fr';

export const profile: Profile = {
  name: 'Donghan Kim',
  siteUrl: 'https://www.donghank.website',
  siteRepoUrl: 'https://github.com/Donghan5/portfolio',
  role: {
    en: 'Software Engineer — Systems & Infrastructure',
    fr: 'Ingénieur logiciel — Systèmes et infrastructure',
    ko: '소프트웨어 엔지니어 — 시스템 & 인프라',
  },
  statement: {
    en: 'I build software with a focus on systems programming, networking, and infrastructure.',
    fr: 'Je conçois des logiciels en me concentrant sur la programmation système, le réseau et l’infrastructure.',
    ko: '시스템 프로그래밍, 네트워크, 인프라를 중심으로 소프트웨어를 만듭니다.',
  },
  education: {
    en: '42 Paris · RNCP Level 7 Track',
    fr: '42 Paris · Parcours RNCP niveau 7',
    ko: '42 Paris · RNCP Level 7 과정',
  },
  heroStack: {
    en: ['C', 'Linux', 'Networking', 'Docker', 'Kubernetes'],
    fr: ['C', 'Linux', 'Réseau', 'Docker', 'Kubernetes'],
    ko: ['C', 'Linux', '네트워크', 'Docker', 'Kubernetes'],
  },
  seeking: {
    en: 'Seeking a backend, infrastructure, or DevOps internship from July 2027, for 6 months or longer, in Paris or Seoul.',
    fr: 'Je recherche un stage backend, infrastructure ou DevOps à partir de juillet 2027, de 6 mois ou plus, à Paris ou à Séoul.',
    ko: '2027년 7월부터 6개월 이상, 파리 또는 서울에서 backend, infrastructure, DevOps 인턴십을 찾고 있습니다.',
  },
  intro: {
    en: 'I study at 42 Paris on the RNCP Level 7 track, a project-based program where most of my work has been in systems and networking: a memory allocator, an HTTP server, a data center network lab, and Kubernetes deployments. I want to start on a backend or infrastructure team, working on the services and platforms other engineers rely on. Alongside that, I am developing machine learning skills through smaller projects.',
    fr: 'J’étudie à 42 Paris dans le parcours RNCP niveau 7, un cursus fondé sur des projets où j’ai surtout travaillé sur les systèmes et le réseau : un allocateur mémoire, un serveur HTTP, un labo de réseau de centre de données et des déploiements Kubernetes. Je souhaite commencer dans une équipe backend ou infrastructure, sur les services et les plateformes dont dépendent les autres ingénieurs. En parallèle, je développe des compétences en machine learning à travers des projets plus modestes.',
    ko: '42 Paris의 RNCP Level 7 과정에서 프로젝트 중심으로 공부하며 주로 시스템과 네트워크를 다뤘습니다. 메모리 할당기, HTTP 서버, 데이터센터 네트워크 실습망, Kubernetes 배포가 그 예입니다. 다른 엔지니어가 기대는 서비스와 플랫폼을 만드는 백엔드·인프라 팀에서 일을 시작하고 싶습니다. 머신러닝은 작은 프로젝트를 통해 따로 익히고 있습니다.',
  },
  links: {
    email: { label: 'email', handle: email, href: `mailto:${email}` },
    linkedin: {
      label: 'linkedin',
      handle: 'in/donghan-kim01',
      href: 'https://www.linkedin.com/in/donghan-kim01',
    },
    github: {
      label: 'github',
      handle: 'Donghan5',
      href: 'https://github.com/Donghan5',
    },
    medium: {
      label: 'medium',
      handle: '@donghan.kim02',
      href: 'https://medium.com/@donghan.kim02',
    },
  },
};

export const availability: Availability = {
  role: {
    en: 'Internship · backend, infra, DevOps',
    fr: 'Stage · backend, infra, DevOps',
    ko: '인턴십 · backend, infra, DevOps',
  },
  start: {
    en: 'From July 2027',
    fr: 'À partir de juillet 2027',
    ko: '2027년 7월부터',
  },
  duration: {
    en: '6 months or longer',
    fr: '6 mois ou plus',
    ko: '6개월 이상',
  },
  location: {
    en: 'Paris, France · Seoul, South Korea',
    fr: 'Paris, France · Séoul, Corée du Sud',
    ko: '프랑스 파리 · 대한민국 서울',
  },
  languages: {
    en: 'English · Français (B2) · 한국어',
    fr: 'English · Français (B2) · 한국어',
    ko: 'English · Français (B2) · 한국어',
  },
};
