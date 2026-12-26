```json fact-check
{
  "slug": "vpn",
  "base": "fcea34b2d6b46c7a5d2e29c7952569e648d2f800e8300b0f227f171d912b4108",
  "hash": "4cbe26b3539794ecff04e92044be40f29b7a7be1c540c3db2f1d37e49a2ba5b8",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "units[0].overview.facts[2] (Overview fact \"The network you’re on sees\")": "✅",
    "units[0].steps[1].events[1] (event \"s2-init-back\")": "✅",
    "units[0].steps[1].events[2] (event \"s2-auth\")": "✅"
  },
  "sources": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 0,
    "digest": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
    "files": {}
  }
}
```

# Re-check: vpn

Three traced items were judged. Each was compared with the Learn parts it names and read in its place in its list. None cites a source of its own, so no source was fetched.

### units[0].overview.facts[2] (Overview fact "The network you’re on sees") — ✅

- Note: Kind: traced, to `fact-outer` and `lead-1`. The lead limits the statement to what is sent through the tunnel, and says the local network then sees only the conversation with the VPN server. The fact keeps that limit and adds nothing. The outside header, unencrypted and addressed to the server, agrees with it.
- Note: In its place, it follows the facts on what a VPN does and how far it protects, and contradicts neither.

### units[0].steps[1].events[1] (event "s2-init-back") — ✅

- Note: Kind: traced, to `term-ike`, `fact-setup`, `fact-ports` and `fact-nat`. That this exchange settles the keys, and that the proof of identity comes after it, is in `fact-setup`. Starting on port 500 and moving to 4500 once a NAT is found is in `fact-ports`. The addresses are the lesson's example values.
- Note: The log line compresses how the two ends learn of the NAT and which of them changes port. It leaves no false belief about the outcome or the order.
- Note: In its place, it answers the opening request on port 500, and the next event is on port 4500, as this one says.

### units[0].steps[1].events[2] (event "s2-auth") — ✅

- Note: Kind: traced, to `term-ike`, `fact-setup`, `fact-address` and `fact-ports`. That each side proves who it is in this exchange, encrypted with the agreed keys, is in `fact-setup`. Port 4500 is in `fact-ports`, since the event before it found a NAT.
- Note: The line does not mention the laptop asking for an address. That is an omission, not an error: the next event shows the server giving one.
- Note: In its place, it comes after the key exchange and before the server's own proof, which is the order Learn gives.

## Sources

None: the judged items cite no source.
