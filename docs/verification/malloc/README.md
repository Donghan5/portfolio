# malloc — verification record

How the custom allocator compares with the system allocator (glibc) on the same machine, with the same benchmark binary and the same workloads. Only `LD_PRELOAD` changes between runs. Every number here comes from a file in [`results/`](results/) and can be reproduced with the commands below. Problems found are listed as findings; nothing in the allocator was changed.

- Source: https://github.com/Donghan5/malloc at commit `a0cc1c81aa13bdb78b13e25af527dc13994cc159`
- Previous version: commit `bb0db510ffccc7e7260ea6d5472a289d1daf5bb1`, measured in the same session for the `pairs` workload
- Compared with: glibc 2.43 `malloc` (Ubuntu 2.43-2ubuntu2.9), default settings
- Recorded: 2026-12-25, findings rechecked 2026-12-26 (first record: 2026-12-02, on `bb0db51`; see this file's git history)

## What the project is

A shared library (`libft_malloc.so`) for the 42 curriculum that replaces `malloc`, `free`, `realloc`, and `calloc`. Requests are rounded up to 16 bytes and sorted into three classes:

| Class | Request | Where it lives |
| --- | --- | --- |
| TINY | ≤ 128 B | 16 KiB `mmap` zones, first-fit inside a zone |
| SMALL | ≤ 1,024 B | 128 KiB `mmap` zones, first-fit inside a zone |
| LARGE | > 1,024 B | one `mmap` per allocation, `munmap` on free |

All zones are kept in one doubly linked list. Each block has a 32-byte header; each zone has a 32-byte header. Free blocks are split on allocation and merged with their neighbours on free. Empty zones are unmapped, except the last TINY and the last SMALL zone. One global `pthread_mutex_t` protects everything.

Design trade-offs as built:

| Decision | Gain | Cost (seen below) |
| --- | --- | --- |
| One list of all zones and blocks; `free` finds a block by walking it | No extra index structure; any pointer can be checked for ownership | Each `free` and `malloc` costs time proportional to the number of live blocks (finding 1) |
| LARGE = one `mmap` per request | Simple; memory goes back to the OS at once | Two syscalls per large allocation, and `realloc` of a large block copies every time (findings 2, 3) |
| Unmap empty zones | Freed memory is returned to the OS (see memory) | More `mmap`/`munmap` churn than glibc |
| One global mutex | Correct under threads with very little code | No parallelism; no `fork` handling (findings 4, 5) |

## Environment

| | |
| --- | --- |
| CPU | Intel Core i7-9750H, 6 cores / 12 threads, laptop |
| OS | Linux 7.0.0-48-generic (Ubuntu) |
| Background load | A virtual machine and desktop programs were running (load average about 3 before the tests) |
| Compiler | gcc 15.2.0 |
| System allocator | glibc 2.43 |

Three allocators are measured:

- `glibc`: no `LD_PRELOAD`.
- `ft_malloc-O0`: the library as the project Makefile builds it (`-O0 -g`).
- `ft_malloc-O2`: the same source built with `-O2`, to separate design cost from compiler settings. `-Werror` had to be dropped for this build (finding 8).

## Reproduce

```sh
git clone https://github.com/Donghan5/malloc && cd malloc
git checkout a0cc1c81aa13bdb78b13e25af527dc13994cc159
make && cp -L libft_malloc.so /tmp/ft_malloc-O0.so
make fclean && make ALLOCATOR_FLAGS="-Wall -Wextra -fPIC -O2 -g" && cp -L libft_malloc.so /tmp/ft_malloc-O2.so

# from this directory (docs/verification/malloc in the portfolio repo)
gcc -O2 -Wall -Wextra -pthread -o /tmp/bench bench.c
gcc -O0 -Wall -Wextra -pthread -o /tmp/probes probes.c   # -O0: GCC removes free(malloc(n)) pairs at -O2
./run.sh /tmp/bench /tmp/ft_malloc-O0.so /tmp/ft_malloc-O2.so          # about 17 minutes
/tmp/probes 100; LD_PRELOAD=/tmp/ft_malloc-O0.so /tmp/probes 100   # the second takes about 3 minutes
strace -f -c -e trace=mmap,munmap -E LD_PRELOAD=/tmp/ft_malloc-O2.so /tmp/bench --workload pairs --size large --ops 100000
```

Tools: [`bench.c`](bench.c) (one binary for all allocators; calls only `malloc`, `free`, `realloc`), [`run.sh`](run.sh) (the matrix below, three repeats per case; one for memory and for the large `realloc`), [`probes.c`](probes.c) (`malloc(0)`, pointers from `aligned_alloc`, `fork` from a threaded program).

### Workloads

Sizes are drawn uniformly from the class range with a fixed seed: tiny 16–128 B, small 129–1,024 B, large 1,025–65,536 B. "Mixed" draws 90% tiny, 9% small, 1% large.

| Workload | Lifetime pattern |
| --- | --- |
| `pairs` | `malloc` then `free` at once; at most one block live |
| `batch` | allocate 1,000 blocks, free them in allocation order (FIFO), repeat |
| `random` | keep N blocks live; each step frees a random one and allocates a new one in its place (random lifetime, mean N steps) |
| `realloc` | grow one buffer from 16 B to the class maximum in 16-byte steps, then free |
| `handoff` | every thread allocates 1,000 blocks; after a barrier each thread frees its neighbour's blocks |

Every block's first 8 bytes and last byte are tagged with a value that depends on its slot and checked before `free`, so overlapping or corrupted blocks are counted. Throughput counts one operation per `malloc` (with its `free`) or per `realloc` step. Tables show the median, and the spread is in the result files. A run stops after 4 s (20 s for `realloc` and memory); the rate then covers the operations done, and `complete` is `false` in the result files.

## Results

Correctness first: across all 255 benchmark runs, **0 corrupted blocks and 0 unexpected `NULL` returns**, including the multithreaded and cross-thread-free runs. The checks of the project's own test suite (`make test`) pass (finding 7 is about its exit code).

### Throughput by size and lifetime

Single thread, millions of operations per second. Source: [`results/patterns.jsonl`](results/patterns.jsonl).

| Size | Workload | glibc | ft -O0 | ft -O2 | glibc / ft -O2 |
| --- | --- | ---: | ---: | ---: | ---: |
| tiny | pairs | 32.4 | 10.1 | 13.0 | 2.5× |
| tiny | batch 1,000 | 17.1 | 0.49 | 0.72 | 24× |
| tiny | random 1,000 live | 24.8 | 0.24 | 0.30 | 84× |
| small | pairs | 35.9 | 11.6 | 14.8 | 2.4× |
| small | batch 1,000 | 23.9 | 0.43 | 0.63 | 38× |
| small | random 1,000 live | 25.5 | 0.13 | 0.16 | 159× |
| large | pairs | 17.2 | 0.12 | 0.12 | 141× |
| large | batch 1,000 | 2.43 | 0.065 | 0.067 | 36× |
| large | random 1,000 live | 5.18 | 0.055 | 0.057 | 91× |
| mixed | pairs | 41.7 | 5.27 | 6.73 | 6.2× |
| mixed | batch 1,000 | 14.9 | 0.50 | 0.72 | 21× |
| mixed | random 1,000 live | 27.1 | 0.24 | 0.30 | 90× |

With at most one block live (`pairs`, tiny and small), the `-O2` build is about 2.5× slower than glibc and the default `-O0` build 3 to 4× (longer runs in the recheck below). As soon as many blocks are live, the `-O2` build is 21 to 159 times slower, and `-O2` changes little: the cost is in the algorithm, not the build flags.

The refactoring since `bb0db51` did not change the speed noticeably: that version reached 8.86 (`-O0`) and 13.3 (`-O2`) on tiny `pairs`, and 11.0 and 14.4 on small `pairs`, within the spread of the runs.

### Cost versus number of live blocks

`random`, tiny sizes, 200,000 operations. Source: [`results/live-set.jsonl`](results/live-set.jsonl).

| Live blocks | glibc | ft -O0 | ft -O2 |
| ---: | ---: | ---: | ---: |
| 100 | 27.7 | 2.25 | 3.76 |
| 1,000 | 25.2 | 0.24 | 0.30 |
| 10,000 | 19.7 | 0.020 | 0.023 |
| 100,000 | 11.8 | 0.0018 | 0.0021 |

glibc slows by a little more than half over three orders of magnitude. ft_malloc slows ten times for every ten times more live blocks: about 0.5 ms per operation at 100,000 live blocks. A Callgrind profile of the previous version (`-O2` build, 10,000 live blocks; not repeated) puts 79% of instructions in `search_pointer`, which `free` uses to find the block, and 19% in `find_free_block`, the first-fit scan in `malloc`. Both walk the whole zone and block list (finding 1).

### realloc

One buffer grown in 16-byte steps. Source: [`results/realloc.jsonl`](results/realloc.jsonl).

| Grown to | glibc | ft -O0 | ft -O2 |
| --- | ---: | ---: | ---: |
| 1,024 B (TINY → SMALL) | 49.4 | 0.97 | 5.37 |
| 65,536 B (into LARGE) | 50.8 | 0.012 (stopped at 20 s) | 0.036 (stopped at 20 s) |

Once the buffer is LARGE, every growth step maps a new region, copies the whole buffer, and unmaps the old one: a run of about 100,000 steps made 100,818 `mmap` and 100,801 `munmap` calls ([`results/syscalls.txt`](results/syscalls.txt)). glibc grows in place and made 13 such calls in the whole run (finding 3).

### Memory

`random` workload: fill N blocks, do 1,000 replacement steps, read RSS with the blocks still live, then free everything and read RSS again. RSS is measured from `/proc/self/status`, relative to the RSS just before the workload. Source: [`results/memory.jsonl`](results/memory.jsonl).

| Sizes | Live blocks | Requested bytes live | glibc RSS growth | ft RSS growth | glibc after free-all | ft after free-all |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| tiny | 10,000 | 710 KiB | 1,348 KiB | 1,592 KiB | 1,348 KiB | 472 KiB |
| tiny | 100,000 | 7,034 KiB | 10,576 KiB | 11,416 KiB | 2,172 KiB | 472 KiB |
| small | 10,000 | 5,641 KiB | 6,404 KiB | 6,728 KiB | 6,404 KiB | 584 KiB |
| small | 100,000 | 56,301 KiB | 59,964 KiB | 61,000 KiB | 59,964 KiB | 584 KiB |

While blocks are live, ft_malloc uses 2–18% more memory than glibc (larger 32-byte header per block). After everything is freed, ft_malloc returns almost all of it to the OS because empty zones are unmapped; glibc keeps most freed memory for reuse (it trimmed only in the tiny 100,000 case). Mixed and large sizes are not measured: the benchmark touches only the first and last bytes of a block, so RSS does not count untouched pages of large blocks and is not comparable to requested bytes.

### Threads

Total throughput across all threads, millions of operations per second. `random`: each thread keeps its own 1,000 live tiny blocks. `handoff`: frees happen on a different thread than the allocation. Source: [`results/threads.jsonl`](results/threads.jsonl).

| Threads | glibc random | ft -O2 random | glibc handoff | ft -O2 handoff |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 25.8 | 0.30 | — | — |
| 2 | 23.8 | 0.11 | 18.8 | 0.25 |
| 4 | 34.7 | 0.055 | 26.4 | 0.13 |
| 8 | 52.7 | 0.028 | 46.8 | 0.068 |

glibc's total throughput rises with threads (per-thread arenas and caches). ft_malloc's total falls: every call takes the one global mutex, and since all threads share one list, 8 threads × 1,000 blocks means each walk covers 8,000 blocks. Scaling the single-thread rate by the longer list predicts about 0.15, 0.07, and 0.04 Mops/s for 2,000, 4,000, and 8,000 live blocks; the measured totals are 0.11, 0.055, and 0.028. The longer walk explains most of the fall and lock contention the rest. Thread safety holds: no corruption and no lost blocks in any threaded run.

### Behaviour probes

Source: [`results/probes.jsonl`](results/probes.jsonl).

| Probe | glibc | ft_malloc |
| --- | --- | --- |
| `malloc(0)` | unique pointer | `NULL` (allowed by C, but some programs treat `NULL` as out of memory) |
| `realloc` of a pointer from `aligned_alloc` | data kept | returns `NULL`; `free` of it is silently ignored (leak) |
| `fork` while another thread loops on `malloc`/`free`, child then calls `malloc` | 100 / 100 children finish | **20 / 100 and 23 / 100 finish** (-O0, -O2); the rest hang |
| Programs run under `LD_PRELOAD`: `ls -la /usr/bin`, `sort -n` of 200,000 lines, `git log`, `python3`, `gcc`, `grep`, `tar` | — | all exit 0 |

## Recheck, 2026-12-26

Same commit, fresh clone and build. The tiny and small `pairs` runs above last only 0.03–0.1 s each, so they were repeated with 20 million operations (about 0.6–2.5 s), seven times per allocator, alternating between allocators and pinned to one CPU. Median, with the range in brackets, in millions of operations per second. Source: [`results/recheck-pairs.jsonl`](results/recheck-pairs.jsonl); in the recheck files `O0.so` and `O2.so` are the two ft_malloc builds.

| Size | glibc | ft -O0 | ft -O2 | glibc / ft -O0 | glibc / ft -O2 |
| --- | ---: | ---: | ---: | ---: | ---: |
| tiny | 34.6 (30.3–35.6) | 8.91 (7.81–9.47) | 12.5 (9.51–13.8) | 3.9× | 2.8× |
| small | 31.2 (20.1–35.6) | 9.89 (8.62–11.0) | 13.7 (12.7–14.5) | 3.2× | 2.3× |

The other findings reproduced with the `-O2` build ([`results/recheck-other.jsonl`](results/recheck-other.jsonl)): 3.54, 0.29 and 0.023 Mops/s at 100, 1,000 and 10,000 live tiny blocks; 0.12 for large `pairs`; 0.035 for the 64 KiB `realloc` run (stopped at 20 s); 0.30 falling to 0.028 from 1 to 8 threads. No corrupted blocks and no unexpected `NULL`. The syscall counts were identical. Memory and 100,000 live blocks were not repeated.

### Why `fork` hangs

[`forktrace.c`](forktrace.c) reads `/proc/<pid>/syscall` of each child that has not finished after 1 s and compares the futex address it waits on with the address of `g_malloc_mutex`. [`atfork.c`](atfork.c) is an experiment preloaded next to the allocator: it takes the mutex before `fork` and releases it in parent and child. Source: [`results/fork-trace.jsonl`](results/fork-trace.jsonl).

| Case | -O0: children hung | -O2: children hung |
| --- | ---: | ---: |
| Another thread loops on `malloc`/`free` | 80 / 100 | 66 / 100 |
| … of those, waiting on `g_malloc_mutex` | 80 / 80 | 66 / 66 |
| No other thread | 0 / 100 | 0 / 100 |
| Another thread, with `atfork.c` | 0 / 100 | 0 / 100 |

```sh
gcc -O0 -Wall -Wextra -pthread -o /tmp/forktrace forktrace.c
gcc -shared -fPIC -Wall -Wextra -pthread -o /tmp/atfork.so atfork.c
LD_PRELOAD=/tmp/ft_malloc-O2.so /tmp/forktrace 100 1                    # 0 as the last argument: no other thread
LD_PRELOAD="/tmp/ft_malloc-O2.so /tmp/atfork.so" /tmp/forktrace 100 1
LD_PRELOAD=/tmp/ft_malloc-O2.so taskset -c 2 /tmp/bench --workload pairs --size tiny --ops 20000000 --max-seconds 10
```

## Findings

1. **Every `free` and `malloc` walks the whole allocation list.** `free` locates a block by scanning every zone and every block from the head of one list (`search_pointer`); `malloc` does a first-fit scan the same way. Cost grows linearly with the number of live blocks: 0.30 Mops/s at 1,000 live blocks, 0.0021 at 100,000. Finding the zone from the pointer's address (for example, zones aligned to their size so the header is one mask away) and per-class free lists would make both steps independent of the live count.
2. **No reuse for LARGE blocks.** Each LARGE `malloc` is one `mmap` and each `free` one `munmap`: 100,000 `malloc`/`free` pairs of 1–64 KiB made 100,018 `mmap` and 100,001 `munmap` calls, against 10 and 3 for glibc. Throughput is 0.12 Mops/s against 17.2.
3. **`realloc` of a LARGE block always moves it.** The block records the requested size, not the page-rounded mapping size, so even growth that fits in the same pages allocates, copies, and unmaps. Growing a buffer to 64 KiB in 16-byte steps is quadratic in copied bytes.
4. **`fork` from a threaded program can deadlock the child.** No `pthread_atfork` handler takes and releases `g_malloc_mutex` around `fork`. If another thread holds it at that moment, the child inherits a locked mutex and its first `malloc` blocks forever: 66–80 of 100 children hung in the probes, every traced one on that mutex. With such a handler added from outside, none hung. glibc's own allocator handles this.
5. **One global lock, no per-thread caches.** Correct, but total throughput falls as threads are added (0.30 → 0.028 Mops/s from 1 to 8 threads) while glibc's rises (25.8 → 52.7).
6. **Only part of the allocator API is replaced.** `aligned_alloc`, `posix_memalign`, `memalign`, `valloc`, and `malloc_usable_size` still come from glibc. `realloc` of such a pointer returns `NULL` and `free` ignores it, so a program that mixes them leaks or fails. The library also exports its internal functions (`search_pointer`, `init_block`, `g_data`, …), which can collide with symbols in the host program.
7. **Test and helper scripts are incomplete.** `make test` runs every check and all pass, but it then exits with code 2 because `test/official-sources.json` is missing (the project README says so). `run_linux.sh` sets the macOS variable `DYLD_INSERT_LIBRARIES` instead of `LD_PRELOAD`, so it runs programs with the system allocator.
8. **Built without optimisation, and `-O2` does not build with `-Werror`.** The Makefile uses `-O0 -g`. With `-O2`, Ubuntu's default `_FORTIFY_SOURCE` warns about unchecked `write()` results, which `-Werror` turns into errors. `-O2` gives 1.0–5.5× on the same workloads (none for LARGE, which is syscall-bound) but does not change the scaling.

## Limits of this record

- One laptop with other programs running, one run of the matrix (medians shown). The ft_malloc results varied by at most 15% from their median, glibc by up to 30% (tiny `pairs`, mixed `random`), so read the 2.5× as an approximate ratio (2.8× tiny and 2.3× small in the longer recheck). The growth with live blocks is the result to compare.
- Synthetic workloads only. Real programs were run for correctness, not timed; their allocation patterns may differ from these.
- RSS is a resident-page count, not bytes used: blocks the benchmark did not fully touch are undercounted, which is why mixed and large sizes are left out of the memory table. Peak RSS between samples is not measured.
- glibc was measured with default settings only (no `MALLOC_ARENA_MAX`, no tuning) and no other allocators (jemalloc, tcmalloc) were compared.
- The `fork` probes ran four at a time, 50 rounds each. The hang rate depends on timing; it is a probability, not a fixed number.
- Not tested: `calloc` throughput, `show_alloc_mem` output beyond the project's own tests, `MALLOC_DEBUG` / `MALLOC_SCRIBBLE` overhead, long runs (fragmentation over hours), memory limits (`ulimit -v`) and `mmap` failure handling outside the project's own tests.
