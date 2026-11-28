import { createContext, useContext } from 'react';
import type { Locale } from '../content';
import { dictionaries, type Dictionary } from './index';

export interface LocaleValue {
  locale: Locale;
  t: Dictionary;
}

export const LocaleContext = createContext<LocaleValue>({
  locale: 'en',
  t: dictionaries.en,
});

export function useLocale(): LocaleValue {
  return useContext(LocaleContext);
}
