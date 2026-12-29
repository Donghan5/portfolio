# VLAN, VXLAN and BGP EVPN, explained through BADASS

> Status: draft. Two captures are still missing (search for `TODO(donghan)`).

BADASS is a two-person project at 42. We built a small data center network with VXLAN and BGP EVPN. This article explains the concepts behind it.

It is written for readers who know IP addresses and subnets, and it assumes IPv4.

## How the project is organized

BADASS has three parts, all built in GNS3. GNS3 is a tool for building networks by wiring virtual devices together. Here, Docker containers act as the hosts and routers.

| Part | What it builds | What it leads to |
|---|---|---|
| P1 | Docker images for a host and a router | Every host and router in P2 and P3 runs one of these images |
| P2 | A VXLAN between two routers | Two separate hosts share one Ethernet segment. Each router finds the other through a fixed address or a multicast group |
| P3 | A VXLAN across four routers, with BGP EVPN | The same kind of VXLAN, but the routers use BGP to exchange where the other routers and hosts are |

From P2 to P3, the way frames are carried stays the same. What changes is how the routers get the information they need to carry them. That difference is the core of the project.

The article follows this order:

- **Part 1** explains why VLAN, VXLAN and BGP EVPN are each needed.
- **Part 2** goes through P1, P2 and P3.
- **Part 3** covers three concepts I had misunderstood. While preparing for the evaluation I answered 108 questions out loud, and got 53 of them wrong or could not answer. I kept only the ones that matter most for understanding the whole system.

# Part 1. Concepts

## 1. The Ethernet segment

In this article, an Ethernet segment is the area a broadcast reaches. Suppose hosts A and B are on the same segment and the same subnet. To send B a packet, A needs B's MAC address. If it is not in A's ARP cache, A broadcasts an ARP Request for B's IP. B replies with its MAC address, and A stores it in its ARP cache.

A switch forwards frames by MAC address, not by IP. It keeps the mapping from MAC address to port in its FDB (forwarding database).

- **Learning:** record the source MAC of an incoming frame and the port it arrived on.
- **Forwarding:** look up the destination MAC in the FDB and send the frame out of that port.
- **Flooding:** if the destination MAC is not in the FDB, or the frame is a broadcast, send it out of every port in the segment except the one it came from.

The more hosts a segment has, the more of this traffic there is. Traffic from different customers or departments may also have to be kept apart. So we need a way to divide a segment.

## 2. VLAN

A VLAN divides physical switches into several logical Ethernet segments. A broadcast in VLAN 10 only goes out of ports that belong to VLAN 10. When one link between switches carries several VLANs, each frame gets an 802.1Q tag with its VLAN number.

In a large data center, VLANs have these limits:

1. **Number of IDs.** The VLAN ID is 12 bits, which leaves 4,094 usable values. That can be too few when many customers each need several segments.
2. **Reach.** A router does not pass an Ethernet frame on to the next network as it is. To put two servers in different racks on the same VLAN, the path between them has to be switched, not routed.
3. **Scale.** An Ethernet header has no TTL to limit how far a frame travels, so a broadcast circulates forever if there is a loop. Spanning tree prevents loops by blocking some ports on redundant paths, and the bandwidth of those paths is lost. Switches in the middle also learn the MAC addresses of the hosts whose traffic crosses them.

With IP routing, the routers in the middle do not need to know host MAC addresses, and several equal-cost paths can be used at once. But sometimes hosts in different racks must be on the same Ethernet segment, for example when a virtual machine moves to another rack and keeps its IP address and subnet. For that, we need a way to carry Ethernet frames across an IP network.

## 3. VXLAN

VXLAN puts an Ethernet frame inside a UDP packet and sends it over an IP network. The receiving side removes the outer headers and delivers the inner frame. The hosts need no VXLAN configuration.

- **VTEP:** the device that encapsulates and decapsulates frames.
- **VNI:** the number of a virtual Ethernet segment, the counterpart of a VLAN ID.
- **Underlay:** the IP network that carries the encapsulated packets.
- **Overlay:** the virtual Ethernet segment the hosts are on.

This is an IP packet from host A to host B, carried in VNI 10:

```
┌────────────────┬─────────────┬──────┬────────┬────────────────┬──────────┐
│ outer Ethernet │ outer IP    │ UDP  │ VXLAN  │ inner Ethernet │ inner IP │ …
│                │ VTEP→VTEP   │ 4789 │ VNI 10 │ A MAC→B MAC    │ A→B      │
└────────────────┴─────────────┴──────┴────────┴────────────────┴──────────┘
  └────────── headers added by the VTEP ─────┘   └───── original frame ─────
```

Compared with the limits of VLAN:

| Limit of VLAN | VXLAN |
|---|---|
| 4,094 IDs | The VNI is 24 bits, about 16 million values |
| Cannot cross a router | Routed by its outer IP header |
| Scale of the Ethernet segment | Devices in the middle only route IP, so several paths can be used and no host MAC addresses are learned there |

The cost is extra headers. With an IPv4 underlay and no VLAN tag on the inner frame, they add 50 bytes. The MTU is the largest IP packet a link can carry. If the underlay MTU is 1500, the inner IP packet can be at most 1450 bytes. Larger packets may be dropped, or split into pieces (fragmented). RFC 7348 forbids VTEPs from fragmenting VXLAN packets and recommends raising the underlay MTU instead.

On Linux, a VTEP is a virtual interface such as `vxlan10`. It is attached to a bridge, `br0`, together with the port that leads to the host. A bridge is a software switch in Linux.

```
host ── eth1 ─┐
              br0      ports: eth1, vxlan10
    vxlan10 ──┘
       ┆ encapsulation
      eth0 ── underlay
```

To the bridge, `vxlan10` is a single port. But several VTEPs may be reachable through that port, so `vxlan10` has an FDB of its own, separate from the bridge's.

| FDB | Content |
|---|---|
| Bridge FDB | MAC → port (`eth1` or `vxlan10`) |
| VXLAN FDB | MAC → IP of the remote VTEP |

## 4. The limits of VXLAN

To encapsulate a frame, `vxlan10` has to find the outer destination IP in the VXLAN FDB. That takes two pieces of information:

1. Which VTEPs should receive a broadcast, or a frame for a MAC whose location is unknown?
2. Which VTEP is a given MAC behind?

The method described in RFC 7348 is flood and learn. When the location is unknown, the VTEP sends the frame to a destination configured in advance. When it receives a packet, it pairs the inner source MAC with the outer source IP, and so learns where that MAC is. The destination can be configured in the following ways. P2 uses both.

| Mode | Setting | Limit |
|---|---|---|
| Static | `remote 10.1.1.2` | The peer is written by hand. As VTEPs are added, each VTEP needs its list maintained |
| Multicast | `group 239.1.1.1` | Reaches every VTEP that joined the group. The underlay has to support multicast |

Both settings only answer question 1. Question 2 can only be answered by receiving real traffic. When an entry is missing or has expired, frames are flooded again to every destination from question 1.

A VTEP knows which VNIs it belongs to, and it learns the MAC address of an attached host once that host sends a frame. If the VTEPs exchanged this information in advance, nobody would have to maintain the lists by hand, and there would be less flooding. VXLAN does not define a protocol for that exchange.

## 5. BGP EVPN

BGP is a protocol routers use to tell each other which IP ranges they can reach. EVPN extends BGP to exchange MAC and VTEP information. The two pieces of information from section 4 travel in these routes:

| Information needed | EVPN route | When it is advertised |
|---|---|---|
| 1. Which VTEPs to send to | Type 3: this VTEP belongs to VNI 10 | Once the VNI is active and the BGP session is up, even with no hosts |
| 2. Where a MAC is | Type 2: this MAC is behind this VTEP | Once the VTEP has learned the host's MAC |

In BADASS, a VTEP builds its list of VTEPs in the same VNI from the Type 3 routes, and sends one copy of each broadcast frame to every VTEP on the list. This is called ingress replication. No peer address has to be configured, and the underlay does not need multicast.

With a Type 2 route, a VTEP knows where a host is even if it has never received traffic from it. But if the host has never sent a frame, its own VTEP does not know the MAC either, so there is no route to advertise.

Even with EVPN, ARP Requests in the BADASS setup go to every VTEP in the same VNI. A feature called ARP suppression lets a VTEP answer ARP on behalf of the host, but we did not configure it. What EVPN reduces here is the flooding caused by not knowing where a MAC is.

BGP EVPN and VXLAN have different roles:

- **Control plane:** exchanges the information needed for forwarding. This is BGP EVPN.
- **Data plane:** forwards the actual frames. This is VXLAN and the bridge.

EVPN only says which VTEP to send to. The path to that VTEP's IP comes from the routing protocol of the underlay. BADASS uses OSPF.

# Part 2. How BADASS is built

## 1. P1: preparing the images

P1 builds the two Docker images used in the later parts.

| Image | Content |
|---|---|
| Host | Alpine Linux, with only basic commands such as `ip` and `ping` |
| Router | FRR, a routing software suite. It runs daemons for BGP, OSPF and IS-IS, plus `zebra`, which installs the routes they compute into the kernel |

There are no links and no IP addresses at this stage. One image runs as many devices, so an address inside the image would give all of them the same one. Addresses and routing are applied in P2 and P3 by a script for each device.

So the thing to check in P1 is not connectivity, but whether the daemons are running with a basic configuration. P2 does not use the routing daemons. P3 uses BGP and OSPF. IS-IS is only configured in P1.

## 2. P2: a VXLAN between two routers

```
host1 ── router1 ── switch ── router2 ── host2
30.1.1.1  10.1.1.1            10.1.1.2   30.1.1.2
             └──── VNI 10 ───────┘
```

The two hosts are in `30.1.1.0/24`, and the underlay between the routers is `10.1.1.0/24`. Each router is a VTEP, with `vxlan10` and the host-facing port attached to `br0`. Both routers are on the same switch and can reach each other directly, so no routing protocol is needed.

The same network is built in two modes. The difference is in the command that creates the VXLAN interface.

```sh
# static
ip link add vxlan10 type vxlan id 10 dev eth0 local 10.1.1.1 remote 10.1.1.2 dstport 4789

# multicast
ip link add vxlan10 type vxlan id 10 dev eth0 group 239.1.1.1 dstport 4789
```

In static mode, an ARP Request goes to `10.1.1.2`. In multicast mode, it goes to `239.1.1.1`. A ping succeeds either way, so to confirm that multicast is in use, you have to capture the first ARP Request and look at its outer destination.

In both modes, MAC locations are learned from traffic received through the tunnel. With only two VTEPs, the cost of flooding does not show, but the limits from Part 1, section 4 are still there. P3 replaces this part with BGP EVPN.

## 3. P3: BGP EVPN

P3 has four routers and three hosts. The routers that hosts connect to are called leaves, and the router that connects the leaves is called the spine. Each leaf is a VTEP with `vxlan10` and `br0`, like the routers in P2. The spine has no VXLAN configuration.

```
                   spine: route reflector
                         lo 1.1.1.1
                       /     |     \
                  leaf1    leaf2    leaf3        VTEP
             lo 1.1.1.2  1.1.1.3   1.1.1.4
                    |        |        |
                  host1    host2    host3
               20.1.1.1  20.1.1.2  20.1.1.3
```

In the repository, router file 1 is the spine, and files 2 to 4 are leaf1 to leaf3.

Compared with P2:

| | P2 | P3 |
|---|---|---|
| VTEPs | 2 | 3 |
| VTEP address | IP of a physical port | IP of the loopback interface (`lo`) |
| Path between VTEPs | Not needed, same subnet | OSPF |
| Flooding destinations | Set with `remote` or `group` | EVPN Type 3 |
| MAC locations | Learned from traffic | EVPN Type 2 |

The configuration has three layers: the underlay, BGP and VXLAN.

**Underlay.** A loopback is a virtual interface, separate from the physical ports. OSPF tells every router how to reach the other loopback addresses. The leaves are not directly connected, but they can send VXLAN packets to each other through the spine.

**BGP.** All the routers are in one AS, a group of networks under a single administration. BGP inside one AS is called iBGP. An iBGP router does not re-advertise a route from one iBGP neighbor to another, so normally every router needs a session with every other router. A route reflector can re-advertise the routes of neighbors configured as its clients. The three leaves are clients of the spine, so each leaf only needs a session with the spine.

**VXLAN.** This is the configuration of leaf1:

```sh
ip link add vxlan10 type vxlan id 10 local 1.1.1.2 dstport 4789 nolearning
ip link set vxlan10 up
ip link add br0 type bridge
ip link set br0 up
ip link set vxlan10 master br0
ip link set eth1 master br0
ip link set eth1 up
```

FRR is configured to advertise EVPN routes. This is part of the BGP configuration:

```
address-family l2vpn evpn
 neighbor 1.1.1.1 activate
 advertise-all-vni
```

There is no `remote` or `group`, because the other VTEPs are learned through EVPN. `nolearning` stops `vxlan10` from filling the VXLAN FDB (MAC → VTEP) from the packets it receives. That information comes from Type 2 routes instead. Learning on the bridge is a separate setting, and it stays on. `br0` learns the host's MAC on `eth1`, and FRR advertises it as a Type 2 route.

The routes appear in stages:

1. **Only the routers are running.** OSPF creates the paths between loopbacks, and the BGP sessions come up. EVPN has three Type 3 routes, one per leaf.
2. **The hosts start.** Type 2 routes appear, even though the hosts have no IPv4 address yet. When a port comes up, the host's kernel sends IPv6 frames on its own, and the leaf learns their source MAC.
3. **The hosts get addresses and ping.** The hosts can reach each other. The Type 2 routes still contain only a MAC, with no IP.

Here is what happens when host1 pings host2 for the first time. Assume both ARP caches are empty, and the Type 2 routes for both hosts were already exchanged in stage 2.

1. host1 broadcasts an ARP Request for host2's MAC.
2. leaf1 sends one copy to leaf2 and one to leaf3. This list comes from the Type 3 routes.
3. The spine looks at the outer destination IP and forwards each packet along its OSPF route.
4. leaf2 decapsulates the ARP Request and delivers it to host2. host2 replies.
5. leaf2 knows from a Type 2 route that host1's MAC is behind leaf1, so it sends the ARP Reply only to leaf1. leaf1 delivers it to host1.
6. host1 sends the ping packet (ICMP Echo Request). leaf1 also knows where host2's MAC is, so it sends the packet only to leaf2.

If a host stays silent for a while, its MAC expires from the leaf's bridge (300 seconds by default) and the Type 2 route is withdrawn. When the VXLAN FDB has no Type 2 information, the frames in steps 5 and 6 are flooded to the whole list built from the Type 3 routes. The ping can still succeed.

Neither P2 nor P3 sets an MTU, and the results differ. In P2, `vxlan10` is created with `dev eth0`, so its MTU becomes 1450 and larger packets are dropped. In P3, `vxlan10` is not tied to a port, so its MTU stays at 1500, and packets that exceed 1500 bytes after encapsulation are fragmented in the underlay. A default ping is small, so it shows no problem in either case.

# Part 3. What I had misunderstood

The quotes are my answers at the time, translated from Korean.

## 1. Outer and inner addresses

Question: does the receiving host look at the outer destination IP or at the target IP of the ARP Request to decide whether to reply?

> "It decides by looking at the outer destination."

The host looks at the target IP of the ARP Request. The leaf has already removed the outer headers. I also once answered that a capture on the host's link would show the VNI. It does not, because the VNI is in the VXLAN header, which the leaf removes too.

| Field | Used by | Present between |
|---|---|---|
| Outer IP | spine, leaf | leaf and leaf |
| VNI | leaf | leaf and leaf |
| Inner MAC | leaf, host | host and host |
| Inner IP, or ARP target IP | host | host and host |

To see the VXLAN header, capture on a link between a leaf and the spine. A ping between the loopback addresses of two leaves is an ordinary IP packet and is not encapsulated. Even if it succeeds, it does not show that the VNI is configured correctly.

![TODO(donghan): two captures of the same ping. VNI 10 is visible on the leaf1–spine link and absent on the leaf2–host2 link](TODO)

## 2. The ARP cache and the FDB

Question: in the flood-and-learn setup of P2, what happens if the host's ARP cache is still valid but the bridge's FDB entry has expired?

> "I think it will be forwarded directly, based on the cache."

It is true that the host sends the frame without an ARP Request. But the bridge does not know which port the destination MAC is on, so it floods the frame. My answer confused the host's ARP cache with the bridge's FDB.

| | ARP cache | Bridge FDB | VXLAN FDB |
|---|---|---|---|
| Where | host | `br0` | `vxlan10` |
| Content | IP → MAC | MAC → port | MAC → VTEP |
| If the entry is missing | broadcast an ARP Request | flood to the other ports | send to the preconfigured destinations, or drop if there are none |

Flooding by the bridge does not mean the frame goes to every VTEP. When the frame reaches `vxlan10`, the VXLAN FDB is looked up separately. If the destination MAC is there, the frame goes only to that VTEP.

In the opposite case, where only the ARP entry is missing, the host does not know the destination MAC. It sends an ARP Request first, even if the FDB has an entry.

In P3, EVPN Type 2 routes fill the FDB. These entries do not expire with time like learned ones. They are removed when the route is withdrawn. EVPN does not fill the host's ARP cache.

## 3. EVPN routes, underlay routes and actual forwarding

Question: if there is a Type 2 route but no underlay route to `1.1.1.3`, is the frame delivered?

> "I think it will be delivered."

It is not. The Type 2 route says that the MAC is behind `1.1.1.3`. The path to `1.1.1.3` comes from OSPF. BGP leaves out routes whose next hop is unreachable when it selects routes, so a route may be visible in the BGP table and still not be installed in the FDB.

I also confused the spine's two jobs: passing on EVPN routes and forwarding packets. As a route reflector, the spine holds the EVPN routes. But when it forwards a packet, it only uses the outer destination IP. If a packet has `1.1.1.4` as its outer destination by mistake, it goes to leaf3.

A ping alone cannot show that the information from EVPN was used for forwarding, because it also succeeds with a static configuration or with flooding. On leaf1, check the following for host2's MAC:

| Step | How to check | What to look for |
|---|---|---|
| Underlay | `ip route get 1.1.1.3` | There is a route to leaf2's VTEP address |
| Route received | `vtysh -c 'show bgp l2vpn evpn route type macip'` | host2's MAC is listed with next hop `1.1.1.3`, and the route is selected (`*>`) |
| FDB entry | `bridge fdb show dev vxlan10` | host2's MAC and `dst 1.1.1.3` are on the same line, marked `extern_learn` |
| Transmission | Capture on the leaf1–spine link | The same ICMP packet goes only to `1.1.1.3`, with no copy to `1.1.1.4` |

Searching the FDB for `dst 1.1.1.3` alone is not enough. A line with the MAC `00:00:00:00:00:00` is a flooding destination built from a Type 3 route. The same applies to the capture: a single packet to `1.1.1.3` could be one of several flooded copies.

When there is no connectivity, checking in this order also narrows down where the problem is.

![TODO(donghan): terminal output showing the same MAC in the BGP table and in the FDB](TODO)

# Summary

- VLAN divides Ethernet segments, but it is limited to 4,094 IDs and cannot cross a router.
- VXLAN carries Ethernet frames over IP, but it does not define a protocol for VTEPs to exchange VNI and MAC information in advance.
- BGP EVPN lets the VTEPs exchange that information.
- In BADASS, P1 prepares the devices, P2 builds a VXLAN, and P3 uses BGP EVPN to exchange the information the VXLAN needs.

As of December 28, 2026, BADASS has passed its evaluation. The lab uses one VNI and one uplink per leaf, so it does not cover multiple paths or routing between VNIs. VLAN is here as background only. We did not configure it.

- Code: https://github.com/Donghan5/badass
- VXLAN: RFC 7348
- BGP EVPN: RFC 7432, RFC 8365
- Route reflector: RFC 4456
