# CLAUDE.md

Static portfolio site for Donghan Kim (42 Paris), aimed at backend / infrastructure / DevOps internships. Read `docs/tasks/00-decisions.md` before larger changes; it overrides other task docs.

## Map

- `frontend/` — the only app. Vite + React + TypeScript + Tailwind v4, deployed on Vercel from this directory.
  - `src/content/` — all portfolio facts (profile, availability, projects, notes, experience), localized `{ en, fr, ko }`. Types in `types.ts`.
  - `src/i18n/` — UI strings per locale (`en.ts`, `fr.ts`, `ko.ts`) and locale path helpers.
  - `src/components/`, `src/pages/` — rendering and UI copy.
  - `src/index.css` — Tailwind entry and theme tokens.
- `DESIGN.md` — design contract for every presentation change; overrides the design decisions in the task docs.
- `docs/design/` — earlier design references (`home.dc.html`, `status.dc.html`), superseded by `DESIGN.md`.
- `docs/CONTENT.md` — how to add projects, experience, and notes.
- `docs/runbooks/` — site down, rollback, domain & TLS.

## Commands (run in `frontend/`, Node 22)

```sh
npm ci
npm run dev           # local server
npm run format        # Prettier write
npm run format:check  # CI check
npm run lint
npm run build         # tsc -b, client build, then prerender (scripts/build.mjs)
```

Run `npm run format:check && npm run lint && npm run build` before committing.

## Mandatory Design Contract

Before modifying any frontend code, UI component,
layout, styling, or user-facing content:

- Read and follow [`DESIGN.md`](DESIGN.md).
- Treat its requirements as mandatory constraints.
- Do not introduce unapproved design patterns.
- Preserve existing functional and architectural behavior.
- Validate all UI changes against its acceptance criteria.
- Report any deviation before implementation.

## Rules

- Change facts only in `frontend/src/content/`. Components read from there.
- Do not invent numbers, dates, or results. Mark anything unverified with `TODO(donghan)`.
- Prettier decides style. Do not hand-format or argue with it.
- Keep it static: no server code, API routes, or environment secrets.
- Keep diffs focused; add a dependency only when the task needs it.

## Don't

- Don't add a chatbot, RAG, LLM calls, `frontend/api/`, or a backend service.
- Don't add CV download links or "remote" wording.
- Don't push. The maintainer pushes.
- Don't commit `.env` files or credentials.
