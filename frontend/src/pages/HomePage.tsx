import {
  availability,
  experience,
  notes,
  profile,
  projects,
  spotlight,
  toolchain,
  type Layer,
  type Project,
  type ProjectStatus,
  type ToolGroup,
} from '../content';
import type { ReactNode } from 'react';
import { useLocale } from '../i18n/context';
import Container from '../components/Container';
import SectionHeading from '../components/SectionHeading';
import SectionRail from '../components/SectionRail';
import SiteHeader from '../components/SiteHeader';
import { sectionIndex } from '../components/sections';

const layerOrder: Layer[] = ['network', 'systems', 'services', 'platform'];
const projectLayerOrder: Project['layer'][] = [
  ...layerOrder,
  'machine learning',
];
const layerTag: Record<Layer, string> = {
  network: 'L1',
  systems: 'L2',
  services: 'L3',
  platform: 'L4',
};

const statusStamp: Record<ProjectStatus, { label: string; className: string }> =
  {
    done: { label: 'done', className: 'border-ok/50 text-ok' },
    'in-progress': {
      label: 'in progress',
      className: 'border-accent/60 text-accent',
    },
  };

// Dot colour per implementation language; decorative only.
const languageColor: Record<string, string> = {
  C: '#8d9ba8',
  'C++': '#e0688b',
  Shell: '#89e051',
  Python: '#5a9fd4',
  TypeScript: '#4f8fd9',
  Assembly: '#c9a26b',
};

const panel = 'rounded-[10px] border border-line bg-surface';
const chip =
  'rounded border border-line px-2 py-0.5 font-mono text-[11px] text-soft';

function Hero() {
  const { locale, t } = useLocale();

  return (
    <section id="top" className="scroll-mt-6 pt-16 pb-14 md:pt-24 md:pb-20">
      <p
        aria-hidden="true"
        className="m-0 mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.08em] text-muted"
      >
        <span className="inline-block h-px w-8 bg-accent" />
        BOOT /DEV/DONGHAN · LAYER-BY-LAYER
      </p>
      <h1 className="m-0 font-mono text-[40px] leading-tight font-semibold tracking-[-0.02em] sm:text-5xl">
        Donghan <span className="text-accent">Kim</span>
      </h1>
      <p className="mt-4 max-w-[720px] text-lg leading-relaxed">
        <span className="font-semibold">Backend / Infrastructure / DevOps</span>
        <span className="text-muted">
          {' '}
          · {profile.headline[locale].join(' ')}
        </span>
      </p>
      <p className="m-0 mt-4 max-w-[68ch] text-[15px] leading-relaxed break-keep text-soft">
        {profile.pitch[locale]}
      </p>
      <div className="mt-8 flex flex-wrap gap-3 font-mono text-sm">
        <a
          href="#projects"
          className="inline-flex min-h-11 items-center rounded-md bg-accent px-4 font-semibold text-bg no-underline hover:bg-[#f6b866] hover:text-bg"
        >
          ls ./projects
        </a>
        <a
          href={profile.links.email.href}
          className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-4 no-underline"
        >
          {t.hero.contact}
        </a>
        <a
          href={profile.links.github.href}
          className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-4 no-underline"
        >
          github.com/Donghan5
        </a>
      </div>
      <p className="mt-6 inline-flex items-baseline gap-2.5 rounded-full border border-accent/60 px-3.5 py-1.5 font-mono text-xs text-accent">
        <span
          aria-hidden="true"
          className="inline-block size-2 shrink-0 rounded-full bg-accent"
        />
        {profile.seeking[locale]}
      </p>
    </section>
  );
}

function ManSection({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="grid gap-2 md:grid-cols-[150px_minmax(0,1fr)] md:gap-6">
      <h3 className="m-0 font-mono text-[13px] font-semibold tracking-[0.04em] text-accent">
        {name}
      </h3>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Man() {
  const { locale, t } = useLocale();
  const { email, linkedin, github, medium } = profile.links;
  const rows = [
    { label: t.availability.role, value: availability.role[locale] },
    {
      label: t.availability.when,
      value: `${availability.start[locale]} · ${availability.duration[locale]}`,
    },
    { label: t.availability.where, value: availability.location[locale] },
    { label: t.availability.languages, value: availability.languages[locale] },
  ];

  return (
    <section id="man" aria-labelledby="man-h" className="scroll-mt-6 py-10">
      <SectionHeading
        id="man-h"
        index={sectionIndex('man')}
        title="~/MAN DONGHAN"
        label={t.sections.man}
        path="~/.local/share/man/man1/donghan.1"
      />
      <article className={`${panel} overflow-hidden`}>
        <div
          aria-hidden="true"
          className="flex justify-between gap-4 border-b border-line px-5 py-2.5 font-mono text-[11px] text-muted"
        >
          <span>DONGHAN(1)</span>
          <span className="hidden sm:inline">{t.man.header}</span>
          <span>DONGHAN(1)</span>
        </div>
        <div className="space-y-8 px-5 py-7 text-[15px] leading-relaxed sm:px-7">
          <ManSection name="NAME">
            <p className="m-0">
              <span className="font-mono font-semibold">donghan</span> —{' '}
              {t.man.name}
            </p>
          </ManSection>
          <ManSection name="SYNOPSIS">
            <p className="m-0 font-mono text-sm">
              <span className="font-semibold">donghan</span>{' '}
              {layerOrder.map((l) => (
                <span key={l} className="whitespace-nowrap text-muted">
                  [<span className="text-fg">--{l}</span>]{' '}
                </span>
              ))}
            </p>
          </ManSection>
          <ManSection name="DESCRIPTION">
            <p className="m-0 max-w-[68ch] text-muted">
              {profile.intro[locale]}
            </p>
          </ManSection>
          <ManSection name="AVAILABILITY">
            <dl className="m-0 grid gap-x-6 gap-y-2 sm:grid-cols-[max-content_minmax(0,1fr)]">
              {rows.map((r) => (
                <div key={r.label} className="contents">
                  <dt className="font-mono text-[13px] text-muted">
                    {r.label}
                  </dt>
                  <dd className="m-0 mb-2 sm:mb-0">{r.value}</dd>
                </div>
              ))}
            </dl>
          </ManSection>
          <ManSection name="SEE ALSO">
            <p className="m-0 font-mono text-sm">
              {[github, linkedin, medium, email].map((l, i) => (
                <span key={l.href}>
                  {i > 0 && <span className="text-muted">, </span>}
                  <a href={l.href}>
                    {l.label}
                    <span className="text-muted">(1)</span>
                  </a>
                </span>
              ))}
            </p>
          </ManSection>
        </div>
      </article>
    </section>
  );
}

function Toolchain() {
  const { t } = useLocale();
  const bySlug = new Map(projects.map((p) => [p.slug, p]));
  const groups = layerOrder
    .map((layer) => toolchain.find((g) => g.layer === layer))
    .filter((g): g is ToolGroup => g !== undefined && g.tools.length > 0);

  if (groups.length === 0) return null;

  return (
    <section
      id="toolchain"
      aria-labelledby="toolchain-h"
      className="scroll-mt-6 py-10"
    >
      <SectionHeading
        id="toolchain-h"
        index={sectionIndex('toolchain')}
        title="~/TOOLCHAIN"
        path="~/.config/donghan/toolchain"
      />
      <p className="m-0 mb-5 font-mono text-[13px] text-muted">
        {t.toolchain.intro}
      </p>
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[10px] border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
        {groups.map((g) => {
          const layer = t.toolchain.layers[g.layer];
          return (
            <div key={g.layer} className="bg-surface p-5">
              <h3 className="m-0 font-mono text-[13px] font-semibold">
                <span className="text-muted">[{layerTag[g.layer]}]</span>{' '}
                {layer.title}
              </h3>
              <p className="m-0 mt-1.5 text-[13px] leading-snug text-muted">
                {layer.blurb}
              </p>
              <ul className="m-0 mt-4 list-none space-y-4 p-0">
                {g.tools.map((tool) => {
                  const evidence = tool.evidence
                    .map((slug) => bySlug.get(slug))
                    .filter((p) => p !== undefined);
                  return (
                    <li key={tool.name}>
                      <p className="m-0 text-[15px] font-medium">{tool.name}</p>
                      <p className="m-0 font-mono text-[11px] text-muted">
                        {tool.detail}
                      </p>
                      {evidence.length > 0 && (
                        <p className="m-0 mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                          <span className="text-muted">
                            ↳ {t.toolchain.evidence}:
                          </span>
                          {evidence.map((p) => (
                            <a
                              key={p.slug}
                              href={p.repoUrl}
                              className="rounded border border-ok/30 px-1.5 py-px text-ok no-underline hover:border-accent"
                            >
                              ↗ {p.slug}
                            </a>
                          ))}
                        </p>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <span className="flex items-center gap-1.5 text-muted">
      <span
        aria-hidden="true"
        className="inline-block size-2 rounded-full"
        style={{ background: languageColor[project.language] ?? '#9ba39e' }}
      />
      {project.language}
      <span aria-hidden="true">·</span>
      {project.layer === 'machine learning'
        ? 'ML'
        : `${layerTag[project.layer]} ${project.layer}`}
    </span>
  );
}

function StatusStamp({ status }: { status: ProjectStatus }) {
  const stamp = statusStamp[status];
  return (
    <span className={`rounded border px-2 py-0.5 ${stamp.className}`}>
      {stamp.label}
    </span>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const { t } = useLocale();
  return (
    <span className="flex gap-4">
      {project.evidenceUrl && (
        <a href={project.evidenceUrl} className="no-underline">
          {t.projects.evidence}
          <span className="sr-only"> · {project.title}</span>{' '}
          <span aria-hidden="true">↗</span>
        </a>
      )}
      <a href={project.repoUrl} className="no-underline">
        {t.projects.code}
        <span className="sr-only"> · {project.title}</span>{' '}
        <span aria-hidden="true">↗</span>
      </a>
    </span>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const { locale } = useLocale();
  return (
    <article className={`${panel} flex h-full flex-col gap-3 p-5`}>
      <div className="flex items-center justify-between gap-3 font-mono text-[11px]">
        <ProjectMeta project={project} />
        <StatusStamp status={project.status} />
      </div>
      <h4 className="m-0 font-mono text-lg font-semibold">
        <span aria-hidden="true" className="text-accent">
          &gt;_{' '}
        </span>
        {project.title}
      </h4>
      <p className="m-0 flex-1 text-sm leading-relaxed text-muted">
        {project.summary[locale]}
      </p>
      <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
        {project.stack.map((s) => (
          <li key={s} className={chip}>
            {s}
          </li>
        ))}
      </ul>
      <div className="flex justify-end border-t border-line pt-3 font-mono text-[13px]">
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

function ProjectRow({ project }: { project: Project }) {
  const { locale } = useLocale();
  return (
    <li className="grid gap-x-6 gap-y-1.5 border-b border-line px-5 py-4 last:border-0 md:grid-cols-[220px_minmax(0,1fr)_auto] md:items-baseline">
      <div>
        <h4 className="m-0 font-mono text-[15px] font-semibold">
          <span aria-hidden="true" className="text-accent">
            &gt;_{' '}
          </span>
          {project.title}
        </h4>
        <span className="mt-1 block font-mono text-[11px]">
          <ProjectMeta project={project} />
        </span>
      </div>
      <p className="m-0 text-sm leading-relaxed text-muted">
        {project.summary[locale]}
      </p>
      <div className="flex items-center gap-3 font-mono text-[11px] md:justify-end">
        <StatusStamp status={project.status} />
        <span className="text-[13px]">
          <ProjectLinks project={project} />
        </span>
      </div>
    </li>
  );
}

function Projects() {
  const { t } = useLocale();
  const featured = projects.filter((p) => p.featured);
  const picked = spotlight
    .map((slug) => featured.find((p) => p.slug === slug))
    .filter((p) => p !== undefined);
  const rest = featured
    .filter((p) => !spotlight.includes(p.slug))
    .sort(
      (a, b) =>
        projectLayerOrder.indexOf(a.layer) - projectLayerOrder.indexOf(b.layer),
    );
  const subhead = 'm-0 mb-3 font-mono text-xs font-normal text-muted';

  return (
    <section
      id="projects"
      aria-labelledby="projects-h"
      className="scroll-mt-6 py-10"
    >
      <SectionHeading
        id="projects-h"
        index={sectionIndex('projects')}
        title="~/PROJECTS"
        path="~/projects/*"
      />
      {picked.length > 0 && (
        <>
          <h3 className={subhead}># {t.projects.spotlight}</h3>
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-3">
            {picked.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </>
      )}
      {rest.length > 0 && (
        <>
          <h3 className={`${subhead} mt-8`}># {t.projects.more}</h3>
          <ul className={`${panel} m-0 list-none p-0`}>
            {rest.map((p) => (
              <ProjectRow key={p.slug} project={p} />
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function Notes() {
  const { locale, t } = useLocale();
  const published = notes.filter((n) => n.status === 'published');
  if (published.length === 0) return null;

  return (
    <section id="notes" aria-labelledby="notes-h" className="scroll-mt-6 py-10">
      <SectionHeading
        id="notes-h"
        index={sectionIndex('notes')}
        title="~/NOTES"
        path="~/notes/*.md"
      />
      <ul className={`${panel} m-0 list-none p-0`}>
        {published.map((n) => (
          <li
            key={n.title.en}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-5 gap-y-1.5 border-b border-line px-5 py-4 last:border-0 md:grid-cols-[110px_minmax(0,1fr)_auto]"
          >
            <span className="col-span-2 font-mono text-xs text-muted md:col-span-1">
              {n.kind}
            </span>
            <p className="m-0 text-[15px]">
              <span aria-hidden="true" className="font-mono text-muted">
                ▸{' '}
              </span>
              {n.url ? <a href={n.url}>{n.title[locale]}</a> : n.title[locale]}
            </p>
            <span className="rounded border border-ok/50 px-2 py-0.5 font-mono text-[11px] text-ok">
              {t.notes.published}
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 font-mono text-[13px]">
        <a href={profile.links.medium.href} className="no-underline">
          <span aria-hidden="true" className="text-muted">
            &gt;_{' '}
          </span>
          {t.notes.all} <span aria-hidden="true">→</span>
        </a>
      </p>
    </section>
  );
}

function Career() {
  const { locale, t } = useLocale();
  const row =
    'grid grid-cols-[24px_minmax(0,1fr)] gap-x-4 gap-y-1 border-b border-line px-5 py-4 last:border-0 md:grid-cols-[24px_150px_minmax(0,1fr)]';
  const text = 'col-start-2 md:col-start-auto';

  return (
    <section
      id="career"
      aria-labelledby="career-h"
      className="scroll-mt-6 py-10"
    >
      <SectionHeading
        id="career-h"
        index={sectionIndex('career')}
        title="~/CAREER"
        path="git log --career"
      />
      <ol
        className={`${panel} m-0 list-none p-0 font-mono text-sm leading-normal`}
      >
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

function Contact() {
  const { t } = useLocale();
  const { email, linkedin, github, medium } = profile.links;
  const cards = [
    { title: 'Email', handle: profile.email, link: email },
    { title: 'LinkedIn', handle: 'in/donghan-kim01', link: linkedin },
    { title: 'GitHub', handle: 'Donghan5', link: github },
    { title: 'Medium', handle: '@donghan.kim02', link: medium },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-h"
      className="scroll-mt-6 pt-10 pb-6"
    >
      <SectionHeading
        id="contact-h"
        index={sectionIndex('contact')}
        title="~/CONTACT"
        path="~/.local/share/donghan/contact"
      />
      <p className="m-0 mb-5 text-2xl font-semibold tracking-[-0.01em]">
        {t.footer.cta}
      </p>
      <ul className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <li key={c.title}>
            <a
              href={c.link.href}
              className={`${panel} group block h-full p-4 no-underline hover:border-accent`}
            >
              <span className="block font-mono text-[13px] font-semibold text-accent">
                {c.title}
              </span>
              <span className="mt-1 block text-sm break-all text-fg">
                {c.handle}
              </span>
              <span className="mt-3 block font-mono text-xs text-muted group-hover:text-accent">
                ↗ {t.contact.open}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function HomePage() {
  const { locale } = useLocale();

  return (
    <>
      <SectionRail />
      <Container>
        <SiteHeader onHome />
        <main id="main">
          <Hero />
          <Man />
          <Toolchain />
          <Projects />
          <Notes />
          <Career />
          <Contact />
        </main>
        <footer className="mt-12 flex flex-wrap justify-between gap-3 border-t border-line py-6 font-mono text-[11px] text-muted">
          <span>
            {profile.name} · {availability.location[locale]}
          </span>
          <span>static build · vite · react · vercel</span>
        </footer>
      </Container>
    </>
  );
}
