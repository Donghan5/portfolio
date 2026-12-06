#!/usr/bin/env python3
"""Shutdown and connection-abort behaviour of webserv. Each scenario starts a fresh server.

    python3 lifecycle.py --webserv-dir /path/to/webserv --config config/basic.conf

Scenarios
  idle-<signal>      send the signal to an idle server: exit status, time to exit,
                     and whether the port can be bound again right away
  sigint-under-load  20 clients loop on GET / ; SIGINT after 2 s: what in-flight clients see
  cgi-orphan         a CGI that never ends (/cgi-bin/loop.py) is running; SIGINT the
                     server: is the CGI child still alive afterwards?
  client-abort       clients request --big-path and reset the connection after 1 byte:
                     does the server survive (no SIGPIPE handling in the source)?
"""

import argparse
import json
import signal
import socket
import struct
import subprocess
import threading
import time
from pathlib import Path


def start_server(args: argparse.Namespace) -> subprocess.Popen:
    log = open(Path(args.log_dir) / "lifecycle-server.log", "ab")
    server = subprocess.Popen(
        [str(Path(args.webserv_dir) / "webserv"), args.config],
        cwd=args.webserv_dir, stdout=log, stderr=subprocess.STDOUT,
    )
    for _ in range(50):
        try:
            socket.create_connection((args.host, args.port), timeout=0.2).close()
            return server
        except OSError:
            time.sleep(0.1)
    server.kill()
    raise RuntimeError("server did not start")


def stop_server(server: subprocess.Popen, sig: int) -> dict:
    start = time.perf_counter()
    server.send_signal(sig)
    try:
        code = server.wait(timeout=10)
    except subprocess.TimeoutExpired:
        server.kill()
        code = "did not exit in 10 s (killed)"
    return {"exit_code": code, "exit_ms": round((time.perf_counter() - start) * 1000, 1)}


def port_is_free(args: argparse.Namespace) -> bool:
    with socket.socket() as sock:
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            sock.bind((args.host, args.port))
            return True
        except OSError:
            return False


def request_status(args: argparse.Namespace, path: str) -> str:
    try:
        with socket.create_connection((args.host, args.port), timeout=5) as sock:
            sock.sendall(f"GET {path} HTTP/1.1\r\nHost: t\r\n\r\n".encode())
            return sock.recv(64)[9:12].decode(errors="replace") or "empty"
    except OSError as exc:
        return f"error:{type(exc).__name__}"


def idle_signal(args: argparse.Namespace, sig: signal.Signals) -> dict:
    server = start_server(args)
    time.sleep(0.5)
    result = stop_server(server, sig)
    return {"scenario": f"idle-{sig.name}", **result, "port_free_after": port_is_free(args)}


def sigint_under_load(args: argparse.Namespace) -> dict:
    server = start_server(args)
    outcomes: dict[str, dict[str, int]] = {"before": {}, "after": {}}
    signalled = threading.Event()
    stop = threading.Event()

    def client_loop() -> None:
        while not stop.is_set():
            bucket = outcomes["after" if signalled.is_set() else "before"]
            status = request_status(args, "/")
            bucket[status] = bucket.get(status, 0) + 1

    clients = [threading.Thread(target=client_loop) for _ in range(20)]
    for client in clients:
        client.start()
    time.sleep(2)
    signalled.set()
    result = stop_server(server, signal.SIGINT)
    time.sleep(1)
    stop.set()
    for client in clients:
        client.join()
    return {"scenario": "sigint-under-load", **result, "client_outcomes": outcomes}


def child_pids(pid: int) -> list[int]:
    children = []
    for task in Path(f"/proc/{pid}/task").iterdir():
        children += [int(c) for c in (task / "children").read_text().split()]
    return children


def cgi_orphan(args: argparse.Namespace) -> dict:
    server = start_server(args)
    threading.Thread(target=request_status, args=(args, "/cgi-bin/loop.py"), daemon=True).start()
    time.sleep(1)
    cgi_children = child_pids(server.pid)
    result = stop_server(server, signal.SIGINT)
    time.sleep(0.5)
    alive = [pid for pid in cgi_children if Path(f"/proc/{pid}").exists()]
    for pid in alive:  # clean up what the server left behind
        subprocess.run(["kill", "-9", str(pid)], check=False)
    return {"scenario": "cgi-orphan", **result, "cgi_children": len(cgi_children),
            "cgi_alive_after_exit": len(alive)}


def abort_once(args: argparse.Namespace) -> None:
    sock = socket.create_connection((args.host, args.port), timeout=5)
    sock.sendall(f"GET {args.big_path} HTTP/1.1\r\nHost: t\r\n\r\n".encode())
    sock.recv(1)
    sock.setsockopt(socket.SOL_SOCKET, socket.SO_LINGER, struct.pack("ii", 1, 0))
    sock.close()  # linger 0 → RST


def client_abort(args: argparse.Namespace) -> dict:
    server = start_server(args)
    aborted = 0
    for _ in range(20):
        if server.poll() is not None:
            break
        try:
            abort_once(args)
            aborted += 1
        except OSError:
            pass
        time.sleep(0.2)
    time.sleep(0.5)
    exit_code = server.poll()
    survived = exit_code is None
    result = {"scenario": "client-abort", "aborted_requests": aborted,
              "server_survived": survived, "exit_code": exit_code}
    if survived:
        result["probe_after"] = request_status(args, "/about.html")
        stop_server(server, signal.SIGINT)
    return result


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--webserv-dir", required=True)
    parser.add_argument("--config", default="config/basic.conf")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8080)
    parser.add_argument("--big-path", default="/big.bin", help="large file in the docroot")
    parser.add_argument("--log-dir", default=".")
    args = parser.parse_args()

    scenarios = [
        lambda: idle_signal(args, signal.SIGINT),
        lambda: idle_signal(args, signal.SIGQUIT),
        lambda: idle_signal(args, signal.SIGTERM),
        lambda: sigint_under_load(args),
        lambda: cgi_orphan(args),
        lambda: client_abort(args),
    ]
    for scenario in scenarios:
        print(json.dumps(scenario()), flush=True)
        time.sleep(0.5)


if __name__ == "__main__":
    main()
