# Editing content

All portfolio facts live in `frontend/src/content/`. Components never hold facts, so editing these files is enough.

| File            | Holds                                                   |
| --------------- | ------------------------------------------------------- |
| `profile.ts`    | name, hero text, links, site URL, and `availability`    |
| `projects.ts`   | project cards (`featured: true` shows on the home page) |
| `notes.ts`      | Medium write-ups                                        |
| `experience.ts` | career entries for `$ git log --career`, newest first   |
| `types.ts`      | the schema every file must match                        |

Text that readers see is `Localized`: an object with `en`, `fr`, and `ko`. TypeScript fails the build if one is missing.

## Add a project

1. Add an object to `projects.ts` that matches `Project` in `types.ts`.
2. Pick a `layer`: `network` (L1), `systems` (L2), `services` (L3), `platform` (L4), or `machine learning` (ML). Set `status` to `done` or `in-progress`.
3. Write `summary` in all three locales: one sentence on what it is and how it works. No measured result → no numbers.
4. `stack` holds lowercase technical terms; they are not translated.
5. Set `featured: true` only for projects that belong on the home page.
6. `spotlight` (bottom of `projects.ts`) lists the slugs shown first as large cards, in order. The other featured projects follow as a compact list.

## Add experience

Add an entry to `experience.ts` with a localized `period` (for example `2024 — present`) and a localized `line` (`org · role · focus`).

## Add a note

Notes link to Medium (https://medium.com/@donghan.kim02). Until a post is published, list it in `notes.ts` with `status: 'planned'` and no `url`. When it goes live, add `url` and set `status: 'published'`. Planned notes are not shown: the Notes section and its menu entries appear only once at least one note is published.

## Three languages

The site supports English (default), French, and Korean. Every text you add or change must be updated in all three locales: content text in `src/content/`, UI strings in `src/i18n/{en,fr,ko}.ts`. Do not translate proper nouns, technical terms, or command labels such as `$ ls projects/`. If you cannot write a translation with confidence, write a draft and mark it `TODO(donghan): 번역 검토`.

## Check and ship

1. In `frontend/`: `npm run format && npm run lint && npm run build`.
2. `npm run preview` and look at the changed section in `/`, `/fr`, and `/ko`. (`preview` falls back to `index.html` for unknown paths; production returns 404.)
3. Open a PR to get a Vercel preview. After merge, the **Frontend CD** workflow deploys `main` once CI passes.
