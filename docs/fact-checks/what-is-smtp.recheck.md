```json fact-check
{
  "slug": "what-is-smtp",
  "base": "54cb9ffe9a6d38be91a36d89dfdbd6074a58b99f316c8ee1f1f3e338fbc1f41f",
  "hash": "0f06133a15da49097d7446bcd3d6b321e755e26e7a36cb35ca2700675114b5df",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "units[0].steps[1].facts[1] (step \"ehlo-and-authentication\", fact \"Starts with\")": "✅",
    "units[0].steps[5].facts[2] (step \"message-delivery\", fact \"Result\")": "✅",
    "units[0].steps[5].events[3] (event \"m34\")": "✅",
    "units[0].steps[5].events[4] (event \"trip-3\")": "✅"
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

# Re-check: what-is-smtp

Four traced items, each judged against the Learn parts its `Traces:` line names and in its place in its step.

### units[0].steps[1].facts[1] (step "ehlo-and-authentication", fact "Starts with") — ✅

Starts with: EHLO [192.168.1.100]

- Note: `term-ehlo` says EHLO is the command a sender starts with, and `fact-ehlo-name` says a sender with no name gives its address in square brackets. The address is an RFC 1918 private one, so it is example data.
- Note: In its place it follows the "Greeting" fact, and the step says the server speaks first, so the label reads as the app's first command, not the first message of the session.

### units[0].steps[5].facts[2] (step "message-delivery", fact "Result") — ✅

Result: 250: Sam’s server has it

- Note: `fact-250` says a 250 after the message means the server has taken it. The value says only that. It does not say Sam has read or collected the message, which agrees with `why-3` and with the "Collected later by" fact after it.

### units[0].steps[5].events[3] (event "m34") — ✅

Replies 250: message accepted. Log line: 250 OK: accepted, from 198.51.100.88:25 to 203.0.113.60:43120, SMTP over TCP.

- Note: `deep-codes` gives 250 as OK, and `fact-250` says it means the server has taken the message. `fact-ports` gives port 25 between servers, and `fact-rides` gives TCP. The addresses are RFC 5737 ones; the client port and the time are example values.
- Note: It comes straight after the message is sent (m33), and the reply runs from the receiving server to the sending one, so its order and direction are right.

### units[0].steps[5].events[4] (event "trip-3") — ✅

Added to The message’s route: 2, smtp.example.net, mx.example.org, 250 accepted.

- Note: The result is what `fact-250` states. The leg runs from server to server, the case `fact-ports` names, and both names are example names. The row is added after the 250 reply (m34), which is when that leg is done, and the summary matches the row.

## The sources

None: the judged items cite no source, so none was fetched.
