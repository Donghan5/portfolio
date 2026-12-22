# report-04 — Design option C + /status + 3 languages (`refactor/redesign`)

## Done

- **Content schema** (`frontend/src/content/`)
  - `Project`: `layer` (network/systems/services/platform), `status` (done/in-progress), `summary` (per locale), `stack`. Track classification removed.
  - Added `Note` (`notes.ts`, the reference's 4 examples as `planned`), `Availability` (`profile.ts`), and a Medium link. No CV field.
  - 6 featured projects: webserv, Inception of Things, cloud-1, chatapp, malloc, BADASS (in progress). Portfolio Website stays `featured: false`.
  - TPV and MLP have no card, only one line of "GitHub only" links below the grid (`mentionedProjects`).
- **3 languages**: `/`, `/fr`, `/ko`, and each `/status`. Added react-router (v7).
  - UI strings in `src/i18n/{en,fr,ko}.ts`; content in `content/` as `{ en, fr, ko }` objects.
  - **Why `{ en, fr, ko }`**: each fact lives in one place, so languages cannot drift apart (e.g. a figure fixed in only one language), and the `Localized` type catches a missing translation at build time. Per-locale files would copy each fact (URL, stack, status) three times.
  - The toggle changes only the locale while keeping the current path and hash. Updates `<html lang>`, saves to localStorage (try/catch), and on a first visit to an English URL moves to the saved language. Each page has canonical and `hreflang` (en/fr/ko/x-default) links.
- **Home page**: header → internship badge, hero, buttons (mailto / #availability / GitHub) → `$ ls projects/` → `$ cat notes/` → `$ git log --career` → Availability → footer. Removed the old Navbar/About/Projects/Experience/Contact/HomePage, the profile photo (`frontend/public/profile_image.JPG`), Font Awesome, old CSS, and `skills.ts`.
- **/status**: injects Vercel `VERCEL_GIT_COMMIT_SHA` (7 characters), `_MESSAGE`, `_REF`, and the build time through Vite `define` (`__BUILD_INFO__`), `local` when missing. CI shows the Actions badge + link. Website = Operational; TLS, latency, uptime, check interval = planned; 60-day bars grey + "No data yet". "Live metrics: planned" in the header.
- **Runbooks**: `docs/runbooks/site-down.md`, `rollback.md`, `domain-tls.md`, linked from /status as GitHub file links (ARCHITECTURE.md included).
- **Docs**: updated `docs/CONTENT.md`, `ARCHITECTURE.md`, and `CLAUDE.md` for the new structure.
- **Checks**: `format:check`, `lint`, and `build` pass. With `vite preview` + headless Chrome, all 6 routes respond 200; `/`, `/fr`, `/status`, and `/ko/status` checked by screenshot at 1280px and 390px. On `/fr/status`, checked `lang="fr"`, the title, hreflang, and toggle links (`/status`, `/fr/status`, `/ko/status`).

## Differences from the reference

| Area             | What differs                                                                                                     | Why                                                                                 |
| ---------------- | ---------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Width            | Fixed 1120px → `max-width` 1120px (status 960px) + 16/32px side padding                                          | Task instruction. Below 800px, 2 columns → 1, navigation wraps                      |
| /status colours  | The reference uses a light theme; the implementation uses the site's dark tokens                                 | Colour decision in 00-decisions and site consistency. Green is #4CC38A              |
| /status banner   | "All systems operational" → "Website operational" + build time                                                   | Nothing except the website is monitored, so "all normal" would be an unfounded claim |
| Components table | Domain & TLS = "Not monitored", CI = Actions link, Uptime probe = planned. Implemented as a `<table>`            | No invented values. The table is for screen readers                                 |
| CI card          | ✓ lint/test/build chips → the real badge image                                                                   | The chips were fixed values, and CI has no test step                                |
| Language toggle  | `<button aria-pressed>` → `<a aria-current>`                                                                     | Switching language navigates to a URL, so a link is correct                         |
| Nav/labels       | `projects`, `notes`, `career`, `/status`, `HEAD · now`, `done`/`in progress`, layer labels are not translated    | Path/code-like, like command labels. All other UI strings are translated            |
| Hero h1          | A `block` span per line instead of `<br>`, 40px on mobile                                                        | Responsive                                                                          |
| Added            | Skip-to-content link, a line of ML project links below the grid                                                  | Accessibility / 00-decisions' "mention only as GitHub links"                        |

## Adjustments before merge

- /status components table: below 800px, shown as a list that stacks status, latency, and uptime vertically for each component (no horizontal scrolling). From 800px up, the table stays.
- Home Availability: 1 column below 800px, 2 columns at 800–1023px, 4 columns from 1024px.

## TODO(donghan)

- [ ] **Review translations**: `src/i18n/fr.ts`, `src/i18n/ko.ts`, `src/content/profile.ts`, `projects.ts`, `experience.ts`, `notes.ts` (marked at the top of each file). In particular, the KO hero title is a newly written sentence, not a literal translation.
- [ ] `projects.ts` cloud-1: based on the old portfolio.json wording (Scaleway, Nginx, WordPress, MariaDB, TLS). Confirm it is correct.
- [ ] `projects.ts` malloc: one line on the allocation strategy, and the repository URL (currently github.com/Donghan5).
- [ ] `projects.ts` BADASS: repository URL (currently github.com/Donghan5).
- [ ] `projects.ts` Portfolio Website: whether to keep `featured: false`. Its `repoUrl` is `Donghan5/portfolio`, while this repository and the /status links use `Donghan5/portfolio_RAG`. Confirm which is correct.
- [ ] `docs/runbooks/*.md`: Vercel project name/team, domain registrar, expiry date, where DNS is managed.
- [ ] Content dropped from the screens this time: descriptions of 17 archived projects, detailed 42 Paris/military experience entries, the skills list. They remain in commit `c320b10` if they need to be restored.

## Manual tasks

- In the Vercel project, under **Settings → Environment Variables**, check that "Automatically expose System Environment Variables" is on. If it is off, `/status` shows `local` even in deployments.
- Check that the Vercel Root Directory is `frontend` (the rewrite in `vercel.json` sends paths like `/fr/status` to `index.html`).
- After deploying, check that the CI badge appears on `/status`. If the repository is private, the badge image will not load.
- hreflang and the title enter `<head>` after JS rendering (SPA). If search-engine visibility becomes important, consider prerendering separately.
- Look at it yourself with `npm run preview`, review the translations, then merge and push.
