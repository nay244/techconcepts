```json fact-check
{
  "slug": "ports",
  "base": "b4f914b61b6de7476e7a739c77f1194e1f2e8c0ff5eb5e3f0029ef5c737a8198",
  "hash": "fd11921b66babe9d6119de562020859151be1f416805c9e59d3632a069d2d3ce",
  "checked": "2026-12-26",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "units[0].steps[1] (step \"port-443\")": "✅",
    "units[0].steps[3] (step \"port-3389\")": "✅"
  },
  "sources": [],
  "quotes": {
    "checked": "2026-12-26",
    "count": 0,
    "digest": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
    "files": {}
  }
}
```

# Re-check: ports

Two traced items were judged, each against the Learn parts it traces to and in its place in the list of steps. Neither cites a source, so none was fetched.

## Traced

### units[0].steps[1] (step "port-443") — ✅

Title: Port 443: a second port. Sub: A second connection, told apart by its ports.

- Note: The title and sub hold in this place. The step before used port 80, so 443 is the second server port the learner meets, and this is the browser's second connection.
- Note: Telling the two connections apart by their ports follows from term-connection, which knows a connection by both addresses and both ports. Here both addresses stay the same and both ports differ, so the reason given is the right one.
- Note: A new temporary port for the new connection is fact-temporary and term-temporary. The number 50423 is the story's example value, and it lies inside the range fact-temporary gives.
- Note: Port 443 for the secure version of the site is fact-common. The web server waiting on 443 is term-listen, and its SYN-ACK reply is the second message in fact-handshake.

### units[0].steps[3] (step "port-3389") — ✅

Title: Port 3389: a closed port. Sub: The server refuses the connection.

- Note: The title and sub are term-closed: nothing listens on the port, and a connection to it is refused. They hold in this place, because Remote Desktop starts listening only in the next step.
- Note: Remote Desktop on 3389, connecting to a Windows computer, is fact-common. The words "from another one" are read as "from another computer", which connecting remotely already implies. The sentence does not say that only a Windows computer can connect, so it rules nothing out.
- Note: The reset sent in place of a SYN-ACK is term-reset, fact-closed and fact-handshake. The app reporting a refused connection is fact-closed.
- Note: The table with no row for 3389 is the server's list of listening ports, the kind of list fact-see describes. The step gives the missing row as the sign that nothing is listening, which matches term-listen and term-closed.
- Note: The number 50440 is the story's example of a temporary port, inside the range fact-temporary gives for them.

## Sources

None: the judged items cite no source.
