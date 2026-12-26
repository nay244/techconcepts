```json fact-check
{
  "slug": "glossary/filtering",
  "base": "80f9f80bdf28ff92198e3d8bea515fcadb04b44cc162c198e74d83d469539303",
  "hash": "fd3f52af1c922f12f9137ce4b9e38c98bfed558f99a39527a99da0e7784a7ef2",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"public-address\": names": "✅",
    "entry \"public-address\": statement \"public-address-1\"": "✅",
    "entry \"public-address\": statement \"public-address-2\"": "✅"
  },
  "sources": [
    { "id": "microsoft-azure-public-ip", "current": true, "checked": "2026-12-25" },
    { "id": "nist-sp800-41r1", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-1918", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-3022", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-4787", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 7,
    "digest": "546da24188e5c48aacc15386bb5e78c683bb45db102b99eae25fd3d6232f29c0",
    "files": {
      "rfc-1918": "56c43465298772bc4d899923f1785b7b7bf8dd2c9f2f9a53422800ddc5cf9337",
      "rfc-3022": "c57fe60c46eff630d4d82eece5bf624ba3ac80f16711e7acdb44a28e01331d86",
      "microsoft-azure-public-ip": "5ad604df427893c28f103caa6d651b6b4544cb719c4c1fdb7097849176e50999",
      "rfc-4787": "5db82ec5f0d6b9b0fc0a37ce7d5b40592e4e6f41562ba8fbc55f1daa52648405",
      "nist-sp800-41r1": "3e8d6457bc4c7af73b417e71003f13c1ce1a3b38be3ab1eea9c4ad143f0cdfc6"
    }
  }
}
```

# Re-check: glossary/filtering

## Items judged

### entry "public-address": names — ✅

- Note: the one name is the term itself, "Public address". Both statements use it for the thing, and the cited sections of RFC 3022 and NIST SP 800-41r1 use the same two words for it.

### entry "public-address": statement "public-address-1" — ✅

"A public address is an IP address that is unique across the internet, assigned through an internet registry."

- `rfc-1918` §3
  > All other hosts will be public and will use globally unique address
  > space assigned by an Internet Registry.
- `rfc-3022` §Abstract
  > provide a mechanism to
  > connect a realm with private addresses to an external realm with
  > globally unique registered addresses.
- `rfc-3022` §2.1
  > Individual local
  > addresses may be statically mapped to specific global addresses to
  > ensure guaranteed access to the outside or to allow access to the
  > local host from external hosts via a fixed public address.
- Note: two separate RFCs state it. RFC 1918 gives the uniqueness and the registry outright. RFC 3022 gives the uniqueness and says the addresses are registered, which is the same fact in shorter words; its section 2.1 calls such an address public.
- Note: the statement leaves out that most people get their address from a provider, which got it from a registry. The word "through" allows for that.
- Note: currency. Neither RFC is obsoleted. RFC 1918 is updated only by RFC 6761, which is about domain names and does not touch this. RFC 3022 has no updates. The errata on both are editorial.

### entry "public-address": statement "public-address-2" — ✅

"Hosts with public addresses can reach each other across the internet; NAT lets many devices with private addresses share one public address."

- `rfc-1918` §3
  > Public hosts can communicate
  > with other hosts inside the enterprise both public and private and
  > can have IP connectivity to public hosts outside the enterprise.
- `microsoft-azure-public-ip` §Public IP addresses
  > Public IP addresses allow Internet resources to communicate inbound to Azure resources. Public IP addresses enable Azure resources to communicate to internet and public-facing Azure services.
- `rfc-4787` §3
  > NAPT allows
  > multiple internal hosts to share a single public IP address
  > simultaneously.
- `nist-sp800-41r1` §3.2
  > Typically, a NAT acts as a router that has a network with private addresses on the inside and a single
  > public address on the outside.
- Note: the first half rests on RFC 1918 and on Microsoft's page, which gives both directions, in from the internet and out to it, for a resource that has a public address. The second half rests on RFC 4787 and NIST SP 800-41r1. Each pair is two publishers.
- Note: the first half leaves out that a firewall may still block the traffic; "can" allows for it. The second half leaves out Basic NAT, which maps addresses without sharing one; RFC 4787 says the sharing kind is by far the most deployed.
- Note: currency. RFC 4787 is updated by RFC 6888 and RFC 7857 and not obsoleted. RFC 6888 describes the same sharing at a provider's scale, and RFC 7857 changes details of NAT behaviour, not this.

## Sources

All checked on 2026-12-25.

- `microsoft-azure-public-ip`: the page is live on Microsoft Learn, was updated in December 2026, and describes a current Azure product. It is Microsoft's own documentation.
- `nist-sp800-41r1`: NIST's publication page lists Revision 1 as final, with no withdrawal and no later revision; only the 2002 original is withdrawn.
- `rfc-1918`: Best Current Practice 5, not obsoleted, updated by RFC 6761.
- `rfc-3022`: Informational, not obsoleted, no updates.
- `rfc-4787`: Best Current Practice 127, not obsoleted, updated by RFC 6888 and RFC 7857.
