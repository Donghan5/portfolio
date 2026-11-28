import { Link } from 'react-router';
import {
  availability,
  experience,
  mentionedProjects,
  notes,
  profile,
  projects,
  type Layer,
  type ProjectStatus,
} from '../content';
import { localePath } from '../i18n';
import { useLocale } from '../i18n/context';
import Container from '../components/Container';
import LanguageToggle from '../components/LanguageToggle';

const layerLabel: Record<Layer, string> = {
  network: 'L1 · network',
  systems: 'L2 · systems',
  services: 'L3 · services',
  platform: 'L4 · platform',
};

const statusStamp: Record<ProjectStatus, { label: string; className: string }> =
  {
    done: { label: 'done', className: 'border-ok text-ok' },
    'in-progress': {
      label: 'in progress',
      className: 'border-accent text-accent',
    },
  };

const buttonBase =
  'inline-flex min-h-12 items-center rounded-lg px-[18px] text-[15px] no-underline';
const buttonGhost = `${buttonBase} border border-line-strong`;
const sectionHeading = 'font-mono text-[15px] font-medium text-muted';

function Header() {
  const { locale, t } = useLocale();
  const navLink = 'text-muted no-underline';

  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line py-6 font-mono text-[13px]">
      <a href="#top" className="font-semibold no-underline">
        donghan.kim
      </a>
      <nav
        aria-label={t.nav.label}
        className="flex flex-wrap items-center gap-x-[22px] gap-y-3"
      >
        <a href="#projects" className={navLink}>
          projects
        </a>
        <a href="#notes" className={navLink}>
          notes
        </a>
        <a href="#career" className={navLink}>
          career
        </a>
        <Link to={localePath(locale, '/status')} className={navLink}>
          /status
        </Link>
        <LanguageToggle />
      </nav>
    </header>
  );
}

function Hero() {
  const { locale, t } = useLocale();

  return (
    <section id="top" className="pt-16 pb-12 md:pt-[88px] md:pb-16">
      <p className="mb-7 inline-flex items-baseline gap-2.5 rounded-[20px] border border-accent px-3.5 py-2 font-mono text-[13px] text-accent">
        <span
          aria-hidden="true"
          className="inline-block size-2 shrink-0 rounded-full bg-accent"
        />
        {profile.seeking[locale]}
      </p>
      <h1 className="m-0 max-w-[900px] text-[40px] leading-[1.05] font-semibold tracking-[-0.025em] text-balance sm:text-5xl md:text-6xl">
        {profile.headline[locale].map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </h1>
      <p className="mt-7 max-w-[640px] text-lg leading-relaxed text-muted">
        {profile.intro[locale]}
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a
          href={profile.links.email.href}
          className={`${buttonBase} bg-accent font-semibold text-bg hover:bg-[#f6b866] hover:text-bg`}
        >
          {t.hero.contact}
        </a>
        <a href="#availability" className={buttonGhost}>
          {t.hero.availability}
        </a>
        <a href={profile.links.github.href} className={buttonGhost}>
          {t.hero.github}
        </a>
      </div>
    </section>
  );
}

function Projects() {
  const { locale, t } = useLocale();

  return (
    <section
      id="projects"
      aria-labelledby="projects-h"
      className="scroll-mt-6 py-6"
    >
      <h2 id="projects-h" className={`mb-6 ${sectionHeading}`}>
        $ ls projects/
      </h2>
      <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
        {projects
          .filter((p) => p.featured)
          .map((p) => {
            const stamp = statusStamp[p.status];
            return (
              <li key={p.slug}>
                <article className="flex h-full flex-col gap-2.5 rounded-[10px] border border-line bg-surface px-6 py-[22px]">
                  <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
                    <span className="text-muted">{layerLabel[p.layer]}</span>
                    <span
                      className={`rounded border px-2 py-[3px] ${stamp.className}`}
                    >
                      {stamp.label}
                    </span>
                  </div>
                  <h3 className="m-0 text-xl font-semibold">{p.title}</h3>
                  <p className="m-0 flex-1 text-sm leading-relaxed text-muted">
                    {p.summary[locale]}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-3">
                    <span className="font-mono text-[11px] text-soft">
                      {p.stack.join(' · ')}
                    </span>
                    <a
                      href={p.repoUrl}
                      className="text-sm whitespace-nowrap no-underline"
                    >
                      {t.projects.code}
                      <span className="sr-only"> · {p.title}</span>{' '}
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
      </ul>
      <p className="mt-6 text-sm text-muted">
        {t.projects.alsoMl}{' '}
        {mentionedProjects.map((p, i) => (
          <span key={p.repoUrl}>
            {i > 0 && ' · '}
            <a href={p.repoUrl}>{p.title}</a>
          </span>
        ))}
      </p>
    </section>
  );
}

function Notes() {
  const { locale, t } = useLocale();

  return (
    <section
      id="notes"
      aria-labelledby="notes-h"
      className="scroll-mt-6 pt-20 pb-6"
    >
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="notes-h" className={sectionHeading}>
          $ cat notes/{' '}
          <span className="font-sans text-fg">{t.notes.tagline}</span>
        </h2>
        <a href={profile.links.medium.href} className="text-sm no-underline">
          {t.notes.all} <span aria-hidden="true">→</span>
        </a>
      </div>
      <ul className="m-0 list-none p-0">
        {notes.map((n) => (
          <li
            key={n.title.en}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 gap-y-2 border-t border-line py-[18px] md:grid-cols-[96px_minmax(0,1fr)_auto]"
          >
            <span className="col-span-2 font-mono text-xs text-muted md:col-span-1">
              {n.kind}
            </span>
            <p className="m-0 text-base">
              {n.url ? <a href={n.url}>{n.title[locale]}</a> : n.title[locale]}
            </p>
            <span
              className={`rounded px-2 py-0.5 font-mono text-[11px] text-muted ${
                n.status === 'planned'
                  ? 'border border-dashed border-line-strong'
                  : 'border border-ok text-ok'
              }`}
            >
              {n.status === 'planned' ? t.notes.planned : t.notes.published}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Career() {
  const { locale, t } = useLocale();
  const row =
    'grid grid-cols-[24px_minmax(0,1fr)] gap-x-4 gap-y-1 border-t border-line py-4 md:grid-cols-[24px_150px_minmax(0,1fr)]';
  const text = 'col-start-2 md:col-start-auto';

  return (
    <section
      id="career"
      aria-labelledby="career-h"
      className="scroll-mt-6 pt-20 pb-6"
    >
      <h2 id="career-h" className={`mb-5 ${sectionHeading}`}>
        $ git log --career
      </h2>
      <ol className="m-0 list-none border-b border-line p-0 font-mono text-sm leading-normal">
        <li className={row}>
          <span aria-hidden="true" className="text-accent">
            ●
          </span>
          <span className="text-accent">HEAD · now</span>
          <span className={text}>{t.career.now}</span>
        </li>
        {experience.map((e) => (
          <li key={e.period.en} className={row}>
            <span aria-hidden="true" className="text-muted">
              ○
            </span>
            <span className="text-muted">{e.period[locale]}</span>
            <span className={text}>{e.line[locale]}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function AvailabilityBlock() {
  const { locale, t } = useLocale();
  const items = [
    { label: t.availability.role, value: availability.role[locale] },
    {
      label: t.availability.when,
      value: `${availability.start[locale]} · ${availability.duration[locale]}`,
    },
    { label: t.availability.where, value: availability.location[locale] },
    { label: t.availability.languages, value: availability.languages[locale] },
  ];

  return (
    <section
      id="availability"
      aria-labelledby="availability-h"
      className="mt-20 scroll-mt-6 rounded-xl border border-accent p-6 sm:p-8"
    >
      <h2
        id="availability-h"
        className="mb-6 text-[28px] font-semibold tracking-[-0.01em]"
      >
        {t.availability.title}
      </h2>
      <dl className="m-0 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label}>
            <dt className="font-mono text-xs text-muted">{item.label}</dt>
            <dd className="m-0 mt-1.5 text-base">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Footer() {
  const { t } = useLocale();
  const { email, linkedin, github, medium } = profile.links;

  return (
    <footer className="flex flex-wrap items-end justify-between gap-6 pt-14 pb-[72px]">
      <p className="m-0 text-[28px] font-semibold tracking-[-0.01em]">
        {t.footer.cta}
      </p>
      <nav
        aria-label={t.footer.contact}
        className="flex flex-wrap gap-5 font-mono text-[13px]"
      >
        {[email, linkedin, github, medium].map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}

export default function HomePage() {
  return (
    <Container>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Notes />
        <Career />
        <AvailabilityBlock />
      </main>
      <Footer />
    </Container>
  );
}
