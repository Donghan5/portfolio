export const locales = ['en', 'fr', 'ko'] as const;
export type Locale = (typeof locales)[number];

// One value per locale. The type checker rejects an entry that misses a language.
export type Localized<T = string> = Record<Locale, T>;

export interface Link {
  label: string; // shown as-is in every locale (e.g. 'github')
  handle: string; // account name on that service, shown on the contact cards
  href: string;
}

export interface Profile {
  name: string;
  siteUrl: string; // canonical origin, used for hreflang links
  siteRepoUrl: string; // this site's repository: runbooks, CI, commits
  role: Localized; // professional headline under the name
  statement: Localized; // one hero sentence: what kind of software
  education: Localized; // hero metadata, e.g. '42 Paris · RNCP Level 7 Track'
  heroStack: Localized<string[]>; // the five representative technologies, in order
  seeking: Localized; // confirmed availability, one plain line in the hero
  intro: Localized; // About: background and direction
  links: {
    email: Link;
    linkedin: Link;
    github: Link;
    medium: Link;
  };
}

export type Layer = 'network' | 'systems' | 'services' | 'platform';
export type ProjectStatus = 'done' | 'in-progress';

export interface Project {
  slug: string;
  title: string; // original assignment name, shown as metadata
  displayTitle: Localized; // descriptive title a reader understands without knowing 42
  layer: Layer | 'machine learning';
  status: ProjectStatus;
  summary: Localized; // one sentence: what it is and how it works
  language: string; // main implementation language, e.g. 'C', 'C++', 'Shell'
  stack: string[]; // technical terms in their usual casing, not translated
  repoUrl: string;
  evidenceUrl?: string; // verification record: method, results, reproduction commands
  contribution?: Localized; // team projects: team size and own part, a few words
  highlight?: Localized; // makes a selected project a lead entry: its one key result
  featured: boolean; // shown on the home page
}

export interface Experience {
  period: Localized; // e.g. '2024 — present'
  line: Localized; // 'org · role · focus'
}

export interface Note {
  kind: string; // e.g. 'ADR', not translated
  title: Localized;
  url?: string;
  status: 'planned' | 'published';
}

export interface Availability {
  role: Localized;
  start: Localized;
  duration: Localized;
  location: Localized;
  languages: Localized;
}

export type SkillGroupId =
  'systems' | 'networking' | 'infrastructure' | 'development';

// One skill in the Technical Skills list, backed by the projects that use it.
export interface Skill {
  name: string; // e.g. 'epoll', 'Kubernetes'; not translated
  evidence: string[]; // Project slugs that show this skill in use. Every slug must exist in projects.ts.
}

export interface SkillGroup {
  group: SkillGroupId;
  skills: Skill[];
}
