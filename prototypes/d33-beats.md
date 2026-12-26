# D33: the Network pane, one beat at a time, for the last six lessons

UDP, IP, DNS, DHCP, ICMP and FTP of How the Internet Works take D31's approved design ([d31-network-pane.md](d31-network-pane.md)) as D32 carried it ([d32-beats.md](d32-beats.md)): the same small window, the same line, the same pace rules, the same map. Designed in the page itself, `/how-the-internet-works/what-is-<lesson>?step=1…`. All fourteen lessons of the track now play this way. The eight finished ones do not move, nor does Networking's own DHCP lesson, whose unit has the same id and a figure of its own.

## The six windows

Every row is keyed to the message that changes it, in `src/lesson/beats-windows.ts`. "Off" is what shows as a message sets off; everything else shows once its message has been taken in.

### UDP: "Your call", with Sam

Rows: Connection, Your voice, Acknowledged.

| Step | What changes |
|---|---|
| 1 | Connection is "none" from the start and stays so. Your voice: 1 |
| 2 | Your voice: 1 2 3 4. Acknowledged stays "none" |
| 3 | Packet 5 is lost on the way: "Packet 5: lost" takes Connection's row, and Your voice reads 1–4, then 5 in a dashed red box. As packet 6 lands: "not sent again" |
| 4 | Sam's voice 1 2 3 takes Packet 5's row |
| 5 | Report "1 of 6 lost" takes Acknowledged's row; then Encoding "adapted", and Your voice has 7 |

The absence is seen three ways: "Acknowledged: none" stands through four steps while packets land; the lost box is never filled, where TCP's is; and "lost" becomes "not sent again" while nothing comes back on the map. No line joins this window to the laptop: it is the call as the reader watches it, and the laptop is not told that a packet is lost.

### IP: "Your packet", then "The reply"

Rows: From, To, and Next stop, which becomes TTL.

| Step | What changes |
|---|---|
| 1 | From 192.168.1.100, To 203.0.113.80, Next stop "being worked out" |
| 2 | Off: Next stop "your router"; then "MAC address asked for"; then 00:00:5E:00:53:01 |
| 3 | Off: TTL 64 |
| 4 | Off, at your router: From becomes 198.51.100.23 and TTL 63, and both light. To does not. At example.net: TTL 60 |
| 5 | Off, at example.net: the window is "The reply", From 203.0.113.80, To 198.51.100.23, TTL "starts fresh". At your router: 61. Off, at your router: To becomes 192.168.1.100, TTL 60 |

The line that joins the window to the laptop is there while the laptop has the packet, and again when it has the reply.

### DNS: "DNS resolver", 192.0.2.53

Rows: .app, techconcepts.app, Your laptop. It is the resolver's window, so no line joins it to the laptop.

| Step | What changes |
|---|---|
| 1 | Your laptop: "hasn't asked yet", then "waiting for the address", which stands until step 5 |
| 2 | .app: "ask 192.0.2.20" |
| 3 | techconcepts.app: "ask ns1, 198.51.100.40" |
| 4 | techconcepts.app: 198.51.100.7, in bold: the answer, where the two before were referrals |
| 5 | Your laptop: "has the address" |

On the map the two name servers a step does not ask step back, so the one being asked is seen.

### DHCP: "Your laptop's settings"

Rows: Address, Router, DNS.

| Step | What changes |
|---|---|
| 1 | All three "none yet" |
| 2 | Address "asked for" |
| 3 | Address "192.168.1.100 offered", Router and DNS "offered" |
| 4 | Address "192.168.1.100 requested" |
| 5 | All three fill in, in bold, at once: only now are they the laptop's |
| 6 | Lease takes DNS's row: "asked to renew", then "24 hours, renewed" |

### ICMP: "Your terminal", ping, traceroute

Rows: Ping to, Answer, Round trip; then Route to, Hops found, and the hop being looked for.

| Step | What changes |
|---|---|
| 1 | Answer "waiting for it" |
| 2 | Answer "a reply", Round trip "31 ms" |
| 3 | Route to example.net; Hop 1 "probe sent", then 192.168.1.1, 1 ms, and Hops found: 1 |
| 4 | Hop 2, the same way; Hops found: 1 2 |
| 5 | Hops 3, 4 and 5; Route to turns bold as example.net answers |
| 6 | Ping to 203.0.113.99, Answer "waiting for it", then "can't be reached", Answer from 203.0.113.1 |

### FTP: "Your file app", files.example.net

Rows: For commands, For the file, Watcher reads.

| Step | What changes |
|---|---|
| 1 | For commands "asked for", "open". Watcher reads "the greeting" |
| 2 | Watcher reads "your user name", then "name and password" |
| 3 | For the file "will use port 50000" |
| 4 | For the file "asked for", "open" |
| 5 | Off: For the file "sending report.pdf"; then "report.pdf sent", and Watcher reads "password and file"; then For the file "closed" |
| 6 | For commands "closed" |

## What is new in the system, and why

Each is one general means that any lesson may use.

1. **A change as a message sets off** (`off`). SMTP's "on its way" was a list of two exceptions; IP needs a router to write on the packet before it sends it on. One map holds both, and SMTP's behaviour is the same.
2. **The window's name may change, it may have no address, and it may be another's** (`name`, `address`, `here`). A packet has no address of its own beside its name, a reply is another packet, and the resolver's window is not the laptop's.
3. **Broadcasts play in beats.** The ring spreads during the ride. The line says "Broadcast" and "Laptop to every device"; the moving words have the log's pink and its mark. With reduced motion the ring stands still, as it did.
4. **A numbered box may be lost** (`lost`): dashed, in the red of "Lost on the way", and never filled.
5. **A sentence about a lost message is cut at its first full stop as well as at a comma**, so UDP's "This one is lost." comes when it is.
6. **Longer names of servers** ("Voice server", "Name servers", "File server") stand as "Your mailbox" does on a small map. On the smaller maps they go on past their plate's end, as far as the pane has room, or "Name servers" would run over the resolver's drawing. The last line under the map is worked out from each lesson's callouts instead of being named lesson by lesson.
7. **"Your router" has a callout of its own** in IP and DHCP. With all its lines it stands over the window, and the line from the laptop, which would run through it, is not drawn there. On a small map its name stands over the router; on a map under 0.3 of its size it goes (`data-tiny`), and wherever it stands there the laptop gives up its own line, which ran through its first letter.
8. **Of several servers each steps back by itself**, now DNS's three towers too.
9. **The switch looks at the map as well as the unit's id**: Networking's DHCP shares `dhcp`.

## Pace, at 1×

D32's rules, unchanged. Seconds a step, now (before):

| Lesson | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| UDP | 3.9 (2.0) | 7.1 (3.6) | 5.5 (2.7) | 9.9 (4.4) | 8.4 (4.0) | |
| IP | still | 6.6 (2.2) | 3.0 (1.1) | 6.5 (2.8) | 7.4 (3.0) | |
| DNS | 3.8 (1.9) | 7.5 (3.8) | 7.7 (4.0) | 7.9 (4.2) | 4.5 (1.9) | |
| DHCP | still | 3.0 (1.1) | 3.7 (1.1) | 3.0 (1.1) | 3.7 (1.1) | 6.6 (2.2) |
| ICMP | 3.9 (2.0) | 4.6 (2.0) | 6.6 (2.2) | 7.2 (2.8) | 18.8 (7.2) | 7.8 (3.4) |
| FTP | 12.1 (5.6) | 14.9 (7.2) | 8.4 (4.0) | 16.0 (7.6) | 11.1 (5.2) | 8.4 (4.0) |

## Sizes

- D32's rules hold: the window is whole with every sentence whole, or it is not there.
- Each window's width on a phone: UDP 184 (170 on the narrowest), IP 204 (184), DNS 206 (148), DHCP 177 (162), ICMP 190 (178), FTP 200 (174).
- **On the narrowest phones "techconcepts.app" is "The site"** in DNS's window, as "IP address" is "IP" in others (`SHORT_NAMES`): the window took so much width for its label that "ns1.techconcepts.app" beside it was cut at 320×800. For the same word DNS is set as the narrowest phones are up to 371px wide, not 363 (`phone.from`).
- **At 1440×900 all six maps are as large as they were** (671 wide, from 672; a map's width here is that of its 598 units). **At 1280×800 a map keeps one size through the lesson**, set by its lowest pane, and not the size of each step: 394, and DNS's 397. At the end of a lesson all but DNS's are larger than they were (UDP, ICMP and FTP from 333, DHCP from 338, IP from 348), and DNS's is smaller, from 432. At step 2 UDP's is larger, from 385, and the others smaller (FTP from 432, IP and DHCP from 513, DNS and ICMP from 527). IP and DNS have floors of their own in `figure-floor.spec.ts`.
- Every text of the pane was looked at at 140 sizes, 320 to 1920 wide, in the Overview and three moments of each step: 14,700 views of the six. The one fault was DNS's, above.
- A phone's short forms are in brackets in the list below. On a phone a box has no word in it, so a lost packet's row says "lost".

## The pane keeps still while the lesson's table grows

The table under the pane takes its height from it. The fit used to work out how low that would leave the pane from a row of 30px and the most a table may grow to; rows that wrap are 48 to 62px, and on a phone on its side the page grows with the table. So the window came and went, and the map jumped, in the middle of a step.

- **The browser is asked instead** (`src/lesson/pane-heights.ts`). Whenever the pane has a new size, a copy of the table stands in its place for a moment with what it holds at each moment of the lesson, the pane's height is read, and the copy is gone before anything is painted. The table itself keeps its size, its scroll and the keyboard; the page keeps its height, so it does not scroll.
- **The lowest pane of the lesson** says whether the window is there, on which side of the map it stands, and how large both are, for every step.
- **HTTP's map alone keeps the size each step allows**, as it was approved: its window's place and side are the lesson's, and within a step nothing moves.
- **The lowest pane of the step** says where they stand in it, so within a step nothing moves.
- Without the window the map is as large as each step lets it be, as before, but on one side for the whole lesson.
- **The eight finished lessons** were compared with the code before, at 90 sizes at the end of every step. They change where they rearranged themselves:
  - TLS at 780×360 to 932×430: the window came and went, and is now not there.
  - HTTP, HTTPS, SMTP and IMAP at 1133×670, which have no window: the message's words went from under the map to beside it, and are now beside it throughout.
  - The map of the others than HTTP changed its size from step to step beside or over its window, and now keeps one. It moves by up to 4px, but for TLS at 1100×710 and 1100×800 (10px), SMTP at 1100×800 (29px) and SSH at 1920×880 (14.5px).
  - HTTP is as it was at 81 of the 90 sizes: beside 1133×670, its step 5 moves by up to 2.6px at the eight sizes under 641px high where it has no window.
  - The window moved against the map, or the map within a step: SMTP at 1100×710 (8px) and 1133×720 (5.5px); TLS's step 1 at 1133×670 to 1133×744 (10px).
  - Without a window the map moves by up to 5px in the later steps (9.5 for TLS at 1100×600): the real table is not as high as the one assumed.
  - At some sizes where nothing rearranged, TLS, HTTPS and SSH move by 2.3px or less, for the same reason.

## Strings written here, for a fact-check

Short forms are in brackets. Each is followed by what it rests on in the lesson.

- **Shared:** "Broadcast", "Laptop to every device": IP step 2 and DHCP's hook, "a message to every device on the network at once".
- **UDP**
  - "Your call", "with Sam": the scene's "In a call with Sam".
  - Connection "none": step 1, "it sends without setting up a connection".
  - Your voice "nothing yet"; boxes 1 to 7: the packets' own numbers in the table.
  - Acknowledged "none": step 2, "UDP sends no acknowledgment for them".
  - "lost"; Packet 5 "lost", "not sent again" ("not resent"): step 3, "A lost packet is not sent again".
  - Sam's voice: step 4.
  - Report "1 of 6 lost": step 5's message.
  - Encoding "adapted": step 5, "here it adapts its encoding".
- **IP**
  - "Your packet", "The reply"; From, To and TTL with their values: the lesson's table, row by row.
  - Next stop "being worked out": step 1's line. "your router": step 1, "Anything for outside the network goes to the default gateway, which is your router". "MAC address asked for" ("MAC asked for") and 00:00:5E:00:53:01: step 2.
  - TTL "starts fresh": the reply is a new packet, and the lesson's facts say the TTL is "set by the sender".
- **DNS**
  - "DNS resolver", 192.0.2.53: the scene's parties.
  - ".app" and "techconcepts.app" "not known yet": step 1, "It finds nothing for this name".
  - "The site" for techconcepts.app on the narrowest phones: step 4, "The site's name server gives the address".
  - "ask 192.0.2.20", "ask ns1, 198.51.100.40" ("ask ns1"), 198.51.100.7: the lesson's table.
  - Your laptop "hasn't asked yet" ("not asked"), "waiting for the address" ("waiting"), "has the address" ("has it"): steps 1 and 5.
- **DHCP**
  - "Your laptop's settings": the table's title. Address, Router, DNS "none yet": step 1.
  - "asked for": step 2. "192.168.1.100 offered" ("offered"), "192.168.1.100 requested" ("requested"): the table's Offered and Requested.
  - The three values: the table's In use, step 5, "only now does the laptop use the address".
  - Lease "asked to renew", "24 hours, renewed" ("renewed"): step 6.
- **ICMP**
  - "Your terminal", "ping, traceroute": step 1, "in a terminal"; step 3.
  - Ping to example.net and 203.0.113.99; Answer "none yet", "waiting for it" ("waiting"), "a reply"; Round trip "not known yet", "31 ms": steps 1, 2 and 6.
  - Route to; Hops found "none yet" and 1 to 5; Hop 1 to Hop 5 "probe sent", then the addresses and times of the table: steps 3 to 5. "Hops : 5, counting example.net" is step 5's.
  - Answer "can't be reached" ("unreachable"), Answer from "nobody yet", 203.0.113.1: step 6.
- **FTP**
  - "Your file app", files.example.net: step 1.
  - For commands, For the file: the scene's title. "no connection yet" ("none yet"), "asked for", "open", "closed": steps 1, 4, 5 and 6.
  - "will use port 50000" ("port 50000"): step 3; the port is listening already, and the connection is what is still to come. "sending report.pdf" ("sending it"), "report.pdf sent" ("file sent"): step 5.
  - Watcher reads "nothing yet", "the greeting", "your user name" ("user name"), "name and password" ("your password"), "password and file" ("the file too"): the table's rows.

**Moments to check, beside the words:**

- UDP: "lost" shows when packet 5 is lost. It is what happened, not what the laptop knows: the laptop hears of it from step 5's report.
- UDP: a voice box shows when its packet reaches the server.
- FTP: "open" shows as each SYN-ACK lands, as in D32 (RFC 9293 §3.5). The map draws its line one message later, at the ACK, as it does in the eight.
- FTP: "closed" for the file shows as the laptop's FIN lands, where the lesson's own cue closes the line.
- FTP: "what a watcher reads" grows as each message arrives.
- IP: TTL 60 shows as the packet arrives at example.net: the line says "Each router takes 1 off".

## Still weak

- **On a phone** "Address: offered" leaves the address to the line beside it, and a lost box has its word only in its row.
- **A change seen away from the laptop lights for 1.3 s**, not 2, by D32's rule. It then stays in the window, unlit.
- **DHCP's map** has no right-hand plate, so that side of the pane is empty, as it was.
- **IP and DHCP at full size** have no line from the laptop to the window: the router's three lines stand there.
- **On the smallest maps beside the text**, where the pane ends close to the map, "Name servers", "Voice server" and "File server" still touch the resolver's plate. Every letter can be read. Where there is room, as on a phone on its side, they use it.
- D32's own list holds: the smallest phones, 200% zoom, and panes under 300px high.

## Checks

- `src/lesson/beats-windows.test.ts`: each of the six, row by row; UDP's gap is never filled; IP's destination never changes on the way out; no DHCP setting is bold before the ACK; ICMP's list grows only as an answer lands; FTP's two connections open and close by themselves.
- `src/lesson/SceneBeats.test.tsx`: D32's measures over all fourteen, and the numbered boxes in their window; UDP's line before and after the loss; what a router writes, and that it is not told twice; the broadcast's line; which places step back.
- `src/scenes/drivers/net-map.beats.test.ts`: every message of the fourteen ends on what `show` draws; the broadcast's ring, with and without motion; Networking's DHCP is not in beats.
- `src/lesson/SceneBeats.test.tsx`, for the fit: the pane is set for the lowest it gets; the rows measured are the rows shown; at a size the window is there or not, and on one side.
- `e2e/beats.spec.ts`: at 844×390, 1133×744 and 1194×834 the window is there or not, and on one side, for the whole lesson, and the map does not move within a step, in all fourteen.
- `e2e/beats.spec.ts`: every text whole and clear of every other, in every step. The six share the second list of sizes out, half each. Contrast in UDP and DHCP, for the red and the pink.
