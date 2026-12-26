# Fact-check: the window beside the map, eight lessons (D32)

Checked 2026-12-25 by `claude-opus-5-6`, on branch `redesign-beats` at `7512c75`. **126 strings: 124 ✅, 2 ❌.**

What was checked: every status word in `src/lesson/beats-windows.ts` and `src/lesson/SceneBeats.tsx`, in each lesson that shows it, at the message that brings it and for as long as it stays; and the DNS resolver's callout. The changes were played through in order with the lessons' own events, so rows that stand still beside a change were read too. "m7" is the event's id; "a / b" is the long form and the phone's. The lessons' sentences were not checked again.

The rule is the project's: true in the ordinary case passes; what would leave a beginner believing something false fails. This file is here, not in `docs/fact-checks/`, because `src/content/registry.ts` reads every `.md` file in that folder as a lesson's report.

**Sources.** Every section named below was opened on the publisher's site in this run, and each RFC's standing read from the RFC Editor's index. TLS 1.3 is cited from RFC 9846 (July 2026), which obsoletes RFC 8446; the lessons cite it too, and the order of the handshake in §2 is the same in both. None of the other RFCs cited is obsoleted.

## The two failures

### 1. HTTPS: "Watcher sees: encrypted data" (phone: "encrypted"), from m8 to the end

- **What a beginner would wrongly believe:** that once the connection is encrypted, someone watching can no longer tell which site it is. The row has just gone from "both addresses" to "the name" to "encrypted data" at the moment encryption starts, so it reads as if encryption replaced them. On the last screen it is the only row left, under a page with a padlock.
- **What is true:** TLS leaves the addresses and ports of every packet in the open (RFC 8404 §3.1.1, RFC 9065 §2.3.2), the name was seen in the ClientHello (RFC 9849 §1), and the sizes and timing still show (RFC 9846 F.3). The lesson's own practice question says so: its right answer is "Which site you went to, but not what you read or typed."
- **Smallest fix (wording, same timing):** `is('which site, not the page', 'which site')`. Or `is('addresses, encrypted data', 'addresses')`.

### 2. SMTP: "Next stop: mx.example.org", once the message is there (m34 to the end)

- **What a beginner would wrongly believe:** that the message has one more server to go to. The window then says "Message: on Sam's server" and "Next stop: mx.example.org" together, but mx.example.org is Sam's server, and the map names it only "Sam's mail server".
- **What is true:** with its 250 that server has accepted the message (RFC 5321 §6.1). It was the next stop only until then.
- **Smallest fix (timing):** take the row away as the 250 lands: `'m34 250': row('Message', is('on Sam’s server'), { 'Next stop': null })`.

## Remarks on strings that pass

1. **"Encrypted" in SMTP, POP3 and IMAP comes one message earlier than in HTTPS and TLS, and is still true.** The mail lessons draw the server's whole flight, ServerHello to Finished, as one message. Everything in it after the ServerHello is already encrypted (RFC 9846 §4.5); when it lands the app has the keys for its own data too (§7.1), and the next thing the app sends, its Finished, is itself encrypted. So nothing crosses in plain text after the word appears. What is left out: the app checks the certificate and sends Finished before it sends anything of its own (§2, §4.5.3), and the password goes well after that. The window says nothing about the certificate in these lessons, and POP3's and IMAP's Learn sections say the app checks it. To match HTTPS and TLS exactly, "encrypted" could wait for the next message: m6 in all three, and m31 in SMTP step 6. With TLS 1.2 it would have to; the lessons show 1.3.
2. **"encrypting"**, the phone's form of "setting up encryption", could be read as "encrypting what I send" while the ClientHello has just crossed in plain text. Between "not encrypted" and "encrypted" it reads as a change under way, so it passes. "setting up" has as many letters and no second reading.
3. **IMAP's Connection row** loses "encrypted" for "waiting for new mail" at m18 and gets it back, marked as new, at m22. Each is true, but encryption never stopped. "waiting, encrypted" at m18 would leave no doubt.
4. **Not a fact, but wrong as a sentence:** the window's name for a screen reader is built as "<name>, at <address>", which in SMTP gives "Your message, at “Saturday?”".

## Every string

### what-is-http, "Your browser", http://example.net

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | IP address: not known yet | start to m2 | RFC 1034 §5.2.1 |  |
| ✅ | IP address: 203.0.113.80 | m2 ANSWER to m7 | RFC 1034 §5.2.1 | The resolver gives the browser the address for the name. Example address (RFC 5737). |
| ✅ | Connection: not open yet | start to m4 | RFC 9293 §3.5, figure 6 | True while the SYN is out as well: the browser is in SYN-SENT. |
| ✅ | Connection: open | m4 SYN-ACK to m7 | RFC 9293 §3.5 figure 6, §3.10.7.3 | The laptop is ESTABLISHED on receiving the SYN-ACK, before its own ACK leaves. The server gets there one message later, and the window is the browser's. |
| ✅ | the page as HTML (link, img and h1 lines) | m7 200 OK to m9 | RFC 9110 §15.3.1; HTML §13.1.2.3 | A 200 to GET carries the page. Attribute values without quotes are allowed HTML. |
| ✅ | the page drawn, its logo still missing | m9 200 OK to m11 | HTML §4.6.8.23 (stylesheet) | A stylesheet linked from the page holds drawing back; an image does not. |
| ✅ | the page drawn, with its logo | m11 200 OK to the end | HTML §4.8.4.3 (images) |  |

### what-is-tcp, "Your browser", example.net

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Connection: not open yet | start to m1 | RFC 9293 §3.3.2 |  |
| ✅ | Connection: asked for | m1 SYN to m2 | RFC 9293 §3.5 |  |
| ✅ | Connection: open | m2 SYN-ACK to m12 | RFC 9293 §3.5 figure 6, §3.10.7.3 | As in HTTP. From m3 on it is true of both ends. |
| ✅ | Request: not sent yet | start to m4 | RFC 9293 §3.5 |  |
| ✅ | Request: sent, 120 bytes | m4 to m5 | RFC 9293 §3.4 | Sent and not yet acknowledged: that is all the browser knows. |
| ✅ | Request: all arrived | m5 ACK 121 to the end | RFC 9293 §3.4 | The ACK is cumulative: 121 says bytes 1 to 120 are in. |
| ✅ | Page: nothing yet | start to m6 | RFC 9293 §3.4 |  |
| ✅ | Page: 1 | m6 to m8 | RFC 9293 §3.4 | Rightly unchanged when piece 2 is lost (m7): the laptop cannot know yet. |
| ✅ | Page: 2 missing | m8 to m10 | RFC 9293 §3.10.7.4, §3.4 | Piece 3 begins past the next byte expected, so the gap shows only now. |
| ✅ | Page: 3 held | m8 to m10 | RFC 9293 §3.10.7.4 (SHLD-31) | A segment that begins past the gap is kept for later. |
| ✅ | Page: 1, 2, 3 | m10 to m11 | RFC 9293 §3.10.7.4 |  |
| ✅ | Page: complete | m11 ACK 4381 to the end | RFC 9293 §3.4 | Already true at m10; the word waits for the ACK that says so. |
| ✅ | Connection: closing | m12 FIN to m13 | RFC 9293 §3.6 case 1 |  |
| ✅ | Connection: both closing | m13 FIN-ACK to m14 | RFC 9293 §3.6 figure 12 | Both FINs have been sent; the server is in LAST-ACK. |
| ✅ | Connection: closed | m14 ACK to the end | RFC 9293 §3.6 figure 12, §3.6.1 | Loose: the server is CLOSED here, and the laptop, which closed first, waits in TIME-WAIT. No more data can cross and neither program has the connection. The step's Go deeper teaches the wait. |

### what-is-https, "Your browser", techconcepts.app

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | IP address: not known yet | start to m2 | RFC 1034 §5.2.1 |  |
| ✅ | IP address: 198.51.100.7 | m2 to m7 | RFC 1034 §5.2.1 |  |
| ✅ | Connection: not open yet | start to m3 | RFC 9293 §3.3.2 |  |
| ✅ | Connection: asked for | m3 SYN to m4 | RFC 9293 §3.5 |  |
| ✅ | Connection: open, not encrypted / not encrypted | m4 SYN-ACK to m6 | RFC 9293 §3.5; RFC 9846 §2 |  |
| ✅ | Connection: setting up encryption / encrypting | m6 CLIENT HELLO to m8 | RFC 9846 §2 | The handshake is not complete. The short form reads as "turning encryption on", between "not encrypted" and "encrypted". See remark 2. |
| ✅ | Connection: encrypted | m8 FINISHED (laptop) to m12 | RFC 9846 §2, §4.5.3 | Late rather than early: after the ServerHello the handshake messages are encrypted already. Here both sides have sent Finished, and page data may flow both ways. |
| ✅ | Certificate: received | m7 SERVER HELLO to m8 | RFC 9846 §2, §4.5.1 | The step draws the server's whole flight as one message. Received is not yet checked, and the row says only that. |
| ✅ | Certificate: checked | m8 FINISHED to m9 | RFC 9846 §4.5.2, §4.5.3; RFC 5280 §6.1; RFC 9525 §6.3 | The browser checks before it sends Finished, so by this moment it is done. |
| ✅ | Page: asked for | m9 to m10 | RFC 9110 §9.3.1 |  |
| ✅ | Page: received | m10 to m12 | RFC 9110 §15.3.1 | Received, not drawn: the stylesheet is still to come. |
| ✅ | the page drawn, with a padlock by the address | m12 to the end | HTML §4.6.8.23; RFC 9846 §4.5.3 | Drawn when the stylesheet is in. The browser could show the padlock sooner; nothing false is said. |
| ✅ | Watcher sees: nothing yet | start to m1 | RFC 9076 §5.1 | Nothing has been sent. |
| ✅ | Watcher sees: the name | m1 LOOKUP to m2 | RFC 9076 §5.1 | Plain DNS, the ordinary case; the step names encrypted DNS as the exception. |
| ✅ | Watcher sees: name and address / name, IP | m2 ANSWER to m3 | RFC 9076 §5.1 | The answer carries both. |
| ✅ | Watcher sees: both addresses / addresses | m3 SYN to m6 | RFC 9065 §2.3.2; RFC 8404 §3.1.1 | Every packet shows where it is from and to. Ports show as well. |
| ✅ | Watcher sees: the name (second time) | m6 CLIENT HELLO to m8 | RFC 6066 §3; RFC 9849 §1 | The name crosses in plain text in the ClientHello, unless ECH hides it. The addresses still show too. True through m7: the certificate itself is encrypted. |
| ❌ | Watcher sees: encrypted data / encrypted | m8 FINISHED to the end | RFC 8404 §3.1.1; RFC 9065 §2.3.2; RFC 9849 §1; RFC 9846 F.3 | See failure 1. |

### what-is-tls, "Your browser", techconcepts.app

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Connection: open, not encrypted / not encrypted | start to m1 | RFC 9293 §3.5; RFC 9846 §2 | The lesson begins with TCP connected. |
| ✅ | Connection: setting up encryption / encrypting | m1 to m6 | RFC 9846 §2 | Holds through the certificate and both Finished messages. See remark 2. |
| ✅ | Connection: encrypted | m6 FINISHED (laptop) to m9 | RFC 9846 §2, §4.5.3 | Both sides have sent and checked Finished once this is taken in. The server is checked by then (m4). |
| ✅ | Connection: closing | m9 CLOSE NOTIFY to m10 | RFC 9846 §6.1 | One direction is finished. |
| ✅ | Connection: closed | m10 CLOSE NOTIFY to the end | RFC 9846 §6.1 | True of the TLS connection: neither side will send more. TCP closes underneath straight after, which the step says. |
| ✅ | Shared keys: not made yet | start to m1 | RFC 9846 §2 |  |
| ✅ | Shared keys: public half sent | m1 CLIENT HELLO to m2 | RFC 9846 §4.3.8 | The key share is the public part; the lesson's own words are "public half". |
| ✅ | Shared keys: made | m2 SERVER HELLO to m7 | RFC 9846 §4.3.8, §7.1 | With the server's share the browser has the shared secret and the first keys. The page's own keys come from the same secret a few messages later. |
| ✅ | Server: not checked yet | start to m3 | RFC 9846 §2 |  |
| ✅ | Server: certificate checked / cert. checked | m3 CERTIFICATE to m4 | RFC 5280 §6.1; RFC 9525 §6.3; RFC 9846 §4.5.1 | Name and signer can be checked now. Shown as on its way, not done, which is right: a copy of a certificate proves nothing by itself. |
| ✅ | Server: checked | m4 CERT VERIFY to the end | RFC 9846 §4.5.2 | The signature proves the server holds the certificate's key. |
| ✅ | Page: asked for | m7 to m8 | RFC 9110 §9.3.1 |  |
| ✅ | Page: received | m8 to the end | RFC 9110 §15.3.1 |  |

### what-is-ssh, "Your terminal", srv.example.net

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Connection: not open yet | start to m1 | RFC 9293 §3.3.2 |  |
| ✅ | Connection: asked for | m1 SYN to m2 | RFC 9293 §3.5 |  |
| ✅ | Connection: open, not encrypted / not encrypted | m2 SYN-ACK to m7 | RFC 9293 §3.5; RFC 4253 §7.3 | The version lines and the lists of methods do cross unencrypted. |
| ✅ | Connection: methods agreed | m7 KEXINIT (server) to m8 | RFC 4253 §7.1 | With both lists in hand each side picks the same method: the first on the client's list that the server has. |
| ✅ | Connection: making keys | m8 KEX INIT to m11 | RFC 4253 §8, §7.3 | At m10 the laptop has its keys and uses them to send; the exchange ends only with both NEWKEYS. |
| ✅ | Connection: encrypted | m11 NEWKEYS (server) to m19 | RFC 4253 §7.3 | Both directions use the new keys from here. The host key was checked before. |
| ✅ | Server: not checked yet | start to m9 | RFC 4253 §8 |  |
| ✅ | Server: host key matches / key matches | m9 KEX REPLY to m10 | RFC 4251 §4.1; RFC 4253 §8 step 3 | The key is compared with the laptop's own list. Shown as on its way: the signature is still to be checked. |
| ✅ | Server: checked | m10 NEWKEYS (laptop) to m16 | RFC 4253 §8 step 3, §7.3 | The laptop checks the key and the signature before it sends NEWKEYS. |
| ✅ | Login: not yet | start to m12 | RFC 4252 §7 |  |
| ✅ | Login: asked, as alex | m12 USERAUTH to m13 | RFC 4252 §7 |  |
| ✅ | Login: key allowed | m13 PK OK to m14 | RFC 4252 §7 | The key would be accepted; nobody is logged in yet, and the row is not marked done. |
| ✅ | Login: signature sent | m14 to m15 | RFC 4252 §7 |  |
| ✅ | Login: alex, with a key / alex | m15 SUCCESS to m19 | RFC 4252 §7 |  |
| ✅ | Session: asked for | m16 CHANNEL OPEN to m17 | RFC 4254 §5.1, §6.1 |  |
| ✅ | Session: open | m17 CONFIRM to m18 | RFC 4254 §5.1 |  |
| ✅ | Session: shell asked for | m18 SHELL to m19 | RFC 4254 §6.2, §6.5 |  |
| ✅ | alex@srv:~$ | m19 PROMPT to m21 | RFC 4254 §5.2, §6.5 | Made-up prompt. |
| ✅ | alex@srv:~$ l, then ls | m21 and m23, each as its echo lands | RFC 4254 §5.2 | Rightly shown on the echo, not on the key press. |
| ✅ | ls, then notes.txt, reports, site | m25 OUTPUT to the end | RFC 4254 §5.2 | A real terminal prints a new prompt under the output; left out. |

### what-is-smtp, "Your message", "Saturday?"

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Message: on your laptop | start to m17 | RFC 5321 §4.1.1.4 | Nothing of the message itself goes before DATA is answered. |
| ✅ | Message: on its way | m17 and m33, as each sets off | RFC 5321 §4.1.1.4 | The laptop, and then your server, is still responsible until the 250. |
| ✅ | Message: on your server | m18 250 to m33 | RFC 5321 §4.1.1.4, §6.1; RFC 6409 §3.1 | The 250 is the server taking responsibility. Holds through the lookup and the whole of step 5. |
| ✅ | Message: on Sam's server | m34 250 to the end | RFC 5321 §6.1 | On the server, not yet read by Sam: the row claims only that. |
| ✅ | Connection: not open yet | start to m1 | RFC 9293 §3.3.2 |  |
| ✅ | Connection: asked for | m1 to m2, m21 to m22 | RFC 9293 §3.5 |  |
| ✅ | Connection: open, not encrypted / not encrypted | m2 to m4, m22 to m27 | RFC 9293 §3.5; RFC 8314 §3.3; RFC 3207 §4 | On port 465 TLS starts at once; on port 25 the greeting and EHLO do cross in plain text. |
| ✅ | Connection: encryption asked for / TLS asked for | m27 STARTTLS to m29 | RFC 3207 §4 | Still plain text, and through m28: the 220 only says the server is ready to start. |
| ✅ | Connection: setting up encryption / encrypting | m4 to m5, m29 to m30 | RFC 9846 §2; RFC 3207 §4 | See remark 2. |
| ✅ | Connection: encrypted, to your server | m5 TLS HELLO (server) to m11 | RFC 9846 §2, §4.5, §4.5.3, §7.1; RFC 8314 §3.3 | One message earlier than in HTTPS and TLS. Still true. See remark 1. |
| ✅ | Connection: encrypted, to Sam's server | m30 TLS HELLO (server) to the end | RFC 9846 §2, §4.5.3; RFC 3207 §4.1 | As above. Between servers the certificate is often not verified; the window does not claim it was. |
| ✅ | Login: not yet | start to m9 | RFC 4954 §4 |  |
| ✅ | Login: password sent | m9 AUTH to m10 | RFC 4954 §4 | AUTH PLAIN carries it in the one command. |
| ✅ | Login: accepted | m10 235 to m13 | RFC 4954 §4 |  |
| ✅ | From: alex@example.net | m11 MAIL FROM to m19 | RFC 5321 §4.1.1.2 |  |
| ✅ | To: sam@example.org | m13 RCPT TO to m21 | RFC 5321 §4.1.1.3 |  |
| ✅ | Next stop: being looked up | m19 MX QUERY to m20 | RFC 5321 §5.1 |  |
| ❌ | Next stop: mx.example.org | m20 MX ANSWER to the end | RFC 5321 §5.1, §6.1 | True from m20 until m34; false from m34. See failure 2. |

### what-is-pop3, "Your mail app", mail.example.net

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Connection: not open yet | start to m1 | RFC 9293 §3.3.2 |  |
| ✅ | Connection: asked for | m1 to m2 | RFC 9293 §3.5 |  |
| ✅ | Connection: open, not encrypted / not encrypted | m2 to m4 | RFC 9293 §3.5; RFC 8314 §3.1 |  |
| ✅ | Connection: setting up encryption / encrypting | m4 to m5 | RFC 9846 §2; RFC 8314 §3.1 | See remark 2. |
| ✅ | Connection: encrypted | m5 TLS HELLO (server) to m24 | RFC 9846 §2, §4.5, §4.5.3, §7.1; RFC 8314 §3.1 | See remark 1. |
| ✅ | Connection: closed | m24 +OK BYE to the end | RFC 1939 §6 | The server closes the TCP connection as soon as it has sent this reply. The FINs are left out. |
| ✅ | Login: not yet | start to m7 | RFC 1939 §4 |  |
| ✅ | Login: name sent | m7 USER to m9 | RFC 1939 §7 (USER) |  |
| ✅ | Login: password sent | m9 PASS to m10 | RFC 1939 §7 (PASS) |  |
| ✅ | Login: accepted | m10 +OK to m14 | RFC 1939 §7 (PASS), §4 |  |
| ✅ | On the server: not checked yet / not checked | start to m12 | RFC 1939 §5 (STAT) |  |
| ✅ | On the server: 2 messages | m12 +OK 2 to m14 | RFC 1939 §5 (STAT) |  |
| ✅ | On the server: 1, 2 | m14 +OK to m20 | RFC 1939 §5 (LIST, RETR) | Still both there after each download: RETR deletes nothing. |
| ✅ | On the server: 1 marked, 2, then both marked | m20 and m22 to m24 | RFC 1939 §5 (DELE) | Marked, and still there until QUIT. |
| ✅ | On the server: empty | m24 +OK BYE to the end | RFC 1939 §6 | The server removes the marked messages and then replies, so it is true as the reply lands. |
| ✅ | On this laptop: none yet | m14 to m16 | RFC 1939 §5 (RETR) |  |
| ✅ | On this laptop: 1, then 1, 2 | m16 and m18 to the end | RFC 1939 §5 (RETR) |  |

### what-is-imap, "Your mail app", mail.example.net

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Connection: not open yet | start to m1 | RFC 9293 §3.3.2 |  |
| ✅ | Connection: asked for | m1 to m2 | RFC 9293 §3.5 |  |
| ✅ | Connection: open, not encrypted / not encrypted | m2 to m4 | RFC 9293 §3.5; RFC 8314 §3.2 |  |
| ✅ | Connection: setting up encryption / encrypting | m4 to m5 | RFC 9846 §2; RFC 8314 §3.2 | See remark 2. |
| ✅ | Connection: encrypted | m5 TLS HELLO (server) to m18, m22 to the end | RFC 9846 §2, §4.5, §4.5.3, §7.1; RFC 8314 §3.2 | See remarks 1 and 3. |
| ✅ | Connection: waiting for new mail / waiting | m18 + IDLING to m22 | RFC 2177 §3 | IDLE stays active until the server has DONE and gives its tagged OK. Still encrypted meanwhile. See remark 3. |
| ✅ | Login: not yet | start to m7 | RFC 9051 §6.2.3 |  |
| ✅ | Login: password sent | m7 LOGIN to m8 | RFC 9051 §6.2.3 |  |
| ✅ | Login: accepted | m8 a1 OK to m12 | RFC 9051 §6.2.3 |  |
| ✅ | On the server: not opened yet / not opened | start to m10 | RFC 9051 §6.3.2 | It is the inbox that is not opened: SELECT opens it. |
| ✅ | On the server: 2 messages | m10 2 EXISTS to m12 | RFC 9051 §6.3.2, §7.4.1 |  |
| ✅ | On the server: 1, 2 unread | m12 HEADERS to m16 | RFC 9051 §2.3.2, §6.4.5 | Rightly still unread at m14: the app fetches with BODY.PEEK, which does not set \Seen. |
| ✅ | On the server: 1, 2 | m16 a5 OK to m19 | RFC 9051 §6.4.6, §2.3.2 | No word means read; it changes on the server's OK. |
| ✅ | On the server: 3 unread | m19 SMTP to the end | RFC 9051 §2.3.2, §7.4.1 | True of the server at m19, one message before the app is told. The row is about the server. At m24 the details are asked for without marking it read. |
| ✅ | On screen: the list | m12 to m14, m24 to the end | RFC 9051 §6.4.5 |  |
| ✅ | On screen: message 2 | m14 MESSAGE to m20 | RFC 9051 §6.4.5 |  |
| ✅ | On screen: new mail | m20 3 EXISTS to m24 | RFC 9051 §7.4.1; RFC 2177 §3 | The app knows there is one more message, not yet who it is from; the words say no more. |

### The map (src/art/scenes/net-map.ts)

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | DNS resolver: turns names into IP addresses | every map that shows its second lines | RFC 1034 §5.2.1; RFC 9499 §6 | Its ordinary job for a browser. It gives other answers too, such as the MX record in SMTP step 4, whose reply here also carries the address. |

Not listed, because they state nothing about the network: the windows' names, and the addresses in their bars, which match each lesson's own example names.
