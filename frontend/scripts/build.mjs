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

const { render, renderNotFound, routes, locales, defaultLocale } = await import(
  pathToFileURL(join(ssrOut, 'entry-server.js')).href
);
const template = await readFile(join(dist, 'index.html'), 'utf8');

// renderToString emits <title>, <meta> and <link> first; they belong in <head>.
const hoisted = /^(?:<title>[^<]*<\/title>|<(?:meta|link)\b[^>]*\/?>)+/;

// Replacement functions, not strings: a string replacement expands `$$`, `$&`, `$'`
// and `$\`` patterns, so content such as a commit message could corrupt the page.
function page({ lang, head, body, keepScripts = true }) {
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

function fileFor(route) {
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

  const file = join(dist, fileFor(path));
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page({ lang, head, body }));
  manifest[path] = { lang, title };
}

// 404: every locale in one static page; the inline script shows the one the path asks for.
const pickLocale = `<script>(function(){var l=location.pathname.split('/')[1];if(${JSON.stringify(locales)}.indexOf(l)<0)l=${JSON.stringify(defaultLocale)};document.documentElement.lang=l;document.querySelectorAll('[data-locale]').forEach(function(s){s.hidden=s.getAttribute('data-locale')!==l;});})();</script>`;
await writeFile(
  join(dist, '404.html'),
  page({
    lang: 'en',
    head: '<title>404 · Page not found — donghank.website</title>\n    <meta name="robots" content="noindex" />',
    body: renderNotFound() + pickLocale,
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
