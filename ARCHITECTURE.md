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
- `/status` shows only values known at build time: the commit SHA, ref, and message Vercel exposes (`VERCEL_GIT_COMMIT_*`, injected through Vite `define`), the build time, and the GitHub Actions badge. Uptime, latency, and TLS checks are marked planned. Runbooks live in `docs/runbooks/`.
- `frontend/vercel.json` rewrites every path to `index.html` so client-side routes resolve.

## Deployment

1. A push to `main` triggers GitHub Actions (`.github/workflows/ci.yml`): `npm ci`, `format:check`, `lint`, `build`.
2. Vercel builds the same commit from `frontend/` and serves `dist/`. Pull requests get preview deployments.

## Decisions

**No chatbot, no RAG.** The site used to include a chat widget backed by FastAPI, FastEmbed, Supabase pgvector, and Groq, and later a serverless chat function. It was removed because:

- The whole portfolio is about 2k tokens. Retrieval adds nothing that reading the page does not already give.
- A backend means cold starts, keep-alive crons, a database to keep from pausing, API keys to rotate, and rate limits to tune, all for a personal site.
- A public LLM endpoint is attack surface: prompt injection, cost abuse, and answers that can misstate facts about the author.

A static build removes all of that. Facts live in one typed place and render the same way every time.

**Prettier decides formatting.** CI fails on unformatted files, so style is not a review topic.
