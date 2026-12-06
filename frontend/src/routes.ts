import { locales, type Locale } from './content';
import { toLocalePath } from './i18n';

// Every page exists in every locale. The client router and the prerender both read
// this list. A new page also needs its component in App.tsx (type-checked); a new
// locale needs its entry in content/types.ts and an i18n dictionary.
export const pages = ['/', '/status'] as const;
export type Page = (typeof pages)[number];

export const routes: { locale: Locale; page: Page; path: string }[] =
  locales.flatMap((locale) =>
    pages.map((page) => ({ locale, page, path: toLocalePath(locale, page) })),
  );
