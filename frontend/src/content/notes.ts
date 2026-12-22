// TODO(donghan): review translation — the fr / ko titles are drafts.
import type { Note } from './types';

// Medium write-ups. Add `url` and set status to 'published' when a post goes live.
export const notes: Note[] = [
  {
    kind: 'ADR',
    title: {
      en: 'Retiring my portfolio’s RAG chatbot',
      fr: 'Retirer le chatbot RAG de mon portfolio',
      ko: '포트폴리오의 RAG 챗봇을 내린 이유',
    },
    status: 'planned',
  },
  {
    kind: '42 · notes',
    title: {
      en: 'webserv: building an epoll event loop in C++98',
      fr: 'webserv : construire une boucle d’événements epoll en C++98',
      ko: 'webserv: C++98로 epoll 이벤트 루프 만들기',
    },
    status: 'planned',
  },
  {
    kind: '42 · notes',
    title: {
      en: 'BADASS: what EVPN over VXLAN taught me about routing',
      fr: 'BADASS : ce qu’EVPN sur VXLAN m’a appris sur le routage',
      ko: 'BADASS: VXLAN 위의 EVPN이 알려 준 라우팅',
    },
    status: 'planned',
  },
  {
    kind: 'debt log',
    title: {
      en: 'Paying down a year of tech debt in a side project',
      fr: 'Rembourser un an de dette technique dans un projet perso',
      ko: '사이드 프로젝트에 쌓인 1년치 기술 부채 갚기',
    },
    status: 'planned',
  },
];
