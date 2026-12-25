# HTTP and TCP in the new voice: every changed sentence

The pilot of the voice rewrite (`docs/voice.md`, direction 2.157). Both lessons were rewritten on 2026-12-25, and each passed its fact-check: HTTP 102 of 102 items on a second full check, TCP 123 of 123 on a full check and a re-check. The tables are made by a script from the two versions, so nothing is left out. A sentence that appears in two places (the hook and the summary) is listed once.

Step titles, step order, events, figures, technical fields and which practice answer is right are unchanged. TCP’s second right answer is worded differently (row 42).

## Look at these first

1. **TCP no longer implies the browser waits for the whole page.** The old step 5 said the laptop passes "all 4380 bytes" to the browser once the gap is filled. Piece 1 arrived in order, so it did not have to wait. The fact-checker found this; it was in the lesson before the rewrite.
2. **Both lessons lost their analogy.** HTTP's counter and TCP's postcards are gone, and the Overview now says what the protocol does and why it matters.
3. **One glossary sentence changed too.** Padlock said "so what is sent can’t be intercepted", which only one publisher states. It now says "so others can’t read what is sent". It is on the glossary page and in the HTTPS lesson's definitions. It is not a voice change: the HTTP rewrite made its glossary group due for a new check, and the check found it.
4. **HTTP cites one more source**, RFC 9205, for "apps that talk to servers". Home's demo shows HTTP's sources, so it now lists 21.

## What is HTTP (34 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Subtitle | Asking for web pages | Requesting web pages |
| 2 | Summary | Web pages arrive the same basic way: your browser asks for one, and a web server sends it back. HTTP is the set of rules for that asking and answering, and in HTTP/1.1 it’s plain text, so you could read it yourself. | When you open a web page, your browser requests it from a web server and the server sends it back. HTTP is the set of rules for those requests and responses. In HTTP/1.1 they are plain text, so you could read them yourself. |
| 3 | Overview, description | It works like ordering at a counter. You ask for one thing by name, you get it back with a short note saying how it went, then you ask for the next thing. A page with pictures and styles is a longer order, with several items. | The browser requests the page first. If the page names other files, such as a stylesheet or images, the browser sends a separate request for each one it hasn’t already saved. Every response carries a status code that says how the request went, such as 200 OK. Because every web server follows the same rules, a browser can open a site it has never seen. Plain HTTP isn’t encrypted, so anyone on the way can read it. HTTPS fixes that. |
| 4 | Step 1, narrative | You type http://example.net and press Enter. Your browser is the **client**, the side that asks. It reads the **URL** you typed to work out three things: which protocol to use (http), which site (example.net) and which page (/, sent when the URL has no path). It has nothing saved for this site, and it doesn’t know the server’s number yet, so nothing has been sent. | You type http://example.net and press Enter. Your browser is the **client**, the program that sends the requests. It reads the **URL**, the web address you typed, to find three things: which protocol to use (http), which site (example.net) and which page (/, sent when the URL has no path). It has nothing saved for this site, and it doesn’t know the server’s IP address yet, so nothing has been sent. |
| 5 | Step 2, line under the title | Where is example.net? | Find the IP address of example.net |
| 6 | Step 2, narrative | To send anything, the browser needs the server’s number, its **IP address**. So the laptop asks its **DNS resolver**: “What’s the number for example.net?” Turning a name into a number this way is **DNS resolution**. The DNS lesson shows how the resolver finds it. Here the answer comes straight back. | To send anything, the browser needs the server’s **IP address**, the address its messages are sent to. So the laptop asks its **DNS resolver**, which turns names into IP addresses, for the address of example.net. This lookup is called **DNS resolution**. The DNS lesson shows how the resolver finds the address. Here the answer comes straight back. |
| 7 | Step 2, log line | What’s the number for example.net? | Asks for the IP address of example.net. |
| 8 | Step 2, log line | example.net is 203.0.113.80. | Answers that example.net is at 203.0.113.80. |
| 9 | Step 3, line under the title | Check the line works both ways | Open a connection to the server |
| 10 | Step 3, narrative | Next the laptop opens a line to the server, the way you check someone can hear you before you start talking. Three short messages: hello, hello back, and OK. That’s the **TCP handshake**, and the open line is a **connection**. HTTP sends this page’s messages over it. The TCP lesson looks at it closely. | HTTP/1.1 sends its messages over **TCP**, and TCP needs a **connection** first. The laptop and the server set one up with three short messages, SYN, SYN-ACK and ACK, known as the **TCP handshake**. The laptop connects to port 80, the standard port for plain HTTP. Once the connection is open, the browser can send its request, and later requests can use the same connection. The TCP lesson covers the handshake in detail. |
| 11 | Step 3, log line | Hello, can we talk? | Asks to open a connection. |
| 12 | Step 3, log line | Hello. Yes, I hear you. | Accepts the connection. |
| 13 | Step 3, log line | Good, the line is open. | Confirms. The connection is open. |
| 14 | Step 4, line under the title | GET /, then 200 OK | Request the page and receive it |
| 15 | Step 4, narrative | Now the browser asks for the page. In HTTP/1.1 that is a few lines of plain text. The first line starts with **GET /**, which means “send me the page at /”: GET is the **method**, the kind of asking, and / is the **path**. The lines under it are **headers**, notes such as which site this is for. The server answers with a **status code** on top, **200 OK**, meaning it went fine, then the page itself, written in **HTML**. One request and its response make an HTTP exchange. | Now the browser requests the page. In HTTP/1.1 the request is a few lines of plain text. The first line starts with **GET /**. GET, the **method**, asks the server to send something, and /, the **path**, says which page. The lines under it are **headers**, which carry extra information, such as the name of the site. The first line of the server’s response has a **status code**, **200 OK**, which means the request succeeded. The page itself follows, written in **HTML**, the text that describes the page. One request and its response make an HTTP exchange. |
| 16 | Step 4, log line | Please send the page at /. | Requests the page at /. |
| 17 | Step 4, log line | 200 OK. Here’s the page, as HTML. | Answers 200 OK and sends the page as HTML. |
| 18 | Step 5, line under the title | Fetch the rest, and draw it | Get the other files and draw the page |
| 19 | Step 5, log line | Please send /style.css. | Requests the stylesheet, /style.css. |
| 20 | Step 5, log line | 200 OK. Here’s the stylesheet. | Answers 200 OK and sends the stylesheet. |
| 21 | Step 5, log line | Please send /logo.png. | Requests the logo, /logo.png. |
| 22 | Step 5, log line | 200 OK. Here’s the logo. | Answers 200 OK and sends the logo. |
| 23 | Learn, lead | In HTTP/1.1, getting a web page is a conversation in plain text. | The browser requests a page or file from a web server, and the server sends back a response: a status code and, if that is 200 OK, the file. |
| 24 | Learn, lead | In HTTP, the browser asks for a page or file, and the server answers with a status and, if it’s 200 OK, the file. | In HTTP/1.1, both are plain text. |
| 25 | Learn, term “Client” | The side that asks: your browser | The program that sends requests, such as your browser |
| 26 | Learn, term “IP address” | Where to send it: the server’s number | The address a message is sent to |
| 27 | Learn, term “TCP connection” | The open line both sides agreed on | An agreed two-way path for data between two computers |
| 28 | Learn, term “Method (GET)” | The kind of asking, like “send me this” | What the request asks for: GET asks the server to send something |
| 29 | Learn, term “Headers” | Notes on a request or a reply | Extra information sent with a request or a response |
| 30 | Learn, term “Status code” | The number that says how it went | A three-digit number in a response that says how the request went |
| 31 | Learn, why | HTTP gives every web server the same kind of interface, so a browser can open sites it has never seen. | Every web server follows the same HTTP rules, so a browser can open a site it has never seen. |
| 32 | Learn, why | Because HTTP/1.1 is plain text it’s easy to read, | Because HTTP/1.1 is plain text, you can read its messages yourself. |
| 33 | Learn, why | and that’s the catch: plain HTTP isn’t encrypted, so anyone on the way can read it too. | Plain HTTP isn’t encrypted, so anyone on the way can read it. |
| 34 | Learn, facts | opened by a handshake of three messages (SYN, SYN-ACK, ACK); HTTP/1.1 keeps it open for more requests by default | HTTP/1.1 sends its messages over TCP, which needs a connection first; a handshake of three messages (SYN, SYN-ACK, ACK) opens it, and HTTP/1.1 keeps it open for more requests by default |

## What is TCP (45 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Subtitle | Delivery you can count on | Reliable, in-order delivery |
| 2 | Overview, description | It’s like sending a long letter as numbered postcards, with the other side writing back “got everything up to card 12”. If card 13 never comes, you send it again. | Without TCP, every app would have to notice lost data and fix the gaps itself. With it, a browser asks for a page and gets all of it, in order, even when the network drops part of it. That reliability costs time. Setting up a connection takes one round trip before any data moves, and when a piece is lost, the data behind it waits until it has been sent again. This is why a network that loses packets is slow even when nothing is lost for good. |
| 3 | Step 1, line under the title | Hello, hello back, OK | Both sides agree to connect |
| 4 | Step 1, narrative | Before any data moves, both sides make sure they can hear each other. The laptop says hello and gives a starting number. The server says hello back with its own number and confirms it heard. The laptop confirms too. That’s the **three-way handshake**, and after it there’s a **connection**: an agreed, two-way line. | Before any data moves, the two computers set up a **connection**. The laptop sends a **SYN** with its starting sequence number, the number it will count its bytes from. The server answers with a **SYN-ACK**, which acknowledges the laptop’s number and gives its own. The laptop acknowledges that with an **ACK**. This is the **three-way handshake**. Each side now knows where the other’s numbering starts, so every byte that follows can be numbered and confirmed. |
| 5 | Step 1, log line | Hello. My numbers start here. | Asks to connect and gives its starting number. |
| 6 | Step 1, laptop’s status | Saying hello | Opening a connection |
| 7 | Step 1, log line | Hello back. I heard you, and mine start here. | Accepts, acknowledges that number and gives its own. |
| 8 | Step 1, log line | Heard you too. We’re connected. | Acknowledges the server’s number. The connection is open. |
| 9 | Step 2, line under the title | The other side says what arrived | The server confirms what arrived |
| 10 | Step 2, narrative | The laptop sends its request for the page, 120 bytes long. TCP numbers every byte, so these are bytes 1 to 120. The server writes back: “got everything up to 120.” That reply is an **acknowledgement**, an **ACK**, and the byte numbers are **sequence numbers**. Nothing counts as delivered until it’s acknowledged. | The laptop sends its request for the page, 120 bytes long. TCP numbers every byte, so these are bytes 1 to 120. The server replies with an **acknowledgement**, an **ACK**, which confirms that everything up to byte 120 arrived. The byte numbers are **sequence numbers**. Nothing counts as delivered until it’s acknowledged. |
| 11 | Step 2, quick fact | 121: “send byte 121 next” | 121: the next byte the server expects |
| 12 | Step 2, log line | Here are bytes 1 to 120: a request for the page. | Sends bytes 1 to 120, a request for the page. |
| 13 | Step 2, log line | Got everything up to byte 120. | Confirms that everything up to byte 120 arrived. |
| 14 | Step 3, line under the title | Piece 2 never arrives | One piece of the page is lost on the way |
| 15 | Step 3, narrative | The server sends the page back in three pieces of 1460 bytes, called **segments**. Piece 1 arrives. Piece 2 is dropped on the way, perhaps by a busy router. Piece 3 arrives. The laptop can’t pass piece 3 to the browser yet, or the page would have a hole in it, so it holds on to it and waits. | The server sends the page back in three pieces of 1460 bytes, called **segments**. Piece 1 arrives, but piece 2 is dropped on the way, perhaps by a busy router. Piece 3 arrives. TCP delivers bytes in order, so the laptop holds piece 3 and waits for piece 2 before passing it to the browser. |
| 16 | Step 3, log line | Bytes 1 to 1460, the start of the page. | Sends bytes 1 to 1460, the start of the page. |
| 17 | Step 3, log line | Bytes 1461 to 2920. This one is lost on the way. | Sends bytes 1461 to 2920, which are lost on the way. |
| 18 | Step 3, log line | Bytes 2921 to 4380. It arrives, but there’s a gap before it. | Sends bytes 2921 to 4380. They arrive, but there’s a gap before them. |
| 19 | Step 4, line under the title | “I’m missing a bit” | The laptop reports what is missing |
| 20 | Step 4, narrative | The laptop tells the server exactly where it stands: “I still need byte 1461, but I have 2921 to 4380.” It’s the same ACK number it sent after piece 1, so it’s a **duplicate ACK**, and the note about what did arrive is a **selective acknowledgement**, a **SACK**. Now the server knows precisely what to send. | The laptop sends an ACK that still names byte 1461 as the next one it expects, and reports that bytes 2921 to 4380 have arrived. It’s the same ACK number it sent after piece 1, so it’s a **duplicate ACK**. The report of what did arrive is a **selective acknowledgement**, a **SACK**. Now the server knows precisely what to send. |
| 21 | Step 4, log line | Still waiting for byte 1461. I already have 2921 to 4380. | Repeats that it expects byte 1461 and reports that 2921 to 4380 arrived. |
| 22 | Step 5, line under the title | Then the page is whole | The lost piece is sent again |
| 23 | Step 5, narrative | The server sends piece 2 again. This time it arrives, the hole is filled, and the laptop passes all 4380 bytes to the browser, in order. Then it confirms: “got everything up to 4380.” Sending a lost piece again is a **retransmission**. The browser never knew anything went wrong. | The server sends piece 2 again. This time it arrives and fills the gap, so the laptop can pass pieces 2 and 3 to the browser, in order. Then it acknowledges everything up to byte 4380. Sending a lost piece again is a **retransmission**. The browser still gets the whole page, in order, but later. |
| 24 | Step 5, log line | Bytes 1461 to 2920, sent again. | Sends bytes 1461 to 2920 again. |
| 25 | Step 5, log line | Got everything up to byte 4380. | Confirms that everything up to byte 4380 arrived. |
| 26 | Step 6, line under the title | Saying goodbye | Both sides close the connection |
| 27 | Step 6, narrative | With the page done, the laptop closes the line politely: “I’m finished.” The server agrees and says it’s finished too, and the laptop confirms. Closing on purpose with **FIN** messages means neither side is left waiting for data that will never come. | With the page done, the laptop starts closing the connection by sending a **FIN**, which means it has no more data to send. The server acknowledges it and sends a FIN of its own, and the laptop acknowledges that. Closing on purpose this way means neither side is left waiting for data that will never come. |
| 28 | Step 6, log line | I’m finished. | Says it has no more data to send. |
| 29 | Step 6, log line | OK. I’m finished too. | Acknowledges that and says it has no more data either. |
| 30 | Step 6, log line | Goodbye. | Acknowledges the server’s FIN. The connection closes. |
| 31 | Learn, lead | TCP turned a network that loses things into a line you can count on: every byte numbered, every arrival confirmed, and the one lost piece sent again. | TCP gives reliable, in-order delivery over a network that can lose data: every byte is numbered, every arrival is confirmed, and a lost piece is sent again. |
| 32 | Learn, term “Three-way handshake” | Hello, hello back, OK | Three messages that open a connection |
| 33 | Learn, term “ACK” | “Got everything up to here” | Confirms that everything before a given byte arrived |
| 34 | Learn, term “SACK” | “Here’s what did arrive” | Selective acknowledgement: a list of the later data that did arrive |
| 35 | Learn, term “FIN” | Closing the line on purpose | Closing the connection on purpose |
| 36 | Learn, why | Without TCP, every app would have to notice lost pieces and fix them itself. With it, the browser just asks for a page and gets all of it, in order, even though the network underneath dropped part of it. | Without TCP, every app would have to notice lost data and fix the gaps itself. With it, a browser asks for a page and gets all of it, in order, even when the network drops part of it. |
| 37 | Learn, facts | a three-way handshake (SYN, SYN-ACK, ACK), which sets up a connection, an agreed two-way line; data is handed over only after it, one round trip later | a three-way handshake (SYN, SYN-ACK, ACK), which sets up a connection, an agreed two-way path for data between two computers; setting it up takes one round trip, before any data moves |
| 38 | Learn, facts | Each side’s starting number is chosen in the handshake and is hard to guess; the example shows it as 0. The SYN uses that number up, so the first byte of data is number 1, and an ACK names the next byte expected. | Each side’s starting sequence number, the number it counts its bytes from, is chosen and shared in the handshake and is hard to guess; the example shows it as 0. The SYN uses that number up, so the first byte of data is number 1, and an ACK names the next byte expected. |
| 39 | Learn, facts | costs about one extra round trip, and loss also makes TCP slow down, which is why lossy networks are slow even when nothing is lost for good. | costs about one extra round trip, and loss also makes TCP slow down, which is why a network that loses packets is slow even when nothing is lost for good. |
| 40 | Learn, facts | each direction closes on its own: each side sends a FIN (“no more data from me”) and the other ACKs it, often four messages; a side can send its ACK with its own FIN (FIN-ACK), making three. An RST ends a connection at once. | each direction closes on its own: each side sends a FIN, which means it has no more data to send, and the other ACKs it, often four messages; a side can send its ACK with its own FIN (FIN-ACK), making three. An RST ends a connection at once. |
| 41 | Practice, feedback | Not quite. TCP never hands over a page with a hole in it. It resends the missing piece. | Not quite. TCP never hands over data with a gap in it. It resends the missing piece. |
| 42 | Practice, answer | Both sides confirm they can hear each other and agree on starting numbers. | It opens the connection, and each side confirms the other’s starting number. |
| 43 | Practice, feedback | Yes. After it, both know the line works both ways. | Yes. After it, each side knows where the other’s numbering starts. |
| 44 | Practice, feedback | Not quite. Encryption is TLS’s job, after the handshake. TCP’s handshake just opens the line. | Not quite. Encryption is TLS’s job, after the handshake. TCP’s handshake only opens the connection. |
| 45 | Practice, feedback | Not quite. That’s DNS, before TCP starts. The handshake checks both sides can hear each other. | Not quite. That’s DNS, before TCP starts. The handshake then opens a connection to that address. |

## What it cost

Tokens, measured from the agents' transcripts with `scripts/team/tokens.py` (growth).

| | Author | Fact-checks | Total |
|---|---|---|---|
| What is HTTP | 124,125 | 181,639 (95 of 102) and 178,098 (all pass) | 483,862 |
| What is TCP | 116,001 | 190,877 (121 of 123) and 51,454 (re-check, all pass) | 358,332 |
| Glossary: transport, web, packets, pilot | none | 128,836, then 100,651 and 51,338, then 59,871, then 45,830 | 386,526 |
| The orchestrator, rules and pilot | | | about 210,000 |
| **All of batches 0 and 1** | | | **about 1.44 million** |

The estimate the owner saw was 1.1 to 1.7 million. The lessons cost less than the audit expected. The glossary was a cost the audit missed: a glossary group takes in the wording of the lesson terms it is tied to, so a reworded term makes the whole group due for a new check.

## Revised estimate for the rest

Each lesson at 0.36 to 0.48 million, a little for the orchestrator, and the glossary groups each batch touches, checked once at the end of the batch.

| Batch | Lessons | Glossary groups | Audit's estimate | Revised |
|---|---|---|---|---|
| 2. Security | HTTPS, TLS/SSL, SSH | web, security | 1.5 to 2.3 M | 1.4 to 2.1 M |
| 3. Email | SMTP, POP3, IMAP | none | 1.5 to 2.3 M | 1.2 to 1.7 M |
| 4. Addresses and errors | What is DHCP, DHCP, ICMP | transport, leases, pilot | 1.5 to 2.3 M | 1.5 to 2.1 M |
| 5. Rest of the first track | UDP, IP, DNS, FTP | up to 8 | 1.6 to 2.4 M | 1.9 to 2.9 M |
| **First track and DHCP done** | 13 | | 6.1 to 9.3 M | **6.0 to 8.8 M** |
| 6. Networking, traffic | Firewalls, VPN, Proxies, TCP/UDP | filtering | 1.6 to 2.4 M | 1.7 to 2.4 M |
| 7. Networking, the rest | Ports, ARP, Subnetting, OSI Model | packets, layers, subnets, leases | 1.2 to 2.0 M | 1.6 to 2.3 M |
| 8. Touch-ups | NAT, Switch, MAC Address, Packets, Load Balancers | none | 0.6 to 1.2 M | 0.6 to 1.2 M |
| **Everything left** | 26 | | 9.5 to 14.9 M | **9.9 to 14.7 M** |

Two lessons are a small sample, and both needed a second check.

What would make the next batches cheaper: the checker held HTTP back for seven gaps in citations and traces, five of them older than the rewrite, and closing them changed no word a reader sees. An author who sweeps for those first (a claim resting on one document that is not marked as the defining standard) can save a full check, about 180,000 tokens. Checking each glossary group once, after the whole batch, saves repeats.
