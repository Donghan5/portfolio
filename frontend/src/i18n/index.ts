import { locales, type Locale } from '../content';
import { en, type Dictionary } from './en';
import { fr } from './fr';
import { ko } from './ko';

export type { Dictionary };

export const dictionaries: Record<Locale, Dictionary> = { en, fr, ko };
export const defaultLocale: Locale = 'en';

const STORAGE_KEY = 'locale';

export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? '');
}

// '/fr/status' -> { locale: 'fr', rest: '/status' }
export function splitPath(pathname: string): { locale: Locale; rest: string } {
  const [, first, ...tail] = pathname.split('/');
  if (isLocale(first) && first !== defaultLocale) {
    return { locale: first, rest: `/${tail.join('/')}` };
  }
  return { locale: defaultLocale, rest: pathname || '/' };
}

// ('fr', '/status') -> '/fr/status'; ('en', '/') -> '/'
export function toLocalePath(locale: Locale, rest: string): string {
  const clean = rest === '/' ? '' : rest.replace(/\/$/, '');
  if (locale === defaultLocale) return clean || '/';
  return `/${locale}${clean}`;
}

export function readStoredLocale(): Locale | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY) ?? undefined;
    return isLocale(value) ? value : null;
  } catch {
    return null;
  }
}

export function storeLocale(locale: Locale): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Storage blocked (private mode, disabled site data): the URL still carries the locale.
  }
}
