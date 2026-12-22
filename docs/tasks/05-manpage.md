# 05 — man-page style + GitHub-based projects

Read `docs/tasks/00-decisions.md` first (including the 2026-11-30 design change).
Shared base: the first commit on the `refactor/manpage` branch (`Project.language`, the `Tool` and `ToolGroup` types, placeholder data in `toolchain.ts`).

| Part       | Owner  | Branch / location                                       | Files touched                                                 |
| ---------- | ------ | ------------------------------------------------------- | ------------------------------------------------------------- |
| A. Content | Codex  | `refactor/github-content` (`.worktrees/github-content`) | `frontend/src/content/` only                                  |
| B. Screens | Claude | `refactor/manpage`                                      | `src/pages/`, `src/components/`, `src/i18n/`, `src/index.css` |

When A is done, Claude merges `refactor/github-content` into `refactor/manpage` and checks the screens again.

## A. Content — choose projects again from the GitHub repositories (Codex)

Material: a folder fetched in advance through the GitHub API (its path is in the prompt). Each repository has `README.md`, `languages.json`, and `tree.txt` (file list), plus the full list in `repos.json`. Do not use the network.

1. **`projects.ts`**
   - Remove `chatapp` entirely.
   - Choose 6–9 `featured: true` cards from repositories that serve as evidence for a backend / infrastructure / DevOps / systems / network applicant. Exclude frontend exercises (quiz_app, weather_app, component_catalog_page), hobby apps (CoDarling, App_ios_project_planit), forks, and the profile repository.
   - Where to show the ML projects (total-perspective-vortex, multilayer_perceptron) and the `portfolio` entry follows `00-decisions.md` (content rules). The `repoUrl` of `portfolio` is `https://github.com/Donghan5/portfolio`.
   - Each entry: `layer` (network / systems / services / platform; ML projects use `machine learning`, following `Project['layer']` in `types.ts`), `status` (`in-progress` if the README says it is in progress or if it is BADASS, otherwise `done`), `language` (the actual implementation language, judged from languages.json and the file list; GitHub's tally can be wrong: webserv is counted as HTML but is C++), `stack` (2–4 lowercase technical terms), `summary` (one sentence each in en/fr/ko), `repoUrl`.
   - **Write nothing without evidence in the README or the file list.** Use only numbers that are in the README. For a repository without a README, write only what the file list confirms and add a `TODO(donghan)` comment.
2. **`toolchain.ts`**: 3–6 tools for each of the four layers. `name` (proper noun as is), `detail` (short lowercase description), `evidence` (slugs of projects that actually use the tool; every slug must exist in `projects`). No proficiency labels.
3. **`profile.ts`**: set `siteRepoUrl` to `https://github.com/Donghan5/portfolio` (the repository was renamed).
4. Do not change `types.ts`. If it needs to change, note it in the report.
5. Commit after `npm run format && npm run lint && npm run build` pass in `frontend/`. Do not push.
6. Report `docs/tasks/report-05-content.md`: the chosen projects and their evidence (which part of the README), excluded repositories and why, and the `TODO(donghan)` list.

## B. Screens — man-page style (Claude)

- Header: site name, a chip with the real build SHA (`__BUILD_INFO__`, `local` when missing), navigation such as `>_ man`, language toggle.
- Hero: path label, name, one-line introduction, buttons, job-seeking badge.
- Each section has a `>> [0n] ~/NAME` heading with a path label on the right: `[01] ~/MAN DONGHAN` (NAME / SYNOPSIS / DESCRIPTION / AVAILABILITY / SEE ALSO), `[02] ~/TOOLCHAIN` (by layer, with evidence links), `[03] ~/PROJECTS` (`>_ name` cards), `[04] ~/NOTES`, `[05] ~/CAREER`, `[06] ~/CONTACT`.
- On wide screens, a section index (00–06) on the left, hidden at 800px and below.
- Translation rules, accessibility, and responsive criteria are the same as in 04. On /status, only match the header style.
