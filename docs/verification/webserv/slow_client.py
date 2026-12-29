#!/usr/bin/env python3
"""Slow clients against webserv, with a normal client probing alongside.

Opens --slow connections that send an incomplete request header and then trickle one
byte every --trickle seconds (0 = send nothing more). While they are held open, a probe
sends a normal GET every --interval seconds on a fresh connection. Reports whether the
probe is still served, its latency, and how many slow connections the server closed.

    python3 slow_client.py --slow 200 --hold 60
"""

import argparse
import json
import socket
import time


def open_slow_connections(args: argparse.Namespace) -> tuple[list[socket.socket], int]:
    """Open slow connections; returns the sockets and how many failed to connect."""
    sockets, failed = [], 0
    for _ in range(args.slow):
        try:
            sock = socket.create_connection((args.host, args.port), timeout=2)
            sock.sendall(b"GET / HTTP/1.1\r\nHost: slow\r\n")
            sockets.append(sock)
        except OSError:
            failed += 1
    return sockets, failed


def trickle(sockets: list[socket.socket]) -> list[socket.socket]:
    """Send one header byte on each socket; returns the sockets the server has closed."""
    closed = []
    for sock in sockets:
        try:
            sock.sendall(b"X")
        except OSError:
            closed.append(sock)
    return closed


def probe(args: argparse.Namespace) -> tuple[float, str]:
    """One normal request on a fresh connection: (latency seconds, status or error)."""
    start = time.perf_counter()
    try:
        with socket.create_connection((args.host, args.port), timeout=5) as sock:
            sock.sendall(f"GET {args.path} HTTP/1.1\r\nHost: probe\r\n\r\n".encode())
            status = sock.recv(64)[9:12].decode(errors="replace") or "empty"
    except OSError as exc:
        status = f"error:{type(exc).__name__}"
    return time.perf_counter() - start, status


def count_closed_by_server(sockets: list[socket.socket]) -> int:
    """A socket the server closed reads EOF (or errors) without blocking.

    A socket with an unread answer (408) counts as open; idle_timeout.py tells them apart.
    """
    closed = 0
    for sock in sockets:
        sock.setblocking(False)
        try:
            closed += sock.recv(1) == b""
        except BlockingIOError:
            pass
        except OSError:
            closed += 1
    return closed


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8080)
    parser.add_argument("--path", default="/about.html")
    parser.add_argument("--slow", type=int, default=200, help="slow connections to hold")
    parser.add_argument("--hold", type=float, default=60.0, help="seconds to hold them")
    parser.add_argument("--trickle", type=float, default=10.0, help="seconds between bytes")
    parser.add_argument("--interval", type=float, default=1.0, help="seconds between probes")
    args = parser.parse_args()

    sockets, failed = open_slow_connections(args)
    probes: list[tuple[float, str]] = []
    start = next_trickle = time.monotonic()
    while time.monotonic() - start < args.hold:
        if args.trickle and time.monotonic() >= next_trickle:
            trickle(sockets)
            next_trickle += args.trickle
        probes.append(probe(args))
        time.sleep(args.interval)

    latencies = sorted(latency for latency, _ in probes)
    ok = sum(status == "200" for _, status in probes)
    print(json.dumps({
        "slow_requested": args.slow,
        "slow_connected": len(sockets),
        "slow_connect_failed": failed,
        "hold_s": args.hold,
        "trickle_s": args.trickle,
        "slow_closed_by_server": count_closed_by_server(sockets),
        "probes": len(probes),
        "probe_ok": ok,
        "probe_p50_ms": round(latencies[len(latencies) // 2] * 1000, 2),
        "probe_max_ms": round(latencies[-1] * 1000, 2),
        "probe_outcomes": sorted({status for _, status in probes}),
    }))
    for sock in sockets:
        sock.close()


if __name__ == "__main__":
    main()
