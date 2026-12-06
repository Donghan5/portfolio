#!/usr/bin/env bash
# Post-deploy check against a live origin.
# Usage: smoke.sh <base-url> <expected-full-sha>
#
# 1. /version.json is JSON and names the expected commit (waits for the domain to switch).
# 2. Each prerendered route from version.json returns 200 with its own lang, title,
#    and main content in the initial HTML (no JS needed).
# 3. Unknown paths under /, /fr, /ko return a real 404 with the localized notice.
# 4. The JS bundle the HTML references is served as JavaScript.
set -euo pipefail

base="${1:?base url}"
expected="${2:?expected sha}"
attempts="${SMOKE_ATTEMPTS:-12}"
delay="${SMOKE_DELAY:-10}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

fail() {
  echo "FAIL: $*" >&2
  exit 1
}

# fetch <path> <outfile> → prints "<status> <content-type>"
fetch() {
  curl -sS --max-time 10 -o "$2" -w '%{http_code} %{content_type}\n' "$base$1"
}

# 1. Live commit
live=""
for i in $(seq 1 "$attempts"); do
  read -r code type < <(fetch "/version.json?t=$(date +%s)" "$tmp/version.json" || echo "000 none")
  if [ "$code" = 200 ] && [[ "$type" == application/json* ]]; then
    live="$(jq -r '.sha // empty' "$tmp/version.json")"
    [ "$live" = "$expected" ] && {
      echo "ok: /version.json sha $live (attempt $i)"
      break
    }
  fi
  echo "waiting: /version.json $code $type sha '${live:-none}', expected $expected ($i/$attempts)"
  sleep "$delay"
done
[ "$live" = "$expected" ] || fail "live sha '${live:-none}' never matched $expected"

# 2. Prerendered routes
mapfile -t routes < <(jq -r '.routes | keys[]' "$tmp/version.json")
[ "${#routes[@]}" -gt 0 ] || fail "version.json lists no routes"
for route in "${routes[@]}"; do
  lang="$(jq -r --arg r "$route" '.routes[$r].lang' "$tmp/version.json")"
  title="$(jq -r --arg r "$route" '.routes[$r].title' "$tmp/version.json")"
  read -r code _ < <(fetch "$route" "$tmp/page.html")
  [ "$code" = 200 ] || fail "$route returned $code"
  grep -q "<html lang=\"$lang\"" "$tmp/page.html" || fail "$route: html lang is not $lang"
  grep -qF "<title>$title</title>" "$tmp/page.html" || fail "$route: title is not '$title'"
  grep -q 'id="main"' "$tmp/page.html" || fail "$route: main content missing from initial HTML"
  if [[ "$route" != */status ]]; then
    grep -q 'href="mailto:' "$tmp/page.html" || fail "$route: contact link missing from initial HTML"
  fi
  echo "ok: $route ($lang) $title"
done

# 3. Real 404s
probe="smoke-$(date +%s)"
for prefix in "" /fr /ko; do
  path="$prefix/$probe"
  read -r code _ < <(fetch "$path" "$tmp/404.html")
  [ "$code" = 404 ] || fail "$path returned $code, expected 404"
  locale="${prefix#/}"
  grep -q "data-locale=\"${locale:-en}\"" "$tmp/404.html" || fail "$path: no ${locale:-en} notice"
  echo "ok: $path 404"
done

# 4. JS bundle
fetch / "$tmp/index.html" >/dev/null
script="$(grep -oE 'src="/assets/[^"]+\.js"' "$tmp/index.html" | head -n1 | cut -d'"' -f2)"
[ -n "$script" ] || fail "no /assets/*.js script in /"
read -r code type < <(fetch "$script" /dev/null)
[ "$code" = 200 ] && [[ "$type" == *javascript* ]] || fail "$script returned $code '$type'"
echo "ok: $script ($type)"

echo "smoke test passed for $expected"
