#!/usr/bin/env bash
# Runs the comparison matrix and writes JSON lines to results/.
# Usage: ./run.sh <bench binary> <allocator .so> [<allocator .so> ...]
# glibc (no LD_PRELOAD) is always measured first.
set -euo pipefail

bench=$1
shift
allocators=("" "$@")
out=$(dirname "$0")/results

mkdir -p "$out"

run_case() {
    local file=$1
    shift
    for lib in "${allocators[@]}"; do
        for _ in $(seq "${REPEATS:-3}"); do
            LD_PRELOAD=$lib "$bench" "$@" --max-seconds "${MAX_SECONDS:-4}" >>"$out/$file"
        done
    done
}

: >"$out/patterns.jsonl"
for size in tiny small large mixed; do
    run_case patterns.jsonl --workload pairs --size "$size" --ops 1000000
    run_case patterns.jsonl --workload batch --size "$size" --live 1000 --ops 1000000
    run_case patterns.jsonl --workload random --size "$size" --live 1000 --ops 1000000
done

: >"$out/live-set.jsonl"
for live in 100 1000 10000 100000; do
    run_case live-set.jsonl --workload random --size tiny --live "$live" --ops 200000
done

: >"$out/realloc.jsonl"
# A longer cap: each realloc step gets slower as the buffer grows, so an early stop flatters the rate.
MAX_SECONDS=20 run_case realloc.jsonl --workload realloc --size small --ops 1000000
REPEATS=1 MAX_SECONDS=20 run_case realloc.jsonl --workload realloc --size large --ops 1000000

: >"$out/threads.jsonl"
for threads in 1 2 4 8; do
    run_case threads.jsonl --workload random --size tiny --live 1000 --ops 200000 --threads "$threads"
done
for threads in 2 4 8; do
    run_case threads.jsonl --workload handoff --size tiny --live 1000 --ops 100000 --threads "$threads"
done

# Memory: fill a live set, churn briefly, read RSS with the blocks still live, then free all.
: >"$out/memory.jsonl"
for size in tiny small; do
    for live in 10000 100000; do
        REPEATS=1 MAX_SECONDS=20 run_case memory.jsonl --workload random --size "$size" --live "$live" --ops 1000
    done
done
