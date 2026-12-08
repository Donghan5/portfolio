import { type Locale } from '../content';
import { dictionaries, toLocalePath } from '../i18n';

// Static 404 body for one locale. Rendered at build time into 404.html; not hydrated,
// so it uses plain links and no router or context.
export default function NotFoundPage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale].notFound;

  return (
    <section lang={locale} data-locale={locale} className="py-16">
      <p className="m-0 font-mono text-[13px] text-text-muted">404</p>
      <h1 className="m-0 mt-2 text-[clamp(2rem,1.6rem+1.6vw,2.75rem)] leading-tight font-semibold">
        {t.title}
      </h1>
      <p className="m-0 mt-4 max-w-[40rem] text-text-muted">{t.body}</p>
      <p className="m-0 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={toLocalePath(locale, '/')}
          className="inline-flex min-h-11 items-center rounded-[4px] bg-accent px-5 font-semibold text-on-accent no-underline hover:bg-text"
        >
          {t.home}
        </a>
        <a href={toLocalePath(locale, '/status')}>{t.status}</a>
      </p>
    </section>
  );
}
