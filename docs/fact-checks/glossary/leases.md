```json fact-check
{
  "slug": "glossary/leases",
  "hash": "a4f45d82f45c7a7a35ab67fc124f0a74aa44a09477347ac2a3a9366c8d8c1865",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"arp\": names": "✅",
    "entry \"arp\": statement \"arp-1\"": "✅",
    "entry \"arp\": statement \"arp-2\"": "✅",
    "entry \"arp\": statement \"arp-3\"": "✅",
    "entry \"arp\": lessons": "✅",
    "entry \"broadcast\": names": "✅",
    "entry \"broadcast\": statement \"broadcast-1\"": "✅",
    "entry \"broadcast\": statement \"broadcast-2\"": "✅",
    "entry \"broadcast\": statement \"broadcast-3\"": "✅",
    "entry \"broadcast\": lessons": "✅",
    "entry \"default-gateway\": names": "✅",
    "entry \"default-gateway\": statement \"default-gateway-1\"": "✅",
    "entry \"default-gateway\": statement \"default-gateway-2\"": "✅",
    "entry \"default-gateway\": statement \"default-gateway-3\"": "✅",
    "entry \"default-gateway\": lessons": "✅",
    "entry \"dhcp\": names": "✅",
    "entry \"dhcp\": statement \"dhcp-1\"": "✅",
    "entry \"dhcp\": statement \"dhcp-2\"": "✅",
    "entry \"dhcp\": statement \"dhcp-3\"": "✅",
    "entry \"dhcp-server\": names": "✅",
    "entry \"dhcp-server\": statement \"dhcp-server-1\"": "✅",
    "entry \"dhcp-server\": statement \"dhcp-server-2\"": "✅",
    "entry \"dhcp-server\": statement \"dhcp-server-3\"": "✅",
    "entry \"dhcp-server\": lessons": "✅",
    "entry \"discover\": names": "✅",
    "entry \"discover\": statement \"discover-1\"": "✅",
    "entry \"discover\": statement \"discover-2\"": "✅",
    "entry \"discover\": lessons": "✅",
    "entry \"lease\": names": "✅",
    "entry \"lease\": statement \"lease-1\"": "✅",
    "entry \"lease\": statement \"lease-2\"": "✅",
    "entry \"lease\": statement \"lease-3\"": "✅",
    "entry \"lease\": lessons": "✅",
    "entry \"lease-renewal\": names": "✅",
    "entry \"lease-renewal\": statement \"lease-renewal-1\"": "✅",
    "entry \"lease-renewal\": statement \"lease-renewal-2\"": "✅",
    "entry \"lease-renewal\": statement \"lease-renewal-3\"": "✅",
    "entry \"lease-renewal\": lessons": "✅",
    "entry \"mac-address\": names": "✅",
    "entry \"mac-address\": statement \"mac-address-1\"": "✅",
    "entry \"mac-address\": statement \"mac-address-2\"": "✅",
    "entry \"mac-address\": statement \"mac-address-3\"": "⚠️",
    "entry \"mac-address\": lessons": "✅",
    "entry \"offer\": names": "✅",
    "entry \"offer\": statement \"offer-1\"": "✅",
    "entry \"offer\": statement \"offer-2\"": "✅",
    "entry \"offer\": statement \"offer-3\"": "✅",
    "entry \"offer\": lessons": "✅",
    "entry \"request\": names": "✅",
    "entry \"request\": statement \"request-1\"": "✅",
    "entry \"request\": statement \"request-2\"": "✅",
    "entry \"request\": statement \"request-3\"": "✅",
    "entry \"request\": lessons": "✅"
  },
  "sources": [
    {
      "id": "google-nest-lan-ip",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-arp",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-dhcp-basics",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-dhcp-server",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-dhcp-training",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-dhcp-troubleshoot",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-network-settings",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-route",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-tcpip-subnetting",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-wifi-connect",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1122",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2131",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2132",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4861",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-826",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-919",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9542",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9724",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": []
}
```

# Fact-check: glossary/leases

## Claims

### entry "arp": statement "arp-1" — ✅

Text: ARP, the Address Resolution Protocol, finds the MAC address that goes with an IPv4 address on the local network.

- `rfc-826` §Abstract
  > Presented here is a protocol that allows dynamic distribution of the information needed to
  > build tables to translate an address A in protocol P's address space into a 48.bit Ethernet
  > address.
- `rfc-1122` §2.3.2
  > An implementation of the Address Resolution Protocol (ARP) [LINK:2] MUST provide a mechanism
  > to flush out-of-date cache entries.
- `rfc-4861` §3.1
  > The IPv6 Neighbor Discovery protocol corresponds to a combination of the IPv4 protocols
  > Address Resolution Protocol [ARP], ICMP Router Discovery [RDISC], and ICMP Redirect
  > [ICMPv4].
- `rfc-9724` §2.1
  > Like any other kind of network interface based on IEEE 802 such as Ethernet (i.e., IEEE
  > 802.3), Wi-Fi interfaces have an L2 address (also referred to as a MAC address)
- `microsoft-arp` §Introduction
  > The ARP cache contains one or more tables that are used to store IP addresses and their
  > resolved Ethernet or Token Ring physical addresses.
- Note: RFC 826 defines ARP itself: its message, its table and its procedure. It speaks of a 48-bit Ethernet address, which RFC 9724 identifies as a MAC address.
- Note: The definition leaves out that ARP was designed to work for other protocols and hardware too; IPv4 on Ethernet or Wi-Fi is the ordinary case.
- Note: RFC 826 and RFC 1122 are Internet Standards and are not obsoleted. The updates to RFC 826 (RFC 5227, RFC 5494) cover address-conflict checks and number allocation and leave this true.

### entry "arp": statement "arp-2" — ✅

Text: A device broadcasts a request asking who has that IP address, and the device that has it replies with its MAC address.

- `rfc-826` §Packet Generation
  > It then causes this packet to be broadcast to all stations on the Ethernet cable originally
  > determined by the routing mechanism.
- `rfc-826` §An Example
  > It then notices that it is a request, so it swaps fields, putting EA(Y) in the new sender
  > Ethernet address field (ar$sha), sets the opcode to reply, and sends the packet directly
  > (not broadcast) to EA(X).
- Note: RFC 826 is the document that defines the ARP request and reply procedure, so it confirms this alone.
- Note: It leaves out proxy ARP, where another device answers for the owner of the address.
- Note: RFC 826 is an Internet Standard and is not obsoleted.

### entry "arp": statement "arp-3" — ✅

Text: The answer is kept in an ARP cache, so the next packet needs no new request.

- `rfc-826` §An Example
  > Machine X gets the reply packet from Y, forms the map from <ET(IP), IPA(Y)> to EA(Y),
  > notices the packet is a reply and throws it away. The next time X's Internet module tries to
  > send a packet to Y on the Ethernet, the translation will succeed, and the packet will
  > (hopefully) arrive.
- `microsoft-arp` §Introduction
  > The arp command displays and modifies entries in the Address Resolution Protocol (ARP)
  > cache. The ARP cache contains one or more tables that are used to store IP addresses and
  > their resolved Ethernet or Token Ring physical addresses.
- Note: RFC 826 defines the table that keeps the answers; Microsoft gives it the name used here.
- Note: It leaves out that entries expire after a while, and a new request is then needed. The claim speaks only of the next packet, so it holds.
- Note: RFC 826 is not obsoleted. The Microsoft page is live and covers Windows 11 and Windows Server 2025.

### entry "broadcast": statement "broadcast-1" — ✅

Text: A broadcast is a message sent to every device on the local network at once.

- `rfc-1122` §3.2.1.3
  > A datagram with this destination address will be received by every host on the connected
  > physical network but will not be forwarded outside that network.
- `rfc-919` §3
  > Fortunately, broadcasting provides a fast and simple way for a host to reach all of its
  > neighbors.
- Note: RFC 919 defines IP broadcasting and RFC 1122 defines the broadcast addresses hosts use. RFC 1122 itself says every host receives it, so the word every is supported.
- Note: It leaves out the directed broadcast to another network, a rarer case.
- Note: Both RFCs are Internet Standards and neither is obsoleted.

### entry "broadcast": statement "broadcast-2" — ✅

Text: A device uses one when it does not know which device can answer, as when it looks for a DHCP server, or uses ARP to find who has an IP address.

- `rfc-919` §3
  > Broadcasts are useful when a host needs to find information without knowing exactly what
  > other host can supply it, or when a host wants to provide information to a large set of
  > hosts in a timely manner.
- `rfc-2131` §3.1
  > DHCPDISCOVER - Client broadcast to locate available servers.
- `rfc-826` §Packet Generation
  > It then causes this packet to be broadcast to all stations on the Ethernet cable originally
  > determined by the routing mechanism.
- Note: RFC 919 defines IP broadcasting and states the reason for using one. The two examples are cases of that reason, each stated by the document that defines the protocol in question: RFC 2131 for the search for a DHCP server and RFC 826 for the ARP request. Those two citations carry no marker on the sheet; I confirmed that each is the current defining document for its example.
- Note: It leaves out the other use, announcing something to every neighbour, and does not say that this use is the only one.
- Note: None of the three RFCs is obsoleted.

### entry "broadcast": statement "broadcast-3" — ✅

Text: Routers normally do not pass it on to other networks.

- `rfc-1122` §3.2.1.3
  > A datagram with this destination address will be received by every host on the connected
  > physical network but will not be forwarded outside that network.
- `microsoft-dhcp-training` §How DHCP works
  > Because IP broadcasts aren't routed, you need to configure a DHCP server on each subnet or
  > configure a DHCP relay.
- Note: RFC 1122 defines the limited broadcast address and says how far it reaches. The word normally leaves room for relays and directed broadcasts.
- Note: RFC 1122 is an Internet Standard and is not obsoleted. The Microsoft page is live.

### entry "default-gateway": statement "default-gateway-1" — ✅

Text: A default gateway is the router a device sends packets to when their destination is not on its own network.

- `rfc-1122` §3.3.1.2
  > If the route cache contains no information for a particular destination, the host chooses a
  > "default" gateway and sends the datagram to it.
- `rfc-1122` §3.3.1
  > If the destination is on a connected network, the datagram is sent directly to the
  > destination host; otherwise, it has to be routed to a gateway on a connected network.
- `microsoft-tcpip-subnetting` §Default gateways
  > In TCP/IP terms, a router that is specified on a host, which links the host's subnet to
  > other networks, is called a default gateway.
- Note: RFC 1122 defines how a host picks and uses its default gateway. It uses the older word gateway for what is now called a router; Microsoft names it a router.
- Note: It leaves out static routes and routes learnt from redirects, which most home devices do not use.
- Note: RFC 1122 is not obsoleted, and none of its updates changes this section. The Microsoft page is live and was revised in 2026.

### entry "default-gateway": statement "default-gateway-2" — ✅

Text: It must be on the device’s own network, and it sends each packet on toward its destination.

- `rfc-1122` §3.3.1
  > otherwise, it has to be routed to a gateway on a connected network.
- `rfc-1122` §3.3.1.2
  > If that gateway is not the best next hop to the destination, the gateway will forward the
  > datagram to the best next-hop gateway and return an ICMP Redirect message to the source
  > host.
- `microsoft-route` §Parameters
  > For remote routes, available across one or more routers, the gateway address is a directly
  > reachable IP address that is assigned to a neighboring router.
- `microsoft-tcpip-subnetting` §Default gateways
  > It's then the responsibility of the router to forward the packet to the correct subnet.
- Note: RFC 1122 defines the rule for reaching a gateway and what the gateway does next.
- Note: It leaves out packets a router drops, for example by a firewall rule or when no route exists.
- Note: RFC 1122 is not obsoleted. Both Microsoft pages are live.

### entry "default-gateway": statement "default-gateway-3" — ✅

Text: DHCP can tell a device which router to use.

- `rfc-2132` §3.5
  > The router option specifies a list of IP addresses for routers on the client's subnet.
- `microsoft-dhcp-server` §Why use DHCP?
  > Some examples of DHCP options are Router (default gateway), DNS Servers, and DNS Domain
  > Name.
- Note: RFC 2132 defines the DHCP router option.
- Note: RFC 2132 is not obsoleted. RFC 3442, which updates it, adds a second way for DHCP to give routes, so the claim still holds. The Microsoft page is live.

### entry "dhcp": statement "dhcp-1" — ✅

Text: DHCP, the Dynamic Host Configuration Protocol, gives a device the settings it needs to use a network, such as an IP address, so nobody has to type them in.

- `rfc-2131` §1
  > The Dynamic Host Configuration Protocol (DHCP) provides configuration parameters to Internet
  > hosts.
- `rfc-2131` §1.6
  > Clients should require no manual configuration. Each client should be able to discover
  > appropriate local configuration parameters without user intervention and incorporate those
  > parameters into its own configuration.
- `microsoft-network-settings` §Change TCP/IP Settings
  > DHCP automatically assigns Internet Protocol (IP) addresses to the devices on your network
  > if your network supports it.
- Note: RFC 2131 defines DHCP, and its first section gives the full name.
- Note: It leaves out that someone still sets up the server; the claim is about the device.
- Note: RFC 2131 is not obsoleted. Its four updates (RFC 3396, 4361, 5494, 6842) cover long options, client identifiers and number allocation. The Microsoft page is live and was revised in 2026.

### entry "dhcp": statement "dhcp-2" — ✅

Text: A DHCP server lends each address for a set time, called a lease.

- `rfc-2131` §2.2
  > In this document, the period over which a network address is allocated to a client is
  > referred to as a "lease" [11].
- `microsoft-dhcp-training` §How DHCP works
  > Clients can use the assigned DHCP address for a certain period, known as a lease.
- Note: RFC 2131 defines the lease, and it does so for any address a server allocates.
- Note: It leaves out the rare lease with no end, which the same section allows a client to ask for. That case is still handled as a lease.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "dhcp": statement "dhcp-3" — ✅

Text: A device gets a new address in four messages: Discover, Offer, Request and Acknowledge.

- `rfc-2131` §3.1
  > Timeline diagram of messages exchanged between DHCP client and servers when allocating a new
  > network address
- `rfc-2131` §3.1
  > The server selected in the DHCPREQUEST message commits the binding for the client to
  > persistent storage and responds with a DHCPACK message containing the configuration
  > parameters for the requesting client.
- `microsoft-dhcp-troubleshoot` §More information
  > Broadcast-based DORA (Discover, Offer, Request, Acknowledgement).
- Note: RFC 2131 defines the exchange; its numbered steps and its timeline show the four messages in this order. Microsoft spells the last one as a noun, and the claim uses the verb.
- Note: It leaves out extra Offers from other servers, retries, and the shorter exchange for a device that already knows its address. The word new covers the last of these.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "dhcp-server": statement "dhcp-server-1" — ✅

Text: A DHCP server is a device that hands out IP addresses and other network settings to DHCP clients.

- `rfc-2131` §1.5
  > A DHCP server is an Internet host that returns configuration parameters to DHCP clients.
- `rfc-2131` §1
  > DHCP is built on a client-server model, where designated DHCP server hosts allocate network
  > addresses and deliver configuration parameters to dynamically configured hosts.
- `microsoft-dhcp-server` §Why use DHCP?
  > The DHCP server maintains a pool of IP addresses and leases an address to any DHCP-enabled
  > client when it starts up on the network.
- Note: RFC 2131 defines the term DHCP server. The claim says device where the RFC says host.
- Note: RFC 2131 is not obsoleted. The Microsoft page is live and covers Windows Server 2025.

### entry "dhcp-server": statement "dhcp-server-2" — ✅

Text: It keeps a record of which address it has lent to which client, and for how long.

- `rfc-2131` §1.5
  > A binding is a collection of configuration parameters, including at least an IP address,
  > associated with or "bound to" a DHCP client. Bindings are managed by DHCP servers.
- `rfc-2131` §3.1
  > The server selected in the DHCPREQUEST message commits the binding for the client to
  > persistent storage
- `rfc-2131` §4.3.1
  > the server returns the lease expiration time previously assigned to that address
- `microsoft-dhcp-server` §Why use DHCP?
  > The lease duration, or the length of time for which the IP address can be used before a
  > lease renewal is required.
- Note: RFC 2131 defines the binding, the record a server keeps, and the lease time that goes with it. Microsoft lists the lease length among what the server stores.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "dhcp-server": statement "dhcp-server-3" — ✅

Text: In a home, the Wi-Fi router usually does this job.

- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting are
  > set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > This simple step will save you from having to reset or reconfigure each device in your home
  > to work with your Google Nest Wifi or Google Wifi mesh network, if the devices have static
  > IP addresses. … Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: Microsoft tells ordinary Windows users that their router does this. Google shows a home Wi-Fi router that holds the pool of addresses DHCP gives out. Neither counts homes: the word usually is the lesson's general wording for the ordinary case.
- Note: Both pages are live; the Microsoft one was revised in 2026, and the Google one describes a current product.

### entry "discover": statement "discover-1" — ✅

Text: A DHCP Discover (DHCPDISCOVER) is the first message a device sends to get an IP address: it broadcasts it on its local network to find DHCP servers.

- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet.
- `rfc-2131` §3.1
  > DHCPDISCOVER - Client broadcast to locate available servers.
- `microsoft-dhcp-troubleshoot` §More information
  > The DHCP client sends a DHCP Discover broadcast request to all available DHCP servers within
  > range.
- Note: RFC 2131 defines this message, and it is step 1 of its procedure for getting an address.
- Note: It leaves out that a device which remembers its last address may skip this message and start with a Request.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "discover": statement "discover-2" — ✅

Text: Each DHCP server that receives the Discover may answer with an Offer.

- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network address
  > in the 'yiaddr' field (and other configuration parameters in DHCP options).
- `microsoft-dhcp-training` §How DHCP works
  > If multiple DHCP servers receive the DHCPDISCOVER packet, then multiple DHCP servers can
  > respond.
- Note: RFC 2131 defines the exchange, and uses each and may as the claim does.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "lease": statement "lease-1" — ✅

Text: A lease is the time for which a DHCP server lends an IP address to a device.

- `rfc-2131` §2.2
  > In this document, the period over which a network address is allocated to a client is
  > referred to as a "lease" [11].
- `microsoft-dhcp-training` §How DHCP works
  > Clients can use the assigned DHCP address for a certain period, known as a lease.
- Note: RFC 2131 defines the DHCP lease as this period.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "lease": statement "lease-2" — ✅

Text: While it lasts, the server gives that address to no other device; if it runs out, the device must stop using it and the server may reuse it.

- `rfc-2131` §2.2
  > The allocation mechanism (the collection of DHCP servers) guarantees not to reallocate that
  > address within the requested time
- `rfc-2131` §2.2
  > In such environments, the allocation mechanism will reuse addresses whose lease has expired.
- `rfc-2131` §3.7
  > If the lease expires before the client can contact a DHCP server, the client must
  > immediately discontinue use of the previous network address and may inform local users of
  > the problem.
- `microsoft-dhcp-server` §Why use DHCP?
  > addresses no longer in use are automatically returned to the pool for reallocation.
- Note: RFC 2131 defines the guarantee, the duty to stop, and the reuse.
- Note: It leaves out that a device may give its address back early, which ends the lease.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "lease": statement "lease-3" — ✅

Text: The device can ask to extend it, which is called lease renewal.

- `rfc-2131` §2.2
  > The client may extend its lease with subsequent requests.
- `microsoft-dhcp-server` §Why use DHCP?
  > The lease duration, or the length of time for which the IP address can be used before a
  > lease renewal is required.
- Note: RFC 2131 defines how a lease is extended; Microsoft gives the name lease renewal.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "lease-renewal": statement "lease-renewal-1" — ✅

Text: Lease renewal is a device asking to extend its DHCP lease before it runs out.

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST message
  > to the server to extend its lease.
- `rfc-2131` §4.4.5
  > T1 MUST be earlier than T2, which, in turn, MUST be earlier than the time at which the
  > client's lease will expire.
- `microsoft-dhcp-training` §DHCP lease renewal
  > When the DHCP lease reaches 50 percent of the lease time, the client automatically attempts
  > to renew the lease.
- Note: RFC 2131 defines the renewal procedure and its times.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "lease-renewal": statement "lease-renewal-2" — ✅

Text: By default it asks halfway through the lease; if the server that gave the address does not answer, it later asks any server.

- `rfc-2131` §4.4.5
  > T2 is the time at which the client enters the REBINDING state and attempts to contact any
  > server.
- `rfc-2131` §4.4.5
  > T1 defaults to (0.5 * duration_of_lease). T2 defaults to (0.875 * duration_of_lease).
- `microsoft-dhcp-training` §DHCP lease renewal
  > At this point, the client sends a DHCPREQUEST broadcast (rather than a unicast) to obtain a
  > renewal, and the request goes to all DHCP servers, not just the server that provided the
  > original lease.
- Note: RFC 2131 defines both times and their defaults. The claim leaves out the exact second time and says only that it comes later.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "lease-renewal": statement "lease-renewal-3" — ✅

Text: Each renewal starts the lease again, so a device can keep its address for a long time.

- `rfc-2131` §4.4.5
  > When the client receives a DHCPACK from the server, the client computes the lease expiration
  > time as the sum of the time at which the client sent the DHCPREQUEST message and the
  > duration of the lease in the DHCPACK message.
- `microsoft-dhcp-training` §DHCP lease renewal
  > It's possible for a computer to have the same DHCP-assigned IP address for a long time. This
  > is because the computer renews the lease multiple times.
- `microsoft-dhcp-training` §DHCP lease renewal
  > If renewal is successful, the lease period resets.
- Note: RFC 2131 defines how the new end time is worked out.
- Note: It leaves out that only a renewal the server grants starts the lease again, and that the server may grant a different length.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "mac-address": statement "mac-address-1" — ✅

Text: A MAC address (Media Access Control address) identifies a network interface, such as an Ethernet or Wi-Fi adapter, on its local network.

- `rfc-9724` §2.1
  > Like any other kind of network interface based on IEEE 802 such as Ethernet (i.e., IEEE
  > 802.3), Wi-Fi interfaces have an L2 address (also referred to as a MAC address)
- `rfc-9724` §2.2
  > This allows local addresses to be generated without the need for any global coordination
  > mechanism to ensure that the generated address is still unique within the local network.
- `rfc-9542` §1
  > These include Media Access Control (MAC) addresses and protocol identifiers.
- `rfc-9542` §2.1
  > 48-bit MAC "addresses" are the most commonly used Ethernet interface identifiers.
- Note: Two separate RFCs each say that the address belongs to a network interface; RFC 9542 gives the full name. Wi-Fi as an example comes from RFC 9724.
- Note: RFC 9724 (2025) and RFC 9542 (2024) are current: neither is obsoleted or updated.

### entry "mac-address": statement "mac-address-2" — ✅

Text: Frames on that network carry MAC addresses to say which interface they are for.

- `rfc-9724` §2.2
  > Once associated to a given Access Point (AP), the MAC address is used in frame transmission
  > and reception, as one of the addresses used in the unicast address fields of an IEEE 802.11
  > frame.
- `rfc-9542` §3
  > Figure 2 shows the simplest case where the EtherType of the protocol data in the frame
  > appears immediately after the destination and source MAC addresses.
- Note: RFC 9542 shows the destination address in an Ethernet frame, and RFC 9724 shows the same use in a Wi-Fi frame.
- Note: It leaves out the source address, and frames addressed to a group or to everyone.
- Note: Neither RFC is obsoleted.

### entry "mac-address": statement "mac-address-3" — ⚠️

Text: Most come with one set by the maker that is unique worldwide, but a device can use a random one instead, for privacy.

- `rfc-9724` §2.1
  > A universally administered address is uniquely assigned to a device by its manufacturer.
  > Most physical devices are provided with a universally administered address
- `rfc-9724` §2.2
  > One way to address this privacy concern is by using randomly generated MAC addresses.
- `microsoft-wifi-connect` §Random hardware addresses
  > The signal contains the unique physical hardware (MAC) address for your device.
- `microsoft-wifi-connect` §Random hardware addresses
  > If your Wi-Fi hardware supports it, you can turn on random hardware addresses to make it
  > harder for people to track you when your device scans for networks and connects.
- Note: What is wrong: not confirmed. That the maker sets the address, that this holds for most devices, and that the address is unique worldwide are stated by RFC 9724 alone. The Microsoft page says only that the device has a unique hardware address; it names no maker and does not say how far the uniqueness reaches. RFC 9724 is an informational document, not one that defines MAC addresses, and it carries no marker.
- Note: The second half, a random address used for privacy, is confirmed by both sources. No source contradicts the first half: it lacks only a second source.
- Note: The word Most has no noun of its own. Read after the statement before it, it could be taken for frames; it means interfaces or devices.
- Note: RFC 9724 is not obsoleted. The Microsoft page is live and was revised in December 2026.

### entry "offer": statement "offer-1" — ✅

Text: A DHCP Offer (DHCPOFFER) is the message a DHCP server sends in reply to a Discover, offering the device an available IP address and other settings.

- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network address
  > in the 'yiaddr' field (and other configuration parameters in DHCP options).
- `rfc-2131` §3.1
  > DHCPOFFER - Server to client in response to DHCPDISCOVER with offer of configuration
  > parameters.
- `microsoft-dhcp-troubleshoot` §More information
  > A DHCP Offer broadcast response is received from the DHCP server, offering an available IP
  > address lease.
- Note: RFC 2131 defines this message.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "offer": statement "offer-2" — ✅

Text: The Offer also says how long the address may be kept.

- `rfc-2132` §9.2
  > In a server reply (DHCPOFFER), a DHCP server uses this option to specify the lease time it
  > is willing to offer.
- `rfc-2131` §4.3.1
  > IP address lease time MUST MUST (DHCPREQUEST) MUST NOT
- `rfc-2131` §4.3.1
  > The server must also choose an expiration time for the lease
- Note: RFC 2132 defines the lease time option, and RFC 2131 defines the Offer. The table row in RFC 2131 gives its columns as Offer, Acknowledge and refusal: the lease time is required in the Offer.
- Note: Neither RFC is obsoleted.

### entry "offer": statement "offer-3" — ✅

Text: A device may receive several Offers and picks one.

- `rfc-2131` §3.1
  > The client receives one or more DHCPOFFER messages from one or more servers.
- `rfc-2131` §3.1
  > The client chooses one server from which to request configuration parameters, based on the
  > configuration parameters offered in the DHCPOFFER messages.
- `microsoft-dhcp-training` §How DHCP works
  > If the client receives multiple DHCPOFFER packets, it selects the first response.
- Note: RFC 2131 defines the exchange. How the device picks differs between the two sources, and the claim does not say.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "request": statement "request-1" — ✅

Text: A DHCP Request (DHCPREQUEST) is the message a device sends to accept one server’s Offer and ask for that address.

- `rfc-2131` §3.1
  > DHCPREQUEST - Client message to servers either (a) requesting offered parameters from one
  > server and implicitly declining offers from all others
- `microsoft-dhcp-basics` §More Information
  > The client responds to the DHCPOFFER by sending a DHCPREQUEST.
- `microsoft-dhcp-troubleshoot` §More information
  > The DHCP client broadcast Request asks for the offered IP address lease and the DHCP
  > broadcast Acknowledgement at the end.
- Note: RFC 2131 defines this message.
- Note: It gives the first use only. The third statement adds renewal, and confirming an earlier address after a restart is left out.
- Note: RFC 2131 is not obsoleted, and both Microsoft pages are live.

### entry "request": statement "request-2" — ✅

Text: It is broadcast, so the other servers learn that their Offers were declined.

- `rfc-2131` §3.1
  > This DHCPREQUEST message is broadcast and relayed through DHCP/BOOTP relay agents.
- `rfc-2131` §3.1
  > Those servers not selected by the DHCPREQUEST message use the message as notification that
  > the client has declined that server's offer.
- `microsoft-dhcp-training` §How DHCP works
  > Servers that the client hasn't accepted use this message as the notification that the client
  > has declined that server’s offer.
- Note: RFC 2131 defines the exchange. The claim speaks of the Request that answers an Offer; a renewal Request is first sent to one server only.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

### entry "request": statement "request-3" — ✅

Text: A device also sends a Request later, to renew its lease.

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST message
  > to the server to extend its lease.
- `microsoft-dhcp-training` §DHCP lease renewal
  > To attempt to renew the IP address lease, the client sends a unicast DHCPREQUEST message.
- Note: RFC 2131 defines the renewal procedure.
- Note: RFC 2131 is not obsoleted, and the Microsoft page is live.

## Names and ties

- entry "arp": names — ✅. Note: both names are given together by the first statement, and RFC 1122 pairs them.
- entry "arp": lessons — ✅. Note: the lesson term is the same protocol, and its idea says the same as the first statement in fewer words.
- entry "broadcast": names — ✅. Note: the first statement uses the term for the thing.
- entry "broadcast": lessons — ✅. Note: both terms name the same kind of message. Both ideas match the first statement, and one adds the reason the second statement gives.
- entry "default-gateway": names — ✅. Note: the first statement uses the term, and Microsoft gives it as the name of this router.
- entry "default-gateway": lessons — ✅. Note: both terms name the same router. One idea is plainer and speaks of a home network; neither contradicts the definition.
- entry "dhcp": names — ✅. Note: both names are given together by the first statement, and RFC 2131 pairs them.
- entry "dhcp-server": names — ✅. Note: the first statement uses the term, and RFC 2131 defines it.
- entry "dhcp-server": lessons — ✅. Note: the same thing. The idea places it in the router of its own example, as the third statement does for a home.
- entry "discover": names — ✅. Note: the first statement gives the two longer names together, and the second uses the short one. RFC 2131 and Microsoft use them for this message.
- entry "discover": lessons — ✅. Note: both terms name this message, and both ideas say it asks for an address.
- entry "lease": names — ✅. Note: the first statement uses the term for the period, as RFC 2131 does.
- entry "lease": lessons — ✅. Note: both terms name the same period of lending.
- entry "lease-renewal": names — ✅. Note: the first statement uses the term, and Microsoft uses it for the same thing.
- entry "lease-renewal": lessons — ✅. Note: both terms name the same request to keep the address. The halfway point in one is the default the second statement gives.
- entry "mac-address": names — ✅. Note: both names are given together by the first statement, and RFC 9542 gives the full form.
- entry "mac-address": lessons — ✅. Note: the same address. The idea is plainer: it leaves out the random address and does not deny it.
- entry "offer": names — ✅. Note: the first statement gives the two longer names together, and the second uses the short one.
- entry "offer": lessons — ✅. Note: both terms name this message. One idea sets it in a home, where the router is the server; the time limit is in the second statement.
- entry "request": names — ✅. Note: the first statement gives the two longer names together, and the second and third refer to it by the short one.
- entry "request": lessons — ✅. Note: both terms name this message. One idea says router for DHCP server, as its lesson does, and gives the reason the second statement gives. The other covers both uses.

## Sources

- `google-nest-lan-ip`: live on Google's own help site; describes a current product. Checked 2026-12-25.
- `microsoft-arp`: live; covers Windows 11 and Windows Server 2025; updated October 2025. Checked 2026-12-25.
- `microsoft-dhcp-basics`: live; updated December 2026. Its product list is old, but the message exchange it describes is still how DHCP works, and it names RFC 2131 as the current standard. Checked 2026-12-25.
- `microsoft-dhcp-server`: live; covers Windows Server 2025; dated May 2025. Checked 2026-12-25.
- `microsoft-dhcp-training`: live; updated October 2026. Checked 2026-12-25.
- `microsoft-dhcp-troubleshoot`: live; updated September 2025. Checked 2026-12-25.
- `microsoft-network-settings`: live; updated November 2026. Checked 2026-12-25.
- `microsoft-route`: live; covers Windows 11 and Windows Server 2025; updated February 2026. Checked 2026-12-25.
- `microsoft-tcpip-subnetting`: live; updated February 2026. Checked 2026-12-25.
- `microsoft-wifi-connect`: live; updated December 2026. Checked 2026-12-25.
- `rfc-1122`: RFC Editor page: Internet Standard, not obsoleted. Its updates cover TCP, type of service, source quench, the IPv4 ID field and MPLS or BFD, none of the sections cited here. Checked 2026-12-25.
- `rfc-2131`: RFC Editor page: Draft Standard, not obsoleted; updated by RFC 3396, 4361, 5494 and 6842, whose abstracts I read. None changes a claim here. Checked 2026-12-25.
- `rfc-2132`: RFC Editor page: Draft Standard, not obsoleted; updated by RFC 3442, 3942, 4361, 4833 and 5494. None changes a claim here. Checked 2026-12-25.
- `rfc-4861`: RFC Editor page: Draft Standard, not obsoleted. It is used here only to place ARP as an IPv4 protocol, which its updates do not touch. Checked 2026-12-25.
- `rfc-826`: RFC Editor page: Internet Standard, not obsoleted; updated by RFC 5227 and 5494, whose abstracts I read. Checked 2026-12-25.
- `rfc-919`: RFC Editor page: Internet Standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9542`: RFC Editor page: Best Current Practice, April 2024, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9724`: RFC Editor page: Informational, March 2025, not obsoleted, no updates. Checked 2026-12-25.

## Limit overrides

None
