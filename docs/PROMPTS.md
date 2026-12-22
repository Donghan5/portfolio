# Prompts to paste (in order)

Preparation: put `00-decisions.md`, `03-claude-integration.md`, and `04-redesign.md` from this folder into the repository's `docs/tasks/`
(overwrite the existing 03), and put `home.dc.html` and `status.dc.html` into `docs/design/`.

---

## ① For the Codex session that is currently running (change of direction)

```
The direction has changed. Read docs/tasks/00-decisions.md at the repository root. It takes precedence over document 02.
The chatbot feature is removed entirely. Cancel sections A and B of document 02 and do the following instead.

1. Delete everything already created under frontend/api/ (chat.ts, health.ts, _lib/, cron/), evals/, and related tests (or revert those commits).
2. If groq-sdk, @upstash/ratelimit, or @upstash/redis were added, remove them. If there are no other tests, remove vitest too.
3. Delete CommandPalette.tsx. If a file owned by Claude (App.tsx, etc.) imports it, do not modify that file; note "Claude will remove" in the report.
4. Proceed with C (deletion cleanup) and D (Prettier config, CI) as planned. CI runs only lint + build. Do not create .env.example.
5. When done, save the final report as docs/tasks/report-02.md at the repository root. Include in the manual tasks list:
   revoke the Groq API key, delete the Render service, drop the Supabase documents table and match_documents function,
   remove the Vercel environment variables VITE_API_URL, SUPABASE_*, CRON_SECRET, GROQ_*.
```

## ② For the Claude Code session that is currently running (change of direction)

```
The direction has changed. Read docs/tasks/00-decisions.md at the repository root. It takes precedence over document 01.
- The chatbot is removed entirely. Remove the faq field and its data from content/types.ts.
- Set the 'Portfolio RAG' project to featured: false and mark it TODO(donghan).
- Remove the CommandPalette import/render from your own files such as App.tsx (Codex deletes the component file itself).
- Do not change the design now (that happens in step 04). Only finish cleaning up the data flow.
When done, save the final report as docs/tasks/report-01.md at the repository root.
```

## ③ When both are done — a new Claude Code session at the repository root (main)

```
Read docs/tasks/00-decisions.md and docs/tasks/03-claude-integration.md and carry them out to the end.
The two branches are in .worktrees/content (refactor/content) and .worktrees/backend (refactor/chat-backend).
When done, clean up both worktrees with git worktree remove. Do not push. Do not ask me questions.
```

→ After checking the result, run `git push origin main` yourself.

## ④ After the integration is confirmed — a new Claude Code session (design implementation)

```
Read docs/tasks/00-decisions.md and docs/tasks/04-redesign.md and carry them out to the end.
The design references are docs/design/home.dc.html and docs/design/status.dc.html.
Create a refactor/redesign branch from main to work on, and do not push. Do not ask me questions.
```

→ Look at it yourself with `npm run preview`, review the translation TODOs, then merge and push.

---

## Things a human does (separate from agent work)
- [ ] Revoke the Groq API key
- [ ] Delete the Render service (portfolio-rag-backend); delete the Koyeb app if one remains
- [ ] Supabase: drop the `documents` table and the `match_documents` function (do not touch other apps' tables in the same project)
- [ ] Clean up Vercel environment variables, confirm the cron is removed
- [ ] Review the FR/KO translations from step 04
