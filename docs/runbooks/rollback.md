# Runbook: roll back a deploy

Use when a deployment to production is broken and the previous one was fine. The site is static, so rolling back has no data to migrate.

1. Open the Vercel dashboard → the project (TODO(donghan): 프로젝트 이름/팀 확인) → **Deployments**.
2. Find the last deployment that worked. Its commit SHA and message are listed; `/status` on that deployment also shows them.
3. Open its menu (⋯) and choose **Promote to Production** (on Hobby plans it may be labelled **Instant Rollback**). Confirm.
4. Load https://www.donghank.website and `/status`. The "Last deploy" card should show the promoted commit.
5. Revert or fix the bad commit on `main`. While a rollback is active, Vercel may pause automatic production promotion; check the banner on the project page and undo the rollback once the fixed commit is deployed.
