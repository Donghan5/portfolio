# 00 — Confirmed decisions (every agent reads this first)

If this document conflicts with another task document, **this document wins**.

## Purpose of the site

- Portfolio of Donghan Kim. As a 42 Paris (RNCP 7) student, he is looking for a **backend / infrastructure / DevOps internship**.
- Internship: **starts July 2027, 6 months or longer, in Paris or Seoul.** (Do not use "remote" or "remote EU" wording.)
- Languages: supports **English (default) / French / Korean**.
- CV download is **not offered** (no link, no button). The CV button in `DESIGN.md` applies only when a real CV document exists, so do not add one until such a document exists and this decision changes.
- Blog: Medium — https://medium.com/@donghan.kim02 (no posts yet, shown as "planned").

## Architecture

- **The chatbot feature is removed entirely.** No RAG, `/api/chat`, LLM, rate limiting, evals, or ⌘K chat widget.
- The site is a **static site** (Vite + React + Tailwind v4, deployed on Vercel). There is no server, database, or runtime secret.
- Removed: `api-gateway/`, `rag-service/`, `koyeb.yaml`, `render.yaml`, `frontend/api/` (all of it), `CommandPalette.tsx`, `NEXT_STEPS.md`, `claude.md`, and all Supabase-related code.
- The only source of portfolio content is `frontend/src/content/`.

## Design

- **Changed 2026-12-08: presentation follows [`DESIGN.md`](../../DESIGN.md) at the repository root.** That document decides layout, colour, fonts, navigation, hero, and tone of copy, and takes precedence over this document and the other task documents (including 05). It replaces the 2026-11-30 man-page style decision (numbered sections, man-page-style introduction, `>_` project cards, dark colours, Inter + JetBrains Mono).
- No proficiency labels (expert/strong, etc.) until Donghan sets them himself.
- Projects are classified by stack layer: L1 network / L2 systems / L3 services / L4 platform. Status labels `done` / `in progress`.

## Content rules

- **Do not invent numbers or facts.** Do not add figures that were never measured. Mark anything uncertain with `TODO(donghan)`.
- Featured projects: chosen from the GitHub (Donghan5) repositories (document 05). **Exclude chatapp.** **Changed 2026-11-30:** the ML projects (TPV, MLP) also stay on the home page. They are `featured: true` with layer `machine learning`, are not in the spotlight, and appear only in the "more projects" list. **Changed 2026-12-01:** this site itself is listed as `portfolio` (Portfolio Website), `featured: true`, in the spotlight.
- Experience: 42 Paris (2024 — present), Republic of Korea Army, Sergeant (2020 — 2022).
- Contact: donghank@student.42.fr, linkedin.com/in/donghan-kim01, github.com/Donghan5, Medium.

## Working method

- Do not put secrets in code or commits. A human pushes.
- Prettier decides formatting. A full-repository format runs only once, in step 03.
- At the end of each step, the final report records: what was done, what was not done, the `TODO(donghan)` list, and manual tasks for a human.
