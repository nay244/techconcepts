```json fact-check
{
  "slug": "tcp-udp",
  "base": "9017c61b6a922de6b85c1cf6f27955e1eff2acc80469f01138738f99ee7ed916",
  "hash": "e16931bde764455cae759cc1790a0ea2427f49c44bfe777aa851338850b173cd",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "units[0].practice[2].options[0] (question \"promise\")": "✅",
    "units[0].practice[2].options[1] (question \"promise\")": "✅",
    "units[0].practice[2].prompt (question \"promise\")": "✅"
  },
  "sources": [
    { "id": "microsoft-winsock-errors", "current": true, "checked": "2026-12-25" },
    { "id": "microsoft-winsock-socket", "current": true, "checked": "2026-12-25" },
    { "id": "openbsd-man-socket", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9293", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 12,
    "digest": "5aaa548351f1ce54ff0546cf4ba01dcbbfa1b2a7443b1dab3f915eda1c19a8c6",
    "files": {
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "microsoft-winsock-socket": "708e33f57b1766b407739f43d420bc8c81dd61d18f17115e91c7dd6329f3073b",
      "openbsd-man-socket": "5f584eaddacb2b1a9d87335498944fc7cfa96f4fbe241c0ca1fdd17d23a25a6b",
      "microsoft-winsock-errors": "05ed3c409d63390165ee2b85ce929c4795780a99cbd7f32d183d767e09262d1a"
    }
  }
}
```

# Re-check: tcp-udp

## Claims

### units[0].practice[2].options[0] (question "promise") — ✅

Text: "No. It sends again whatever is lost, but if the other end stops answering, it gives up and tells the app." Feedback: "Right. The app gets every byte in order, or is told that the connection failed." It is the right answer.

- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to
  > applications.
- `rfc-9293` §2.2
  > TCP reliability consists of detecting packet losses (via sequence
  > numbers) and errors (via per-segment checksums), as well as
  > correction via retransmission.
- `rfc-9293` §3.8.3
  > When the number of transmissions of the same segment reaches a
  > threshold R2 greater than R1, close the connection.
- `rfc-9293` §3.8.3
  > TCP implementations SHOULD inform the application of the
  > delivery problem
- `microsoft-winsock-socket` §Remarks
  > The communications protocols used to implement a reliable, connection-oriented socket ensure that data is not lost or duplicated. If data for which the peer protocol has buffer space cannot be successfully transmitted within a reasonable length of time, the connection is considered broken and subsequent calls will fail with the error code set to
- `openbsd-man-socket` §DESCRIPTION
  > A SOCK_STREAM type provides sequenced,
  > reliable, two-way connection based byte streams.
- `openbsd-man-socket` §DESCRIPTION
  > cannot be successfully transmitted within a reasonable length of time, then
  > the connection is considered broken and calls will indicate an error with -1
  > returns and with ETIMEDOUT as the specific code in
  > the global variable errno.
- Note: RFC 9293 is the current document that defines TCP. Section 2.2 defines the service it gives an app (every byte, in order, with lost data sent again); section 3.8.3 defines what it does when resending keeps failing (it closes the connection, and the app is to be informed).
- Note: that the app is told is a recommendation in the RFC, not an absolute requirement. The Microsoft and OpenBSD pages, two independent publishers, each state that the app's later calls fail with a time-out error, so it is the ordinary case.
- Note: the wording leaves out rarer cases. An app can set the limit so that TCP never gives up, or turn the reports off, and an app that is only waiting to receive may not learn that the other end has gone, because TCP has no built-in check for that. The question is about data being sent, where the claim holds.
- Note: RFC 9293 is an Internet Standard, with nothing obsoleting or updating it, and no erratum on either cited section. Both manual pages are live.

### units[0].practice[2].options[1] (question "promise") — ✅

Text: "Yes, always." Feedback: "Not quite. TCP can’t deliver to a computer that has stopped answering. After enough failed resends it closes the connection and tells the app." It is not the right answer.

- `rfc-9293` §3.8.3
  > Excessive retransmission of the same segment by a TCP endpoint
  > indicates some failure of the remote host or the internetwork path.
- `rfc-9293` §3.8.3
  > When the number of transmissions of the same segment reaches a
  > threshold R2 greater than R1, close the connection.
- `rfc-9293` §3.8.3
  > TCP implementations SHOULD inform the application of the
  > delivery problem
- `microsoft-winsock-socket` §Remarks
  > If data for which the peer protocol has buffer space cannot be successfully transmitted within a reasonable length of time, the connection is considered broken and subsequent calls will fail with the error code set to
- `microsoft-winsock-errors` §WSAETIMEDOUT
  > A connection attempt failed because the connected party did not properly respond after a period of time, or the established connection failed because the connected host has failed to respond.
- Note: RFC 9293 is the current document that defines this procedure: how TCP handles too many resends of one segment, and that it then closes the connection.
- Note: the limit may be counted in resends or in time, and an app may set it to never run out. The feedback leaves both out, and stays true in the ordinary case.
- Note: the two Microsoft pages count as one publisher. With the RFC they still make two independent sources.
- Note: RFC 9293 is an Internet Standard, with nothing obsoleting or updating it, and no erratum on the cited section. Both Microsoft pages are live and not marked archived or retired.

## Unbacked items

### units[0].practice[2].prompt (question "promise") — ✅

Prompt: "Does TCP guarantee that your data arrives?"

- Note: a plain question with no false premise. It goes no further than the Learn parts "lead-1", "fact-resend" and "fact-fail", which say that TCP sends lost data again and reports a failure to the app. Of its two options, only the one marked right fits those parts.

## Sources

- `rfc-9293`: read as plain text from the RFC Editor. Its info page and record list it as an Internet Standard (STD 7), not obsoleted and not updated by any later RFC. The errata list has nothing on sections 2.2 or 3.8.3. Current, 2026-12-25.
- `microsoft-winsock-socket`: live on Microsoft Learn, not marked archived or retired. It is Microsoft's own reference for a current Windows function. Current, 2026-12-25.
- `microsoft-winsock-errors`: live on Microsoft Learn, not marked archived or retired. It is Microsoft's own reference for current Windows error codes. Current, 2026-12-25.
- `openbsd-man-socket`: live on OpenBSD's own manual server, showing the OpenBSD-current page dated August 2025. Current, 2026-12-25.
