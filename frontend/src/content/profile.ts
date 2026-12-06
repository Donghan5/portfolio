// TODO(donghan): 번역 검토 — fr / ko 문구는 초안이다.
import type { Availability, Profile } from './types';

const email = 'donghank@student.42.fr';

export const profile: Profile = {
  name: 'Donghan Kim',
  siteUrl: 'https://www.donghank.website',
  siteRepoUrl: 'https://github.com/Donghan5/portfolio',
  seeking: {
    en: 'Seeking an internship · Backend / Infrastructure / DevOps · from July 2027, 6+ months',
    fr: 'Recherche un stage · Backend / Infrastructure / DevOps · à partir de juillet 2027, 6 mois ou plus',
    ko: '인턴십 구직 중 · Backend / Infrastructure / DevOps · 2027년 7월부터, 6개월 이상',
  },
  headline: {
    en: ['Student at 42 Paris (RNCP 7),', 'from packets to platforms.'],
    fr: ['Étudiant à 42 Paris (RNCP 7),', 'des paquets aux plateformes.'],
    ko: ['42 Paris(RNCP 7) 재학생,', '패킷에서 플랫폼까지.'],
  },
  pitch: {
    en: 'I want to work on backend services and the infrastructure under them. My evidence is systems and network code I wrote from scratch: an HTTP server on epoll, a memory allocator on mmap, a BGP EVPN lab (in progress), and the CI-gated pipeline that deploys this site.',
    fr: 'Je veux travailler sur des services backend et l’infrastructure qui les porte. Mes preuves : du code système et réseau écrit de zéro, avec un serveur HTTP sur epoll, un allocateur mémoire sur mmap, un labo BGP EVPN (en cours) et le pipeline, conditionné par la CI, qui déploie ce site.',
    ko: '백엔드 서비스와 그 아래 인프라를 다루는 일을 하고 싶습니다. 근거는 처음부터 직접 작성한 시스템·네트워크 코드입니다. epoll 기반 HTTP 서버, mmap 기반 메모리 할당기, BGP EVPN 실습망(진행 중), 그리고 CI를 통과한 커밋만 이 사이트에 배포하는 파이프라인입니다.',
  },
  intro: {
    en: 'I’m Donghan, a 42 Paris student (RNCP 7) looking for an internship of 6 months or longer, starting July 2027, in Paris or Seoul. I learn by building each layer myself: routing, memory, servers, and the clusters they run on.',
    fr: 'Je suis Donghan, étudiant à 42 Paris (RNCP 7), à la recherche d’un stage de 6 mois ou plus à partir de juillet 2027, à Paris ou à Séoul. J’apprends en construisant chaque couche moi-même : le routage, la mémoire, les serveurs et les clusters sur lesquels ils tournent.',
    ko: '42 Paris(RNCP 7)에서 공부하는 김동한입니다. 2027년 7월부터 파리 또는 서울에서 6개월 이상 인턴십을 찾고 있습니다. 라우팅, 메모리, 서버, 그리고 그 서버가 돌아가는 클러스터까지 각 계층을 직접 만들며 배웁니다.',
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
