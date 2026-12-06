import { notes } from '../content';
import type { Dictionary } from '../i18n';

export type SectionId = keyof Dictionary['sections']['names'];

const hasPublishedNotes = notes.some((n) => n.status === 'published');

// Section anchors on the home page, in page order. Labels are path names, not translated.
// Notes stays hidden (page, header nav, side index) until a post is published.
interface HomeSection {
  id: Exclude<SectionId, 'top'>;
  label: string;
}

const allSections: HomeSection[] = [
  { id: 'man', label: 'man' },
  { id: 'toolchain', label: 'toolchain' },
  { id: 'projects', label: 'projects' },
  { id: 'notes', label: 'notes' },
  { id: 'career', label: 'career' },
  { id: 'contact', label: 'contact' },
];

export const homeSections = allSections.filter(
  (s) => s.id !== 'notes' || hasPublishedNotes,
);

// Number shown as [0n] in a section heading; matches the side index.
export function findSectionIndex(id: SectionId): number {
  return homeSections.findIndex((s) => s.id === id) + 1;
}
