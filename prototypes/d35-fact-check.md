# Fact-check: the line beside the drawings, eight Networking lessons (D35)

Checked 2026-12-27 by `claude-opus-5-6`, on branch `redesign-beats4` at `2c92501`. **Now, at `8808d93`: 83 strings, 83 ✅, 0 ❌** (the re-check, next). **First check: 84 strings: 83 ✅, 1 ❌.** The one failure was in Firewalls, and it showed in three steps: "Visitor to Firewall". Switch, DHCP, MAC Address, OSI Model, Load Balancers, IP Address and Subnetting had none.

## Re-check, 2026-12-27

Checked by `claude-opus-5-6`, on branch `redesign-beats4` at `8808d93`: every string and moment that `git diff 4cbf5a3..8808d93 -- src` changes. **The failure is closed, and so is remark 1. 6 rows judged: 6 ✅, 0 ❌.** The strings are 83 now, not 84: "Visitor to Firewall" is gone, and the words in its place were counted already. Everything from "What was checked" down is the first report, as it was.

**How the changes were found.** The line and the window were drawn from the code before the fix and after it, for every step of the 30 lessons that play in beats, in each state they can be in: before an event, with it on its way, once it is taken in, at each rule as it is read and as it is said to fit or not, settled, and back from Sequence. 1,907 states: 16 differ, 14 in Firewalls and one each in What is UDP and TCP and UDP. No other lesson changes.

**On the page.** `8808d93` was built, and all six Firewalls steps and the two other steps were watched to their end at 1440×900 and 390×844, played through and with Sequence and Network pressed while the first beat was on its way. In Firewalls' step 2 they were also pressed while rule 2 was being read. With less motion asked for, a step opens settled, and says what it says at its end. The sections named were opened in this run; RFC 768 and RFC 8085 are not obsoleted.

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Firewalls, Visitor to Web server | steps 2, 4 and 6, from the start of the message to the first rule | Log: to 10.0.0.10:22, :23 and :443; NIST SP 800-41 §2.1.1; RFC 791 §3.1 | Who it is for. It is what step 1 says, so it no longer gives the decision away. |
| ✅ | Firewalls, Visitor to Web server, with "Denied · rule 3" or "Denied · rule 1" and the red mark | the same steps, once the rule that fits has been said, and to the end | Log; NIST SP 800-41 §2.1.2, §5.2.2 | It was for the web server and was denied. The drawing beside it has the message at the closed gate, so nobody reads it as having got through. |
| ✅ | Firewalls, "Visitor to Web server" and "Admin to Web server", with no decision and the mark of a new connection | steps 1 to 4, back from Sequence before the first message has landed | NIST SP 800-41 §5.2.2 | The rule list has no mark and the log no row, and the line now agrees with them. The decision comes with the log row. The same while a rule is being read: the line goes back to the message, not to a result. |
| ✅ | Firewalls, "Web server to Visitor", with no decision | step 5, the same | NIST SP 800-41 §2.1.2 | "Allowed · known connection" comes once the reply has landed. |
| ✅ | What is UDP, "Request" and "Sends the next 20 milliseconds." | step 3, back from Sequence before packet 5 is lost | RFC 768, Introduction | It is what the line says while the packet rides. "Lost on the way" and "This one is lost." come together, when it is, and the window's "Packet 5: lost" with them. |
| ✅ | TCP and UDP, "Sent to your laptop", over "Sam’s packet 2 is lost on the way." | step 5, back from Sequence before packet 2 is lost | RFC 768, Introduction; RFC 8085 §3.3 | The mark no longer says it is lost before it is. The sentence still does, for about 2 s, there and in any play: remark 6. |

In Firewalls' step 6 the first beat is the change to the list, which decides nothing, so its line is the same before and after the fix.

**One remark more, on a string that passes.**

6. **TCP and UDP, step 5: the sentence says it first.** The line cuts a lost message's sentence at its first comma or full stop until it is lost. "Sam’s packet 2 is lost on the way." has neither, so it is whole from the start; step 2's "Piece 2 is lost on the way." is the same. It is the lesson's own sentence and true of the packet, and "Sent to your laptop" beside it is true too, so nobody learns something false. It did not come with this unit, and [d35-beats.md](d35-beats.md) says so. In the lesson, "Sends voice packet 2. It is lost on the way." would be cut as UDP's is; that is a change to the lesson, with a check of its own.

Remarks 2 to 5 below stand as they were.

## What was checked

Every string the new line can show that is not the lesson's own sentence, table title, tag or cell, and each of those where the line sets it beside something new: a device after a table's title, a rule's row written as a sentence, a decision beside a message. The code is `src/lesson/beats-figures.tsx`, `src/lesson/senders.ts`, `src/scenes/beats.ts` and `src/art/scenes/firewall.ts`.

- **From the code.** All 47 steps of the eight lessons were played in order through `saidHere` and `ruleSaid`, with the rule list as it stands at each message. The strings below come from that run, not from the spec's list.
- **On the page.** Every step was then watched to its end in the built copy, at 1440×900 and 390×844, with the line, the callouts, the table and the log read every 0.1 s. The two sizes say the same words in the same order, and both match the run from the code. That copy was made after `2c92501`.
- **The rule** is the project's: true in the ordinary case passes; what would leave a beginner believing something false fails. The reasons in [d35-beats.md](d35-beats.md) were read as claims.

This file is here, not in `docs/fact-checks/`, because every `.md` file in that folder is read as a lesson's report.

**Sources.** Every section named below was opened in this run: the RFCs at the RFC Editor (none is obsoleted, by its index), NIST SP 800-41 Rev. 1 and ITU-T X.200 as their publishers' PDFs, IANA's port and special-purpose registries, and the pages of Cisco, Palo Alto Networks, Microsoft, Google Cloud and OpenBSD that the lessons cite. "Log" means the lesson's own log row for that event.

## The failure

### Firewalls, "Visitor to Firewall": steps 2, 4 and 6

At visit-login (SSH 22), visit-telnet (TELNET 23) and visit-website-again (HTTPS 443): from the moment the message stands at the visitor's laptop, about 2.5 s; again when the decision comes; and for as long as the reader rests on the step.

- **What a beginner would wrongly believe:** that the visitor is trying to log in to the firewall. The line reads "SSH 22, Visitor to Firewall. Tries to log in, on port 22." In step 6 it reads "Asks for the website again" of the firewall, when the same request in step 1 was "Visitor to Web server". The log beside it has the destination as 10.0.0.10:22, which the drawing names as the web server. On a phone the log is under a tab, so the wrong name stands alone.
- **What is true:** all three are addressed to the web server. A packet's destination is the host it is trying to reach (NIST SP 800-41 Rev. 1 §2.1.1; RFC 791 §3.1), and the firewall takes it on the way there and checks it against its rules (§2.1.2). The lesson's step 2 says so too: port 22 is used to log in to a server. The code takes the name from the event's `to`, which here is where the message stops, not where it is addressed.
- **It also gives the decision away.** Allowed messages say "to Web server" and blocked ones "to Firewall" before the first rule is read, in a lesson that is about reading them.
- **Smallest fix (one place, wording only):** in `saidHere`, treat a visit as a reader's request to the load balancer is treated, so the line names who it is for:

  ```ts
  const to = unit.id === 'load-balancers' && e.kind === 'request' ? { ...e, to: 'balancer' } : unit.id === 'firewalls' && e.check !== undefined ? { ...e, to: 'web' } : e;
  ```

  The line then reads "SSH 22, Visitor to Web server", and "Denied · rule 3" once the firewall has decided. Both are true, the words are ones the line already has in step 1, and the drawing goes on showing the message stopped at the gate. The lesson file, the log and the Sequence view stay as they are. Four expectations have the old words: `src/lesson/beats-figures.test.tsx` lines 48 and 53, `e2e/beats.spec.ts` lines 251 and 258.

## Every string

### Shared

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | "1 of 2" and its like | every message or note in a step with two or more log rows, but a firewall visit | Log | The count is right at every event: it is the row's place in the step. A table's look has none. Remark 5 for OSI Model. |

### Firewalls

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | checks every connection | the drawing, at every step, the Overview, Learn and Practice | NIST SP 800-41 §2.1.2; Palo Alto, stateful firewall, "How Does Stateful Inspection Work?" | True of the five attempts, read against the rules, and of step 5's reply, looked up in the connections it remembers. It is plainer than "every visit at the gate", and the lesson's own word. |
| ✅ | Website (HTTPS): ALLOW, port TCP 443, source Any. | rule 1 in steps 1 to 4 | The row: For, Action, Port, Source; IANA, 443/tcp | The same as the row, cell for cell. |
| ✅ | Admin login (SSH): ALLOW, port TCP 22, source 198.51.100.7/32. | rule 2 in steps 2, 3 and 4 | The row; IANA, 22/tcp; RFC 4632 §3.1 | The same as the row. /32 is one address. |
| ✅ | Block everything else: DENY, port Any, source Any. | rule 3 in steps 2 and 4; rule 1 in step 6 | The row; NIST SP 800-41 §4 | In step 6 it is read from the list as moved. |
| ✅ | Rule 1; Rule 2; Rule 3 (three strings) | as each is read | The # column; Cisco ASA, Rule Order; Palo Alto, rulebase best practices | In order from the top, none after the one that fits. In step 6 "Rule 1" is Block everything else, as the list then has it. |
| ✅ | Checking | 2 s for each rule read | NIST SP 800-41 §5.2.2 | The list's row says it at the same time. |
| ✅ | Doesn’t fit: wrong port | rule 1 in steps 2, 3 and 4; rule 2 in step 4 | NIST SP 800-41 §2.1.1, §5.2.2; the step's facts | Rule 1 takes any source, so the port is the whole reason. For rule 2 in step 4 it is true and enough, but not the only one: remark 2. |
| ✅ | Doesn’t fit: wrong source | rule 2 in step 2 | The same; step 2's fact, in these words | The port, 22, fits. The source, 203.0.113.50, is not 198.51.100.7. The right and only reason. |
| ✅ | Fits → allow | rule 1 in step 1; rule 2 in step 3 | NIST SP 800-41 §5.2.2 | Port and source both fit. |
| ✅ | Fits → deny | rule 3 in steps 2 and 4; rule 1 in step 6 | NIST SP 800-41 §4, §5.2.2 | |
| ✅ | Allowed · rule 1; Allowed · rule 2; Denied · rule 3; Denied · rule 1 (four strings) | steps 1; 3; 2 and 4; 6: once the rule that fits has been said, and to the end of the beat | Log; the same sections | Each names the rule the list then has in that place. Not shown while the message rides or a rule is read. The one exception is remark 1. |
| ✅ | Allowed · known connection | step 5, once the reply is at the gate and its connection is found | NIST SP 800-41 §2.1.2; Cisco ASA, returning traffic | No rule is read, and none is shown. |
| ✅ | Visitor to Web server | step 1 | Log: to 10.0.0.10:443 | |
| ✅ | Admin to Web server | step 3 | Log: to 10.0.0.10:22 | |
| ✅ | Web server to Visitor | step 5 | Log: 10.0.0.10:443 to 203.0.113.50:50432 | |
| ❌ | Visitor to Firewall | steps 2, 4 and 6 | Log: to 10.0.0.10:22, :23 and :443; NIST SP 800-41 §2.1.1; RFC 791 §3.1 | See above. |
| ✅ | Firewall, after "Connections it remembers" | steps 1 and 3 | NIST SP 800-41 §2.1.2 | It is the firewall's table. Only allowed connections come into it. |
| ✅ | Rule change, with no device | step 6, first beat | The log's own legend | The list has moved as it says so. |

### Switch

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Your laptop to printer | s1-frame | Log: to …53:13 | Said while copies go out of ports 1, 3 and 4. It is who the frame is for, and only the printer keeps it. |
| ✅ | Printer to your laptop | s3-frame | Log: to …53:10 | |
| ✅ | Your router to every device | s4-frame | Log: to ff:ff:ff:ff:ff:ff; RFC 894, Address Mappings; RFC 4762 §4.1 | |
| ✅ | Your laptop to your router | s5-frame | Log: to …53:01 | |
| ✅ | Switch, after "MAC table" | all seven looks | Cisco Catalyst 9300, MAC Address Table; OpenBSD bridge(4) | The table is the switch's, and it does the learning and the looking up. |

### DHCP

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Laptop to every device | Discover, Request | RFC 2131 §4.1; RFC 1122 §3.2.1.3 | |
| ✅ | Router to Laptop | Offer, ACK, the renewal's ACK | RFC 2131 §3.1, §4.1; Cisco, DHCPOFFER | The first two are sent to 255.255.255.255 here, as the log says, but the laptop is who they are for: they carry its hardware address. That is the difference from the failure above, where the name was not who the message was for. |
| ✅ | Laptop to Router | the renewal's Request | RFC 2131 §4.4.5 | Sent to the router alone. |
| ✅ | Router, after "DHCP lease table" | lease-add, lease-renew | RFC 2131 §3.1; Cisco, DHCPACK | The router is the DHCP server here, and keeps the list. |

### MAC Address

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Your laptop to your router | s1-frame | Log: to …53:01 | Right although every device hears it: it is who the frame is for. |
| ✅ | Your router to every device | s4-frame | Log; RFC 894, Address Mappings; RFC 919 | |
| ✅ | Your router to your laptop | s5-frame | Log: to …53:10 | |
| ✅ | "Who keeps the frame", with no device after it | all thirteen looks | Microsoft, OID_GEN_CURRENT_PACKET_FILTER, Remarks | Rightly none: each device decides for itself. |

### OSI Model

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | 7 Application to 1 Physical, in the mark's place (seven strings) | each note | X.200 §6.1.2 | Down on the laptop, up on the web server; on the router 1, 2, 3, then 2 and 1 again. |
| ✅ | Laptop | steps 1 to 7 | X.200 §6.1.2 | |
| ✅ | Router | step 8 | X.200 §6.1.6, §7.5.2.1 | Only with layers 1 to 3. |
| ✅ | Web server | step 9 | X.200 §6.1.2 | |
| ✅ | Laptop ↔ Web server | step 10, layers 7 to 4 | X.200 §7.4.2.3 | End to end. The router is rightly left out. |
| ✅ | Laptop ↔ Router ↔ Web server | step 10, layers 3 to 1 | X.200 §6.1.6 | Hop by hop. |
| ✅ | Your laptop to your router; Your router to web server (two strings) | the bits, steps 7 and 8 | Log: "Laptop → Router", "Router → Web server" | One router on the way, as the lesson draws it. |

### Load Balancers

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | You to load balancer; Reader 2 to load balancer; Reader 3 to load balancer (three strings) | every request | Log: to 203.0.113.80:80, the balancer's address; Microsoft, Azure Load Balancer overview | Right for the whole ride: a reader sends to the balancer, and the sentence says which server it is passed to. "to server A" would have been wrong. |
| ✅ | Load balancer to server A; Load balancer to server B (two strings) | every check | Microsoft, health probes; Google Cloud, health checks | |
| ✅ | Server A to load balancer; Server B to load balancer (two strings) | every OK | The same | |
| ✅ | "No answer in time", with Server B | s3-quiet-1, s3-quiet-2, s4-quiet | Microsoft, health probes, probe failure behavior | It comes after the check has reached B, never during its ride. It is right in step 4 too, where the sentence is only "No answer from B." |
| ✅ | Load balancer, after "The pool" | all eleven rows | The same | The table's title says it is kept by the balancer. The server the row is about is in the sentence. |

### IP Address

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | 192.168.1.10, with no kind | s1-n1 | Log: "—" | The dash is left out, not read as a kind. |
| ✅ | 192.168.1.10, private; 192.168.1.20, private (two strings) | s2 | RFC 1918 §3 | |
| ✅ | 192.168.1.1, private | s3-n1 | RFC 1918 §3 | |
| ✅ | 203.0.113.6, public (an example) | s3-n2 | RFC 5737 §3; IANA, TEST-NET-3 | The brackets keep it true: it stands in for a public address. |
| ✅ | 127.0.0.1, special: loopback | s4-n1 | IANA, 127.0.0.0/8; RFC 1122 §3.2.1.3 | |
| ✅ | 0.0.0.0 → 255.255.255.255, special | s5-n1 | RFC 1122 §3.2.1.3 | Both are on IANA's special-purpose list. |

### Subnetting

Every value was worked out again from the address and the prefix.

| | String | When | Source | Note |
|---|---|---|---|---|
| ✅ | Address, 192.168.1.10; Network portion, 192.168.1; Host portion, 10 (three strings) | step 1 | Microsoft, TCP/IP addressing and subnetting | |
| ✅ | Subnet mask, 255.255.255.0; Prefix length, /24 (two strings) | step 2 | RFC 4632 §3.1 | |
| ✅ | Network address, 192.168.1.0; Broadcast address, 192.168.1.255; Usable addresses, 254 (three strings) | step 3 | Microsoft, the same page; RFC 1812 §5.3.5 | |
| ✅ | Subnet mask, 255.255.255.192; Subnets, 4 × 64 addresses; Network address, 192.168.1.64; Broadcast address, 192.168.1.127 (four strings) | step 4 | The same | The last two are Design's subnet, as their sentences say: .70 is in .64/26. |
| ✅ | Same subnet, 192.168.1.20; Different subnet, 192.168.1.70 (two strings) | step 5 | RFC 1122 §3.3.1.1 | |
| ✅ | Subnet mask, 255.255.255.252; Network address, 203.0.113.4; Usable addresses, 203.0.113.5 and .6 (three strings) | step 6 | RFC 4632 §3.1 | |

## Remarks on strings that pass

None of these has to change.

1. **Firewalls, the decision before a rule is read.** Worth doing with the fix above. If the reader goes to Sequence and back to Network while the step's first message is on its way, the line says "Denied · rule 3", with the red mark, at once. The rule list has no mark, the log has no row and nothing has reached the gate; in step 2 that can be about 12 s before the firewall decides. The result is the true one, so nobody learns something false, but the lesson is that the rules are read first. Watched in steps 1 and 2. In `FigureBeats`, a message the step has not played yet should not count as landed: `landed` can also ask that `now` is one of `appliedEvents(derived)`.
2. **Firewalls, rule 2 in step 4: "Doesn’t fit: wrong port".** The source is wrong too: it is the same visitor whom rule 2 turned down for "wrong source" in step 2. The words say nothing false, for one mismatch is enough and the rule's port and source stand beside them. A careful reader may still ask why the source is no longer the trouble. "Doesn’t fit: wrong port and source" would be complete. It is a longer line, so the fit would have to be measured again.
3. **Switch, steps 1, 3 and 5: the look after the frame.** The printer already says "Keeps it" when the line says "No entry …, so it is flooded." A switch looks first and sends second (Cisco Catalyst 9300, MAC Address Table Creation). The words are the lesson's own and give the right cause, and the order is the lesson's. The spec has it under "Still weak".
4. **MAC Address, steps 4 and 5: the table while the new frame is on its way.** For about 3.4 s the column "This frame" still has the last frame's answers, so in step 4 the router "Keeps it" while the drawing says "Sent it". The cells and their order are the lesson's, as before this unit; the beat is only longer now.
5. **OSI Model, step 10: "7 Application" beside "1 of 7".** Two counts of seven run in opposite directions on one row. The layer's name keeps them apart.
