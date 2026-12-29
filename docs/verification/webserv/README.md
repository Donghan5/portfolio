# webserv — verification record

What the server does under normal load, slow clients, many connections, and shutdown, measured on one machine. Every number here comes from a file in [`results/`](results/) and can be reproduced with the commands below. Problems found are listed as findings; nothing in the server was changed.

- Source: https://github.com/Donghan5/webserv at commit `0f85544c3a9a1219e76bde897a78bb7e97d088f3`
- Compared with: commit `50aa24ec40f932d26c5032922803cfaf08b25eab`, the version before the rebuild, measured in the same session
- Recorded: 2026-12-25 (first record: 2026-12-02, on `50aa24e`; see this file's git history)

## What the project is

An HTTP/1.1 server in C++98 for the 42 curriculum. One process, one thread, one level-triggered `epoll` instance. Static files, directory listing, uploads, `DELETE`, and CGI (fork + non-blocking pipes, 30 s timeout). One response per connection. `SIGINT` and `SIGQUIT` end the loop.

| Decision | Gain | Cost (seen below) |
| --- | --- | --- |
| Single thread, one event loop | No locks; a slow client cannot block others | Throughput capped at one core |
| Level-triggered epoll | Simple: unread data is reported again | A listening socket that cannot be accepted is reported forever (finding 1) |
| Connections deleted only between two rounds of events | A new client cannot receive an event meant for an old one | — |
| 60 s deadline, renewed by every read | Idle connections are closed | A client that keeps trickling bytes is never closed (finding 2) |

## Environment

| | |
| --- | --- |
| CPU | Intel Core i7-9750H, 6 cores / 12 threads, laptop |
| OS | Linux 7.0.0-48-generic (Ubuntu) |
| Compiler | g++ 15.2.0; the project Makefile sets no `-O` flag |
| Client | Python, standard library only, same machine over loopback |
| Background load | A virtual machine and desktop programs were running (load average about 3 before the test) |

Because of the background load, both versions were run alternately, twice each. Compare the two versions with each other, not with the first record.

## Reproduce

```sh
git clone https://github.com/Donghan5/webserv && cd webserv
git checkout 0f85544c3a9a1219e76bde897a78bb7e97d088f3
make
head -c 8M /dev/zero > webserv_test/www/big.bin      # only for the client-abort scenario
./webserv config/basic.conf > server.log 2>&1 &      # this record used 127.0.0.1:8081; add --port to the tools then

# from this directory (docs/verification/webserv in the portfolio repo)
python3 load.py --path / --concurrency 1,10,50,100,200,500 --duration 8 --server-pid "$(pgrep -x webserv)"
python3 load.py --path /cgi-bin/test.py --concurrency 1,10,50 --duration 8 --server-pid "$(pgrep -x webserv)"
python3 slow_client.py --slow 200 --hold 30 --trickle 10
python3 idle_timeout.py --hold 75
python3 idle_timeout.py --hold 75 --trickle 10
kill -INT "$(pgrep -x webserv)"

# fd exhaustion: restart the server with a low fd limit
(ulimit -n 256; exec ./webserv config/basic.conf > server-fd.log 2>&1) &
python3 slow_client.py --slow 300 --hold 20 --trickle 0
kill -INT "$(pgrep -x webserv)"

# shutdown and client aborts (starts its own servers; nothing else on the port)
python3 lifecycle.py --webserv-dir /path/to/webserv
```

The old commit needs `make CFLAGS="-std=c++98 -Iincludes -Wall -Wextra"`, because its `-Werror` build fails on g++ 15.

## Results

### Static file

`GET /` (28,310-byte `index.html`), 8 s per level, new TCP connection per request. Two runs, shown as run 1 / run 2. Sources: [`results/static.jsonl`](results/static.jsonl), [`results/static-50aa24e.jsonl`](results/static-50aa24e.jsonl).

| Concurrent clients | req/s | p50 (ms) | p99 (ms) | Errors | Server CPU | Old version, req/s |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 2,643 / 2,898 | 0.35 / 0.32 | 0.62 / 0.50 | 0% | 0.32 core | 1,106 / 1,436 |
| 10 | 9,572 / 9,933 | 0.98 / 0.93 | 1.45 / 1.42 | 0% | 1.0 core | 1,594 / 2,274 |
| 50 | 9,226 / 10,049 | 5.13 / 4.62 | 7.30 / 6.96 | 0% | 1.0 core | 1,475 / 2,258 |
| 100 | 8,946 / 9,316 | 10.5 / 9.92 | 14.7 / 14.0 | 0% | 1.0 core | 1,563 / 2,371 |
| 200 | 9,542 / 9,663 | 19.8 / 19.3 | 29.1 / 27.5 | 0% | 1.0 core | 1,871 / 2,312 |
| 500 | 8,849 / 9,679 | 55.3 / 49.1 | 71.4 / 67.1 | 0% | 1.0 core | 2,049 / 2,286 |

From 10 clients on, the single thread is saturated: throughput stays between about 8,800 and 10,000 req/s and latency grows with the queue. No request failed. The rebuilt server handles about 4 to 6 times the requests of the old one.

Path resolution was the main cost of the old version (39 `newfstatat` and 2 `getdents64` calls per request in the first record). The new one makes 4 `newfstatat` calls per request and no `getdents64` (`strace -c`, 2,492 requests).

Built with `-O2`, with the log sent to `/dev/null`, it serves 14,237 / 13,923 req/s at 50 clients ([`results/variants.jsonl`](results/variants.jsonl)).

### CGI

`GET /cgi-bin/test.py` (Python script, one fork + exec per request), 8 s per level. Sources: [`results/cgi.jsonl`](results/cgi.jsonl), [`results/cgi-50aa24e.jsonl`](results/cgi-50aa24e.jsonl).

| Concurrent clients | req/s | p50 (ms) | Max (ms) | Errors | Old version: max (ms) | Old version: errors |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 68 / 73 | 14.1 / 13.4 | 34 / 27 | 0% | 3,017 / 3,018 | 0% |
| 10 | 328 / 391 | 27.9 / 24.5 | 79 / 55 | 0% | 54 / 54 | 0% / 0.03% |
| 50 | 366 / 405 | 135 / 120 | 267 / 276 | 0% | 255 / 229 | **8.9% / 9.0%** |

The connection resets and the 3 s stalls of the old version are gone. CGI throughput did not change much: starting Python dominates.

### Slow and idle clients

Sources: [`results/slow-200.jsonl`](results/slow-200.jsonl), [`results/idle-timeout.jsonl`](results/idle-timeout.jsonl), [`results/fd-exhaustion-256.jsonl`](results/fd-exhaustion-256.jsonl).

| Test | Result |
| --- | --- |
| 200 connections trickle a header for 30 s | 30 / 30 normal requests served, p50 0.84 ms |
| 50 connections send a partial header, then nothing | all 50 get `408` after 59 s and are closed after 64 s |
| 50 connections send a partial header, then one byte every 10 s, for 75 s | **0 of 50 closed** |
| fd limit 256, 300 idle connections for 20 s | **0 / 4 normal requests served** (5 s timeouts), server at 100% of a core; served again once the clients had left |

### Shutdown and client aborts

Source: [`results/lifecycle.jsonl`](results/lifecycle.jsonl).

| Scenario | Result |
| --- | --- |
| `SIGINT` / `SIGQUIT` to an idle server | exit 0 in 1.2 / 1.1 ms; port can be bound again immediately |
| `SIGTERM` to an idle server | killed by the signal (no handler); port free |
| `SIGINT` while 20 clients loop on `GET /` | exit 0 in 1.5 ms; 1 request in flight reset, then connections are refused |
| `SIGINT` while a CGI that never ends is running | exit 0 in 1.1 ms; no orphan process |
| 20 clients request an 8 MB file and reset after 1 byte | server survives; next request 200 |

## Findings

1. **fd exhaustion still blocks the server.** When `accept()` fails because no descriptor is left, the pending connection stays in the backlog, `epoll` reports the listening socket again at once, and the loop spins at 100% CPU. New clients are not served until descriptors are free. The old version also wrote a log line per attempt; the new one does not.
2. **The request timeout can be avoided.** Each read renews the 60 s deadline, so a client that sends one byte from time to time keeps its connection. There is no limit on the total time for a request header. Together with finding 1, a few hundred such connections can stop a server with a low descriptor limit.
3. **`SIGTERM` is not handled and there is no graceful drain.** `docker stop`, systemd, and Kubernetes send `SIGTERM` first. Open requests are dropped, not finished.

Fixed since the first record on `50aa24e`:

| First record | Now |
| --- | --- |
| `Connection: close` sent, connection left open | The server closes after the response |
| No idle or header timeout | `408` after 60 s without data (see finding 2) |
| 9–10% resets at 50 concurrent CGI clients | 0% in two runs |
| Rare 3 s stall on CGI | Not seen; max 276 ms |
| `-Werror` build fails on g++ 15 | Builds with the plain `make` |
| `SIGPIPE` not ignored | Ignored |

## Limits of this record

- One laptop with other programs running, loopback only, client and server on the same CPU. The old version varied by up to 54% between its two runs, the new one by up to 10%.
- The client is Python and used about 2.9 cores in four processes against the new server. The server used one full core from 10 clients on, so the server was the limit.
- The "before the signal" resets in the `SIGINT` under load scenario come from a client that reads 64 bytes and closes; `load.py`, which reads the whole response, saw none.
- `slow_client.py` counts a connection with an unread `408` as open, so `idle_timeout.py` was added for the timeout tests.
- Not tested: `POST`/uploads, chunked bodies, `DELETE`, multiple `server` blocks, long runs, and anything across a real network.
