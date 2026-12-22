// TODO(donghan): review translation
import type { Dictionary } from './en';

export const ko: Dictionary = {
  meta: {
    homeTitle: '김동한 — 소프트웨어 엔지니어, 시스템 & 인프라',
    statusTitle: '상태 — donghank.website',
    description:
      '42 Paris 학생 김동한. 2027년 7월부터 파리 또는 서울에서 6개월 이상 backend, infrastructure, DevOps 인턴십을 찾고 있습니다.',
  },
  skip: '본문으로 건너뛰기',
  nav: {
    label: '주요 메뉴',
    language: '언어',
    languageNames: { en: 'English', fr: 'Français', ko: '한국어' },
    theme: {
      toDark: '다크 모드로 전환',
      toLight: '라이트 모드로 전환',
    },
    projects: '프로젝트',
    about: '소개',
    contact: '연락처',
  },
  hero: {
    viewProjects: '프로젝트 보기',
  },
  projects: {
    title: '주요 프로젝트',
    more: '다른 프로젝트',
    source: '소스 코드',
    verification: '검증 기록',
    inProgress: '진행 중',
  },
  skills: {
    title: '기술',
    groups: {
      systems: '시스템',
      networking: '네트워크',
      infrastructure: '인프라',
      development: '개발',
    },
  },
  about: {
    title: '소개',
    background: '이력',
  },
  availability: {
    role: '찾는 자리',
    when: '시기',
    where: '장소',
    languages: '언어',
  },
  notes: {
    title: '글',
    all: 'Medium에서 모든 글 보기',
  },
  contact: {
    title: '연락처',
    lead: '인턴을 찾고 계신가요? 이메일로 연락 주시면 가장 빨리 답할 수 있습니다.',
    labels: {
      email: '이메일',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      medium: 'Medium',
    },
  },
  footer: {
    status: '상태',
    source: '사이트 소스',
  },
  notFound: {
    title: '페이지를 찾을 수 없습니다',
    body: '이 주소에는 페이지가 없습니다. 페이지가 옮겨졌거나 링크에 오타가 있을 수 있습니다.',
    home: '홈으로 가기',
    status: '사이트 상태',
  },
  status: {
    title: '상태',
    intro:
      '이 사이트를 빌드하고 배포하는 방식입니다. 가동률이나 지연 시간 모니터링은 아직 없으므로, 실시간 측정값 대신 빌드 정보와 파이프라인 링크를 보여 줍니다.',
    deployment: '배포',
    platform: '플랫폼',
    platformValue: 'Vercel · 정적 빌드, 서버·데이터베이스·비밀 키 없음',
    commit: '커밋',
    branch: '브랜치',
    builtAt: '빌드 시각',
    localBuild: '로컬 빌드, 배포 아님',
    pipelineTitle: 'CI/CD',
    pipeline:
      'main에 push하면 CI가 실행됩니다. CI를 통과하면 CD 워크플로가 Vercel에 배포하고, 그 배포를 운영으로 올린 뒤 운영 도메인에서 smoke test를 실행하며, 실패하면 자동으로 롤백합니다.',
    badges: 'main 브랜치의 최근 워크플로 실행',
    ciBadgeAlt: 'main 브랜치의 GitHub Actions CI 상태',
    cdBadgeAlt: 'main 브랜치의 GitHub Actions CD 상태',
    allRuns: 'GitHub Actions의 전체 실행 기록',
    docs: '문서',
    architecture: '아키텍처',
    runbookPipeline: '런북: 배포 파이프라인',
    cdRecord: 'CD 검증 기록',
    runbookDown: '런북: 사이트 다운',
    runbookRollback: '런북: 배포 롤백',
    runbookDomain: '런북: 도메인 & TLS 갱신',
  },
};
