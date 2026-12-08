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
    <ul
      aria-label={t.nav.language}
      className="m-0 flex list-none gap-1 p-0 font-mono text-[13px]"
    >
      {locales.map((l) => {
        const current = l === locale;
        return (
          <li key={l}>
            <Link
              to={toLocalePath(l, rest) + hash}
              hrefLang={l}
              aria-current={current ? 'true' : undefined}
              onClick={() => storeLocale(l)}
              className={`inline-flex min-h-8 min-w-8 items-center justify-center px-1 ${
                current
                  ? 'font-semibold text-text underline decoration-2 underline-offset-[6px]'
                  : 'text-text-muted no-underline hover:text-text'
              }`}
            >
              {l.toUpperCase()}
              <span className="sr-only" lang={l}>
                {' '}
                · {t.nav.languageNames[l]}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
