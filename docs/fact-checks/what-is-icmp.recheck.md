```json fact-check
{
  "slug": "what-is-icmp",
  "base": "15c8a53c3beb104c09bec0136f38dd245277458ac00dfd2fca6001370a2e7ec0",
  "hash": "4427cba023a7a178eb319f271558e1779378a9824a29c55da4397a0e1a1da10c",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].learn.deep[2] (\"deep-firewalls\", Learn's Go deeper)": "✅",
    "units[0].practice[0].prompt (question \"traceroute\")": "✅",
    "units[0].practice[1].prompt (question \"no-reply\")": "✅"
  },
  "sources": [
    { "id": "paloalto-icmp", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-2923", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-4890", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9099", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 6,
    "digest": "f0343982d3a2339be094902926c10f109e34fa38545dc6a9f37f50c1bc5ef9f4",
    "files": {
      "rfc-4890": "d95ca8bd14a0a7e139e77d3b29c430b65ff1360c013e3f02185dfbc1d636e7b9",
      "rfc-9099": "6deca72e1902172b598a9897ea6952c85cba26264e84faed4e75614e7f130254",
      "rfc-2923": "d71f88438b257d0f735276427afe0fcfa3084d19c9fc1d22036a5bc0d04a19f4",
      "paloalto-icmp": "3a4c50217762d65fd1ff79b40ffc89cd2dd3e78ae0c17be0fbc0d8490771f61b"
    }
  }
}
```

# Re-check: what-is-icmp

## The items judged

### title — ✅

"ICMP"

- Note: It names the topic and claims nothing beyond the Learn parts.

### units[0].name — ✅

"ICMP"

- Note: It names the topic and claims nothing beyond the Learn parts.

### units[0].learn.deep[2] ("deep-firewalls", Learn's Go deeper) — ✅

"ICMP can be used to map a network, and firewalls can limit it."

- `rfc-4890` §3.2
  > A major security consideration is preventing attackers from probing
  > the site to determine the topology and identify hosts that might be
  > vulnerable to attack.  Carefully crafted but, often, malformed
  > messages can be used to provoke ICMPv6 responses from hosts thereby
  > informing attackers of potential targets for future attacks.
- `rfc-9099` §2.1.4
  > even a simple traceroute will expose most of the
  > routers on a path.
- `rfc-4890` §3
  > The most common way
  > of doing this is to establish strict filtering policies in site
  > firewalls to limit the unauthenticated ICMPv6 messages that can pass
  > between the site and the wider Internet.
- `rfc-2923` §3
  > ICMP black holes
  > are often caused by over-zealous security administrators who block
  > all ICMP messages.
- `paloalto-icmp` §ICMP
  > Network utilities such as traceroute and ping are implemented by using various ICMP messages.
- `paloalto-icmp` §ICMP
  > For ICMP, you can drop certain types of packets or suppress the sending of certain packets.
- Note: The first half, mapping, is confirmed by RFC 4890 (probing a site for its layout and its hosts) and RFC 9099 (traceroute shows the routers on a path). The Palo Alto page ties traceroute to ICMP, as the lesson itself does.
- Note: The second half, limiting, is confirmed by RFC 4890 and the Palo Alto page, which are independent. RFC 2923 adds that administrators do block ICMP, but its section does not name firewalls.
- Note: The sentence is looser than its sources in one way. RFC 4890 and RFC 9099 are about IPv6, and the claim says ICMP in general. RFC 4890 §3.2 says probing works better still on IPv4, and the Palo Alto page covers ICMPv4 and ICMPv6 alike, so it holds for both.
- Note: The two halves are joined by "and": the sentence gives no cause, and none is needed from the sources. It leaves out that blocking all ICMP does harm.
- Note: In its place, after the types and the ports and before IPv6, it is in order and contradicts nothing around it.
- Note: None of the three RFCs is obsoleted or updated. The Palo Alto page is live and covers current PAN-OS releases.

### units[0].practice[0].prompt (question "traceroute") — ✅

"How does traceroute find each router on the way?"

- Note: The premise, that traceroute lists the routers on the way, is stated by the Learn parts "term-traceroute" and "fact-traceroute". It leaves out that a router may stay silent, which is the exception.

### units[0].practice[1].prompt (question "no-reply") — ✅

"A ping gets no reply. What can you be sure of?"

- Note: The premise is an ordinary event, and the Learn parts "term-loss" and "deep-firewalls" allow for it. The prompt asserts nothing about the cause.

## The sources

- `paloalto-icmp`: fetched from docs.paloaltonetworks.com, live, last updated 17 December 2026, for current PAN-OS releases. It is the vendor's own documentation. Current, checked 2026-12-25.
- `rfc-2923`: Informational. The RFC Editor lists nothing that obsoletes or updates it. Current, checked 2026-12-25.
- `rfc-4890`: Informational. The RFC Editor lists nothing that obsoletes or updates it. Its listed errata are against Section 1 and Appendix B, not the cited sections. Current, checked 2026-12-25.
- `rfc-9099`: Informational. The RFC Editor lists nothing that obsoletes or updates it. Current, checked 2026-12-25.
