#!/usr/bin/env python3
"""Does webserv time out connections that never finish their request header?

Opens --connections sockets, sends an incomplete header, and optionally one more byte
every --trickle seconds. Reads until the server closes, so a 408 answer is not mistaken
for an open connection. Reports when the first answer and the close arrived.

    python3 idle_timeout.py --hold 75
    python3 idle_timeout.py --hold 75 --trickle 10
"""

import argparse
import json
import select
import socket
import time


def span(times: list[float]) -> list[float] | None:
    return [round(min(times), 1), round(max(times), 1)] if times else None


def receive(sock: socket.socket) -> bytes:
    try:
        return sock.recv(65536)
    except OSError:
        return b""


def send_byte(sock: socket.socket) -> None:
    try:
        sock.sendall(b"X")
    except OSError:
        pass  # the close is seen by receive()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8080)
    parser.add_argument("--connections", type=int, default=50)
    parser.add_argument("--hold", type=float, default=75.0)
    parser.add_argument("--trickle", type=float, default=0.0, help="0 = send nothing more")
    args = parser.parse_args()

    waiting = set()
    for _ in range(args.connections):
        sock = socket.create_connection((args.host, args.port))
        sock.sendall(b"GET / HTTP/1.1\r\nHost: slow\r\n")
        waiting.add(sock)

    start = time.monotonic()
    next_byte = start + args.trickle
    answered, closed, statuses = [], [], set()
    while waiting and time.monotonic() - start < args.hold:
        for sock in select.select(list(waiting), [], [], 0.5)[0]:
            data = receive(sock)
            elapsed = time.monotonic() - start
            if not data:
                closed.append(elapsed)
                waiting.discard(sock)
            elif data.startswith(b"HTTP/"):
                answered.append(elapsed)
                statuses.add(data[9:12].decode())
        if args.trickle and time.monotonic() >= next_byte:
            next_byte += args.trickle
            for sock in waiting:
                send_byte(sock)

    print(json.dumps({
        "connections": args.connections, "trickle_s": args.trickle, "hold_s": args.hold,
        "status": sorted(statuses), "answered": len(answered), "first_answer_s": span(answered),
        "closed_by_server": len(closed), "closed_s": span(closed),
    }))


if __name__ == "__main__":
    main()
