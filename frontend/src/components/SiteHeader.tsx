import { Link } from 'react-router';
import { profile } from '../content';
import { toLocalePath } from '../i18n';
import { useLocale } from '../i18n/context';
import LanguageToggle from './LanguageToggle';
import { homeSections } from './sections';

const build = __BUILD_INFO__;

export default function SiteHeader({ onHome }: { onHome: boolean }) {
  const { locale, t } = useLocale();
  const home = toLocalePath(locale, '/');
  const navLink = 'text-muted no-underline whitespace-nowrap';

  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 border-b border-line py-5 font-mono text-[13px]">
      <div className="flex flex-wrap items-center gap-3">
        <Link to={home} className="font-semibold no-underline">
          <span aria-hidden="true" className="text-accent">
            ❯{' '}
          </span>
          donghank<span className="text-muted">:~$</span>
        </Link>
        {build.sha ? (
          <a
            href={`${profile.siteRepoUrl}/commit/${build.sha}`}
            className="rounded border border-line px-2 py-0.5 text-[11px] text-muted no-underline"
          >
            build <span className="text-ok">{build.sha}</span>
          </a>
        ) : (
          <span className="rounded border border-line px-2 py-0.5 text-[11px] text-muted">
            build <span className="text-soft">local</span>
          </span>
        )}
      </div>
      <nav
        aria-label={t.nav.label}
        className="flex flex-wrap items-center gap-x-5 gap-y-3"
      >
        {homeSections.map((s) =>
          onHome ? (
            <a key={s.id} href={`#${s.id}`} className={navLink}>
              <span aria-hidden="true">&gt;_ </span>
              {s.label}
            </a>
          ) : (
            <Link key={s.id} to={`${home}#${s.id}`} className={navLink}>
              <span aria-hidden="true">&gt;_ </span>
              {s.label}
            </Link>
          ),
        )}
        <Link
          to={toLocalePath(locale, '/status')}
          aria-current={onHome ? undefined : 'page'}
          className={`${navLink} aria-[current=page]:text-accent`}
        >
          /status
        </Link>
        <LanguageToggle />
      </nav>
    </header>
  );
}
