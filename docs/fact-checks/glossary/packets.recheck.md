```json fact-check
{
  "slug": "glossary/packets",
  "base": "67be4507eddfd2d9adce0396fff480ead5c8c86d07c5a32b41d7e6be79caabcd",
  "hash": "0ff700fe6d17ab4f607f750ee78678d6f1b7eb330bacb27403cb00858119ddc8",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"datagram\": names": "✅",
    "entry \"datagram\": statement \"datagram-1\"": "✅",
    "entry \"datagram\": statement \"datagram-2\"": "✅",
    "entry \"datagram\": statement \"datagram-3\"": "✅",
    "entry \"datagram\": lessons": "✅"
  },
  "sources": [
    { "id": "rfc-1122", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-1812", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-768", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-791", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9293", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 11,
    "digest": "7bc9d0a7de929f11f3d3e7ec393d96e825a0518cf707f19450499456ae618d65",
    "files": {
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "rfc-1812": "72c2c27fecd3eef085f978a8c0ee5f364877708bfc0251af1c8437b56ad2f56d",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "rfc-768": "7dc8880e1ecef9c3f9da0db4b876a16e96bfa4f0953cc9d977d414f8f680c2f0"
    }
  }
}
```

# Re-check: glossary/packets

## The items

### entry "datagram": names — ✅

- Note: the only name shown is the term itself. RFC 9293's glossary has it as a headword, and RFC 791, RFC 1122 and RFC 768 all use it for this thing. The entry's three statements use it the same way.

### entry "datagram": statement "datagram-1" — ✅

Text: A datagram is a message that travels on its own: the network handles each one separately, with no connection set up first.

- `rfc-791` §1.4
  > The internet protocol treats each internet datagram as an independent
  > entity unrelated to any other internet datagram.  There are no
  > connections or logical circuits (virtual or otherwise).
- `rfc-1812` §2.2.1
  > UDP is a connectionless (datagram) transport service.
- `rfc-1812` §2.2.1
  > IP is a
  > connectionless or datagram internetwork service, providing no
  > end-to-end delivery guarantees.
- `rfc-9293` §4
  > A message sent in a packet-switched computer communications
  > network.
- Note: RFC 791 is the current defining standard for the IP datagram and for how IP treats it. RFC 1812 confirms the connectionless part separately, for IP and for UDP, and RFC 9293 gives the word message.
- Note: the statement speaks of the network. A program above it, such as TCP, may still set up a connection of its own and send its segments inside datagrams; the statement leaves that out and does not deny it.
- Note: RFC 791, RFC 1812 and RFC 9293 are not obsoleted, and none of their updates touches this.

### entry "datagram": statement "datagram-2" — ✅

Text: IP’s unit of data is the IP datagram, and UDP’s messages are user datagrams.

- `rfc-1122` §1.3.3
  > An IP datagram is the unit of end-to-end transmission in
  > the IP protocol.
- `rfc-791` §1.1
  > The internet protocol provides for
  > transmitting blocks of data called datagrams from sources to
  > destinations
- `rfc-768` §Fields
  > Length  is the length  in octets  of this user datagram  including  this
  > header  and the data.
- Note: RFC 791 is the current defining standard for IP version 4 and its datagram. RFC 768 is the current defining standard for UDP and its message format, the user datagram. RFC 1122 confirms the IP half.
- Note: the statement leaves out that a long datagram may be split into fragments on its way, so the piece on a link can be smaller than the datagram.
- Note: none of the three RFCs is obsoleted. RFC 9868, which updates RFC 768, adds options after the user data and keeps the term.

### entry "datagram": statement "datagram-3" — ✅

Text: Delivery is not guaranteed: a datagram may arrive damaged, duplicated, out of order or not at all.

- `rfc-791` §1.4
  > The
  > data may contain errors.  If the header checksum fails, the internet
  > datagram is discarded at once by the entity which detects the error.
- `rfc-791` §1.4
  > The internet protocol does not provide a reliable communication
  > facility.
- `rfc-1812` §2.2.1
  > IP datagrams may arrive at the
  > destination host damaged, duplicated, out of order, or not at all.
- `rfc-768` §Introduction
  > delivery and duplicate protection
  > are not guaranteed.  Applications requiring ordered reliable delivery of
  > streams of data should use the Transmission Control Protocol (TCP) [2].
- Note: RFC 1812 states all four outcomes. RFC 791 confirms damage and loss, and RFC 768 confirms loss, duplicates and missing order for UDP, so each outcome has a second source.
- Note: RFC 791 is the current defining standard for IP's delivery service, and RFC 768 for UDP's.
- Note: the statement leaves out that a damaged datagram is often caught by a checksum and dropped before a program sees it.
- Note: none of the three RFCs is obsoleted. RFC 6864, which updates RFC 791, still says that datagrams can be lost, reordered and duplicated.

### entry "datagram": lessons — ✅

- Note: the one tied term, Datagram in `what-is-udp`, names the same thing in the same sense. Its idea line is a shorter form of the first statement and contradicts none of the three.

## The sources

Each status was read on 2026-12-25 from the RFC Editor's info page and its RFC index.

- `rfc-1122`: Internet Standard (STD 3), not obsoleted. It is updated by nine RFCs, on type of service, MPLS and BFD, TCP, source quench and the IPv4 ID field. None changes the terminology in §1.3.3.
- `rfc-1812`: Proposed Standard, not obsoleted. It is updated by RFC 2644 (directed broadcasts) and RFC 6633 (source quench). Neither changes §2.2.1.
- `rfc-768`: Internet Standard (STD 6), not obsoleted. It is updated by RFC 9868 (UDP options). Its abstract and its passages on datagrams were read, and it still treats UDP as unreliable and connectionless.
- `rfc-791`: Internet Standard (STD 5), not obsoleted. It is updated by RFC 1349 and RFC 2474 (the type of service field) and RFC 6864 (the ID field; its passages on loss, order and duplicates were read). None changes §1.1 or §1.4.
- `rfc-9293`: Internet Standard (STD 7), not obsoleted and with no updates listed.
