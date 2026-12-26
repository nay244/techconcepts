```json fact-check
{
  "slug": "what-is-tls",
  "base": "794a3504809b85e1ab515f9331a0cf78e6e4e776a8964596ba0aad958f327ba0",
  "hash": "93115587504fbfdf8402ee6b4a7938d9277d4de324cf4894124f7eecda3acc98",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "units[0].osi": "✅"
  },
  "sources": [
    { "id": "cisa-ddos-guide", "current": true, "checked": "2026-12-25" },
    { "id": "ibm-osi-model", "current": true, "checked": "2026-12-25" },
    { "id": "redhat-osi-model", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 3,
    "digest": "f11e15234eccc8e950eaf94b2fc0faf5c98f33b3fb1cd74cef9d0d67b3631edd",
    "files": {
      "ibm-osi-model": "9fcd8a02e192b3746158fd8f037d451531787a36e6893b2fb3c425854ae34e81",
      "cisa-ddos-guide": "255213ef7812d5e71949a22bcc3e9ec25b53e21e087c0a9ddb7181322beffa47",
      "redhat-osi-model": "cd1063819c4e13b742be85c9cd11dbb5a29606c56faee458fc99e4c4783552f4"
    }
  }
}
```

# Re-check: what-is-tls

## Claims

### units[0].osi — ✅

The badge: OSI layer 6.

- `ibm-osi-model` §Layer 6: The presentation layer
  > It supports secure sockets layer/transport layer security (SSL/TLS) protocols, JPEG protocols (for image compression) and MPEG protocols (for video compression).
- `cisa-ddos-guide` §Attack Possibilities by OSI Layer
  > Presentation
  > Layer (6)
  > Data Translates the data
  > format from sender
  > to receiver.
  > Use the Protocols
  > Compression &
  > Encryption
  > Malformed SSL
  > Requests – Inspecting
  > SSL encryption packets
  > is resource intensive.
- `redhat-osi-model` §Layer 6: Presentation
  > This layer is where we can do things like encryption (SSL).
- Note: IBM and CISA are the two independent publishers that confirm the layer. In CISA's table the SSL entry is in the row for layer 6, checked on the page itself. Red Hat's post agrees, and the verdict does not rest on it.
- Note: CISA and Red Hat use the older name, SSL, for the protocol. IBM names SSL and TLS together at this layer, and the topic is TLS/SSL, so all three are about the same thing.
- Note: The badge gives the layer these publishers use, and gives no reason for it. None of the three cited documents puts TLS or SSL at another layer.
- Note: All three are live. No sign was found that any of them is archived or superseded.

## Sources

- `cisa-ddos-guide`: CISA's own PDF, dated October 2020, live on cisa.gov with no archive or superseded mark. CISA's March 2024 joint DDoS guide still sends readers to it for attacks by OSI layer, and CISA's August 2026 elections guide still lists it. Current. Checked 2026-12-25.
- `ibm-osi-model`: IBM's own explainer page, live, last modified 2025-11-17. Current. Checked 2026-12-25.
- `redhat-osi-model`: a post by Glen Newell on Red Hat's blog, rightly registered as a community source, live and readable without signing in, published 2019-12-27 and last modified 2025-11-20. Current. Checked 2026-12-25.
