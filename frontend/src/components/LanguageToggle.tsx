import { Link, useLocation } from 'react-router';
import { locales } from '../content';
import { toLocalePath, splitPath, storeLocale } from '../i18n';
import { useLocale } from '../i18n/context';

// Links, not buttons: switching language changes the URL.
export default function LanguageToggle() {
  const { locale, t } = useLocale();
  const { pathname, hash } = useLocation();
  const { rest } = splitPath(pathname);

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex overflow-hidden rounded border border-line font-mono text-xs"
    >
      {locales.map((l, i) => {
        const current = l === locale;
        return (
          <Link
            key={l}
            to={toLocalePath(l, rest) + hash}
            hrefLang={l}
            aria-current={current ? 'true' : undefined}
            onClick={() => storeLocale(l)}
            className={[
              'inline-flex min-h-8 items-center px-2.5 no-underline',
              i > 0 ? 'border-l border-line' : '',
              current
                ? 'bg-fg font-semibold text-bg hover:text-bg'
                : 'font-medium text-muted',
            ].join(' ')}
          >
            {l.toUpperCase()}
            <span className="sr-only" lang={l}>
              {' '}
              · {t.nav.languageNames[l]}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
