# CD status

Checked 2026-12-06. Site: https://www.donghank.website. Pipeline: [deploy-pipeline.md](deploy-pipeline.md).

## Summary

Deploy, promote, smoke test, automatic rollback, and a promote after a rollback have each run on production. On 2026-12-06 production served `f99c460` (deployment `dpl_BZx1YqCB798tpVc4gdLW95WMkzjr`); for the current build, see `/version.json`.

## Checks

| Check | Status | Run | Result |
| --- | --- | --- | --- |
| Normal deploy | Passed | [47693877666](https://github.com/Donghan5/portfolio/actions/runs/47693877666) | Promoted `dpl_EJPLDC6hDrpV3SyCqaJcc881ui4r`; `/version.json` showed `5ff59ef` |
| Rollback | Passed | [47694106166](https://github.com/Donghan5/portfolio/actions/runs/47694106166) | Smoke failed as intended; rolled back from `dpl_Fp1Uz57fAryFk7YAj1RyVkmWACrc` to `dpl_EJPLDC6hDrpV3SyCqaJcc881ui4r`, confirmed live |
| Promote again | Passed | [47694571387](https://github.com/Donghan5/portfolio/actions/runs/47694571387) | After the rollback, promoted `dpl_BZx1YqCB798tpVc4gdLW95WMkzjr`; smoke test passed for `f99c460` (6 routes, 3 locale 404s, JS bundle) |
| PR preview | Partly | PRs [#2](https://github.com/Donghan5/portfolio/pull/2), [#3](https://github.com/Donghan5/portfolio/pull/3), [#4](https://github.com/Donghan5/portfolio/pull/4) | Vercel built each PR and posted a preview. `/fr` and the 404 page on a preview were not checked: previews are behind Deployment Protection |
| CI gate | Not run | — | Needs a PR that fails `format:check`: CI red, no Frontend CD run |

## History

| Date | Event | Run |
| --- | --- | --- |
| 2026-12-06 | First CD run failed at Promote: `vercel promote` returned `User not found. (404)` for the CI token. Production was unchanged; the rollback step saw that nothing had gone live. | [47691380832](https://github.com/Donghan5/portfolio/actions/runs/47691380832) |
| 2026-12-06 | Fixed in [#3](https://github.com/Donghan5/portfolio/pull/3): promote and rollback call the Vercel REST API (`.github/scripts/set-production.sh`) instead of the CLI. | [47693877666](https://github.com/Donghan5/portfolio/actions/runs/47693877666) |

## Open

- **Late promotion.** If Vercel finishes a promotion after the CD run has ended, a build that was never smoke-tested can stay live. The staged deployment cannot be smoke-tested before promotion while Deployment Protection is on. Manual check: [deploy-pipeline.md](deploy-pipeline.md), the Promote row.
- **Node 20 actions.** GitHub warns that `actions/checkout` and `actions/setup-node` target Node 20 and are forced onto Node 24. Update the pinned versions.
- **Dev dependencies.** `npm audit` reports 17 vulnerabilities, all in dev dependencies; runtime dependencies have none.
