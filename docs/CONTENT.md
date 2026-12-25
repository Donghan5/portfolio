# Editing content

All portfolio facts live in `frontend/src/content/`. Components never hold facts, so editing these files is enough.

| File            | Holds                                                   |
| --------------- | ------------------------------------------------------- |
| `profile.ts`    | name, hero text, About text, links, site URL, and `availability` |
| `projects.ts`   | projects (`featured: true` shows on the home page)      |
| `skills.ts`     | Technical Skills groups, each skill backed by projects  |
| `notes.ts`      | Medium write-ups                                        |
| `experience.ts` | About › Background entries, newest first   |
| `types.ts`      | the schema every file must match                        |

Text that readers see is `Localized`: an object with `en`, `fr`, and `ko`. TypeScript fails the build if one is missing.

## Add a project

1. Add an object to `projects.ts` that matches `Project` in `types.ts`. `title` is the original assignment name (shown as metadata); `displayTitle` is a descriptive title a reader understands without knowing 42.
2. Pick a `layer`: `network` (L1), `systems` (L2), `services` (L3), `platform` (L4), or `machine learning` (ML). Set `status` to `done` or `in-progress`.
3. Write `summary` in all three locales: one sentence on what it is and how it works. No measured result → no numbers.
4. `stack` holds technical terms in their usual casing (`C++98`, `BGP EVPN`, `epoll`); they are not translated.
5. Set `featured: true` only for projects that belong on the home page.
6. `selected` (bottom of `projects.ts`) lists the 4–6 slugs shown under Selected projects, in order of relevance. The other featured projects follow as a short list. The build fails if `selected` has fewer than 4 or more than 6 entries.

## Add a skill

Add it to a group in `skills.ts` only when a project shows it, and list that project's slug in `evidence`. The build fails on an unknown slug.

## Add experience

Add an entry to `experience.ts` with a localized `period` (for example `2024 — present`) and a localized `line` (`org · role · focus`).

## Add a note

Notes link to Medium (https://medium.com/@donghan.kim02). Until a post is published, list it in `notes.ts` with `status: 'planned'` and no `url`. When it goes live, add `url` and set `status: 'published'`. Planned notes are not shown: the Writing section appears only once at least one note is published.

## Three languages

The site supports English (default), French, and Korean. Every text you add or change must be updated in all three locales: content text in `src/content/`, UI strings in `src/i18n/{en,fr,ko}.ts`. Do not translate proper nouns or technical terms. If you cannot write a translation with confidence, write a draft and mark it `TODO(donghan): review translation`.

## Check and ship

1. In `frontend/`: `npm run format && npm run lint && npm run build`.
2. `npm run preview` and look at the changed section in `/`, `/fr`, and `/ko`. (`preview` falls back to `index.html` for unknown paths; production returns 404.)
3. Open a PR to get a Vercel preview. After merge, the **Frontend CD** workflow deploys `main` once CI passes.
