# malloc — verification record

How the custom allocator compares with the system allocator (glibc) on the same machine, with the same benchmark binary and the same workloads. Only `LD_PRELOAD` changes between runs. Every number here comes from a file in [`results/`](results/) and can be reproduced with the commands below. Problems found are listed as findings; nothing in the allocator was changed.

- Source: https://github.com/Donghan5/malloc at commit `bb0db510ffccc7e7260ea6d5472a289d1daf5bb1`
- Compared with: glibc 2.43 `malloc` (Ubuntu 2.43-2ubuntu2.7), default settings
- Recorded: 2026-12-02

## What the project is

A shared library (`libft_malloc.so`) for the 42 curriculum that replaces `malloc`, `free`, `realloc`, and `calloc`. Requests are rounded up to 16 bytes and sorted into three classes:

| Class | Request | Where it lives |
| --- | --- | --- |
| TINY | ≤ 128 B | 16 KiB `mmap` zones, first-fit inside a zone |
| SMALL | ≤ 1,024 B | 128 KiB `mmap` zones, first-fit inside a zone |
| LARGE | > 1,024 B | one `mmap` per allocation, `munmap` on free |

All zones are kept in one doubly linked list. Each block has a 32-byte header; each zone has a 48-byte header. Free blocks are split on allocation and merged with their neighbours on free. Empty zones are unmapped, except the last TINY and the last SMALL zone. One global `pthread_mutex_t` protects everything.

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
| OS | Linux 7.0.0-44-generic (Ubuntu) |
| Compiler | gcc 15.2.0 |
| System allocator | glibc 2.43 |

Three allocators are measured:

- `glibc`: no `LD_PRELOAD`.
- `ft_malloc-O0`: the library as the project Makefile builds it (`-O0 -g`).
- `ft_malloc-O2`: the same source built with `-O2`, to separate design cost from compiler settings. `-Werror` had to be dropped for this build (finding 8).

## Reproduce

```sh
git clone https://github.com/Donghan5/malloc && cd malloc
git checkout bb0db510ffccc7e7260ea6d5472a289d1daf5bb1
make && cp -L libft_malloc.so /tmp/ft_malloc-O0.so
make fclean && make ALLOCATOR_FLAGS="-Wall -Wextra -fPIC -O2 -g" && cp -L libft_malloc.so /tmp/ft_malloc-O2.so

# from this directory (docs/verification/malloc in the portfolio repo)
gcc -O2 -Wall -Wextra -pthread -o /tmp/bench bench.c
gcc -O0 -Wall -Wextra -pthread -o /tmp/probes probes.c   # -O0: GCC removes free(malloc(n)) pairs at -O2
./run.sh /tmp/bench /tmp/ft_malloc-O0.so /tmp/ft_malloc-O2.so          # about 26 minutes
/tmp/probes 100; LD_PRELOAD=/tmp/ft_malloc-O0.so /tmp/probes 100
LD_PRELOAD=/tmp/ft_malloc-O2.so strace -f -c -e trace=mmap,munmap /tmp/bench --workload pairs --size large --ops 100000
```

Tools: [`bench.c`](bench.c) (one binary for all allocators; calls only `malloc`, `free`, `realloc`), [`run.sh`](run.sh) (the matrix below, three repeats per case), [`probes.c`](probes.c) (`malloc(0)`, pointers from `aligned_alloc`, `fork` from a threaded program).

### Workloads

Sizes are drawn uniformly from the class range with a fixed seed: tiny 16–128 B, small 129–1,024 B, large 1,025–65,536 B. "Mixed" draws 90% tiny, 9% small, 1% large.

| Workload | Lifetime pattern |
| --- | --- |
| `pairs` | `malloc` then `free` at once; at most one block live |
| `batch` | allocate 1,000 blocks, free them in allocation order (FIFO), repeat |
| `random` | keep N blocks live; each step frees a random one and allocates a new one in its place (random lifetime, mean N steps) |
| `realloc` | grow one buffer from 16 B to the class maximum in 16-byte steps, then free |
| `handoff` | every thread allocates 1,000 blocks; after a barrier each thread frees its neighbour's blocks |

Every block's first 8 bytes and last byte are tagged with a value that depends on its slot and checked before `free`, so overlapping or corrupted blocks are counted. Throughput counts one operation per `malloc` (with its `free`) or per `realloc` step. Each case runs three times; tables show the median, and the spread is in the result files. A run stops after 20 s; those rows are marked "capped" and their rate covers the operations done.

## Results

Correctness first: across all 243 benchmark runs, **0 corrupted blocks and 0 unexpected `NULL` returns**, including the multithreaded and cross-thread-free runs. The project's own test suite (`make test`) passes every check (finding 7 is about its exit code).

### Throughput by size and lifetime

Single thread, millions of operations per second. Source: [`results/patterns.jsonl`](results/patterns.jsonl).

| Size | Workload | glibc | ft -O0 | ft -O2 | glibc / ft -O2 |
| --- | --- | ---: | ---: | ---: | ---: |
| tiny | pairs | 34.5 | 9.66 | 14.6 | 2.4× |
| tiny | batch 1,000 | 17.4 | 0.51 | 0.77 | 23× |
| tiny | random 1,000 live | 27.2 | 0.25 | 0.31 | 87× |
| small | pairs | 38.8 | 11.4 | 15.4 | 2.5× |
| small | batch 1,000 | 26.5 | 0.46 | 0.67 | 40× |
| small | random 1,000 live | 25.8 | 0.13 | 0.17 | 155× |
| large | pairs | 18.1 | 0.13 | 0.13 | 138× |
| large | batch 1,000 | 2.56 | 0.067 | 0.068 | 38× |
| large | random 1,000 live | 5.53 | 0.061 | 0.064 | 86× |
| mixed | pairs | 44.2 | 5.77 | 7.03 | 6.3× |
| mixed | batch 1,000 | 15.9 | 0.54 | 0.82 | 19× |
| mixed | random 1,000 live | 28.3 | 0.26 | 0.32 | 87× |

With at most one block live (`pairs`, tiny and small), the allocator is within 2.5× of glibc. As soon as many blocks are live, it is 19 to 155 times slower, and `-O2` changes little: the cost is in the algorithm, not the build flags.

### Cost versus number of live blocks

`random`, tiny sizes, 200,000 operations. Source: [`results/live-set.jsonl`](results/live-set.jsonl).

| Live blocks | glibc | ft -O0 | ft -O2 |
| ---: | ---: | ---: | ---: |
| 100 | 30.0 | 2.35 | 4.18 |
| 1,000 | 26.8 | 0.26 | 0.32 |
| 10,000 | 22.0 | 0.022 | 0.025 |
| 100,000 | 14.9 | 0.0021 (capped) | 0.0024 (capped) |

glibc slows by half over three orders of magnitude. ft_malloc slows ten times for every ten times more live blocks: about 0.4 ms per operation at 100,000 live blocks. A Callgrind profile (`-O2` build, 10,000 live blocks) puts 79% of instructions in `search_pointer`, which `free` uses to find the block, and 19% in `find_free_block`, the first-fit scan in `malloc`. Both walk the whole zone and block list (finding 1).

### realloc

One buffer grown in 16-byte steps. Source: [`results/realloc.jsonl`](results/realloc.jsonl).

| Grown to | glibc | ft -O0 | ft -O2 |
| --- | ---: | ---: | ---: |
| 1,024 B (TINY → SMALL) | 52.8 | 1.29 | 5.63 |
| 65,536 B (into LARGE) | 55.2 | 0.016 (capped) | 0.036 (capped) |

Once the buffer is LARGE, every growth step maps a new region, copies the whole buffer, and unmaps the old one: a run of about 100,000 steps made 100,850 `mmap` and 100,802 `munmap` calls ([`results/syscalls.txt`](results/syscalls.txt)). glibc grows in place and made 46 such calls in the whole run (finding 3).

### Memory

`random` workload: fill N blocks, do 1,000 replacement steps, read RSS with the blocks still live, then free everything and read RSS again. RSS is measured from `/proc/self/status`, relative to the RSS just before the workload. Source: [`results/memory.jsonl`](results/memory.jsonl).

| Sizes | Live blocks | Requested bytes live | glibc RSS growth | ft RSS growth | glibc after free-all | ft after free-all |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| tiny | 10,000 | 711 KiB | 1,280 KiB | 1,524 KiB | 1,280 KiB | 404 KiB |
| tiny | 100,000 | 7,035 KiB | 10,508 KiB | 11,364 KiB | 2,104 KiB | 404 KiB |
| small | 10,000 | 5,642 KiB | 6,336 KiB | 6,660 KiB | 6,336 KiB | 516 KiB |
| small | 100,000 | 56,302 KiB | 59,896 KiB | 60,932 KiB | 59,896 KiB | 516 KiB |

While blocks are live, ft_malloc uses 2–19% more memory than glibc (larger 32-byte header per block). After everything is freed, ft_malloc returns almost all of it to the OS because empty zones are unmapped; glibc keeps most freed memory for reuse (it trimmed only in the tiny 100,000 case). Mixed and large sizes are left out of this table: the benchmark touches only the first and last bytes of a block, so RSS does not count untouched pages of large blocks and is not comparable to requested bytes.

### Threads

Total throughput across all threads, millions of operations per second. `random`: each thread keeps its own 1,000 live tiny blocks. `handoff`: frees happen on a different thread than the allocation. Source: [`results/threads.jsonl`](results/threads.jsonl).

| Threads | glibc random | ft -O2 random | glibc handoff | ft -O2 handoff |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 25.7 | 0.31 | — | — |
| 2 | 24.5 | 0.11 | 19.0 | 0.26 |
| 4 | 35.1 | 0.055 | 31.8 | 0.13 |
| 8 | 57.7 | 0.029 (capped) | 49.0 | 0.069 |

glibc's total throughput rises with threads (per-thread arenas and caches). ft_malloc's total falls: every call takes the one global mutex, and since all threads share one list, 8 threads × 1,000 blocks means each walk covers 8,000 blocks. Scaling the single-thread rate by the longer list predicts about 0.16, 0.08, and 0.04 Mops/s for 2,000, 4,000, and 8,000 live blocks; the measured totals are 0.11, 0.055, and 0.029. The longer walk explains most of the fall and lock contention the rest. Thread safety holds: no corruption and no lost blocks in any threaded run.

### Behaviour probes

Source: [`results/probes.jsonl`](results/probes.jsonl).

| Probe | glibc | ft_malloc |
| --- | --- | --- |
| `malloc(0)` | unique pointer | `NULL` (allowed by C, but some programs treat `NULL` as out of memory) |
| `realloc` of a pointer from `aligned_alloc` | data kept | returns `NULL`; `free` of it is silently ignored (leak) |
| `fork` while another thread loops on `malloc`/`free`, child then calls `malloc` | 100 / 100 children finish | **22 / 100 and 32 / 100 finish** (-O0, -O2); the rest hang |
| Programs run under `LD_PRELOAD`: `ls -la /usr/bin`, `sort -n` of 200,000 lines, `git log`, `python3`, `gcc`, `grep`, `tar` | — | all exit 0 |

## Findings

1. **Every `free` and `malloc` walks the whole allocation list.** `free` locates a block by scanning every zone and every block from the head of one list (`search_pointer`); `malloc` does a first-fit scan the same way. Cost grows linearly with the number of live blocks: 0.31 Mops/s at 1,000 live blocks, 0.0024 at 100,000. Finding the zone from the pointer's address (for example, zones aligned to their size so the header is one mask away) and per-class free lists would make both steps independent of the live count.
2. **No reuse for LARGE blocks.** Each LARGE `malloc` is one `mmap` and each `free` one `munmap`: 100,000 `malloc`/`free` pairs of 1–64 KiB made 100,050 `mmap` and 100,002 `munmap` calls, against 42 and 4 for glibc. Throughput is 0.13 Mops/s against 18.1.
3. **`realloc` of a LARGE block always moves it.** The block records the requested size, not the page-rounded mapping size, so even growth that fits in the same pages allocates, copies, and unmaps. Growing a buffer to 64 KiB in 16-byte steps is quadratic in copied bytes.
4. **`fork` from a threaded program can deadlock the child.** No `pthread_atfork` handler takes and releases `g_malloc_mutex` around `fork`. If another thread holds it at that moment, the child inherits a locked mutex and its first `malloc` blocks forever: 68–78 of 100 children hung in the probe. glibc's own allocator handles this.
5. **One global lock, no per-thread caches.** Correct, but total throughput falls as threads are added (0.31 → 0.029 Mops/s from 1 to 8 threads) while glibc's rises (25.7 → 57.7).
6. **Only part of the allocator API is replaced.** `aligned_alloc`, `posix_memalign`, `memalign`, `valloc`, and `malloc_usable_size` still come from glibc. `realloc` of such a pointer returns `NULL` and `free` ignores it, so a program that mixes them leaks or fails. The library also exports its internal functions (`search_pointer`, `init_block`, `g_data`, …), which can collide with symbols in the host program.
7. **Test and helper scripts are incomplete.** `make test` runs every check and all pass, but it then exits with code 2 because `test/official-sources.json` is missing; the README points to `test/README.md`, which is not in the repository. `run_linux.sh` sets the macOS variable `DYLD_INSERT_LIBRARIES` instead of `LD_PRELOAD`, so it runs programs with the system allocator.
8. **Built without optimisation, and `-O2` does not build with `-Werror`.** The Makefile uses `-O0 -g`. With `-O2`, Ubuntu's default `_FORTIFY_SOURCE` warns about three unchecked `write()` results in `tools.c`, which `-Werror` turns into errors. `-O2` gives 1.0–4.4× on the same workloads (none for LARGE, which is syscall-bound) but does not change the scaling.

## Limits of this record

- One laptop, one run of the matrix (three repeats per case, medians shown). 57 of 75 cases varied by at most 3% from their median and all by at most 11%, but absolute numbers depend on the machine; the ratios and the growth with live blocks are the result to compare.
- Synthetic workloads only. Real programs were run for correctness, not timed; their allocation patterns may differ from these.
- RSS is a resident-page count, not bytes used: blocks the benchmark did not fully touch are undercounted, which is why mixed and large sizes are left out of the memory table. Peak RSS between samples is not measured.
- glibc was measured with default settings only (no `MALLOC_ARENA_MAX`, no tuning) and no other allocators (jemalloc, tcmalloc) were compared.
- The `fork` hang rate depends on timing; it is a probability, not a fixed number. Its cause is read from the code, not traced.
- Not tested: `calloc` throughput, `show_alloc_mem` output beyond the project's own tests, `MALLOC_DEBUG` / `MALLOC_SCRIBBLE` overhead, long runs (fragmentation over hours), memory limits (`ulimit -v`) and `mmap` failure handling outside the project's own tests.
