```json fact-check
{
  "slug": "what-is-ftp",
  "base": "a83d9add89aef0972f45aa9c78b9dcd8e4493909ee5208f2c26cbe9283c51ad2",
  "hash": "bf23a94dec6b4e67e68acff2d36cfcc65382c0f3c272075fc7bfd97b2374d6bc",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].steps[5] (step \"session-close\")": "✅",
    "units[0].steps[5].facts[0] (step \"session-close\", fact \"Command\")": "✅",
    "units[0].steps[5].events[0] (event \"m19\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].practice[0].prompt (question \"second-connection\")": "✅",
    "units[0].practice[1].prompt (question \"wifi-login\")": "✅"
  },
  "sources": [
    { "id": "rfc-959", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 8,
    "digest": "aae6e73440f4dd82f162fb4df73bec4797de8a1cda1aae67bb36318a095c09b1",
    "files": {
      "rfc-959": "f09b1ddf51678bc82db463173f40666c43e6ac03f9a47e873cfefd89b39c2462"
    }
  }
}
```

# Fact-check, re-check: what-is-ftp

## Claims

### units[0].learn.pattern ("pattern") — ✅

Names: Control Connection, Login, PASV, Data Connection, Transfer, QUIT. Text: "The order in passive mode. Every FTP transfer uses two connections: one for commands, a second for the file."

- `rfc-959` §2.2, page 4
  > The communication path between the USER-PI and SERVER-PI for
  > the exchange of commands and replies.
- `rfc-959` §2.2, page 4
  > A full duplex connection over which data is transferred, in a
  > specified mode and type. The data transferred may be a part of
  > a file, an entire file or a number of files.
- `rfc-959` §4.1.1, page 25
  > This command will
  > normally be the first command transmitted by the user after
  > the control connections are made (some servers may require
  > this).
- `rfc-959` §4.1.2, page 28
  > This command requests the server-DTP to "listen" on a data
  > port (which is not its default data port) and to wait for a
  > connection rather than initiate one upon receipt of a
  > transfer command.
- `rfc-959` §4.1.3, page 29
  > The data, when transferred in response to FTP service
- `rfc-959` §4.1.3, page 30
  > commands, shall always be sent over the data connection, except
  > for certain informative replies.
- `rfc-959` §4.1.3, page 30
  > This command causes the server-DTP to accept the data
  > transferred via the data connection and to store the data as
  > a file at the server site.
- `rfc-959` §4.1.1, page 27
  > This command terminates a USER and if file transfer is not
  > in progress, the server closes the control connection.
- Note: RFC 959 defines FTP itself: its two connections, its access commands (USER, QUIT), PASV, and the commands that move a file. The marker is right on each citation.
- Note: The order follows from the commands' own definitions. Login comes first on the control connection, PASV asks the server to wait before a transfer command arrives, the file goes over the data connection, and QUIT ends the session.
- Note: "Every" holds in both modes, because file data always goes over the data connection whichever side opens it. The sentence leaves out that one data connection may carry several files in some modes, and that a user can direct a transfer between two servers, which takes a control connection to each. Neither is the ordinary case.
- Note: The order is limited to passive mode, so it does not contradict the lesson's active mode, which has no PASV step.
- Note: Currency. RFC 959 is an Internet Standard and is not obsoleted. The six RFCs that update it add security, character sets, listing and restart commands, a command registry and virtual hosts; none removes the two connections or changes PASV or QUIT.

## Traced items

### units[0].steps[5] (step "session-close") — ✅

- Note: QUIT as the last step is in the pattern. The 221 reply that closes the control connection is in deep-1. SFTP and FTPS doing the same job with encryption, and FTPS being FTP with TLS, are in fact-safer; SFTP over an encrypted SSH connection is in term-sftp.
- Note: The advice to switch is a looser wording of fact-safer, which labels the two as the safer choice. No Learn part uses the word advice or says how widely FTP is used today. The sentence gives no figure, date or named adviser, and leaves a beginner with the same belief as the Learn part.
- Note: In its place as the last step, after the file's 226 reply and the closed data connection, the order is right.

### units[0].steps[5].facts[0] (step "session-close", fact "Command") — ✅

- Note: QUIT is the pattern's last name, and it is the command this step sends.

### units[0].steps[5].events[0] (event "m19") — ✅

- Note: QUIT comes from the pattern, port 21 as the port for commands from term-port, and TCP from fact-tcp. The addresses are a private one and a documentation one; the time and the client's port are example values. The next event is the 221 reply between the same two ends, so the order is right.

## Unbacked items

### title — ✅

- Note: "FTP" names the subject and claims nothing more.

### units[0].name — ✅

- Note: "FTP" names the subject and claims nothing more.

### units[0].practice[0].prompt (question "second-connection") — ✅

- Note: The premise, that FTP opens a second connection, is stated by lead-1, term-data and the pattern.

### units[0].practice[1].prompt (question "wifi-login") — ✅

- Note: The premise is a person placed to see the login's traffic. Lead-1, term-plain and fact-encrypted say that FTP encrypts nothing and that anyone on the way can read it. The prompt does not claim that every Wi-Fi network exposes its traffic.

## Sources

- `rfc-959`: read in full at the cited pages on the RFC Editor's site on 2026-12-25. The RFC Editor lists it as an Internet Standard, not obsoleted, updated by RFCs 2228, 2640, 2773, 3659, 5797 and 7151. I searched the text of all six for the data connection, PASV and QUIT, and found nothing that changes the claim.
