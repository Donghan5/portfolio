import { profile } from '../content';
import { useLocale } from '../i18n/context';
import Container from '../components/Container';
import SiteHeader from '../components/SiteHeader';

const build = __BUILD_INFO__;
const repo = profile.siteRepoUrl;
const ciWorkflow = `${repo}/actions/workflows/ci.yml`;
const cdWorkflow = `${repo}/actions/workflows/cd.yml`;
const docUrl = (path: string) => `${repo}/blob/main/${path}`;

const card = 'rounded-[10px] border border-line bg-surface px-6 py-5';
const h2 = 'm-0 text-lg font-semibold';
const mono = 'font-mono';

function Dot({ tone }: { tone: 'ok' | 'muted' }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block size-2 shrink-0 rounded-full ${tone === 'ok' ? 'bg-ok' : 'bg-line-strong'}`}
    />
  );
}

function Planned() {
  const { t } = useLocale();
  return (
    <span className="rounded border border-dashed border-line-strong px-2 py-0.5 font-mono text-[11px] text-muted">
      {t.status.planned}
    </span>
  );
}

function Components() {
  const { t } = useLocale();
  const s = t.status;
  const dash = <span className="text-muted">—</span>;

  const rows = [
    {
      name: s.rows.website,
      detail: s.rows.websiteDetail,
      status: (
        <span className="flex items-center gap-2 text-ok">
          <Dot tone="ok" />
          {s.operational}
        </span>
      ),
      latency: <Planned />,
      uptime: <Planned />,
    },
    {
      name: s.rows.domain,
      detail: s.rows.domainDetail,
      status: (
        <span className="flex items-center gap-2 text-muted">
          <Dot tone="muted" />
          {s.notMonitored}
        </span>
      ),
      latency: dash,
      uptime: <Planned />,
    },
    {
      name: s.rows.ci,
      detail: s.rows.ciDetail,
      status: (
        <a href={ciWorkflow}>
          {s.ciLink} <span aria-hidden="true">→</span>
        </a>
      ),
      latency: dash,
      uptime: dash,
    },
    {
      name: s.rows.cd,
      detail: s.rows.cdDetail,
      status: (
        <a href={cdWorkflow}>
          {s.ciLink} <span aria-hidden="true">→</span>
        </a>
      ),
      latency: dash,
      uptime: dash,
    },
    {
      name: s.rows.probe,
      detail: s.rows.probeDetail,
      status: <Planned />,
      latency: dash,
      uptime: dash,
    },
  ];

  const th =
    'px-5 py-3 text-left font-mono text-[11px] font-normal tracking-[0.04em] text-muted uppercase';
  const td = 'px-5 py-4 align-middle';

  return (
    <section aria-labelledby="components-h" className="py-6">
      <h2 id="components-h" className={`mb-4 ${h2}`}>
        {s.components}
      </h2>
      <div className="hidden overflow-x-auto rounded-[10px] border border-line bg-surface md:block">
        <table className="w-full min-w-[620px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className={`${th} w-[40%]`}>
                {s.columns.component}
              </th>
              <th scope="col" className={th}>
                {s.columns.status}
              </th>
              <th scope="col" className={th}>
                {s.columns.latency}
              </th>
              <th scope="col" className={th}>
                {s.columns.uptime}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-line last:border-0">
                <th scope="row" className={`${td} text-left font-normal`}>
                  <span className="block text-[15px] font-medium">
                    {r.name}
                  </span>
                  <span className="mt-0.5 block font-mono text-xs text-muted">
                    {r.detail}
                  </span>
                </th>
                <td className={td}>{r.status}</td>
                <td className={td}>{r.latency}</td>
                <td className={td}>{r.uptime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Below 800px: one block per component, metrics stacked. */}
      <ul className="m-0 list-none rounded-[10px] border border-line bg-surface p-0 md:hidden">
        {rows.map((r) => (
          <li
            key={r.name}
            className="border-b border-line px-5 py-4 last:border-0"
          >
            <p className="m-0 text-[15px] font-medium">{r.name}</p>
            <p className="m-0 mt-0.5 font-mono text-xs text-muted">
              {r.detail}
            </p>
            <dl className="m-0 mt-3 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 text-sm">
              {[
                [s.columns.status, r.status],
                [s.columns.latency, r.latency],
                [s.columns.uptime, r.uptime],
              ].map(([label, value], i) => (
                <div key={i} className="contents">
                  <dt className="font-mono text-[11px] tracking-[0.04em] text-muted uppercase">
                    {label}
                  </dt>
                  <dd className="m-0">{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </section>
  );
}

function History() {
  const { t } = useLocale();
  const s = t.status;

  return (
    <section aria-labelledby="history-h" className="py-6">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
        <h2 id="history-h" className={h2}>
          {s.history}
        </h2>
        <p className="m-0 text-[13px] text-muted">{s.noData}</p>
      </div>
      <div
        role="img"
        aria-label={s.historyLabel}
        className="flex h-9 gap-[2px] sm:gap-[3px]"
      >
        {Array.from({ length: 60 }, (_, i) => (
          <div key={i} className="flex-1 rounded-sm bg-line" />
        ))}
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[11px] text-muted">
        <span>{s.daysAgo}</span>
        <span>{s.today}</span>
      </div>
    </section>
  );
}

function Deploy() {
  const { locale, t } = useLocale();
  const s = t.status;
  const builtAt = new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(new Date(build.builtAt));

  return (
    <section className="grid grid-cols-1 gap-4 py-6 md:grid-cols-2">
      <div className={card}>
        <h2 className="m-0 mb-3.5 text-base font-semibold">{s.lastDeploy}</h2>
        {build.sha ? (
          <>
            <p className={`m-0 ${mono} text-[13px]`}>
              <a href={`${repo}/commit/${build.sha}`}>{build.sha}</a>
              {build.ref && ` · ${build.ref}`}
            </p>
            {build.message && (
              <p className="m-0 mt-1.5 text-sm break-words text-muted">
                {build.message.split('\n')[0]}
              </p>
            )}
          </>
        ) : (
          <p className={`m-0 ${mono} text-[13px]`}>
            local
            <span className="ml-2 font-sans text-sm text-muted">
              {s.localBuild}
            </span>
          </p>
        )}
        <p className={`m-0 mt-3.5 ${mono} text-xs text-muted`}>
          {build.sha ? 'Vercel · ' : ''}
          {s.builtAt} <time dateTime={build.builtAt}>{builtAt} UTC</time>
        </p>
      </div>
      <div className={card}>
        <h2 className="m-0 mb-3.5 text-base font-semibold">{s.ciTitle}</h2>
        <ul className="m-0 flex list-none flex-col items-start gap-2 p-0">
          {[
            { href: ciWorkflow, alt: s.ciBadgeAlt },
            { href: cdWorkflow, alt: s.cdBadgeAlt },
          ].map((b) => (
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
        <p className={`m-0 mt-3.5 ${mono} text-xs text-muted`}>{s.pipeline}</p>
        <p className={`m-0 mt-1.5 ${mono} text-xs`}>
          <a href={`${repo}/actions`} className="text-muted">
            {s.ciLink} <span aria-hidden="true">→</span>
          </a>
        </p>
      </div>
    </section>
  );
}

function Checks() {
  const { t } = useLocale();
  const s = t.status;
  const items = [
    { value: s.planned, label: s.tls, planned: true },
    { value: s.planned, label: s.probeFrequency, planned: true },
    { value: s.staticValue, label: s.staticDetail, planned: false },
  ];

  return (
    <section aria-labelledby="checks-h" className="py-6">
      <h2 id="checks-h" className={`mb-4 ${h2}`}>
        {s.checks}
      </h2>
      <dl className="m-0 grid grid-cols-1 gap-4 md:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex flex-col-reverse border-t-2 border-fg px-5 py-[18px]"
          >
            <dt className="mt-1 text-[13px] text-muted">{item.label}</dt>
            <dd
              className={`m-0 text-[22px] font-semibold ${item.planned ? 'text-muted' : ''}`}
            >
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function HowItRuns() {
  const { t } = useLocale();
  const s = t.status;
  const links = [
    { label: s.architecture, href: docUrl('ARCHITECTURE.md') },
    { label: s.runbookDown, href: docUrl('docs/runbooks/site-down.md') },
    { label: s.runbookRollback, href: docUrl('docs/runbooks/rollback.md') },
    { label: s.runbookDomain, href: docUrl('docs/runbooks/domain-tls.md') },
  ];

  return (
    <section aria-labelledby="runs-h" className="py-6">
      <h2 id="runs-h" className={`mb-4 ${h2}`}>
        {s.howItRuns}
      </h2>
      <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              className="inline-flex min-h-11 items-center rounded-lg border border-line-strong px-4 no-underline"
            >
              {l.label} <span aria-hidden="true">&nbsp;→</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function StatusPage() {
  const { t } = useLocale();
  const s = t.status;

  return (
    <Container>
      <SiteHeader onHome={false} />
      <main id="main" className="pb-20">
        <section className="pt-14 pb-8">
          <h1 className="m-0 text-[40px] font-semibold tracking-[-0.02em]">
            {s.title}
          </h1>
          <p className="m-0 mt-2 font-mono text-xs text-muted">
            {s.liveMetrics}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-ok/40 bg-ok/10 px-6 py-5">
            <p className="m-0 flex items-center gap-2.5 text-[17px] font-semibold text-ok">
              <Dot tone="ok" />
              {s.banner}
            </p>
            <p className="m-0 font-mono text-xs text-soft">
              {s.builtAt}{' '}
              <time dateTime={build.builtAt}>
                {build.builtAt.slice(0, 16).replace('T', ' ')} UTC
              </time>
            </p>
          </div>
        </section>
        <Components />
        <History />
        <Deploy />
        <Checks />
        <HowItRuns />
      </main>
    </Container>
  );
}
