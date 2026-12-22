import { Link } from 'react-router';
import { profile } from '../content';
import { toLocalePath } from '../i18n';
import { useLocale } from '../i18n/context';
import LanguageToggle from './LanguageToggle';
import ThemeToggle from './ThemeToggle';
import { navSections } from './sections';

const navLink =
  'inline-flex min-h-8 items-center text-text-muted no-underline hover:text-text';

export default function SiteHeader({ onHome }: { onHome: boolean }) {
  const { locale, t } = useLocale();
  const home = toLocalePath(locale, '/');

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6">
      <Link
        to={home}
        aria-current={onHome ? 'page' : undefined}
        className="inline-flex min-h-8 items-center font-semibold text-text no-underline"
      >
        {profile.name}
      </Link>
      {/* Below sm, `contents` lets the toggles share the first row with the name. */}
      <div className="contents text-[15px] sm:flex sm:items-center sm:gap-x-6">
        <nav
          aria-label={t.nav.label}
          className="order-last w-full sm:order-none sm:w-auto"
        >
          <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0">
            {navSections.map((id) => (
              <li key={id}>
                {onHome ? (
                  <a href={`#${id}`} className={navLink}>
                    {t.nav[id]}
                  </a>
                ) : (
                  <Link to={`${home}#${id}`} className={navLink}>
                    {t.nav[id]}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="-mr-2 flex items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
