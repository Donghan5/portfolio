# Runbook: roll back a deploy

Use when a deployment to production is broken and the previous one was fine. The CD workflow already rolls back when its smoke test fails (`docs/runbooks/deploy-pipeline.md`); this is the manual path. The site is static, so rolling back has no data to migrate.

1. Open the Vercel dashboard → the project (TODO(donghan): confirm the project name and team) → **Deployments**.
2. Find the last deployment that worked. Its commit SHA and message are listed; `/status` on that deployment also shows them.
3. Open its menu (⋯) and choose **Promote to Production** (on Hobby plans it may be labelled **Instant Rollback**). Confirm.
4. Load https://www.donghank.website and `/status`. The "Last deploy" card should show the promoted commit.
5. Revert or fix the bad commit on `main` and push. The CD workflow promotes the fixed deployment explicitly, so the rollback does not block it.

From a terminal: `npx vercel rollback <deployment-id-or-url> --yes`.
