# Networking's DHCP in the new voice: every changed sentence

One lesson of the voice rewrite (`docs/voice.md`, direction 2.159), moved ahead of batch 7 by the owner on 2026-12-25 ("Yes, rewrite Networking's DHCP now"). It has passed its fact-check: 89 of 92 items, and the other three on a re-check after their fix. The table is made by a script from the two versions, so nothing is left out.

Step titles, step order, the drawing, the tags, times and addresses, and which practice answer is right are unchanged.

## Look at these first

1. **The OSI badge changed: it spanned layers, and is now layer 7,** as in What is DHCP. The two lessons agree again.
2. **The front desk, the hotel room and all the shouting are gone.** The laptop broadcasts, and no device speaks a line.
3. **The log's Info column changed too.** It gave the devices lines ("can anyone give me an address?"), so it now says what each message is.
4. **The Overview now says what happens when no server answers:** the device may give itself an address that starts with 169.254. The fact was in Learn already.
5. **An old mistake is fixed.** A renewal does not move the expiry forward by a full lease: it starts the lease again, so at the halfway point the end moves by half.
6. **"Never" and "only" are gone where the source is less certain:** the list keeps two of the server's clients from using the same address at once, and the router "offers a free address".

## DHCP (59 changes)

The OSI badge also changed, from spanning layers to layer 7.

| # | Where | Before | After |
|---|---|---|---|
| 1 | Step 4, log line for the lease table | The router writes down that 192.168.1.100 belongs to the laptop for 24 hours. | The router records that 192.168.1.100 is lent to the laptop for 24 hours. |
| 2 | Step 5, log line for the lease table | The router moves the expiry forward by a full lease. | The router starts the 24-hour lease again. |
| 3 | Summary | Watch a laptop join a Wi-Fi network and get an address, plus the other settings it needs to go online, from the router in four short messages. | Watch a laptop join a Wi-Fi network and get its IP address, plus the other settings it needs, from the router in four short messages. |
| 4 | Overview, hook | When you join a Wi-Fi network, your device needs an address so messages can find it, like a room number in a hotel. You don’t make one up. You ask the front desk, and they hand you a free one. DHCP is that front desk. It’s why you never type an address in yourself. | When a device joins a network, it needs an IP address so that messages can reach it. DHCP gives it one automatically: the device asks, and a DHCP server lends it a free address. In a home, that server is usually the Wi-Fi router. Without DHCP you would type an address into every device yourself, and two devices could end up with the same one. |
| 5 | Overview, description | DHCP hands each new device the few things it needs to start talking on a network. Your router usually does this job. It lends addresses out for a while, and keeps a list of who has which one. | The server sends more than an address. The device also gets the subnet mask, the default gateway (the router) and the DNS server. The address is lent for a set time, called a lease, and the server keeps a list of which device has which address. If no server answers, the device may give itself an address that starts with 169.254, which works only on its local network. |
| 6 | Step 1, line under the title | The laptop asks: is anyone there? | The laptop asks the whole network for an address |
| 7 | Step 1, narrative | Your laptop just joined the Wi-Fi, but it has no address yet. It doesn’t know who to ask, so it shouts to everyone on the network at once: “Can anyone give me an address?” That shout is called a **Discover**. Every device hears it. The phone hears it too, but it isn’t the one that hands out addresses, so it ignores it. | Your laptop has joined the Wi-Fi, but it has no IP address yet. It is the client, the device asking for one, and it needs a DHCP server, which lends out addresses. It doesn’t know which device that is, so it sends a **broadcast**, a message to every device on the network at once. This one is the **Discover**. The phone receives it too, but only a DHCP server will answer. |
| 8 | Step 1, Go deeper | The shout is a broadcast to 255.255.255.255, sent from 0.0.0.0 (“I have no address yet”) to UDP port 67, where DHCP servers listen. | It is a broadcast to 255.255.255.255, sent from 0.0.0.0, the source used before the laptop has an address, to UDP port 67, where DHCP servers listen. |
| 9 | Step 1, quick fact | ff:ff:ff:ff:ff:ff (everyone) | ff:ff:ff:ff:ff:ff (every device) |
| 10 | Step 1, packet’s info | DHCP Discover: can anyone give me an address? | DHCP Discover: asks for an address |
| 11 | Step 1, log line in plain words | The laptop shouts to everyone: can anyone give me an address? | The laptop broadcasts a request for an address. |
| 12 | Step 2, narrative | The router is the one that hands out addresses. It hears the shout, picks a free address, 192.168.1.100, and offers it to the laptop. With it come a few other settings the laptop will need, and a time limit: it can keep the address for 24 hours. That’s the **Offer**. | The router is the DHCP server here. It receives the Discover, picks a free address, 192.168.1.100, and offers it to the laptop. With it come other settings the laptop needs: the subnet mask, the default gateway (the router) and the DNS server. The address is lent for a set time, a **lease**, here 24 hours. This is the **Offer**. |
| 13 | Step 2, packet’s info | DHCP Offer: you can have 192.168.1.100 for 24 hours | DHCP Offer: 192.168.1.100 for 24 hours |
| 14 | Step 2, log line in plain words | The router offers 192.168.1.100, plus the other settings the laptop needs, for 24 hours. | The router offers 192.168.1.100 and other settings. |
| 15 | Step 3, line under the title | The laptop says yes, please | Accept the offer, by broadcast |
| 16 | Step 3, narrative | The laptop answers: “Yes, I’ll take 192.168.1.100.” It still shouts this to everyone, not just the router. That’s on purpose: if a second router had offered an address too, it now knows it wasn’t picked. This answer is called a **Request**. | The laptop accepts the offer with a **Request** for 192.168.1.100, which names the router as the server it chose. The Request is a broadcast too, not a message to the router alone. That way, any other DHCP server that made an offer learns it wasn’t picked, and takes its offer back. |
| 17 | Step 3, packet’s info | DHCP Request: I’ll take 192.168.1.100, please | DHCP Request: 192.168.1.100 from 192.168.1.1 |
| 18 | Step 3, log line in plain words | The laptop says yes: I’ll take 192.168.1.100 from 192.168.1.1. | The laptop broadcasts that it takes this offer. |
| 19 | Step 4, line under the title | The router says: it’s yours | The router confirms the address |
| 20 | Step 4, narrative | The router confirms: “192.168.1.100 is yours for 24 hours.” It also writes it down in its lease table, a list of which device has which address. That list is how two devices never end up with the same address. Now the laptop can go online. These four messages are often called DORA: Discover, Offer, Request, **Acknowledge**. | The router confirms with an **Acknowledge**: the laptop can use 192.168.1.100 for 24 hours. The router records this in its **lease table**, the server’s list of which device has which address, so that two devices aren’t given the same one. Only now does the laptop use the address and the other settings. These four messages are often called DORA: Discover, Offer, Request, Acknowledge. |
| 21 | Step 4, packet’s info | DHCP Acknowledge: 192.168.1.100 is yours | DHCP Acknowledge: 192.168.1.100 for 24 hours |
| 22 | Step 4, log line in plain words | The router confirms: 192.168.1.100 is the laptop’s for 24 hours. | The router confirms the address for 24 hours. |
| 23 | Step 5, line under the title | Halfway through, ask to keep it | Ask to keep the address, halfway through the lease |
| 24 | Step 5, narrative | The address is only borrowed, like a hotel room. Halfway through the 24 hours, the laptop asks the router directly: “Can I keep my address a bit longer?” The router says yes, and the clock starts again. No shouting this time: the laptop knows exactly who to ask. This is called a **Renew**. | The address is only lent, so the laptop has to ask to keep it. Halfway through the 24 hours, it sends a Request straight to the router, and the router’s Acknowledge starts the lease again. It isn’t a broadcast, because the laptop now knows its server’s address. This is called a **Renew**. |
| 25 | Step 5, Go deeper | Renewal happens at half the lease, 43,200 seconds here. If the router stays silent, the laptop asks any server at 87.5% of the lease, and if the lease runs out it starts again with a Discover. On Windows, ipconfig /renew does this on demand. | Renewal happens at half the lease, 43,200 seconds here. If the router doesn’t answer, the laptop asks any server at 87.5% of the lease, and if the lease runs out it starts again with a Discover. On Windows, ipconfig /renew does this on demand. |
| 26 | Step 5, packet’s info | DHCP Request: can I keep 192.168.1.100? | DHCP Request: renew 192.168.1.100 |
| 27 | Step 5, log line in plain words | Halfway through, the laptop asks the router directly: can I keep my address? | The laptop asks the router to keep its address. |
| 28 | Step 5, packet’s info | DHCP Acknowledge: yes, for another 24 hours | DHCP Acknowledge: 192.168.1.100 for 24 more hours |
| 29 | Step 5, log line in plain words | The router says yes, and the 24 hours start again. | The router renews the lease for 24 hours. |
| 30 | Learn, lead | Your laptop joined the Wi-Fi with no address. Four short messages later it had one, borrowed from the router for 24 hours. Here is what each part was, and what it’s called. | Your laptop joined the Wi-Fi with no address. Four messages later it had one, lent by the router for 24 hours. These are the terms for each part. |
| 31 | Learn, term “Broadcast” | Shouting to every device on the network at once, because you don’t know who to ask | A message to every device on the network at once |
| 32 | Learn, term “Discover” | Asking: can anyone give me an address? | The client’s broadcast asking for an address |
| 33 | Learn, term “Offer” | The router suggesting a free address, with a time limit | The server’s answer, with a free address and a time limit |
| 34 | Learn, term “Request” | Saying yes to that address, out loud, so every router knows | The client’s message accepting an offer, or asking to keep its address |
| 35 | Learn, term “Acknowledge (ACK)” | The router confirming the address is yours | The server’s confirmation that the client can use the address |
| 36 | Learn, term “Lease table” | The router’s list of which device has which address | The server’s list of which device has which address |
| 37 | Learn, term “Lease” | Borrowing an address for a set time | The set time an address is lent for |
| 38 | Learn, term “Renew” | Asking to keep it a while longer, halfway through | Asking to keep the address, halfway through the lease |
| 39 | Learn, term “IP address” | The laptop’s own number on the network, so messages can find it | The laptop’s own address on the network, where messages to it are sent |
| 40 | Learn, why | The router keeps the list, so that never happens. | DHCP does this automatically. The server keeps a list of which device has which address, so that no two of its clients use the same one at once. |
| 41 | Learn, Go deeper | Before it has an address, a device sends from 0.0.0.0 to 255.255.255.255, the address that means everyone on this network. | Before it has an address, a device sends from 0.0.0.0 to 255.255.255.255, the address that means every device on this network. |
| 42 | Learn, Go deeper | The client renews at half the lease, often called T1, with a Request sent straight to its server; the server’s ACK starts the lease again. | The client renews at half the lease, often called T1, with a Request sent straight to its server, whose address it knows, so it doesn’t broadcast; the server’s ACK starts the lease again. |
| 43 | Learn, Go deeper | If its own server stays silent, it asks any server at 87.5% of the lease, called T2. | If its own server doesn’t answer, it asks any server at 87.5% of the lease, called T2. |
| 44 | Learn, facts | from 0.0.0.0 to 255.255.255.255 | from 0.0.0.0 to 255.255.255.255: the client, the device asking for an address, doesn’t know the server yet |
| 45 | Learn, facts | the device may give itself a 169.254.x.x address, which only reaches its neighbours | the device may give itself an address that starts with 169.254, which works only on its local network |
| 46 | Learn, facts | every message names the laptop’s hardware address, so the server can tell clients apart and the laptop knows a reply is for it | the client’s messages and the server’s replies carry the laptop’s hardware address, so the server can tell clients apart and the laptop knows a reply is for it |
| 47 | Learn, facts | only a DHCP server; the other devices that hear a broadcast, like the phone, ignore it | only a DHCP server; the other devices that receive a broadcast, like the phone, don’t |
| 48 | Learn, facts | the broadcast goes to the hardware address ff:ff:ff:ff:ff:ff, which means everyone | the broadcast goes to the hardware address ff:ff:ff:ff:ff:ff, which means every device |
| 49 | Practice, question | The laptop has just joined the Wi-Fi. Why does it shout its first message to everyone? | The laptop has just joined the Wi-Fi. Why does it broadcast its first message? |
| 50 | Practice, feedback | Right. With no address and no idea which device is the router, shouting to everyone is the only way to reach it. That shout is the Discover. | Right. It has no address and doesn’t know the DHCP server’s, so it broadcasts to every device. That message is the Discover. |
| 51 | Practice, answer | Shouting is faster than asking one device. | A broadcast is faster than asking one device. |
| 52 | Practice, feedback | Not quite. Speed isn’t the reason. The laptop shouts because it doesn’t know yet who hands out addresses. | Not quite. Speed isn’t the reason. The laptop broadcasts because it doesn’t know yet who hands out addresses. |
| 53 | Practice, feedback | Not quite. The phone doesn’t hand out addresses, so it ignores the shout. The laptop shouts because it doesn’t know yet who to ask. | Not quite. The phone doesn’t hand out addresses, so it doesn’t answer the broadcast. The laptop broadcasts because it doesn’t know yet who to ask. |
| 54 | Practice, question | How does the router make sure two devices never get the same address? | How does the router avoid giving two devices the same address? |
| 55 | Practice, feedback | Not quite. Two devices with the same address couldn’t both work properly. The router keeps a list and only offers addresses that are free. | Not quite. Two devices with the same address couldn’t both work properly. The router keeps a list and offers a free address. |
| 56 | Practice, answer | It writes each loan in its lease table, and only offers addresses that are free. | It records each lease in its lease table, and offers addresses that are free. |
| 57 | Practice, feedback | That’s it. The lease table is the router’s list of who has which address. | Right. The lease table is the router’s list of which device has which address. |
| 58 | Practice, question | The laptop borrowed its address for 24 hours. When does it first ask to keep it? | The laptop’s lease lasts 24 hours. When does it first ask to keep its address? |
| 59 | Practice, feedback | Not quite. That would be a lot of asking. It first asks halfway through the 24 hours. | Not quite. It first asks halfway through the 24 hours, not with each message. |

## The glossary

No sentence changed. Three groups were checked again because they take in this lesson's terms: Leases (53 of 53), Pilot (9 of 9) and Transport (10 of 10). All three pass.

## What it cost

Tokens, measured from the agents' transcripts (growth).

| | Author | Fact-checks | Total |
|---|---|---|---|
| Networking's DHCP | 174,320 | 194,380 (89 of 92) and 45,856 (re-check, pass) | 414,556 |
| Glossary: Leases | none | 142,240 (all pass) | 142,240 |
| Glossary: Pilot and Transport | none | 67,432 and 75,826 (re-checks, pass) | 143,258 |
| The orchestrator | | | about 100,000 |
| **All of it** | | | **about 0.8 million** |

The estimate the owner saw was 0.5 to 0.9 million. The glossary was a third of it: checked together with batch 5, which touches the same three groups, it would have cost little more.

## What is left

| Batch | Lessons | Glossary groups | Estimate |
|---|---|---|---|
| 6. Networking, traffic | Firewalls, VPN, Proxies, TCP/UDP | 1 or 2 | 2.0 to 3.4 M |
| 7. Networking, addresses | Ports, ARP, Subnetting, OSI Model | 3 or 4 | 2.1 to 3.6 M |
| 8. Touch-ups | NAT, Switch, MAC Address, Packets, Load Balancers | none | 1.2 to 2.2 M |
| **Everything left** | 13 | | **5.3 to 9.2 M** |
