```json fact-check
{
  "slug": "what-is-tcp",
  "base": "633ef8912931ab701f2720fb6f85e3c81c093babb5acede944277fe09fc6bd9c",
  "hash": "7fa63d5f932db7ea60eaec9861ca524db0ee1d129fb9c827d3654adbc0a8d48d",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].steps[3] (step \"duplicate-ack-and-sack\")": "✅",
    "units[0].steps[3].facts[1] (step \"duplicate-ack-and-sack\", fact \"SACK\")": "✅",
    "units[0].steps[3].facts[2] (step \"duplicate-ack-and-sack\", fact \"Means\")": "✅",
    "units[0].steps[3].events[0] (event \"m9\")": "✅",
    "units[0].steps[4] (step \"retransmission\")": "✅",
    "units[0].learn.terms[5] (\"term-sack\")": "✅",
    "units[0].practice[0].prompt (question \"what-is-resent\")": "✅",
    "units[0].practice[1].prompt (question \"handshake-for\")": "✅"
  },
  "sources": [
    { "id": "rfc-2018", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 2,
    "digest": "6c2d4beee23ecb6e45a42e086c48dd2f65c74d19b716ab7e9c7810a19be84ea4",
    "files": {
      "rfc-2018": "0cc70b98e47b37c1b88f1f31237a580afa2283c7b79714fcf81da6e9772a9b97"
    }
  }
}
```

# Re-check: what-is-tcp

## Claims

### units[0].learn.terms[5] ("term-sack") — ✅

Text: "SACK. Selective acknowledgement: a list of the later data that did arrive"

- `rfc-2018` §1
  > With selective
  > acknowledgments, the data receiver can inform the sender about all
  > segments that have arrived successfully, so the sender need
  > retransmit only the segments that have actually been lost.
- `rfc-2018` §3
  > This option contains a list of some of the blocks of contiguous
  > sequence space occupied by data that has been received and queued
  > within the window.
- Note: RFC 2018 is the defining standard for SACK. §1 introduces and names the mechanism, and §3 defines the option's format and what each of its blocks reports.
- Note: "later" is the beginner's word for data that sits past a gap. §3 describes the reported blocks as separate from the data already acknowledged by the ordinary ACK number, so the word is right.
- Note: the line leaves out that one option has room for only a few blocks, so it may not list every one, and that both sides must first agree to use SACK. Neither leaves a beginner believing something false.
- Note: RFC 2018 is current. The RFC Editor lists it as a Proposed Standard, with nothing that obsoletes or updates it. Its one verified erratum concerns §5.1 (timeouts) and does not touch this claim.

## Traced parts

### units[0].steps[3] (step "duplicate-ack-and-sack") — ✅

- Note: the repeated ACK number, the duplicate ACK and the SACK trace to term-ack, term-dupack, term-sack and fact-numbers. That the server now knows what to send follows from the ACK naming the next byte expected and the SACK listing the later data that arrived, and fact-fast says this pair is enough to start the resend.
- Note: read in its place, after the lost piece and before the resend, it is in order. The byte ranges match three pieces of 1460 bytes.

### units[0].steps[3].facts[1] (step "duplicate-ack-and-sack", fact "SACK") — ✅

- Note: it repeats term-sack with the example's own byte range, which is piece 3.

### units[0].steps[3].facts[2] (step "duplicate-ack-and-sack", fact "Means") — ✅

- Note: bytes 1461 to 2920 are the gap between the ACK number and the data the SACK lists. That the missing piece is what is sent again is in lead-1 and fact-fast.

### units[0].steps[3].events[0] (event "m9") — ✅

- Note: the ACK number and SACK range match the step. The addresses are RFC 1918 and RFC 5737 examples, port 80 is in fact-ports, and riding on IP is in fact-rides. The log shows the range by its last byte received, as the step’s own words do.

### units[0].steps[4] (step "retransmission") — ✅

- Note: the resend traces to term-retransmission and fact-fast, the held piece 3 and in-order delivery to fact-hold and lead-1, the final ACK to term-ack and fact-numbers, and the whole page arriving later to why-1 and fact-cost. It agrees with the step before it and with the packet-loss step, where only piece 3 is held.
- Note: it tells the hand-over to the browser before the final ACK. That is a storytelling order; it does not state that the ACK depends on the browser having read the data.

## Unbacked items

### title — ✅

- Note: it names the subject and claims nothing more.

### units[0].name — ✅

- Note: it names the subject and claims nothing more.

### units[0].practice[0].prompt (question "what-is-resent") — ✅

- Note: the premise, one of three pieces lost on the way, is the lesson's own case and fits fact-loss and fact-fast. No false premise.

### units[0].practice[1].prompt (question "handshake-for") — ✅

- Note: the premise, that the three-way handshake has a purpose, is in term-handshake and fact-handshake. No false premise.

## Sources

- `rfc-2018`: §1 to §5 read from the RFC Editor’s plain-text form on 2026-12-25. Its RFC Editor record shows no obsoleting and no updating RFC. Current.
