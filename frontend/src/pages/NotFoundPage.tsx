import { profile, type Locale } from '../content';
import { dictionaries, toLocalePath } from '../i18n';

// Static 404 body for one locale. Rendered at build time into 404.html; not hydrated,
// so it uses plain links and no router or context.
export default function NotFoundPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].notFound;

  return (
    <section lang={locale} data-locale={locale} className="py-12">
      <p className="m-0 font-mono text-xs text-muted">
        <span aria-hidden="true" className="text-accent">
          ❯{' '}
        </span>
        cd {profile.siteUrl.replace('https://', '')}
        {toLocalePath(locale, '/')} · 404
      </p>
      <h1 className="m-0 mt-4 font-mono text-3xl font-semibold">
        404 · {t.title}
      </h1>
      <p className="m-0 mt-3 max-w-[60ch] text-muted">{t.body}</p>
      <p className="m-0 mt-6 flex flex-wrap gap-3 font-mono text-sm">
        <a
          href={toLocalePath(locale, '/')}
          className="inline-flex min-h-11 items-center rounded-md bg-accent px-4 font-semibold text-bg no-underline hover:text-bg"
        >
          {t.home}
        </a>
        <a
          href={toLocalePath(locale, '/status')}
          className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-4 no-underline"
        >
          {t.status}
        </a>
      </p>
    </section>
  );
}
