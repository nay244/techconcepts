```json fact-check
{
  "slug": "mac-address",
  "base": "312ce96121d1c1c627144c811bee71a12a5ac247ccefddd813ddbc456ebbe46f",
  "hash": "c5f55765a2a304dc37df6939cd73d8a83b7f9d5524ba5bf98e590a194dcfe260",
  "checked": "2026-12-26",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].steps[0] (step \"everyone-hears\")": "✅",
    "units[0].steps[1] (step \"only-the-match\")": "✅",
    "units[0].steps[2] (step \"two-halves\")": "✅",
    "units[0].learn.terms[4] (\"term-ra\")": "✅",
    "units[0].practice[0].prompt (question \"one-device\")": "✅",
    "units[0].practice[1].prompt (question \"everyone\")": "✅",
    "units[0].practice[2].prompt (question \"first-half\")": "✅"
  },
  "sources": [
    { "id": "ieee-eui-guidelines", "current": true, "checked": "2026-12-26" },
    { "id": "ieee-ra-faq", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9542", "current": true, "checked": "2026-12-26" }
  ],
  "quotes": {
    "checked": "2026-12-26",
    "count": 4,
    "digest": "35ae2ec24cd2f9d172252be8e2124e788e62ba9556ee6ccf88c03589346849de",
    "files": {
      "rfc-9542": "5c52f6cb6aacb1dea947a206bc8775ec8aaed52d74b92c600f1b1166d5c3c0f1",
      "ieee-ra-faq": "0e205b8db9b81e03ed1ecf2f39ab95745b382f016187d2691c7caa660f493e1a",
      "ieee-eui-guidelines": "2f0e6101d18f1e8bdaef5ccba8dd7f764843e4a9f275ecb93853a0d3f7f76da1"
    }
  }
}
```

# Fact-check: mac-address (targeted re-check)

## The claim

### units[0].learn.terms[4] ("term-ra") — ✅

"IEEE Registration Authority: The body that gives each organization its own first half"

- `rfc-9542` §1.2
  > the
  > registration authority for Ethernet parameters since 1986 has been
  > the IEEE Registration Authority
- `rfc-9542` §2.1
  > An EUI-48 is structured
  > into an initial prefix assigned by the IEEE Registration Authority
  > and additional bits assigned by the prefix owner.
- `ieee-ra-faq` §What is an Organizationally Unique Identifier (OUI)?
  > An OUI is a 24-bit globally unique assigned number referenced by various standards.
  > … The OUI is usually concatenated with other bits that are assigned by that organization in order to make a globally unique EUI-48 or EUI-64.
- `ieee-eui-guidelines` §IEEE-Administered organizational identifiers: OUI and CID
  > The IEEE Registration Authority (IEEE RA) assigns globally unique identifiers to
  > organizations.
- Note: Confirmed by two independent publishers. The RFC (IETF) and the guidelines (IEEE) each say that this authority hands out the number at the start of the address. That the number belongs to one organization alone comes from the guidelines and the FAQ, which call it globally unique, and from the RFC, which speaks of the prefix's owner.
- Note: "First half" is the 24-bit prefix, half of 48 bits, and the term just before this one in the list (the OUI) explains it. The line leaves out the longer prefixes of 28 and 36 bits, which the lesson's own Go deeper mentions, and that an organization has to apply for its number. It also leaves out that the authority assigns other identifiers. None of this leaves a beginner with a false belief.
- Note: Currency: RFC 9542 is a Best Current Practice of April 2024, with no RFC obsoleting or updating it. The FAQ is live. The guidelines are the document the authority's own OUI page links to today.

## The Watch steps

### units[0].steps[0] (step "everyone-hears") — ✅

- Note: A packet for somewhere beyond the home network going first to the router, in a frame for the router's MAC address, is in fact-local. The two addresses at the front of the frame, one for each end, are in term-frame and fact-frame. Every device in range hearing it is in fact-hear. The laptop, phone, TV and the addresses are the scene. Nothing is added.

### units[0].steps[1] (step "only-the-match") — ✅

- Note: Each device reading the destination is in the pattern. The matching device keeping the frame, and the others ignoring it, are in fact-keep and lead-1. The last sentence is limited to a frame sent to one device's address, so it does not rule out the broadcast that lead-1 and the fourth step teach.

### units[0].steps[2] (step "two-halves") — ✅

- Note: The size and the way it is written are in fact-size. The first half as the organization's number from the registration authority, usually a maker's on a real card, and the second half as that organization's number for the card are in fact-halves and term-oui. The aim of a unique address is in why-2, and "meant to be" keeps it as an aim, not a promise.
- Note: The closing sentence, that the addresses are made up and belong to IANA's example range, is in fact-example. That passage says the range is set aside under IANA's number; naming IANA as the one who sets it aside is the same fact in the active voice.
- Note: The changed wording of term-ra agrees with this step.

## The title, the unit's name and the prompts

### title — ✅

- Note: It names the subject every Learn part is about, and claims nothing more.

### units[0].name — ✅

- Note: It is the term the lesson defines in term-mac, and claims nothing more.

### units[0].practice[0].prompt (question "one-device") — ✅

- Note: A frame from the router to the phone's address, with the TV on the same Wi-Fi, is the situation in fact-hear and fact-keep. The address is in the example range. No false premise.

### units[0].practice[1].prompt (question "everyone") — ✅

- Note: The destination is the broadcast address given in term-broadcast and fact-broadcast, and a router can send such a frame, as the fourth step shows. The question does not assume the answer. No false premise.

### units[0].practice[2].prompt (question "first-half") — ✅

- Note: The first half of the address does tell the reader something, the organization the number was given to, as fact-halves and term-oui say. The address is the laptop's in the lesson's scene, and fact-example says it is made up. No false premise.

## The sources

- `rfc-9542`: read as text from the RFC Editor on 2026-12-26. The RFC Editor's record lists nothing that obsoletes or updates it. Current.
- `ieee-ra-faq`: read from the IEEE Standards Association's site on 2026-12-26. The page is live and not marked as archived. Current.
- `ieee-eui-guidelines`: the PDF was read from the IEEE Standards Association's site on 2026-12-26. It is dated 2017-08-03, says it replaces three earlier tutorials, and is the document linked from the registration authority's live OUI page. Current.
