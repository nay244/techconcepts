```json fact-check
{
  "slug": "arp",
  "base": "e348092479cccc8f8632228d8e8024813f34ee95c4b410f93affc724a4fc9017",
  "hash": "24a466eebef25ca9d0bf599a46d8b777f4003b40be15743e7c07a6b1a7c12895",
  "checked": "2026-12-26",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].steps[2] (step \"cache-fills\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].practice[0].prompt (question \"cache-hit\")": "✅",
    "units[0].practice[1].prompt (question \"who-answers\")": "✅",
    "units[0].practice[2].prompt (question \"far-away\")": "✅"
  },
  "sources": [
    { "id": "cisco-arp-config", "current": true, "checked": "2026-12-26" },
    { "id": "openbsd-man-arp-4", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-826", "current": true, "checked": "2026-12-26" }
  ],
  "quotes": {
    "checked": "2026-12-26",
    "count": 5,
    "digest": "a2ff37e82347c907a85d4d4d554a97288cdf3bcef00f24b9bbc8711b3c738b7f",
    "files": {
      "rfc-826": "4999cd69a7cb96da3220fa47232572b838a9715bae36be7ff026c07c31e9ddd9",
      "cisco-arp-config": "eb0f731867a6c48c4ccc1ea5bdf414debb1ce6d1d6aad44882c308e1d86cdea0",
      "openbsd-man-arp-4": "b2b30dd5e4cbad813e8ecd569a15b711052a7b81b5d06905bd9bb91ad84263fc"
    }
  }
}
```

# Re-check: arp

## The claim

### units[0].learn.pattern ("pattern") — ✅

Text: Look in the cache; Broadcast a request; The owner replies; Keep the answer; Send the frame. Note: "What a device does when the MAC address it needs isn’t in its cache, in outline."

- `rfc-826` §Packet Generation
  > The Address Resolution module tries to find this pair in a table. If it finds the pair, it gives the corresponding 48.bit Ethernet address back to the caller (hardware driver) which then transmits the packet.
  > … It then causes this packet to be broadcast to all stations on the Ethernet cable originally determined by the routing mechanism.
- `rfc-826` §Packet Reception
  > ?Am I the target protocol address?
  > … Set the ar$op field to ares_op$REPLY
  > Send the packet to the (new) target hardware address on the same hardware on which the request was received.
- `rfc-826` §An Example
  > and broadcasts this packet to everybody on the cable.
  > … sets the opcode to reply, and sends the packet directly (not broadcast) to EA(X).
  > … The next time X's Internet module tries to send a packet to Y on the Ethernet, the translation will succeed
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > Before a device sends a datagram to another device, it looks in its ARP cache to see if there is a MAC address and corresponding IP address for the destination device. If there is no entry, the source device sends a broadcast message to every device on the network.
  > … Only the device with the matching IP address replies to the sending device with a packet containing the MAC address for the device
  > … The source device adds the destination device MAC address to its ARP table for future reference, creates a data-link header and trailer that encapsulates the packet, and proceeds to transfer the data.
- `openbsd-man-arp-4` §DESCRIPTION
  > When an interface requests a mapping for an address not in the cache, ARP queues the message which requires the mapping and broadcasts a message on the associated network requesting the address mapping. If a response is provided, the new mapping is cached and any pending message is transmitted.
- Note: RFC 826 is the defining standard for ARP. It defines the table lookup, the broadcast request, the target's reply and the storing of the sender's addresses, so the marker is right for the first four stages.
- Note: The last stage, sending straight after the answer is kept, is confirmed by two independent vendors, Cisco and OpenBSD. RFC 826 expects the first packet to be dropped and a later one to go through once the mapping is known; it only calls that probable, and it too has the frame sent once the address is in the table. The order of the five stages is the one Cisco gives.
- Note: What it says more loosely: the third stage is done by the other device, the one that owns the IP address, not by the device that is asking. Its own wording names the owner, so a beginner is not misled. It leaves out proxy ARP, retries and the case where nobody answers, and it says it is an outline.
- Note: The condition fits the stages: the look in the cache is what shows the address is missing, and the other stages follow only then. This agrees with the lesson's part on what happens when the answer is already there.
- Note: Currency. The RFC Editor lists RFC 826 as an Internet Standard (STD 37), not obsoleted, updated by RFC 5227 and RFC 5494. RFC 5227 adds address conflict detection and advises against broadcast replies for general use; RFC 5494 sets number allocation rules. Neither changes these stages. The Cisco and OpenBSD pages are live and describe current products.

## The traced step

### units[0].steps[2] (step "cache-fills") — ✅

- Note: Keeping the answer in the ARP cache is stated by the ARP fact and by the pattern's fourth stage. Sending the packet that waited, once the answer comes, is stated by the waiting fact. The frame addressed to the next device's MAC address is stated by the frame fact, and the router as that next device by the default gateway term. Keeping first and sending second is the pattern's order.
- Note: The two addresses are the example values the step before it uses: a private IPv4 address and a documentation MAC address. In its place it follows the router's reply and comes before the second packet that uses the cache, which is the right order.

## The unbacked items

### title — ✅

- Note: The title is only the protocol's name, which the lesson's cited parts give. It claims nothing more.

### units[0].name — ✅

- Note: The unit's name is the same protocol name, and the whole unit is about it. It claims nothing more.

### units[0].practice[0].prompt (question "cache-hit") — ✅

- Note: The premise, an entry already in the cache and another packet going to the router, is an ordinary case that the lesson teaches in its part on looking in the cache before asking. The entry pairs the same example addresses that the Watch steps use. No false premise.

### units[0].practice[1].prompt (question "who-answers") — ✅

- Note: The premise is that a phone on the same Wi-Fi network receives the laptop's broadcast. The lesson's cited parts say that a broadcast goes to every device on the network, so it holds in the ordinary case. It leaves out access points that filter or answer such broadcasts. The phone is not said to own the address. No false premise.

### units[0].practice[2].prompt (question "far-away") — ✅

- Note: The premise is a destination on another network, with example.net and a documentation address. The lesson's cited parts say that a device then asks for its router's MAC address, so the question has a true answer. It takes for granted that the answer is not already in the cache, which is plain from its asking what the laptop asks for. No false premise.

## The sources

- `cisco-arp-config`: read on 2026-12-26 at cisco.com. The page is live, in the configuration guide for IOS XE 17.x, dated 15 November 2022, with no archived or retired mark on it. Current.
- `openbsd-man-arp-4`: read on 2026-12-26 at man.openbsd.org. The page is live and is the OpenBSD-current manual page. Current.
- `rfc-826`: read on 2026-12-26 at rfc-editor.org. Its info page lists it as an Internet Standard, STD 37, with no obsoleting RFC. Its two updates, RFC 5227 and RFC 5494, were looked at and do not change the judged claim. Current.
