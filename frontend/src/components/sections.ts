import type { Dictionary } from '../i18n';

// Home sections linked from the header, in page order.
export const navSections = [
  'projects',
  'about',
  'contact',
] as const satisfies (keyof Dictionary['nav'])[];
