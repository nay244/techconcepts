# UDP, IP and DNS in the new voice: every changed sentence

Batch 4 of the voice rewrite (`docs/voice.md`, direction 2.157), started by the owner on 2026-12-25. All three lessons have passed their fact-checks: IP 97 of 97 items and DNS 89 of 89 on their first check, UDP 100 of 101 and its last item on a short re-check. The tables are made by a script from the two versions, so nothing is left out. A sentence that appears in two places (the hook and the summary) is listed once.

Step titles, step order, the drawings and which practice answer is right are unchanged. The technical column of the log is unchanged.

## Look at these first

1. **The comparisons are gone from all three:** the walkie-talkie and the postcard in UDP, the parcel and the post office in IP, the building with a reception in DNS.
2. **DNS says "IP address", never "number".** Its purpose line was "Names into numbers" and is now "Names into IP addresses". That line also shows on the track pages and in NAT's "Next" card.
3. **DNS now says why a change takes time:** until an answer's TTL runs out, a cache can still give the old address. It is the one new idea in the batch, and its source was already in the lesson.
4. **Two labels on DNS's map changed.** ASK .APP and ASK NS1 are both REFERRAL now, the name of what those servers send.
5. **IP says less about why NAT exists.** "Not enough addresses, which is why NAT exists" is now two facts: there are not enough addresses, and NAT lets many devices share one. "Usually no NAT" is gone from the line on IPv6. Each rested on one source.
6. **"Swap" is now "replace" in IP**, in one status on the map too: "Router replaced the address".
7. **UDP's Xbox source moved.** Microsoft archived the page we cited, so the lesson cites its new address, `docs.xbox.com`, which joins the allowed list.

## UDP (34 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Summary | UDP sends a message and forgets it: no hello, no numbering, no resending. That sounds careless, but in a live call, late is as bad as lost, so speed wins. Even a quick lookup gains, with no setup to wait for. | UDP sends a message without setting up a connection first. It doesn’t check that the message arrives, put messages in order or send a lost one again. That suits live calls, where a late packet is as useless as a lost one. It also suits quick lookups, such as DNS, because there is no setup to wait for. |
| 2 | Scene title | Your voice goes out in small packets, no promises | Your voice travels in small, separate packets |
| 3 | Overview, description | UDP is like a walkie-talkie. You just speak, and if a word crackles you carry on rather than go back. TCP is more like a phone call where you ask “got that?” and repeat anything the other side missed. | TCP opens a connection, keeps the data in order and sends lost data again. UDP leaves all of that to the app, so nothing has to wait. Here you’re in a voice call with Sam. Your laptop sends your voice to a voice server in small packets, one of them is lost on the way, and the call carries on. |
| 4 | Overview, quick fact’s label | Promises | Guarantees |
| 5 | Step 1, line under the title | Just send it | Send with no connection first |
| 6 | Step 1, narrative | You start talking, and the call app sends the first slice of your voice straight away. There’s no hello and no waiting for “I hear you”: the very first packet already carries sound. That’s **connectionless**: UDP never sets up a line. Each packet is a **datagram**, a message that travels on its own, like a postcard. | Speech in a call is no use if it arrives late, so the call app sends the first 20 milliseconds of your voice as soon as you start talking. UDP is **connectionless**: it sends without setting up a connection, so the very first packet already carries sound. Each packet is a **datagram**, a message that travels on its own. |
| 7 | Step 1, log line | 20 milliseconds of your voice. No hello first. | Sends 20 milliseconds of your voice, with no setup. |
| 8 | Step 2, line under the title | A steady stream, like a voice call | One packet every 20 milliseconds |
| 9 | Step 2, narrative | While you talk, a new packet leaves every 20 milliseconds, fifty a second. Each one travels on its own. UDP sends no “got it” for any of them, and the laptop never waits to hear. A steady flow of datagrams like this is just what a call sends, and because nothing waits, the packets keep coming. | While you talk, the app keeps sending: a new packet leaves every 20 milliseconds, fifty a second, and each one travels on its own. UDP sends no acknowledgment for them, so the laptop never stops to wait for one. That matters in a call, where sound that arrives too late can’t be played. |
| 10 | Step 2, quick fact | no “got it” for each packet | no acknowledgment for each packet |
| 11 | Step 2, log line | 20 milliseconds of your voice. | Sends the next 20 milliseconds of your voice. |
| 12 | Step 3, line under the title | One gets lost, nobody resends | A lost packet is not sent again |
| 13 | Step 3, narrative | Packet 5 is dropped on the way, perhaps by a busy router. With TCP, the data behind it would wait until it was sent again. With UDP, nobody resends it: there’s no ACK to miss, and resending is left to the app. Packet 6 follows 20 milliseconds later as if nothing had happened. A resend would only help if it arrived in time. | Packet 5 is lost on the way, perhaps dropped by a busy router. With TCP, the data behind it would wait until it had been sent again. UDP doesn’t resend it: there’s no acknowledgment that could go missing, and resending is left to the app. Packet 6 follows 20 milliseconds later as usual. A resend would only help if it arrived in time. |
| 14 | Step 3, quick fact | only the app, from its own numbers | only the app, from its sequence numbers |
| 15 | Step 3, log line | 20 milliseconds of your voice. This one is lost on the way. | Sends the next 20 milliseconds. This one is lost. |
| 16 | Step 3, log line | The next 20 milliseconds, sent as usual. Nobody resends packet 5. | Sends packet 6 as usual. Packet 5 is not resent. |
| 17 | Step 4, line under the title | The other side talks back | Sam’s voice comes back the same way |
| 18 | Step 4, narrative | Sam answers, and Sam’s voice comes back the same way: packets from the voice server to your laptop, every 20 milliseconds, with no handshake and no guarantee. Each side simply sends to the other’s address and port, and listens on its own. | A call carries sound both ways. When Sam answers, Sam’s voice comes back the same way: packets from the voice server to your laptop, every 20 milliseconds, with no handshake and no guarantee. Each side sends to the other’s address and **port**, the number that says which app on a computer a message is for, and listens on its own. |
| 19 | Step 4, log line | 20 milliseconds of Sam’s voice. | Sends 20 milliseconds of Sam’s voice. |
| 20 | Step 4, log line | 20 milliseconds of Sam’s voice. | Sends the next 20 milliseconds of Sam’s voice. |
| 21 | Step 5, line under the title | The app decides what to do | The app deals with the lost packet |
| 22 | Step 5, narrative | UDP never fixes anything, so the call app does. On Sam’s side, the app filled the 20-millisecond gap left by packet 5 with sound made from what it had just heard, blended into the next packet. Then the server sends your app a short **report**: “1 of your last 6 packets was lost.” Your app decides what to do about it, here adapting its encoding. Choosing how to cope is the app’s job. | UDP does nothing about the lost packet, so the call app has to. On Sam’s side, the app filled the 20-millisecond gap left by packet 5 with sound made from what it had just heard, blended into the next packet. Then the server sends your app a short **report** saying that 1 of your last 6 packets was lost. Your app decides what to do about it, and here it adapts its encoding. |
| 23 | Step 5, log line | Report: 1 of your last 6 packets was lost. | Reports that 1 of your last 6 packets was lost. |
| 24 | Step 5, log line | Your voice with an adapted encoding. | Sends your voice with an adapted encoding. |
| 25 | Learn, lead | UDP sent your voice with no setup first, no guarantee that it arrived, and no promise to keep the packets in order. | UDP sent your voice without setting up a connection first. It doesn’t guarantee or check that a message arrives, and it doesn’t put messages in order. |
| 26 | Learn, term “Port” | Which app on the computer it’s for | The number that says which app on a computer a message is for |
| 27 | Learn, term “No retransmission” | Lost, and not sent again | A lost packet is not sent again |
| 28 | Learn, term “Loss concealment” | Covering a gap with sound made from what came before, blended into the next packet | Filling the gap a lost packet leaves with sound made from what came before, blended into the next packet |
| 29 | Learn, term “Report (RTCP)” | The app’s own note about how it went, which the sender can use to adapt its encoding | A message that tells the sender how well its packets arrived, which it can use to adapt its encoding |
| 30 | Learn, why | In a call, each bit of sound has its moment to be played. A packet that arrives after its moment is thrown away, just as if it had been lost, so a resend only helps if it arrives in time. Late is as bad as lost. | In a live call, each piece of sound has a set time to be played. A packet that arrives too late for it is thrown away, so a late packet is as useless as a lost one, and a resend only helps if it arrives in time. |
| 31 | Learn, why | A quick lookup gains in another way: UDP has no setup to wait for. It adds almost nothing on top of IP, and each app decides how much checking it needs. | UDP also suits quick lookups, such as DNS, because there is no setup to wait for. It adds very little on top of IP, and each app decides how much checking it needs. |
| 32 | Learn, why | TCP delivers bytes in order, so when one packet is lost, the data behind it waits until it is sent again. UDP holds nothing back: packet 6 reaches the app as it arrives. | TCP opens a connection, delivers bytes in order and sends lost data again, so when one packet is lost, the data behind it waits. UDP leaves all of that to the app and holds nothing back: packet 6 reaches the app as it arrives. |
| 33 | Practice, feedback | Not quite. Nothing waits in UDP. Packet 6 carries straight on. | Not quite. UDP doesn’t hold later packets back. Packet 6 reaches the app as it arrives. |
| 34 | Practice, feedback | Not quite. UDP does not provide communications security. Apps that need it use other protocols. | Not quite. UDP doesn’t encrypt anything itself. |

## IP (41 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Summary | IP puts an address on every packet and lets routers pass it along, hop by hop, toward where it’s going. It’s what makes many separate networks act like one internet. | IP is how data gets from one network to another. It puts a source and a destination address on every packet. Routers read the destination and pass the packet on, one router to the next, until it arrives. That’s what lets many separate networks work as one internet. |
| 2 | Overview, description | It works like posting a parcel. You write the address on it and hand it to your local post office, which passes it to a bigger sorting office, and so on. Nobody on the way knows the whole route; each one only knows which way to send it next. Here your laptop sends one packet to example.net and gets a reply. | Each router on the way decides only where to send the packet next. If a packet is lost, IP doesn’t send it again: that is left to protocols such as TCP. Here your laptop, on a home network, sends one packet to example.net and gets a reply. |
| 3 | Overview, quick fact’s label | Promises | Guarantees |
| 4 | Step 1, line under the title | Near or far? | Is the address on this network? |
| 5 | Step 1, narrative | Your laptop has a packet for 203.0.113.80. First question: is that address on my own network? The laptop’s network is your home, 192.168.1.something. 203.0.113.80 isn’t, so the laptop can’t deliver it itself. The rule for anything outside is simple: send it to the **default gateway**, your router. Making that choice is the **routing decision**. | Your laptop has a **packet**, a piece of data with addresses at its front, to send to 203.0.113.80. First it checks whether that address is on its own network, here your home network, where addresses start with 192.168.1. It isn’t, so the laptop can’t deliver the packet itself. Anything for outside the network goes to the **default gateway**, which is your router. Making this choice is the **routing decision**. |
| 6 | Step 2, line under the title | Find the router’s hardware address | Find the router’s MAC address |
| 7 | Step 2, narrative | On your home network, devices don’t deliver by IP address. They use each other’s **MAC address**, a hardware number built into every network card. The laptop knows the router is 192.168.1.1, but not its MAC. So it calls out to the whole house, “Who has 192.168.1.1?”, and the router answers, “That’s me, at 00:00:5E:00:53:01.” That’s **ARP**, and a call to everyone is a **broadcast**. | On your home network, data is delivered to a **MAC address**, the hardware number of a network card. The laptop knows the router’s IP address, 192.168.1.1, but not its MAC address. So it sends a **broadcast**, a message to every device on the network at once, asking who has 192.168.1.1. The router replies with its MAC address, 00:00:5E:00:53:01. This exchange is **ARP**. |
| 8 | Step 2, quick fact | everyone: ff:ff:ff:ff:ff:ff | every device: ff:ff:ff:ff:ff:ff |
| 9 | Step 2, log line | Everyone: who has 192.168.1.1? | Broadcasts a request: who has 192.168.1.1? |
| 10 | Step 2, log line | That’s me. My hardware address is 00:00:5E:00:53:01. | Replies with its MAC address. |
| 11 | Step 3, line under the title | Label the packet | Add the addresses, then wrap the packet in a frame |
| 12 | Step 3, narrative | The packet carries an **IP header** on the front, a label with the **source address** (192.168.1.100), the **destination address** (203.0.113.80) and a **TTL**, a hop counter that starts at 64. Now the laptop wraps all that in a frame addressed to the router’s MAC, and sends it. Wrapping one layer inside another like this is **encapsulation**. | The packet has an **IP header** at its front, which carries the **source address** (192.168.1.100), the **destination address** (203.0.113.80) and a **TTL**, a hop counter that starts at 64. Routers read the destination from this header. Next, the laptop puts the packet inside a **frame**, the wrapper that carries it over one link, addresses the frame to the router’s MAC address and sends it. Wrapping one layer inside another like this is **encapsulation**. |
| 13 | Step 3, Go deeper | An IPv4 header is 20 bytes: version, header length, total length, an ID and fragment fields, TTL, the protocol inside (6 TCP, 17 UDP, 1 ICMP), a checksum, and the two addresses. The Ethernet frame around it carries MAC addresses, which change at every hop; the IP addresses inside stay the same end to end, unless NAT changes them. A packet too big for a link is split up (fragmented), or dropped with an ICMP note if it’s marked Don’t Fragment. | An IPv4 header is 20 bytes: version, header length, total length, an ID and fragment fields, TTL, the protocol inside (6 TCP, 17 UDP, 1 ICMP), a checksum, and the two addresses. The Ethernet frame around it carries MAC addresses, which change at every hop; the IP addresses inside stay the same end to end, unless NAT changes them. A packet too big for a link is split up (fragmented), or dropped with an ICMP message if it’s marked Don’t Fragment. |
| 14 | Step 3, log line | To 203.0.113.80, from 192.168.1.100, TTL 64. Handed to the router. | Sends the packet to the router, with TTL 64. |
| 15 | Step 4, line under the title | Swap the address, pass it on | Replace the private address and pass the packet on |
| 16 | Step 4, narrative | Your router has a problem: 192.168.1.100 is a **private address**. Many homes use the same numbers, so the internet couldn’t send anything back to it. The router swaps it for its own **public address**, 198.51.100.23, and notes the swap so the reply can find its way home. That’s **NAT**. It takes 1 off the TTL and passes the packet on. Every router after it does the same: read the destination, pick the next router, pass it on. That’s **forwarding**. | The laptop’s address, 192.168.1.100, is a **private address**, one the internet doesn’t carry. Many homes use the same ones, so a reply sent to it couldn’t reach your laptop. Your router replaces it with its own **public address**, 198.51.100.23, which the internet can reach, and records the change for the reply. This is **NAT**. The router also takes 1 off the TTL and passes the packet on. Each router after it reads the destination, picks the next router and passes the packet on. That’s **forwarding**. |
| 17 | Step 4, quick fact’s label | Swapped for | Replaced with |
| 18 | Step 4, log line | Same packet, new source: 198.51.100.23. TTL now 63. | Replaces the source address. The TTL is now 63. |
| 19 | Step 4, laptop’s status | Router swapped the address | Router replaced the address |
| 20 | Step 4, log line | Router by router to example.net. Each one takes 1 off the TTL. | Each router takes 1 off the TTL and passes it on. |
| 21 | Step 5, line under the title | Back, hop by hop | The reply comes back to your laptop |
| 22 | Step 5, narrative | example.net replies to the address it saw, 198.51.100.23, which is your router. The routers pass the reply back hop by hop. When it reaches your router, the router checks its notes, sees this reply belongs to your laptop, and swaps the destination back to 192.168.1.100. The laptop gets its answer. | example.net replies to the address it saw, 198.51.100.23, which is your router’s public address. Routers pass the reply on, one to the next. When it arrives, your router uses the change it recorded to see that the reply is for your laptop, and changes the destination back to 192.168.1.100. The laptop gets its answer. |
| 23 | Step 5, quick fact’s label | Router swaps it to | Router changes it to |
| 24 | Step 5, quick fact | can’t start a conversation, unless a port is forwarded | can’t start a connection, unless a port is forwarded |
| 25 | Step 5, log line | A reply for 198.51.100.23, passed back router by router. | Sends a reply to 198.51.100.23, your router. |
| 26 | Step 5, log line | The router swaps the address back: this is for 192.168.1.100. | Changes the destination back to 192.168.1.100. |
| 27 | Learn, lead | Your router relabelled it once, and every router on the way passed it along. | Your router replaced its source address once, and every router on the way passed it along. |
| 28 | Learn, term “Routing decision” | Is it on my network, or do I send it out? | Choosing where to send a packet: straight to a device on this network, or to the router |
| 29 | Learn, term “ARP” | “Who has this address?” | The protocol that finds the MAC address for an IP address on your network |
| 30 | Learn, term “IP header” | The label on the front of the packet | The information at the front of a packet, addresses included |
| 31 | Learn, Go deeper | IP is best effort: it promises neither delivery nor order; TCP adds those. | IP is best effort: it guarantees neither delivery nor order, and it doesn’t send a lost packet again. Protocols such as TCP add that. |
| 32 | Learn, Go deeper | IPv4 has about 4.3 billion addresses, not enough for every device, which is why NAT exists. | IPv4 has about 4.3 billion addresses, not enough for every device. NAT lets many devices share one public address. |
| 33 | Learn, Go deeper | IPv6 uses 128-bit addresses (like 2001:db8::80), enough for every device to have its own public address, with no ARP and usually no NAT. | IPv6 uses 128-bit addresses (like 2001:db8::80), enough for every device to have its own public address, and it doesn’t use ARP. |
| 34 | Learn, fact’s label | On the label | In the header |
| 35 | Learn, facts | asks everyone on the home network at once, at the broadcast address ff:ff:ff:ff:ff:ff, “who has this address?”, and gives its own; only the owner replies with its MAC address, straight back, and the answer is kept in the ARP cache for a short while | a broadcast, sent to ff:ff:ff:ff:ff:ff so that every device on the home network receives it, asks “who has this address?” and gives the asker’s own; only the owner replies, straight back, with its MAC address, and the answer is kept in the ARP cache for a short while |
| 36 | Learn, facts | many homes use the same private addresses, which the internet doesn’t carry, so your router puts its own public address on each packet going out, notes the swap, and swaps it back on the reply | many homes use the same private addresses, which the internet doesn’t carry, so your router puts its own public address on each packet going out, records the change, and changes it back on the reply |
| 37 | Practice, feedback | Not quite. NAT doesn’t encrypt anything. It swaps a private address for a public one. | Not quite. NAT doesn’t encrypt anything. It replaces a private address with a public one. |
| 38 | Practice, answer | Private addresses can’t be reached from the internet, so it puts its public one on. | Private addresses can’t be reached from the internet, so the router puts its public one on the packet. |
| 39 | Practice, feedback | Right. That’s NAT, and the router remembers the swap for the reply. | Right. That’s NAT, and the router records the change for the reply. |
| 40 | Practice, feedback | Not quite. Routers on the way leave the addresses alone; they change the TTL, and the checksum that covers it. Your router swaps it once. | Not quite. Routers on the way leave the addresses alone; they change the TTL, and the checksum that covers it. Your router replaces the source address once. |
| 41 | Practice, feedback | Not quite. ARP only finds hardware addresses on your own network. The TTL stops loops. | Not quite. ARP only finds MAC addresses on your own network. The TTL stops loops. |

## DNS (45 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Subtitle | Names into numbers | Names into IP addresses |
| 2 | Summary | You know websites by name. Computers know each other by number. DNS is the internet’s directory that turns one into the other, and it finds the answer by asking a chain of servers, each one knowing a little more. | You type a name, such as techconcepts.app, but your computer needs an IP address to reach the site. DNS, the Domain Name System, finds the address for a name. No single server knows every name, so the question goes to one server after another, each one closer to the answer. |
| 3 | Scene title | The resolver asks its way down the name | The resolver asks one server after another |
| 4 | Scene, laptop’s label | Wants techconcepts.app | Looking up techconcepts.app |
| 5 | Overview, description | It’s like asking the way in a big building. Reception sends you to the right floor, the floor’s desk sends you to the right office, and the office has your answer. DNS goes the same way, from the end of the name back: first the root, then .app, then techconcepts.app itself. | The search starts at the end of the name and works back: first a root server, then a server for .app, then the server that holds techconcepts.app’s own records. Answers are kept for a while, so most lookups don’t need every step. Here nothing has been kept yet, so you see the whole search. |
| 6 | Step 1, line under the title | What’s the number for techconcepts.app? | Your laptop asks a DNS resolver |
| 7 | Step 1, narrative | Your laptop doesn’t look names up by itself. It asks one helper, the **DNS resolver**, usually run by your internet provider. The question is short: “What’s the number for techconcepts.app?” That’s a **DNS query**. The resolver checks its notes, finds nothing recent, and goes to find out. | Your laptop doesn’t search the name servers itself. It asks a **DNS resolver**, a program that gets answers from name servers on your behalf, usually run by your internet provider. The question, called a **DNS query**, asks for the IP address of techconcepts.app. The resolver checks its cache of earlier answers first. It finds nothing for this name, so it has to ask other servers. |
| 8 | Step 1, Go deeper | The laptop’s query is recursive: it wants the final answer, not directions. The resolver’s own address comes from the network settings, usually handed out by DHCP. This query asks for an A record (IPv4); browsers often ask for AAAA (IPv6) at the same time. | The laptop’s query is recursive: it asks for the final answer, not a pointer to another server. The resolver’s own address comes from the network settings, usually handed out by DHCP. This query asks for an A record (IPv4); a device that can use both IPv4 and IPv6 asks for AAAA (IPv6) as well. |
| 9 | Step 1, quick fact | recursive: “just give me the answer” | recursive: it asks for the final answer |
| 10 | Step 1, log line | What’s the number for techconcepts.app? | Asks for the IP address of techconcepts.app. |
| 11 | Step 2, line under the title | “Ask the .app servers” | The root server points to the .app servers |
| 12 | Step 2, narrative | The resolver starts at the top, with a **root server**. The root doesn’t know every name. It knows who looks after each ending, like .com, .org or .app. So it answers with directions: “I don’t know techconcepts.app, but the .app servers do, and here’s where they are.” That kind of answer is a **referral**. | With nothing cached for this name, the resolver starts at the top, with a **root server**. A root server doesn’t know every name. It knows which servers handle each ending, such as .com, .org or .app. So its reply is a **referral**: it names the .app servers and gives their IP addresses, and the resolver asks them next. |
| 13 | Step 2, Go deeper | There are 13 root server names (a.root-servers.net to m.root-servers.net), together run as hundreds of copies around the world. Endings like .app are top-level domains, TLDs. Resolvers keep the root’s referrals for up to two days, so they rarely need to ask the root at all. | There are 13 root server names (a.root-servers.net to m.root-servers.net), together run as hundreds of copies around the world. Endings like .app are top-level domains, TLDs. Resolvers keep the root’s referrals for up to two days, so a resolver that still has one skips the root. |
| 14 | Step 2, log line | Where’s techconcepts.app? | Asks for the IP address of techconcepts.app. |
| 15 | Step 2, label on the map | ASK .APP | REFERRAL |
| 16 | Step 2, log line | Not mine. Ask the .app servers, at 192.0.2.20. | Refers the resolver to the .app servers. |
| 17 | Step 3, line under the title | “Ask ns1.techconcepts.app” | The .app server points to the site’s name server |
| 18 | Step 3, narrative | Next it asks the **.app servers**. They keep a list of every name ending in .app and who’s in charge of each. Directions again: “techconcepts.app is looked after by ns1.techconcepts.app, at 198.51.100.40.” That server is the site’s own **name server**, the one that knows for sure. | Next the resolver asks one of the **.app servers**. These don’t give out the site’s address. They know which name servers are responsible for each domain under .app. So the reply is another referral: it names ns1.techconcepts.app, at 198.51.100.40. This is the site’s own **name server**, and it is authoritative for techconcepts.app: it holds the site’s records itself. |
| 19 | Step 3, Go deeper | The .app servers are the TLD servers for .app. The server they point to is authoritative for techconcepts.app: its answers come from the site’s own records, not from memory. Most sites have at least two name servers, in case one is down. | The .app servers are the TLD servers for .app. The server they point to is authoritative for techconcepts.app: its answers come from the site’s own records, not from a cache. Most sites have at least two name servers, in case one is down. |
| 20 | Step 3, label on the map | ASK NS1 | REFERRAL |
| 21 | Step 3, log line | Ask its name server, ns1.techconcepts.app, at 198.51.100.40. | Refers the resolver to ns1.techconcepts.app. |
| 22 | Step 4, line under the title | It’s 198.51.100.7 | The site’s name server gives the address |
| 23 | Step 4, narrative | Last, the resolver asks the site’s own name server, which looks the name up in its records: “techconcepts.app is 198.51.100.7, and you can keep that for 5 minutes.” That line of the records is an **A record**, and the 5 minutes is its **TTL**, its time to live. | Last, the resolver asks the site’s own name server. It answers from the site’s records: techconcepts.app is at 198.51.100.7, and the answer may be kept for 5 minutes. The record holding that IPv4 address is an **A record**. The 5 minutes is its **TTL** (time to live), chosen by whoever runs the name. Until it runs out, a cache can still give the old answer, so a changed address can take a while to reach everyone. |
| 24 | Step 4, log line | techconcepts.app is 198.51.100.7. Keep it for 5 minutes. | Answers 198.51.100.7, to keep for 5 minutes. |
| 25 | Step 5, line under the title | Next time, no trips | Your laptop gets the answer, and copies are kept |
| 26 | Step 5, narrative | The resolver hands the answer to your laptop, and both keep a copy until the TTL runs out. The next time anyone using this resolver asks for techconcepts.app, it answers from memory, straight away. That memory is the **DNS cache**, and it’s why most lookups take a few milliseconds instead of four trips. | The resolver sends the answer to your laptop, and both keep a copy until the TTL runs out. These stored answers are the **DNS cache**. The next time anyone using this resolver asks for techconcepts.app, it can answer from its cache without querying other servers. That is why most lookups don’t need the steps you just saw. |
| 27 | Step 5, quick fact’s label | Trips this time | Queries this time |
| 28 | Step 5, log line | techconcepts.app is 198.51.100.7. | Answers 198.51.100.7. |
| 29 | Learn, lead | Four servers, four trips, and a name became a number. Here are the parts and what they’re called. | This lookup took four queries to turn a name into an IP address. These are the parts involved and their names. |
| 30 | Learn, term “DNS resolver” | The helper that looks names up for you | A program that asks name servers for answers on your behalf |
| 31 | Learn, term “Root server” | The top of the directory, who knows each ending | A server at the top of DNS that knows each ending’s servers |
| 32 | Learn, term “Top-level domain” | The endings, like .app or .com, each with a list of the names under it | An ending such as .app, whose servers point to domains’ name servers |
| 33 | Learn, term “Referral” | “I don’t know, but ask them, and here’s where they are” | An answer naming servers closer to the goal, usually with addresses |
| 34 | Learn, term “Authoritative server” | The name server that knows a site’s names for sure | A name server that holds a domain’s records itself |
| 35 | Learn, term “A record” | The line that says name = number | A DNS record that holds a name’s IPv4 address |
| 36 | Learn, term “DNS cache” | Answers kept for next time | Stored answers, checked first and reused until they expire |
| 37 | Learn, Go deeper | Your laptop sends one recursive query; the resolver sends iterative ones, following each referral itself. | Your laptop sends one recursive query, asking for the final answer; the resolver sends iterative ones, following each referral itself. |
| 38 | Learn, facts | turning names into IP addresses; a lookup can take from milliseconds to seconds | turning names into IP addresses, which computers need to reach each other; a lookup can take from milliseconds to seconds |
| 39 | Learn, facts | set by whoever runs the name, counted in seconds; the root’s referrals to a TLD last up to two days | set by whoever runs the name, counted in seconds; a cache can give an old answer until it runs out, so a change takes a while to reach everyone; the root’s referrals to a TLD last up to two days |
| 40 | Learn, facts | your laptop and the resolver, until the TTL runs out; the resolver’s copy serves everyone who uses it, and answering most lookups from a cache, with no trip to other servers, keeps DNS fast | your laptop and the resolver, until the TTL runs out; the resolver’s copy serves everyone who uses it, and answering most lookups from a cache, with no queries to other servers, keeps DNS fast |
| 41 | Practice, feedback | Not quite. The root doesn’t know the name, but it isn’t an error. It sends directions to the .app servers. | Not quite. The root server doesn’t hold techconcepts.app, but that isn’t an error. It refers the resolver to the .app servers. |
| 42 | Practice, answer | Directions to the servers for .app. | A referral to the servers for .app. |
| 43 | Practice, feedback | Right. That’s a referral: “not mine, ask them.” | Right. A referral names the servers to ask next. |
| 44 | Practice, feedback | Not quite. No DNS server has the website. They hold records about names, such as a name’s number. | Not quite. No DNS server has the website. They hold records about names, such as a name’s IP address. |
| 45 | Practice, feedback | Yes. The laptop and the resolver both kept it for 5 minutes. | Yes. The laptop and the resolver both cached it, with a TTL of 5 minutes. |

## The glossary

No glossary sentence changed. Four groups were checked again, because a group takes in the wording of the lesson terms it is tied to: Naming (40 of 43, then a re-check), Packets (54 of 55, then a re-check), Leases and Filtering (a re-check each). All four pass. The four sentences that were held back are true and keep their words; each gained a stronger citation.

## What it cost

Tokens, measured from the agents' transcripts with `scripts/team/tokens.py` (growth).

| | Author | Fact-checks | Total |
|---|---|---|---|
| UDP | 156,881 | 173,486 (100 of 101) and 48,673 (re-check, pass) | 379,040 |
| IP | 165,198 | 204,698 (all pass) | 369,896 |
| DNS | 182,812 | 175,768 (all pass) | 358,580 |
| Glossary: Naming | none | 127,875 (40 of 43) and 79,481 (re-check, pass) | 207,356 |
| Glossary: Packets | none | 127,796 (54 of 55) and 61,132 (re-check, pass) | 188,928 |
| Glossary: Leases, Filtering | none | 68,822 and 61,707 (re-checks, pass) | 130,529 |
| The orchestrator | | | about 370,000 |
| **All of batch 4** | | | **about 2.0 million** |

The estimate the owner saw was 1.5 to 2.5 million. The lessons cost the low end of their range again. The glossary cost a quarter of the batch: a group checked in full costs about 0.13 million, and both that were needed a re-check on top, for citations older than this work.

## Revised estimate for the rest

Each lesson at 0.35 to 0.6 million, about 0.12 million a lesson for the orchestrator, and 0.06 to 0.21 million for each glossary group. How the Internet Works is finished first, so its animations can follow.

| Batch | Lessons | Glossary groups | Revised |
|---|---|---|---|
| 5. Rest of the first track | What is DHCP, ICMP, FTP | 2 or 3 | 1.6 to 2.8 M |
| 6. Networking, traffic | Firewalls, VPN, Proxies, TCP/UDP | 1 or 2 | 2.0 to 3.3 M |
| 7. Networking, addresses | DHCP, Ports, ARP, Subnetting, OSI Model | 4 | 2.6 to 4.4 M |
| 8. Touch-ups | NAT, Switch, MAC Address, Packets, Load Balancers | none | 1.2 to 2.2 M |
| **Everything left** | 17 | | **7.4 to 12.7 M** |
