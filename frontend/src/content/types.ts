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
  seeking: Localized; // badge above the headline
  headline: Localized<string[]>; // one entry per line
  pitch: Localized; // hero sentence: target role and the evidence behind it
  intro: Localized;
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
  title: string;
  layer: Layer | 'machine learning';
  status: ProjectStatus;
  summary: Localized; // one sentence: what it is and how it works
  language: string; // main implementation language, e.g. 'C', 'C++', 'Shell'
  stack: string[]; // lowercase technical terms, not translated
  repoUrl: string;
  evidenceUrl?: string; // verification record: method, results, reproduction commands
  featured: boolean; // shown in the home grid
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

// One tool or technique in `~/toolchain`, backed by the projects that use it.
export interface Tool {
  name: string; // e.g. 'epoll', 'Kubernetes'; not translated
  detail: string; // short lowercase hint, e.g. 'event loop · non-blocking i/o'; not translated
  evidence: string[]; // Project slugs that show this tool in use. Every slug must exist in projects.ts.
}

export interface ToolGroup {
  layer: Layer;
  tools: Tool[];
}
