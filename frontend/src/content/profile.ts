// TODO(donghan): 번역 검토 — fr / ko 문구는 초안이다.
import type { Availability, Profile } from './types';

export const profile: Profile = {
  name: 'Donghan Kim',
  email: 'donghank@student.42.fr',
  siteUrl: 'https://www.donghank.website',
  siteRepoUrl: 'https://github.com/Donghan5/portfolio_RAG',
  seeking: {
    en: 'Seeking an internship · Backend / Infrastructure / DevOps · from July 2027, 6+ months',
    fr: 'Recherche un stage · Backend / Infrastructure / DevOps · à partir de juillet 2027, 6 mois ou plus',
    ko: '인턴십 구직 중 · Backend / Infrastructure / DevOps · 2027년 7월부터, 6개월 이상',
  },
  headline: {
    en: ['Student engineer,', 'from packets to platforms.'],
    fr: ['Élève ingénieur,', 'des paquets aux plateformes.'],
    ko: ['패킷에서 플랫폼까지,', '직접 만들며 배우는 엔지니어.'],
  },
  intro: {
    en: 'I’m Donghan, a 42 Paris student (RNCP 7) looking for an internship of 6 months or longer, starting July 2027, in Paris or Seoul. I learn by building each layer myself: routing, memory, servers, and the clusters they run on.',
    fr: 'Je suis Donghan, étudiant à 42 Paris (RNCP 7), à la recherche d’un stage de 6 mois ou plus à partir de juillet 2027, à Paris ou à Séoul. J’apprends en construisant chaque couche moi-même : le routage, la mémoire, les serveurs et les clusters sur lesquels ils tournent.',
    ko: '42 Paris(RNCP 7)에서 공부하는 김동한입니다. 2027년 7월부터 파리 또는 서울에서 6개월 이상 인턴십을 찾고 있습니다. 라우팅, 메모리, 서버, 그리고 그 서버가 돌아가는 클러스터까지 각 계층을 직접 만들며 배웁니다.',
  },
  links: {
    email: { label: 'email', href: 'mailto:donghank@student.42.fr' },
    linkedin: {
      label: 'linkedin',
      href: 'https://www.linkedin.com/in/donghan-kim01',
    },
    github: { label: 'github', href: 'https://github.com/Donghan5' },
    medium: { label: 'medium', href: 'https://medium.com/@donghan.kim02' },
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
