#!/usr/bin/env bash
# Usage: set-production.sh <promote|rollback> <deployment-id>
# Points the production domains at <deployment-id> through the Vercel REST API.
# Not the CLI: `vercel promote` and `vercel rollback` look up the token's user first,
# and that lookup returns 404 for the CI token even though the project API accepts it.
set -euo pipefail

action="${1:?promote|rollback}"
id="${2:?deployment id}"
case "$action" in
  promote) path="v10/projects/${VERCEL_PROJECT_ID:?}/promote/$id" ;;
  rollback) path="v9/projects/${VERCEL_PROJECT_ID:?}/rollback/$id" ;;
  *) echo "unknown action: $action" >&2; exit 2 ;;
esac
scope=""
[[ "${VERCEL_ORG_ID:?}" == team_* ]] && scope="?teamId=$VERCEL_ORG_ID"
curl -fsS --max-time 30 -X POST -H "Authorization: Bearer ${VERCEL_TOKEN:?}" \
  -H "Content-Type: application/json" -d '{}' \
  "https://api.vercel.com/$path$scope" >/dev/null
echo "requested $action to $id"
