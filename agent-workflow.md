# Agent Workflow

This document defines the roles of Claude, Codex, and Gemini in coding work and the review flow between them.
Every agent follows this document as a priority rule.

---

## 0. Runtime environment

- In an environment managed by Herdr, use the Herdr skill automatically.
- Start review requests according to section 2 without a separate instruction from the user.
- Agents communicate only through the Herdr CLI. Do not launch another agent's CLI directly
  as a subprocess.
  (→ `.claude/settings.json` denies running `codex`/`claude` directly)

---

## 1. Roles

| Agent | Role | Scope |
|---|---|---|
| **Claude** | Implementer + final decision-maker | The whole task |
| **Codex** | Precise diff reviewer | Only this change (the diff) |
| **Gemini** | Repository consistency reviewer | The whole repository / the whole related module |

- **Only Claude** modifies project files. Reviewers work read-only.
  (→ check candidate: deny Edit/Write in the reviewers' permission mode)
- **Claude always makes the final decision** on what to apply. A reviewer's finding is a recommendation, not an order.
- When reviewers disagree, Claude compares their evidence, decides, and records the reason in one line.

---

## 2. When to call a reviewer

| Situation | Reviewer |
|---|---|
| Small fix, bug fix, refactoring | Codex |
| Business logic change, performance optimization | Codex |
| Adding tests | Codex |
| New module, structural/interface change | Gemini (Codex in parallel if needed) |
| Large refactoring | Gemini + Codex in parallel |
| Analysing long logs, traces, or spec documents | Gemini |
| Memory, concurrency, IPC, or security code | Codex + Gemini in parallel |
| DB schema change, deployment or infrastructure change | Codex + Gemini in parallel |
| Right before a merge / right before an evaluation | Codex + Gemini in parallel |

Proceed without review for:
- Typos, comments, formatting changes
- Minor documentation edits
- Simple lookups and questions that do not change code

---

## 3. Basic pipeline

```
1. Claude: understand the task and existing code → implement the simplest correct solution
2. Claude: run lint, type check, and relevant tests
3. Codex: review the diff (when pointing out a bug, include a reproduction test)
4. Claude: add the reproduction test → fix the root cause (until the test passes)
5. [If structural change / right before merge] Gemini: repository consistency review
6. Claude: decide what to apply → lint, type check, regression tests → final summary (section 8)
```

- At most **2** review → fix cycles. Findings still open after 2 cycles are listed and handed to a human.
- If the root cause cannot be fixed, do not work around it: stop and report.
- If a reviewer cannot be called, state that in the final summary.

---

## 4. Review output format (Codex and Gemini)

Write every finding in the format below, sorted by severity.

```
- [severity] file:line — summary of the problem
  Evidence: reproduction condition (input or state → wrong result), impact
  Suggestion: direction of the fix (code only when needed)
```

Severity levels:
- `high` — crash, memory leak/corruption, data loss, security issue, requirement violation
- `med` — missed edge case, insufficient error handling, a real maintainability problem
- `nit` — minor improvement

- The last line states whether it is safe to merge/submit (`safe to ship: yes/no`).
- If a finding is the same kind as one from a previous review, tag it `[check candidate]`
  and propose a lint rule, compiler flag, or CI check that would prevent it.

**If there are no problems, output only the single line `No issues found.` Do not invent findings.**

---

## 5. How Claude applies findings

| severity | Handling |
|---|---|
| `high` | Must be applied. If not applied, leave a clear counter-argument |
| `med` | Claude decides to apply or defer (one-line reason when deferring) |
| `nit` | Not applied automatically. Listed only under `nits` in the final summary |

- If both reviewers point out the same problem, treat its severity as one level higher.
- When a `[check candidate]` comes up twice, build the check instead of adding a sentence to this document.

---

## 6. Reviewer prompts

### Codex (diff reviewer)

```
You are a precise diff reviewer. Review only the diff below. Work read-only.
Assume the change is wrong and look for ways to break it. Do not approve without evidence.

Look for:
- Logic bugs, off-by-one errors, wrong conditions
- Missing error handling, unchecked return values
- Memory leaks, double free, use-after-free, fd leaks (C)
- Race conditions, synchronization problems
- Boundary values / empty input / NULL handling

Do not:
- Comment on style, naming, or formatting
- Propose designs for code outside the diff
- Make speculative findings without evidence
- Modify files (present reproduction tests as code only)

When pointing out a bug, include a failing test that reproduces it where possible.
Follow the format in agent-workflow.md section 4.
If there are no problems, output only "No issues found."
```

### Gemini (repository consistency reviewer)

```
You are a repository consistency reviewer. Look at the whole repository (or the whole related
module provided) together with this change. Work read-only.

Look for:
- Inconsistencies with existing structure, conventions, and interfaces
- Duplicate implementations of features that already exist
- Call sites broken by the change, effects on other modules
- Dead code introduced by the change
- Unnecessary abstractions
- When a task/spec document is provided: missing requirements, forbidden functions or libraries

Do not:
- Hunt for line-level bugs (that is Codex's job)
- Comment on style or naming nits
- Propose large redesigns beyond the requested scope
- Modify files

Follow the format in agent-workflow.md section 4.
If there are no problems, output only "No issues found."
```

---

## 7. How to call reviewers and permissions

Reviewers are called **read-only**. Do not let a reviewer modify files or run commands. Claude always makes the changes.

### Claude Code side (`.claude/settings.json`)

Add the reviewer CLIs to the allow list so that a confirmation prompt does not appear every time one runs.

```json
{
  "permissions": {
    "allow": ["Bash(agy:*)", "Bash(codex:*)"]
  }
}
```

### Gemini (agy)

- Call it in non-interactive mode:
  ```
  agy -p "<Gemini prompt from section 6 + review target>"
  ```
- In agy's own `/permissions` panel, **always allow only read-type tools**. Do not open write or command-execution permissions.
- Do not use `--dangerously-skip-permissions` by default.
  - There are reports that it disables the sandbox even when combined with `--sandbox`, so do not assume the two together are safe.
  - If you must use it, use it only in an isolated environment (a container, a throwaway working directory).

---

## 8. Final summary (Claude)

When the task is complete, leave the following.

```
## Change summary
- What changed and why (2–4 lines)

## Verification
- Lint / type check / tests run and their results

## Review results
- Applied: [high/med items]
- Deferred: [item — reason]
- nits: [list]
- Unresolved (beyond 2 cycles): [items]
```

---

## 9. Code rules: checks over documents

- Prose (comments, AGENTS.md, documents) cannot be enforced, so keep it to a minimum.
- Turn repeated mistakes into lint rules, types, compiler flags, or CI checks so machines block them.
  - C: `-Wall -Wextra -Werror`, clang-tidy
  - Python: ruff, basedpyright
  - TypeScript: ESLint, `tsc --strict`
- Lint error messages state what is forbidden and what to do instead.
- Do not comment new code. The only exception is a "why" that code cannot express
  (external constraints, invariants, security or concurrency caveats).
- Do not write workaround code or comments that justify it
  (TODO/HACK, sleeps that hide races, warning-suppressing pragmas, `type: ignore`,
  `eslint-disable`, `noqa`). Fix the root cause, or stop and report.

---

## 10. Constraints

- Several agents do not modify the same file at the same time.
- Do not read .env files. (→ denied in `.claude/settings.json`)
- Do not access or modify databases directly.
  (→ `.claude/settings.json` denies DB CLIs and Supabase writes)
- Do not delegate a review to yet another agent.
- Do not add unnecessary abstractions.
- Do not commit or push without the user's approval.
  (→ `.claude/settings.json` asks for confirmation before commit/push)
