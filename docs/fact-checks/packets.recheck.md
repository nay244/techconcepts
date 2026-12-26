```json fact-check
{
  "slug": "packets",
  "base": "bce4c8cff1bd68f7e3ba28b9617c88bfd0d3fbe7b8fce7d18adc903d7a48be65",
  "hash": "fd5371543ad2df61204ee1e6e1d936358891c47e7764af2d4cfec86dc6cdf3a1",
  "checked": "2026-12-26",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].overview.hookBacking (the Overview hook)": "✅",
    "units[0].steps[0] (step \"segmentation\")": "✅",
    "units[0].steps[0].facts[1] (step \"segmentation\", fact \"Largest packet\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "⚠️",
    "units[0].learn.facts[0] (\"fact-mtu\")": "⚠️",
    "units[0].practice[0].prompt (question \"who-cuts\")": "✅",
    "units[0].practice[1].prompt (question \"early-pieces\")": "✅"
  },
  "sources": [
    { "id": "microsoft-azure-tcpip-tuning", "current": true, "checked": "2026-12-26" },
    { "id": "nist-sp800-77r1", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1122", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1191", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-8900", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-894", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9293", "current": true, "checked": "2026-12-26" }
  ],
  "quotes": {
    "checked": "2026-12-26",
    "count": 10,
    "digest": "611390db70932f478543b21aacf03aceff9dc2cf32dd09e53fe67639af6a5c78",
    "files": {
      "rfc-8900": "92bb51d4cb7532468b6ae203df0f74d3f1ebb1fa5a416d3963c050c5a0b67856",
      "rfc-894": "be88b9301e53f986aca3a0e55e488d1d79bae3f88fe3f257640397bc089e7035",
      "microsoft-azure-tcpip-tuning": "d5595c814cbdb7f5a80e8df72c7c4618d748fe7c1f32df6a2f1174c2ce1c009c",
      "nist-sp800-77r1": "2343fd37c8cf23a8bfb594b481a867298f4177adf3146228bd365d2b9affe30e",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-1191": "3de7c2cb99832c6d1929f9f918172865831848f77e8ab585488125581afa6b68",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f"
    }
  }
}
```

# Re-check: packets

## The items judged

### title — ✅

"Packets"

- Note: it names the subject of the Learn parts and claims nothing more.

### units[0].name — ✅

"Packets"

- Note: it names the subject of the Learn parts and claims nothing more.

### units[0].overview.hookBacking (the Overview hook) — ✅

"A file too big for one packet can’t cross a network in one go. TCP cuts it into pieces, and each goes in a packet with a header that says where it’s from and where it’s going. Each packet travels on its own, so the pieces don’t always arrive in the order they were sent. Watch a page arrive in four pieces, two of them early, and get put back in order."

- Note: the first sentence repeats "why-1"; the cutting, the header and travelling alone repeat "lead-1"; arriving out of order repeats "fact-out-of-order"; the reordering repeats "fact-back-in-order". It gives no size, so it does not lean on the figure in "why-1".
- Note: the four pieces and the two early ones describe this lesson's own example, and the steps show the same thing (pieces 3 and 4 before piece 2).

### units[0].steps[0] (step "segmentation") — ✅

"Your browser asks example.net for its home page, a file of 5,840 bytes. That’s too big for one packet: on most links, a packet can be at most 1,500 bytes, the link’s MTU. So the server’s TCP cuts the file’s bytes into pieces called segments, each up to 1,460 bytes of data. This file makes four. A bigger file just makes more."

- Note: the 1,500 bytes on most links repeats "fact-mtu" and "why-1"; the MTU's meaning repeats "term-mtu"; TCP cutting repeats "fact-who-cuts"; 1,460 bytes repeats "fact-piece-size".
- Note: the site's name and the file's size are example data. 5,840 divided by 1,460 is exactly four, and more bytes make more pieces by the same sum.
- Note: it speaks of most links and does not name Ethernet, so it does not repeat the part of "fact-mtu" that is marked down below.

### units[0].steps[0].facts[1] (step "segmentation", fact "Largest packet") — ✅

"Largest packet: 1,500 bytes on most links"

- Note: it repeats the "most networks" half of "fact-mtu", with links for networks, and adds nothing. It sits in place, between the file's size and the size of each piece.

### units[0].learn.why[0] ("why-1") — ⚠️

"A link carries packets only up to its MTU, 1,500 bytes on Ethernet and on most networks, so anything bigger goes in pieces. TCP sizes its pieces to fit."

- `rfc-8900` §2.1
  > Each link is constrained by the number of octets that it can convey
  > in a single IP packet. This constraint is called the link Maximum
  > Transmission Unit (MTU).
- `rfc-894` §Frame Format
  > the maximum length of an IP datagram
  > sent over an Ethernet is 1500 octets.
- `microsoft-azure-tcpip-tuning` §MTU
  > The default MTU used on Azure VMs, and the default setting on most network devices globally, is 1,500 bytes.
- `nist-sp800-77r1` §9.1.2
  > The internet in general uses a maximum MTU size of 1500
  > bytes.
- `rfc-9293` §3.7
  > Avoiding sending a TCP segment that would result in an IP datagram
  > larger than the smallest MTU along an IP network path
- `rfc-1191` §1
  > When one IP host has a large amount of data to send to another host,
  > the data is transmitted as a series of IP datagrams. It is usually
  > preferable that these datagrams be of the largest size that does not
  > require fragmentation anywhere along the path
- Note: what is wrong: only one citation, RFC 894, states the 1,500 bytes for Ethernet, and it is not marked as a defining standard. The Microsoft and NIST passages speak of network devices and of the internet in general, and neither cited section names Ethernet. The half-claim is true, but it is not confirmed as the rules ask.
- Note: what would confirm it: RFC 1122 §2.3.3 and NIST SP 800-77r1 §3.5 each give Ethernet's MTU as 1,500 in so many words, and neither section is cited here. Marking RFC 894 as the defining standard would also do, since it is the current standard for carrying IP packets over Ethernet.
- Note: the rest holds. A link's limit is stated by RFC 8900. The 1,500 bytes on most networks is stated by Microsoft and by NIST, two independent publishers. Bigger data going in pieces is stated by RFC 1191 and RFC 9293.
- Note: RFC 9293 is the current standard that defines TCP, and §3.7 defines segmentation and what sets a segment's size, so its marker is right for the second sentence.
- Note: it leaves out links set to a larger MTU (jumbo frames) and the smaller limits of tunnels. Microsoft's page also describes the MTU as a frame's size, but its own sums treat 1,500 as the packet's size, as the lesson does.
- Note: the sentence before the quoted RFC 894 words has a slip (minimum for maximum) that a verified erratum corrects. The quoted words are right as they stand.
- Note: none of the five RFCs and publications here is obsoleted or withdrawn, and Microsoft's page is live. Checked 2026-12-26.

### units[0].learn.facts[0] ("fact-mtu") — ⚠️

"Largest packet (MTU): 1,500 bytes on Ethernet and on most networks"

- `rfc-894` §Frame Format
  > the maximum length of an IP datagram
  > sent over an Ethernet is 1500 octets.
- `microsoft-azure-tcpip-tuning` §MTU
  > The default MTU used on Azure VMs, and the default setting on most network devices globally, is 1,500 bytes.
- `nist-sp800-77r1` §9.1.2
  > The internet in general uses a maximum MTU size of 1500
  > bytes.
- `rfc-1122` §1.3.3
  > The maximum transmission unit, i.e., the size of the
  > largest packet that can be transmitted.
- Note: what is wrong: as in "why-1", only RFC 894 states the 1,500 bytes for Ethernet, and it is not marked as a defining standard. The cited section of RFC 1122 says what an MTU is and gives no figure; the Microsoft and NIST sections do not name Ethernet.
- Note: what would confirm it: citing RFC 1122 §2.3.3 or NIST SP 800-77r1 §3.5, which both give the figure for Ethernet, or marking RFC 894 as the defining standard for IP packets over Ethernet.
- Note: the rest holds. The label's meaning is RFC 1122's, and the 1,500 bytes on most networks is stated by Microsoft and by NIST, two independent publishers.
- Note: it leaves out links set to a larger or smaller MTU.
- Note: RFC 1122 is an Internet Standard, updated but not obsoleted, and none of its updates changes what an MTU is for a link. RFC 894 is an Internet Standard with no updates. Checked 2026-12-26.

### units[0].practice[0].prompt (question "who-cuts") — ✅

"Your browser downloads a 5,840-byte page from a web server. What cuts it into pieces that fit in packets?"

- Note: the premise is true to the Learn parts: the page is bigger than one packet on most networks, so it is cut, and "fact-who-cuts" says what cuts it. The size is the lesson's example.

### units[0].practice[1].prompt (question "early-pieces") — ✅

"Pieces 3 and 4 of a page reach your laptop before piece 2. What happens?"

- Note: the premise can happen, by "fact-out-of-order", and it is the case the lesson shows. "fact-back-in-order" answers it.

## The sources

- `microsoft-azure-tcpip-tuning`: Microsoft's own documentation, live, about a current product, last updated in November 2026. Checked 2026-12-26.
- `nist-sp800-77r1`: NIST lists Revision 1 (June 2020) as final and as the current document. A search of NIST's sites found no later revision. Checked 2026-12-26.
- `rfc-1122`: Internet Standard, not obsoleted. Updated by RFCs 1349, 4379, 5884, 6093, 6298, 6633, 6864, 8029 and 9293. Checked 2026-12-26.
- `rfc-1191`: Draft Standard, not obsoleted and not updated. Checked 2026-12-26.
- `rfc-8900`: Best Current Practice, not obsoleted and not updated. Checked 2026-12-26.
- `rfc-894`: Internet Standard, not obsoleted and not updated. Two verified errata correct one word that is not quoted here. Checked 2026-12-26.
- `rfc-9293`: Internet Standard, not obsoleted and not updated. Checked 2026-12-26.
