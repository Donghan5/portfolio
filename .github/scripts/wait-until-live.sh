#!/usr/bin/env bash
# Usage: wait-until-live.sh <host> <deployment-id>
# Waits about two minutes for <host> to serve <deployment-id>.
set -uo pipefail

host="${1:?host}"
id="${2:?deployment id}"
dir="$(dirname "$0")"
deadline=$((SECONDS + 120))
while :; do
  live="$(bash "$dir"/deployment-id.sh "$host" || true)"
  [ "$live" = "$id" ] && { echo "$host serves $id"; exit 0; }
  [ "$SECONDS" -lt "$deadline" ] || break
  sleep 10
done
echo "$host serves ${live:-unknown}, expected $id" >&2
exit 1
