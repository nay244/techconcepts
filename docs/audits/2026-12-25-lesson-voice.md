# The voice of the lessons: an audit

2026-12-25. Audit only: no lesson, track, glossary or test file was changed by it. The owner approved the voice and the pilot the same day (direction 2.157); §9 says which rule edits were made.

**Asked for by the owner:** the way lessons are explained "does not feel like it's aimed at the appropriate audience and more like it's worded for a younger audience rather than young adults to adults."

**Reader assumed:** a young adult or adult who is new to IT. They have no background in it. They are intelligent and patient.

**Covered:** 30 of 30 lessons (14 in How the Internet Works, 16 only in Networking Concepts; four of the 14 are in both tracks) and 2 of 2 tracks. Every reader-facing string was read: Overview, Watch, Go deeper, Learn, log lines and Practice. The rendered Overview and Learn of all 30 were measured at 375×812 and 1440×900.

**How to read a reference:** a bare name such as `what-is-tcp.ts:134` is in `src/content/lessons/`. Any other file has its full path. Quoted sentences leave out the `**` bold marks.

## 1. The verdict

The owner is right, and it is not a matter of a few sentences.

- **All 14 How the Internet Works lessons use an analogy as the main explanation on their Overview.** The analogy takes the place where a direct explanation should be.
- **The problem is replaced words, not short words.** "Seal" stands for encryption, "line" for connection, "letter" for email message, "hello" for the TCP handshake, "door" for port. A reader learns the stand-in first and has to translate it later. The glossary and every exam use the real term.
- **Machines talk like characters.** About half of the How the Internet Works log lines are written as speech.
- **It was written to a rule.** The launch spec asked for "Analogy-first, then the precise term." (`docs/superpowers/specs/2026-11-03-techconcepts-networking-launch-design.md:126`), and later documents carried that on. The author's rules then protected the wording: keep the lesson's words, at the same reading level. The writers did what they were told, so the rule has to change before any lesson does.
- **The better voice is already on the site.** Router has no analogy at all and reads well. So do NAT, Ports' narratives, most hooks, and nearly every Go deeper paragraph. The rewrite brings the rest up to that standard.

| Severity | Lessons | Which |
|---|---|---|
| High: the childish frame runs through the lesson | 11 | HTTP, HTTPS, TCP, TLS/SSL, ICMP, SSH, SMTP, POP3, IMAP, What is DHCP, DHCP |
| Medium: sound explanation, with a frame or habit to remove | 12 | FTP, UDP, IP, DNS, Firewalls, VPN, Proxies, Ports, TCP/UDP, ARP, Subnetting, OSI Model |
| Low: at or near the target voice | 7 | Router, NAT, Switch, MAC Address, IP Address, Packets, Load Balancers |

## 2. The patterns

Counts are of the words readers see in the 30 lesson files. They were made by script unless marked otherwise.

### Pattern 1: an analogy instead of an explanation (28 of 30 lessons use one in the Overview or the Learn lead)

All 14 How the Internet Works Overviews do it. In Networking Concepts, 14 of 16 have one in the Overview or the Learn lead. The exceptions are Router, which has none, and Subnetting, which keeps its three in the Watch steps. Five lessons say the same analogy twice, word for word, in the Overview and again in Learn: Packets, TCP/UDP, Proxies, Load Balancers and VPN.

- "It works like ordering at a counter. You ask for one thing by name, you get it back with a short note saying how it went, then you ask for the next thing." (`what-is-http.ts:121`)
- "It’s like sending a long letter as numbered postcards, with the other side writing back “got everything up to card 12”." (`what-is-tcp.ts:134`)
- "Picture a long, private speaking tube from your desk to a machine room far away." (`what-is-ssh.ts:206`)

Two costs. The reader has to map the picture back to the technology without help. And the space is spent: these Overviews rarely say what problem the protocol solves. TCP's analogy also repeats its own hook, which already explains the mechanism directly and better.

### Pattern 2: a stand-in used instead of the real term

| Stand-in | Real term | Uses | Lessons |
|---|---|---|---|
| seal, sealed, unsealed | encrypt, encrypted, TLS | 206 | 9 (VPN 49, HTTPS 38, Proxies 33, SSH 28, TLS 24) |
| letter | email message | 112 | 3 (IMAP 38, POP3 38, SMTP 36) |
| line | connection | 78 strings, counted by hand | 12 |
| hello | SYN, the greeting, ClientHello | 77 | 11 |
| visit, visitor | connection, client | 49 | 1 (Firewalls) |
| note | reply, message, header | 28, a few of them ordinary use | 10 (ICMP 11) |
| door | port | 25 | 5 (Firewalls 13) |
| shout | broadcast | 20 | 4 (DHCP 15) |
| lock | cipher, encryption method | 13, a few of them ordinary use | 4 |
| twin | peer layer | 11 | 1 (OSI Model) |
| ID card | certificate | 5 | 3 |

"Hello" is partly fair: TLS really has a ClientHello, and SMTP a HELO/EHLO command. It is a stand-in where it means SYN.

- "Before it asks for any page it has three jobs: find the server’s number, open a line to it, and seal that line." (`what-is-https.ts:183`) There are three stand-ins here: IP address, connection, encrypt.
- "Hello. I’d like a sealed line to techconcepts.app. Here are the locks I can use." (`what-is-https.ts:422`)
- "HTTPS uses **port 443** instead of 80, so the server knows to expect a sealed conversation." (`what-is-https.ts:284`)

### Pattern 3: machines voiced as characters

About 110 of the 221 log lines in How the Internet Works are first-person speech. Networking Concepts does it much less; many of its lines are built by helper functions, so the script could not count them reliably. The TCP handshake is acted out as a hello dialogue in nine lessons: HTTP, HTTPS, SMTP, POP3, IMAP, FTP, SSH, TCP and TCP/UDP.

- "Hello, can we talk?" (`what-is-http.ts:269`), then "Hello. Yes, I hear you." (`what-is-http.ts:287`)
- "Yes please, I’ll take 192.168.1.100 from 192.168.1.1." (`what-is-dhcp.ts:460`)
- "Your ID checks out. Done: we’re sealed." (`what-is-https.ts:464`)
- "Goodbye." (`what-is-tcp.ts:783`)

Real protocol text, such as "250, queued" or a DNS referral, is a different thing and is worth keeping.

### Pattern 4: cute or coy phrasing

Low in number, high in effect, because much of it sits in headings and purpose lines.

- "Routers are polite about it: they send back a note, “**time exceeded**”, from their own address." (`what-is-icmp.ts:307`)
- "Now the clever part." (`what-is-ssh.ts:435`), "Meanwhile both sides do some clever maths that gives each of them the same secret key, without the key ever crossing the network." (`what-is-https.ts:383`)
- "Shout for one" (`what-is-dhcp.ts:312`), "Say yes, out loud" (`what-is-dhcp.ts:458`), "Saying goodbye" (`what-is-tcp.ts:685`), "“I’m missing a bit”" (`what-is-tcp.ts:503`), "Hang up" (`what-is-ftp.ts:647`)
- "Port 3389: nobody home" (`ports.ts:319`), "A stranger knocks" (`nat.ts:372`)

"Clever" also has a cost in substance: it tells the reader the part is hard and then skips it.

### Pattern 5: the reason comes last

- Learn runs lead, terms, pattern, then **why**. The statement of what goes wrong without the protocol is close to the last thing in the lesson. It is often the best sentence in it: "Without TCP, every app would have to notice lost pieces and fix them itself." (`what-is-tcp.ts:862`)
- The symptoms an adult would recognise are inside the closed Go deeper: "If nobody answers at all, it gives itself a link-local address in 169.254.0.0/16, which only works with its neighbours." (`what-is-dhcp.ts:276`), "Firewalls can block pings, so no reply doesn’t always mean the server is down." (`what-is-icmp.ts:215`), "If a server’s host key ever changes, ssh warns you loudly, because that’s exactly what an attacker in the middle would look like." (`what-is-ssh.ts:442`)
- The launch spec also asked writers to "Name the real-world job context where it fits" (`docs/superpowers/specs/2026-11-03-techconcepts-networking-launch-design.md:126`). That half was never written.

### Pattern 6: repetition

- The Overview hook is the same text as the lesson's summary in all 14 How the Internet Works lessons. A test requires it. Harmless on its own, but the analogy then says the hook a third way.
- In OSI Model, three steps end with the same sentence apart from the layer number, and a fourth nearly does: "Then layer 5 adds its own header and passes the bundle down." (`osi-model.ts:245`)

### One-offs, not patterns

- **Choppy sentences.** Narratives average 13 words a sentence in both tracks. Sentences of five words or fewer are 32 of 339 in How the Internet Works and 27 of 419 in Networking Concepts. It is local, mostly DHCP's hook and the handshake steps.
- **"He" for a porter** in Switch: "Like a new porter in an office building: until he knows where someone sits, he calls their name down every corridor." (`switch.ts:376`)
- **A heading that points at the wrong cause.** "Nobody’s listening" (`what-is-icmp.ts:600`) heads a step about a host that does not exist. The same step's Go deeper uses "nothing listening" for a closed UDP port, which is a different code. Worth a look from the fact-checker when the lesson is next opened.

### What already works and should stay

- **No cheer.** There are no exclamation marks in the 30 lessons, and no praise in Practice.
- **Worked examples with real addresses and ports**, carried from step to step.
- **Watch step titles that are the real terms:** Three-Way Handshake, DHCP Discover, Destination Unreachable.
- **Direct hooks.** "A router passes a packet on from one network to the next." (`router.ts:307`) "One computer can run a web server, an SSH server and Remote Desktop at the same address. How does each message reach the right one? By its port number." (`ports.ts:243`)
- **Honest limits.** "It doesn’t mean the site is honest, only that you’re really talking to it, and privately." (`what-is-https.ts:559`)
- **Practice feedback** that says why a wrong option is wrong.
- **Go deeper**, which is already written for an adult.
- **"You", contractions and short common words.** Clear is not childish.

## 3. Purpose lines and part names

For the redesign (job 31), which plans to show the plain purpose line first and the technical name second. This order makes these lines the first thing read, often before the reader knows the topic. **A line that is only understood once you know the answer does not work there.** Each one has to stand alone.

**Verdict: the idea is sound, but seven of the 14 How the Internet Works lines are not ready to go first.** The five built on the seal, a check-up or a slogan (HTTPS, SSH, TLS/SSL, ICMP, TCP) should not ship in that position.

| Lesson | Now | Verdict | Proposed |
|---|---|---|---|
| HTTP | "Asking for web pages" (`what-is-http.ts:84`) | Usable. A little young | *Requesting web pages* |
| HTTPS | "Web pages, sealed" (`what-is-https.ts:131`) | Replace. A riddle on its own | *Encrypted web pages* |
| TCP | "Delivery you can count on" (`what-is-tcp.ts:94`) | Replace. An advertising line | *Reliable, in-order delivery* |
| UDP | "Quick, no guarantees" (`what-is-udp.ts:97`) | Keep | |
| IP | "Addresses and routes" (`what-is-ip.ts:128`) | Keep | |
| DNS | "Names into numbers" (`what-is-dns.ts:101`) | Replace. Reads well only if you know it | *Turning names into IP addresses* |
| DHCP | "Getting an address" (`what-is-dhcp.ts:180`) | Tighten. Which address? | *Getting an IP address automatically* |
| ICMP | "Network check-ups" (`what-is-icmp.ts:139`) | Replace. Medical and vague | *Network tests and error messages* |
| SMTP | "Sending email" (`what-is-smtp.ts:103`) | Keep. The model for the rest | |
| POP3 | "Downloading email" (`what-is-pop3.ts:103`) | Keep | |
| IMAP | "Email kept in sync" (`what-is-imap.ts:143`) | Keep | |
| FTP | "Moving files" (`what-is-ftp.ts:165`) | Keep | |
| SSH | "Remote control, sealed" (`what-is-ssh.ts:170`) | Replace | *Encrypted remote login* |
| TLS/SSL | "The seal itself" (`what-is-tls.ts:126`) | Replace. Means nothing alone | *Encryption and proof of identity* |

**Networking Concepts:** 13 of 16 can stay as they are; SMTP-style plainness is already the norm there. Change three:

| Lesson | Now | Proposed |
|---|---|---|
| VPN | "A sealed tunnel, as far as the VPN server" (`vpn.ts:319`) | *An encrypted tunnel to a VPN server* |
| Firewalls | "A guard for your network" (`firewalls.ts:164`) | *Deciding which connections get in* |
| Proxies | "A go-between for your requests" (`proxies.ts:349`) | *A server that makes requests for you* |

**Part names, How the Internet Works:**

| Now | Verdict | Proposed |
|---|---|---|
| "Loading a web page" (`src/content/tracks/how-the-internet-works.ts:20`) | Keep | |
| "Getting the data there" (`src/content/tracks/how-the-internet-works.ts:28`) | Usable | *Moving the data* |
| "Behind the scenes" (`src/content/tracks/how-the-internet-works.ts:37`) | Replace. Says nothing about DNS, DHCP or ICMP | *Names, addresses and errors* |
| "Email" (`src/content/tracks/how-the-internet-works.ts:46`) | Keep | |
| "Files and remote control" (`src/content/tracks/how-the-internet-works.ts:55`) | Keep | |
| "The seal" (`src/content/tracks/how-the-internet-works.ts:63`) | Replace | *Encryption* |

All six Networking Concepts part names stay.

**Cost of these changes.** They are not equal:

- **A part name** is in the track file and its test only. No fact-check. Keep the part's `id`; saved progress uses it.
- **A purpose line** is part of the lesson's checked words, so changing one makes that lesson's fact-check stale. On its own it is a small targeted re-check. It is cheaper to change it with the rest of the lesson.
- The proposed lines are longer than today's (up to 35 characters, against 25 for the longest now), so the designer needs to try them at 375px.
- Each proposed line says only what its lesson already teaches, but none has been traced or fact-checked.

**Suggestion for job 31:** design with the proposed lines, and change the two part names now if wanted.

## 4. Every lesson, with its worst sentences

### How the Internet Works

| Lesson | Severity | Worst sentences | What to do |
|---|---|---|---|
| HTTP | High | "It works like ordering at a counter." (`what-is-http.ts:121`) "Next the laptop opens a line to the server, the way you check someone can hear you before you start talking. Three short messages: hello, hello back, and OK." (`what-is-http.ts:233`) "The number that says how it went" (`what-is-http.ts:589`) | Replace the Overview analogy. Rewrite the connection step and its log. Define the terms properly. |
| HTTPS | High | "HTTPS is HTTP inside a sealed envelope." (`what-is-https.ts:135`) "The only difference is the door it knocks on." (`what-is-https.ts:284`) "Your ID checks out. Done: we’re sealed." (`what-is-https.ts:464`) | Say encrypted, connection, certificate throughout. The privacy, integrity and identity points are right: keep them. |
| TCP | High | "It’s like sending a long letter as numbered postcards, with the other side writing back “got everything up to card 12”." (`what-is-tcp.ts:134`) "Before any data moves, both sides make sure they can hear each other. The laptop says hello and gives a starting number." (`what-is-tcp.ts:175`) "With the page done, the laptop closes the line politely: “I’m finished.”" (`what-is-tcp.ts:687`) | Keep the hook. Replace the analogy, the handshake and the teardown. |
| UDP | Medium | "UDP is like a walkie-talkie. You just speak, and if a word crackles you carry on rather than go back." (`what-is-udp.ts:140`) "UDP sends a message and forgets it: no hello, no numbering, no resending." (`what-is-udp.ts:101`) | Replace the analogy. "Late is as bad as lost" is the real point and stays. |
| IP | Medium | "So it calls out to the whole house, “Who has 192.168.1.1?”, and the router answers, “That’s me, at 00:00:5E:00:53:01.”" (`what-is-ip.ts:213`) "Your router has a problem: 192.168.1.100 is a private address." (`what-is-ip.ts:341`) | Replace the parcel. Keep its last idea: each router only knows the next hop. |
| DNS | Medium | "It’s like asking the way in a big building. Reception sends you to the right floor, the floor’s desk sends you to the right office, and the office has your answer." (`what-is-dns.ts:149`) "It asks one helper, the DNS resolver, usually run by your internet provider." (`what-is-dns.ts:190`) | Say IP address, not number. Keep the referral wording. |
| DHCP (What is DHCP) | High | "It’s like arriving at a hotel." (`what-is-dhcp.ts:229`) "The laptop doesn’t know who hands out addresses, so it calls out to the whole network at once: “I’m new here. Can anyone give me an address?”" (`what-is-dhcp.ts:314`) "Four messages took the laptop from a stranger to a member of the network, and two more keep it there." (`what-is-dhcp.ts:710`) | Replace the hotel and the shouting. Bring the 169.254 symptom up. |
| ICMP | High | "It’s like a doctor’s check-up for the network. Ping taps on a door and times how long the answer takes. Traceroute walks the corridor, knocking on every door on the way." (`what-is-icmp.ts:179`) "Routers are polite about it: they send back a note, “time exceeded”, from their own address." (`what-is-icmp.ts:307`) | Replace. Say message, not note. Bring "a blocked ping is not a dead server" up. |
| SMTP | High | "It works like the post. You drop the letter at your local post office, which looks up where the address is and passes it to the post office there." (`what-is-smtp.ts:141`) "Agreed. Here’s my ID card, my certificate, to prove I’m smtp.example.net." (`what-is-smtp.ts:278`) "Post office to post office" (`what-is-smtp.ts:669`) | Say message and mail server. Keep the envelope: it is SMTP's own term. |
| POP3 | High | "It’s like a post office box. You go to the box, take everything out and carry it home, and the box is empty behind you." (`what-is-pop3.ts:137`) "To POP3 the mailbox is a simple numbered pile, 1 and 2, with no folders." (`what-is-pop3.ts:370`) | State the consequence directly: once downloaded and deleted, another device finds nothing. |
| IMAP | High | "IMAP is like a filing cabinet kept at the post office that you can look into from anywhere: your letters stay in their folders, and any note you make on one, such as “read”, is there for every visit." (`what-is-imap.ts:184`) "The same TCP hello, the same TLS seal." (`what-is-imap.ts:220`) | Say the mail stays on the server, so every device sees the same folders and flags. |
| FTP | Medium | "You talk on the phone, “I’m sending a box, which door?”, and the box goes in through a separate loading door." (`what-is-ftp.ts:200`) "FTP has no seal" (`what-is-ftp.ts:139`) "The door for commands" (`what-is-ftp.ts:716`) | The sentence after the analogy already explains it: one connection for commands, one for each file. Keep that. |
| SSH | High | "Picture a long, private speaking tube from your desk to a machine room far away." (`what-is-ssh.ts:206`) "Now the clever part." (`what-is-ssh.ts:435`) "Pick the tools" (`what-is-ssh.ts:351`) | Cut the tube. Bring the host-key warning up. |
| TLS/SSL | High | "TLS is the seal that HTTPS, secure email and many apps use." (`what-is-tls.ts:130`) "Imagine two strangers who must agree on a secret code while shouting across a crowded room, where one of them must also prove who they are." (`what-is-tls.ts:160`) "Hello. I speak TLS 1.3, here are my locks, and here’s half a key." (`what-is-tls.ts:222`) | State the real problem: agreeing a key where others can listen, and proving identity. |

### Networking Concepts

| Lesson | Severity | Worst sentences | What to do |
|---|---|---|---|
| OSI Model | Medium | "Each layer talks to its twin" (`osi-model.ts:463`) "Each header comes off at its twin" (`osi-model.ts:432`) | Say peer layer. Vary or cut the repeated closing sentence. |
| Packets | Low | "It’s like posting a long letter as numbered pages in separate envelopes." (`packets.ts:287`) | The hook already says it directly. Use the space for why it matters. Do not repeat it in Learn. |
| IP Address | Low | "Like room numbers: every building has a Room 101, but each building’s street address is unique, and a few numbers, like the front desk’s, mean the same thing everywhere." (`ip-address.ts:351`) | Keep, or trim the front desk. Lowest priority. |
| MAC Address | Low | "Like post dropped in a shared hallway: everyone sees each envelope, only the person named on it takes it in, and a letter to all residents goes in with everyone." (`mac-address.ts:360`) | Cut or replace one Learn sentence. |
| Switch | Low | "Like a new porter in an office building: until he knows where someone sits, he calls their name down every corridor." (`switch.ts:376`) | Cut or replace one Learn sentence. |
| ARP | Medium | "Like calling out in a crowded room, “Who’s Sam?”: only Sam waves back, and you remember Sam’s face so you don’t have to shout next time." (`arp.ts:359`) "Shouting to every device on the network at once, because you don’t know who to ask" (`arp.ts:384`) | Cut the analogy; the lead before it says it directly. Redefine broadcast. |
| Subnetting | Medium | "A street has a name of its own, and a loudspeaker every house can hear." (`subnetting.ts:365`) "It wants each kept to itself, so a guest’s phone can’t wander onto the servers." (`subnetting.ts:224`) | Three analogies in three steps. Keep the street address, keep or tighten the card, cut the loudspeaker. |
| Router | Low | None that need changing | Leave. Use as the model. |
| DHCP | High | "You ask the front desk, and they hand you a free one. DHCP is that front desk." (`dhcp.ts:229`) "It doesn’t know who to ask, so it shouts to everyone on the network at once: “Can anyone give me an address?” That shout is called a Discover." (`dhcp.ts:248`) "The laptop says yes, please" (`dhcp.ts:316`) | Rewrite the hook and all "shout" wording. |
| Ports | Medium | "Port 443: same server, another door" (`ports.ts:279`) "Knock on a door with nobody behind it and you hear “nobody here”." (`ports.ts:368`) | Narratives are good. Fix three step titles and the lead. |
| TCP/UDP | Medium | "UDP is like a walkie-talkie: you just speak, and a crackled word is gone." (`tcp-udp.ts:364`) "Hello back. I got your hello." (`tcp-udp.ts:154`) | Replace the paired analogy with a direct comparison. |
| NAT | Low | "A stranger knocks" (`nat.ts:372`) "Nobody asked: no row, nowhere to go" (`nat.ts:371`) | Fix one step's title and sub. The post room can stay or go. |
| Firewalls | Medium | "Picture a guard at the gate of an office." (`firewalls.ts:234`) "The visit fits, so the arms lift and it goes through." (`firewalls.ts:253`) "The visitor tries an old, unsafe door." (`firewalls.ts:402`) | Sound logic told through one extended metaphor. Change visit to connection and door to port. |
| Proxies | Medium | "Think of an office’s post room. Staff hand it their letters, and it sends them on under the office’s own address. A sealed envelope, it can only pass along unopened." (`proxies.ts:401`) | Replace once, and drop the repeat in Learn. Say encrypted. |
| Load Balancers | Low | "Think of a supermarket with one person at the front pointing each shopper to a till." (`load-balancers.ts:269`) | The hook is already direct. Replace the description; drop the repeat in Learn. |
| VPN | Medium | "Think of putting your postcard in a sealed envelope addressed to a friend, who opens it and posts the postcard on." (`vpn.ts:354`) "HTTPS is the locked box: it stays shut the whole way." (`vpn.ts:354`) | Two metaphors for one property. The hook explains it better without either. |

## 5. Every analogy

Verdicts: **keep**, **replace** with a direct explanation, or **cut** because the lesson already says it directly.

| # | Where | The analogy | Does it help an adult? | Verdict |
|---|---|---|---|---|
| 1 | HTTP Overview | "It works like ordering at a counter." (`what-is-http.ts:121`) | No. Request and response is simpler than a counter | Replace |
| 2 | HTTP step 3 | "the way you check someone can hear you before you start talking" (`what-is-http.ts:233`) | Childish | Replace |
| 3 | HTTPS hook | "HTTPS is HTTP inside a sealed envelope." (`what-is-https.ts:135`) | Partly. It starts the "seal" vocabulary | Replace |
| 4 | HTTPS Overview | "Think of a postcard and a locked box." (`what-is-https.ts:166`) | Partly. A second metaphor for the same thing | Replace |
| 5 | HTTPS step 3 | "the door it knocks on" (`what-is-https.ts:284`) | No. It means port 443 | Cut |
| 6 | HTTPS step 4 | "an ID card signed by an organisation browsers trust" (`what-is-https.ts:383`) | Yes, as a short gloss on certificate | Keep once, on first use |
| 7 | TCP Overview | "It’s like sending a long letter as numbered postcards" (`what-is-tcp.ts:134`) | It fits, but the hook above it is clearer | Replace |
| 8 | UDP Overview | "UDP is like a walkie-talkie." (`what-is-udp.ts:140`) | Little. It misses that apps choose UDP for a reason | Replace |
| 9 | UDP step 1 | "a message that travels on its own, like a postcard" (`what-is-udp.ts:157`) | Decoration | Cut |
| 10 | IP Overview | "It works like posting a parcel." (`what-is-ip.ts:166`) | Partly. Its last sentence is the real mechanism | Replace, keep that idea |
| 11 | DNS hook | "DNS is the internet’s directory" (`what-is-dns.ts:105`) | Yes. Ordinary adult usage | Keep |
| 12 | DNS Overview | "It’s like asking the way in a big building." (`what-is-dns.ts:149`) | It fits, but the referral chain is as easy to state | Replace |
| 13 | What is DHCP Overview | "It’s like arriving at a hotel." (`what-is-dhcp.ts:229`) | Partly, for the time limit | Replace, keep lease |
| 14 | ICMP Overview | "It’s like a doctor’s check-up for the network." (`what-is-icmp.ts:179`) | Childish | Cut |
| 15 | SMTP Overview | "It works like the post." (`what-is-smtp.ts:141`) | Little. The reader already uses email | Replace |
| 16 | SMTP step 3 | "Like a paper letter, an email has an envelope and a letter inside." (`what-is-smtp.ts:423`) | Yes. Envelope is SMTP's own word, and the two really differ | Keep |
| 17 | SMTP step 5, Learn | "Your post office for sending" (`what-is-smtp.ts:1024`) | No. The term is outgoing mail server | Replace |
| 18 | POP3 Overview | "It’s like a post office box." (`what-is-pop3.ts:137`) | Partly. The consequence can be said directly | Replace |
| 19 | IMAP Overview | "IMAP is like a filing cabinet kept at the post office" (`what-is-imap.ts:184`) | No. Stranger than the thing itself | Replace |
| 20 | FTP Overview | "It’s like phoning a warehouse to arrange a delivery." (`what-is-ftp.ts:200`) | Little | Replace |
| 21 | SSH Overview | "Picture a long, private speaking tube" (`what-is-ssh.ts:206`) | No. Few readers have seen one | Cut |
| 22 | TLS Overview | "Imagine two strangers who must agree on a secret code while shouting across a crowded room" (`what-is-tls.ts:160`) | Partly. It states the real problem | Replace with the problem itself |
| 23 | OSI Model, Learn | "A header works like a note stuck on a parcel, written for the same layer at the other end." (`osi-model.ts:537`) | Some. One sentence, after the direct one | Keep or cut |
| 24 | Packets, Overview and Learn | "numbered pages in separate envelopes" (`packets.ts:287`) | It fits, but it is said twice and the hook is direct | Cut one, replace the other |
| 25 | IP Address, Learn | "Like room numbers: every building has a Room 101" (`ip-address.ts:351`) | Yes. It models private address reuse | Keep |
| 26 | MAC Address, Learn | "Like post dropped in a shared hallway" (`mac-address.ts:360`) | Decoration | Cut |
| 27 | Switch, Learn | "Like a new porter in an office building" (`switch.ts:376`) | Cute | Cut |
| 28 | ARP, Learn | "Like calling out in a crowded room" (`arp.ts:359`) | Childish | Cut |
| 29 | Subnetting step 1 | "Think of an address like 12 Oak Street: the street, then the house." (`subnetting.ts:251`) | Yes. It models network and host parts | Keep |
| 30 | Subnetting step 3 | "Picture a card with holes in it, laid over the address." (`subnetting.ts:318`) | Yes. That is what masking does | Keep, tighten |
| 31 | Subnetting step 4 | "A street has a name of its own, and a loudspeaker every house can hear." (`subnetting.ts:365`) | No. Streets have no loudspeaker | Cut |
| 32 | DHCP hook | "like a room number in a hotel" (`dhcp.ts:229`) | No. It takes over the whole hook | Replace |
| 33 | DHCP step 5 | "The address is only borrowed, like a hotel room." (`dhcp.ts:387`) | Little. "Lease" is an everyday word already | Cut |
| 34 | Ports, Learn | "Think of the address as a building and each port as a door number." (`ports.ts:368`) | Yes, for one sentence | Keep that sentence, cut the knocking |
| 35 | TCP/UDP, Overview and Learn | "TCP is like sending a long letter as numbered postcards" (`tcp-udp.ts:364`) and the walkie-talkie | As 7 and 8, and said twice | Replace |
| 36 | NAT, Learn | "Like a building with one street address: the post room writes down which flat sent each letter, and puts that flat number on the reply." (`nat.ts:400`) | Yes. It models the table | Keep or cut |
| 37 | Firewalls hook | "Picture a guard at the gate of an office." (`firewalls.ts:234`) | Once, perhaps. Not for a whole lesson | Replace |
| 38 | Proxies, Overview and Learn | "Think of an office’s post room." (`proxies.ts:401`) | Partly. The encrypted case gets lost | Replace |
| 39 | Load Balancers, Overview and Learn | "Think of a supermarket" (`load-balancers.ts:269`) | It fits, but adds nothing to the hook | Replace |
| 40 | VPN, Overview and Learn | "Think of putting your postcard in a sealed envelope addressed to a friend" (`vpn.ts:354`) | Partly. A second metaphor joins it, and a friend is a poor stand-in for a company that can see your traffic | Replace |

**Totals:** 40 analogies. Keep 7, keep or cut 2, replace 21, cut 9, and 1 split (Packets). Router has none.

The words in pattern 2 (seal, line, letter, door, shout) are metaphors too. They are listed there rather than here because the fix is a consistent term, not a new explanation.

## 6. Structure and presentation

Measured on the running site at the repository's current state.

- **On a phone, the explanation panel is 284px tall and the Overview is 540 to 1197px of content.** Quick facts begins 438 to 629px down, so in all 30 lessons no reader sees it without scrolling. What they do see is the hook and the title. In 22 of 30 the explanation itself starts below the edge of the panel.
- **On a 1440×900 desktop, Quick facts begins below the visible panel in 9 of 30 lessons.** Only OSI Model's Overview fits whole.
- **So the Overview has room for about two short paragraphs.** They should be: what it is and why it exists, then how it does it and what it costs.
- **`why` belongs near the top.** It can be fixed in two ways: say it in the Overview (words only, no layout change, and what the samples below do), or move the block up in Learn (a design change for the `designer`). The first is enough.
- **Learn teaches the paraphrase first and the term second.** Its subtitle is "In plain words, then the names" (`src/lesson/Explanation.tsx:19`). For an adult the useful order is the term, then its definition, as in a glossary. The two parts are already separate fields, so this is a rendering change and does not touch the fact-checks. It is a design decision.
- **Step subtitles do two jobs.** Some say what happens: "The VPN server sends it on" (`vpn.ts:430`). Others are lines of dialogue: "What I can do" (`what-is-tls.ts:175`). Use the first kind.

## 7. Where the voice comes from

1. The launch spec set it: "Analogy-first, then the precise term." (`docs/superpowers/specs/2026-11-03-techconcepts-networking-launch-design.md:126`)
2. The product and content rules carried it on: "The everyday idea, then the precise term." (`PRODUCT.md:45`) and "keep the voice beginner-first, everyday idea before the term" (`docs/content-model.md:140`).
3. The accuracy work then protected the wording, for good reason. The author is told to "Make the smallest change that makes it true, at the same reading level." (`.claude/agents/author.md:28`)
4. The fact-checker asks of an analogy only that "It does not mislead a beginner about the thing it explains." (`.claude/agents/fact-checker.md:131`) Tone is nobody's job.
5. No document says the reader is an adult.

If lessons were rewritten under today's rules, the next author would be told to put the tone back.

## 8. Proposed voice guide

Proposed as a new file, `docs/voice.md`, so that the rule is written once and the other documents point to it.

> **The reader.** An adult who is new to IT. They know nothing about networking and are otherwise capable. Write as a good colleague would explain it: directly, without showing off and without talking down.
>
> 1. **Start with what it is and why it exists.** Name the problem it solves, or what goes wrong without it, on the Overview.
> 2. **Use the real term from the start.** Define it in the sentence where it first appears, then keep using it. One thing has one name: connection, message, encrypted, certificate, port, IP address, broadcast.
> 3. **Explain the mechanism itself.** Say what each device does and what that achieves.
> 4. **An analogy is an extra, never the explanation.** Use at most one in a lesson, one sentence long, after the direct statement, and only if it behaves like the real thing. Never put one in a hook, a heading or a purpose line, and never carry its words into later text.
> 5. **Say what devices do. Do not give them lines to speak.** Quote only text the protocol really sends.
> 6. **Say where the reader will meet it.** An error, a setting or a slow page is worth more than a comparison.
> 7. **Headings stand alone.** A purpose line or step subtitle says what happens and makes sense before the lesson is read.
> 8. **Write whole sentences of varied length.** Short is good. A run of fragments is not.
> 9. **Leave out** cheer, reassurance, "clever", "simple", "polite", and anything cute.
>
> **What does not change.** Second person, contractions, common words, one new idea per step, exam detail in Go deeper, and every claim traced to its source. Plain is not childish: never make a sentence harder to make it sound grown up.

**Do and don't.** The left column is on the site today. The right column is a draft.

| Don't | Do | Rule |
|---|---|---|
| "Picture a long, private speaking tube from your desk to a machine room far away." (`what-is-ssh.ts:206`) | *SSH gives you a command line on another computer over an encrypted connection.* | 3, 4 |
| "Before it asks for any page it has three jobs: find the server’s number, open a line to it, and seal that line." (`what-is-https.ts:183`) | *Before it requests a page, the browser has to find the server's IP address, open a connection and encrypt it.* | 2 |
| "Hello. Yes, I hear you." (`what-is-http.ts:287`) | *Accepts the connection.* | 5 |
| "Routers are polite about it: they send back a note, “time exceeded”, from their own address." (`what-is-icmp.ts:307`) | *The router that drops it sends back a "time exceeded" message from its own address.* | 5, 9 |
| "Now the visitor knocks on a different door: port 22, used to log in to a server and control it from far away." (`firewalls.ts:295`) | *Next, the same client tries port 22, which is used to log in to a server remotely.* | 2, 4 |
| "Shout for one" (`what-is-dhcp.ts:312`) | *Broadcast a request for an address* | 7 |
| "The seal itself" (`what-is-tls.ts:126`) | *Encryption and proof of identity* | 7 |
| **Leave this alone:** "A router passes a packet on from one network to the next." (`router.ts:307`) | Short, plain and direct already | |

## 9. The exact rule edits

The three files asked for come first; the others repeat the same rule and would contradict it if left. **Applied on 2026-12-25:** `docs/voice.md`, `docs/content-model.md`, `PRODUCT.md`, `README.md`, the comment in `src/content/schema.ts`, and a voice-rewrite section in `docs/briefs/author-lesson.md`. **Not applied:** `.claude/agents/author.md` and `CLAUDE.md`, which wait for the owner's own word (until then the brief carries the rule), and the Learn subtitle, which the owner has not approved. The quotes below are the text as it was at the audit.

### `docs/content-model.md`, end of the "Backing" part of §3

```diff
- *Policy:* keep the voice beginner-first, everyday idea before the term, Go deeper for exam detail; nothing checks it.
+ *Policy:* write in the voice of `docs/voice.md`: for an adult new to IT, the real term defined where it first appears, the mechanism explained directly, Go deeper for exam detail; nothing checks it.
```

And after the paragraph that begins "**Analogies.**" in the same section, add:

```diff
+ *Policy:* an analogy is never the only explanation of an idea. At most one a lesson, one sentence, after the direct statement (`docs/voice.md`). An Overview description explains the thing itself, so it traces to Learn parts instead of being backed as an analogy.
```

### `PRODUCT.md`

```diff
- **Primary: a beginner** (the owner, 2026-11-15). Someone new to IT who wants to understand how a piece of technology works:
+ **Primary: an adult beginner** (the owner, 2026-11-15 and <date of approval>). A young adult or adult new to IT who wants to understand how a piece of technology works:
```

```diff
- the reader watches a small scene play, reads what happened in plain words and then by name, and tries a few questions.
+ the reader watches a small scene play, reads what happened and why, with each term defined where it first appears, and tries a few questions.
```

```diff
- - **Voice in lessons:** second person, warm, beginner first. The everyday idea, then the precise term. One new idea per step.
+ - **Voice in lessons:** second person, direct, written for an adult new to IT. The real term, defined where it first appears; the mechanism, explained directly. One new idea per step. `docs/voice.md` is the guide.
```

```diff
- 2. **Beginner first.** Plain words before the term; depth is offered, never required.
+ 2. **Beginner first, adult always.** No background assumed; intelligence and patience assumed. Every term is defined on first use; depth is offered, never required.
```

### `.claude/agents/author.md`, "The lesson's words"

The first rule needs an exception, or an author will undo the rewrite.

```diff
- - Keep them. The lesson teaches a beginner, in order, with one idea at a time; that is the owner's work.
+ - Write in the voice of `docs/voice.md`. In a **voice rewrite** (the brief says so), replace every sentence that breaks it. In any other job, keep the lesson's words.
+ - In a voice rewrite the shape stays: the steps and their order, the events, the figure, the questions and their answers. Every new sentence says no more than the Learn statement it traces to; an idea with no cited statement is reported, not written. Report every changed sentence, old and new.
```

```diff
- Make the smallest change that makes it true, at the same reading level.
+ Make the smallest change that makes it true, in the same voice.
```

```diff
- - A sentence that is true in the ordinary case stays word for word, cited to the section that backs it,
+ - Outside a voice rewrite, a sentence that is true in the ordinary case stays word for word, cited to the section that backs it,
```

```diff
- - An analogy is flagged as an analogy and cites nothing.
+ - An analogy is flagged as an analogy, cites nothing, and follows rule 4 of `docs/voice.md`.
```

### Also needed, for consistency

| File | Change |
|---|---|
| `README.md` (lines 64, 93, 94 and 176) | Four places repeat the old order, such as "the everyday idea first, then the term" (`README.md:93`). Point them at `docs/voice.md` |
| `docs/briefs/author-lesson.md` ("What must stay") | Add: in a voice rewrite, words a test holds may change when the brief lists them |
| `src/content/schema.ts:345` | The comment "Everyday idea first, then its name." (`src/content/schema.ts:345`) |
| `src/lesson/Explanation.tsx:19` | The Learn subtitle, if the owner agrees to term first |
| `docs/direction.md` | Record the decision and its reason |
| `CLAUDE.md` | One line: lesson voice follows `docs/voice.md` |

`.claude/agents/fact-checker.md` needs no change. It should go on judging truth, not tone. Tone needs its own reader: see the plan.


## 10. Before and after

**These are drafts. They have not been fact-checked and are not in any lesson.** Each new sentence was written from statements the same lesson already cites in Learn; the ids after each draft name them. "Before" is the current text, word for word. The request was read as: the full Overview and one Watch step for each of the three lessons. Quick facts tables stay as they are in all three.

### 10.1 What is HTTP: Overview

| | Before | After (draft) |
|---|---|---|
| Purpose | "Asking for web pages" (`what-is-http.ts:84`) | Requesting web pages |
| Hook | "Web pages arrive the same basic way: your browser asks for one, and a web server sends it back. HTTP is the set of rules for that asking and answering, and in HTTP/1.1 it’s plain text, so you could read it yourself." (`what-is-http.ts:88`) | When you open a web page, your browser requests it from a web server and the server sends it back. HTTP is the set of rules for those requests and responses. In HTTP/1.1 they are plain text, so you could read them yourself. |
| Description | "It works like ordering at a counter. You ask for one thing by name, you get it back with a short note saying how it went, then you ask for the next thing. A page with pictures and styles is a longer order, with several items." (`what-is-http.ts:121`) | The browser requests the page first. If the page names other files, such as a stylesheet or images, the browser sends a separate request for each one it hasn’t already saved. Every response carries a status code that says how the request went, such as 200 OK. Because every web server follows the same rules, a browser can open a site it has never seen. Plain HTTP isn’t encrypted, so anyone on the way can read it. HTTPS fixes that. |

Rests on: `lead-1`, `lead-2`, `fact-files`, `fact-response`, `fact-status`, `why-1`, `why-2`, `why-3`, `why-4`.

**No new source needed.** One wording to watch: "follows the same rules" restates "the same kind of interface" (`what-is-http.ts:626`) in `why-1`. If the checker objects, use the original words. **Optional:** naming "404 Not Found", the status code most readers have met. (Corrected after the audit was first committed: the lesson does cite 404, in step 4's Go deeper and in Practice. No Learn statement names it, so the Overview could not trace to one until `fact-status` did.)

### 10.2 What is HTTP: Watch step 3, TCP Connection

| | Before | After (draft) |
|---|---|---|
| Subtitle | "Check the line works both ways" (`what-is-http.ts:231`) | Open a connection to the server |
| Text | "Next the laptop opens a line to the server, the way you check someone can hear you before you start talking. Three short messages: hello, hello back, and OK. That’s the TCP handshake, and the open line is a connection. HTTP sends this page’s messages over it. The TCP lesson looks at it closely." (`what-is-http.ts:233`) | HTTP/1.1 sends its messages over **TCP**, and TCP needs a **connection** first. The laptop and the server set one up with three short messages, SYN, SYN-ACK and ACK, known as the **TCP handshake**. The laptop connects to port 80, the standard port for plain HTTP. Once the connection is open, the browser can send its request, and later requests can use the same connection. The TCP lesson covers the handshake in detail. |
| Log 1 | "Hello, can we talk?" (`what-is-http.ts:269`) | Asks the server to open a connection. |
| Log 2 | "Hello. Yes, I hear you." (`what-is-http.ts:287`) | Accepts the connection. |
| Log 3 | "Good, the line is open." (`what-is-http.ts:305`) | Confirms. The connection is open. |

Rests on: `fact-rides`, `fact-tcp`, `fact-port`, `term-tcp`. **No new source needed.**

### 10.3 What is TCP: Overview

| | Before | After (draft) |
|---|---|---|
| Purpose | "Delivery you can count on" (`what-is-tcp.ts:94`) | Reliable, in-order delivery |
| Hook | "The internet carries everything in small pieces and makes no promises about them. Pieces can get lost, arrive twice or come out of order. TCP makes it reliable anyway: it numbers every byte, checks what arrived and sends again whatever didn’t." (`what-is-tcp.ts:98`) | Unchanged. It is short, plain and direct. |
| Description | "It’s like sending a long letter as numbered postcards, with the other side writing back “got everything up to card 12”. If card 13 never comes, you send it again." (`what-is-tcp.ts:134`) | Without TCP, every app would have to notice lost data and fix the gaps itself. With it, a browser asks for a page and gets all of it, in order, even when the network drops part of it. That reliability costs time. Setting up a connection takes one round trip before any data moves, and when a piece is lost, the data behind it waits until it has been sent again. This is why a network that loses packets is slow even when nothing is lost for good. |

Rests on: `why-1`, `fact-handshake`, `fact-hold`, `fact-cost`. **No new source needed.**

### 10.4 What is TCP: Watch step 1, Three-Way Handshake

| | Before | After (draft) |
|---|---|---|
| Subtitle | "Hello, hello back, OK" (`what-is-tcp.ts:173`) | Both sides agree to connect |
| Text | "Before any data moves, both sides make sure they can hear each other. The laptop says hello and gives a starting number. The server says hello back with its own number and confirms it heard. The laptop confirms too. That’s the three-way handshake, and after it there’s a connection: an agreed, two-way line." (`what-is-tcp.ts:175`) | Before any data moves, the two computers set up a **connection**. The laptop sends a **SYN** with its starting sequence number, the number it will count its bytes from. The server answers with a **SYN-ACK**, which acknowledges the laptop’s number and gives its own. The laptop acknowledges that with an **ACK**. This is the **three-way handshake**. Each side now knows where the other’s numbering starts, so every byte that follows can be numbered and confirmed. |
| Log 1 | "Hello. My numbers start here." (`what-is-tcp.ts:231`) | Asks to connect and gives its starting number. |
| Log 2 | "Hello back. I heard you, and mine start here." (`what-is-tcp.ts:253`) | Accepts, acknowledges that number and gives its own. |
| Log 3 | "Heard you too. We’re connected." (`what-is-tcp.ts:275`) | Acknowledges the server’s number. The connection is open. |

Rests on: `fact-handshake`, `fact-numbers`, `term-seq`, `term-ack`, `lead-1`. **No new source needed.** "The number it will count its bytes from" is a simplification: the SYN uses that number up, so the first byte of data is the next one, as `fact-numbers` says. `lead-1` itself says "a line you can count on" (`what-is-tcp.ts:799`) and would be rewritten with the lesson.

### 10.5 DHCP (Networking Concepts): Overview

| | Before | After (draft) |
|---|---|---|
| Purpose | "Getting an address automatically" (`dhcp.ts:168`) | Unchanged |
| Hook | "When you join a Wi-Fi network, your device needs an address so messages can find it, like a room number in a hotel. You don’t make one up. You ask the front desk, and they hand you a free one. DHCP is that front desk. It’s why you never type an address in yourself." (`dhcp.ts:229`) | When a device joins a network, it needs an IP address so that messages can reach it. DHCP gives it one automatically: the device asks, and a DHCP server lends it a free address. In a home, that server is usually the Wi-Fi router. Without DHCP you would type an address into every device yourself, and two devices could end up with the same one. |
| Description | "DHCP hands each new device the few things it needs to start talking on a network. Your router usually does this job. It lends addresses out for a while, and keeps a list of who has which one." (`dhcp.ts:232`) | The server sends more than an address. The device also gets the subnet mask, the default gateway (the router) and the DNS server. The address is lent for a set time, called a lease, and the server keeps a list of which device has which address. If no server answers, the device may give itself an address that starts with 169.254, which works only on its local network. |

Rests on: `term-ip`, `fact-home`, `why-1`, `fact-settings`, `term-lease`, `term-lease-table`, `fact-no-server`. **One phrase to check against its source:** "works only on its local network" is a rewording of "only reaches its neighbours" (`dhcp.ts:519`), cited to RFC 3927. **Optional, and would need a new source:** telling the reader that seeing a 169.254 address on their own device usually means DHCP failed. It is the most useful sentence this lesson could add, but the lesson does not cite it.

### 10.6 DHCP: Watch step 1, DHCP Discover

| | Before | After (draft) |
|---|---|---|
| Subtitle | "The laptop asks: is anyone there?" (`dhcp.ts:246`) | The laptop asks the whole network for an address |
| Text | "Your laptop just joined the Wi-Fi, but it has no address yet. It doesn’t know who to ask, so it shouts to everyone on the network at once: “Can anyone give me an address?” That shout is called a Discover. Every device hears it. The phone hears it too, but it isn’t the one that hands out addresses, so it ignores it." (`dhcp.ts:248`) | Your laptop has joined the Wi-Fi but has no IP address, and it doesn’t know which device hands them out. So it sends its request as a **broadcast**, a message to every device on the network at once. This first message is the **Discover**. The phone receives it too, but only a DHCP server answers a Discover, so the phone ignores it. |
| Log | "The laptop shouts to everyone: can anyone give me an address?" (`dhcp.ts:272`) | The laptop broadcasts a request for an address. |

Rests on: `term-broadcast`, `term-discover`, `fact-ignore`. **No new source needed.** `term-broadcast` defines the term as "Shouting to every device on the network at once, because you don’t know who to ask" (`dhcp.ts:442`) and would be rewritten first.


## 11. What a rewrite costs

### What holds the words

| What | Effect of changing a lesson's words |
|---|---|
| `docs/fact-checks/<slug>.md` | Each report carries a hash of the lesson. Any changed word makes it stale, and the build fails until a new report passes. The 30 current reports cover 3,194 items. |
| Full check or targeted re-check | A re-check is allowed for at most 12 judged items, and changing a Learn statement brings back everything that traces to it. **So a whole-lesson voice rewrite always needs a full check.** A one-sentence fix can use a re-check in 29 lessons; OSI Model has no per-item record, so it always needs a full one. |
| `src/lesson/words-at-210a9a5.json` | A recording of every lesson's words. It fails on any rewording. It proved that an earlier refactor changed nothing. It must be re-recorded with each batch, or retired. |
| `src/content/tracks/how-the-internet-works.test.ts` | Holds the purpose lines, part names, step titles and the rule that hook equals summary. |
| Home's fixture and tests | Home shows words from the HTTP lesson, so the HTTP rewrite changes Home. |
| Ten lesson test files, and the end-to-end specs | Hold some subtitles, log lines and terms. Each batch lists the ones it changes. |
| The glossary | 15 lessons are named as sources of glossary entries. Changing a tied statement also makes that glossary group's report stale. Most ties: ICMP, IP, HTTP, What is DHCP, Subnetting. |

Step titles, step order, events, figures, question counts and answers do not change. Saved progress is unaffected.

### Estimate

From this project's own ledger (`team.md`): moving one lesson to the cited shape cost 0.74 to 1.27 million tokens, about half of it the analyst finding sources. A voice rewrite has its sources already, so that half mostly goes. What is left: the author (0.2 to 0.3 million), one read before the check (0.05 to 0.2 million), and the fact-check (0.15 to 0.25 million clean, up to 0.4 million if it needs a second pass).

| Batch | Lessons | Why together | Estimate, tokens |
|---|---|---|---|
| 0. Rules | none | `docs/voice.md`, the edits in §9, and one agreed wording for the shared parts: handshake, connection, encryption, broadcast, certificate | 0.1 to 0.2 M |
| 1. Pilot | HTTP, TCP | The owner's two examples. Tests the voice, the cost and Home | 1.0 to 1.5 M |
| 2. Security | HTTPS, TLS/SSL, SSH | Share all the "seal" wording | 1.5 to 2.3 M |
| 3. Email | SMTP, POP3, IMAP | Share "letter", and the same TLS steps | 1.5 to 2.3 M |
| 4. Addresses and errors | What is DHCP, DHCP, ICMP | The two DHCP lessons must agree | 1.5 to 2.3 M |
| 5. Rest of the first track | UDP, IP, DNS, FTP | Completes How the Internet Works | 1.6 to 2.4 M |
| 6. Networking, traffic | Firewalls, VPN, Proxies, TCP/UDP | Overview, Learn lead and terms | 1.6 to 2.4 M |
| 7. Networking, the rest | Ports, ARP, Subnetting, OSI Model | A few parts each | 1.2 to 2.0 M |
| 8. Touch-ups | NAT, Switch, MAC Address, Packets, Load Balancers | One to three sentences each, mostly by re-check | 0.6 to 1.2 M |
| None | Router, IP Address | Already right | 0 |

**Total: about 11 to 17 million tokens for all of it, of which 7 to 11 million finishes the first track and networking's DHCP.** These are estimates scaled from past jobs, not measurements. The pilot replaces them with real figures.

Two ways to spend less:

- **Stop after batch 5.** The first track is where the problem is worst and where new readers start.
- **Batch 8 whenever one of those lessons is opened for another reason.**

Doing only the Overviews first looks cheaper but is not: each lesson would need a full check now and another when its steps are rewritten.

### Each batch

1. The author (Sonnet) rewrites from the lesson's cited statements, to `docs/voice.md`.
2. One read for tone and truth before the check. Tone has no gate today, so this is where it gets one. The reader sees the new text without the old.
3. A fresh fact-checker (Opus) runs a full check.
4. A builder updates the recorded words and tests listed in the brief.
5. `npm test`, `npm run build` and the end-to-end specs the lessons touch.
6. The owner gets one list of changed sentences per batch, old beside new.

## 12. What the owner decides

1. **The voice.** Do the samples in §10 read the way you want? Nothing starts before this.
2. **Analogies.** Recommended: none as the main explanation, at most one short one a lesson where it models the real mechanism. The alternative is none at all.
3. **Log lines.** Recommended: say what each device does. The alternative keeps the dialogue, which some readers may enjoy, and which is a large part of what reads young.
4. **Purpose lines and part names** (§3). Best settled before job 31 is designed, because it puts them first.
5. **How far to go.** Recommended: approve the rules and the pilot (batches 0 and 1), read the result, then decide on the rest.
6. **Learn: term first, then definition.** A small design change, separate from the words.

## 13. How this was checked

- All 30 lesson files and both track files were read in full.
- Every quoted sentence above was found in its file, at the line given, by a script that also refuses a quote with no reference.
- `npm test` ran in full on a machine overloaded by other work: 29 of 2,617 tests failed, in 14 files, mostly on time limits. Run again, 13 of those files passed, and the last passed when run alone. No single full run was clean. `npm run build` and the end-to-end suite were not run: only this document was added.
- Not judged: whether any current claim is true. That is the fact-checker's job.
