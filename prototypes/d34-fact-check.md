# Fact-check: the window beside the map, eight Networking lessons (D34)

Checked 2026-12-26 by `claude-opus-5-6`, on branch `redesign-beats3` at `bb79dcc`. **Now, at `0047200`: 128 strings, 127 ✅, 1 ❌** (the re-check, next). **First check: 125 strings: 118 ✅, 7 ❌. The 7 are six failures**: two in ARP, one in TCP/UDP, three in Proxies. Router, NAT, Ports, Packets and VPN have none.

> **After this report:** the one failure, VPN step 2, is closed. The line it names is deleted, so the window is back to the words that passed in the first check, and nothing is open.

## Re-check, 2026-12-26

Checked by `claude-opus-5-6`, on branch `redesign-beats3` at `0047200`: the words and moments that changed since `bb79dcc`. **All six failures below are closed. 16 rows judged: 15 ✅, 1 ❌.** The one that fails is new, and it is the change that remark 1 below proposed: that advice was wrong. The strings are 128 now, not 125: NAT's "Reply from", ARP's "not saved yet" and VPN's step 2 are three more. Everything from "What was checked" down is the first report, as it was.

The changes were played through again in order with the lessons' own events, by the same rule, and every step of the seven lessons with a change was watched in a built page with these strings, at 1440×900, 390×844 and 360×740 (the narrowest form). Every short form that changed fits its row, by the page's own widths. The sections named were opened at the RFC Editor in the first check, earlier the same day; RFC 3022's figure 3 was read again for the new row.

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Router, Route that fits: found by router b | s4-to-c, off, until it lands | RFC 1812 §5.2.1.2 step 5 | One form. It no longer points down at router c's table, and "Next hop: router c" under it is router b's own choice. |
| ✅ | NAT, Reply from: 203.0.113.80:80 / 203.0.113.80 (new) | s2-in to s3-out | RFC 3022 §2.2, figure 3, §4.1 | The site's address and port, and rightly still when "Reply to" changes: on the way in NAT changes the destination only. It stays while the phone's packet rides, as the last reply, and goes when that lands. |
| ✅ | NAT, Packet from: 198.51.100.23:61023 / 198.51.100.23 | s1-onward, off, now to s2-in | RFC 3022 §2.2, §4.1 | It leaves as the reply lands, so the two are never read as one line. Remark 2 is closed. |
| ✅ | ARP, Router: MAC not known yet / MAC not known | start to s1-ask | RFC 1122 §3.3.1.1, §3.3.1.2; RFC 826, Packet Generation | Failure 2 is closed. |
| ✅ | ARP, Router: MAC asked for | s1-ask to s2-answer; s5-ask to s5-answer | RFC 826, Packet Generation | One form now. |
| ✅ | ARP, ARP cache: no answer yet | s1-miss, now only to s2-answer | RFC 826, Packet Generation | It ends as the answer lands. |
| ✅ | ARP, ARP cache: not saved yet (new) | s2-answer to s3-packet | RFC 826, Packet Reception | Beside the address that has just come, and over the lesson's empty table, it says what is left to do. Failure 1 is closed. |
| ✅ | ARP, Router: MAC not known | s5-remove to s5-ask | RFC 1122 §2.3.2.1, §3.3.1.2 | One form now. Failure 2 is closed. |
| ✅ | TCP/UDP, Handshake: none for UDP / UDP: none | s4-v1, off, to the end | RFC 768, Introduction; RFC 9293 §3.5 | Beside "Page, TCP: complete" it now speaks of UDP at every width. Failure 3 is closed. |
| ✅ | Proxies, Proxy: not asked yet | s2-connect, off, until it lands | RFC 9110 §3.7, §9.3.6 | There is a proxy, and the request to it is on its way. Failure 4 is closed. |
| ✅ | Proxies, Can read it: only the two ends / the two ends | now from s3-in to s4-get | RFC 9846 §1; RFC 9110 §9.3.6 | Right while the proxy holds the request and passes it on, and it agrees with "Proxy: can't read it" over it. Failure 5 is closed. |
| ✅ | Proxies, Server sees: nothing yet | s4-get, off, to s5-get | RFC 9110 §3.7 | The web server behind the reverse proxy, as in step 5. Failure 6 is closed. |
| ✅ | Proxies, Reverse proxy: nothing yet | s4-get, off, until it lands | RFC 9110 §3.7 | Remark 5 is closed. |
| ✅ | Proxies, Can read it: not decrypted yet / not read yet | s4-get to s4-note | RFC 9110 §3.7; RFC 9846 §1 | Beside "has it, encrypted". Failure 5 is closed. |
| ❌ | VPN, Café's Wi-Fi: not sent yet; On the way: not sent yet, in step 2 (new) | s2-init, off, to s3-esp | RFC 3552 §3.2, §3.2.1 | See below. |
| ✅ | Ports, The server | every message, in the line and read aloud | RFC 9293 §3.10.7.2 | No word of it changed since the first check. "From The server: Accepts the connection." is right for all three programs. |

Not a string: a row's mark now goes as an RST lands, as it does for a reply. "Port 3389: refused" stays, and is right.

### VPN step 2, "Café's Wi-Fi: not sent yet" and "On the way: not sent yet" — ❌

Through all of step 2 (about 17 s), and for as long as the reader rests there. One form at every width.

- **What a beginner would wrongly believe:** that the request the café could read a moment ago was not sent, so that nobody has read it. The window is still "Your request, example.net", and the same two rows go from "can read it" back to "not sent yet". Next to it, at the same moment, the lesson's own table "Who can read your request" says of the café's Wi-Fi: "example.net", "Readable", "Yes: the request and the page". The page that came back is still on the laptop's screen, and on the listener's. The two say opposite things about one request, and step 1's point is that this one was read.
- **What is true:** step 1's request was sent in the clear, and anyone listening could have read it (RFC 3552 §3.2.1). It is the next one, which step 3 sends, that has not gone yet, and nothing in the window says that it means the next one. Proxies can start again with "not sent yet" because each of its ways has a map that starts afresh and a table row of its own. VPN's step 2 has neither.
- **Smallest fix (take out one line):** remove `'s2-init IKE_SA_INIT'` from `off`. Both rows then keep "can read it" until step 3, as the table does, and that passed in the first check. What remark 1 held against it is small: step 3 puts it right as it begins.

## The first check

What was checked: every status word in `src/lesson/beats-windows.ts` for Router, NAT, ARP, Ports, Packets, TCP/UDP, Proxies and VPN; the shared words for them in `src/lesson/SceneBeats.tsx` and `src/scenes/beats.ts`; the one name changed in `src/lesson/senders.ts`; and the maps' callouts, whose words did not change. Each was read at the message that brings it and for as long as it stays, with the rows that stand still beside it. The changes were played through in order with the lessons' own events, and all 40 steps were then watched in the built page, at 1440×900 and 390×844, with every text of the window and the line taken down as it changed. "a / b" is the long form and the short one, which shows wherever the window is under 240px wide: every phone, and a narrow column beside the map. "Off" is as a message sets off. One string that is right at one moment and wrong at another has two rows. The lessons' sentences were not checked again.

The rule is the project's: true in the ordinary case passes; what would leave a beginner believing something false fails. The justifications in [d34-beats.md](d34-beats.md) were read as claims. This file is here, not in `docs/fact-checks/`, because every `.md` file in that folder is read as a lesson's report.

**Sources.** Every section named below was opened at the RFC Editor in this run, and each RFC's standing read from its index. None of them is obsoleted. TLS 1.3 is cited from RFC 9846, which replaced RFC 8446 in July 2026. Microsoft's page on the Remote Desktop port was opened for that port.

## The six failures

### 1. ARP: "ARP cache: no answer yet", from the moment the answer lands (s2-answer) to step 3

- **What a beginner would wrongly believe:** that the laptop is still waiting for an answer. In one window, "Router: 00:00:5E:00:53:01" lights up and "ARP cache: no answer yet" stands under it, beside the line "Answers with its MAC address." This is where step 2 rests, so it stays for as long as the reader does.
- **What is true:** the answer has come. A device puts it in its table as it takes the packet in, before it does anything else with it (RFC 826, Packet Reception). The lesson tells this in two steps, and its table is still empty in step 2, so the window may say that nothing is written down yet. It may not say that there is no answer.
- **Smallest fix (one row at one event):** `'s2-answer IS AT': row('Router', is('00:00:5E:00:53:01'), { [CACHE]: not('not saved yet') })`. It agrees with the empty table, needs no short form and is narrower than the words it replaces. Step 1's "no answer yet" is right and stays.

### 2. ARP, short forms: "Router: not known yet" (step 1) and "Router: not known" (step 5)

- **What a beginner would wrongly believe:** that the laptop does not know its router, and that ARP is how it finds out which device that is.
- **What is true:** the laptop knows its router, by its IP address: that is how it can ask who has 192.168.1.1 (RFC 1122 §3.3.1.1 and §3.3.1.2; RFC 826, Packet Generation). It does not know the router's MAC address. The lesson's own first lines say just this: "Your laptop knows your router's IP address but not its MAC address." The long forms are right because they have the word "MAC", and the short forms leave that word out.
- **Smallest fix (wording, same timing):** `not('MAC not known yet', 'MAC not known')` at the start, and `not('MAC not known')` with no short form at s5-remove. By the page's own widths "MAC not known" takes 87px, where a phone's row has 126 and the narrowest's 105. "MAC asked for" (82px) can lose its short form as well.

### 3. TCP/UDP, short form: "Handshake: none", from the call's first packet (s4-v1, off) to the end of the lesson

- **What a beginner would wrongly believe:** that the page came over TCP with no handshake. On a phone the window rests, through steps 4 and 5, on "Handshake: none", "Page, TCP: complete", "Voice, UDP: 1". A row that said "done" now says "none", and nothing in the window says that it speaks of another protocol. This is the very difference the lesson teaches.
- **What is true:** the page's connection was opened with a handshake of three messages (RFC 9293 §3.5). It is UDP that has none (RFC 768, Introduction).
- **Smallest fix (one short form):** `is('none for UDP', 'UDP: none')`. It takes 68px of a phone's 91, and 63 of the narrowest's 68.

### 4. Proxies: "Proxy: none" while the browser asks the proxy (s2-connect, on its way, about 3.3 s)

- **What a beginner would wrongly believe:** that there is no proxy, while the map has just drawn one, the line says "Asks the proxy to connect it to the site" and the message is riding to it. In step 1 the same words rightly say that there is none, so here they say it again.
- **What is true:** the laptop is now set to use a proxy, and that is why this message goes there (RFC 9110 §3.7 and §9.3.6).
- **Smallest fix (one row at one event):** in `off`, `'s2-connect CONNECT'` also sets `Proxy: not('not asked yet')`.

### 5. Proxies: "Can read it: not sent yet", once the request has been sent and has landed

At s3-in, from its landing until s3-out lands (about 3.8 s), beside "Proxy: can't read it". And at s4-get, from its landing until the look (about 0.8 s), beside "Reverse proxy: has it, encrypted".

- **What a beginner would wrongly believe:** that the request has not left yet, or that what the proxy holds is something else. The two rows contradict each other, and in step 3 the line says "Passes the request on without reading it".
- **What is true:** it has been sent, and from the moment it left only the two ends can read it: your browser and the site (RFC 9846 §1; RFC 9110 §9.3.6). In step 4 the reverse proxy has it and has not decrypted it yet.
- **Smallest fix (two events):** `'s3-in ENCRYPTED': row('Proxy', is('can’t read it'), { [CAN]: ENDS })`, after which s3-out's own change says nothing new and may go; and at `'s4-get ENCRYPTED'` in `changes`, also `[CAN]: not('not decrypted yet', 'not read yet')`.

### 6. Proxies: "Site sees: nothing yet", through step 4 and into step 5

- **What a beginner would wrongly believe:** that the reverse proxy is a stranger between you and the site, who has decrypted and read your HTTPS request before the site has seen anything. The window rests on "Site sees: nothing yet", "Reverse proxy: decrypts it", "Can read it: the reverse proxy too".
- **What is true:** a reverse proxy is the site's own. Toward you it acts as the site's server (RFC 9110 §3.7). The lesson says that it works for the site and that the site's address now leads to it, and the map draws it on techconcepts.app's own plate. What has seen nothing yet is the web server behind it. Step 5 has the right name for the row, "Server sees".
- **Smallest fix (the row's name, one event early):** in `off`, `'s4-get ENCRYPTED': { rows: { [SITE]: null, 'Server sees': not('nothing yet'), Proxy: null, 'Reverse proxy': not('not there yet'), [CAN]: not('not sent yet') } }`, in this order. Step 5's change then fills the same row.

The fixes for 4, 5 and 6 were played through together in a copy of the window: each row keeps its place from step 1 to step 5, and no other moment changes.

## Remarks on strings that pass

1. **VPN, "Café's Wi-Fi: can read it" and "On the way: can read it" through step 2.** They speak of step 1's request, which is still the last one sent, and the lesson's table says the same until step 3. But the step rests on "VPN server: tunnel ready" between two "can read it", and a quick reader could take it that the tunnel changes nothing. Step 3 puts it right as it begins. If a word is to change, `not('not sent yet')` in both rows as s2-init sets off makes room for the next request, as Proxies does at each new way.
2. **NAT, "Packet from: 198.51.100.23:61023" beside "Reply to: 192.168.1.100:50422" (step 2, to s3-out).** The first is the packet that went out, the second the reply that came in. Read as one line, the reply seems to come from the router's own address, where it still comes from the site: on the way in only the destination changes (RFC 3022 §4.1). "Packet" and "Reply" are the log's two words, and the line keeps them apart. Letting "Packet from" go at s2-in, as it does at s4-in, would end it.
3. **Packets, "3 held, 4 held" after piece 2 has come (s4-p2, where step 4 rests).** The fact beside it says "kept aside until piece 2 came", and TCP/UDP's window lets its piece 3 go as the gap fills. It passes because the lesson's table still has both as "waiting" and puts them in order in step 5. A phone shows the boxes without the word.
4. **Router, "found in its own table" (s4-to-c).** "Its own" is router b's, but the table under the map is router c's already, for the lesson has no table of router b's. The window's name says whose it is. "found" alone, or "found by router b", would not point down at the wrong table.
5. **Proxies, "Reverse proxy: not there yet" (s4-get, on its way).** The request is not there yet. In step 1 the same row said whether there was a proxy at all, so it can be read as "no reverse proxy yet", under a map that has just drawn one. The line says where the request goes, and it lasts one ride. "nothing yet" says it without the doubt.
6. **TCP/UDP, "Voice, UDP: nothing yet" while and after your own voice goes out (s4-v1, about 8 s with the ride of Sam's).** The row is what has come, Sam's voice, as the table's title says; the row's name does not say whose.
7. **ARP, "Packet: sent, no request needed" beside "ARP cache: entry removed" (s5-remove, about 2.8 s).** It speaks of the packet sent in step 4. The next look changes it.
8. **"Not sent yet" and "not asked for yet" while the message is on its way** (Packets s1, Proxies s1, s3 and s4, VPN s1). The same choice as in D32 and D33: a row changes when its message has been taken in. It passes for the ride, and only for the ride: failure 5 is where it goes on.

## Every string

### Shared words (SceneBeats.tsx, senders.ts, beats.ts)

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Routing table, NAT table, ARP cache, Listening ports, in the mark’s place | every look | the tables’ own titles | The name beside it is the device whose table it is, at each of the looks. |
| ✅ | Your laptop, Your router, Provider’s router, Router c, Router a, The server, beside a look | the same | RFC 1812 §5.2.4.3; RFC 826, Packet Generation; RFC 9293 §3.10.7.2 | Each device looks in its own table. |
| ✅ | Dropped, Router a | router, s5-drop | RFC 1812 §4.3.3.1, §5.2.4.3 | The router with no route is the one that drops it. |
| ✅ | TCP at one end, nothing sent | packets, s1-cut, s5-order, s5-done | RFC 9293 §3.7 | The cut is at the server’s end, the other two at the laptop’s; the words name neither. |
| ✅ | At the reverse proxy, nothing sent | proxies, s4-note | RFC 9110 §3.7 |  |
| ✅ | Your laptop to every device | arp, both broadcasts | RFC 826, Packet Generation | Every device on this network, as in D33’s remark 9. |
| ✅ | The server (was Web server) | ports, every message, and read aloud | RFC 9293 §3.10.7.2 | Better than before: SSH and Remote Desktop answer from it too. The map’s callout says "A server". |
| ✅ | The other names in "… to …" | every message of the eight | the maps’ callouts | All match who sends and who gets it, "Router b to your laptop" for the held piece included. |

### router, the device that has the packet

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Your laptop; Your router; Provider’s router; Router b; Router c; Router a; Your laptop | the name, changing as each packet lands; back to the laptop at s5-to-isp, off, and at s5-icmp | RFC 1812 §5.2.1.2 | No route or next hop of one device is left under the next one’s name. In step 5 your router is passed by, as the line says ("goes out through your router"). |
| ✅ | Packet to: 203.0.113.80 | start to s5-to-isp | RFC 1812 §5.2.1.2 | The destination never changes on the way. |
| ✅ | , TTL 64 | start to s2-packet | RFC 1812 §5.3.1 | Still 64 while it is at your router: one comes off as it is forwarded. |
| ✅ | , TTL 63; , TTL 62; , TTL 61; , TTL 60 | s2-packet, s3-packet, s4-to-c, s4-delivered, each as it sets off | RFC 1812 §5.2.1.2 step 7, §5.3.1 | Four routers, four off. The server takes none. |
| ✅ | Route that fits: not looked up yet / not yet | each time a packet lands, until the look | RFC 1812 §5.2.1.2 step 5 | On the narrowest phones the row is "Route". |
| ✅ | Next hop: not known yet | the same | RFC 1812 §5.2.4.3 |  |
| ✅ | Route that fits: 0.0.0.0/0, the default / 0.0.0.0/0 | s1-match, s2-match; s5-to-isp and s5-to-a, off | RFC 1122 §3.3.1.2; RFC 1812 §5.2.4.3 |  |
| ✅ | Next hop: your router | s1-match; s5-to-isp, off | RFC 1122 §3.3.1.1, §3.3.1.2 |  |
| ✅ | Next hop: the provider’s router / provider’s | s2-match | RFC 1812 §5.2.4.3 |  |
| ✅ | Route that fits: two: a /24 and a /0 / a /24 and a /0 | s3-candidates to s3-winner | RFC 1812 §5.2.4.3, rule 1 | Not marked as done, and Next hop still "not known yet": right. |
| ✅ | Route that fits: 203.0.113.0/24, the longer / 203.0.113.0/24 | s3-winner | RFC 1812 §5.2.4.3; RFC 4632 §5.1 | Longer is the prefix’s length, which the line beside it says too. |
| ✅ | Next hop: router b | s3-winner | RFC 1812 §5.2.4.3 |  |
| ✅ | Route that fits: found in its own table / found | s4-to-c, off | RFC 1812 §5.2.1.2 step 5 | See remark 4. |
| ✅ | Next hop: router c | s4-to-c, off | RFC 1812 §5.2.4.3 |  |
| ✅ | Route that fits: 203.0.113.0/24 | s4-match to s5 | RFC 1812 §5.2.4.2 |  |
| ✅ | Next hop: the server itself / the server | s4-match | RFC 1812 §5.2.4.3 | On a network the router is on, the next hop is the destination. |
| ✅ | The packet: delivered | s4-delivered to s5 | RFC 1812 §5.2.4.3 |  |
| ✅ | Packet to: 192.0.2.77 | s5-to-isp, off, to the end | RFC 1812 §5.2.1.2 | No TTL is claimed. All the rows change together, so nothing of the first packet is left. |
| ✅ | Next hop: router a | s5-to-a, off | RFC 1812 §5.2.4.3 |  |
| ✅ | Route that fits: none; Next hop: none | s5-nomatch | RFC 1812 §5.2.4.3, §4.3.3.1 | Not even a default route. |
| ✅ | The packet: dropped | s5-drop to s5-icmp | RFC 1812 §4.3.3.1, §5.2.4.3 | Before the message goes back. |
| ✅ | Sent back: destination unreachable / unreachable | s5-icmp to the end | RFC 792, Destination Unreachable Message; RFC 1812 §4.3.3.1; RFC 3022 §4.3 | Shown when it reaches the laptop, not when it is sent. |
| ✅ | Sent by: router a | s5-icmp to the end | RFC 1812 §4.3.3.1 | Not by 192.0.2.77. |

### nat, "Your router", 198.51.100.23

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Packet from: none yet; Reply to: none yet | start to s1-out; start to s2-in | RFC 3022 §2.2 |  |
| ✅ | NAT table: empty | start to s1-out | RFC 3022 §2.2 |  |
| ✅ | Packet from: 192.168.1.100:50422 / 192.168.1.100 | s1-out to s1-onward | RFC 3022 §2.2 | As it reaches the router, not yet changed. |
| ✅ | Port 61023: your laptop | s1-out to the end | RFC 3022 §2.2 | There before the packet leaves, and still right through steps 3 to 5. |
| ✅ | Packet from: 198.51.100.23:61023 / 198.51.100.23 | s1-onward, off, to s3-out | RFC 3022 §2.2, §4.1 | See remark 2. |
| ✅ | Reply to: 198.51.100.23:61023 / port 61023 | s2-in; s4-in2 | RFC 3022 §2.2, §4.1 | Where the reply is addressed: the only address the site saw. |
| ✅ | Reply to: 192.168.1.100:50422 / 192.168.1.100 | s2-back, off; s4-laptop, off, to s5 | RFC 3022 §2.2, §4.1 | Changed before it goes in. |
| ✅ | Packet from: 192.168.1.101:50613 / 192.168.1.101 | s3-out to s3-onward | RFC 3022 §2.2 |  |
| ✅ | Port 63847: your phone | s3-out to the end | RFC 3022 §2.2 |  |
| ✅ | Packet from: 198.51.100.23:63847 / 198.51.100.23 | s3-onward, off, to s4-in | RFC 3022 §2.2, §4.1 | On a phone the port that is new is in the row under it. |
| ✅ | Reply to: 198.51.100.23:63847 / port 63847 | s4-in | RFC 3022 §2.2 |  |
| ✅ | Reply to: 192.168.1.101:50613 / 192.168.1.101 | s4-phone, off | RFC 3022 §2.2, §4.1 |  |
| ✅ | Port 80: asked for from outside / asked for | s5-stranger to s5-nomatch | RFC 3022 §2.2 |  |
| ✅ | Port 80: no row, no device / no row | s5-nomatch to the end | RFC 3022 §2.2 | Without a fixed mapping, which the lesson’s fact beside it names. |

### arp, "Your laptop", 192.168.1.100

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Packet: waiting | start to s3-packet | RFC 1122 §2.3.2.2 | The host keeps it until the address is known. |
| ❌ | Router: MAC not known yet / not known yet | start to s1-ask | RFC 1122 §3.3.1.1, §3.3.1.2; RFC 826, Packet Generation | Short form only: see failure 2. The long form is right. |
| ✅ | Router: MAC asked for / asked for | s1-ask to s2-answer; s5-ask to s5-answer | RFC 826, Packet Generation | The short form passes, for the request does ask for the device at 192.168.1.1. "MAC asked for" fits a phone too. |
| ✅ | ARP cache: empty | start to s1-miss | RFC 826, Packet Generation |  |
| ❌ | ARP cache: no answer yet | s1-miss to s3-packet | RFC 826, Packet Reception | Right in step 1. False from s2-answer: see failure 1. |
| ✅ | Router: 00:00:5E:00:53:01 | s2-answer to s5-remove; s5-answer to the end | RFC 826, Packet Reception |  |
| ✅ | Packet: on its way; Packet: sent | s3-packet; s4-packet | RFC 826, Packet Generation; RFC 1122 §2.3.2.2 |  |
| ✅ | ARP cache: has the answer | s3-packet, off, to s5-remove; s5-answer to the end | RFC 826, Packet Reception | In step 5 it comes with the answer itself, as it does in the standard. |
| ✅ | Packet: another, waiting | s4-hit to s4-packet; s5-miss to the end | RFC 826, Packet Generation | The lesson ends before this last one is sent. |
| ✅ | Packet: sent, no request needed / sent | s4-packet to s5-miss | RFC 826, Packet Generation | See remark 7. |
| ✅ | ARP cache: entry removed | s5-remove to s5-miss | RFC 1122 §2.3.2.1 |  |
| ❌ | Router: MAC not known / not known | s5-remove to s5-ask | RFC 1122 §3.3.1.2, §2.3.2.1 | Short form only: see failure 2. |
| ✅ | ARP cache: no answer | s5-miss to s5-answer | RFC 826, Packet Generation | Gone as the answer lands: right. |

### ports, "The server", 203.0.113.80

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Port 80: web server, listening / web server | start to s1-synack | RFC 9293 §3.10.7.2; RFC 9110 §4.2.1 | Listening before anyone asks. |
| ✅ | Port 443: web server, listening / web server | start to s2-synack | RFC 9293 §3.10.7.2; RFC 9110 §4.2.2 |  |
| ✅ | Port 22: SSH server, listening / SSH server | start to s3-synack | RFC 9293 §3.10.7.2; RFC 4253 §4.1 |  |
| ✅ | Port 80: web server, accepts / web server | s1-synack, off, to s4-syn | RFC 9293 §3.10.7.2, §3.5 | As the SYN-ACK leaves, which is the server’s part. Its place is taken by 3389 for room; the table keeps the port. |
| ✅ | Port 443: web server, accepts / web server | s2-synack, off, to the end | RFC 9293 §3.10.7.2 |  |
| ✅ | Port 22: SSH server, accepts / SSH server | s3-synack, off, to the end | RFC 9293 §3.10.7.2 | The first two stay as they are beside it: they still accept. |
| ✅ | Port 3389: asked for | s4-syn to s4-nomatch | RFC 9293 §3.5 |  |
| ✅ | Port 3389: nothing listening | s4-nomatch to s4-rst | RFC 9293 §3.5.2, §3.10.7.1 |  |
| ✅ | Port 3389: refused | s4-rst, off, to s5-syn | RFC 9293 §3.5.2, §3.10.7.1 |  |
| ✅ | Port 3389: Remote Desktop, listening / Remote Desktop | s5-syn, off, to s5-synack | Microsoft, "Change the Remote Desktop listening port"; RFC 9293 §3.10.7.2 | There as the second SYN sets off, before it arrives: right, for the port was opened first. |
| ✅ | Port 3389: Remote Desktop, accepts / Remote Desktop | s5-synack, off, to the end | RFC 9293 §3.10.7.2 |  |

### packets, "Your page", example.net

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Page: not asked for yet | start to s1-req | RFC 9110 §9.3.1 | See remark 8. |
| ✅ | Page: asked for | s1-req to s1-cut | RFC 9110 §9.3.1 |  |
| ✅ | Arrived: nothing yet; In order: not yet | start to s2-p1; start to s5-order | RFC 9293 §3.10.7.4 | "Not yet" is right with only piece 1 there: it speaks of the page. |
| ✅ | Cut into: 1 2 3 4 | s1-cut to s5-done | RFC 9293 §3.7 | At the server. The row’s one marked number is the piece that is on its way. |
| ✅ | Arrived: 1 | s2-p1 to s4-p3 | RFC 9293 §3.10.7.4 | Piece 2 is rightly not there through step 3: it has got as far as router b. |
| ✅ | Arrived: 1, 3 held, then 1, 3 held, 4 held | s4-p3; s4-p4 | RFC 9293 §3.10.7.4 | Kept for later, as the standard asks. |
| ✅ | Arrived: 1, 3 held, 4 held, 2 | s4-p2 to s5-order | RFC 9293 §3.10.7.4 | See remark 3. |
| ✅ | Arrived: 1 3 4 2 | s5-order to the end | RFC 9293 §3.10.7.4 | The order they came in, kept beside the right one. |
| ✅ | In order: 1 2 3 4 | s5-order to the end | RFC 9293 §3.10.7.4; RFC 9846 §1 | TLS’s own standard asks of TCP just this: bytes in order. |
| ✅ | Browser has: the whole page / the page | s5-done to the end | RFC 9293 §3.10.7.4 | index.html, which is the page of this lesson. |

### tcp-udp, "Your laptop", 192.168.1.100

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Handshake: not yet; SYN sent | start; s1-syn | RFC 9293 §3.5, figure 6 |  |
| ✅ | Handshake: accepted | s1-synack to s1-ack | RFC 9293 §3.5, figure 6 | What is accepted is the connection; the line says so. |
| ✅ | Handshake: done | s1-ack to s4-v1 | RFC 9293 §3.5, figure 6 | The laptop’s side is open one message earlier. The word is about the three messages, and the third has just landed. |
| ❌ | Handshake: none for UDP / none | s4-v1, off, to the end | RFC 768, Introduction; RFC 8085 §3.3; RFC 9293 §3.5 | Short form only: see failure 3. The long form is right. |
| ✅ | Page, TCP: nothing yet; Page, TCP: asked for | start; s2-req | RFC 9293 §3.8 |  |
| ✅ | Page, TCP: 1 | s2-p1 to s2-p3 | RFC 9293 §3.8 | Rightly still when piece 2 is lost: the laptop cannot know yet. |
| ✅ | Page, TCP: 1, 2 missing, 3 held | s2-p3 to s3-p2 | RFC 9293 §3.10.7.4; RFC 5681 §3.2 | The gap is seen when 3 comes. |
| ✅ | Page, TCP: 1 2 3 | s3-p2 to s3-ack | RFC 9293 §3.8 |  |
| ✅ | Page, TCP: complete | s3-ack to the end | RFC 9293 §3.8 | Still right beside the call. |
| ✅ | Voice, UDP: nothing yet | start to s4-s1 | RFC 768, Introduction | See remark 6. |
| ✅ | Voice, UDP: 1 | s4-s1 to s5-s3 | RFC 3550 §5.1 | Rightly still when Sam’s 2 is lost. |
| ✅ | Voice, UDP: 1, 2 lost, 3 | s5-s3 to the end | RFC 3550 §5.1; RFC 8085 §3.3 | The numbers are the voice packets’, and the laptop sees the gap when 3 comes. "Lost", where TCP’s says "missing", is the lesson. |

### proxies, "Your request", techconcepts.app

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Site sees: nothing yet | start to s1-get; s2-connect, off, to s2-tcp | RFC 9110 §3.7, §9.3.6 |  |
| ❌ | Site sees: nothing yet | s4-get, off, to s5-get | RFC 9110 §3.7 | The same words in step 4: see failure 6. |
| ✅ | Proxy: none | step 1 | RFC 9110 §3.7 |  |
| ❌ | Proxy: none | s2-connect, off, to its landing | RFC 9110 §3.7, §9.3.6 | The same word in step 2: see failure 4. |
| ✅ | Can read it: not sent yet | start to s1-get; s2-connect, off, to s3-in; s4-get, on its way | RFC 9846 §1 | See remark 8. |
| ❌ | Can read it: not sent yet | s3-in, landed, to s3-out; s4-get, landed, to s4-note | RFC 9846 §1; RFC 9110 §9.3.6 | The same words once it has been sent: see failure 5. |
| ✅ | Site sees: 198.51.100.23, your home / 198.51.100.23 | s1-get to s2-connect | RFC 3022 §2.2 |  |
| ✅ | Can read it: only the two ends / the two ends | s1-get to s2-connect; s3-out to s4-get | RFC 9846 §1 | Your browser and the site. In step 3 it stands right beside "Proxy: can’t read it". |
| ✅ | Proxy: asked to connect / asked | s2-connect to s2-ok | RFC 9110 §9.3.6 |  |
| ✅ | Site sees: 203.0.113.30, the proxy / 203.0.113.30 | s2-tcp to s4-get | RFC 9110 §9.3.6 | The proxy’s own connection, before the request has come: so the window rightly has it a step early. |
| ✅ | Proxy: tunnel open | s2-ok to s3-in | RFC 9110 §9.3.6 |  |
| ✅ | Proxy: can’t read it | s3-in to s4-get | RFC 9110 §3.7, §9.3.6; RFC 9846 §1 | It relays, and the encryption is between the two ends. That it knows the site’s name is in the fact and the table. |
| ✅ | Reverse proxy: not there yet | s4-get, off | RFC 9110 §3.7 | See remark 5. |
| ✅ | Reverse proxy: has it, encrypted / has it | s4-get to s4-note | RFC 9110 §3.7; RFC 9846 §1 |  |
| ✅ | Reverse proxy: decrypts it | s4-note to s5-get | RFC 9110 §3.7; RFC 9846 §1 | It is the end of your encrypted connection. |
| ✅ | Can read it: the reverse proxy too / the proxy too | s4-note to s5-get | RFC 9110 §3.7 | On a phone "Reverse proxy: decrypts it" stands over it, so nobody takes it for the forward one. |
| ✅ | Server sees: 10.0.0.2, reverse proxy / 10.0.0.2 | s5-get to the end | RFC 9110 §3.7 | Another connection. |
| ✅ | In a header: 198.51.100.23, you / 198.51.100.23 | s5-get to the end | RFC 7239 §1, §5.2 | The address is your home’s, as step 1 says. |
| ✅ | Can read it: proxy and server too / server too | s5-get to the end | RFC 9110 §3.7 | Plain HTTP inside, the lesson’s own case. |

### vpn, "Your request", example.net

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Café’s Wi-Fi: not sent yet; On the way: not sent yet | start to s1-get | RFC 3552 §3.2.1 | See remark 8. |
| ✅ | VPN server: not used yet | start to s2-init | RFC 7296 §1.1.3 |  |
| ✅ | Café’s Wi-Fi: can read it; On the way: can read it | s1-get to s3-esp | RFC 3552 §3.2, §3.2.1 | See remark 1 for step 2. |
| ✅ | VPN server: agreeing on keys | s2-init to s2-auth-back | RFC 7296 §1.2 | It stays while each side proves who it is; the line tells that part. |
| ✅ | VPN server: tunnel ready | s2-auth-back to s3-esp | RFC 7296 §1.2 | With the last of the four messages. |
| ✅ | Café’s Wi-Fi: can’t read it | s3-esp, off, to the end | RFC 4303 §3.1.2, §3.3.2.1 | Encrypted before it leaves the laptop. That the café still sees where the outer packet goes is in the fact and the table. |
| ✅ | After it: not there yet | s3-esp, off, to s4-get; s5-esp, off, to s5-https | RFC 7296 §1.1.3 |  |
| ✅ | VPN server: has it, encrypted / has it | s3-esp to s4-get | RFC 4303 §3.1.2 |  |
| ✅ | VPN server: can read it | s4-get, off, to s5-esp | RFC 4303 §3.4.4.1 | Decrypted before it is sent on. Still right while the page comes back. |
| ✅ | After it: can read it | s4-get to s5-esp | RFC 4303 §3.1.2; RFC 3552 §3.2.1 | The tunnel ends at the server. |
| ✅ | VPN server: not there yet | s5-esp, off | RFC 7296 §1.1.3 | A new request, under a server the reader knows by now. |
| ✅ | VPN server: can’t read it | s5-esp to the end | RFC 9846 §1; RFC 9110 §4.2.2 | It takes off the VPN’s encryption and finds HTTPS’s. |
| ✅ | After it: can’t read it | s5-https to the end | RFC 9846 §1 | The site itself, which is also after the server, can: the lesson’s fact beside it says so, and the table has the same "No". |

### The maps

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Someone else; Voice server; Forward proxy; Reverse proxy; Web server; VPN server; Your phone; Someone listening | each in its lesson | the maps’ callouts, unchanged words | Only their places are new. On a phone "Your phone" and "Someone listening" stand under the home or the café, where they belong. |
| ✅ | a, b, c, d and provider on the routers | router, packets | the lessons’ labels, unchanged words | A small map shows only the step’s own. |

Not listed, because they state nothing about the network: the windows' names other than the router's, and the addresses in their bars, which match the lessons' own. The names for a screen reader are built from the same strings, always in the long form.
