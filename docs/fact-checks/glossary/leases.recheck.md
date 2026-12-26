```json fact-check
{
  "slug": "glossary/leases",
  "base": "a4f45d82f45c7a7a35ab67fc124f0a74aa44a09477347ac2a3a9366c8d8c1865",
  "hash": "0eac4e7f761d2012a22ea5cf45f6b43b2b4c5baaf22a148aafbb836db4727001",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"mac-address\": names": "✅",
    "entry \"mac-address\": statement \"mac-address-1\"": "✅",
    "entry \"mac-address\": statement \"mac-address-2\"": "✅",
    "entry \"mac-address\": statement \"mac-address-3\"": "✅",
    "entry \"mac-address\": lessons": "✅"
  },
  "sources": [
    { "id": "cisco-arp-config", "current": true, "checked": "2026-12-25" },
    { "id": "ieee-eui-guidelines", "current": true, "checked": "2026-12-25" },
    { "id": "ieee-ra-faq", "current": true, "checked": "2026-12-25" },
    { "id": "microsoft-wifi-connect", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9542", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9724", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 12,
    "digest": "8a1096b5aefa107d3824c3d2e31c7a585084e99904861d3a6e113954b085b3aa",
    "files": {
      "rfc-9724": "b0ad27b88fe2c18981558885cff56b523539a5d69784a5188887ab0fbb06095e",
      "rfc-9542": "5c52f6cb6aacb1dea947a206bc8775ec8aaed52d74b92c600f1b1166d5c3c0f1",
      "ieee-eui-guidelines": "2f0e6101d18f1e8bdaef5ccba8dd7f764843e4a9f275ecb93853a0d3f7f76da1",
      "ieee-ra-faq": "c25cb31958dc241791f6548ca1523c88f808e0ee1e4d0ff9ef94f5b8f83f9902",
      "cisco-arp-config": "a9b527bcecfb4efa6890257d31814c744455aa18dda9d52e11bfb73250f17d80",
      "microsoft-wifi-connect": "27290ba62ee5a1b0da4157b59736e207ae6c7476a86387b9c27dde218493a4f4"
    }
  }
}
```

# Re-check: glossary/leases

## Items judged

### entry "mac-address": names — ✅

- Note: Checked both names against the entry's cited sections. RFC 9542 §1 gives the full name with its abbreviation, and RFC 9724 §2.1, RFC 9542 §2.1 and the Cisco section use the short name for the same thing.

### entry "mac-address": statement "mac-address-1" — ✅

A MAC address (Media Access Control address) identifies a network interface, such as an Ethernet or Wi-Fi adapter, on its local network.

- `rfc-9724` §2.1
  > Like any other kind of network interface based on IEEE 802 such as
  > Ethernet (i.e., IEEE 802.3), Wi-Fi interfaces have an L2 address
  > (also referred to as a MAC address)
- `rfc-9724` §2.2
  > This allows local addresses to be generated without the need for any
  > global coordination mechanism to ensure that the generated address is
  > still unique within the local network.
- `rfc-9542` §1
  > These include Media
  > Access Control (MAC) addresses and protocol identifiers.  The IEEE
  > Registration Authority [IEEE_RA] manages the assignment of
  > identifiers used in IEEE 802 networks
- `rfc-9542` §2.1
  > 48-bit MAC "addresses" are the most commonly used Ethernet interface
  > identifiers.
- Note: Two separate RFCs state that the address belongs to and identifies a network interface. RFC 9542 names Ethernet; the Wi-Fi example is spelled out in RFC 9724.
- Note: Leaves out that a MAC address can also name a group of interfaces, which is the rarer use.
- Note: Neither RFC is obsoleted or updated.

### entry "mac-address": statement "mac-address-2" — ✅

Frames on that network carry MAC addresses to say which interface they are for.

- `rfc-9724` §2.2
  > Once associated to a given Access Point (AP), the MAC address is
  > used in frame transmission and reception, as one of the addresses
  > used in the unicast address fields of an IEEE 802.11 frame.
- `rfc-9542` §3
  > Figure 2 shows the
  > simplest case where the EtherType of the protocol data in the
  > frame appears immediately after the destination and source MAC
  > addresses.
- Note: The two RFCs cover Wi-Fi and Ethernet frames in turn. The destination address is the part that says whom the frame is for.
- Note: Leaves out that a frame also carries the sender's address, and that some frames go to a group or to every interface. The ordinary frame is for one interface.
- Note: Neither RFC is obsoleted or updated.

### entry "mac-address": statement "mac-address-3" — ✅

Most devices come with one set by the maker, meant to be unique worldwide, but can use a random one instead, for privacy.

- `rfc-9724` §2.1
  > A universally administered address is uniquely assigned to a device
  > by its manufacturer.  Most physical devices are provided with a
  > universally administered address
- `ieee-eui-guidelines` §Extended Unique Identifiers
  > A universally administered
  > address is intended to be a globally unique address.
- `ieee-ra-faq` §What is an Organizationally Unique Identifier (OUI)?
  > The OUI is usually concatenated with other bits that are assigned by that organization in order to make a globally unique EUI-48 or EUI-64.
- `cisco-arp-config` §Layer 2 and Layer 3 Addressing
  > use media access control (MAC) addresses that are “burned in” to the
  > network interface card (NIC).
- `rfc-9724` §2.2
  > One way to address this privacy concern is by using randomly
  > generated MAC addresses.
- `microsoft-wifi-connect` §Random hardware addresses
  > If your Wi-Fi hardware supports it, you can turn on random hardware addresses to make it harder for people to track you when your device scans for networks and connects.
- Note: The maker's address rests on RFC 9724, with Cisco and the IEEE FAQ agreeing; the intended worldwide uniqueness on RFC 9724 and the IEEE guidelines; the random address and its privacy purpose on RFC 9724 and Microsoft.
- Note: Said more loosely than the sources: Microsoft makes the random address depend on the Wi-Fi hardware supporting it, and no cited section counts how many devices can use one. It is true of the phones and laptops a beginner has in mind; RFC 9724 §7, read as well though not cited, reports that most modern operating systems implement it by default.
- Note: RFC 9724 is neither obsoleted nor updated, and the IEEE, Cisco and Microsoft pages are live and current.

### entry "mac-address": lessons — ✅

- Note: The one tied lesson term names the same thing in the same sense. Its idea line is plainer than the definition and does not contradict it: the maker's address is the hardware's own.

## The sources

- `cisco-arp-config`: live on Cisco's site, dated 9 October 2026, for the IOS XE 17.x release line. Checked 2026-12-25.
- `ieee-eui-guidelines`: dated 3 August 2017, and still the document that the IEEE Registration Authority's own tutorials page and FAQ link to. It says it replaces three older tutorials. Checked 2026-12-25.
- `ieee-ra-faq`: live on the IEEE Standards Association's site, last modified 10 January 2025. Checked 2026-12-25.
- `microsoft-wifi-connect`: live on Microsoft's support site, updated 15 December 2026, and covers a current product. Checked 2026-12-25.
- `rfc-9542`: Best Current Practice, April 2024. The RFC Editor's record lists nothing that obsoletes or updates it. Checked 2026-12-25.
- `rfc-9724`: Informational, March 2025. The RFC Editor's record lists nothing that obsoletes or updates it. Checked 2026-12-25.
