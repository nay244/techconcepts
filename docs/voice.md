# The voice of the lessons

Approved by the owner on 2026-12-25 (direction 2.157). It replaces "analogy-first" in the launch spec §7.2. The audit behind it is `docs/audits/2026-12-25-lesson-voice.md`. A lesson not yet rewritten keeps its old words until its own rewrite is approved.

## The reader

An adult who is new to IT. They know nothing about networking and are otherwise capable. Write as a good colleague would explain it: directly, without showing off and without talking down.

## The rules

1. **Start with what it is and why it exists.** Name the problem it solves, or what goes wrong without it, on the Overview.
2. **Use the real term from the start.** Define it in the sentence where it first appears, then keep using it. One thing has one name: connection, message, encrypted, certificate, port, IP address, broadcast.
3. **Explain the mechanism itself.** Say what each device does and what that achieves.
4. **An analogy is an extra, never the explanation.** At most one in a lesson, one sentence long, after the direct statement, and only if it behaves like the real thing. Never in a hook, a heading or a purpose line, and its words never carry into later text.
5. **Say what devices do. Do not give them lines to speak.** Quote only text the protocol really sends.
6. **Say where the reader will meet it.** An error, a setting or a slow page is worth more than a comparison.
7. **Headings stand alone.** A purpose line or step subtitle says what happens and makes sense before the lesson is read.
8. **Write whole sentences of varied length.** Short is good. A run of fragments is not.
9. **Leave out** cheer, reassurance, "clever", "simple", "polite", and anything cute.

**What does not change:** second person, contractions, common words, one new idea per step, exam detail in Go deeper, and every claim traced to its source. Plain is not childish: never make a sentence harder to make it sound grown up.

## Shared words

The same thing is said the same way in every lesson. A definition here is wording, not a source: each lesson still cites the claim, and a fact-checker's finding wins over this table.

| Thing | Say | Not |
|---|---|---|
| Connection | *connection*, introduced as "an agreed two-way path for data between two computers" | line, open line |
| TCP handshake, in any lesson but TCP's own | "three short messages, SYN, SYN-ACK and ACK, known as the TCP handshake" | hello, hello back, OK |
| Its three log lines | "Asks to open a connection." "Accepts the connection." "Confirms. The connection is open." | Hello, can we talk? |
| Encryption | *encrypted*, introduced as "readable only by the two ends" | sealed, the seal, locked |
| Certificate | *certificate*, introduced as what a server uses to prove who it is | ID card |
| Encryption method | *cipher*, or *encryption method* | lock |
| Status while and after TLS or SSH sets up | "Setting up encryption", then "Encrypted"; before it, "Connected, not encrypted" | Sealing the line, Sealed |
| TLS handshake | *TLS handshake*, introduced as the first messages, which agree on the keys and check the certificate | sealing the line, saying hello |
| Certificate authority | *certificate authority (CA)*, introduced as "the organisation that signs certificates" | who signs the ID cards |
| Key exchange | each side sends the public half of a new key and keeps the other half; both work out the same *shared secret*, which never crosses the network | half a key, clever maths |
| A log line for encrypted HTTP | "Requests the page at /, encrypted." "Answers 200 OK and sends the page, encrypted." | Inside the seal: GET / |
| Host key (SSH) | *host key*, introduced as the key a server proves its identity with | the server's ID |
| IP address | *IP address*, introduced as the address a message is sent to | number |
| Port | *port*, introduced as the number that says which program a message is for | door |
| Broadcast | *broadcast*, introduced as "a message to every device on the network at once" | shout, call out |
| Email | *message*, or *email* | letter |
| Header, reply | *header*, *reply*, *message* | note |

## Log lines

The row's main line says what the sending device does, in the present tense, without naming it when the row already shows it: "Asks for the IP address of example.net." The technical column keeps the protocol's own words (`SYN-ACK, seq 0, ack 1`). A status says what is happening: "Opening a connection". A screen reader hears the line without the row, so the page says the sender first, "From Router a: Sends a destination unreachable message back.", unless the line begins with it (`src/lesson/announce.ts`): a line never has to name the sender for that reason alone.

## Do and don't

| Don't | Do | Rule |
|---|---|---|
| Picture a long, private speaking tube from your desk to a machine room far away. | SSH gives you a command line on another computer over an encrypted connection. | 3, 4 |
| It has three jobs: find the server's number, open a line to it, and seal that line. | The browser has to find the server's IP address, open a connection and encrypt it. | 2 |
| Hello. Yes, I hear you. | Accepts the connection. | 5 |
| Shout for one | Broadcast a request for an address | 7 |
| **Leave alone:** A router passes a packet on from one network to the next. | Short, plain and direct already | |
