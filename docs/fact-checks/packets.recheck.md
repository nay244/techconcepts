```json fact-check
{
  "slug": "packets",
  "base": "bce4c8cff1bd68f7e3ba28b9617c88bfd0d3fbe7b8fce7d18adc903d7a48be65",
  "hash": "0da9e771a29c09310da8edfdc050fa735e282443bf7899757f6192bf03f9ec89",
  "checked": "2026-12-26",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].overview.hookBacking (the Overview hook)": "✅",
    "units[0].steps[0] (step \"segmentation\")": "✅",
    "units[0].steps[0].facts[1] (step \"segmentation\", fact \"Largest packet\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.facts[0] (\"fact-mtu\")": "✅",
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
    "count": 12,
    "digest": "a0980339983b0a9a1e26cf9d7903122b87850814fda829992aff5fadb60b2009",
    "files": {
      "rfc-8900": "92bb51d4cb7532468b6ae203df0f74d3f1ebb1fa5a416d3963c050c5a0b67856",
      "rfc-894": "be88b9301e53f986aca3a0e55e488d1d79bae3f88fe3f257640397bc089e7035",
      "nist-sp800-77r1": "2343fd37c8cf23a8bfb594b481a867298f4177adf3146228bd365d2b9affe30e",
      "microsoft-azure-tcpip-tuning": "d5595c814cbdb7f5a80e8df72c7c4618d748fe7c1f32df6a2f1174c2ce1c009c",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-1191": "3de7c2cb99832c6d1929f9f918172865831848f77e8ab585488125581afa6b68",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f"
    }
  }
}
```

# Packets: targeted re-check

## Claims

### units[0].learn.why[0] ("why-1") — ✅

Text: A link carries packets only up to its MTU, 1,500 bytes on Ethernet and on most networks, so anything bigger goes in pieces. TCP sizes its pieces to fit.

- `rfc-8900` §2.1
  > Each link is constrained by the number of octets that it can convey
  > in a single IP packet.  This constraint is called the link Maximum
  > Transmission Unit (MTU).
- `rfc-894` §Frame Format
  > thus the maximum length of an IP datagram
  > sent over an Ethernet is 1500 octets.
- `nist-sp800-77r1` §3.5
  > IKE packets can be larger than the common ethernet MTU of 1500 bytes.
- `microsoft-azure-tcpip-tuning` §MTU
  > The maximum transmission unit (MTU) is the largest size frame (packet plus network access headers) specified in bytes that can be sent over a network interface.
  > … The default MTU used on Azure VMs, and the default setting on most network devices globally, is 1,500 bytes.
- `nist-sp800-77r1` §9.1.2
  > The internet in general uses a maximum MTU size of 1500
  > bytes.
- `rfc-9293` §3.7
  > The term "segmentation" refers to the activity TCP performs when
  > ingesting a stream of bytes from a sending application and
  > packetizing that stream of bytes into TCP segments.
  > … Avoiding sending a TCP segment that would result in an IP datagram
  > larger than the smallest MTU along an IP network path because this
  > results in either packet loss or packet fragmentation.
- `rfc-1191` §1
  > When one IP host has a large amount of data to send to another host,
  > the data is transmitted as a series of IP datagrams.  It is usually
  > preferable that these datagrams be of the largest size that does not
  > require fragmentation anywhere along the path from the source to the
  > destination.
- Note: The limit a link puts on a packet is stated by RFC 8900 and, for a network interface, by Microsoft.
- Note: 1,500 bytes on Ethernet is stated by RFC 894 and, separately, by NIST in 3.5. These are two documents from two publishers.
- Note: 1,500 bytes on most networks is stated by Microsoft (the usual default on network equipment worldwide) and by NIST in 9.1.2 (the general value on the internet). These are two publishers, and neither rests on the other. The lesson says networks where Microsoft says devices, which is a beginner's wording of the same fact.
- Note: Data too big for one packet going in several is stated by RFC 1191 and RFC 9293. The claim leaves out that a finished packet that is too big for a later link may be dropped rather than split; its data still ends up going in smaller pieces, so a beginner is not misled.
- Note: RFC 9293 is the defining standard for TCP, and 3.7 defines how TCP cuts the byte stream into segments and what limits their size. The marker is right. The claim leaves out the other things that influence a segment's size.
- Note: Left out as rarer cases: Ethernet set up for larger frames, and links with a smaller limit, such as tunnels.
- Note: RFC 8900 (BCP 230), RFC 894 (STD 41), RFC 9293 (STD 7) and RFC 1191 are not obsoleted, and the RFC Editor lists no updates to any of them. SP 800-77 Rev. 1 is not withdrawn or superseded. The Microsoft page is live product documentation.

### units[0].learn.facts[0] ("fact-mtu") — ✅

Text: Largest packet (MTU): 1,500 bytes on Ethernet and on most networks

- `rfc-894` §Frame Format
  > thus the maximum length of an IP datagram
  > sent over an Ethernet is 1500 octets.
- `nist-sp800-77r1` §3.5
  > IKE packets can be larger than the common ethernet MTU of 1500 bytes.
- `microsoft-azure-tcpip-tuning` §MTU
  > The default MTU used on Azure VMs, and the default setting on most network devices globally, is 1,500 bytes.
- `nist-sp800-77r1` §9.1.2
  > The internet in general uses a maximum MTU size of 1500
  > bytes. To avoid the possibility that any router on the internet might not support packets
  > larger than 1500 bytes
- `rfc-1122` §1.3.3
  > The maximum transmission unit, i.e., the size of the
  > largest packet that can be transmitted.
- Note: The Ethernet half rests on RFC 894 and NIST 3.5. The most-networks half rests on Microsoft and NIST 9.1.2. Each half has two independent publishers.
- Note: The label's meaning, that the MTU is the size of the largest packet, is stated by RFC 1122, and NIST 9.1.2 uses the term in the same way. Microsoft's own definition speaks of a frame with its headers, but the same page's worked figures (a 1,500-byte packet, and 1,460 bytes of data once two 20-byte headers are taken off) treat the MTU as the size of the IP packet, so it does not contradict the claim in substance.
- Note: Left out as rarer cases: Ethernet set up for larger frames, and the slightly smaller value RFC 1122 gives for IEEE 802.3 encapsulation.
- Note: RFC 1122 (STD 3) is updated by nine later RFCs and not obsoleted. By the RFC Editor's list they cover type of service, MPLS, TCP, the retransmission timer, source quench and the IPv4 ID field; RFC 9293, read in this run, uses the MTU in the same sense. RFC 894 is STD 41 and not obsoleted. SP 800-77 Rev. 1 and the Microsoft page are current.

## Traced and unbacked items

### title — ✅

- Note: The title names the subject of every Learn part and claims nothing more.

### units[0].name — ✅

- Note: The unit's name is the same word as the title, and claims nothing beyond the Learn parts.

### units[0].overview.hookBacking (the Overview hook) — ✅

- Note: The size limit traces to why-1. The cutting by TCP, the header with both addresses and each packet travelling on its own trace to lead-1. Pieces arriving out of the order sent traces to fact-out-of-order, and putting them back to lead-1 and fact-back-in-order. The four pieces, two of them early, describe the example the steps show (pieces 3 and 4 ahead of piece 2), and agree with it.

### units[0].steps[0] (step "segmentation") — ✅

- Note: The limit and its name trace to term-mtu, fact-mtu and why-1; the step's looser wording about most links says no more than they do. TCP on the server cutting the file traces to fact-who-cuts and pattern, and the 1,460 bytes to fact-piece-size. The file's name and size are example data, and 5,840 divided by 1,460 is exactly four. A bigger file making more pieces follows from the same parts. The step comes first in the list, before the headers are added, which is the order the pattern gives.

### units[0].steps[0].facts[1] (step "segmentation", fact "Largest packet") — ✅

- Note: The value and its scope repeat fact-mtu, and agree with the step's own narrative. It names only the general case and leaves out Ethernet by name, which adds nothing.

### units[0].practice[0].prompt (question "who-cuts") — ✅

- Note: The premise is true: 5,840 bytes is more than one packet holds on a 1,500-byte link, and something does cut it into pieces that fit (lead-1, why-1, fact-who-cuts).

### units[0].practice[1].prompt (question "early-pieces") — ✅

- Note: The premise is true: later pieces can arrive before an earlier one (fact-out-of-order, fact-ip-promises), and what happens next is covered by fact-back-in-order.

## Sources

- `microsoft-azure-tcpip-tuning`: fetched from learn.microsoft.com, live, with a last update of 2026-11-18 in its metadata and no archive or retirement notice. It is Azure product documentation, not a blog or a forum page. Current, 2026-12-26.
- `nist-sp800-77r1`: PDF fetched from nvlpubs.nist.gov and read at PDF pages 47 and 114. The CSRC page lists it as the final Rev. 1 of June 2020, which replaced the 2005 edition, with no withdrawal and no newer revision. Current, 2026-12-26.
- `rfc-1122`: RFC Editor index and info page: Internet Standard, STD 3, updated and not obsoleted. Current, 2026-12-26.
- `rfc-1191`: RFC Editor index and info page: Draft Standard, not obsoleted and not updated. Current, 2026-12-26.
- `rfc-8900`: RFC Editor index and info page: Best Current Practice, BCP 230, not obsoleted and not updated. Current, 2026-12-26.
- `rfc-894`: RFC Editor info page: Internet Standard, STD 41, not obsoleted and not updated. Current, 2026-12-26.
- `rfc-9293`: RFC Editor index and info page: Internet Standard, STD 7, not obsoleted and not updated. Current, 2026-12-26.
