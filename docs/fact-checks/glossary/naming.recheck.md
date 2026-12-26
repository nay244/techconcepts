```json fact-check
{
  "slug": "glossary/naming",
  "base": "69a6e881f0a223ad9179cbf0f3c6e6845f6c04df40b65d02527bf2cd1d884dac",
  "hash": "1dfea7ab8240cd1d919d89b0c868fb7ff8b132377695b1758806d7ca03c1ccbc",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"root-server\": names": "✅",
    "entry \"root-server\": statement \"root-server-1\"": "✅",
    "entry \"root-server\": statement \"root-server-2\"": "✅",
    "entry \"root-server\": statement \"root-server-3\"": "✅",
    "entry \"root-server\": lessons": "✅",
    "entry \"top-level-domain\": names": "✅",
    "entry \"top-level-domain\": statement \"top-level-domain-1\"": "✅",
    "entry \"top-level-domain\": statement \"top-level-domain-2\"": "✅",
    "entry \"top-level-domain\": statement \"top-level-domain-3\"": "✅",
    "entry \"top-level-domain\": lessons": "✅"
  },
  "sources": [
    { "id": "iana-root-db", "current": true, "checked": "2026-12-25" },
    { "id": "iana-root-db-app", "current": true, "checked": "2026-12-25" },
    { "id": "iana-root-servers", "current": true, "checked": "2026-12-25" },
    { "id": "iana-root-zone", "current": true, "checked": "2026-12-25" },
    { "id": "iana-root-zone-file", "current": true, "checked": "2026-12-25" },
    { "id": "icann-rssac-faq", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-1034", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-7720", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9499", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 24,
    "digest": "543826127ec651e3638a542736a264567ec6d6a95ea7d7ac0cac0e717435334f",
    "files": {
      "rfc-7720": "4257c69cb6eb49e92819d9f44b5456c3ec702aa737c5256cc9c9cf3ad89c48fd",
      "iana-root-servers": "3f0445d2cf048982a3907c351c35df47e7984142571978d6710bf43032e7e65b",
      "iana-root-zone": "10a33ff6e410eb2b2a967c1ea7fe4c33065f5049af1f7901246669848af9c907",
      "rfc-1034": "d6b10a71441df879cc2817d23f2dad120c8a5f87e74eba1e4ed4b743a76a891a",
      "rfc-9499": "270b62df854911dddd246f6c081952106897983a5e02dfe8b3819d72843d9ab1",
      "iana-root-zone-file": "ce727eb1d533076334c4f21c6f460353fc87a4fb2f5ea13400512a4da51f4eb7",
      "icann-rssac-faq": "d51c6e1306ffb254b5d5979303aff6aa0e43bb5e4ce726f8ef552f6da7f81d8c",
      "iana-root-db-app": "e1d93525af573bcacd43d351850c6b3521a2d542c2b569e5a6e36cbc131a625d",
      "iana-root-db": "ca6888dd976233d6db84de127f0494f2f13ff3cded3dc3e5c07731ebd35a72e9"
    }
  }
}
```

# Re-check: glossary/naming

### entry "root-server": names — ✅

- Note: The only name is the term itself. The IANA page and RFC 7720, both cited by statement 1, use it for this thing.

### entry "root-server": statement "root-server-1" — ✅

Text: A root server is an authoritative name server for the DNS root zone, the top of the naming tree.

- `rfc-7720` §1
  > The root servers are authoritative servers of the unique [RFC2826]
  > root zone (".") [ROOTZONE].
- `iana-root-servers` §Root Name Servers
  > The authoritative name servers that serve the DNS root zone, often known simply as the “root servers”
- `iana-root-zone` §Root Zone Management
  > The Domain Name System (DNS) root zone is the highest-level of the naming hierarchy
- `rfc-1034` §3.1
  > The domain name space is a tree structure.
  > …
  > The domain name of a node is the list of the labels on the path from the
  > node to the root of the tree.  By convention, the labels that compose a
  > domain name are printed or read left to right, from the most specific
  > (lowest, farthest from the root) to the least specific (highest, closest
  > to the root).
- Note: What a root server is rests on two independent documents, RFC 7720 and IANA's page. RFC 1034 §3.1 is the document that defines the domain name space as a tree with the root at its highest point, and IANA's root zone page says the same of the zone.
- Note: RFC 7720 (BCP 40) is neither obsoleted nor updated. RFC 1034 (STD 13) is not obsoleted, and none of its updates changes the shape of the tree.

### entry "root-server": statement "root-server-2" — ✅

Text: The root zone mainly lists each top-level domain’s name servers, so a root server points a resolver to a TLD’s servers.

- `iana-root-zone` §Root Zone Management
  > principally composed of delegations of top-level domains
- `rfc-9499` §7
  > Delegation happens
  > when an NS RRset is added in the parent zone for the child origin.
- `iana-root-zone-file` §The app. NS records
  > app. 172800 IN NS ns-tld1.charlestonroadregistry.com.
- `rfc-1034` §5.3.3
  > if the response contains a better delegation to other
  > servers, cache the delegation information, and go to
  > step 2.
- `rfc-1034` §4.3.2
  > If a match would take us out of the authoritative data,
  > we have a referral.  This happens when we encounter a
  > node with NS RRs marking cuts along the bottom of a
  > zone.
  > …
  > Copy the NS RRs for the subzone into the authority
  > section of the reply.
- Note: The root zone file is the root zone itself, so it defines what the zone holds: name server records for .app, .com, .jp and the other delegated TLDs. RFC 1034 defines both halves of the pointing: the server's referral (§4.3.2) and the resolver's use of it (§5.3.3).
- Note: It leaves out the rest of the zone: the addresses of those name servers, the DNSSEC records and the zone's own records. It also leaves out that a resolver often already has a TLD's servers cached.
- Note: The zone file fetched has serial 2026122501, today's. RFC 9471 rewrites the referral step of RFC 1034 §4.3.2, but only about the added addresses; the name server records are still copied into the reply. RFC 2181 §6 agrees that the parent's name server records mark the cut. RFC 9499 (BCP 219) is neither obsoleted nor updated.

### entry "root-server": statement "root-server-3" — ✅

Text: There are 13 root server names, a.root-servers.net to m.root-servers.net, together run as many copies around the world.

- `iana-root-zone-file` §The root zone’s NS records
  > . 518400 IN NS a.root-servers.net.
  > …
  > . 518400 IN NS m.root-servers.net.
- `iana-root-servers` §Root Name Servers
  > are a network of hundreds of servers in many countries around the world. They are configured in the DNS root zone as 13 named authorities
- `icann-rssac-faq` §1.1
  > Anycast allows each operator to provide the service from multiple distinct instances. While today there remain 13 RSIs, there are in fact more than 1500 anycast instances in operation throughout the world.
- Note: The root zone's own name server records define the set of names. The file has exactly 13, one for each letter from a to m.
- Note: The many copies are stated by IANA's page and by the FAQ of ICANN's root server advisory committee. They are different documents by different authors on different sites. IANA's functions are run by an ICANN affiliate, so I weighed whether they count as one publisher; the committee is made up of root server operators and specialists, and its count is its own.
- Note: It leaves out how the copies share a name (anycast) and how many there are. Both pages are live.

### entry "root-server": lessons — ✅

- Note: `term-root` names the same thing, a server at the top of DNS. Its idea, that the server knows each ending's servers, is a plainer form of statement 2.

### entry "top-level-domain": names — ✅

- Note: RFC 9499 §2, cited by all three statements, gives both the full name and the short form TLD for this thing.

### entry "top-level-domain": statement "top-level-domain-1" — ✅

Text: A top-level domain (TLD) is a domain one level below the root, such as .com, .jp or .app: the last part of a name like example.com.

- `rfc-9499` §2
  > the root or Top-Level Domain (TLD) label in the
  > ordered list is rightmost
  > …
  > Top-Level Domain (TLD):  A Top-Level Domain is a zone that is one
  > layer below the root, such as "com" or "jp".
- `iana-root-db-app` §.app Top-Level Domain
  > Generic top-level domain
- `iana-root-db` §Top-Level Domains
  > The Top-Level Domain Registry represents the delegation details of top-level domains in the Domain Name System (DNS).
  > …
  > .app Active Generic Charleston Road Registry Inc.
  > …
  > .com Active Generic VeriSign Global Registry Services
  > …
  > .jp Active Country Code Japan Registry Services Co., Ltd.
- `rfc-1034` §3.1
  > By convention, the labels that compose a
  > domain name are printed or read left to right, from the most specific
  > (lowest, farthest from the root) to the least specific (highest, closest
  > to the root).
- `iana-root-zone` §Root Zone Management
  > The Domain Name System (DNS) root zone is the highest-level of the naming hierarchy, principally composed of delegations of top-level domains
- Note: IANA's database is the registry that defines which top-level domains exist; all three examples are active in it. RFC 1034 §3.1 defines the order of a name's labels, so the label next to the root is written last. The place one level below the root is in RFC 9499 and, independently, on IANA's root zone page.
- Note: It says domain where RFC 9499 says zone; IANA's pages call it a domain too. It leaves out the usually unwritten root label after the TLD, and scripts that are written right to left.
- Note: The registry pages are live. RFC 9499 is neither obsoleted nor updated. RFC 1034 is not obsoleted, and no update changes the order of labels.

### entry "top-level-domain": statement "top-level-domain-2" — ✅

Text: Its name servers point to the name servers of the domains under it.

- `rfc-9499` §2
  > Most of
  > them are also delegation-centric zones (defined in Section 7)
- `rfc-9499` §7
  > Delegation-centric zone:  A zone that consists mostly of delegations
  > to child zones.
- `rfc-1034` §4.2.1
  > The RRs that describe cuts around the bottom of the zone are NS RRs that
  > name the servers for the subzones.
  > …
  > That is, parent zones have all the information needed to
  > access servers for their children zones.
- `rfc-1034` §4.3.2
  > Copy the NS RRs for the subzone into the authority
  > section of the reply.
- Note: RFC 1034 defines what a parent zone holds about the zones under it (§4.2.1) and the reply that passes it on (§4.3.2). RFC 9499 says this is how most TLDs are used.
- Note: It leaves out a name under a TLD that has not been given name servers of its own, and the few TLDs that work another way.
- Note: RFC 9471 updates RFC 1034 only on the addresses sent with such a reply, so the statement holds.

### entry "top-level-domain": statement "top-level-domain-3" — ✅

Text: TLDs are often grouped into country-code TLDs (ccTLDs) and generic TLDs (gTLDs), such as .app.

- `rfc-9499` §2
  > TLDs
  > are often divided into sub-groups such as Country Code Top-Level
  > Domains (ccTLDs), Generic Top-Level Domains (gTLDs), and others;
- `iana-root-db-app` §.app Top-Level Domain
  > Classification based on purpose and governing global allocation policy
  > …
  > Generic top-level domain
- `iana-root-db` §Top-Level Domains
  > .app Active Generic Charleston Road Registry Inc.
  > …
  > .jp Active Country Code Japan Registry Services Co., Ltd.
- Note: IANA's database is the registry that defines each TLD's type, and it lists .app as generic. RFC 9499 gives the two groups and their short forms.
- Note: It leaves out the smaller groups, such as the special-use one. The word often keeps it from saying these two are all.
- Note: Both registry pages are live, and RFC 9499 is neither obsoleted nor updated.

### entry "top-level-domain": lessons — ✅

- Note: `term-tld` names the same thing. An ending such as .app fits statement 1, and its servers pointing to the domains' name servers is statement 2.

## Sources

All checked on 2026-12-25.

- `iana-root-db`: the live registry on iana.org.
- `iana-root-db-app`: the live registry entry on iana.org; the TLD's status is active.
- `iana-root-servers`: live on iana.org.
- `iana-root-zone`: live on iana.org.
- `iana-root-zone-file`: the live zone file, serial 2026122501.
- `icann-rssac-faq`: live on icann.org, with no archive or superseded mark.
- `rfc-1034`: Internet Standard (STD 13). The RFC Editor lists updates but no obsoleting RFC. The relevant updates, RFC 2181 §6 and RFC 9471 §3, leave the statements true.
- `rfc-7720`: Best Current Practice (BCP 40), not obsoleted and not updated.
- `rfc-9499`: Best Current Practice (BCP 219), not obsoleted and not updated.
