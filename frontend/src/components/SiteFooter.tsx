import { Link } from 'react-router';
import { profile } from '../content';
import { toLocalePath } from '../i18n';
import { useLocale } from '../i18n/context';

const footerLink = 'text-text-muted hover:text-text';

export default function SiteFooter({ onStatus }: { onStatus: boolean }) {
  const { locale, t } = useLocale();
  const { links } = profile;

  return (
    <footer className="mt-16 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-border py-8 text-sm text-text-muted">
      <p className="m-0">{profile.name}</p>
      <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-2 p-0">
        <li>
          <Link
            to={toLocalePath(locale, '/status')}
            aria-current={onStatus ? 'page' : undefined}
            className={footerLink}
          >
            {t.footer.status}
          </Link>
        </li>
        <li>
          <a href={links.github.href} className={footerLink}>
            GitHub
            <span aria-hidden="true"> ↗</span>
          </a>
        </li>
        <li>
          <a href={links.linkedin.href} className={footerLink}>
            LinkedIn
            <span aria-hidden="true"> ↗</span>
          </a>
        </li>
        <li>
          <a href={profile.siteRepoUrl} className={footerLink}>
            {t.footer.source}
            <span aria-hidden="true"> ↗</span>
          </a>
        </li>
      </ul>
    </footer>
  );
}
