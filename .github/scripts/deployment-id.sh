#!/usr/bin/env bash
# Usage: deployment-id.sh <host>
# Prints the Vercel deployment ID that <host> (a deployment URL or a domain alias) serves.
set -euo pipefail

host="${1:?host}"
scope=""
[[ "${VERCEL_ORG_ID:?}" == team_* ]] && scope="?teamId=$VERCEL_ORG_ID"
id="$(curl -fsS --max-time 15 -H "Authorization: Bearer ${VERCEL_TOKEN:?}" \
  "https://api.vercel.com/v13/deployments/$host$scope" | jq -r '.id // empty')"
[ -n "$id" ] || { echo "no deployment found for $host" >&2; exit 1; }
echo "$id"
