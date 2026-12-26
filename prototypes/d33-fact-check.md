# Fact-check: the window beside the map, six lessons (D33)

Checked 2026-12-26 by `claude-opus-5-6`, on branch `redesign-beats2` at `6d38796`. **95 strings: 92 ✅, 3 ❌. The 3 are two failures.**

What was checked: every status word in `src/lesson/beats-windows.ts` for UDP, IP, DNS, DHCP, ICMP and FTP, the shared words for them in `src/lesson/SceneBeats.tsx`, and the callouts that are new or changed on their maps. Each was read at the message that brings it and for as long as it stays. The changes were played through in order with the lessons' own events, so rows that stand still beside a change were read too; 18 steps were also watched in the built page, at 1440 and 390 wide. "m7" is the event's id; "a / b" is the long form and the phone's; "off" is as a message sets off. The lessons' sentences were not checked again.

The rule is the project's: true in the ordinary case passes; what would leave a beginner believing something false fails. This file is here, not in `docs/fact-checks/`, because every `.md` file in that folder is read as a lesson's report.

**Sources.** Every section named below was opened at the RFC Editor in this run, and each RFC's standing read from its index. None of them is obsoleted. Microsoft's page on network settings was opened for one callout.

## The two failures

### 1. UDP: "Packet 5: lost" and the red box "5 lost", from m5, in a window joined to the laptop

- **What a beginner would wrongly believe:** that the laptop knows at once that packet 5 is lost, and then decides not to send it again. The window is "Your call", a line joins it to the laptop, and in this system that line means "the laptop has this": the resolver's window has none, and IP's loses it when the packet leaves. TCP's window, one lesson earlier, rightly says nothing when a piece is lost. Here "lost" stands beside "Acknowledged: none", and in step 5 the report, which is how the app finds out, arrives as old news: "5 lost" has been in the window for two steps.
- **What is true:** UDP does not check that a message arrives and tells the sender nothing (RFC 768, Introduction; RFC 1122 §4.1.1). It resends nothing because it keeps no track, not because it has seen a loss (RFC 8085 §3.3). The receiver sees the gap in the sequence numbers (RFC 3550 §5.1), and the sender's app hears of it from the receiver's report (RFC 3550 §6, §6.4.1). The report gives how many were lost, not which.
- **Smallest fix (one word, no string changes):** `here: false` in the `udp` window, as DNS's has. Without the line it is the call as a whole, which the reader watches, and "lost" is what happened in it. The strings and their moments can then stay as they are.
- **If the line must stay:** `is('lost, laptop not told', 'lost')` at m5. It covers the wide window only: the phone's "lost" would still need the line gone.

### 2. FTP: "For the file: port 50000, not open", from m10 to m11

- **What a beginner would wrongly believe:** that port 50000 on the server is not open, that is, closed. The words read as one phrase about the port, and "open port" is a term with a meaning of its own. The site teaches it in Ports: a program "starts listening on port 3389, so the port is now **open**", and a connection to a closed port is refused. In the next step the app connects to this port and is accepted.
- **What is true:** at this moment the port is open. PASV asks the server to "listen" on a data port and wait, and the 227 reply gives the port it is listening on (RFC 959 §4.1.2). What is not open yet is the connection.
- **Smallest fix (wording, same timing):** `way('will use port 50000', 'port 50000')`. The phone's "port 50000" passes as it is.

## Remarks on strings that pass

1. **IP, "TTL: 63" while the packet crosses the provider's routers (m5, about 2.7 s).** It leaves the provider's router with 62 (RFC 1812 §5.3.1: a router takes at least 1 off as it forwards), but the window says 63 until example.net has it. Your router's own step changes the number as the packet sets off, so the wait shows here. It passes because the line beside it says "Each router takes 1 off the TTL and passes it on", and it ends at the right 60. Better, in `off`: `'m5 PACKET': row('TTL', way('1 less at each router', '1 less each'))`.
2. **UDP, "Your voice: nothing sent yet" while VOICE 1 is on its way (3.3 s).** The window follows the laptop, which has sent it, and the line says "Sends 20 milliseconds of your voice". TCP's "Request: not sent yet" passed in D32 in the same place. "nothing yet" is true throughout, and shorter.
3. **DNS, "Your laptop: has the address" (m8), in the resolver's window.** The resolver knows that it has answered, not that the answer has arrived: this is UDP. Nothing in the lesson turns on it, so it passes. "answered" is what the resolver knows, and it needs no short form.
4. **IP, "Next stop: being worked out" through the whole of step 1.** The step's text ends with the answer, your router; the window has it only as step 2 begins. It agrees with the line beside it ("The laptop is working out where to send the packet") and with the table.
5. **IP, "Next stop: 00:00:5E:00:53:01" under "Your packet".** The MAC address goes on the frame, not on the packet (RFC 826, Packet Generation; RFC 894). The row says where the packet goes next, not what is written on it; it is gone when TTL, which is written on it, comes; and step 3 teaches the frame.
6. **FTP, "For the file: closed" as the laptop's FIN lands (m17).** TCP's lesson says "closing" at that point and "closed" only at the last ACK (RFC 9293 §3.6, figure 12). FTP draws one FIN for the whole close, the lesson's own line is "Closes the data connection: the file is complete", and the end of the file is this close (RFC 959 §3.4.1). It passes as that picture's end.
7. **DHCP, "Lease" takes DNS's row at m5.** The laptop still has its DNS setting, and the table under the map still shows it in use. The window holds three rows, and one goes to make room, as in D32's windows.
8. **"Request" and "Reply" beside UDP's voice packets and IP's packet.** They are the event log's two marks, now in the line as well, and give the direction. A voice packet asks for nothing and Sam's voice is not an answer to one. "Acknowledged: none" and the sentences leave no doubt, and the legend was there before.
9. **"Laptop to every device"** is every device on the home network, not on the internet (RFC 1122 §3.2.1.3; RFC 826). The step says so beside it, and the ring stays over the home. "every device at home" would say it alone.

## Every string

### Shared words (SceneBeats.tsx)

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Broadcast | IP m1; DHCP m1, m3 | RFC 826, Packet Generation; RFC 2131 §3.1, §4.1 | Not at DHCP's renewal, which goes to the server alone (RFC 2131 §4.4.5). |
| ✅ | Laptop to every device | IP m1; DHCP m1, m3 | RFC 1122 §3.2.1.3; RFC 826 | See remark 9. |
| ✅ | Sends the next 20 milliseconds. | UDP m5, on its way | RFC 3551 §4.2 | The sentence stops before the loss. |
| ✅ | Lost on the way; This one is lost. | UDP m5, once it is lost | RFC 768, Introduction | The line tells the reader what happened; it is nobody's in particular. |
| ✅ | Request, Reply | every other message of the six | RFC 792; RFC 1034 §4.3.1; RFC 959 §4.2 | See remark 8. |

### what-is-udp, "Your call", with Sam

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Connection: none | start to m5 | RFC 768, Introduction; RFC 1122 §4.1.1 |  |
| ✅ | Your voice: nothing sent yet | start to m1 | RFC 768, Introduction | See remark 2. |
| ✅ | Your voice: 1, then 1 2 3 4 | m1 to m5, each as it lands | RFC 3550 §5.1 | The packets' own numbers. Real ones start at a random number. |
| ✅ | Acknowledged: none | start to m10 | RFC 768, Fields; RFC 1122 §4.1.1 | The header has no place for an acknowledgment. Right beside Sam's packets too: they acknowledge nothing. |
| ❌ | Packet 5: lost | m5 to m6 | RFC 8085 §3.3; RFC 3550 §6.4.1 | See failure 1. |
| ❌ | Your voice: 5 lost (the red box; on a phone the box alone) | m5 to the end | RFC 3550 §5.1, §6.4.1 | See failure 1. After the report the app knows that one of six is missing, not which. |
| ✅ | Packet 5: not sent again / not resent | m6 to m7 | RFC 8085 §3.3 | True of UDP, and of this app. With failure 1 mended it no longer reads as a choice made on seeing the loss. |
| ✅ | Your voice: 1–4, 6, then 7 | m6 and m11 to the end | RFC 3550 §5.1 | The gap is never filled. |
| ✅ | Sam's voice: 1, then 1 2 3 | m7 to the end | RFC 3550 §5.1 | Each direction counts its own. |
| ✅ | Report: 1 of 6 lost | m10 to m11 | RFC 3550 §6.4.1 | The report has the share lost and the total; "1 of 6" is both in plain words. |
| ✅ | Encoding: adapted | m11 to the end | RFC 3550 §6 | The app adapts, and may do so because of the report. Shown as the first packet with it lands. |

### what-is-ip, "Your packet", then "The reply"

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Your packet | start to m6 | RFC 791 §1.4 | The same packet after NAT: only its header has changed. |
| ✅ | The reply | m6, off, to the end | RFC 791 §1.4 | The name and all three rows change together, so no value of the first packet is left under it. |
| ✅ | From: 192.168.1.100 | start to m4 | RFC 791 §3.1 |  |
| ✅ | To: 203.0.113.80 | start to m6 | RFC 791 §3.1; RFC 3022 §2.2 | Rightly still when From changes: on the way out NAT changes the source only. |
| ✅ | Next stop: being worked out | step 1, to m1 | RFC 1122 §3.3.1.1 | See remark 4. |
| ✅ | Next stop: your router | m1, off | RFC 1122 §3.3.1.1, §3.3.1.2 | Known before ARP asks: the laptop asks for the router's MAC because it has chosen the router. |
| ✅ | Next stop: MAC address asked for / MAC asked for | m1 to m2 | RFC 826, Packet Generation |  |
| ✅ | Next stop: 00:00:5E:00:53:01 | m2 to m3 | RFC 826, Packet Reception; RFC 894 | See remark 5. |
| ✅ | TTL: 64 | m3, off, to m4 | RFC 791 §1.4, §3.1 | Set by the sender. Still 64 as it reaches your router, which takes 1 off when it forwards. |
| ✅ | From: 198.51.100.23 | m4, off, to m6 | RFC 3022 §2.2 | Your router writes it before it sends the packet on. |
| ✅ | TTL: 63 | m4, off, to m5 | RFC 1812 §5.3.1 | See remark 1. |
| ✅ | TTL: 60 | m5 to m6 | RFC 1812 §5.3.1 | The provider's router and two more: three off. The server takes none. |
| ✅ | From: 203.0.113.80 | m6, off, to the end | RFC 791 §3.1; RFC 3022 §2.2 | NAT leaves it alone on the way in. |
| ✅ | To: 198.51.100.23 | m6, off, to m7 | RFC 3022 §2.2 | The only address the server saw. |
| ✅ | TTL: starts fresh | m6, off, until it lands | RFC 791 §1.4 | Another packet, whose sender sets its own. No number is claimed. |
| ✅ | TTL: 61 | m6 to m7 | RFC 1812 §5.3.1 | From 64, three routers on the way back. |
| ✅ | To: 192.168.1.100 | m7, off, to the end | RFC 3022 §2.2 |  |
| ✅ | TTL: 60, the reply's | m7, off, to the end | RFC 1812 §5.3.1 | Your router takes 1 off as well. |

### what-is-dns, "DNS resolver", 192.0.2.53

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | .app: not known yet | start to m3 | RFC 1034 §5.3.3 | The example's cache is empty. A real resolver often has .app from an earlier question; the lesson says so. |
| ✅ | techconcepts.app: not known yet | start to m5 | RFC 1034 §5.3.3 | Right through the root's reply, which gives only .app's servers. |
| ✅ | The site (for techconcepts.app, on the narrowest phones) | all steps | RFC 1034 §5.3.3 | A shorter name for the same row. |
| ✅ | Your laptop: hasn't asked yet / not asked | start to m1 | RFC 1034 §4.3.1 | The resolver's own view: true until the query arrives. |
| ✅ | Your laptop: waiting for the address / waiting | m1 to m8 | RFC 1034 §4.3.1; RFC 9499 §6 | A recursive query gets the final answer, so the laptop waits through all three searches. |
| ✅ | .app: ask 192.0.2.20 | m3 to the end | RFC 1034 §5.3.3; RFC 9499 §4 | A referral is where to ask next. Kept after use, so it may stay. |
| ✅ | techconcepts.app: ask ns1, 198.51.100.40 / ask ns1 | m5 to m7 | RFC 1034 §5.3.3; RFC 9499 §4 | Not marked as done: it is not the site's address. |
| ✅ | techconcepts.app: 198.51.100.7 | m7 to the end | RFC 1035 §3.4.1; RFC 1034 §5.3.3 | The resolver has it one message before the laptop, and the row under it still says "waiting": right. |
| ✅ | Your laptop: has the address / has it | m8 to the end | RFC 1034 §4.3.1 | See remark 3. |

### what-is-dhcp, "Your laptop's settings"

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Address: none yet | start to m1 | RFC 2131 §4.1 |  |
| ✅ | Router: none yet; DNS: none yet | start to m2 | RFC 2131 §3.1 | The Discover may ask for them too (§4.4.1); they are still not there. |
| ✅ | Address: asked for | m1 to m2 | RFC 2131 §3.1 |  |
| ✅ | Address: 192.168.1.100 offered / offered | m2 to m3 | RFC 2131 §3.1, §4.3.1 | Not marked as done. |
| ✅ | Router: offered; DNS: offered | m2 to m4 | RFC 2131 §4.3.1; RFC 2132 §3.5, §3.8 | Still right beside "requested": they are the laptop's only with the ACK. |
| ✅ | Address: 192.168.1.100 requested / requested | m3 to m4 | RFC 2131 §3.1 step 3 |  |
| ✅ | Address: 192.168.1.100 | m4 to the end | RFC 2131 §3.1 step 5, §4.4.5 | Right all through the renewal: the laptop keeps using it. Left out: the check that nobody else has it. |
| ✅ | Router: 192.168.1.1 | m4 to the end | RFC 2131 §3.1 step 5; RFC 2132 §3.5 |  |
| ✅ | DNS: 192.0.2.53 | m4 to m5 | RFC 2131 §3.1 step 5; RFC 2132 §3.8 | See remark 7. |
| ✅ | Lease: asked to renew | m5 to m6 | RFC 2131 §4.4.5 | The laptop asks; the old lease still runs. |
| ✅ | Lease: 24 hours, renewed / renewed | m6 to the end | RFC 2131 §4.4.5 | The time starts again with the renewal. |

### what-is-icmp, "Your terminal", ping, traceroute

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Ping to: example.net | start to m3 | RFC 2151 §3.2 |  |
| ✅ | Answer: none yet | start to m1 | RFC 792, Echo |  |
| ✅ | Answer: waiting for it / waiting | m1 to m2, m13 to m14 | RFC 2151 §3.2 |  |
| ✅ | Round trip: not known yet | start to m2 | RFC 2151 §3.2 |  |
| ✅ | Answer: a reply | m2 to m3 | RFC 792, Echo |  |
| ✅ | Round trip: 31 ms | m2 to m3 | RFC 2151 §3.2 | There and back, and it is known only now. |
| ✅ | Route to: example.net | m3 to m13 | RFC 2151 §3.4 | Bold at m12, when example.net itself has answered. |
| ✅ | Hops found: none yet | m3 to m4 | RFC 2151 §3.4 |  |
| ✅ | Hop 1 to Hop 5: probe sent | m3, m5, m7, m9 and m11, each to its answer | RFC 2151 §3.4 | One probe a hop, where three is usual; the lesson says so. |
| ✅ | Hops found: 1, then 1 2 3 4 | m4 to m12, one with each answer | RFC 1812 §5.2.7.3, §5.3.1 | It grows on the answer, not on the probe. |
| ✅ | Hop 1: 192.168.1.1, 1 ms | m4 to m5 | RFC 1812 §5.2.7.3; RFC 2151 §3.4 | The router's own address, from its own message. |
| ✅ | Hop 2: 198.51.100.1, 9 ms | m6 to m7 | RFC 1812 §5.2.7.3; RFC 2151 §3.4 | The time is there and back to that hop, as in the table. |
| ✅ | Hop 3: 198.51.100.129, 18 ms | m8 to m9 | RFC 1812 §5.2.7.3; RFC 2151 §3.4 |  |
| ✅ | Hop 4: 203.0.113.1, 27 ms | m10 to m11 | RFC 1812 §5.2.7.3; RFC 2151 §3.4 | The same address that answers in step 6. |
| ✅ | Hop 5: 203.0.113.80, 31 ms | m12 to m13 | RFC 792, Echo; RFC 2151 §3.4 | example.net itself, not a router. Traceroute lists it as the last line. |
| ✅ | Hops found: 1 2 3 4 5 | m12 to m13 | RFC 2151 §3.4 | Counts example.net, as traceroute and the lesson do. |
| ✅ | Ping to: 203.0.113.99 | m13 to the end | RFC 2151 §3.2 |  |
| ✅ | Answer from: nobody yet | m13 to m14 | RFC 1812 §5.2.7.1 |  |
| ✅ | Answer: can't be reached / unreachable | m14 to the end | RFC 1812 §5.2.7.1 (code 1) | It is the router's report. Beside "Answer from" nobody will take it for 203.0.113.99's own answer. |
| ✅ | Answer from: 203.0.113.1 | m14 to the end | RFC 1812 §5.2.7.1, §3.3.2 | The router in front of that network, after ARP found nobody. |

### what-is-ftp, "Your file app", files.example.net

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | For commands: no connection yet / none yet | start to m1 | RFC 9293 §3.5, figure 6 |  |
| ✅ | For commands: asked for | m1 to m2 | RFC 9293 §3.5 |  |
| ✅ | For commands: open | m2 SYN-ACK to m20 | RFC 9293 §3.5, figure 6; RFC 959 §2.3 | The app's side is open at the SYN-ACK, as in D32. Rightly still open while the file's connection closes. |
| ✅ | For commands: closed | m20 221 to the end | RFC 959 §4.1.1 (QUIT), §4.2.1 | Not at QUIT: the server closes it, with the 221. |
| ✅ | For the file: no connection yet / none yet | start to m10 | RFC 959 §3.3 |  |
| ❌ | For the file: port 50000, not open | m10 to m11 | RFC 959 §4.1.2 (PASV) | See failure 2. The phone's "port 50000" is true. |
| ✅ | For the file: asked for | m11 to m12 | RFC 9293 §3.5 |  |
| ✅ | For the file: open | m12 SYN-ACK to m16 | RFC 9293 §3.5, figure 6 | Through STOR and 150, which go on the other connection. |
| ✅ | For the file: sending report.pdf / sending it | m16, off | RFC 959 §3.4.1 |  |
| ✅ | For the file: report.pdf sent / file sent | m16 to m17 | RFC 959 §3.4.1 | Sent, not yet confirmed: the 226 comes at m18. |
| ✅ | For the file: closed | m17 FIN to the end | RFC 959 §3.4.1, §3.3; RFC 9293 §3.6 | See remark 6. |
| ✅ | Watcher reads: nothing yet | start to m4 | RFC 9293 §3.5 | The handshake has crossed, and has nothing in it to read but addresses and ports. |
| ✅ | Watcher reads: the greeting | m4 to m5 | RFC 959 §4.2.1; RFC 2577 §6 |  |
| ✅ | Watcher reads: your user name / user name | m5 to m7 | RFC 959 §4.1.1; RFC 2577 §6 |  |
| ✅ | Watcher reads: name and password / your password | m7 to m16 | RFC 2577 §5 | The port and the file's name can be read as well; the table lists them. |
| ✅ | Watcher reads: password and file / the file too | m16 to the end | RFC 2577 §5, §6 | The user name is left out, not taken back. |

### The map

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Your router: 192.168.1.1 inside, 198.51.100.23 outside | IP, every step | RFC 3022 §2.2 | One address on each side. On a small map the name alone. |
| ✅ | Your router: 192.168.1.1, hands out addresses | DHCP, every step | Microsoft, "Essential network settings and tasks in Windows"; RFC 2131 §3.1 | The ordinary home. The laptop does not know this address until m2; the callout is the map's, and the window beside it says "none yet". |
| ✅ | Voice server | UDP | RFC 3550 §2.3 | The call goes through a server, as most do; the callout claims no more. |
| ✅ | Name servers | DNS | RFC 1034 §4.3.1; RFC 9499 §6 | Root, .app and ns1 all are. The resolver stands apart with its own name. |
| ✅ | File server | FTP | RFC 959 §2.2 | "port 21" under it is the commands' port; the file's is in the window. |

Not listed, because they state nothing about the network: the windows' names other than IP's two, and the addresses in their bars, which match each lesson's own example names. The names for a screen reader are built from the same strings and say the same.

## Re-check, 2026-12-26

Checked by `claude-opus-5-6`, on branch `redesign-beats2` at `4b00a2c`: the words and moments that changed since `6d38796`. **95 strings: 94 ✅, 1 ❌.** Both failures above are closed. The one that fails is new, and it is the word that remark 3 above proposed: that advice was wrong.

The changes were played through again in order with the lessons' own events, by the same rule. UDP's steps 1, 3 and 5, DNS's step 5 and FTP's steps 3 and 4 were watched in a built page with these strings, at 1440, 390 and 320 wide. The sections named were opened at the RFC Editor in the check above, earlier the same day.

### 1. UDP, no line to the laptop: "Packet 5: lost" and "5 lost" — ✅ ✅

m5 to m6, and m5 to the end. No line is drawn at any of the three widths, from the first packet to the last. "Your call" now reads as the whole call, which the reader watches, as the lesson's table and log do. "Lost" is what happened in it (RFC 768, Introduction; RFC 8085 §3.3), and step 5's report is news to the app (RFC 3550 §6.4.1). "Acknowledged: none" beside it says that nobody has told the laptop.

"not sent again" / "not resent" and the rest of UDP's rows still hold without the line. Sam's voice and the report reach the laptop, but they are part of the call too.

### 2. UDP, "Your voice: nothing yet" — ✅

Start to m1. It is true until the first packet lands, while that packet is on its way too, and it no longer disagrees with "Sends 20 milliseconds of your voice" beside it. It has no short form and needs none. Remark 2 is closed.

### 3. FTP, "For the file: will use port 50000" / "port 50000" — ✅

m10 227 to m11, and as the SYN rides. The server is listening on that port and has just given its number (RFC 959 §4.1.2, PASV), and the app's next message goes there. The words speak of the connection to come and say nothing of the port being shut. "asked for" and "open" follow in their turn. "For commands: open" beside it is the other connection. The phone's form says less, and nothing else.

### 4. DNS, "Your laptop: answered" — ❌

m8 to the end, in the resolver's window. One form at every width.

- **What a beginner would wrongly believe:** that the laptop answered. In this row the laptop is the one that does each thing: "Your laptop: hasn't asked yet", "Your laptop: waiting for the address". So "Your laptop: answered" reads as its next act. A screen reader is given it as a sentence, "your laptop answered". Who asks and who answers is what this lesson teaches.
- **What is true:** the resolver answers and the laptop gets the answer (RFC 1034 §4.3.1; RFC 9499 §6, recursive mode).
- **Smallest fix (wording, same timing):** go back to `is('has the address', 'has it')`, which passed above. What remark 3 said against it is small: it is true as the message lands, and that is when it shows.

### Any other word, moment or callout that changed

None in the two files. The rest of the diff of `SceneBeats.tsx` is sizes and places: how low the pane gets, which side the line stands on, how far a server's name may run past its plate. In DNS a slightly wider phone now counts as one of the narrowest, so it shows "The site" for techconcepts.app and the short forms; all of them were checked above. What a screen reader is told of each message ("From …", `announce.ts`) changed in other files and was not judged here.
