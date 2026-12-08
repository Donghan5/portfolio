# Portfolio

Static portfolio site for Donghan Kim: Vite, React, TypeScript, and Tailwind v4 in `frontend/`, deployed on Vercel. There is no backend, database, chatbot, or runtime secret.

Before making changes, read:

- [CLAUDE.md](CLAUDE.md) — repository map, commands, and rules.
- [docs/tasks/00-decisions.md](docs/tasks/00-decisions.md) — confirmed decisions; it overrides the other task docs.
- [rule.md](rule.md) — coding rules.
- [agent-workflow.md](agent-workflow.md) — primary and reviewer roles when agents work together.

## Mandatory Design Contract

Before modifying any frontend code, UI component,
layout, styling, or user-facing content:

- Read and follow [`DESIGN.md`](DESIGN.md).
- Treat its requirements as mandatory constraints.
- Do not introduce unapproved design patterns.
- Preserve existing functional and architectural behavior.
- Validate all UI changes against its acceptance criteria.
- Report any deviation before implementation.

## Run and verify

From `frontend/`, with Node 22:

```bash
npm ci
npm run format:check
npm run lint
npm run build
```

Instruction layout follows the [AGENTS.md guide](https://agents.md/).
