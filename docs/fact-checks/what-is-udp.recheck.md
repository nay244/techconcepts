```json fact-check
{
  "slug": "what-is-udp",
  "base": "04c3dc4b3deb1f3c3370b8f90ec1e2c9ce595c3c387650b95cbf0be65b328051",
  "hash": "2d6d350f403c7e257a764943811d49c978ceacbb965af200235572aab5b4a9d9",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "✅",
    "units[0].learn.facts[7] (\"fact-8\")": "✅",
    "units[0].practice[0].prompt (question \"lost-packet\")": "✅",
    "units[0].practice[1].prompt (question \"why-udp\")": "✅"
  },
  "sources": [
    { "id": "iana-ports", "current": true, "checked": "2026-12-25" },
    { "id": "microsoft-gdk-udp", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 3,
    "digest": "9c39e15a275f649ac7560292a409a0e37444bdda1573aa7cb99160be4e64a68f",
    "files": {
      "microsoft-gdk-udp": "63ac537cccba929c019c6c107debfd186676fb1c645e2193409e880fe92b89d6",
      "iana-ports": "7bc8490f009edb82b7bc40610cadcc5ad655f68882d27cfc1b8905de479ac4a8"
    }
  }
}
```

# Re-check: what-is-udp

## The claim

### units[0].learn.facts[7] ("fact-8") — ✅

Claim: "Online games: Xbox multiplayer has used UDP 3074".

- `microsoft-gdk-udp` §Preferred UDP multiplayer port
  > All iterations of XBOX consoles have allowed you to use UDP 3074. It’s a publicly registered, well-known port for multiplayer network traffic.
- `microsoft-gdk-udp` §Preferred UDP multiplayer port
  > Historically, the port has been confined to UDP 3074. However, in recent years, fallback logic has been introduced to increase the reliability of this port.
- `iana-ports` §Registry
  > xbox udp Xbox game port 3074
- Note: defining standard. The IANA registry is the record that assigns service names and port numbers; its entry assigns UDP 3074 to the service named xbox. The same registry also lists TCP 3074 for it, which the claim does not deny.
- Note: the claim leaves out that a console can now fall back to another port, or be set to one by its user, so a current game asks the console which port to use. The claim's past wording ("has used") does not say that 3074 is the only port today, so a beginner is not misled.
- Note: the two sources are from different publishers. The Microsoft page is live in the current Xbox developer documentation, and the registry is the live one, last updated 2026-12-24.
- Note: read in its place, after the OSI layer and before a router's memory, the fact stands on its own and contradicts neither neighbour.

## The traced and unbacked items

### title — ✅

- Note: it names the subject of every Learn part and claims nothing more.

### units[0].name — ✅

- Note: the same name as the title, with no further claim.

### units[0].overview.facts[0] (Overview fact "Used for") — ✅

- Note: calls trace to why-1 (with why-2, which adds lookups to that use), online games to fact-8, DNS to why-2 and fact-3, and DHCP to deep-2 and fact-3. Nothing goes beyond them.

### units[0].practice[0].prompt (question "lost-packet") — ✅

- Note: the premise, a lost packet in a voice call over UDP, is the case lead-2 describes. It has no false premise.

### units[0].practice[1].prompt (question "why-udp") — ✅

- Note: the premise that calls use UDP is in lead-1, lead-3 and why-1, and the comparison with TCP is in lead-2 and why-4. Some calls fall back to TCP, but the ordinary case is plainly what is meant.

## The sources

- `iana-ports`: the live IANA registry, read in its XML form from iana.org on 2026-12-25. The registry's own date is 2026-12-24.
- `microsoft-gdk-udp`: live on Microsoft's own Xbox documentation site, read on 2026-12-25 with no redirect and no archived or retired mark. It describes the current Game Development Kit.
