```json fact-check
{
  "slug": "firewalls",
  "base": "d5fe58432ebc760cdd034c44c90c53ef36b9e0caa92b6e19d24393b793009d86",
  "hash": "d666654f170a5cae695a0524e3dbfd5ed7610afc98cbf33f236c759c95c7c836",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "units[0].steps[0].deep[1] (step \"rule-evaluation\", Go deeper)": "✅"
  },
  "sources": [
    { "id": "cisco-firewall", "current": true, "checked": "2026-12-25" },
    { "id": "nist-sp800-41r1", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-791", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9293", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 4,
    "digest": "28eac1dab9288b814ae8a7c12fd9776393362dcaf035f5334555379c7a41dc5e",
    "files": {
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "nist-sp800-41r1": "3e8d6457bc4c7af73b417e71003f13c1ce1a3b38be3ab1eea9c4ad143f0cdfc6",
      "cisco-firewall": "69123cf267885d2863591fed7adbf2b4326d930277426e10015ef50a455e86b2"
    }
  }
}
```

# Re-check: firewalls

## Items judged

### units[0].steps[0].deep[1] (step "rule-evaluation", Go deeper) — ✅

Text: The firewall reads the source and destination addresses in its IP header and the destination port in its TCP header.

- `rfc-791` §3.1
  > Source Address: 32 bits
  > The source address. See section 3.2.
  > Destination Address: 32 bits
  > The destination address. See section 3.2.
- Note: RFC 791 defines the IPv4 header, with its source and destination address fields. It is the defining standard for where the addresses sit.
- `rfc-9293` §3.1
  > Destination Port: 16 bits
  > The destination port number.
- Note: RFC 9293 defines the TCP header, with its destination port field. It is the defining standard for where the port sits.
- `nist-sp800-41r1` §2.1.1
  > This provides network access control based on several pieces of information contained in a packet, including:
  > …
  > The packet’s source IP address
  > …
  > The packet’s destination address
  > …
  > Possibly some characteristics of the transport layer communications sessions, such as session source and destination ports
- `cisco-firewall` §Packet filtering firewall
  > These firewalls scrutinize each packet of data that passes through them, and then filters them based on parameters like source and destination IP addresses, port numbers, and protocol types.
- Note: The two RFCs place the fields in their headers. NIST and Cisco, two independent publishers, each say that a firewall filters on addresses and ports.
- Note: The claim is simpler than its sources. It leaves out the source port, the protocol and the interface, which a firewall can also check. NIST treats port checks as something a basic packet filter may do; Cisco lists them plainly, and the rule in this step names a port, so the claim holds here.
- Note: In its place, the word "its" points to the SYN packet named in the statement just before, and that packet has both headers. The order reads correctly.
- Note: All four sources are current. The RFCs that update RFC 791 change the type-of-service and identification fields, not the addresses.

## Sources

- `cisco-firewall`: the page is live on Cisco's own site and describes current practice. Checked 2026-12-25.
- `nist-sp800-41r1`: NIST's publication page lists Revision 1 as final, with no withdrawal and no newer revision; only the original 2002 edition is withdrawn. Checked 2026-12-25.
- `rfc-791`: the RFC Editor lists it as an Internet Standard, not obsoleted. It is updated by RFC 1349, RFC 2474 and RFC 6864, none of which moves or redefines the address fields. Checked 2026-12-25.
- `rfc-9293`: the RFC Editor lists it as an Internet Standard, neither obsoleted nor updated. Checked 2026-12-25.
