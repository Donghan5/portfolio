# Coding rules

- Name functions for the action they perform. Use `camelCase` for functions and variables, and `PascalCase` for React components.
- Keep functions focused. Aim for at most three parameters and three local variables. Review either count above five. Prefer explicit data flow when it reads more clearly than a new wrapper or object.
- Add comments only to explain behavior or constraints the code cannot express clearly on its own.
- Follow the repository's formatting and tooling: Prettier decides style, ESLint and `tsc` must pass.
- Keep facts in `frontend/src/content/` and translated UI strings in `frontend/src/i18n/`. Components hold layout and untranslated labels only (command labels, section paths).
- Keep the site static: no server code, API routes, or secrets in the code.
- Keep diffs focused, reuse the current structure, and add dependencies only when the task requires them. Verify changed behavior through its normal entry point.

Style reference: [ECC common rules](https://github.com/affaan-m/ECC/blob/main/rules/common/coding-style.md).
