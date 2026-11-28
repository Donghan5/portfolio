export type Track = 'Software Engineering' | 'Machine Learning' | 'Forward Deployment';

export interface Link { label: string; href: string }

export interface Profile {
  name: string;
  headline: string;          // 한 줄 소개
  summary: string;           // 2~4문장
  location: string;
  availability: string;      // 구직 상태/희망 지역
  focusAreas: string[];
  interests: string[];
  links: Link[];             // GitHub, LinkedIn, email 등
}

export interface Project {
  slug: string;
  title: string;
  tracks: Track[];
  label: string;             // 예: 'Applied ML · EEG classification'
  description: string;       // 무엇인지 1~2문장
  evidence: string;          // 무엇을 했고 어떤 결과였는지 (수치 포함)
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  featured: boolean;         // 메인 화면 노출 여부
}

export interface Experience {
  org: string;
  role: string;
  period: string;            // 예: '2024 — Present'
  summary: string;
  highlights: string[];
}

export interface SkillGroup { group: string; items: string[] }

export interface FAQ { q: string; a: string }   // 챗봇이 자주 받을 질문의 정답

export interface Portfolio {
  profile: Profile;
  projects: Project[];
  experience: Experience[];
  skills: SkillGroup[];
  faq: FAQ[];
}
