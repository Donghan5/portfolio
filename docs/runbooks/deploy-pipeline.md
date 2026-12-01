# Runbook: deploy pipeline (CD)

How `main` reaches production, how to set it up once, and what to do when it fails. Flow: `ARCHITECTURE.md` → Deployment.

## One-time setup

1. Vercel → Account Settings → Tokens: create a token scoped to the team that owns the project.
2. Get the IDs: run `npx vercel link` in the repo root, then read `orgId` and `projectId` from `.vercel/project.json`. Do not commit `.vercel/`.
3. GitHub → repo Settings → Secrets and variables → Actions: add `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
4. Vercel project settings: Root Directory must be `frontend`. The workflow runs the CLI from the repo root and relies on it.
5. Merge to `main`. Vercel no longer deploys `main` by itself (`frontend/vercel.json`); the **Frontend CD** workflow does.

TODO(donghan): 첫 배포 후 Actions 로그에서 "previous production deployment"가 `dpl_…` 형태로 찍히는지 확인. 비어 있으면 자동 롤백이 건너뛰어진다.

## When the CD run fails

| Failed step | Production state | Do |
| --- | --- | --- |
| Pull / Build | Unchanged | Read the log. Build errors would also fail CI, so suspect Vercel settings or the token. |
| Deploy (upload or promote) | Unchanged, unless promote finished | Check https://www.donghank.website/version.json. If it shows the new SHA, run the smoke test by hand. |
| Smoke test | Rolled back automatically | Confirm `/version.json` shows the previous SHA, fix on `main`, push. The next green run promotes again. |
| Roll back | **Broken build may be live** | Roll back by hand: `docs/runbooks/rollback.md`. |

Run the smoke test locally:

```sh
bash .github/scripts/smoke.sh https://www.donghank.website <full-commit-sha>
```

## Rotating the token

Create a new token, replace `VERCEL_TOKEN` in GitHub secrets, delete the old token in Vercel, then re-run the last **Frontend CD** run to confirm.
