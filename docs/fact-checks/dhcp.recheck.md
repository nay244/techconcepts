```json fact-check
{
  "slug": "dhcp",
  "base": "52c0b641c4a564b39340d2426f9bd3625e73f93323b1ea841dc385765cc4cf43",
  "hash": "2dc24b74744eb4b94104dae4ffe65cf8b2448bae195ca73dac30c1b1bfa2ceab",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "backing (the lesson's subtitle and summary)": "✅",
    "units[0].steps[3] (step \"acknowledge\")": "✅",
    "units[0].steps[4].events[2] (event \"lease-renew\")": "✅"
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

# Re-check: dhcp

Three traced items, each judged against the Learn parts it names and in its place in the lesson. None cites a source of its own.

## Items judged

### backing (the lesson's subtitle and summary) — ✅

- Note: Traced. The address is in term-ip, the other settings in fact-settings, the router as the server in fact-home, the four messages in pattern, and getting an address without typing it in follows from why-1. Joining the Wi-Fi is the scene the lesson shows, and "short" is only a describing word. Nothing goes beyond those parts.

### units[0].steps[3] (step "acknowledge") — ✅

- Note: Traced. The confirmation is in term-ack, the set time in term-lease, the lease table and its description in term-lease-table, its purpose in why-2, using the address and settings only after the ACK in fact-ack, and DORA with its order in pattern. The address and the 24 hours are the lesson's example values, already given in the Offer step.
- Note: The purpose of the lease table is put more loosely than in why-2, which says no two clients use one address at the same time. A beginner is not misled: an address can go to another device once its lease is over, and nothing here denies that.
- Note: In its place, the step follows Discover, Offer and Request, so "these four messages" names the right four, and the renewal comes after it.

### units[0].steps[4].events[2] (event "lease-renew") — ✅

- Note: Traced. That the server's ACK starts the lease again is in deep-3, the table in term-lease-table and the set time in term-lease. The 24 hours is the lesson's example value.
- Note: In its place, the event follows the renewal's Request and Acknowledge, and it agrees with the step's narrative: the full 24 hours run again from the renewal.

## The sources

None: the items judged cite no source.
