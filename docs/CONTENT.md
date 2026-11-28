# Editing content

All portfolio facts live in `frontend/src/content/`. Components never hold facts, so editing these files is enough.

| File            | Holds                                                  |
| --------------- | ------------------------------------------------------ |
| `profile.ts`    | name, headline, summary, location, availability, links |
| `projects.ts`   | projects; `featured: true` shows on the home page      |
| `experience.ts` | career entries, newest first                           |
| `skills.ts`     | skill groups and About capabilities                    |
| `types.ts`      | the schema every file must match                       |

## Add a project

1. Add an object to `projects.ts` that matches `Project` in `types.ts`.
2. Fill `description` (what it is) and `evidence` (what you did, with results you actually measured). No measured result → leave numbers out.
3. Set `featured: true` only for projects that belong on the home page.
4. Add `repoUrl` and, if live, `demoUrl`.

## Add experience

Add an entry to `experience.ts` with `org`, `role`, `period` (for example `2024 — present`), a one-line `summary`, and `highlights`.

## Add a note

Notes link to Medium (https://medium.com/@donghan.kim02). Until a post is published, list it with `status: 'planned'` and no `url`. The `Note` type arrives with the redesign (`docs/tasks/04-redesign.md`).

## Three languages

The site supports English (default), French, and Korean. Every text you add or change must be updated in all three locales: content text in `src/content/`, UI strings in `src/i18n/{en,fr,ko}.ts`. Do not translate proper nouns, technical terms, or command labels such as `$ ls projects/`. If you cannot write a translation with confidence, write a draft and mark it `TODO(donghan): 번역 검토`.

Until the redesign lands, content is English only.

## Check and ship

1. In `frontend/`: `npm run format && npm run lint && npm run build`.
2. `npm run preview` and look at the changed section.
3. Push to `main` (or open a PR) and check the Vercel deployment.
