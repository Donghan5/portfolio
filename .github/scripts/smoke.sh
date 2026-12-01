#!/usr/bin/env bash
# Post-deploy check: is the expected commit live, and do the pages and the JS bundle load?
# Usage: smoke.sh <base-url> <expected-full-sha>
# Every path returns 200 because of the SPA rewrite, so a 200 alone proves nothing.
# The commit comes from /version.json, and the bundle the HTML points to must exist.
set -euo pipefail

base="${1:?base url}"
expected="${2:?expected sha}"
attempts="${SMOKE_ATTEMPTS:-12}"
delay="${SMOKE_DELAY:-10}"

fail() {
  echo "FAIL: $*" >&2
  exit 1
}

# 1. Wait for the domain to serve the new build (alias switch can take a few seconds).
live=""
for i in $(seq 1 "$attempts"); do
  live="$(curl -fsS --max-time 10 "$base/version.json?t=$(date +%s)" | jq -r '.sha // empty' || true)"
  if [ "$live" = "$expected" ]; then
    echo "ok: version.json sha $live (attempt $i)"
    break
  fi
  echo "waiting: live sha '${live:-none}', expected $expected (attempt $i/$attempts)"
  sleep "$delay"
done
[ "$live" = "$expected" ] || fail "live sha '${live:-none}' never matched $expected"

# 2. Every route returns the app shell.
for path in / /fr /ko /status /fr/status /ko/status; do
  body="$(curl -fsS --max-time 10 "$base$path")" || fail "$path did not return 2xx"
  grep -q 'id="root"' <<<"$body" || fail "$path is missing the app root"
  echo "ok: $path"
done

# 3. The JS bundle the HTML references exists and is JavaScript, not the HTML fallback.
html="$(curl -fsS --max-time 10 "$base/")"
script="$(grep -oE 'src="/assets/[^"]+\.js"' <<<"$html" | head -n1 | cut -d'"' -f2)"
[ -n "$script" ] || fail "no /assets/*.js script in index.html"
type="$(curl -fsS --max-time 10 -o /dev/null -w '%{content_type}' "$base$script")" || fail "$script did not return 2xx"
[[ "$type" == *javascript* ]] || fail "$script served as '$type'"
echo "ok: $script ($type)"

echo "smoke test passed for $expected"
