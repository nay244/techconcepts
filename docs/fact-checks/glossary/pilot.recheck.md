```json fact-check
{
  "slug": "glossary/pilot",
  "base": "37e6cb9b69fb73bb9e40b074e14b6bd4e4b56e7dba5b4a7119c98c3b4b7b8edd",
  "hash": "a15db07fc35e5329b5604ab3461edb2e3564a9b64ff4a9a53c84ff61ceb4dabf",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"ip-address\": names": "✅",
    "entry \"ip-address\": statement \"ip-address-1\"": "✅",
    "entry \"ip-address\": statement \"ip-address-2\"": "✅",
    "entry \"ip-address\": statement \"ip-address-3\"": "✅",
    "entry \"ip-address\": lessons": "✅"
  },
  "sources": [
    { "id": "microsoft-tcpip-subnetting", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-1918", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-791", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-8200", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 10,
    "digest": "81ae6b00ef3b70a78170f1bb5e2166dbe892670786fa159b3289c10a1fe53d2f",
    "files": {
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "microsoft-tcpip-subnetting": "5e1698ee44b04d507ec13a5926e35486aadf7c274d2273e8d7e6647169ba2f6e",
      "rfc-8200": "371ae3f133d562db5d6385e6def4ca9914c4f831be228ea7779fd28799c2f490",
      "rfc-1918": "56c43465298772bc4d899923f1785b7b7bf8dd2c9f2f9a53422800ddc5cf9337"
    }
  }
}
```

# Re-check: glossary/pilot

## Items judged

### entry "ip-address": names — ✅

- Note: the one name shown is the term itself. The Microsoft page cited by statements 1 and 3 uses it for this thing, and so does RFC 1918 §3, cited by statement 3.

### entry "ip-address": statement "ip-address-1" — ✅

Claim: An IP address is the number the Internet Protocol uses to say where a device is on a network, so packets can be delivered to it.

- `rfc-791` §2.3
  > The datagrams are routed from one
  > internet module to another through individual networks based on the
  > interpretation of an internet address. Thus, one important mechanism
  > of the internet protocol is the internet address.
- `rfc-791` §2.3
  > An address indicates where it is.
- `rfc-791` §1.4
  > The internet modules use the addresses carried in the internet header
  > to transmit internet datagrams toward their destinations.
- `microsoft-tcpip-subnetting` §IP addresses: Networks and hosts
  > An IP address is a 32-bit number. It uniquely identifies a host (computer or other device, such as a printer or router) on a TCP/IP network.
- Note: RFC 791 is the defining standard for the Internet Protocol (version 4) and for the internet address, its format and its use in delivery. The Microsoft page independently gives the number and the device it identifies.
- Note: the claim says packets where the RFC says datagrams, and does not give the length of the number, which differs between IPv4 and IPv6.
- Note: RFC 791 is an Internet Standard and is not obsoleted. Its updates (RFC 1349, 2474 and 6864) change the type of service and identification fields, not addressing.

### entry "ip-address": statement "ip-address-2" — ✅

Claim: It is given to a network connection, so a device with several connections has several addresses.

- `rfc-8200` §2
  > interface a node's attachment to a link.
- `rfc-8200` §2
  > address an IPv6-layer identifier for an interface or a set of
  > interfaces.
- `rfc-791` §2.3
  > Some hosts will also have several physical
  > interfaces (multi-homing).
- `rfc-791` §2.3
  > provision must be made for a host to have several physical
  > interfaces to the network with each having several logical internet
  > addresses.
- Note: RFC 8200 is the defining standard for IPv6 and defines its terms interface and address. RFC 791 is the defining standard for IPv4 and its addressing, including hosts with more than one interface.
- Note: "network connection" is the everyday wording for an interface, a device's attachment to a link. The claim leaves out that one interface can hold several addresses, and that one address can be shared by a set of interfaces.
- Note: RFC 8200 is an Internet Standard and is not obsoleted. Its update, RFC 9673, changes only how Hop-by-Hop options are processed.

### entry "ip-address": statement "ip-address-3" — ✅

Claim: It is unique within its own network; private addresses are reused on other networks.

- `microsoft-tcpip-subnetting` §IP addresses: Networks and hosts
  > It uniquely identifies a host (computer or other device, such as a printer or router) on a TCP/IP network.
- `rfc-1918` §3
  > The address space can thus be used
  > by many enterprises. Addresses within this private address space will
  > only be unique within the enterprise
- Note: RFC 1918 is the defining document for private address space: the three reserved blocks and the scope in which an address from them is unique.
- Note: the claim says network where the RFC says enterprise. It leaves out that public addresses are unique across the whole Internet, which it does not deny: it names only private addresses as reused. It also leaves out an address deliberately shared by several interfaces.
- Note: RFC 1918 is a Best Current Practice and is not obsoleted. Its update, RFC 6761, adds rules for reverse-lookup domain names and does not change the addresses.

### entry "ip-address": lessons — ✅

- Note: all four lesson terms name the same thing, the number that locates a device for delivery. None of the idea lines contradicts the definition. The two DHCP lines describe one laptop with one address, which fits a device with one connection.

## Sources

- `microsoft-tcpip-subnetting`: live on Microsoft Learn, dated February 2026, and applies to supported versions of Windows. No archive or retirement notice on the page. Checked 2026-12-25.
- `rfc-1918`: the RFC Editor lists it as a Best Current Practice, not obsoleted, updated by RFC 6761. Checked 2026-12-25.
- `rfc-791`: the RFC Editor lists it as an Internet Standard, not obsoleted, updated by RFC 1349, RFC 2474 and RFC 6864. Checked 2026-12-25.
- `rfc-8200`: the RFC Editor lists it as an Internet Standard, not obsoleted, updated by RFC 9673. Checked 2026-12-25.
