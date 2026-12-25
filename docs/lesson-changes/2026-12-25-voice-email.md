# SMTP, POP3 and IMAP in the new voice: every changed sentence

Batch 3 of the voice rewrite (`docs/voice.md`, direction 2.157), started by the owner on 2026-12-25. All three lessons have passed their fact-checks: IMAP 121 of 121 items on its first check, SMTP 144 of 147 and POP3 111 of 113 on a full check, and their last items on a short re-check. The tables are made by a script from the two versions, so nothing is left out. A sentence that appears in two places (the hook and the summary) is listed once.

Step titles, step order, the drawings and which practice answer is right are unchanged. The label on the map that said LETTER now says MESSAGE. One technical field changed: SMTP's last reply, "250 OK: delivered", is "250 OK: accepted".

## Look at these first

1. **SMTP: 250 does not mean delivered.** The old last step said the 250 reply meant the email was in Sam's mailbox. It only means Sam's server has accepted the message, so the reply, the quick fact and the table row now say that. The fact-checker found it.
2. **An email is now a message, never a letter**, and the post office comparisons are gone from all three: the post in SMTP, the post office box in POP3, the filing cabinet in IMAP. "Envelope" stays in SMTP, because it is the protocol's own word, and it is now defined.
3. **POP3 and IMAP now show an OSI badge: layer 7, Application**, like SMTP. They showed none before, because the lessons were marked as spanning layers. The rule for that badge changed today, and two publishers each put them at layer 7.
4. **POP3 no longer says an app set to leave a copy "never deletes".** Outlook can leave a copy and still clear it after some days.
5. **POP3's history line is gone** ("the days of dial-up and one computer each"). It now says what POP3 was designed for: computers that can't stay connected.
6. **POP3 no longer says RETR is short for "retrieve"**, since no source says so. The step says the app "retrieves (downloads)" each message.
7. **Five new sources:** two IETF documents (RFC 1733 on how mail apps use a server, RFC 5465 on IMAP push), and AWS, JumpCloud and freeCodeCamp for the badges.

## SMTP (91 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Table, title | The letter’s trip | The message’s route |
| 2 | Table, line under its title | one handover at a time | one server at a time |
| 3 | Table, when empty | Not sent yet. The letter is still on the laptop. | Not sent yet. The message is still on the laptop. |
| 4 | Summary | When you press Send, your email doesn’t go straight to your friend. It goes to your mail server, which finds your friend’s mail server and hands it over. SMTP is the language of both handovers, and you can read most of it: short commands and numbered replies. | When you press Send, your email goes to your own mail server first. That server finds your friend’s mail server and passes the message on. SMTP is the protocol used for both steps: the rules for sending email from an app to a server, and from one server to the next. Most of it is readable text: short commands and numbered replies. |
| 5 | Scene title | Your letter goes to your mail server, then to Sam’s | Your message goes to your mail server, then Sam’s |
| 6 | Overview, description | It works like the post. You drop the letter at your local post office, which looks up where the address is and passes it to the post office there. Here, alex@example.net writes to sam@example.org: two servers, two handovers. | Every mail server speaks SMTP, so anyone can email anyone, whatever app or provider each person uses. Here alex@example.net writes to sam@example.org. The app hands the message to Alex’s mail server, smtp.example.net. That server asks DNS which server takes mail for example.org, and delivers the message there. If it can’t deliver it, it tells Alex. |
| 7 | Step 1, line under the title | A sealed line to your mail server | An encrypted connection to your mail server |
| 8 | Step 1, narrative | Your mail app opens a line to your own mail server, smtp.example.net. First the usual TCP hello. Then the two set up encryption, so your password and your letter can’t be read on the way. That seal is **TLS**, and the port they meet on, 465, is one of the ports for **sending mail from an app**. | Your mail app opens a connection to your own mail server, smtp.example.net: an agreed two-way path for data between the two computers. TCP sets it up with three short messages, SYN, SYN-ACK and ACK. Then comes a **TLS** handshake, which agrees on keys and checks the server’s certificate (its proof of who it is), so your password and message are encrypted: readable only by the two ends. The app connects to port 465, one of the ports for **sending mail from an app**. A port number says which program the data is for. |
| 9 | Step 1, quick fact | SYN, SYN-ACK, ACK, then TLS hellos | SYN, SYN-ACK, ACK, then ClientHello and ServerHello |
| 10 | Step 1, quick fact’s label | Why sealed | Why encrypted |
| 11 | Step 1, log line | Hello, can we talk? | Asks to open a connection. |
| 12 | Step 1, log line | Yes, I hear you. | Accepts the connection. |
| 13 | Step 1, log line | Connected. | Confirms. The connection is open. |
| 14 | Step 1, log line | Let’s seal this line. Here’s what I can do. | Asks for an encrypted connection and offers its encryption methods. |
| 15 | Step 1, log line | Agreed. Here’s my ID card, my certificate, to prove I’m smtp.example.net. | Picks an encryption method and sends its certificate. |
| 16 | Step 1, laptop’s status | Connected, sealed | Encrypted |
| 17 | Step 2, line under the title | Say hello, then log in | The server lists what it supports, and you log in |
| 18 | Step 2, narrative | The server speaks first: “220, ready.” Every reply starts with a three-digit **reply code**, and a 2 in front means good. Your app says hello with **EHLO**, and the server lists what it can do. Then your app logs in with **AUTH**, so the server knows you may send as alex@example.net. “235, you’re in.” | The server sends the first message, a 220 reply that says it is ready. Every reply starts with a three-digit **reply code**, and a 2 in front means success. Your app sends **EHLO**, and the server lists what it supports. Then your app logs in with **AUTH**, which shows the server that you may send as alex@example.net. The 235 reply means the login worked. |
| 19 | Step 2, Go deeper | AUTH PLAIN sends the username and password, which is why the line was sealed first. | AUTH PLAIN sends the username and password as they are, which is why the connection was encrypted first. |
| 20 | Step 2, quick fact’s label | Hello | Starts with |
| 21 | Step 2, log line | 220: smtp.example.net, ready when you are. | Replies 220: smtp.example.net is ready. |
| 22 | Step 2, log line | Hello, I’m Alex’s laptop. | Sends EHLO and gives its address. |
| 23 | Step 2, log line | 250: hello. I can do AUTH and PIPELINING. | Replies 250: it supports AUTH and PIPELINING. |
| 24 | Step 2, log line | Logging in as alex@example.net, with my password. | Logs in as alex@example.net with the password. |
| 25 | Step 2, log line | 235: you’re logged in. | Replies 235: login accepted. |
| 26 | Step 3, line under the title | The envelope first, then the letter | Send the addresses, then the message |
| 27 | Step 3, narrative | Like a paper letter, an email has an envelope and a letter inside. The app gives the envelope first: **MAIL FROM** alex@example.net, then **RCPT TO** sam@example.org. Then **DATA**, the server says “go ahead”, and the app sends the letter: subject, other headers and text. “250, queued.” Your mail server has it now, and your app’s part is done. | The app first sends the **envelope**, the addresses the servers deliver by: **MAIL FROM** alex@example.net, then **RCPT TO** sam@example.org. They are separate from the From and To you see. Then the app sends **DATA**, the server replies 354 to say go ahead, and the app sends the message: subject, other headers and text. The reply “250, queued” means your mail server now has it, and your app’s part is done. |
| 28 | Step 3, Go deeper | The From: and To: you see are headers inside the letter and can be different, which is how forged senders work; SPF, DKIM and DMARC check for that. | The From: and To: you see are headers inside the message, and they can differ from the envelope. That is how a sender can be forged. SPF, DKIM and DMARC check for that. |
| 29 | Step 3, Go deeper | The letter ends with a line holding a single dot, and 354 means “start sending, end with a dot”. | The message ends with a line holding a single dot. The 354 reply means “start sending, end with a dot”. |
| 30 | Step 3, quick fact’s label | Letter | Message |
| 31 | Step 3, log line | This is from alex@example.net. | Gives the sender’s address, alex@example.net. |
| 32 | Step 3, laptop’s status | Sending the letter | Sending the message |
| 33 | Step 3, log line | 250: OK. | Replies 250: OK. |
| 34 | Step 3, log line | It’s for sam@example.org. | Gives the recipient’s address, sam@example.org. |
| 35 | Step 3, log line | Here comes the letter. | Asks to send the message. |
| 36 | Step 3, log line | 354: go ahead. End with a line holding just a dot. | Replies 354: send it, and end with a line holding just a dot. |
| 37 | Step 3, label on the map | LETTER | MESSAGE |
| 38 | Step 3, log line | Subject: Saturday? Hi Sam, are we still on for Saturday? … | Sends the message: “Subject: Saturday? Hi Sam, are we still on for Saturday? …” |
| 39 | Step 3, log line | 250: got it. It’s queued for delivery. | Replies 250: message queued for delivery. |
| 40 | Step 4, narrative | Your mail server looks at the address: sam@**example.org**. To find who takes mail for example.org, it asks DNS for a special record, the **MX record**, short for mail exchanger. The answer: “Mail for example.org goes to mx.example.org, at 198.51.100.88.” | Your mail server looks at the address, sam@**example.org**. It needs to know which server takes mail for example.org, so it asks DNS for the domain’s **MX record** (MX stands for mail exchanger). The answer names mx.example.org, at 198.51.100.88. |
| 41 | Step 4, log line | Which server takes mail for example.org? | Asks which server takes mail for example.org. |
| 42 | Step 4, log line | mx.example.org, at 198.51.100.88. | Answers: mx.example.org, at 198.51.100.88. |
| 43 | Step 5, line under the title | Post office to post office | Your server connects to Sam’s and turns on encryption |
| 44 | Step 5, narrative | Now your mail server connects to Sam’s, on port 25, the port servers use between themselves. The same TCP hello, the same 220 greeting, the same EHLO. Port 25 starts unsealed, so your server asks to switch encryption on with **STARTTLS**, and the two do a TLS handshake before the letter crosses. | Your mail server now connects to Sam’s on port 25, the port servers use to pass mail to each other. As before, TCP opens the connection, Sam’s server sends its 220 greeting and your server sends EHLO. Port 25 starts unencrypted, so your server sends **STARTTLS** to ask for encryption. The two then do a TLS handshake before the message is sent. |
| 45 | Step 5, Go deeper | There’s no AUTH here: Sam’s server accepts mail for its own users from anyone, then filters it. | There’s no AUTH here: Sam’s server takes mail for its own users without a login, though it can still refuse a message under its own rules. |
| 46 | Step 5, quick fact’s label | Seal | Encryption |
| 47 | Step 5, log line | 220: mx.example.org, ready. | Replies 220: mx.example.org is ready. |
| 48 | Step 5, log line | Hello, I’m smtp.example.net. | Sends EHLO and gives its name. |
| 49 | Step 5, log line | 250: hello. I can do STARTTLS and PIPELINING. | Replies 250: it supports STARTTLS and PIPELINING. |
| 50 | Step 5, log line | Let’s seal this line before I go on. | Asks to turn on TLS encryption. |
| 51 | Step 5, log line | 220: go ahead. | Replies 220: ready to start TLS. |
| 52 | Step 5, log line | Here’s what I can do. | Asks for an encrypted connection and offers its encryption methods. |
| 53 | Step 5, log line | Agreed. Here’s my certificate for mx.example.org. | Picks an encryption method and sends its certificate. |
| 54 | Step 6, line under the title | Envelope, letter, 250 | Sam’s server accepts the message |
| 55 | Step 6, narrative | Your server hands the letter over the same way your app did: envelope, then letter. After the seal it says EHLO again, as the rules ask. Then it sends MAIL FROM, RCPT TO and DATA together to save time, and gets three replies back at once. “250, delivered.” The letter now waits in Sam’s mailbox until Sam’s app collects it, which is the job of POP3 and IMAP. | Your server sends the message the same way your app did: envelope first, then the message. It first sends EHLO again, because the session starts over once encryption is on. Then it sends MAIL FROM, RCPT TO and DATA together to save time, and gets three replies back together. The final 250 means Sam’s server has accepted the message. It waits in Sam’s mailbox until Sam’s app collects it with POP3 or IMAP. |
| 56 | Step 6, Go deeper | Every server adds a Received: line to the letter’s headers, so you can trace its path. | Every server adds a Received: line to the message’s headers, so you can trace its path. |
| 57 | Step 6, Go deeper | If delivery fails for good (5xx), your server sends you a bounce; if it’s temporary (4xx), it keeps trying for a few days. | If delivery fails for good (5xx), your server sends you a bounce, a message saying it couldn’t be delivered. If the failure is temporary (4xx), it keeps trying for a few days. |
| 58 | Step 6, quick fact | 250: in Sam’s mailbox | 250: Sam’s server has it |
| 59 | Step 6, log line | From alex@example.net, for sam@example.org, and here comes the letter. | Sends MAIL FROM, RCPT TO and DATA together. |
| 60 | Step 6, log line | 250 OK, 250 OK, 354 go ahead. | Replies 250, 250 and 354: go ahead. |
| 61 | Step 6, log line | The letter, with one more Received: line on top. | Sends the message, with one more Received: line at the top. |
| 62 | Step 6, log line | 250: delivered to Sam’s mailbox. | Replies 250: message accepted. |
| 63 | Step 6, packet’s info | 250 OK: delivered | 250 OK: accepted |
| 64 | Step 6, table cell | 250 delivered | 250 accepted |
| 65 | Learn, lead | Two handovers in the same short language: your app to your server, then your server to Sam’s. | SMTP is the protocol used for both steps, the rules for sending email from your app to your server, and from your server to Sam’s. Most of it is readable text: short commands and numbered replies. |
| 66 | Learn, term “Outgoing mail server” | Your post office for sending | The server your mail app sends your messages to |
| 67 | Learn, term “EHLO” | The hello that starts the talk | The command a sender starts with, asking what the server supports |
| 68 | Learn, term “AUTH” | Proving you may send | How your app logs in, so the server knows you may send |
| 69 | Learn, term “MAIL FROM, RCPT TO” | The envelope: who from, who to | The envelope: the addresses servers deliver by, separate from the From and To you see |
| 70 | Learn, term “DATA” | The letter itself | The command that sends the message itself |
| 71 | Learn, term “MX record” | “Which server takes their mail?” | The DNS record naming the server that takes a domain’s mail |
| 72 | Learn, term “STARTTLS” | Switching a plain line to a sealed one | The command that turns on TLS encryption for a plain connection |
| 73 | Learn, pattern | Every handover goes this way, app to server or server to server. | Both steps follow this order, app to server and server to server. |
| 74 | Learn, why | Because every mail server speaks SMTP, anyone can email anyone, whatever app or provider each of you uses. | Every mail server speaks SMTP, so anyone can email anyone, whatever app or provider each person uses. |
| 75 | Learn, Go deeper | On its own, SMTP doesn’t check who a letter is really from. | On its own, SMTP doesn’t check who a message is really from. |
| 76 | Learn, Go deeper | SPF lists the servers allowed to send for a domain, DKIM signs each letter, and DMARC says what to do when those checks fail. | SPF lists the servers allowed to send for a domain, DKIM signs each message, and DMARC says what to do when those checks fail. |
| 77 | Learn, Go deeper | Codes worth knowing: 220 ready, 221 bye, 235 logged in, 250 OK, 354 send the letter, 421 try later, 550 no such mailbox. | Codes worth knowing: 220 ready, 221 bye, 235 logged in, 250 OK, 354 send the message, 421 try later, 550 no such mailbox. |
| 78 | Learn, fact’s label | The letter | The message |
| 79 | Learn, facts | opened by a handshake of three messages (SYN, SYN-ACK, ACK) | an agreed two-way path for data between two computers, opened by a handshake of three messages (SYN, SYN-ACK, ACK); port numbers say which program the data is for |
| 80 | Learn, fact’s label | TLS seal | TLS encryption |
| 81 | Learn, facts | a handshake: the ClientHello says what the app can do; the server answers with ServerHello, its certificate and Finished, and the app checks the certificate’s name; after it, everything is encrypted | a handshake that agrees on keys: the ClientHello asks for an encrypted connection and offers encryption methods; the server picks one and answers with ServerHello, its certificate (which proves who it is) and Finished, and the app checks the certificate’s name; after it, everything is encrypted, readable only by the two ends |
| 82 | Learn, fact’s label | Letter ends with | Message ends with |
| 83 | Learn, fact’s label | 250 after the letter | 250 after the message |
| 84 | Learn, facts | the server has taken the letter: it delivers it, or tells you if it can’t | the server has taken the message: it delivers it, or tells you if it can’t |
| 85 | Learn, facts | the talk starts over, so the sender says EHLO again | the session starts over, so the sender sends EHLO again |
| 86 | Learn, facts | each server that takes the letter adds a line at the top of its headers | each server that takes the message adds a line at the top of its headers |
| 87 | Learn, facts | no login: a server takes mail for its own users, then filters it | no login: a server takes mail for its own users, and can still refuse it under its own rules |
| 88 | Learn, facts | the server lists what it can do | the server lists what it supports |
| 89 | Practice, answer | Sam has read the letter. | Sam has read the message. |
| 90 | Practice, feedback | Not quite. SMTP never knows whether anyone has read a letter. 250 queued only means your server took it. | Not quite. 250 queued only means your server has taken the message. It says nothing about whether Sam has read it. |
| 91 | Practice, answer | Your mail server has the letter and will deliver it. | Your mail server has the message and will deliver it. |

## POP3 (77 changes, and the badge)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Table, column | Letter | Message |
| 2 | Table, when empty | Not checked yet. The app hasn’t asked what’s there. | Not checked yet. The app hasn’t asked what’s waiting. |
| 3 | Summary | POP3 collects your mail the simple way: log in, download everything that’s waiting, and usually delete it from the server. The mail then lives only on the device that collected it. | POP3 downloads your email from the mail server to one device, and usually deletes it from the server afterwards. Your mail app logs in, downloads every message that’s waiting and disconnects. From then on, the messages exist only on the device that collected them. |
| 4 | Scene title | Your mail app empties the mailbox onto your laptop | Your mail app downloads the mailbox to your laptop |
| 5 | Overview, description | It’s like a post office box. You go to the box, take everything out and carry it home, and the box is empty behind you. If you check the box again from somewhere else, there’s nothing there. Here your mail app collects two letters from your mailbox at mail.example.net. | Once the messages are on your device, you can read them with no internet connection. The drawback shows when you use a second device: if your laptop has downloaded the mail and deleted it from the server, your phone finds an empty inbox. Here your mail app collects two messages from your mailbox at mail.example.net. |
| 6 | Overview, quick fact | 2 letters at mail.example.net | 2 messages at mail.example.net |
| 7 | Step 1, line under the title | Connect safely | An encrypted connection to your mailbox |
| 8 | Step 1, narrative | Your mail app opens a line to your mailbox at mail.example.net, where two letters are waiting. First the TCP hello, then TLS seals the line, so your password and your mail can’t be read on the way. Port **995** is POP3 with the seal on from the very start. | Your mail app opens a **connection**, an agreed two-way path for data between two computers, to your mailbox at mail.example.net, where two messages are waiting. Three short messages, SYN, SYN-ACK and ACK, known as the **TCP handshake**, set it up. TLS then encrypts the connection, so your password and mail are readable only by the two ends. The app uses **port 995**, where POP3 is encrypted from the very start. A port is the number that says which program a message is for. |
| 9 | Step 1, quick fact | 2 letters | 2 messages |
| 10 | Step 1, log line | Hello, can we talk? | Asks to open a connection. |
| 11 | Step 1, log line | Yes, I hear you. | Accepts the connection. |
| 12 | Step 1, log line | Connected. | Confirms. The connection is open. |
| 13 | Step 1, log line | Let’s seal this line. Here’s what I can do. | Asks for an encrypted connection to mail.example.net and offers its encryption methods. |
| 14 | Step 1, log line | Agreed. Here’s my certificate, to prove I’m mail.example.net. | Picks an encryption method and sends its certificate. |
| 15 | Step 1, laptop’s status | Connected, sealed | Encrypted |
| 16 | Step 2, line under the title | Log in | Log in with a name and password |
| 17 | Step 2, narrative | The server greets you with **+OK**. POP3 replies are that simple: +OK when something worked, -ERR when it didn’t. Your app logs in with two commands, **USER** with your name and **PASS** with your password. Both cross inside the seal. “+OK, logged in.” | Before the server hands over any mail, you have to prove who you are. It greets you with a reply that starts **+OK**, which means something worked; **-ERR** means it didn’t. Your app logs in with two commands, **USER** with your name and **PASS** with your password, both encrypted inside TLS. The server answers +OK and locks the mailbox while you’re in. |
| 18 | Step 2, log line | +OK: ready when you are. | Replies +OK: the POP3 server is ready. |
| 19 | Step 2, log line | My name is alex@example.net. | Sends the user name, alex@example.net. |
| 20 | Step 2, log line | +OK: and your password? | Replies +OK and asks for the password. |
| 21 | Step 2, log line | My password, inside the seal. | Sends the password, encrypted. |
| 22 | Step 2, log line | +OK: you’re logged in. | Replies +OK: you’re logged in. |
| 23 | Step 3, line under the title | What’s waiting? | Ask how many messages are waiting |
| 24 | Step 3, narrative | Your app asks what’s there with **STAT**: “+OK 2 22528”, two letters, 22 KB in all. Then **LIST** gives each letter’s number and size. To POP3 the mailbox is a simple numbered pile, 1 and 2, with no folders. | Before downloading, your app finds out what’s in the mailbox. It sends **STAT**, and the reply “+OK 2 22528” means two messages, 22 KB in all. Then **LIST** gives each message’s number and size. POP3 numbers the messages, here 1 and 2, and has no folders. |
| 25 | Step 3, Go deeper | UIDL gives each message an ID that stays the same between visits, so an app that leaves mail on the server can skip letters it already has. | UIDL gives each message an ID that stays the same between visits, so an app that leaves mail on the server can skip messages it already has. |
| 26 | Step 3, log line | How many letters, and how big? | Asks how many messages are waiting, and their total size. |
| 27 | Step 3, log line | +OK: 2 letters, 22 KB in all. | Replies +OK: 2 messages, 22 KB in all. |
| 28 | Step 3, log line | List them, please. | Asks for the size of each message. |
| 29 | Step 3, log line | +OK: letter 1 is 4.1 KB, letter 2 is 18 KB. | Replies +OK: message 1 is 4.1 KB, message 2 is 18 KB. |
| 30 | Step 3, laptop’s status | 2 letters waiting | 2 messages waiting |
| 31 | Step 4, line under the title | Download it | Download each message |
| 32 | Step 4, narrative | Your app downloads each letter with **RETR**, short for retrieve: RETR 1, then RETR 2. Each comes back whole, headers and text, and your app saves it on the laptop. From now on you can read them with no internet at all, because they live on your laptop. | Your app retrieves (downloads) each message with **RETR**: RETR 1, then RETR 2. Each comes back whole, headers and text, and your app saves it on the laptop. From now on you can read them with no internet connection, because they are stored on your laptop. |
| 33 | Step 4, Go deeper | Apps set to “leave a copy on the server” stop here and never delete, using UIDL to remember what they already have. | Apps set to “leave a copy on the server” stop here and leave the messages where they are, using UIDL to remember what they already have. |
| 34 | Step 4, quick fact | the whole letter, headers and text | the whole message, headers and text |
| 35 | Step 4, log line | Send me letter 1. | Asks for message 1. |
| 36 | Step 4, label on the map | LETTER 1 | MESSAGE 1 |
| 37 | Step 4, log line | +OK: here’s letter 1, “Re: Saturday?”, from sam@example.org. | Replies +OK and sends message 1, “Re: Saturday?”, from sam@example.org. |
| 38 | Step 4, log line | Send me letter 2. | Asks for message 2. |
| 39 | Step 4, label on the map | LETTER 2 | MESSAGE 2 |
| 40 | Step 4, log line | +OK: here’s letter 2, a newsletter with a picture inside. | Replies +OK and sends message 2, a newsletter with a picture inside. |
| 41 | Step 4, laptop’s status | 2 letters downloaded | 2 messages downloaded |
| 42 | Step 5, line under the title | Delete and leave | Delete the messages from the server |
| 43 | Step 5, narrative | Now your app marks both letters for deletion with **DELE** 1 and DELE 2, then says goodbye with **QUIT**. The server deletes them only at QUIT, so a dropped line never loses mail. The mailbox is empty, and your letters exist only on this laptop. Check your mail on your phone and they won’t be there. That’s the big difference from IMAP, next. | To clear the mailbox, your app marks both messages for deletion with **DELE** 1 and DELE 2, then ends the session with **QUIT**. The server deletes them only at QUIT, so if the connection drops before then, no mail is lost. Now the mailbox is empty and the messages exist only on this laptop, so your phone won’t find them. That’s the big difference from IMAP, the next lesson. |
| 44 | Step 5, quick fact | QUIT: deleted for real | QUIT: the server deletes them |
| 45 | Step 5, quick fact’s label | Letters live | Messages are |
| 46 | Step 5, log line | Mark letter 1 for deleting. | Asks to mark message 1 for deletion. |
| 47 | Step 5, log line | +OK: letter 1 marked. | Replies +OK: message 1 is marked. |
| 48 | Step 5, log line | Mark letter 2 for deleting. | Asks to mark message 2 for deletion. |
| 49 | Step 5, log line | +OK: letter 2 marked. | Replies +OK: message 2 is marked. |
| 50 | Step 5, log line | Goodbye. | Asks to end the session. |
| 51 | Step 5, log line | +OK: letters deleted. Goodbye. | Replies +OK: the messages are deleted. |
| 52 | Learn, lead | POP3 empties the mailbox onto your laptop: log in, see what’s there, download it, delete it, leave. | With POP3, your mail app logs in to your mailbox, downloads every message that’s waiting from the mail server, usually deletes them there, and disconnects. |
| 53 | Learn, term “POP3” | Collecting mail from your mailbox | The protocol that downloads mail from your mailbox on a mail server |
| 54 | Learn, term “+OK, -ERR” | It worked, or it didn’t | The two replies: success and failure |
| 55 | Learn, term “USER, PASS” | Log in | The commands that log you in |
| 56 | Learn, term “STAT, LIST” | How many, how big? | The commands that report how many messages there are and their sizes |
| 57 | Learn, term “RETR” | Retrieve one, whole: headers, text and any pictures inside it | The command that downloads one whole message: headers, text and any pictures inside it |
| 58 | Learn, term “DELE” | Mark one for deleting | The command that marks a message for deletion |
| 59 | Learn, term “QUIT” | Leave, and delete what’s marked | The command that ends the session and deletes the marked messages |
| 60 | Learn, pattern | A POP3 visit normally goes this way. The mailbox ends up on one device. | A POP3 visit normally goes this way. The messages end up on one device. |
| 61 | Learn, why | POP3 is simple and light on the server: each letter is stored once, on your device. | POP3 asks little of the server: once a message is downloaded and deleted there, your device is where it’s stored. |
| 62 | Learn, why | That suited the days of dial-up and one computer each: connect, collect the mail, then read it offline. | It was designed for computers that can’t stay connected: connect, download the mail, then read it with no internet connection. |
| 63 | Learn, Go deeper | A POP3 session moves through three states: authorization (USER, PASS; once you’re in, the server locks the mailbox), transaction (STAT, LIST, RETR, DELE, RSET, NOOP) and update (after QUIT, when deletions happen and the server closes the connection; if the line drops before QUIT, nothing is deleted). Sending mail isn’t POP3’s job at all; that’s SMTP. | A POP3 session moves through three states: authorization (you prove who you are, with USER and PASS; once you’re in, the server locks the mailbox), transaction (STAT, LIST, RETR, DELE, RSET, NOOP) and update (after QUIT, when deletions happen and the server closes the connection; if the connection drops before QUIT, nothing is deleted). Sending mail isn’t POP3’s job at all; that’s SMTP. |
| 64 | Learn, facts | 110, 995 with TLS | 110, 995 with TLS; a port is the number that says which program a message is for |
| 65 | Learn, facts | on one device | only on the device that collected it; another device won’t find it |
| 66 | Learn, facts | TCP first (hello, hello back, OK: SYN, SYN-ACK, ACK), carried by IP; on port 995 TLS seals the line straight away, then the server greets with +OK | first a TCP connection, an agreed two-way path for data between two computers, opened by three short messages, SYN, SYN-ACK and ACK, known as the TCP handshake, and carried by IP; on port 995 TLS encrypts the connection straight away, then the server greets with +OK |
| 67 | Learn, facts | the app’s hello (ClientHello) offers the ways it can seal the line and names the server (SNI); the server answers with its hello (ServerHello), its certificate and Finished, and the app checks the certificate’s name; then every POP3 message travels inside TLS, on the TCP connection, where nobody on the way can read it | the app’s ClientHello offers the encryption methods it can use and names the server (SNI); the server picks one and answers with its ServerHello, its certificate, which proves who it is, and Finished; the app checks the certificate’s name; then every POP3 message travels inside TLS, on the TCP connection, encrypted: readable only by the two ends |
| 68 | Learn, facts | one inbox, a numbered list of letters with sizes: no folders; UIDL gives each letter an ID that lasts between visits | one inbox, a numbered list of messages with sizes: no folders; UIDL gives each message an ID that lasts between visits |
| 69 | Learn, fact’s label | Each letter comes back | Each message comes back |
| 70 | Practice, answer | The same letters, marked read. | The same messages, marked as read. |
| 71 | Practice, feedback | Not quite. That’s IMAP. POP3 downloaded the letters and deleted them from the server. | Not quite. That’s IMAP. POP3 downloaded the messages and deleted them from the server. |
| 72 | Practice, feedback | Right. They live only on the laptop now. | Right. They exist only on the laptop now. |
| 73 | Practice, answer | A copy of every letter you’ve ever had. | A copy of every message you’ve ever had. |
| 74 | Practice, question | When does the server actually delete a letter marked with DELE? | When does the server actually delete a message marked with DELE? |
| 75 | Practice, feedback | Yes. If the line drops before QUIT, nothing is deleted. | Yes. If the connection drops before QUIT, nothing is deleted. |
| 76 | Practice, feedback | Not quite. DELE only marks it. The deleting happens at QUIT, so a dropped line never loses mail. | Not quite. DELE only marks it. The deleting happens at QUIT, so a dropped connection loses no mail. |
| 77 | Practice, feedback | Not quite. POP3 deletes at QUIT, as soon as you leave. | Not quite. POP3 deletes marked messages at QUIT, when the session ends. |

## IMAP (68 changes, and the badge)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Table, when empty | Not opened yet. The app hasn’t looked in the inbox. | Not opened yet. The app hasn’t asked for the inbox. |
| 2 | Overview, description | POP3 is like emptying a post office box and carrying everything home. IMAP is like a filing cabinet kept at the post office that you can look into from anywhere: your letters stay in their folders, and any note you make on one, such as “read”, is there for every visit. Here your mail app opens your inbox at mail.example.net. | With POP3, your mail usually moves to one device. With IMAP it stays on the server, in its folders, and each mail app shows you what’s there. What you do is saved on the server too: read a message, and every device shows it as read. Here your mail app opens your inbox at mail.example.net. |
| 3 | Step 1, line under the title | Connect safely | An encrypted connection to your mailbox |
| 4 | Step 1, narrative | Your mail app connects to your mailbox at mail.example.net, this time with IMAP, on port **993**: IMAP with the seal on from the start. The same TCP hello, the same TLS seal. This time the letters will stay where they are, on the server. | Your mail app opens a **connection**, an agreed two-way path for data between two computers, to your mailbox at mail.example.net. Three short messages, SYN, SYN-ACK and ACK, known as the **TCP handshake**, set it up. TLS then encrypts the connection, so your password and mail are readable only by the two ends. The app uses **port 993**, where IMAP is encrypted from the very start. A port is the number that says which program a message is for. Unlike with POP3, your messages stay on the server. |
| 5 | Step 1, log line | Hello, can we talk? | Asks to open a connection. |
| 6 | Step 1, log line | Yes, I hear you. | Accepts the connection. |
| 7 | Step 1, log line | Connected. | Confirms. The connection is open. |
| 8 | Step 1, log line | Let’s seal this line. Here’s what I can do. | Asks for an encrypted connection to mail.example.net and offers its encryption methods. |
| 9 | Step 1, log line | Agreed. Here’s my certificate, to prove I’m mail.example.net. | Picks an encryption method and sends its certificate. |
| 10 | Step 1, laptop’s status | Connected, sealed | Encrypted |
| 11 | Step 2, line under the title | Log in | Log in with a name and password |
| 12 | Step 2, narrative | The server greets you with *** OK**. Your app logs in with **LOGIN**, your name and password, inside the seal. Notice the short label at the start of the command, a1. That’s a **tag**. IMAP lets an app send several commands at once, and each command’s final reply comes back with the matching tag, so the app knows which answer is which. | Your app has to log in before it can reach your mail. The server greets it with *** OK**, and the app logs in with **LOGIN**, sending your name and password, encrypted inside TLS. The a1 at the start of the command is a **tag**, a label for that one command. An app can send several commands without waiting for each answer. Every command’s final reply carries the same tag, so the app knows which answer is which. |
| 13 | Step 2, log line | * OK: ready when you are. | Replies * OK: the server is ready. |
| 14 | Step 2, log line | a1: log me in as alex@example.net, with my password. | a1: logs in as alex@example.net with the password, encrypted. |
| 15 | Step 2, log line | a1 OK: you’re logged in. | Replies a1 OK: you’re logged in. |
| 16 | Step 3, line under the title | Open a folder | Open the inbox and list its messages |
| 17 | Step 3, narrative | Unlike POP3, IMAP knows about **folders**: Inbox, Sent, Archive and any you make. Your app opens the inbox with **SELECT INBOX**. The server answers: 2 letters. Then the app asks for the headers, who each is from and what it’s about, to show the list. The letters themselves stay on the server. | IMAP has **folders**: Inbox, Sent, Archive and any you make, while POP3 reads just one folder. They’re the same folders on your phone and your laptop. Your app opens the inbox with **SELECT INBOX**, and the server answers that it holds 2 messages. Then the app asks for their flags and headers, such as who each is from and what it’s about, to show you the list. The messages themselves stay on the server. |
| 18 | Step 3, quick fact | 2 letters (* 2 EXISTS) | 2 messages (* 2 EXISTS) |
| 19 | Step 3, log line | a2: open the inbox. | a2: opens the inbox. |
| 20 | Step 3, log line | * 2 EXISTS: 2 letters in the inbox. | Replies * 2 EXISTS: the inbox holds 2 messages. |
| 21 | Step 3, log line | a3: for letters 1 and 2, who from, the subject, and the flags. | a3: asks who messages 1 and 2 are from, their subjects and flags. |
| 22 | Step 3, log line | Letter 1 from news@example.com, read. Letter 2 from sam@example.org, unread. | Sends the details: message 1 from news@example.com, read; message 2 from sam@example.org, unread. |
| 23 | Step 3, laptop’s status | 2 letters, 1 unread | 2 messages, 1 unread |
| 24 | Step 4, line under the title | Read one, mark it read | Read a message and mark it as read |
| 25 | Step 4, narrative | You click Sam’s letter. The app fetches it with **FETCH** and shows it on your screen, but nothing is moved or deleted: the server still has it. Then the app sets a **flag** on the server, **\Seen**, meaning read. Because the mark is on the server, your phone will show the letter as read too. | You click Sam’s message. Your app gets it with **FETCH** and shows it on your screen, and nothing is moved or deleted: the server still has it. Then the app sets a **flag** on the server, **\Seen**, which means read. Because the flag is kept on the server, your phone shows the message as read too. |
| 26 | Step 4, quick fact’s label | The letter | The message |
| 27 | Step 4, log line | a4: send me letter 2, the whole thing. | a4: asks for the whole of message 2, without marking it read. |
| 28 | Step 4, label on the map | LETTER | MESSAGE |
| 29 | Step 4, log line | Here’s letter 2: “Re: Saturday?”, from sam@example.org. | Sends message 2: “Re: Saturday?”, from sam@example.org. |
| 30 | Step 4, laptop’s status | Reading Sam’s letter | Reading Sam’s message |
| 31 | Step 4, log line | a5: mark letter 2 as read. | a5: marks message 2 as read. |
| 32 | Step 4, log line | a5 OK: letter 2 is marked read, here on the server. | Replies a5 OK: message 2 is marked read, here on the server. |
| 33 | Step 5, line under the title | Wait for new mail | The server says when new mail arrives |
| 34 | Step 5, narrative | Instead of asking “anything new?” every few minutes, your app sends **IDLE**: “tell me when something changes.” The line stays open and quiet. When a new letter reaches the server, the server tells your app straight away: “* 3 EXISTS”, there are now 3. Your app ends the wait with DONE and fetches the new letter’s headers. That’s **push**: new mail shows up within seconds. | Without **IDLE**, an app has to ask the server for new mail every few minutes. With IDLE, your app tells the server it’s ready to hear about changes, then waits. When a new message reaches the server, the server sends “* 3 EXISTS” straight away: there are now 3 messages. Your app ends the wait with DONE and fetches the new message’s headers. This is called **push**, and it’s why new mail can show up within seconds. |
| 35 | Step 5, Go deeper | A server may log off a quiet app after 30 minutes or more, so apps restart IDLE at least every 29 minutes. | A server may log off an inactive app after 30 minutes or more, so apps restart IDLE at least every 29 minutes. |
| 36 | Step 5, log line | a6: tell me when something changes. | a6: asks to be told of changes as they happen. |
| 37 | Step 5, log line | OK, I’ll tell you. | Replies +: it will now report changes. |
| 38 | Step 5, log line | Meanwhile a new letter reaches the server, from jo@example.org. | Meanwhile, delivers a new message from jo@example.org to the server. |
| 39 | Step 5, log line | * 3 EXISTS: something changed. There are now 3 letters. | Sends * 3 EXISTS: the inbox now holds 3 messages. |
| 40 | Step 5, log line | Done waiting. | Sends DONE to end the wait. |
| 41 | Step 5, log line | a6 OK: stopped waiting. | Replies a6 OK: IDLE has ended. |
| 42 | Step 5, log line | a7: who’s letter 3 from, and what’s it about? | a7: asks who message 3 is from and what it’s about. |
| 43 | Step 5, log line | Letter 3 from jo@example.org: “Photos from Saturday”, unread. | Sends the details: message 3 from jo@example.org, “Photos from Saturday”, unread. |
| 44 | Step 5, laptop’s status | 3 letters, 1 unread | 3 messages, 1 unread |
| 45 | Learn, lead | IMAP keeps your mailbox on the server and lets your app look into it: open a folder, read a letter, mark it, and hear about new mail the moment it arrives. | IMAP keeps your mailbox on the server, and your mail app works with it there: it opens a folder, reads a message, marks it, and hears about new mail as soon as it arrives. |
| 46 | Learn, term “SELECT” | Open a folder | The command that opens a folder |
| 47 | Learn, term “FETCH” | Get letters, or just their headers | The command that gets messages, or just their headers |
| 48 | Learn, term “STORE” | Change a flag | The command that changes a flag |
| 49 | Learn, term “IDLE” | “Tell me when something changes” | The command that asks the server to report changes as they happen |
| 50 | Learn, why | With IMAP, the server holds the one true copy of your mailbox. | With IMAP, your mailbox stays on the server, and what you change is changed there. |
| 51 | Learn, why | Every device shows the same folders, the same letters and the same read marks, and losing your laptop doesn’t lose your mail. | Every device shows the same folders, the same messages and the same read marks, and losing your laptop doesn’t lose your mail. |
| 52 | Learn, facts | 143, 993 with TLS | 143, 993 with TLS; a port is the number that says which program a message is for |
| 53 | Learn, facts | many devices, one mailbox; POP3 reads just one folder | many devices, one mailbox; POP3 usually downloads mail to one device and deletes it from the server, and reads just one folder |
| 54 | Learn, facts | TCP, opened with the three-way handshake (SYN, SYN-ACK, ACK); on port 993 TLS seals the line first, and every IMAP message then travels inside TLS on that TCP connection | a TCP connection, an agreed two-way path for data between two computers, opened by three short messages, SYN, SYN-ACK and ACK, known as the TCP handshake; on port 993 TLS encrypts the connection straight away, and every IMAP message then travels inside TLS on that TCP connection |
| 55 | Learn, fact’s label | Sealing the line | TLS encryption |
| 56 | Learn, facts | the app’s ClientHello names the server (SNI); the server answers with its ServerHello, its certificate and Finished, and the app checks the certificate is for that name | the app’s ClientHello offers the encryption methods it can use and names the server (SNI); the server picks one and answers with its ServerHello, its certificate, which proves who it is, and Finished; the app checks the certificate is for that name; the connection is then encrypted: readable only by the two ends |
| 57 | Learn, facts | LOGIN sends your name and password, so it is used only inside TLS; AUTHENTICATE is the other way | your app has to log in before it can reach your mail: LOGIN sends your name and password, so it is used only inside TLS; AUTHENTICATE is the other way |
| 58 | Learn, facts | how many letters the open folder holds: sent after SELECT, and again when new mail arrives | how many messages the open folder holds: sent after SELECT, and again when new mail arrives |
| 59 | Learn, facts | FLAGS; ENVELOPE (who it’s from, the subject); BODY.PEEK[], the whole letter without marking it read, which comes back as BODY[] with its length in braces | FLAGS; ENVELOPE (who it’s from, the subject); BODY.PEEK[], the whole message without marking it read, which comes back as BODY[] with its length in braces |
| 60 | Learn, facts | the \Seen flag; STORE +FLAGS (\Seen) adds it, and the server answers with the letter’s new flags | the \Seen flag; STORE +FLAGS (\Seen) adds it, and the server answers with the message’s new flags |
| 61 | Practice, question | You read a letter on your laptop with IMAP. What does your phone show? | You read a message on your laptop with IMAP. What does your phone show? |
| 62 | Practice, answer | The same letter, marked read. | The same message, marked read. |
| 63 | Practice, answer | Nothing: the letter was downloaded and deleted. | Nothing: the message was downloaded and deleted. |
| 64 | Practice, feedback | Not quite. That’s POP3. IMAP leaves the letter on the server. | Not quite. That’s POP3. IMAP leaves the message on the server. |
| 65 | Practice, answer | The letter, still unread. | The message, still unread. |
| 66 | Practice, feedback | Not quite. The read mark is kept on the server, so the phone sees it too. | Not quite. The read flag is kept on the server, so the phone sees it too. |
| 67 | Practice, feedback | Not quite. The connection stays open. IDLE asks the server to speak up when something changes. | Not quite. The connection stays open. IDLE asks the server to report changes as they happen. |
| 68 | Practice, answer | Deletes letters you haven’t opened. | Deletes messages you haven’t opened. |

## What it cost

Tokens, measured from the agents' transcripts with `scripts/team/tokens.py` (growth).

| | Author | Fact-checks | Total |
|---|---|---|---|
| SMTP | 204,950 | 208,716 (144 of 147) and 42,338 (re-check, pass) | 456,004 |
| POP3 | 145,050 | 173,478 (111 of 113) and 57,172 (re-check, pass) | 375,700 |
| IMAP | 173,927 | 192,918 (all pass) | 366,845 |
| The orchestrator | | | about 350,000 |
| **All of batch 3** | | | **about 1.55 million** |

The estimate the owner saw was 1.6 to 2.6 million. Batch 2, also three lessons, cost 3.56 million. No lesson needed a second full check this time. Three things were new:

1. A script listed every claim whose citations looked thin, and they were settled before a check started.
2. The OSI badges were tested against the evidence first.
3. The word limits were tested before each check.

## Revised estimate for the rest

Each lesson at 0.35 to 0.6 million, about 0.12 million a lesson for the orchestrator, and 0.05 to 0.12 million for each glossary group. The low end is what this batch cost; the high end allows a second full check.

| Batch | Lessons | Glossary groups | Last estimate | Revised |
|---|---|---|---|---|
| 4. Addresses and errors | What is DHCP, DHCP, ICMP | 3 | 1.8 to 3.0 M | 1.6 to 2.5 M |
| 5. Rest of the first track | UDP, IP, DNS, FTP | up to 8 | 2.6 to 4.3 M | 2.3 to 3.8 M |
| 6. Networking, traffic | Firewalls, VPN, Proxies, TCP/UDP | 1 | 2.3 to 3.5 M | 1.9 to 3.0 M |
| 7. Networking, the rest | Ports, ARP, Subnetting, OSI Model | 4 | 2.4 to 3.9 M | 2.1 to 3.4 M |
| 8. Touch-ups | NAT, Switch, MAC Address, Packets, Load Balancers | none | 1.3 to 2.4 M | 1.2 to 2.2 M |
| **Everything left** | 20 | | 10.4 to 17.1 M | **9.1 to 14.9 M** |
