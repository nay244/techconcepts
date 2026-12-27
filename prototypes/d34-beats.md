# D34: the Network pane, one beat at a time, for the eight Networking lessons on this map

Router, NAT, ARP, Ports, Packets, TCP/UDP, Proxies and VPN take D31's approved design ([d31-network-pane.md](d31-network-pane.md)) as D32 and D33 carried it ([d32-beats.md](d32-beats.md), [d33-beats.md](d33-beats.md)): the same small window, the same line, the same pace rules, the same map. Designed in the page itself, `/networking/<lesson>?step=1…5`. Every lesson on this map now plays this way. The fourteen of How the Internet Works do not move, nor do the Networking lessons with a figure of their own.

## The eight windows

Every row is keyed to the event that changes it, in `src/lesson/beats-windows.ts`. "Off" is what shows as a message sets off; everything else shows once its message has been taken in, or once a look in the table is over. In NAT, ARP and ports the row a device looks in is marked while it looks; packets and TCP/UDP mark the numbered piece in question; router, proxies and VPN mark nothing.

### Router: whoever has the packet

Rows: Packet to, Route that fits, Next hop. The window's name is the device that has the packet, and its two lower rows start again there. A line joins it to the laptop only while it is the laptop's.

| Step | What changes |
|---|---|
| 1 | "Your laptop". Packet to 203.0.113.80, TTL 64. The look: Route that fits 0.0.0.0/0, the default; Next hop your router. The packet lands: "Your router", both rows "not yet" |
| 2 | The look: 0.0.0.0/0, the default; the provider's router. Off: TTL 63. It lands: "Provider's router" |
| 3 | First look: "two: a /24 and a /0". Second: 203.0.113.0/24, the longer; Next hop router b. Off: TTL 62. It lands: "Router b" |
| 4 | Off: "found by router b", router c, TTL 61. "Router c": the look, 203.0.113.0/24; the server itself. Off: TTL 60. Then "The packet: delivered" |
| 5 | "Your laptop" again, Packet to 192.0.2.77. "Provider's router", then "Router a": Route that fits none, Next hop none. "The packet: dropped". Back at "Your laptop": "Sent back: destination unreachable", "Sent by: router a" |

### NAT: "Your router", 198.51.100.23

Rows: Packet from, NAT table, Reply to. The router's window, so no line joins it to the laptop.

| Step | What changes |
|---|---|
| 1 | Packet from 192.168.1.100:50422, and "Port 61023: your laptop" takes NAT table's row. Off, at the router: Packet from 198.51.100.23:61023 |
| 2 | "Reply from 203.0.113.80:80" takes Packet from's place, and Reply to 198.51.100.23:61023. The look marks Port 61023. Off: Reply to 192.168.1.100:50422 |
| 3 | Packet from 192.168.1.101:50613, and "Port 63847: your phone". Off: 198.51.100.23:63847 |
| 4 | Two replies, each to its port, each look marking its row, each sent on to its device |
| 5 | "Port 80: asked for from outside", then "no row, no device" |

### ARP: "Your laptop", 192.168.1.100

Rows: Packet, Router, ARP cache.

| Step | What changes |
|---|---|
| 1 | Packet "waiting", Router "MAC not known yet". The look: ARP cache "no answer yet". The broadcast: Router "MAC asked for" |
| 2 | Router 00:00:5E:00:53:01, ARP cache "not saved yet" |
| 3 | Off: ARP cache "has the answer", Packet "on its way"; then "sent" |
| 4 | Packet "another, waiting"; the look marks the cache; "sent, no request needed" |
| 5 | ARP cache "entry removed", Router "MAC not known"; the look: "no answer"; asked for; the address again, and the cache "has the answer" |

### Ports: "The server", 203.0.113.80

Rows: Port 80, Port 443, Port 22. The server's window, so no line.

| Step | What changes |
|---|---|
| 1 | The three stand "listening" from the start. The look marks Port 80. Off: "web server, accepts" |
| 2 | The same for Port 443 |
| 3 | The same for Port 22, the SSH server |
| 4 | "Port 3389: asked for" takes Port 80's row; the look: "nothing listening"; off: "refused" |
| 5 | Port 3389: "Remote Desktop, listening"; the look; "Remote Desktop, accepts" |

### Packets: "Your page", example.net

Rows: Page, Arrived, In order. It is the page as the reader watches it, so no line.

| Step | What changes |
|---|---|
| 1 | Page "asked for"; then "Cut into 1 2 3 4" takes its row |
| 2 | Arrived 1 |
| 3 | Piece 2 is outlined in Cut into while it is on its way. It does not arrive in this step |
| 4 | Arrived 1, 3 held; 1, 3 held, 4 held; 1, 3 held, 4 held, 2: in the order they came |
| 5 | In order 1 2 3 4; then "Browser has: the whole page" |

### TCP/UDP: "Your laptop", 192.168.1.100

Rows: Handshake; Page, TCP; Voice, UDP. The two protocols stand one over the other for the whole lesson.

| Step | What changes |
|---|---|
| 1 | Handshake "SYN sent", "accepted", "done" |
| 2 | Page, TCP "asked for"; 1; piece 2 is lost, and as piece 3 lands: 1, 2 missing, 3 held |
| 3 | Page, TCP 1 2 3, then "complete" |
| 4 | Off: Handshake "none for UDP". Voice, UDP 1 |
| 5 | Sam's packet 2 is lost; as packet 3 lands: 1, 2 lost, 3 |

The difference is seen in two rows: TCP's gap says "missing" and fills, UDP's says "lost" and does not.

### Proxies: "Your request", techconcepts.app

Rows: Site sees, Proxy, Can read it. The request is nobody's window, so no line.

| Step | What changes |
|---|---|
| 1 | Site sees 198.51.100.23, your home. Can read it "only the two ends" |
| 2 | Off: Site sees "nothing yet", Proxy "not asked yet", Can read it "not sent yet". Proxy "asked to connect"; Site sees 203.0.113.30, the proxy; Proxy "tunnel open" |
| 3 | Proxy "can't read it" and Can read it "only the two ends", both as the request reaches the proxy |
| 4 | Off: "Server sees" takes Site sees's row and "Reverse proxy" takes Proxy's, both "nothing yet". Reverse proxy "has it, encrypted", Can read it "not decrypted yet"; then "decrypts it", and Can read it "the reverse proxy too" |
| 5 | Server sees 10.0.0.2, reverse proxy; In a header 198.51.100.23, you; Can read it "proxy and server too" |

### VPN: "Your request", example.net

Rows: Café's Wi-Fi, VPN server, On the way, which becomes After it. Each says who can read the request. No line, for the same reason.

| Step | What changes |
|---|---|
| 1 | Café's Wi-Fi and On the way "can read it" |
| 2 | Off: Café's Wi-Fi and On the way "not sent yet": the next request waits for the tunnel. VPN server "agreeing on keys", then "tunnel ready" |
| 3 | Off: Café's Wi-Fi "can't read it", After it "not there yet". VPN server "has it, encrypted" |
| 4 | Off: VPN server "can read it"; then After it "can read it" |
| 5 | Off: both "not there yet"; VPN server "can't read it"; After it "can't read it" |

## What is new in the system, and why

1. **A look in a table is a beat, and so are a note and an entry that leaves** (`isBeat` in `src/scenes/beats.ts`). Six of the eight lessons turn on one, and it used to pass in the gap between two messages. The line says it in the log's words, with the table's title in the mark's place and whose table it is beside it ("Routing table", "Provider's router"); it has no count, for nothing is sent. A `replace` that only hands the table on to the next device is no beat.
2. **The table under the pane marks its row as the look begins**, not after it, so the pane, the table and the log say it at once. This is outside the pane proper. The table's look and words are as they were.
3. **A row may be marked as looked in** (`asks`, now for words as well as for numbered boxes), in the colour the table marks its row with. The mark goes as the answer is taken in, a refusal (RST) too.
4. **Messages that stop on the way play in beats** (`park`). A piece slides into its bay as its words fade.
5. **A drop is told by who drops.** Router a is named where the packet ends.
6. **The moving words climb** to the higher places on a large map, as they do to the resolver (`HIGH` in `SceneBeats.tsx`); on a small one they keep to their lane, for the names stand there.
7. **The higher places' names have rules of their own** on a small map: NAT's stranger, the voice server, the two proxies, the VPN server, the phone and the listener. Each keeps in from the pane's end, clear of its neighbours, and gives way where the map is too small for it.
8. **Only the step's own routers have their names** where the places keep their names alone, and they are 12px at least.
9. **A row that goes back to "not yet"** is in the full ink while its tint shows: the quiet colour was 3.7 to 1 there. It is the one thing seen of this in the fourteen: UDP's step 3 and ICMP's steps 3 and 5 have it too, for about half a second. Box by box, at 18 sizes in every step, nothing of theirs moves.

## Pace, at 1×

D32's rules, unchanged. A look, or a note, takes its reading time and then 0.6 s, to see what it changed. Seconds a step, now (before):

| Lesson | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Router | 6.3 (2.6) | 6.6 (2.7) | 9.5 (3.5) | 9.1 (3.8) | 16.3 (6.0) |
| NAT | 6.7 (3.0) | 9.9 (3.9) | 6.6 (2.9) | 15.9 (6.5) | 7.7 (3.0) |
| ARP | 5.5 (2.0) | 3.7 (1.1) | 3.0 (1.1) | 5.7 (2.0) | 11.9 (3.7) |
| Ports | 11.4 (4.9) | 11.6 (4.9) | 11.4 (4.9) | 10.7 (4.9) | 11.1 (4.9) |
| Packets | 6.4 (2.6) | 4.6 (2.0) | 3.9 (1.4) | 13.5 (5.8) | 6.2 (1.3) |
| TCP/UDP | 13.0 (6.0) | 20.0 (10.0) | 9.1 (4.0) | 9.1 (4.7) | 8.3 (4.3) |
| Proxies | 8.5 (4.1) | 12.1 (5.9) | 14.5 (7.0) | 6.8 (2.0) | 9.5 (3.7) |
| VPN | 8.4 (4.0) | 17.9 (8.4) | 3.9 (2.1) | 12.2 (5.9) | 16.1 (8.0) |

## Sizes

- D33's rules hold: at a size the window is there or not, and beside or under, for the whole lesson, set by the lowest pane the real table leaves; within a step the map does not move.
- Each window's width on a phone, and on the narrowest: router 204 (150), NAT 186 (160), ARP 208 (160), ports 192 (166), packets 177 (148), TCP/UDP 177 (148), proxies 196 (160), VPN 184 (168).
- On the narrowest phones "Route that fits" is "Route".
- The Sequence tab, which only TCP/UDP has here, takes its row as in the others.
- **The names of the places are 12px or more as shown**, except on the Overview at 1024×768 (10.8px), 1280×800 and 320×568, as in the fourteen today: there the map is under its full size and there is no window.
- **At 1440×900 all eight maps are as large as they were**: 769 wide. **At 1280×800 each keeps one size through its lesson**, where it used to change from step to step as the table grew. Width now, and before from step 1 to step 5:

| Lesson | Now | Before |
|---|---|---|
| ARP | 507 | 531, 587, 606, 606, 606 |
| Router | 460 | 554, 503, 503, 554, 498 |
| NAT | 460 | 606, 606, 554, 554, 498 |
| TCP/UDP | 455 | 587, 495, 495, 495, 495 |
| Packets | 451 | 587, 604, 604, 441, 441 |
| Ports | 451 | 495, 495, 495, 439, 441 |
| Proxies | 451 | 546, 546, 447, 447, 382 |
| VPN | 451 | 495, 495, 495, 398, 495 |

  Packets, ports and proxies end larger than they did; the other five end smaller, for the window beside or under the map. ARP, router, NAT and TCP/UDP have floors of their own in `figure-floor.spec.ts`.
- Every text of the pane was looked at at 57 sizes, 320 to 1920 wide, on the Overview and at every change of every step, with a second look in each ride. 18,183 views of the eight. One brush is left: at 320×800 the words of packets’ pieces pass over the edge of router d’s label by a pixel or two.

## Strings written here, for a fact-check

Short forms are in brackets. Each is followed by what it rests on in the lesson.

- **Shared:** "The server" (was "Web server") names who answers in ports, in the line and for a screen reader ("From The server: …"): SSH and Remote Desktop answer from it too. The map's callout says "A server". A look's line is the log's own sentence, with the table's title and the name of the device in the window.
- **Router**
  - "Your laptop", "Your router", "Provider's router", "Router a", "Router b", "Router c": the scene's parties.
  - Packet to 203.0.113.80 and 192.0.2.77, with "TTL 64" to "TTL 60": the addresses and the TTL each packet's row in the log gives. In step 5 the window leaves the TTL out: that step is about the route.
  - Route that fits "not looked up yet" ("not yet"), Next hop "not known yet"; "0.0.0.0/0, the default" with your router (step 1's fact), and with "the provider's router" ("provider's"), step 2.
  - "two: a /24 and a /0" ("a /24 and a /0"): step 3's fact, "Routes that fit: 203.0.113.0/24 and 0.0.0.0/0". "203.0.113.0/24, the longer", next hop router b: step 3's fact, "the longest prefix". Of two, it is the longer.
  - "found by router b", router c: step 4, "Router b looks up 203.0.113.80 in its own table and sends the packet on to router c". The lesson does not say which route, so the window does not.
  - "the server itself" ("the server"): step 4's fact, "Last next hop". The packet "delivered": step 4's last message.
  - Route that fits "none", Next hop "none", The packet "dropped": step 5's facts, "no default route" and "dropped".
  - Sent back "destination unreachable" ("unreachable"), Sent by "router a": step 5's message.
- **NAT**
  - "Your router", 198.51.100.23: the hook. Packet from, Reply to with their addresses and ports: the facts of steps 1 to 4 and each message's from and to. On the narrowest, the address alone, or "port 61023" and "port 63847".
  - Reply from "203.0.113.80:80" ("203.0.113.80"): step 2's message comes from example.net's address, port 80.
  - NAT table "empty": the table before step 1. "Port 61023: your laptop", "Port 63847: your phone": the table's rows.
  - "Port 80: asked for from outside" ("asked for"): step 5. "no row, no device" ("no row"): step 5's facts, "Row for port 80: none" and "Passed in: to no device".
- **ARP**
  - "Your laptop", 192.168.1.100. Packet "waiting", "on its way", "sent": steps 1 and 3. "another, waiting": steps 4 and 5, the next packet.
  - Router "MAC not known yet" ("MAC not known"), "MAC asked for", 00:00:5E:00:53:01, "MAC not known": steps 1, 2 and 5.
  - ARP cache "empty", "no answer yet": step 1's fact. "not saved yet": step 2, whose table is still empty with the answer in hand. "has the answer": step 3, the table's row. "entry removed", "no answer": step 5.
  - "sent, no request needed": step 4's facts, "Broadcasts: none", "ARP messages: none".
- **Ports**
  - "The server", 203.0.113.80. "web server, listening" ("web server"), "SSH server, listening" ("SSH server"): the lesson's table and its facts, "where the web server is listening", "where the SSH server is listening".
  - "accepts" ("web server, accepts", "SSH server, accepts", "Remote Desktop, accepts"): the log's "Accepts the connection."
  - Port 3389 "asked for", "nothing listening", "refused": step 4, "Listening on 3389: nothing", "Refuses the connection with a reset (RST)." "Remote Desktop, listening" ("Remote Desktop"): step 5's fact.
- **Packets**
  - "Your page", example.net. Page "not asked for yet", "asked for"; Cut into 1 to 4: step 1, "Cuts the file into four segments."
  - Arrived "nothing yet", and the pieces in the order they came, 1, 3, 4, 2: step 4's fact. "held" on 3 and 4: "Pieces 3 and 4: kept aside until piece 2 came".
  - In order "not yet", 1 to 4: step 5. "Browser has: the whole page" ("the page"): "Hands the whole page to the browser."
- **TCP/UDP**
  - Handshake "not yet", "SYN sent", "accepted", "done": step 1's three messages. "none for UDP" ("UDP: none"): step 4's fact, "Handshake: none".
  - Page, TCP and Voice, UDP "nothing yet"; "asked for"; "missing": step 2, "Piece 3 arrives, but piece 2 is missing." "held": "arrived, waiting for piece 2". "complete": step 3's status.
  - "lost" on Sam's 2: step 5, "lost, never sent again".
- **Proxies**
  - "Your request", techconcepts.app. Site sees "nothing yet", "198.51.100.23, your home", "203.0.113.30, the proxy": the table, "Connection from".
  - Proxy "none": step 1, "With no proxy". "not asked yet": step 2, before the CONNECT lands. "asked to connect" ("asked"), "tunnel open": step 2. "can't read it": step 3's fact, "The proxy reads: nothing that's encrypted".
  - Can read it "not sent yet", "only the two ends" ("the two ends"): step 1, "readable only by the two ends".
  - Server sees "nothing yet", Reverse proxy "nothing yet", "has it, encrypted" ("has it"), "decrypts it"; Can read it "not decrypted yet" ("not read yet"), "the reverse proxy too" ("the proxy too"): step 4.
  - "Server sees: 10.0.0.2, reverse proxy", "In a header: 198.51.100.23, you", "proxy and server too" ("server too"): step 5's facts and the table's third row, "Your browser, the reverse proxy and the server".
- **VPN**
  - "Your request", example.net. "Café's Wi-Fi", "VPN server", "After it": the table's rows, "On the café's Wi-Fi", "The VPN server", "After the VPN server". "On the way": step 1, "anyone on the way".
  - "not sent yet", "not used yet", "not there yet": before each message, and in step 2 for the request that will go through the tunnel. "can read it", "can't read it": the table's "Yes" and "No".
  - "agreeing on keys", "tunnel ready": step 2's text and its status. "has it, encrypted" ("has it"): step 3's message.

**Moments to check, beside the words:**

- Router: the window goes to the next device as the packet lands there, with its rows not looked up yet. In step 5 the home router does not look up: the lesson passes it by.
- Router: TTL goes down as each router sends the packet on.
- NAT: the reply is shown with where it comes from and goes to, so its two addresses are not read with the packet's before it.
- NAT: the row is there as the packet reaches the router, and the changed address as it leaves.
- ARP: the answer lights Router first, and the cache says "not saved yet" until the next step, as the lesson's table does.
- Ports: "accepts" shows as the SYN-ACK leaves the server, since it is the server's window.
- TCP/UDP: "accepted" shows as the SYN-ACK lands and "done" as the ACK lands, as the lesson's own cue opens the connection. The eight HTTP-family lessons say "open" one message earlier (RFC 9293 §3.5); here the word is about the handshake, which has three messages.
- TCP/UDP: Sam's 2 is marked lost only when 3 has come. Until then the laptop does not know.
- Packets: 3 and 4 stay "held" after piece 2 has come, until step 5 puts them in order.
- Proxies: "Site sees the proxy" shows as the proxy's own connection reaches the site, in step 2.
- VPN: the café "can't read it" shows as the packet leaves the laptop. The listener still sees that it goes to the VPN server, and the table says so.

## Still weak

- **Router changes window six times in step 5's story.** The name changes in the window's own bar, and the row's tint shows it, but it is the busiest of the twenty-two.
- **Route that fits is long.** On the narrowest phones it is "Route", and "two: a /24 and a /0" loses "two".
- **VPN's rows say who can read, not what they see.** That the café still sees "to the VPN server" is only in the table and the line.
- **The table's mark** comes as the look begins, and the table is under the pane: on a phone it is on its own tab.
- **On the smallest maps** router names go, and on some a stepped-back server's name goes too.
- **On the smallest map of the Overview**, at 375×570, the routers have no names; the first step with a window or a line has its own.
- D32's own list holds: the smallest phones, 200% zoom, and panes under 300px high.

## Tests changed, and why

- `e2e/ports.spec.ts`, `e2e/tcp-udp.spec.ts`: the figure at 1440×900 is 424px tall, from 438 or more, and TCP/UDP's at 375 over 190, from 225. In beats the map's box is the drawing's own; it had 8px of nothing over and under it. The drawing is as wide as it was.
- `e2e/figure-floor.spec.ts`: ARP, router, NAT and TCP/UDP at 1280×800, as above.
- `e2e/vpn.spec.ts` 34 compares step 1 with step 4, from step 3: in step 3 the web server's cable steps back, as in every lesson in beats. What it guards, that the tunnel ends at the server, is the same in step 4.
- `e2e/router.spec.ts` check 11 replays the step with motion too. The two rows that fit are marked from the step's start, for as long as their sentence is read, and the test could come to them too late.
- `src/scenes/drivers/net-map.vpn.test.ts` and `net-map.proxies.test.ts`: the ride now has a beat before it and a reading after it, so the tests look at the ride itself.
- `src/lesson/ScenePanel.beats.test.tsx`: "plays as it always has" looks at Networking's DHCP, since TCP/UDP is now in beats.

## Checks

- `src/lesson/beats-windows.test.ts`: each of the eight, row by row. `src/lesson/SceneBeats.test.tsx`: D32's measures over all twenty-two; the marked row; who drops. `src/scenes/drivers/net-map.beats.test.ts`: every beat of every lesson on the map ends on what `show` draws; a look's length; a parked piece.
- `src/engine/timeline.test.ts`: marking a table's row early is what the next moment has, and changes nothing else.
- Each new test was seen red, with its own fault put into a copy.
- `e2e/beats.spec.ts`: every text whole and clear of every other in the eight; nothing moves within a step; contrast in NAT, router and VPN.
