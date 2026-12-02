# webserv — verification record

What the server actually does under normal load, slow clients, many connections, and shutdown, measured on one machine. Every number here comes from a file in [`results/`](results/) and can be reproduced with the commands below. Problems found are listed as findings; nothing in the server was changed.

- Source: https://github.com/Donghan5/webserv at commit `50aa24ec40f932d26c5032922803cfaf08b25eab`
- Recorded: 2026-12-02

## What the project is

An HTTP/1.1 server in C++98 for the 42 curriculum. One process, one thread, one `epoll` instance (level-triggered, 64 events per `epoll_wait`, 3 s timeout). Static files, directory listing, uploads, `DELETE`, and CGI (fork + non-blocking pipes, 30 s CGI timeout). `SIGINT` and `SIGQUIT` set a flag that ends the loop; the loop then closes the listening sockets and all clients.

Design trade-offs as built:

| Decision | Gain | Cost (seen below) |
| --- | --- | --- |
| Single thread, one event loop | No locks; a slow client cannot block others | Throughput capped at one core |
| Level-triggered epoll | Simple: unread data is reported again | A listening socket that cannot be accepted is reported forever (finding 3) |
| fd numbers as the identity of clients and CGI pipes, checked with `fcntl(F_GETFD)` | Simple bookkeeping in maps | A reused fd number looks valid (finding 4, suspected) |
| No timers besides the CGI timeout | Less code | Idle and slow connections are kept forever (finding 2) |

## Environment

| | |
| --- | --- |
| CPU | Intel Core i7-9750H, 6 cores / 12 threads, laptop |
| OS | Linux 7.0.0-44-generic (Ubuntu), `somaxconn` 4096 |
| Compiler | g++ 15.2.0 |
| Client | Python 3.14.4, standard library only, same machine over loopback |
| Server fd limit | 524288 unless stated (finding 3 uses 256) |

Client and server share the machine. The reports include client CPU so you can check the client was not the bottleneck: in every load run the server used a full core while the client used under one core of eleven.

## Reproduce

```sh
git clone https://github.com/Donghan5/webserv && cd webserv
git checkout 50aa24ec40f932d26c5032922803cfaf08b25eab
# -Werror fails on g++ 15 (unused variables in AConfigBase.cpp); build without it:
make CFLAGS="-std=c++98 -Iincludes -Wall -Wextra"
head -c 8M /dev/zero > webserv_test/www/big.bin      # only for the client-abort scenario
./webserv config/basic.conf > server.log 2>&1 &

# from this directory (docs/verification/webserv in the portfolio repo)
python3 load.py --path / --concurrency 1,10,50,100,200,500 --duration 10 --server-pid "$(pgrep -x webserv)"
python3 load.py --path /cgi-bin/test.py --concurrency 1,10,50 --duration 10 --server-pid "$(pgrep -x webserv)"
python3 slow_client.py --slow 200 --hold 30 --trickle 10
python3 slow_client.py --slow 50 --hold 90 --trickle 0 --interval 5
kill -INT "$(pgrep -x webserv)"

# fd exhaustion: restart the server with a low fd limit
(ulimit -n 256; exec ./webserv config/basic.conf > server-fd.log 2>&1) &
python3 slow_client.py --slow 300 --hold 20 --trickle 0
kill -INT "$(pgrep -x webserv)"

# shutdown and client aborts (starts its own servers; nothing else on :8080)
python3 lifecycle.py --webserv-dir /path/to/webserv
```

Tools: [`load.py`](load.py) (closed-loop load, new connection per request), [`slow_client.py`](slow_client.py) (slow and idle connections with a normal probe alongside), [`lifecycle.py`](lifecycle.py) (signals, CGI children, client resets). No third-party load tool was installed on the machine; these use only the Python standard library.

## Results

### Normal requests and concurrency — static file

`GET /` (28,310-byte `index.html`), 10 s per level, new TCP connection per request. Source: [`results/static.jsonl`](results/static.jsonl).

| Concurrent clients | Requests | Throughput (req/s) | p50 (ms) | p95 (ms) | p99 (ms) | Errors | Server CPU |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 9,989 | 998 | 1.00 | 1.06 | 1.15 | 0% | 0.66 core |
| 10 | 16,921 | 1,689 | 5.83 | 6.30 | 7.56 | 0% | 1.00 core |
| 50 | 17,124 | 1,705 | 29.17 | 29.75 | 31.41 | 0% | 1.00 core |
| 100 | 17,005 | 1,689 | 58.56 | 62.89 | 71.66 | 0% | 1.00 core |
| 200 | 16,930 | 1,672 | 117.67 | 129.37 | 134.13 | 0% | 1.00 core |
| 500 | 17,290 | 1,676 | 294.91 | 312.61 | 330.27 | 0% | 1.00 core |

From 10 clients on, the single thread is saturated: throughput stays near 1,700 req/s and latency grows in proportion to the queue (Little's law). No request failed up to 500 concurrent connections.

Where the CPU goes ([`results/variants.jsonl`](results/variants.jsonl), 50 clients, 10 s):

| Variant | req/s | p95 (ms) |
| --- | ---: | ---: |
| Project Makefile (no `-O`), log to file | 1,649 | 33.0 |
| Project Makefile, log to `/dev/null` | 1,589 | 33.0 |
| `-O2`, log to file | 3,558 | 16.8 |
| `-O2`, log to `/dev/null` | 3,653 | 16.4 |

The Makefile compiles without optimization; `-O2` alone doubles throughput. Logging costs little. A syscall count over 1,009 requests (`strace -c`, `-O2` build) shows 39 `newfstatat` calls per request (54% of syscall time), 2 `getdents64` (the directory is read on every request), and 8 `fcntl` (fd validity checks). Path resolution, not I/O, is the next cost to remove.

### CGI

`GET /cgi-bin/test.py` (Python script, one fork + exec per request). Source: [`results/cgi.jsonl`](results/cgi.jsonl), [`results/cgi-c1-30s.jsonl`](results/cgi-c1-30s.jsonl).

| Concurrent clients | Requests | req/s | p50 (ms) | p95 (ms) | Max (ms) | Errors |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 (10 s) | 339 | 34 | 20.3 | 22.2 | 3,035 | 0% |
| 1 (30 s) | 1,361 | 45 | 19.8 | 20.2 | 3,034 | 0% |
| 10 | 3,160 | 315 | 31.9 | 35.2 | 48.9 | 0% |
| 50 | 3,788 | 374 | 133.1 | 167.4 | 226.2 | **9.7%** (connection reset) |

The CGI process itself costs about 20 ms (Python start-up). The event loop keeps serving while CGIs run. Two problems: resets at 50 clients (finding 4) and a rare 3 s stall (finding 5).

### Slow clients

[`results/slow-200.jsonl`](results/slow-200.jsonl), [`results/idle-90s.jsonl`](results/idle-90s.jsonl), [`results/fd-exhaustion-256.jsonl`](results/fd-exhaustion-256.jsonl).

| Test | Normal requests while it runs | Slow connections closed by the server |
| --- | --- | --- |
| 200 connections send a partial header, one byte every 10 s, for 30 s | 30 / 30 served, p50 0.83 ms | 0 of 200 |
| 50 connections send a partial header, then nothing, for 90 s | 18 / 18 served, p50 0.83 ms | 0 of 50 |
| fd limit 256, 300 idle connections for 20 s | **0 / 4 served** (5 s timeouts); server at 100% CPU | 0 of 300 |

Non-blocking I/O does its job: slow clients do not delay others. But nothing ever closes them, and once file descriptors run out the server stops serving (finding 2, 3). It recovered by itself when the idle clients disconnected.

### Shutdown and client aborts

Source: [`results/lifecycle.jsonl`](results/lifecycle.jsonl).

| Scenario | Result |
| --- | --- |
| `SIGINT` to an idle server | exit 0 in 1.3 ms; port can be bound again immediately (`SO_REUSEADDR`) |
| `SIGQUIT` to an idle server | exit 0 in 1.3 ms |
| `SIGTERM` to an idle server | killed by the signal (no handler); port free |
| `SIGINT` while 20 clients loop on `GET /` | exit 0 in 4.8 ms; in-flight requests are cut (1 reset), then connections are refused. Before the signal: 3,345 OK, 18 resets, 1 empty reply (see limits) |
| `SIGINT` while a CGI that never ends is running | exit 0 in 3.3 ms; the CGI child is gone afterwards (no orphan) |
| 20 clients request an 8 MB file and reset after 1 byte | server survives; next request 200 |

Shutdown is fast and leaves no child processes, but it does not drain: open requests are dropped, not finished. `SIGTERM`, which `docker stop`, systemd, and Kubernetes send first, is not handled.

## Findings

1. **`Connection: close` is sent but the connection stays open.** Every response carries `Connection: close`, yet the server neither closes the socket nor stops reading: a second request on the same connection is served. Clients that wait for EOF hang (the first version of `load.py` did). Browsers and curl stop at `Content-Length`, so they do not notice. HTTP/1.1 requires the server to close after sending `Connection: close`.
2. **No idle or header timeout.** `keepalive_timeout` is parsed from the config (default 65) but not used. Idle connections and connections with an unfinished header stay open indefinitely (90 s observed, 0 closed).
3. **fd exhaustion turns into a busy loop.** When `accept()` fails with `EMFILE`, the pending connection stays in the backlog, level-triggered `epoll` reports the listening socket again, and the loop spins: 100% CPU and 1.9 million "Failed to accept" log lines (139 MB) in about 20 s. New clients time out. With finding 2, a few hundred idle connections are enough to stop the server.
4. **Connection resets under concurrent CGI (suspected fd reuse).** About 9–10% of requests at 50 concurrent CGI clients are reset, in three repeated runs. Reset requests never reach the CGI stage (CGI starts equal successful requests: 6,920), and the log shows `Error reading from client: Bad file descriptor` and `CGI fd without associated client`. The code tracks clients and CGI pipes by fd number and checks liveness with `fcntl(fd, F_GETFD)`, which is also true for a new connection that reused the number. Not proven; a fix would track connections by an object or generation, not the bare fd.
5. **Rare 3 s stall on CGI.** About one CGI request per run takes 3.03 s, the `epoll_wait` timeout, when nothing else is happening on the server. Cause not confirmed; it looks like CGI completion is sometimes picked up only by the periodic CGI sweep that runs after `epoll_wait` returns.
6. **Build fails on current GCC.** `-Werror` with g++ 15 stops on three unused variables in `AConfigBase.cpp`. The README's `make` does not work as written on this toolchain.
7. **`SIGPIPE` is not ignored and `write()` has no `MSG_NOSIGNAL`.** The abort test did not kill the server (the first write after a reset returns `ECONNRESET`, not `EPIPE`), but a second write to the same socket would raise `SIGPIPE` and end the process. Not reproduced; listed as a risk.
8. **No graceful drain; `SIGTERM` not handled.** See the shutdown table.

## Limits of this record

- One laptop, loopback only, client and server on the same CPU. Absolute numbers depend on the machine; the shape (single-core ceiling, linear latency growth) is the result to compare.
- The client is Python. It used under one core while the server used one full core, so the server was the limit, but a C load tool would put less noise on the shared CPU.
- New connection per request (the server advertises `Connection: close`). Reusing connections would raise throughput but relies on finding 1.
- The "before the signal" resets in the shutdown run came from a client that reads only 64 bytes and then closes; `load.py`, which reads the whole response, saw none on static files. Not investigated further.
- Not tested: `POST`/uploads, chunked bodies, `DELETE`, multiple `server` blocks, IPv6, long runs (memory growth over hours), and anything across a real network.
