# Runbook: site is down

Symptom: https://www.donghank.website does not load, or loads an error page.

1. **Check Vercel itself.** Open https://www.vercel-status.com. If Vercel reports an incident on the edge network or builds, wait for it to clear; there is nothing to fix on our side.
2. **Check the latest deployment.** In the Vercel dashboard, open the project (TODO(donghan): confirm the project name and team) → Deployments. Look at the top deployment for `main`:
   - Build failed → the previous deployment is still live; the site should not be down. Recheck DNS (step 4).
   - Build succeeded but the page is broken → the new build is the cause. Go to step 3.
3. **Roll back.** Follow [rollback.md](rollback.md) to promote the last good deployment. Then fix the commit on a branch, run `npm run format:check && npm run lint && npm run build` in `frontend/`, and push again.
4. **Check the domain.** If `*.vercel.app` URLs work but the custom domain does not, follow [domain-tls.md](domain-tls.md).

After recovery, note what happened and how long it lasted in the commit or PR that fixes it.
