# Runbook: deploy pipeline (CD)

How `main` reaches production, how to set it up once, how to prove it works, and what to do when it fails. Flow: `ARCHITECTURE.md` → Deployment.

## One-time setup

1. Vercel → Account Settings → Tokens: create a token scoped to the team that owns the project.
2. Get the IDs: run `npx vercel link` in the repo root, then read `orgId` and `projectId` from `.vercel/project.json`. Do not commit `.vercel/`.
3. GitHub → repo Settings → Secrets and variables → Actions: add `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID`.
4. Vercel project settings: Root Directory must be `frontend`; the workflow runs the CLI from the repo root and relies on it. Build, install, and output settings come from `frontend/vercel.json`; leave the dashboard overrides off so there is one source.
5. Merge to `main`. Vercel no longer deploys `main` by itself (`git.deploymentEnabled` in `frontend/vercel.json`); the **Frontend CD** workflow does. Pull requests still get Vercel previews.

Checked 2026-12-01 with `vercel project inspect portfolio-rag`:

- Team `donghans-projects-edc6f220` (`team_vL9evltFlTkyebJgvSLnPM6T`), project `portfolio-rag` (`prj_ltyILuVY5dIfJXf82JD7usBLdOfq`). These are the values for `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID`.
- Root Directory is `frontend`.
- The dashboard still has old overrides (build `cd frontend && npm install && npm run build`, output `frontend/dist`). `frontend/vercel.json` takes precedence, so they are inert; clear them in Project Settings → Build and Deployment so `vercel.json` is the only source.
- Node.js was 24.x on Vercel and 22 in CI; `engines.node` in `frontend/package.json` pins 22.x for both.
- A second project, `frontend` (last deployed 2026-05-26), is unrelated to the domain. TODO(donghan): 쓰지 않으면 삭제.

## Prove it works (once after setup)

| Check | How | Expect |
| --- | --- | --- |
| CI gate | Push a commit to a branch that fails `format:check`, open a PR | CI red, no **Frontend CD** run, production `/version.json` unchanged |
| Normal deploy | Merge a green commit to `main` | CD green; `/version.json` is JSON with that commit's full SHA |
| Rollback | Actions → Frontend CD → Run workflow on `main`, tick `rollback_drill` | Smoke step fails, **Roll back on failure** runs, **Confirm the rollback is live** passes once the domain serves the previous deployment ID |
| Promote again | Run the workflow again without the drill (or push a green commit) | CD green; `/version.json` shows the new SHA again |
| PR preview | Open a PR | Vercel posts a preview URL; `/fr` and an unknown path (404) behave as in production |

Record the run links here when done.

| Check | Date | Run | Result |
| --- | --- | --- | --- |
| Normal deploy | 2026-12-06 | [47693877666](https://github.com/Donghan5/portfolio/actions/runs/47693877666) | Promoted `dpl_EJPLDC6hDrpV3SyCqaJcc881ui4r`; `/version.json` showed `5ff59ef` |
| Rollback | 2026-12-06 | [47694106166](https://github.com/Donghan5/portfolio/actions/runs/47694106166) | Smoke failed as intended; rolled back from `dpl_Fp1Uz57fAryFk7YAj1RyVkmWACrc` to `dpl_EJPLDC6hDrpV3SyCqaJcc881ui4r`, confirmed live |
| Promote again | — | — | Not yet: the next green merge to `main` |
| CI gate | — | — | Not yet |
| PR preview | — | — | Not yet |

## When the CD run fails

| Failed step | Production state | Do |
| --- | --- | --- |
| Require green CI (manual run) | Unchanged | CI has not passed for that commit; fix it first. |
| Pull / Build | Unchanged | Read the log. Build errors would also fail CI, so suspect Vercel settings or the token. |
| Record current production deployment | Unchanged | The token cannot read the project, or the domain is not on it. Check the token scope and `VERCEL_ORG_ID`. |
| Deploy (upload) | Unchanged | Read the log; suspect the token or Vercel limits. |
| Promote | Rolled back automatically if the domain had moved | **Roll back on failure** reads which deployment the domain serves and rolls back only when it is this run's deployment. A third deployment means someone promoted by hand: decide which one should be live. The read and the rollback are not atomic, so do not promote by hand while a CD run is in progress. Promote and rollback call the Vercel REST API (`set-production.sh`), not the CLI: the CLI looks up the token's user first and gets 404 for the CI token. Promote then waits about two minutes for the domain to serve the new deployment; if that wait timed out, Vercel may still finish it after the run: in the Vercel dashboard check which deployment serves production, and roll back by hand if it is this run's deployment ID (the Deploy step prints it and the job summary lists it as "this deployment"). Compare IDs, not SHAs: a re-run deploys the same SHA as a new deployment. |
| Smoke test | Rolled back automatically | Read which check failed, fix on `main`, push. The next green run promotes again. |
| Roll back / Confirm the rollback | **Broken build may be live** | Roll back by hand: `docs/runbooks/rollback.md`. |

Run the smoke test locally against any origin:

```sh
bash .github/scripts/smoke.sh https://www.donghank.website <full-commit-sha>
```

## Rotating the token

Create a new token, replace `VERCEL_TOKEN` in GitHub secrets, delete the old token in Vercel, then run **Frontend CD** manually on `main` to confirm.
