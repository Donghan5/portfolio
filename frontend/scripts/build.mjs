// Builds the client bundle, then prerenders every route to static HTML.
//
// dist/index.html            → /            (cleanUrls on Vercel serves fr.html at /fr, …)
// dist/status.html           → /status
// dist/fr.html, fr/status.html, ko.html, ko/status.html
// dist/404.html              → any other path, served with HTTP 404
// dist/version.json          → commit SHA plus the title and lang of each route (smoke test)
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrOut = join(root, 'dist-ssr');

// One timestamp for both builds, so the client and server render the same build info.
process.env.BUILD_TIME ??= new Date().toISOString();

await build({ root, logLevel: 'warn' });
await build({
  root,
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: ssrOut, emptyOutDir: true },
});

const {
  render,
  renderNotFound,
  routes,
  locales,
  defaultLocale,
  projects,
  selected,
  skills,
} = await import(pathToFileURL(join(ssrOut, 'entry-server.js')).href);
const slugs = new Set(projects.map((p) => p.slug));
const featured = new Set(projects.filter((p) => p.featured).map((p) => p.slug));
const findDuplicates = (values) => [
  ...new Set(values.filter((v, i) => values.indexOf(v) !== i)),
];
const contentErrors = [
  ...findDuplicates(projects.map((p) => p.slug)).map(
    (slug) =>
      `projects.ts defines slug "${slug}" more than once: give each project a unique slug.`,
  ),
  ...findDuplicates(selected).map(
    (slug) =>
      `selected lists "${slug}" more than once: list each project once.`,
  ),
  ...(selected.length < 4 || selected.length > 6
    ? [
        `selected lists ${selected.length} projects: DESIGN.md §5.1 asks for 4 to 6.`,
      ]
    : []),
  ...skills.flatMap((group) =>
    group.skills.flatMap((skill) =>
      skill.evidence
        .filter((slug) => !slugs.has(slug))
        .map(
          (slug) =>
            `skill "${skill.name}" cites unknown project "${slug}": use a slug defined in projects.ts.`,
        ),
    ),
  ),
  ...selected
    .filter((slug) => !featured.has(slug))
    .map(
      (slug) =>
        `selected lists "${slug}", which is not a featured project: set featured: true in projects.ts or remove it from selected.`,
    ),
  ...projects
    .filter((p) => p.layer === 'machine learning' && selected.includes(p.slug))
    .map(
      (p) =>
        `selected lists ML project "${p.slug}": docs/tasks/00-decisions.md keeps ML projects out of the main list. Remove it from selected.`,
    ),
];
if (contentErrors.length > 0) {
  throw new Error(`content check failed:\n${contentErrors.join('\n')}`);
}

const template = await readFile(join(dist, 'index.html'), 'utf8');

// renderToString emits <title>, <meta> and <link> first; they belong in <head>.
const hoisted = /^(?:<title>[^<]*<\/title>|<(?:meta|link)\b[^>]*\/?>)+/;

// Replacement functions, not strings: a string replacement expands `$$`, `$&`, `$'`
// and `$\`` patterns, so content such as a commit message could corrupt the page.
function fillTemplate({ lang, head, body, keepScripts = true }) {
  let html = template
    .replace('<html lang="en">', () => `<html lang="${lang}">`)
    .replace('</head>', () => `${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  if (!keepScripts) {
    html = html.replace(/\s*<script type="module"[^>]*><\/script>/g, '');
    html = html.replace(/\s*<link rel="modulepreload"[^>]*>/g, '');
  }
  return html;
}

function toOutputFile(route) {
  return route === '/' ? 'index.html' : `${route.slice(1)}.html`;
}

const manifest = {};
for (const { path, locale: lang } of routes) {
  const markup = render(path);
  const head = markup.match(hoisted)?.[0] ?? '';
  const body = markup.slice(head.length);
  const title = head.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  if (!title || !body.includes('id="main"')) {
    throw new Error(`prerender ${path}: missing title or main content`);
  }

  const file = join(dist, toOutputFile(path));
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, fillTemplate({ lang, head, body }));
  manifest[path] = { lang, title };
}

// 404: every locale in one static page; the inline script shows the one the path asks for.
const localeSelectionScript = `<script>(function(){var l=location.pathname.split('/')[1];if(${JSON.stringify(locales)}.indexOf(l)<0)l=${JSON.stringify(defaultLocale)};document.documentElement.lang=l;document.querySelectorAll('[data-locale]').forEach(function(s){s.hidden=s.getAttribute('data-locale')!==l;});})();</script>`;
await writeFile(
  join(dist, '404.html'),
  fillTemplate({
    lang: 'en',
    head: '<title>404 · Page not found — donghank.website</title>\n    <meta name="robots" content="noindex" />',
    body: renderNotFound() + localeSelectionScript,
    keepScripts: false,
  }),
);

// version.json already has the SHA (vite plugin); add the routes for the smoke test.
const versionFile = join(dist, 'version.json');
const version = JSON.parse(await readFile(versionFile, 'utf8'));
await writeFile(
  versionFile,
  `${JSON.stringify({ ...version, routes: manifest }, null, 2)}\n`,
);

await rm(ssrOut, { recursive: true, force: true });
console.log(
  `prerendered ${routes.length} routes + 404.html (${process.env.BUILD_TIME})`,
);
