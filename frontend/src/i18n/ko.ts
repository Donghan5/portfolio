// TODO(donghan): 번역 검토
import type { Dictionary } from './en';

export const ko: Dictionary = {
  meta: {
    homeTitle: '김동한 — Backend / Infrastructure / DevOps 인턴 지원',
    statusTitle: '상태 — donghank.website',
    description:
      '42 Paris 학생 김동한. 2027년 7월부터 파리 또는 서울에서 6개월 이상 backend, infrastructure, DevOps 인턴십을 찾고 있습니다.',
  },
  skip: '본문으로 건너뛰기',
  nav: {
    label: '주요 메뉴',
    language: '언어',
    languageNames: { en: 'English', fr: 'Français', ko: '한국어' },
  },
  sections: {
    rail: '섹션',
    names: {
      top: '맨 위',
      man: '소개',
      toolchain: '도구',
      projects: '프로젝트',
      notes: '노트',
      career: '경력',
      contact: '연락처',
    },
  },
  man: {
    header: '시스템 엔지니어링 레퍼런스',
    name: '42 Paris 재학생, 패킷에서 플랫폼까지',
  },
  toolchain: {
    intro:
      '스택 계층별로 묶었습니다. 각 도구는 그것을 쓴 프로젝트로 연결됩니다.',
    evidence: '근거',
    layers: {
      network: {
        title: '네트워크',
        blurb: '패킷, 라우팅, 그리고 기계 사이의 프로토콜.',
      },
      systems: { title: '시스템', blurb: '메모리, 프로세스, 그 아래의 C.' },
      services: { title: '서비스', blurb: '요청에 응답하는 서버와 API.' },
      platform: { title: '플랫폼', blurb: '클러스터, 프로비저닝, 배포.' },
    },
  },
  contact: {
    open: '열기',
  },
  hero: {
    contact: '연락하기',
  },
  projects: {
    code: 'repo',
    evidence: '검증 기록',
    spotlight: '대표 사례',
    more: '다른 프로젝트',
  },
  notes: {
    all: 'Medium에서 모든 글 보기',
    published: '읽기',
  },
  career: {
    now: 'backend / infra / DevOps 인턴십을 찾는 중',
  },
  availability: {
    role: '찾는 자리',
    when: '시기',
    where: '장소',
    languages: '언어',
  },
  notFound: {
    title: '페이지를 찾을 수 없습니다',
    body: '이 주소에는 페이지가 없습니다. 페이지가 옮겨졌거나 링크에 오타가 있을 수 있습니다.',
    home: '홈으로 가기',
    status: '시스템 상태',
  },
  footer: {
    cta: '인턴을 찾고 계신가요? 이야기해요.',
  },
  status: {
    liveMetrics: '실시간 지표: 예정',
    title: '시스템 상태',
    banner: '웹사이트 정상',
    builtAt: '빌드',
    components: '구성 요소',
    columns: {
      component: '구성 요소',
      status: '상태',
      latency: '지연 p50',
      uptime: '30일 가동률',
    },
    rows: {
      website: '웹사이트',
      websiteDetail: 'vercel · static build',
      domain: '도메인 & TLS',
      domainDetail: 'donghank.website · https',
      ci: 'CI 파이프라인',
      ciDetail: 'github actions',
      cd: 'CD 파이프라인',
      cdDetail: 'github actions → vercel',
      probe: '가동 확인',
      probeDetail: '주기적 확인',
    },
    operational: '정상',
    notMonitored: '모니터링 안 함',
    planned: '예정',
    history: '웹사이트 · 최근 60일',
    noData: '아직 데이터 없음',
    historyLabel: '일별 가동 막대, 아직 수집된 데이터 없음',
    daysAgo: '60일 전',
    today: '오늘',
    lastDeploy: '마지막 배포',
    localBuild: '로컬 빌드, 배포 아님',
    ciTitle: 'main CI / CD',
    ciBadgeAlt: 'main 브랜치의 GitHub Actions CI 상태',
    cdBadgeAlt: 'main 브랜치의 GitHub Actions CD 상태',
    pipeline: 'push → CI → vercel 배포 → smoke test → 실패 시 롤백',
    ciLink: 'GitHub Actions',
    checks: '점검 항목',
    tls: 'TLS 인증서 만료일',
    probeFrequency: '가동 확인 주기',
    staticValue: '정적',
    staticDetail: '서버, 데이터베이스, 런타임 비밀 키 없음',
    howItRuns: '운영 방식',
    architecture: '아키텍처',
    runbookDown: '런북: 사이트 다운',
    runbookRollback: '런북: 배포 롤백',
    runbookDomain: '런북: 도메인 & TLS 갱신',
  },
};
