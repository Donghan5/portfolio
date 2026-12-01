import { notes } from '../content';

const hasPublishedNotes = notes.some((n) => n.status === 'published');

// Section anchors on the home page, in page order. Labels are path names, not translated.
// Notes stays hidden (page, header nav, side index) until a post is published.
export const homeSections = [
  { id: 'man', label: 'man' },
  { id: 'toolchain', label: 'toolchain' },
  { id: 'projects', label: 'projects' },
  ...(hasPublishedNotes ? [{ id: 'notes', label: 'notes' }] : []),
  { id: 'career', label: 'career' },
  { id: 'contact', label: 'contact' },
];

// Number shown as [0n] in a section heading; matches the side index.
export function sectionIndex(id: string): number {
  return homeSections.findIndex((s) => s.id === id) + 1;
}
