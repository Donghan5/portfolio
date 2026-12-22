# 04 — Claude Code: implement design option C + /status + 3 languages (`refactor/redesign`)

Read `docs/tasks/00-decisions.md` first. Create a `refactor/redesign` branch from `main` after the 03 integration is finished, and work there.

## Design references
- `docs/design/home.dc.html` (home), `docs/design/status.dc.html` (/status).
- These files are design-canvas originals. They mix inline styles, `{{...}}` template slots, and `<sc-for>` loops. **Read them only as a visual specification**, and reimplement them in the current stack (React 19 + Tailwind v4). Do not bring over canvas runtime code such as `support.js`, `<x-dc>`, or `DCLogic`.
- Ignore the reference's fixed width (`width: 1120px`); build a `max-width` container, centred and responsive. At 800px and below, two-column grids become one column and the navigation wraps.
- Replace the reference's `[...]` slots and sample data with real data or `TODO(donghan)`.

## 1. Update the content schema — `frontend/src/content/`
- Add `layer: 'network' | 'systems' | 'services' | 'platform'` and `status: 'done' | 'in-progress'` to `Project`. These replace the existing Track classification.
- Add `Note { kind: string; title: string; url?: string; status: 'planned' | 'published' }`. For now, add the reference's 4 examples as `planned`.
- Add `Availability { role; start; duration; location; languages }`: July 2027 / 6 months or longer / Paris, France / EN·FR(B2)·KO.
- Add Medium to the links: https://medium.com/@donghan.kim02. Do not add any CV-related field.

## 2. Three languages (EN default / FR / KO)
- Paths: `/` (en), `/fr`, `/ko`, plus `/status`, `/fr/status`, `/ko/status`. Use react-router.
- UI strings live in dictionaries in `frontend/src/i18n/{en,fr,ko}.ts`; content such as project descriptions carries per-locale text in `content/` (`{ en, fr, ko }` objects or per-locale files — pick the simpler one and report why).
- Write draft FR/KO translations, and put `// TODO(donghan): review translation` at the top of each file. Do not translate proper nouns, technical terms, or command labels (`$ ls projects/`).
- EN / FR / KO toggle at the top: change only the locale while keeping the current path. Update `<html lang>`, and save the choice in localStorage (wrapped in try/catch). Give each locale page `hreflang` alternate links.

## 3. Home page (based on home.dc.html)
Order: header (logo, projects / notes / career / status links, language toggle) → internship badge + hero + buttons (Get in touch = mailto, Availability, GitHub) → `$ ls projects/` card grid → `$ cat notes/` (Medium) → `$ git log --career` → Availability block → footer (email, linkedin, github, medium).
- Replace the existing components (About, Projects, Experience, Contact, Navbar, hero) with the new structure. Do not use a profile photo. Remove CSS and Font Awesome that are no longer used.

## 4. /status page (based on status.dc.html)
- **No invented values.** Show only real values known at build time:
  - Last deploy: inject the Vercel build environment variables `VERCEL_GIT_COMMIT_SHA` (first 7 characters), `VERCEL_GIT_COMMIT_MESSAGE`, and `VERCEL_GIT_COMMIT_REF` through Vite `define`; show `local` when they are missing. Show the build time too.
  - CI: the GitHub Actions workflow badge image (`https://github.com/Donghan5/portfolio_RAG/actions/workflows/ci.yml/badge.svg`) and an Actions link.
  - Website row: "Operational" (the page being up is itself the evidence).
  - TLS expiry, uptime, latency, check interval: show "planned" instead of values, and show the 60-day bars in grey with "No data yet".
- Instead of the reference's "Example data" label, add one line: "Live metrics: planned".
- Write three short runbooks in `docs/runbooks/` and link them as GitHub file links: `site-down.md` (check Vercel status → check the latest deploy → roll back), `rollback.md` (how to promote a previous deployment in Vercel), `domain-tls.md` (domain renewal date, where DNS records live, certificates managed automatically by Vercel). Mark uncertain account details `TODO(donghan)`.

## 5. Quality
- Accessibility: real `<a>`/`<button>` elements, `aria-label` on icon-only elements, visible keyboard focus, contrast of 4.5:1 or more, respect `prefers-reduced-motion`.
- `npm run lint && npm run build` pass. If possible, open the 6 routes (`/`, `/fr`, `/ko`, and each `/status`) with `npm run preview` and check the rendering.
- Split commits by feature, and do not push.
- Final report: what was implemented, where it differs from the reference and why, the `TODO(donghan)` list (including translation review), and manual tasks (e.g. checking the Vercel project settings).
