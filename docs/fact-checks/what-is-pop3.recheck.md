```json fact-check
{
  "slug": "what-is-pop3",
  "base": "72be35745991dfc8410573d7d664e7c7c1014651d273813622130dd25174ca88",
  "hash": "84474ba000fd88ebf4dc1d8836ba3e6874eeb3dcd8a7f21f4848c819465c9115",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "units[0].steps[3] (step \"message-retrieval\")": "✅",
    "units[0].steps[3].deep[1] (step \"message-retrieval\", Go deeper)": "✅"
  },
  "sources": [
    { "id": "google-gmail-pop", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-1939", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 3,
    "digest": "bfb51552cd074f227231b4d0124a0b827caece93241b90c590ef8b3848a862ef",
    "files": {
      "rfc-1939": "1c02e8a3208e33416807597629dfab693354359563d4ae1a9b242374e05886c9",
      "google-gmail-pop": "06b275b2ea0e86fe8fbb431aef96658ed3cb3e3ac63300b60888767691c0754c"
    }
  }
}
```

# Re-check: what-is-pop3

## Items judged

### units[0].steps[3] (step "message-retrieval") — ✅

Text: "Your app retrieves (downloads) each message with **RETR**: RETR 1, then RETR 2. Each comes back whole, headers and text, and your app saves it on the laptop. From now on you can read them with no internet connection, because they are stored on your laptop."

- Note: The command and its job trace to term-retr, the whole message with headers and text to fact-retr, downloading every waiting message to lead-1, the mail ending up on the collecting device to fact-device, and reading with no internet connection to why-2.
- Note: The numbers 1 and 2 are the example's two messages, which the step before it numbers. They are not a further claim about POP3.
- Note: The step sits in the right order, after the mailbox is counted and listed and before anything is deleted.

### units[0].steps[3].deep[1] (step "message-retrieval", Go deeper) — ✅

Text: "Apps set to “leave a copy on the server” stop here and leave the messages where they are, using UIDL to remember what they already have."

- `rfc-1939` §8
  > users and
  > vendors of POP3 clients have discovered that the combination of using
  > the UIDL command and not issuing the DELE command can provide a weak
  > version of the "maildrop as semi-permanent repository" functionality
  > normally associated with IMAP.
- `rfc-1939` §7
  > The unique-id of a message is an arbitrary server-determined
  > string, consisting of one to 70 characters in the range 0x21
  > to 0x7E, which uniquely identifies a message within a
  > maildrop and which persists across sessions.
- `google-gmail-pop` §Step 2: Change your POP settings
  > Change your POP settings so that your emails are left on the server.
- Note: RFC 1939 is the current standard that defines POP3, including its UIDL and DELE commands and what a message's unique-id is.
- Note: Said more loosely than the source: "stop here" means the app skips the deletion. It still ends the session with QUIT, which the lesson's next step teaches. The sentence also leaves out that UIDL is an optional command, that the app itself keeps the list of ids it has seen, and that a server's own policy may still delete old mail.
- Note: The Google page confirms that current mail apps offer the setting. It does not mention UIDL, which rests on the defining standard.
- Note: RFC 1939 is an Internet Standard and is not obsoleted. Of its updates, RFC 2449 keeps UIDL and also describes clients leaving mail on the server, RFC 1957 notes a client that needs UIDL, and RFC 6186 and RFC 8314 do not mention UIDL or DELE.

## Sources

- `google-gmail-pop`: the page is live on Google's own help site and describes the current Gmail product. Checked 2026-12-25.
- `rfc-1939`: the RFC Editor's info page lists it as an Internet Standard (STD 53), updated by RFC 1957, RFC 2449, RFC 6186 and RFC 8314, and not obsoleted. Checked 2026-12-25.
