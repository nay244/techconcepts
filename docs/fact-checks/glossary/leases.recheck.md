```json fact-check
{
  "slug": "glossary/leases",
  "base": "3559516f16eea57cea28902098d1b5ff7db366815589e1637f81f10d73c69de3",
  "hash": "031f6d59b0fcec2cd57bd167a53fe5727d47b09bba3ca5a1c41b02aef7d6bf84",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"arp\": names": "✅",
    "entry \"arp\": statement \"arp-1\"": "✅",
    "entry \"arp\": statement \"arp-2\"": "✅",
    "entry \"arp\": statement \"arp-3\"": "✅",
    "entry \"arp\": lessons": "✅"
  },
  "sources": [
    { "id": "microsoft-arp", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-1122", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-4861", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-826", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9724", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 9,
    "digest": "ae53c23c3ec567765f4037d89bfa76c5b7bbd9592a0d3755dd5a74dda3e973c6",
    "files": {
      "rfc-826": "01bc62fe6a37e90f1246ac43e8e145f1322b4ed1474836145c3da93d2bd3c8a6",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "rfc-4861": "1a4309c117d765a7c0edfcb2297fc90c3c09f0fcae255f15e53b20748bcc09fb",
      "rfc-9724": "b0ad27b88fe2c18981558885cff56b523539a5d69784a5188887ab0fbb06095e",
      "microsoft-arp": "1549e853a8db1ed521cc0102ae484264237bab25f2919620b6dc0afe1f9b1dfe"
    }
  }
}
```

# Re-check: glossary/leases

## The items judged

### entry "arp": names — ✅

- Note: The names are ARP and Address Resolution Protocol. Statement arp-1 gives both, as the short and the full name of the same protocol, and its cited sections in RFC 1122, RFC 4861 and Microsoft's page pair them.

### entry "arp": statement "arp-1" — ✅

ARP, the Address Resolution Protocol, finds the MAC address that goes with an IPv4 address on the local network.

- `rfc-826` §Abstract
  > Presented here is a protocol that allows dynamic
  > distribution of the information needed to build tables to
  > translate an address A in protocol P's address space into a
  > 48.bit Ethernet address.
- `rfc-1122` §2.3.2
  > An implementation of the Address Resolution Protocol (ARP)
- `rfc-4861` §3.1
  > The IPv6 Neighbor Discovery protocol corresponds to a combination of
  > the IPv4 protocols Address Resolution Protocol [ARP], ICMP Router
  > Discovery [RDISC], and ICMP Redirect [ICMPv4].
- `rfc-9724` §2.1
  > Like any other kind of network interface based on IEEE 802 such as
  > Ethernet (i.e., IEEE 802.3), Wi-Fi interfaces have an L2 address
  > (also referred to as a MAC address)
- `microsoft-arp` §Introduction
  > The arp command displays and modifies entries in the Address Resolution Protocol (ARP) cache. The ARP cache contains one or more tables that are used to store IP addresses and their resolved Ethernet or Token Ring physical addresses.
- Note: RFC 826 (STD 37) is the document that defines ARP: its packet format and its request and reply procedure. The marker is right.
- Note: Each part of the sentence has a cited section. RFC 826 gives the translation to an Ethernet address for a host on the same cable, RFC 9724 gives MAC address as the name of that kind of address, RFC 4861 places ARP among the IPv4 protocols, and RFC 1122 and Microsoft give the full name with its short form.
- Note: Left out: RFC 826 allows protocols other than IPv4 and hardware other than Ethernet. The IPv4 case is the ordinary one today, and nothing in the sentence rules the others out.
- Note: No cited RFC is obsoleted. RFC 5227 (conflict detection) and RFC 5494 (number allocation) update RFC 826 without changing this.

### entry "arp": statement "arp-2" — ✅

A device broadcasts a request asking who has that IP address, and the device that has it replies with its MAC address.

- `rfc-826` §Packet Generation
  > It then causes
  > this packet to be broadcast to all stations on the Ethernet cable
  > originally determined by the routing mechanism.
- `rfc-826` §An Example
  > and broadcasts this packet to everybody on the cable.
  > … It
  > then notices that it is a request, so it swaps fields, putting
  > EA(Y) in the new sender Ethernet address field (ar$sha), sets the
  > opcode to reply, and sends the packet directly (not broadcast) to
  > EA(X).
- Note: RFC 826 is the defining standard for this procedure: it sets out how the request is built and broadcast, and how the owner of the target address answers. The marker is right.
- Note: Said more loosely: the RFC's Ethernet address is called the MAC address here, as in arp-1. Left out: a router may answer for another device (proxy ARP), and a request can also be sent to one device to refresh an entry. The ordinary case is as stated.
- Note: RFC 5227, which updates RFC 826, also lets a reply be broadcast. The sentence says nothing about how the reply is delivered, so it still holds.

### entry "arp": statement "arp-3" — ✅

The answer is kept in an ARP cache, so the next packet needs no new request.

- `rfc-826` §An Example
  > Machine X gets the reply packet from Y, forms the map from
  > <ET(IP), IPA(Y)> to EA(Y), notices the packet is a reply and
  > throws it away.  The next time X's Internet module tries to send
  > a packet to Y on the Ethernet, the translation will succeed, and
  > the packet will (hopefully) arrive.
- `microsoft-arp` §Introduction
  > The ARP cache contains one or more tables that are used to store IP addresses and their resolved Ethernet or Token Ring physical addresses.
- Note: RFC 826 is the defining standard for this procedure, including the stored mapping that later packets use. The marker is right. Microsoft's page gives the store its everyday name, the ARP cache, and says the same of what it holds.
- Note: Left out: a cached entry is dropped after a while, and a later packet then causes a new request. The sentence speaks only of the next packet and does not say the answer is kept for good.

### entry "arp": lessons — ✅

- Note: The tied term in the lesson what-is-ip is the same protocol in the same sense. Its idea line, finding the MAC address for an IP address on your network, is plainer than arp-1 (it does not say IPv4) and contradicts none of the three statements.

## The sources

All checked on 2026-12-25.

- `rfc-826`: the RFC Editor's record shows an Internet Standard (STD 37), not obsoleted. It is updated by RFC 5227 and RFC 5494; both were read for these claims, and neither changes them.
- `rfc-1122`: an Internet Standard, not obsoleted. None of the nine RFCs that update it mentions ARP, so §2.3.2 stands.
- `rfc-4861`: a Draft Standard, not obsoleted. The twelve RFCs that update it were searched for ARP and IPv4; none changes the comparison with IPv4 cited here.
- `rfc-9724`: Informational, March 2025, not obsoleted and not updated.
- `microsoft-arp`: the page is live on Microsoft's own documentation site, last updated 2025-08-15, and covers Windows 11 and Windows Server 2025.
