# DHCP, ICMP and FTP in the new voice: every changed sentence

Batch 5 of the voice rewrite (`docs/voice.md`, direction 2.157 and 2.158), started by the owner on 2026-12-25. It finishes How the Internet Works. All three lessons have passed their fact-checks: DHCP 117 of 118 items, ICMP 117 of 118 and FTP 121 of 122, each with its last item corrected and passed on a short re-check. The tables are made by a script from the two versions, so nothing is left out. A sentence that appears in two places (the hook and the summary) is listed once.

Step titles, step order, the drawings and which practice answer is right are unchanged. The technical column of the log is unchanged.

## Look at these first

1. **DHCP's OSI badge changed: it spanned layers, and is now layer 7.** Splunk's and ProSec's pages both put DHCP there, and under the rule you changed for TLS, two publishers that agree settle it. No standard gives DHCP a layer, so the badge rests on two blogs. Networking's own DHCP lesson followed the same day (`2026-12-25-voice-networking-dhcp.md`), so the two agree.
2. **ICMP's purpose line was "Network check-ups" and is now "Network tests and errors".** It also shows on the track pages.
3. **The comparisons are gone from all three:** the hotel desk in DHCP, the doctor's check-up in ICMP, the phone call to a warehouse in FTP.
4. **FTP no longer says "line", "door" or "seal".** They are "connection", "port" and "encrypted", in the scene's title, the table and two statuses on the map too.
5. **FTP calls passive mode "recommended", not "usual".** The source says it is recommended; nothing cited says how often it is used. The list of steps in Learn now says it is passive mode's order, because active mode's differs.
6. **ICMP claims less in two places.** Firewalls "can" block it, not "often" or "many". A router that doesn't answer traceroute shows as * * *, without the promise that later hops still appear.
7. **Two glossary entries were corrected** (below). Both faults were there before this batch.

8. **Three section names of How the Internet Works changed** (below). They show wherever the track's lessons are listed.

## The section names

The redesign's session asked for these on 2026-12-25; the approved design of the Lessons page shows them, in the words of the audit. They state no fact a source must back, so they had the lightest check: each was read against the lessons under it. The ids are unchanged, so addresses and saved progress are too.

| Before | After | Its lessons |
|---|---|---|
| Getting the data there | Moving the data | TCP, UDP, IP |
| Behind the scenes | Names, addresses and errors | DNS, DHCP, ICMP |
| The seal | Encryption | TLS/SSL |

## DHCP (38 changes)

The OSI badge also changed, from spanning layers to layer 7.

| # | Where | Before | After |
|---|---|---|---|
| 1 | Summary | A device that joins a network has no address yet. DHCP is how it gets one: it calls out, the router offers an address, and the device takes it for a while. Networking Concepts has a DHCP lesson that goes further. | DHCP gives a device its IP address when it joins a network, so nobody has to set one by hand. The device broadcasts a request, a message to every device on the network at once. A DHCP server, which in a home is the router, offers an address and lends it for a set time. Networking Concepts has a DHCP lesson that goes further. |
| 2 | Overview, description | It’s like arriving at a hotel. You don’t pick your own room: you ask at the desk, they offer one, you say yes, and they give you the key for a set number of nights. Here your laptop joins your home Wi-Fi, and your router is the desk. | The address comes with other settings the device needs: the subnet mask, the router’s address and the DNS server’s. The time it can keep the address is called the lease, and it asks to renew the lease before it ends. Here your laptop joins your home Wi-Fi and gets its address from the router. |
| 3 | Overview, quick fact | the router’s and resolver’s addresses | the router’s and DNS server’s addresses |
| 4 | Step 1, line under the title | No address yet | The laptop has no IP address yet |
| 5 | Step 1, narrative | You open your laptop and it joins the Wi-Fi. It’s connected, but it can’t talk to anyone yet: it has no **IP address**, and it doesn’t know where the router or the DNS resolver are. The laptop is the **client** here, and it needs a **DHCP server** to give it all of that. In a home, the server is the router. | You open your laptop and it joins the Wi-Fi. It’s connected, but it has no **IP address** yet, the address that messages to it are sent to. It doesn’t know the router’s address or the DNS server’s either. The laptop is the **client** here, the device asking for an address. What it needs is a **DHCP server**, which hands out addresses and those settings. In a home, the server is the router. |
| 6 | Step 1, line on the map | On the Wi-Fi, can’t talk yet | On the Wi-Fi, no address yet |
| 7 | Step 2, line under the title | Shout for one | Broadcast a request for an address |
| 8 | Step 2, narrative | The laptop doesn’t know who hands out addresses, so it calls out to the whole network at once: “I’m new here. Can anyone give me an address?” A message to everyone is a **broadcast**, and this one is a **DHCP Discover**. Every device on the network hears it, but only a DHCP server will answer. | The laptop doesn’t know the DHCP server’s address, so it can’t send its request to the server alone. Instead it sends a **broadcast**, a message to every device on the network at once. This one is a **DHCP Discover**, and it asks for an IP address. Every device on the network receives it, but only a DHCP server will answer. |
| 9 | Step 2, quick fact | everyone: 255.255.255.255, port 67 | every device: 255.255.255.255, port 67 |
| 10 | Step 2, log line | Everyone: I’m new here. Can anyone give me an address? | Broadcasts a request for an IP address. |
| 11 | Step 3, line under the title | The router offers | The router offers an address |
| 12 | Step 3, narrative | The router hears it and picks a free address from its pool: 192.168.1.100. It answers with a **DHCP Offer**: “You can have 192.168.1.100. I’m your router, at 192.168.1.1, and for names, ask 192.0.2.53.” Nothing is final yet. It’s an offer, and the router holds the address for a moment while the laptop decides. | The router is the DHCP server here. It picks a free address, 192.168.1.100, from its **pool**, the set of addresses it lends from. It answers with a **DHCP Offer** for that address, which also gives the router’s address, 192.168.1.1, and the DNS server’s, 192.0.2.53. Nothing is final yet: the router holds the address while the laptop decides. |
| 13 | Step 3, log line | You can have 192.168.1.100. I’m your router, and ask 192.0.2.53 for names. | Offers 192.168.1.100 and the network’s settings. |
| 14 | Step 4, line under the title | Say yes, out loud | Accept the offer, by broadcast |
| 15 | Step 4, narrative | The laptop answers: “Yes please, I’ll take 192.168.1.100 from 192.168.1.1.” It says it to everyone, as a broadcast again. That way, if any other server made an offer, it hears that its offer wasn’t taken and can give that address to someone else. This is the **DHCP Request**. | The laptop accepts the offer with a **DHCP Request**, which names the address it wants, 192.168.1.100, and the server it chose, 192.168.1.1. The Request is a broadcast too. That way, any other server that made an offer learns that it wasn’t taken, and can give that address to someone else. |
| 16 | Step 4, quick fact | everyone, port 67 | every device, port 67 |
| 17 | Step 4, log line | Everyone: I’ll take 192.168.1.100, from 192.168.1.1. | Broadcasts that it takes this router’s offer. |
| 18 | Step 5, line under the title | It’s yours | The router confirms the address |
| 19 | Step 5, narrative | The router confirms with a **DHCP Acknowledge**: “It’s yours for 24 hours.” The laptop sets itself up with the address, the mask, the router and the DNS resolver, and it’s on the network. The 24 hours is the **lease**: the address is lent, not given. | The router confirms with a **DHCP Acknowledge**, and only now does the laptop use the address. It sets itself up with the address, the mask, the router and the DNS server, and it’s on the network. The address is lent for 24 hours, a time called the **lease**. Because it’s lent and not given, the addresses of devices that leave can be used again. |
| 20 | Step 5, log line | It’s yours for 24 hours. | Confirms the address for 24 hours. |
| 21 | Step 6, line under the title | Ask to keep it | Ask to keep the address |
| 22 | Step 6, narrative | Halfway through the lease, after 12 hours, the laptop asks to keep its address. This time it knows exactly who to ask, so it doesn’t shout: it asks the router directly. The router says yes, and the 24 hours start again. As long as the laptop stays on the network, its address doesn’t change. That’s **lease renewal**. | Halfway through the lease, after 12 hours, the laptop asks to keep its address. This time it knows the server’s address, so it doesn’t broadcast: it asks the router directly. The router confirms, and the 24 hours start again. As long as the laptop stays on the network, its address doesn’t change. That’s **lease renewal**. |
| 23 | Step 6, Go deeper | A device leaving politely sends a DHCPRELEASE. | A device that no longer needs its address can send a DHCPRELEASE to give it up. |
| 24 | Step 6, quick fact | ask anyone, at 7/8 of the lease | ask any server, at 7/8 of the lease |
| 25 | Step 6, log line | Can I keep 192.168.1.100? | Asks to keep 192.168.1.100. |
| 26 | Step 6, log line | Yes. Another 24 hours. | Renews the lease for another 24 hours. |
| 27 | Learn, lead | Four messages took the laptop from a stranger to a member of the network, and two more keep it there. | Four messages gave the laptop its address and settings, and two more renew the lease. |
| 28 | Learn, term “Broadcast” | A message to everyone on the network | A message to every device on the network at once |
| 29 | Learn, term “Discover” | “Can anyone give me an address?” | The client’s broadcast asking for an address |
| 30 | Learn, term “Offer” | “You can have this one” | The server’s answer, with an address the client can take |
| 31 | Learn, term “Request” | “Yes please, I’ll take it” | The client’s message accepting an offer, or asking to keep its address |
| 32 | Learn, term “Acknowledge” | “It’s yours” | The server’s confirmation that the client can use the address |
| 33 | Learn, term “IP address” | The laptop’s own number on the network, so messages can find it | The laptop’s own address on the network, where messages to it are sent |
| 34 | Learn, why | Without DHCP, someone would have to type an address, mask, router and resolver into every phone, laptop and TV, and make sure no two clashed. | Without DHCP, someone would have to type an address, mask, router and DNS server into every phone, laptop and TV, and make sure no two clashed. |
| 35 | Learn, facts | a client has no address to talk from and doesn’t know the server, so it calls out from 0.0.0.0 to 255.255.255.255, everyone on its network | a client has no address to send from and doesn’t know the server, so it broadcasts from 0.0.0.0 to 255.255.255.255, every device on its network |
| 36 | Practice, feedback | Right. With no address and no server to ask, it calls out to everyone. | Right. With no address and no server to ask, it broadcasts to every device. |
| 37 | Practice, feedback | Not quite. It broadcasts because it has nobody to address yet. | Not quite. It broadcasts because it doesn’t know the server’s address yet. |
| 38 | Practice, answer | To tell everyone its new address. | To tell every device its new address. |

## ICMP (50 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Subtitle | Network check-ups | Network tests and errors |
| 2 | Summary | ICMP is how the network reports problems and answers check-ups. Ping uses it to ask “are you there?”, and traceroute uses it to find every router on the way. | ICMP carries a network’s test and error messages. Routers use it to tell a sender that a packet couldn’t be delivered. Ping uses it to check that a computer can be reached, and traceroute uses it to find the routers on the way. |
| 3 | Overview, description | It’s like a doctor’s check-up for the network. Ping taps on a door and times how long the answer takes. Traceroute walks the corridor, knocking on every door on the way. And when a packet can’t be delivered, ICMP is how the network can send back a note to say why. Here you check the way from your laptop to example.net. | The two tools help when a site is slow or doesn’t answer. Ping shows whether it can be reached and how long the round trip takes. Traceroute shows which routers the packets pass through. Here you test the way from your laptop to example.net, then ping an address where there is no computer. |
| 4 | Overview, quick fact | tests and error notes | tests and error messages |
| 5 | Overview, quick fact | none: it rides on IP | none: it runs directly on IP |
| 6 | Step 1, line under the title | Are you there? | Check that example.net can be reached |
| 7 | Step 1, narrative | You want to know if example.net can be reached, so you type ping example.net in a terminal. Ping sends a tiny message that only says “are you there?” It isn’t asking for a page. It’s a check-up, an **ICMP echo request**. ICMP is the network’s own messaging system, for tests and for reporting problems. | You want to know whether example.net can be reached, so you type ping example.net in a terminal. Ping sends an **ICMP echo request**, a message that asks a device to reply. It isn’t asking for a page, only testing whether an answer comes back. ICMP carries a network’s test and error messages. |
| 8 | Step 1, quick fact | none: ICMP rides on IP | none: it runs directly on IP |
| 9 | Step 1, log line | Are you there? | Asks example.net for a reply. |
| 10 | Step 2, line under the title | Yes, and how long it took | The reply shows how long the round trip took |
| 11 | Step 2, narrative | example.net answers straight back with an **echo reply**: “Yes, I’m here,” carrying back the same data it was sent. Ping times the round trip: 31 milliseconds there and back. That time is the **latency**. A few pings in a row also show whether any go missing, which is **packet loss**. | example.net answers with an **echo reply**, which carries back the same data it was sent. Ping measures how long that took. The time a message and its reply take, there and back, is the **latency**: here, 31 milliseconds. If you send several pings and some never come back, that is **packet loss**. |
| 12 | Step 2, log line | Yes, I’m here. | Replies, and sends the same data back. |
| 13 | Step 3, line under the title | Stop after one hop | Traceroute finds the first router |
| 14 | Step 3, narrative | Ping says the server is there, but not how the packets get there. For that there’s **traceroute**, and it uses a trick with the **TTL**, the hop counter on every packet. It sends a probe with a TTL of just 1. The first router takes 1 off, reaches 0, and has to drop it. Routers are polite about it: they send back a note, “**time exceeded**”, from their own address. Now we know hop 1: your router. | Ping says whether the server can be reached, but not which way the packets go. **Traceroute**, the tool that lists the routers on the way, shows that. It uses the **TTL**, a hop counter on every packet: each router takes 1 off, and at 0 the packet is dropped. Traceroute sends a **probe**, a test message, with a TTL of 1. Your router has to drop it, and sends back a **time exceeded** message from its own address. That identifies hop 1. |
| 15 | Step 3, log line | To example.net, with a TTL of 1. | Sends a probe to example.net with a TTL of 1. |
| 16 | Step 3, log line | Your TTL ran out here, at 192.168.1.1. | Drops the probe and reports that its TTL ran out. |
| 17 | Step 4, line under the title | Stop after two | A TTL of 2 finds the second router |
| 18 | Step 4, narrative | Next probe: TTL 2. Your router takes 1 off and passes it on. The next router, your provider’s, takes off the last one and sends back its own time exceeded note. Hop 2 found. Each probe gets one router further than the last. | The next probe has a TTL of 2. Your router takes 1 off and passes it on. The next router, your provider’s, takes off the last one, drops the probe and sends back its own time exceeded message. That identifies hop 2. Each probe gets one router further than the last. |
| 19 | Step 4, Go deeper | Each time is a round trip to that hop: a rough idea of the delay. | Each time is the round-trip delay to that hop. |
| 20 | Step 4, Go deeper | A router set not to send ICMP shows as * * * in traceroute, but the hops after it still appear. | A router set not to send time exceeded messages shows as * * * in traceroute. |
| 21 | Step 4, log line | To example.net, with a TTL of 2. | Sends a probe to example.net with a TTL of 2. |
| 22 | Step 4, log line | Your TTL ran out here, at 198.51.100.1. | Drops the probe and reports that its TTL ran out. |
| 23 | Step 5, line under the title | Every router on the way | Find the other routers, up to example.net |
| 24 | Step 5, narrative | Traceroute keeps going: TTL 3, TTL 4, each probe stopping one router further along. The TTL 5 probe has hops to spare, so it reaches example.net itself, which answers with an echo reply instead. That’s the whole path, router by router, with how long each took. When a site is slow, its times give a rough idea of the delay on the way. | Traceroute keeps going with a TTL of 3, then 4, each probe stopping one router further along. A TTL of 5 is enough to reach example.net itself, which answers with an echo reply instead. That’s the whole path, router by router, with how long each one took to answer. When a site is slow, those times help you find where the trouble is. |
| 25 | Step 5, log line | To example.net, with a TTL of 3. | Sends a probe to example.net with a TTL of 3. |
| 26 | Step 5, log line | Your TTL ran out here, at 198.51.100.129. | Drops the probe and reports that its TTL ran out. |
| 27 | Step 5, log line | To example.net, with a TTL of 4. | Sends a probe to example.net with a TTL of 4. |
| 28 | Step 5, log line | Your TTL ran out here, at 203.0.113.1. | Drops the probe and reports that its TTL ran out. |
| 29 | Step 5, log line | To example.net, with a TTL of 5. | Sends a probe to example.net with a TTL of 5. |
| 30 | Step 5, log line | Yes, I’m here: you’ve reached example.net. | Replies: the probe has reached example.net. |
| 31 | Step 6, line under the title | Nobody’s listening | A router reports that an address can’t be reached |
| 32 | Step 6, narrative | Last, you ping an address where nothing exists: 203.0.113.99. The packet gets as far as the router in front of that network, which looks for the machine, can’t find it, and sends back a **destination unreachable** note. That’s ICMP’s other job: when something goes wrong, the network can tell the sender, though some packets are still lost without a note. | Last, you ping 203.0.113.99, an address where there is no computer. The request gets as far as the router in front of that network, which looks for the computer, gets no answer, and sends back a **destination unreachable** message. That’s ICMP’s other job: telling a sender that a packet can’t be delivered. Some packets are still lost without an error message. |
| 33 | Step 6, Go deeper | Firewalls often block ICMP, but blocking type 3 code 4 breaks path MTU discovery. | Firewalls can block ICMP, but blocking type 3 code 4 breaks path MTU discovery. |
| 34 | Step 6, quick fact | 203.0.113.99, nobody there | 203.0.113.99, no computer there |
| 35 | Step 6, log line | To 203.0.113.99. Is anyone there? | Asks 203.0.113.99 for a reply. |
| 36 | Step 6, log line | Nobody is at 203.0.113.99. I can’t deliver this. | Reports that 203.0.113.99 can’t be reached. |
| 37 | Learn, lead | ICMP is how the network talks about itself: “are you there?”, “yes”, “your packet ran out of hops here”, “I can’t deliver this”. | ICMP carries a network’s test and error messages. |
| 38 | Learn, lead | When something goes wrong, the network can tell the sender, though some packets are still lost without a note. | Routers use it to tell a sender that a packet couldn’t be delivered, though some packets are still lost without an error message. |
| 39 | Learn, term “Echo request” | “Are you there?” | A message that asks a device to reply |
| 40 | Learn, term “Echo reply” | “Yes, I’m here” | The answer to an echo request, with the same data |
| 41 | Learn, term “Ping” | The tool that sends those | The tool that sends echo requests and times the replies |
| 42 | Learn, term “Latency (round-trip time)” | How long there and back | The time a message and its reply take, there and back |
| 43 | Learn, term “Time exceeded” | “Your packet ran out of hops here” | A router’s message that a packet’s TTL ran out |
| 44 | Learn, term “Traceroute” | Listing every router on the way | The tool that lists the routers on the way |
| 45 | Learn, term “Destination unreachable” | “I can’t deliver this” | A message that a packet can’t be delivered |
| 46 | Learn, why | When something on the network fails, you need to find where. Ping answers “can I reach it, and how fast?”, traceroute answers “which way, and where does it slow down?”, and the error notes tell senders why a packet didn’t arrive. | When a site is slow or doesn’t answer, you need to find where the trouble is. Ping shows whether it can be reached and how long the round trip takes. Traceroute shows which routers the packets pass through and how long each one takes to answer. ICMP’s error messages tell a sender why a packet didn’t arrive. |
| 47 | Learn, Go deeper | Because it can be used to map a network, many firewalls limit it. | ICMP can be used to map a network, and firewalls can limit it. |
| 48 | Learn, fact’s label | Rides on | Runs on |
| 49 | Practice, feedback | Right. Each time exceeded note comes from the next router along. | Right. Each probe’s TTL runs out one router further along, and that router sends back a time exceeded message. |
| 50 | Practice, feedback | Not quite. Traceroute learns each router from the time exceeded note it sends back when a probe’s TTL runs out there. | Not quite. Traceroute learns each router from the time exceeded message it sends back when a probe’s TTL runs out there. |

## FTP (65 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Table, line under its title | FTP has no seal | FTP encrypts nothing |
| 2 | Summary | FTP is one of the oldest internet protocols, made for moving files between computers. It uses two lines, one for commands and one for the file, and it sends everything as plain text, passwords included. | FTP moves files between computers. It is one of the oldest internet protocols, and it uses separate connections: one for commands and another for each file. It encrypts none of them, so anyone on the way can read the files and the password. SFTP and FTPS do the same job with encryption. |
| 3 | Scene title | One line for commands, another for the file | One connection for commands, another for the file |
| 4 | Overview, description | It’s like phoning a warehouse to arrange a delivery. You talk on the phone, “I’m sending a box, which door?”, and the box goes in through a separate loading door. FTP works the same way: one connection for talking and another for each file. Here you upload report.pdf to files.example.net. | The commands are short lines of text, and the server answers with three-digit codes. Here a file app on your laptop logs in to files.example.net and uploads report.pdf. The table shows what someone on the way could read. |
| 5 | Overview, quick fact | passive (usual) and active | passive (recommended) and active |
| 6 | Step 1, line under the title | Open the command line | Connect to port 21 on the file server |
| 7 | Step 1, narrative | Your file app connects to the file server on **port 21**. After the usual TCP hello, the server greets you: “220, ready.” This first connection is the **control connection**. Commands and replies travel on it as short lines of plain text, but no files ever do. | Your file app connects to the file server on **port 21**; a port number says which program the data is for. TCP opens the connection with three short messages, SYN, SYN-ACK and ACK, known as the TCP handshake. The server then greets you with 220, the code for ready. This first connection is the **control connection**: it carries your commands and the server’s replies, as short lines of **plain text**, which means not encrypted. Files never cross it. |
| 8 | Step 1, log line | Hello, can we talk? | Asks to open a connection. |
| 9 | Step 1, log line | Yes, I hear you. | Accepts the connection. |
| 10 | Step 1, log line | Connected. | Confirms. The connection is open. |
| 11 | Step 1, log line | 220: files.example.net, ready. | Says it is ready for commands. |
| 12 | Step 2, line under the title | Log in, in plain sight | The user name and password are not encrypted |
| 13 | Step 2, narrative | Your app logs in: **USER** alex, then **PASS** and the password. The server replies 230, you’re in. The trouble is that FTP has no seal. Your name and password cross the network as **plain text**, readable by anyone on the way. Look at the table under the map. | To log in, your app sends **USER** alex, then **PASS** and the password, and the server’s reply, 230, says you’re logged in. Encrypted data is readable only by the two ends, but FTP encrypts none of this. Your name and password cross the network as plain text, so anyone on the way can read them. The table under the map shows what they would see. |
| 14 | Step 2, quick fact’s label | Sealed? | Encrypted? |
| 15 | Step 2, log line | USER alex. | Sends the user name, alex, not encrypted. |
| 16 | Step 2, log line | 331: OK, now your password. | Asks for the password. |
| 17 | Step 2, log line | PASS sunflower7. In plain text, for anyone on the way to read. | Sends the password, not encrypted. |
| 18 | Step 2, log line | 230: you’re logged in. | Accepts the login. |
| 19 | Step 2, laptop’s status | Logged in, not sealed | Logged in, not encrypted |
| 20 | Step 3, line under the title | “Connect to me here” | The server says where to connect for the file |
| 21 | Step 3, narrative | Files don’t travel on the command line: each one gets a line of its own. Your app sends **PASV**: “passive mode, please. Tell me where to connect for the data.” The server answers with an address and a port: 203.0.113.21, port 50000. That’s **passive mode**. The laptop makes the second connection itself, which works through home routers. | A file doesn’t cross the control connection. It gets a **data connection**, a separate connection of its own. Home routers and firewalls usually block a connection coming in, so your app opens this one too. It sends **PASV** to ask for **passive mode**, where the server waits for the connection and says where to make it. Here the answer is 203.0.113.21, port 50000. |
| 22 | Step 3, log line | Passive mode, please. Where do I connect for the data? | Asks where to connect for the file. |
| 23 | Step 3, log line | 227: connect to me at 203.0.113.21, port 50000. | Gives its own address and port 50000. |
| 24 | Step 4, line under the title | A second line for the file | Open a second connection for the file |
| 25 | Step 4, narrative | The laptop opens a second TCP connection, this time to port 50000: the **data connection**. Now there are two lines between you and the server, one for talking and one for the file. Then, on the command line, your app says **STOR report.pdf**, store this file, and the server answers 150: ready, send it. | Your app opens a second TCP connection, this time to port 50000: the data connection. Now two connections are open, one for commands and one for the file. Then, on the control connection, your app sends **STOR report.pdf**, which asks the server to store a file under that name. The server answers 150: it is ready for the file. |
| 26 | Step 4, quick fact’s label | Data line | Data connection |
| 27 | Step 4, quick fact’s label | Lines open | Connections open |
| 28 | Step 4, log line | Hello, can we talk? | Asks to open a second connection. |
| 29 | Step 4, log line | Connected. | Confirms. The data connection is open. |
| 30 | Step 4, laptop’s status | Two lines open | Two connections open |
| 31 | Step 4, log line | STOR report.pdf: here comes a file. | Asks to store a file named report.pdf. |
| 32 | Step 4, log line | 150: OK, send it on the data line. | Says it is ready for the file. |
| 33 | Step 5, line under the title | The file comes across | Send the file, then close its connection |
| 34 | Step 5, narrative | The file goes over the data connection: 2.4 MB, in many TCP pieces, shown on the map as one tag. When the last byte is sent, the laptop closes the data connection, and that closing is how the server knows the file is complete. On the command line the server confirms: “226, transfer complete.” Like the password, the whole file crossed as readable data. | The file crosses the data connection: 2.4 MB, in many TCP pieces, shown on the map as one tag. When the last byte is sent, your app closes that connection, which is how the server knows the file is complete. The control connection has stayed open, and the server confirms on it: 226, transfer complete. Like the password, the whole file crossed unencrypted. |
| 35 | Step 5, log line | report.pdf, all 2.4 MB of it, on the data line. | Sends report.pdf over the data connection. |
| 36 | Step 5, log line | That’s everything: closing the data line. | Closes the data connection: the file is complete. |
| 37 | Step 5, log line | 226: transfer complete. | Confirms that the transfer is complete. |
| 38 | Step 6, line under the title | Hang up | End the session |
| 39 | Step 6, narrative | Your app says **QUIT**, the server replies 221, goodbye, and the control connection closes too. A safer choice today is **SFTP**, which does the same job inside a sealed SSH connection. Where FTP is still used, the advice is to switch to FTPS or SFTP, so nothing crosses in plain text. | The upload is done, so your app sends **QUIT**. The server replies 221 and closes the control connection. Where FTP is still used, the advice is to switch to **SFTP** or **FTPS**, which do the same job with encryption. SFTP transfers files over an encrypted SSH connection, and FTPS is FTP with TLS encryption added. |
| 40 | Step 6, Go deeper | TFTP (UDP 69) is a tiny protocol of its own, with no login, used to load software onto devices over the network. | TFTP (UDP 69) is a small protocol of its own, with no login, used to load software onto devices over the network. |
| 41 | Step 6, quick fact’s label | Cousin | Related |
| 42 | Step 6, log line | Goodbye. | Asks to end the session. |
| 43 | Step 6, log line | 221: goodbye. | Closes the control connection. |
| 44 | Learn, lead | FTP talks on one line and moves files on another, and everything on both, the password included, is plain text. | FTP moves files between computers over separate connections: one carries the commands, short lines of text, and each file gets another. It encrypts none of them, so anyone on the way can read the files and the password. |
| 45 | Learn, term “Control connection” | The line for commands and replies | The connection for commands and replies |
| 46 | Learn, term “Port 21” | The door for commands | The port on the server that commands are sent to |
| 47 | Learn, term “USER, PASS” | Log in | The commands that send your user name and password |
| 48 | Learn, term “Passive mode (PASV)” | “Tell me where to connect for the data” | The client asks the server where to connect for the data |
| 49 | Learn, term “Data connection” | The separate line for a file | The separate connection for a file |
| 50 | Learn, term “SFTP” | File transfer inside a sealed SSH connection | File transfer over an encrypted SSH connection |
| 51 | Learn, pattern | Every FTP transfer goes this way: commands on one line, the file on a second. | The order in passive mode. Every FTP transfer uses two connections: one for commands, a second for the file. |
| 52 | Learn, why | It’s worth knowing for two reasons: its two-line design, and as the classic lesson in why plain text and passwords don’t mix. | It’s worth knowing for two reasons: it uses separate connections for commands and files, and it shows the risk of sending a password unencrypted. |
| 53 | Learn, facts | 21 control, 20 active data, a high port for passive | 21 control, 20 active data, a port the server picks for passive |
| 54 | Learn, facts | 220, 331, 230, 227, 150, 226, 221; in 227 the port is the fifth number × 256 + the sixth | the server answers with three-digit codes, such as 220, 331, 230, 227, 150, 226, 221; 227 gives the server’s address and a port, the fifth number × 256 + the sixth |
| 55 | Learn, facts | no | no: encrypted data is readable only by the two ends, and FTP’s is not |
| 56 | Learn, facts | SFTP (22), FTPS (21 with AUTH TLS, or 990) | SFTP or FTPS do the same job with encryption: SFTP (22), or FTPS, which is FTP with TLS (21 with AUTH TLS, or 990) |
| 57 | Learn, facts | TCP, inside IP: each connection opens with a handshake of three messages (SYN, SYN-ACK, ACK), carries the data in pieces, and closes with FIN | TCP, inside IP: each connection, an agreed two-way path for data between two computers, opens with three short messages, SYN, SYN-ACK and ACK, known as the TCP handshake, carries the data in pieces, and closes with FIN; a port number says which program the data is for |
| 58 | Learn, facts | passive (usual): the client opens the data connection, which gets through home routers; active: the server connects back from port 20, often blocked | passive (recommended): the server waits and the client opens the data connection, because home routers and firewalls usually block a connection coming in; active: the server connects back from port 20, often blocked |
| 59 | Learn, facts | gets a data connection of its own, and the sender closes it to mark the end of the file | gets a data connection of its own, while the control connection stays open; the sender closes the data connection to mark the end of the file |
| 60 | Learn, facts | TFTP: a tiny separate protocol on UDP port 69, with no login | TFTP: a small separate protocol on UDP port 69, with no login |
| 61 | Practice, feedback | Not quite. The second one isn’t a spare. It carries the file, while the first carries the commands. | Not quite. The second one isn’t a backup. It carries the file, while the first carries the commands. |
| 62 | Practice, answer | Commands go on one line and each file on another. | Commands go on one connection and each file on another. |
| 63 | Practice, feedback | Right. The control connection talks; the data connection carries the file. | Right. The control connection carries the commands; the data connection carries the file. |
| 64 | Practice, feedback | Not quite. Neither FTP line is encrypted. | Not quite. Neither FTP connection is encrypted. |
| 65 | Practice, feedback | Not quite. With no seal, they can read everything, the password included. | Not quite. FTP isn’t encrypted, so they can read everything, the password included. |

## The glossary

A group takes in the wording of the lesson terms it is tied to, so three were checked again: Leases (52 of 53, then a re-check), Pilot (47 of 48, then a re-check) and Transport (a re-check). All three pass. Two sentences changed:

| Entry | Before | After | Why |
|---|---|---|---|
| MAC address | Most come with one set by the maker that is unique worldwide, but a device can use a random one instead, for privacy. | Most devices come with one set by the maker, meant to be unique worldwide, but can use a random one instead, for privacy. | Only one source said the maker sets it. IEEE's guide and FAQ and Cisco's page now back it, and IEEE says "intended to be". |
| Destination unreachable | … the destination itself sends it when nothing there is using the protocol or port the packet was for. | … the destination itself can send it when nothing there is using the packet’s protocol, or the UDP port it was for. | A closed TCP port normally answers with a TCP reset, not with this message. |

## What it cost

Tokens, measured from the agents' transcripts with `scripts/team/tokens.py` (growth).

| | Author | Fact-checks | Total |
|---|---|---|---|
| DHCP | 155,365 | 213,126 (117 of 118) and 46,173 (re-check, pass) | 414,664 |
| ICMP | 157,184 | 204,734 (117 of 118) and 53,725 (re-check, pass) | 415,643 |
| FTP | 196,961 | 185,224 (121 of 122) and 63,147 (re-check, pass) | 445,332 |
| Glossary: Leases | none | 148,328 (52 of 53) and 75,198 (re-check, pass) | 223,526 |
| Glossary: Pilot | none | 134,678 (47 of 48) and 58,331 (re-check, pass) | 193,009 |
| Glossary: Transport | none | 66,885 (re-check, pass) | 66,885 |
| The orchestrator | | | about 300,000 |
| **All of batch 5** | | | **about 2.1 million** |

The estimate the owner saw was 1.6 to 2.8 million. Every full check missed by one item, and each miss was real: a badge the changed rule no longer allows, a sentence that held for only one of FTP's two modes, and two glossary faults older than this work.

How the Internet Works is finished: 14 lessons for about 10.7 million tokens, the audit included (1.51, 3.56, 1.55, 2.0 and 2.1).

## Revised estimate for the rest

Each lesson at 0.35 to 0.6 million, about 0.12 million a lesson for the orchestrator, and 0.06 to 0.23 million for each glossary group.

| Batch | Lessons | Glossary groups | Revised |
|---|---|---|---|
| 6. Networking, traffic | Firewalls, VPN, Proxies, TCP/UDP | 1 or 2 | 2.0 to 3.4 M |
| 7. Networking, addresses | Ports, ARP, Subnetting, OSI Model | 3 or 4 | 2.1 to 3.6 M |
| 8. Touch-ups | NAT, Switch, MAC Address, Packets, Load Balancers | none | 1.2 to 2.2 M |
| **Everything left** | 13 | | **5.3 to 9.2 M** |
