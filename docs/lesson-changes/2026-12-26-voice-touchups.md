# NAT, Switch, MAC Address, Packets and Load Balancers in the new voice: every changed sentence

Batch 8, the last batch of the voice rewrite (`docs/voice.md`, direction 2.162), started by the owner on 2026-12-26. These five needed touch-ups only. All have passed their fact-checks: NAT 90 of 90 items; Switch 86 of 87, MAC Address 90 of 93 and Load Balancers 102 of 103, each with the rest corrected and passed on a short re-check; and Packets 85 of 87, with the last two passed on a second re-check. The tables are made by a script from the two versions, so nothing is left out. A sentence that appears in two places is listed once.

Step order, the drawings, the OSI badges, addresses and ports, and which practice answer is right are unchanged. Two step titles changed, both in NAT.

## Look at these first

1. **NAT has two new step titles:** "Back: found in the table" and "From outside: no row", for "Back: the table knows" and "Nobody asked: no row, nowhere to go".
2. **The last comparisons are gone:** the post room (NAT), the porter (Switch), the shared hallway (MAC Address), the long letter (Packets, said twice) and the supermarket (Load Balancers, said twice).
3. **Three Overviews now say what the thing is.** Switch opens with what a switch does. Packets’ description says what a packet is made of, and Load Balancers’ says why a site uses one; a comparison stood in both places.
4. **Terms are explained where they first come up:** a port in NAT, the MAC table and a MAC address in Switch, a hash in Load Balancers.
5. **Load Balancers had a cause the wrong way round.** The servers can have private addresses because readers use the balancer’s address, not the other way about. The old words had it wrong too.
6. **The log lines are shorter,** 50 characters at most, and don’t repeat the sender that the log shows beside them.

## NAT (25 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Learn, lead | Like a building with one street address: the post room writes down which flat sent each letter, and puts that flat number on the reply. | (removed) |
| 2 | Step 1, log line | Your laptop sends a packet for example.net, port 80, to your router, from its temporary port, 50422. | Sends a packet for example.net, from port 50422. |
| 3 | Step 1, log line | Written: 192.168.1.100:50422 goes out as port 61023. | Added: 192.168.1.100:50422 goes out as port 61023. |
| 4 | Step 1, log line | Your router swaps the source for its own public address and a port it picks, 61023, and sends the packet on. | Swaps the source address and port, and sends it. |
| 5 | Step 2, log line | example.net replies to the address and port it saw: 198.51.100.23, port 61023. | Replies to the address it saw, port 61023. |
| 6 | Step 2, log line | Your router swaps the destination back and passes the reply to the laptop. | Swaps the destination back and passes it on. |
| 7 | Step 3, log line | Your phone sends its own packet for example.net, port 80, to your router, from its temporary port, 50613. | Sends a packet to the same site, from port 50613. |
| 8 | Step 3, log line | Written: 192.168.1.101:50613 goes out as port 63847. | Added: 192.168.1.101:50613 goes out as port 63847. |
| 9 | Step 3, log line | Your router keeps its public address but gives the phone a new port, 63847, and sends the packet on. | Swaps in the same address but a new port, 63847. |
| 10 | Step 4, log line | example.net’s reply for the phone arrives at 198.51.100.23, port 63847. | Replies to 198.51.100.23, port 63847. |
| 11 | Step 4, log line | Your router finds port 63847 in its table and passes the reply to the phone. | Passes the reply to the phone. |
| 12 | Step 4, log line | example.net’s reply for the laptop arrives at the same address, on port 61023. | Replies to the same address, port 61023. |
| 13 | Step 4, log line | Your router passes that reply to the laptop. | Passes the reply to the laptop. |
| 14 | Step 5, log line | A computer on another network tries to connect to 198.51.100.23, port 80. No row matches and no port is forwarded, so the router passes it to no device. | Tries to open a connection to port 80. |
| 15 | Step 5, log line | No row for port 80: nothing at home asked for this. | No row for port 80, so it goes to no device. |
| 16 | Step 1, line under the title | Your router’s swap | The router replaces the private address |
| 17 | Step 1, narrative | Your laptop opens a connection to example.net, port 80, from a temporary port it picked, 50422. The packet goes to your router. 192.168.1.100 is a **private address**, so the router swaps the source for its own **public address**, 198.51.100.23, and a port it picks, 61023. It writes the pair in its **NAT table**, and sends the packet on. | Your laptop opens a connection to example.net, port 80. A **port** is the number that says which program a message is for, and the laptop picks a temporary one for its own end, 50422. The packet goes to your router. 192.168.1.100 is a **private address**, so the router swaps the source for its own **public address**, 198.51.100.23, and a port it picks, 61023. It writes the pair in its **NAT table**, and sends the packet on. |
| 18 | Step 2, title | Back: the table knows | Back: found in the table |
| 19 | Step 2, line under the title | The reply comes home | The reply goes to the laptop |
| 20 | Step 3, line under the title | Your phone joins in | The phone gets a port of its own |
| 21 | Step 5, title | Nobody asked: no row, nowhere to go | From outside: no row |
| 22 | Step 5, line under the title | A stranger knocks | The router passes it to no device |
| 23 | Step 5, narrative | A computer out on the internet, 192.0.2.66, tries to start a conversation with 198.51.100.23, port 80. Nobody at home started it, so no row matches, and no port is forwarded. The router has no device to pass it to, and it doesn’t. That’s why a device at home can’t be reached first, unless the router forwards a port to it. | A computer out on the internet, 192.0.2.66, tries to open a connection to 198.51.100.23, port 80. No device at home started this connection, so no row matches, and no port is forwarded. The router passes it to no device. That’s why a device at home can’t be reached first, unless the router forwards a port to it. |
| 24 | Learn, facts | your device picks a temporary port for each connection, often from the range set aside for that, 49152 to 65535 (some systems use other ranges); web servers listen on TCP port 80 | a port is the number that says which program a message is for; your device picks a temporary port for each connection, often from the range set aside for that, 49152 to 65535 (some systems use other ranges); web servers listen on TCP port 80 |
| 25 | Practice, question | Someone on the internet tries to connect to your router’s public address. Nobody at home started that conversation, and no port is forwarded. What happens? | A computer on the internet tries to connect to your router’s public address. No device at home started that connection, and no port is forwarded. What happens? |

## Switch (23 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Learn, lead | Like a new porter in an office building: until he knows where someone sits, he calls their name down every corridor. Once he has seen which corridor they come from, he walks straight there. | (removed) |
| 2 | Step 1, log line | (new) | Sends a frame to the printer. |
| 3 | Step 1, log line | The switch finds no entry for 00:00:5E:00:53:13. | No entry for 00:00:5E:00:53:13, so it is flooded. |
| 4 | Step 2, log line | The switch writes 00:00:5E:00:53:10 beside port 2. | Learned: 00:00:5E:00:53:10 is on port 2. |
| 5 | Step 3, log line | (new) | Replies to the laptop. |
| 6 | Step 3, log line | The switch writes 00:00:5E:00:53:13 beside port 4. | Learned: 00:00:5E:00:53:13 is on port 4. |
| 7 | Step 3, log line | The switch finds 00:00:5E:00:53:10 on port 2. | Found: 00:00:5E:00:53:10 is on port 2. |
| 8 | Step 4, log line | (new) | Sends a frame to every device. |
| 9 | Step 4, log line | The switch writes 00:00:5E:00:53:01 beside port 1. | Learned: 00:00:5E:00:53:01 is on port 1. |
| 10 | Step 5, log line | (new) | Sends a frame to the router, now from port 5. |
| 11 | Step 5, log line | The switch now has 00:00:5E:00:53:10 on port 5. | Updated: 00:00:5E:00:53:10 is now on port 5. |
| 12 | Step 5, log line | The switch finds 00:00:5E:00:53:01 on port 1. | Found: 00:00:5E:00:53:01 is on port 1. |
| 13 | Overview, hook | On Wi-Fi, every device in range hears each frame. Plug a laptop, a TV and a printer into a switch, and at first it has no idea which is where. So a frame for a device it doesn’t know goes out of every other port. But every frame also says who sent it, and from that the switch learns who is on which port. Soon a frame for one device goes down that device’s cable only. | A switch connects the devices of one wired network and passes frames between them. A frame carries a packet, with the addresses it’s for and from at the front. At first the switch doesn’t know which device is on which port, so a frame for an unknown address goes out of every other port. But the sender’s address shows where the sender is, and the switch notes it. Soon a frame for one device goes down its cable only. |
| 14 | Overview, description | A switch connects the devices of one wired network. It learns which MAC address is on which port, and floods a frame when it doesn’t know. | A switch learns which MAC address is on which port from the frames that come in, so you don’t have to fill its table in. When it doesn’t know an address, it floods the frame: a copy goes out of every port except the one it came in on. |
| 15 | Step 1, line under the title | An empty table | The table starts empty |
| 16 | Step 1, narrative | Four devices are plugged into a **switch**, each by its own cable: the router into port 1, the laptop port 2, the TV port 3 and the printer port 4. The switch’s **MAC table** is empty: it has no idea who is where. The laptop sends a frame to the printer, 00:00:5E:00:53:13. The switch looks the address up and finds no match, so it **floods** the frame: a copy out of every port except the one it came in on. The printer sees its own address and keeps the frame. The router and the TV ignore it. | Four devices are plugged into a **switch**, each by its own cable: the router into port 1, the laptop port 2, the TV port 3 and the printer port 4. The switch’s **MAC table**, its list of which MAC address is on which port, is empty. A MAC address is a network card’s hardware number. The laptop sends a frame to the printer, 00:00:5E:00:53:13. The switch looks the address up and finds no match, so it **floods** the frame: a copy out of every port except the one it came in on. The printer sees its own address and keeps the frame. The router and the TV ignore it. |
| 17 | Step 2, line under the title | Port 2 is 00:00:5E:00:53:10 | The laptop is on port 2 |
| 18 | Step 4, line under the title | ff:ff:ff:ff:ff:ff | The router sends a broadcast |
| 19 | Step 5, line under the title | The laptop on port 5 | The laptop moves to port 5 |
| 20 | Step 5, Go deeper | The table forgets quietly too: an entry the switch hasn’t heard from for a while is dropped, and the device’s next frame puts it back. | Old entries are removed too. When no frame has come from an address for a while, its entry is dropped, and the device’s next frame puts it back. |
| 21 | Learn, term “MAC table” | The switch’s list of which MAC address is on which port | The switch’s list of which MAC address (a network card’s hardware number) is on which port |
| 22 | Learn, term “Ageing out” | Dropping a table entry the switch hasn’t heard from for a while | Removing a table entry when no frame has come from its address for a while |
| 23 | Learn, facts | an entry the switch hasn’t heard from for a while ages out; the device’s next frame puts it back | when no frame has come from an address for a while, its entry ages out; the device’s next frame puts it back |

## MAC Address (18 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Learn, lead | Like post dropped in a shared hallway: everyone sees each envelope, only the person named on it takes it in, and a letter to all residents goes in with everyone. | (removed) |
| 2 | Log line, each device | The router says: Keeps it. (and so on) | The router keeps the frame. (and so on) |
| 3 | Step 1, log line | (new) | Sends a frame to the router, over the Wi-Fi. |
| 4 | Step 1, log line | Every device hears the frame: the router, the phone and the TV. | Every device hears it: the router, phone and TV. |
| 5 | Step 3, log line | The laptop’s address: 00:00:5E, the OUI, then 00:53:10, this card. | The OUI is 00:00:5E. This card is 00:53:10. |
| 6 | Step 4, log line | (new) | Sends a frame to every device. |
| 7 | Step 4, log line | Every device hears the router’s frame: the laptop, the phone and the TV. | Every device hears it: the laptop, phone and TV. |
| 8 | Step 5, log line | (new) | Sends the reply to the laptop, in a new frame. |
| 9 | Overview, hook | Your phone, your laptop and your TV share one Wi-Fi, and every device in range hears every frame sent on it. So each frame names the device it’s for by its MAC address, the hardware number of its network card. The device whose address is on it keeps it, and the others ignore it, unless it’s sent to everyone. | Your phone, your laptop and your TV share one Wi-Fi. What they send travels in frames, and every device in range hears every one. So each frame names the device it’s for by its MAC address, the hardware number of its network card. The device whose address is on it keeps it, and the others ignore it, unless it’s sent to everyone. |
| 10 | Step 1, narrative | Your laptop has a packet for example.net. That’s beyond your home network, so it goes to your router first, in a **frame**. On the front of the frame are two **MAC addresses**: the router’s, 00:00:5E:00:53:01, where it’s going, and the laptop’s own, 00:00:5E:00:53:10, where it’s from. The laptop sends it over the Wi-Fi. Wi-Fi is radio, so every device in range hears the frame: the router, the phone and the TV. | Your laptop has a packet for example.net. That’s beyond your home network, so it goes to your router first, in a **frame**. On the front of the frame are two **MAC addresses**: the router’s, 00:00:5E:00:53:01, where it’s going, and the laptop’s own, 00:00:5E:00:53:10, where it’s from. The laptop sends it over the Wi-Fi. Every device in range hears the frame: the router, the phone and the TV. |
| 11 | Step 2, line under the title | Is it mine? | Each device compares addresses |
| 12 | Step 2, narrative | Each device reads the frame’s destination and compares it with its own MAC address. The router’s matches, so the router keeps the frame and reads the packet inside. The phone’s and the TV’s don’t match, so they ignore it. A frame sent to one device’s address is kept by that device alone. | Each device reads the frame’s destination and compares it with its own MAC address. The router’s matches, so the router keeps the frame. The phone’s and the TV’s don’t match, so they ignore it. A frame sent to one device’s address is kept by that device alone. |
| 13 | Step 3, line under the title | Reading an address | The organization’s number, then the card’s |
| 14 | Step 4, line under the title | ff:ff:ff:ff:ff:ff | The router sends a broadcast |
| 15 | Step 5, line under the title | MAC addresses stay home | MAC addresses stay on the local network |
| 16 | Learn, term “IEEE Registration Authority” | Who hands out the first halves, in blocks | The body that gives each organization its own first half |
| 17 | Learn, pattern | Mine or everyone’s? Keep it | For this device or everyone: keep it |
| 18 | Learn, pattern | Not mine? Ignore it | For another device: ignore it |

## Packets (13 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Learn, lead | It’s like posting a long letter as numbered pages in separate envelopes. Each envelope has both addresses on it, they may not arrive in the order you posted them, and the page numbers tell the reader how to put the letter back together. | (removed) |
| 2 | Step 1, log line | Your browser asks example.net for its home page. | Asks example.net for its home page. |
| 3 | Step 1, log line | The server’s TCP cuts the file into four segments. | Cuts the file into four segments. |
| 4 | Step 2, log line | Piece 1 arrives, with its headers: from the server, to your laptop, bytes 1 to 1,460. | Piece 1 arrives: bytes 1 to 1,460. |
| 5 | Step 3, log line | Piece 2 takes the same way as piece 1, through router b. | Piece 2 takes the same way, through router b. |
| 6 | Step 4, log line | Piece 3 takes the new way, through router d, and reaches your laptop before piece 2. | Piece 3, through router d, arrives before piece 2. |
| 7 | Step 5, log line | Your laptop’s TCP puts the pieces in order: 1, 2, 3, 4. | TCP puts the pieces in order: 1, 2, 3, 4. |
| 8 | Step 5, log line | Your laptop’s TCP puts the four pieces back in order and hands over the page. | Hands the whole page to the browser. |
| 9 | Overview, description | It’s like posting a long letter as numbered pages in separate envelopes. Each envelope has both addresses on it, they may not arrive in the order you posted them, and the page numbers tell the reader how to put the letter back together. | A packet is an IP header followed by data. The header carries the address it’s from and the address it’s going to, so every router on the way can send it on. If one piece of a file goes missing, TCP sends just that piece again, not the whole file. |
| 10 | Step 3, Go deeper | Where a router has two equally good ways, it picks one for each conversation, using the packets’ addresses, and keeps to it, so its pieces stay in order. | Where a router has two equally good ways, it picks one for each connection, using the packets’ addresses, and keeps to it, so its pieces stay in order. |
| 11 | Step 4, line under the title | Two pieces overtake one | Pieces 3 and 4 arrive before piece 2 |
| 12 | Step 5, line under the title | Put back together | TCP puts the pieces back in order |
| 13 | Learn, term “Header” | The label at the front: where it’s from, where it’s going, and more | The part at the front that says where it’s from, where it’s going, and more |

## Load Balancers (15 changes)

| # | Where | Before | After |
|---|---|---|---|
| 1 | Learn, lead | Think of a supermarket with one person at the front pointing each shopper to a till. A till whose light is off is skipped until it comes back on. | (removed) |
| 2 | Log line, a check | The balancer checks server A. | Checks server A. |
| 3 | Log line, the server’s answer | Server A answers OK, in time. | Answers OK, in time. |
| 4 | Step 1, log line | You ask example.net for its page; the balancer passes it to server A. | Asks for the page. Passed to server A. |
| 5 | Step 2, log line | Reader 2 asks for the page; the balancer passes it to server B. | Asks for the page. Passed to server B. |
| 6 | Step 2, log line | Reader 3 asks for the page; the balancer passes it to server C. | Asks for the page. Passed to server C. |
| 7 | Step 4, log line | You ask for the page again; the balancer passes it to server A. | Asks for the page again. Passed to server A. |
| 8 | Step 4, log line | It’s B’s turn, but B is unhealthy, so the balancer passes Reader 2’s request to server C. | B’s turn, but B is unhealthy. Passed to server C. |
| 9 | Step 4, log line | Reader 3 asks again; the balancer passes it to server A. | Asks again. Passed to server A. |
| 10 | Step 5, log line | Server B passed one check; it is still unhealthy. | Server B passed one check, but is still unhealthy. |
| 11 | Step 5, log line | It’s B’s turn again; the balancer passes Reader 2’s request to server B. | B’s turn again. Passed to server B. |
| 12 | Overview, description | Think of a supermarket with one person at the front pointing each shopper to a till. A till whose light is off is skipped until it comes back on. | With a load balancer, a site can serve more readers by adding servers to the pool. If one server fails, the others keep serving, so readers still reach the site. |
| 13 | Step 1, narrative | You ask example.net for its page. Its address, 203.0.113.80, belongs to a **load balancer**, not to a server. Behind it are three servers, A, B and C: its **pool**. They have private addresses, so readers only ever use the balancer’s. The balancer passes your request on to server A, and A sends you the page. | You ask example.net for its page. Its address, 203.0.113.80, belongs to a **load balancer**, not to a server. Behind it are three servers, A, B and C: its **pool**. Readers use the balancer’s address, so the servers can have private ones. The balancer passes your request on to server A, and A sends you the page. |
| 14 | Step 2, narrative | Two more readers ask for the page. This balancer takes the servers in turn, called **round robin**: the next request goes to B, the one after to C. That’s one way to spread the load. Other balancers favour the servers with fewer requests in progress, or pick by a hash of each connection. Either way, no one server gets every reader. | Two more readers ask for the page. This balancer takes the servers in turn, called **round robin**: the next request goes to B, the one after to C. That’s one way to spread the load. Other balancers favour the servers with fewer requests in progress, or pick by a hash, a number worked out from each connection’s addresses and ports. Either way, no one server gets every reader. |
| 15 | Learn, term “Five-tuple hash” | Picking the server from a hash of the connection’s addresses, ports and protocol, so the whole connection goes to one server | Picking the server from a hash, a number worked out from the connection’s addresses, ports and protocol, so the whole connection goes to one server |

## Router (9 changes, added later the same day)

The owner: "Shorten Router's log". Only the log lines changed. In Router these are the words a screen reader says after each step; the log on screen shows its technical text, which is unchanged. What was cut is still in each step's own text, which is as it was. All nine passed a short re-check, for 50,527 tokens. The first count said seven long lines; there were eight, and the ninth was shortened to match.

| # | Where | Before | After |
|---|---|---|---|
| 1 | Step 1, log line | The laptop sends the packet to its default gateway, your router. | Sends it to your router, its default gateway. |
| 2 | Step 2, log line | Your router lowers the TTL, puts its own public address as the source, and passes the packet to the provider’s router. | Your router swaps in its own public address. |
| 3 | Step 3, log line | The provider’s router passes the packet to router b. | The provider’s router passes it to router b. |
| 4 | Step 4, log line | Router b looks the destination up in its own table and passes the packet to router c. | Router b passes it to router c. |
| 5 | Step 4, log line | Router c is plugged into example.net’s network, so the next hop is the server itself. | Router c passes it straight to the server. |
| 6 | Step 5, log line | The laptop’s second packet goes to your router, which passes it to the provider’s router by its default route. | A second packet goes out through your router. |
| 7 | Step 5, log line | The provider’s router has no more specific route for 192.0.2.77, so its default route sends the packet to router a. | The provider’s default route sends it to router a. |
| 8 | Step 5, log line | Router a has no route for 192.0.2.77, not even a default route, so it drops the packet. | No route, not even a default one: packet dropped. |
| 9 | Step 5, log line | Router a sends a destination unreachable message back. It comes to your router’s public address, and your router passes it to the laptop. | Sends a destination unreachable message back. |

## Glossary

No entry changed, and all ten groups still pass.

## One line of the shared lesson style

On a phone, a long name in Learn’s pattern box ran past the edge of the screen; Switch’s fourth name could not be read. The names can now wrap (`.explain__pattern-names span` in `src/lesson/console.css`), and a test checks every lesson at 375 and 320 pixels wide. This was there before the rewrite.

## What it cost

Tokens, as each agent’s run reported them.

| | Author | Fact-checks | Total |
|---|---|---|---|
| NAT and Load Balancers | 162,424 | 209,732 (NAT, 90 of 90), 158,140 (Load Balancers, 102 of 103) and 45,042 (its re-check, pass) | 575,338 |
| Switch, MAC Address and Packets | 196,499 | 190,024 (Switch, 86 of 87), 67,002 (its re-check, pass), 185,818 (MAC Address, 90 of 93), 64,619 (its re-check, pass), 192,115 (Packets, 85 of 87), 88,229 (its re-check, 7 of 9) and 86,861 (second re-check, pass) | 1,071,167 |
| The orchestrator | | | about 330,000 |
| **All of batch 8** | | | **about 2.0 million** |

The estimate the owner saw was 1.2 to 2.2 million. No item was marked wrong. Why the full checks missed:

- **Switch:** one true sentence had one source and needed a second.
- **MAC Address:** a term said the IEEE hands out first halves "in blocks", when it is addresses that come in blocks; two steps said slightly more than Learn does.
- **Load Balancers:** the cause above.
- **Packets:** one true sentence, said in two places, had one source for each half ("1,500 bytes on Ethernet" and "on most networks"). The first re-check confirmed one half and asked for a second source for the other.

## What is left

Of the 30 lessons, 28 have been rewritten or touched up. The other two, Router and IP Address, were judged already right when all 30 were read before the first batch, so their words are unchanged, apart from Router's log lines above.
