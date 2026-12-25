import { type ReactNode } from 'react';
import {
  availability,
  experience,
  notes,
  profile,
  projects,
  selected,
  skills,
  type Project,
} from '../content';
import { useLocale } from '../i18n/context';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';

const otherProjectOrder: Project['layer'][] = [
  'network',
  'systems',
  'services',
  'platform',
  'machine learning',
];

const { links } = profile;
const meta = 'font-mono text-[13px] text-text-muted';

// Plain-text list: each item stays on one line, the list wraps between items.
// Every item carries its separator in front; the one that starts a line falls in
// the clipped negative margin, so no line begins or ends with a dot.
function DotList({ items }: { items: string[] }) {
  return (
    <span className="block overflow-x-clip">
      <span className="-ml-[1.25em] flex flex-wrap">
        {items.map((item) => (
          <span key={item} className="whitespace-nowrap">
            <span
              aria-hidden="true"
              className="inline-block w-[1.25em] text-center"
            >
              ·
            </span>
            {item}{' '}
          </span>
        ))}
      </span>
    </span>
  );
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a href={href}>
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}

interface DefListProps {
  rows: { label: string; value: ReactNode }[];
  className?: string;
  labelClass?: string;
}

// Label above its value on small screens, two aligned columns from sm up.
function DefList({
  rows,
  className = 'text-[15px]',
  labelClass = 'text-text-muted',
}: DefListProps) {
  return (
    <dl
      className={`m-0 grid gap-x-8 gap-y-4 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-y-2 ${className}`}
    >
      {rows.map((r) => (
        <div key={r.label} className="sm:contents">
          <dt className={labelClass}>{r.label}</dt>
          <dd className="m-0">{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

interface HomeSectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

function HomeSection({ id, title, children }: HomeSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-h`}
      className="scroll-mt-4 border-t border-border py-12 md:py-20 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12"
    >
      <SectionHeading id={`${id}-h`} title={title} />
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function Hero() {
  const { locale, t } = useLocale();
  const [role, focus] = profile.role[locale].split(' — ');

  return (
    <section
      id="top"
      aria-labelledby="top-h"
      className="pt-10 pb-16 md:pt-20 md:pb-24"
    >
      <h1
        id="top-h"
        className="m-0 text-[clamp(2.5rem,1.75rem+3.2vw,4rem)] leading-[1.05] font-semibold tracking-[-0.015em]"
      >
        {profile.name}
      </h1>
      <p className="m-0 mt-4 text-[clamp(1.375rem,1.05rem+1.4vw,2.125rem)] leading-snug">
        {/* Break after the dash before breaking inside either half. */}
        {role} — <span className="inline-block">{focus}</span>
      </p>
      <p className="m-0 mt-6 max-w-[34rem] text-lg leading-relaxed">
        {profile.statement[locale]}
      </p>
      <div className="mt-6 space-y-1 text-[15px] text-text-muted">
        <p className="m-0">{profile.education[locale]}</p>
        <p className="m-0 font-mono text-sm text-text">
          <DotList items={profile.heroStack[locale]} />
        </p>
      </div>
      <p className="m-0 mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href="#projects"
          className="inline-flex min-h-11 items-center rounded-[4px] bg-accent px-5 font-semibold text-on-accent no-underline hover:bg-text"
        >
          {t.hero.viewProjects}
        </a>
        <a href={links.email.href}>{t.contact.labels.email}</a>
        <ExternalLink href={links.github.href}>GitHub</ExternalLink>
        <ExternalLink href={links.linkedin.href}>LinkedIn</ExternalLink>
      </p>
      <p className="m-0 mt-8 max-w-[40rem] text-balance">
        {profile.seeking[locale]}
      </p>
    </section>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { locale, t } = useLocale();
  const name = project.displayTitle[locale];

  return (
    <p className="m-0 mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[15px]">
      <ExternalLink href={project.repoUrl}>
        {t.projects.source}
        <span className="sr-only"> · {name}</span>
      </ExternalLink>
      {project.evidenceUrl && (
        <ExternalLink href={project.evidenceUrl}>
          {t.projects.verification}
          <span className="sr-only"> · {name}</span>
        </ExternalLink>
      )}
    </p>
  );
}

function ProjectMeta({ project }: { project: Project }) {
  const { locale, t } = useLocale();
  const parts = [
    project.title !== project.displayTitle.en ? project.title : null,
    project.status === 'in-progress' ? t.projects.inProgress : null,
    project.contribution?.[locale] ?? null,
  ].filter((p) => p !== null);

  if (parts.length === 0) return null;
  return <p className={`m-0 mt-1 ${meta}`}>{parts.join(' · ')}</p>;
}

function LeadProject({ project }: { project: Project }) {
  const { locale } = useLocale();

  return (
    <li className="border-t border-border py-10 first:border-0 first:pt-0">
      <h3 className="m-0 text-[clamp(1.375rem,1.25rem+0.4vw,1.5rem)] leading-snug font-semibold">
        {project.displayTitle[locale]}
      </h3>
      <ProjectMeta project={project} />
      <p className="m-0 mt-3 max-w-[42rem]">{project.summary[locale]}</p>
      <p className="m-0 mt-3 max-w-[42rem] font-semibold">
        {project.highlight?.[locale]}
      </p>
      <div className={`mt-3 ${meta}`}>
        <DotList items={project.stack} />
      </div>
      <ProjectLinks project={project} />
    </li>
  );
}

function CompactProject({ project }: { project: Project }) {
  const { locale } = useLocale();

  return (
    <li className="border-t border-border py-6 last:pb-0">
      <h3 className="m-0 text-xl leading-snug font-semibold">
        {project.displayTitle[locale]}
      </h3>
      <ProjectMeta project={project} />
      <p className="m-0 mt-2 max-w-[42rem]">{project.summary[locale]}</p>
      <ProjectLinks project={project} />
    </li>
  );
}

function OtherProjects({ items }: { items: Project[] }) {
  const { locale, t } = useLocale();
  if (items.length === 0) return null;

  return (
    <>
      <h3 className="m-0 mt-14 mb-4 text-base font-semibold">
        {t.projects.more}
      </h3>
      <ul className="m-0 list-none space-y-2 p-0">
        {items.map((p) => (
          <li key={p.slug} className="max-w-[42rem]">
            <div className="flex flex-wrap items-baseline gap-x-3">
              <ExternalLink href={p.repoUrl}>
                {p.displayTitle[locale]}
              </ExternalLink>
              {p.title !== p.displayTitle.en && (
                <span className={meta}>{p.title}</span>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Projects() {
  const { t } = useLocale();
  const featured = projects.filter((p) => p.featured);
  const picked = selected
    .map((slug) => featured.find((p) => p.slug === slug))
    .filter((p) => p !== undefined);
  const others = featured
    .filter((p) => !selected.includes(p.slug))
    .sort(
      (a, b) =>
        otherProjectOrder.indexOf(a.layer) - otherProjectOrder.indexOf(b.layer),
    );

  return (
    <HomeSection id="projects" title={t.projects.title}>
      <ul className="m-0 list-none p-0">
        {picked.map((p) =>
          p.highlight ? (
            <LeadProject key={p.slug} project={p} />
          ) : (
            <CompactProject key={p.slug} project={p} />
          ),
        )}
      </ul>
      <OtherProjects items={others} />
    </HomeSection>
  );
}

function Skills() {
  const { t } = useLocale();

  return (
    <HomeSection id="skills" title={t.skills.title}>
      <DefList
        className="sm:gap-y-3"
        labelClass="font-semibold"
        rows={skills.map((g) => ({
          label: t.skills.groups[g.group],
          value: <DotList items={g.skills.map((s) => s.name)} />,
        }))}
      />
    </HomeSection>
  );
}

function About() {
  const { locale, t } = useLocale();

  return (
    <HomeSection id="about" title={t.about.title}>
      <p className="m-0 max-w-[42rem]">{profile.intro[locale]}</p>
      <h3 className="m-0 mt-10 mb-3 text-base font-semibold">
        {t.about.background}
      </h3>
      <DefList
        rows={[
          ...experience.map((e) => ({
            label: e.period[locale],
            value: e.line[locale],
          })),
          {
            label: t.availability.languages,
            value: availability.languages[locale],
          },
        ]}
      />
    </HomeSection>
  );
}

// Hidden until a note is published (see notes.ts).
function Notes() {
  const { locale, t } = useLocale();
  const published = notes.filter((n) => n.status === 'published');
  if (published.length === 0) return null;

  return (
    <HomeSection id="notes" title={t.notes.title}>
      <ul className="m-0 list-none space-y-3 p-0">
        {published.map((n) => (
          <li key={n.title.en}>
            <span className={meta}>{n.kind} · </span>
            {n.url ? <a href={n.url}>{n.title[locale]}</a> : n.title[locale]}
          </li>
        ))}
      </ul>
      <p className="m-0 mt-6 text-[15px]">
        <ExternalLink href={links.medium.href}>{t.notes.all}</ExternalLink>
      </p>
    </HomeSection>
  );
}

function Contact() {
  const { locale, t } = useLocale();
  const seeking = [
    { label: t.availability.role, value: availability.role[locale] },
    {
      label: t.availability.when,
      value: `${availability.start[locale]} · ${availability.duration[locale]}`,
    },
    { label: t.availability.where, value: availability.location[locale] },
  ];
  const others = (['linkedin', 'github', 'medium'] as const).map((key) => ({
    label: t.contact.labels[key],
    value: (
      <ExternalLink href={links[key].href}>{links[key].handle}</ExternalLink>
    ),
  }));

  return (
    <HomeSection id="contact" title={t.contact.title}>
      <p className="m-0 max-w-[42rem]">{t.contact.lead}</p>
      <p className="m-0 mt-4 mb-8 text-[clamp(1.25rem,1.1rem+0.6vw,1.5rem)] font-semibold break-all">
        <a href={links.email.href}>{links.email.handle}</a>
      </p>
      <DefList rows={[...seeking, ...others]} />
    </HomeSection>
  );
}

export default function HomePage() {
  return (
    <Container>
      <SiteHeader onHome />
      <main id="main">
        <Hero />
        <Projects />
        <Skills />
        <About />
        <Notes />
        <Contact />
      </main>
      <SiteFooter onStatus={false} />
    </Container>
  );
}
