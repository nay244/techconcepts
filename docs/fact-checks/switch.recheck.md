```json fact-check
{
  "slug": "switch",
  "base": "394f7eb0496d6ff39b975f4667461276c38410b9d12e6a780fca20ecc8801475",
  "hash": "ffe2d27701c9713d250c6054bafeac9e69a221dfa8692bb13d42298ca79e5ebb",
  "checked": "2026-12-26",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].learn.deep[1] (\"deep-many\", Learn's Go deeper)": "✅",
    "units[0].practice[0].prompt (question \"unknown-tv\")": "✅",
    "units[0].practice[1].prompt (question \"broadcast-ports\")": "✅"
  },
  "sources": [
    { "id": "cisco-9300-mac-table", "current": true, "checked": "2026-12-26" },
    { "id": "cisco-network-switch-how", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-network-switch", "current": true, "checked": "2026-12-26" },
    { "id": "openbsd-man-bridge-4", "current": true, "checked": "2026-12-26" }
  ],
  "quotes": {
    "checked": "2026-12-26",
    "count": 4,
    "digest": "82b7543ec444bf80538e5e3c4380e5761511d9b6f9cdc680b6f1d5e2277e19c5",
    "files": {
      "cisco-9300-mac-table": "998a60145101c3b8d1fb73fba43ec42bff539e48c5be08c0d2e509cde1af2881",
      "openbsd-man-bridge-4": "c87c1a71b0db6aba2efc02610c6adc8eefc8dbd2cebc8e8d8f6d48003067dd59",
      "cisco-network-switch-how": "30a69be6ef4056a67971231a55c006c6976390e9ad6ffec9055959ce5fc2c20a",
      "cloudflare-network-switch": "20b02f8d1323547d4b496d55c98bccf0e821cf6fa63f521b097261f008a32d65"
    }
  }
}
```

# Re-check: switch

## The claim

### units[0].learn.deep[1] ("deep-many", Learn's Go deeper) — ✅

Text: One port can lead to another switch, so the table can list several addresses on one port.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > With multiple MAC addresses supported on all ports, you can connect any port on the device to other network devices. The device
  > provides dynamic addressing by learning the source address of packets it receives on each port and adding the address and
  > its associated port number to the address table.
- `openbsd-man-bridge-4` §DESCRIPTION
  > It differs from a hub in that it will
  > "learn" which machines are on each of its attached segments by
  > actively listening to incoming traffic and examining the headers of each
  > frame. A table is built containing the MAC address and segment to which the
  > MAC address is attached.
- `cisco-network-switch-how` §Network hubs and switches
  > A large network may include multiple switches, which connect different groups of computer systems together.
- `cloudflare-network-switch` §What is a network switch?
  > Unlike a router, a switch only sends data to the single device it is intended for (which may be another switch, a router, or a user's computer), not to networks of multiple devices.
- Note: First claim, one port can lead to another switch. Cloudflare names another switch as one of the devices a switch may send to. Cisco says any port may be connected to other network devices, and its explainer page says a large network can hold several switches. Two independent publishers.
- Note: Second claim, several addresses on one port. Cisco's guide says every port supports more than one MAC address, each stored with its port number. OpenBSD's bridge learns the machines, in the plural, on each attached segment and keeps each MAC address with its segment. Two independent publishers.
- Note: The two Cisco pages count as one publisher; each claim has a second publisher without them.
- Note: OpenBSD says segment where the lesson says port. A segment is what hangs off one of the bridge's interfaces, so the lesson's word is a fair everyday stand-in.
- Note: The sentence gives another switch as the reason, and leaves out the rarer ones, such as a hub or a computer running several virtual machines behind one port. It says can, so it rules none of them out.
- Note: Read in its place, after the sentence on hubs and before the one on ageing, it is still plainly about the switch's own table, and it agrees with the lead: each address is on one port, and one port may have several addresses.
- Note: Currency: all four pages were live on 2026-12-26 and describe current products or practice; details are under Sources.

## The unbacked items

### title — ✅

- Note: The title only names the subject, and the Learn parts define a switch. It makes no claim beyond them.

### units[0].name — ✅

- Note: The unit's name is the subject's own name, as the Learn parts use it. It makes no claim beyond them.

### units[0].practice[0].prompt (question "unknown-tv") — ✅

- Note: The premise fits the Learn parts: the switch learns an address only from a frame that device sends, so a TV that has sent nothing has no entry. The Learn parts also answer the question, in the lead and in the fact on an address that is not in the table.
- Note: The prompt leaves out how the laptop already has the TV's MAC address, which it would normally have asked for first. That simplifies the scene, and does not teach anything false about what the switch does.

### units[0].practice[1].prompt (question "broadcast-ports") — ✅

- Note: The premise is possible and complete: five ports, all in use, and a frame arriving on port 1. The Learn parts give the address as the broadcast address and say such a frame leaves by every port except the one it came in on, so the question has one answer.

## The sources

- `cisco-9300-mac-table`: current. The page was live on 2026-12-26. Cisco's support page lists the Catalyst 9300 series as available to order. Cisco has announced the end of sale of the 17.18 software for 30 April 2027, with support until 30 March 2030, so it is still sold and supported. Release 26.1 is also listed for the series.
- `cisco-network-switch-how`: current. The page was live on 2026-12-26, carries no archive or retirement notice, and describes current practice.
- `cloudflare-network-switch`: current. The site refused a command-line read (403), so the page was read in the built-in browser on 2026-12-26. It was live and describes current practice.
- `openbsd-man-bridge-4`: current. The page was live on 2026-12-26, is the manual for OpenBSD-current, and is dated 12 December 2026.
