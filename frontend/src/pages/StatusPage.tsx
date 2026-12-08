import type { ReactNode } from 'react';
import { profile } from '../content';
import { useLocale } from '../i18n/context';
import Container from '../components/Container';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';

const build = __BUILD_INFO__;
const repo = profile.siteRepoUrl;
const ciWorkflow = `${repo}/actions/workflows/ci.yml`;
const cdWorkflow = `${repo}/actions/workflows/cd.yml`;
const buildDocUrl = (path: string) => `${repo}/blob/main/${path}`;

// Fixed format, not Intl: the prerender (Node) and the browser must print the same text.
const builtAt = build.builtAt.slice(0, 16).replace('T', ' ');

const h2 = 'm-0 mb-4 text-[clamp(1.25rem,1.1rem+0.5vw,1.5rem)] font-semibold';
const section = 'border-t border-border py-10';

interface StatusSectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

function StatusSection({ id, title, children }: StatusSectionProps) {
  return (
    <section aria-labelledby={id} className={section}>
      <h2 id={id} className={h2}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Deployment() {
  const s = useLocale().t.status;
  const commit = build.sha ? (
    <>
      <a href={`${repo}/commit/${build.sha}`} className="font-mono">
        {build.sha}
      </a>
      {build.message && (
        <span className="mt-1 block text-text-muted">
          {build.message.split('\n')[0]}
        </span>
      )}
    </>
  ) : (
    s.localBuild
  );
  const rows = [
    ...(build.sha ? [{ label: s.platform, value: s.platformValue }] : []),
    { label: s.commit, value: commit },
    ...(build.ref
      ? [
          {
            label: s.branch,
            value: <span className="font-mono">{build.ref}</span>,
          },
        ]
      : []),
    {
      label: s.builtAt,
      value: (
        <time dateTime={build.builtAt} className="font-mono">
          {builtAt} UTC
        </time>
      ),
    },
  ];

  return (
    <StatusSection id="deployment-h" title={s.deployment}>
      <dl className="m-0 grid gap-x-8 gap-y-2 text-[15px] sm:grid-cols-[9rem_minmax(0,1fr)]">
        {rows.map((r) => (
          <div key={r.label} className="contents">
            <dt className="text-text-muted">{r.label}</dt>
            <dd className="m-0 mb-2 break-words sm:mb-0">{r.value}</dd>
          </div>
        ))}
      </dl>
    </StatusSection>
  );
}

function Pipeline() {
  const s = useLocale().t.status;
  const badges = [
    { href: ciWorkflow, alt: s.ciBadgeAlt },
    { href: cdWorkflow, alt: s.cdBadgeAlt },
  ];

  return (
    <StatusSection id="pipeline-h" title={s.pipelineTitle}>
      <p className="m-0">{s.pipeline}</p>
      <h3 className="m-0 mt-6 mb-3 text-[15px] font-semibold">{s.badges}</h3>
      {/* GitHub renders each badge from the latest run; if one fails to load, its alt text shows. */}
      <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
        {badges.map((b) => (
          <li key={b.href}>
            <a href={b.href} className="inline-flex">
              <img
                src={`${b.href}/badge.svg?branch=main`}
                alt={b.alt}
                height={20}
                className="h-5"
              />
            </a>
          </li>
        ))}
      </ul>
      <p className="m-0 mt-4 text-[15px]">
        <a href={`${repo}/actions`}>
          {s.allRuns}
          <span aria-hidden="true"> ↗</span>
        </a>
      </p>
    </StatusSection>
  );
}

function Documentation() {
  const s = useLocale().t.status;
  const docs = [
    { label: s.architecture, path: 'ARCHITECTURE.md' },
    { label: s.runbookPipeline, path: 'docs/runbooks/deploy-pipeline.md' },
    { label: s.cdRecord, path: 'docs/runbooks/cd-status.md' },
    { label: s.runbookDown, path: 'docs/runbooks/site-down.md' },
    { label: s.runbookRollback, path: 'docs/runbooks/rollback.md' },
    { label: s.runbookDomain, path: 'docs/runbooks/domain-tls.md' },
  ];

  return (
    <StatusSection id="docs-h" title={s.docs}>
      <ul className="m-0 list-none space-y-2 p-0 text-[15px]">
        {docs.map((d) => (
          <li key={d.path}>
            <a href={buildDocUrl(d.path)}>
              {d.label}
              <span aria-hidden="true"> ↗</span>
            </a>
          </li>
        ))}
      </ul>
    </StatusSection>
  );
}

export default function StatusPage() {
  const s = useLocale().t.status;

  return (
    <Container>
      <SiteHeader onHome={false} />
      <main id="main" className="max-w-[45rem]">
        <section className="pt-10 pb-10 md:pt-16">
          <h1 className="m-0 text-[clamp(2rem,1.6rem+1.6vw,2.75rem)] leading-tight font-semibold">
            {s.title}
          </h1>
          <p className="m-0 mt-4 text-text-muted">{s.intro}</p>
        </section>
        <Deployment />
        <Pipeline />
        <Documentation />
      </main>
      <SiteFooter onStatus />
    </Container>
  );
}
