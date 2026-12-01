# Architecture

The portfolio is a static site: Vite, React, TypeScript, and Tailwind v4, hosted on Vercel. It has no server, database, or runtime secrets.

```mermaid
flowchart LR
    Content["frontend/src/content/"] --> App["React components"]
    App --> Build["vite build → dist/"]
    Build --> Host["Vercel static hosting"]
    Host --> Browser["Visitor"]
```

## Structure

- `frontend/src/content/` is the single source of portfolio data: profile, availability, projects, notes, and experience, typed in `types.ts`. Reader-facing text has `en`, `fr`, and `ko` values.
- `frontend/src/i18n/` holds UI strings per locale and the path helpers. English is served at `/`, French at `/fr`, Korean at `/ko`; each has a `/status` page.
- `frontend/src/components/` and `frontend/src/pages/` render those records. Components hold layout, not facts or copy.
- `/status` shows only values known at build time: the commit SHA, ref, and message (`BUILD_COMMIT_*` from the CD workflow, or `VERCEL_GIT_COMMIT_*` on Vercel's own builds, injected through Vite `define`), the build time, and the GitHub Actions badge. Uptime, latency, and TLS checks are marked planned. Runbooks live in `docs/runbooks/`.
- **Prerendering.** `npm run build` runs `frontend/scripts/build.mjs`: a normal client build, then a server build of `src/entry-server.tsx` that renders each route to HTML (`index.html`, `status.html`, `fr.html`, `fr/status.html`, `ko.html`, `ko/status.html`). Each file carries its own `lang`, title, description, canonical, hreflang, and Open Graph tags, and the full page body, so the content and contact links read without JavaScript. The browser then hydrates the same markup; client-side navigation and the language switch work as before.
- **HTTP routing.** `frontend/vercel.json` uses `cleanUrls` (serves `fr.html` at `/fr`) and has no catch-all rewrite. Any other path gets `404.html` with HTTP 404; the page holds the notice in all three languages and shows the one matching the URL prefix.

## Deployment

```mermaid
flowchart LR
    Push["push to main"] --> CI["ci.yml<br/>format · lint · build"]
    CI -- success --> Build["cd.yml<br/>vercel build"]
    Build --> Deploy["vercel deploy --skip-domain<br/>→ vercel promote"]
    Deploy --> Smoke["smoke.sh<br/>version.json sha · routes · bundle"]
    Smoke -- fail --> Rollback["vercel rollback<br/>to previous deployment"]
```

1. Every push and pull request runs `.github/workflows/ci.yml`: `npm ci`, `format:check`, `lint`, `build`.
2. When CI passes for a push to `main`, `.github/workflows/cd.yml` builds the same commit with the Vercel CLI, uploads it without moving the domain, then promotes it to production.
3. `.github/scripts/smoke.sh` checks the live domain. It reads `/version.json` (emitted at build time: commit SHA plus the `lang` and title of every route) and waits until it is JSON with the full SHA of the commit. It then checks every route's initial HTML for its language, title, main content, and contact link, checks that unknown paths under `/`, `/fr`, and `/ko` return 404 with the matching notice, and that the JS bundle is served as JavaScript.
4. If the smoke test fails, the workflow rolls back to the deployment that was live before.
5. Vercel's Git deploys are off for `main` (`git.deploymentEnabled` in `frontend/vercel.json`), so a commit that fails CI never reaches production. Pull requests still get Vercel preview deployments.

The Vercel token lives only in GitHub Actions secrets. The site itself still has no runtime secrets. Setup and failure handling: `docs/runbooks/deploy-pipeline.md`.

## Decisions

**No chatbot, no RAG.** The site used to include a chat widget backed by FastAPI, FastEmbed, Supabase pgvector, and Groq, and later a serverless chat function. It was removed because:

- The whole portfolio is about 2k tokens. Retrieval adds nothing that reading the page does not already give.
- A backend means cold starts, keep-alive crons, a database to keep from pausing, API keys to rotate, and rate limits to tune, all for a personal site.
- A public LLM endpoint is attack surface: prompt injection, cost abuse, and answers that can misstate facts about the author.

A static build removes all of that. Facts live in one typed place and render the same way every time.

**Prettier decides formatting.** CI fails on unformatted files, so style is not a review topic.
