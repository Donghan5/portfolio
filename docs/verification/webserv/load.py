#!/usr/bin/env python3
"""Closed-loop HTTP load generator (stdlib only).

Each worker opens a TCP connection, sends one GET, reads the headers and exactly
Content-Length body bytes, closes the connection, records latency and status, and
repeats. It does not wait for the server to close: webserv sends `Connection: close`
but leaves the socket open until the client closes it (see README.md, finding 1).
Workers are spread over several processes so the Python client is less likely to be
the bottleneck; client CPU time is reported so that can be checked.

    python3 load.py --port 8080 --path / --concurrency 1,10,50,100 --duration 10
"""

import argparse
import asyncio
import json
import multiprocessing as mp
import resource
import time


def build_request(host: str, path: str) -> bytes:
    return f"GET {path} HTTP/1.1\r\nHost: {host}\r\nUser-Agent: load.py\r\n\r\n".encode()


async def read_response(reader: asyncio.StreamReader) -> str:
    """Read one response framed by Content-Length; return its status code."""
    head = await reader.readuntil(b"\r\n\r\n")
    length = 0
    for line in head.split(b"\r\n"):
        if line.lower().startswith(b"content-length:"):
            length = int(line.split(b":", 1)[1])
    await reader.readexactly(length)
    return head[9:12].decode(errors="replace") if head.startswith(b"HTTP/") else "bad"


async def fetch_once(target: tuple[str, int], request: bytes) -> tuple[float, str]:
    """One request on a fresh connection. Returns (latency seconds, outcome)."""
    start = time.perf_counter()
    writer = None
    try:
        reader, writer = await asyncio.wait_for(asyncio.open_connection(*target), 5)
        writer.write(request)
        await writer.drain()
        status = await asyncio.wait_for(read_response(reader), 10)
    except (OSError, asyncio.TimeoutError, asyncio.IncompleteReadError) as exc:
        status = f"error:{type(exc).__name__}"
    finally:
        if writer is not None:
            writer.close()
    return time.perf_counter() - start, status


async def run_worker(target: tuple[str, int], request: bytes, deadline: float) -> list:
    samples = []
    while time.perf_counter() < deadline:
        samples.append(await fetch_once(target, request))
    return samples


async def run_workers(args: argparse.Namespace, count: int) -> list:
    target = (args.host, args.port)
    request = build_request(args.host, args.path)
    deadline = time.perf_counter() + args.duration
    groups = await asyncio.gather(*(run_worker(target, request, deadline) for _ in range(count)))
    return [sample for group in groups for sample in group]


def run_process(args: argparse.Namespace, count: int, queue: mp.Queue) -> None:
    queue.put(asyncio.run(run_workers(args, count)))


def percentile(sorted_values: list[float], fraction: float) -> float:
    index = min(len(sorted_values) - 1, int(round(fraction * (len(sorted_values) - 1))))
    return sorted_values[index]


def summarize(samples: list, concurrency: int, elapsed: float) -> dict:
    latencies = sorted(latency for latency, _ in samples)
    outcomes: dict[str, int] = {}
    for _, outcome in samples:
        outcomes[outcome] = outcomes.get(outcome, 0) + 1
    ok = sum(n for status, n in outcomes.items() if status.startswith(("2", "3")))
    total = len(samples)
    return {
        "concurrency": concurrency,
        "requests": total,
        "rps": round(total / elapsed, 1),
        "p50_ms": round(percentile(latencies, 0.50) * 1000, 2),
        "p95_ms": round(percentile(latencies, 0.95) * 1000, 2),
        "p99_ms": round(percentile(latencies, 0.99) * 1000, 2),
        "max_ms": round(latencies[-1] * 1000, 2),
        "over_1s": sum(1 for latency in latencies if latency > 1),
        "error_rate": round(1 - ok / total, 4) if total else None,
        "outcomes": outcomes,
    }


def read_cpu_seconds(pid: int | None) -> float:
    """utime + stime of a process from /proc, in seconds (0 when no pid is given)."""
    if pid is None:
        return 0.0
    with open(f"/proc/{pid}/stat") as stat:
        fields = stat.read().rsplit(")", 1)[1].split()
    return (int(fields[11]) + int(fields[12])) / 100  # USER_HZ is 100 on Linux


def run_level(args: argparse.Namespace, concurrency: int) -> dict:
    processes = min(args.processes, concurrency)
    shares = [concurrency // processes + (i < concurrency % processes) for i in range(processes)]
    # fork, not the 3.14 default forkserver: RUSAGE_CHILDREN only counts our own children.
    ctx = mp.get_context("fork")
    queue = ctx.Queue()
    workers = [ctx.Process(target=run_process, args=(args, n, queue)) for n in shares]
    cpu_before = resource.getrusage(resource.RUSAGE_CHILDREN)
    server_before = read_cpu_seconds(args.server_pid)
    start = time.perf_counter()
    for worker in workers:
        worker.start()
    samples = [sample for _ in workers for sample in queue.get()]
    for worker in workers:
        worker.join()
    elapsed = time.perf_counter() - start
    cpu_after = resource.getrusage(resource.RUSAGE_CHILDREN)
    result = summarize(samples, concurrency, elapsed)
    cpu = (cpu_after.ru_utime - cpu_before.ru_utime) + (cpu_after.ru_stime - cpu_before.ru_stime)
    result["client_cpu_cores"] = round(cpu / elapsed, 2)
    if args.server_pid is not None:
        server_cpu = read_cpu_seconds(args.server_pid) - server_before
        result["server_cpu_cores"] = round(server_cpu / elapsed, 2)
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8080)
    parser.add_argument("--path", default="/")
    parser.add_argument("--concurrency", default="1,10,50,100,200")
    parser.add_argument("--duration", type=float, default=10.0, help="seconds per level")
    parser.add_argument("--processes", type=int, default=4, help="client processes")
    parser.add_argument("--server-pid", type=int, help="report the server's CPU use")
    args = parser.parse_args()
    for level in (int(c) for c in args.concurrency.split(",")):
        print(json.dumps({"path": args.path, **run_level(args, level)}), flush=True)


if __name__ == "__main__":
    main()
