import { useEffect, type ReactNode } from 'react';
import { locales, profile, type Locale } from '../content';
import { dictionaries, localePath } from '../i18n';
import { LocaleContext } from '../i18n/context';

interface LayoutProps {
  locale: Locale;
  page: '/' | '/status';
  children: ReactNode;
}

const hreflang: Record<Locale, string> = { en: 'en', fr: 'fr', ko: 'ko' };
const ogLocale: Record<Locale, string> = {
  en: 'en_US',
  fr: 'fr_FR',
  ko: 'ko_KR',
};

export default function Layout({ locale, page, children }: LayoutProps) {
  const t = dictionaries[locale];
  const title = page === '/' ? t.meta.homeTitle : t.meta.statusTitle;
  const url = profile.siteUrl + localePath(locale, page);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  // React 19 hoists <title>, <meta>, and <link> into <head>.
  return (
    <LocaleContext value={{ locale, t }}>
      <title>{title}</title>
      <meta name="description" content={t.meta.description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="donghank.website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={t.meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={ogLocale[locale]} />
      {locales
        .filter((l) => l !== locale)
        .map((l) => (
          <meta key={l} property="og:locale:alternate" content={ogLocale[l]} />
        ))}
      <meta name="twitter:card" content="summary" />
      <link rel="canonical" href={url} />
      {locales.map((l) => (
        <link
          key={l}
          rel="alternate"
          hrefLang={hreflang[l]}
          href={profile.siteUrl + localePath(l, page)}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={profile.siteUrl + localePath('en', page)}
      />
      <a
        href="#main"
        className="sr-only z-10 rounded-md bg-accent px-4 py-2 font-semibold text-bg focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        {t.skip}
      </a>
      {children}
    </LocaleContext>
  );
}
