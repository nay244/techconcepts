```json fact-check
{
  "slug": "glossary/layers",
  "base": "3cd5a16e4d992ee10d552ffa4310223aac1310f9e8e2d55a73ac2e875f4b8cd6",
  "hash": "1f715326217424208d1ed1ebed9d7b8be55bebb6783cb16a5d613018524b0e03",
  "checked": "2026-12-26",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"encapsulation\": names": "✅",
    "entry \"encapsulation\": statement \"encapsulation-1\"": "✅",
    "entry \"encapsulation\": statement \"encapsulation-2\"": "✅",
    "entry \"encapsulation\": lessons": "✅",
    "entry \"layer\": names": "✅",
    "entry \"layer\": statement \"layer-1\"": "✅",
    "entry \"layer\": statement \"layer-2\"": "✅",
    "entry \"layer\": lessons": "✅"
  },
  "sources": [
    { "id": "itu-x200", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-osi", "current": true, "checked": "2026-12-26" },
    { "id": "nist-sp800-77r1", "current": true, "checked": "2026-12-26" },
    { "id": "paloalto-layer-7", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1122", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1812", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-791", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9293", "current": true, "checked": "2026-12-26" }
  ],
  "quotes": {
    "checked": "2026-12-26",
    "count": 22,
    "digest": "9e467d11822ba4f1307c90d89100b912ec698cfa6572db5c37f315348a3671e6",
    "files": {
      "nist-sp800-77r1": "2343fd37c8cf23a8bfb594b481a867298f4177adf3146228bd365d2b9affe30e",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "paloalto-layer-7": "3bcf6259eb747fb1ef541ba0e398869b12fa75edfb5041bc1678a5765c8f0f08",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "rfc-1812": "72c2c27fecd3eef085f978a8c0ee5f364877708bfc0251af1c8437b56ad2f56d",
      "itu-x200": "12f95d7e80f10fcc51355316e172d2f3fe93e6c606c00493ceafc227cfcde759",
      "microsoft-osi": "c0b92f0ae90dae1a0ad2b52d38592e6150dcfd9692ac09091478aff5008c8ae6"
    }
  }
}
```

# Re-check: glossary/layers

## The items

### entry "encapsulation": names — ✅

- Note: The one name is the term itself. The entry's first statement gives it to the wrapping of data on the way down the layers, and the cited Palo Alto section uses the same word for the same process. RFC 1122 uses it too, for a segment inside a datagram.

### entry "encapsulation": statement "encapsulation-1" — ✅

Text: Encapsulation is wrapping data on its way down the layers: a layer carries what the layer above handed it inside a larger unit of its own, adding its own information, usually a header.

- `nist-sp800-77r1` §2.1
  > When a user wants to transfer data across networks, the data is passed from the highest layer
  > through intermediate layers to the lowest layer, with each layer adding additional information.6
  > … Essentially, the data produced by a layer is
  > encapsulated in a larger container by the layer below it.
- `nist-sp800-77r1` §2.1, footnote 6
  > At each layer, the logical units are typically composed of a header and a payload. The payload consists of the information
  > passed down from the previous layer, while the header contains layer-specific information such as addresses.
- `rfc-1122` §1.3.3
  > A
  > message consists of a transport protocol header followed
  > by application protocol data.
- `paloalto-layer-7` §How Does Data Flow Through the OSI Model?
  > Data flows through the OSI model in a process known as encapsulation and de-encapsulation, which happens when data is sent from a source device to a destination device.
- `paloalto-layer-7` §How Does Data Flow Through the OSI Model?
  > The transport layer (Layer 4) receives this data, divides it into manageable segments, and adds a TCP or UDP header, which includes port numbers. The network layer (Layer 3) then adds an IP header containing source and destination IP addresses, converting the segment into a packet.
- `paloalto-layer-7` §How Does Data Flow Through the OSI Model?
  > The data link layer (Layer 2) encapsulates this packet in a frame, adding MAC addresses in its header and a Frame Check Sequence (FCS) in its trailer.
- Note: Two independent publishers state it. NIST gives the larger container, the information each layer adds and the header that is typical; Palo Alto Networks gives the name, the downward direction and the header added layer by layer.
- Note: The word "usually" matches NIST's own hedge, and it leaves room for the trailer that a frame also carries. The statement leaves out that a layer may split what it is handed over several units, and that the lowest layer only sends the bits.
- Note: The NIST publication is the final Revision 1 and is not withdrawn. RFC 1122 is an Internet Standard and is not obsoleted. The Palo Alto page is live and is an explainer, not a sales page.

### entry "encapsulation": statement "encapsulation-2" — ✅

Text: For example, a TCP segment travels inside an IP datagram, and on each link the IP packet travels inside a frame.

- `rfc-1122` §1.3.3
  > A segment consists of a TCP header followed
  > by application data. A segment is transmitted by
  > encapsulation inside an IP datagram.
- `rfc-1122` §1.3.3
  > A frame is the unit of transmission in a link layer
  > protocol, and consists of a link-layer header followed by
  > a packet.
- `rfc-9293` §3.1
  > TCP segments are sent as internet datagrams. … A TCP header follows the IP
  > headers, supplying information specific to TCP.
- `rfc-791` §2.2
  > The local network interface creates a local network header, and
  > attaches the datagram to it, then sends the result via the local
  > network.
- `rfc-791` §2.2
  > This local network interface creates a local network header and
  > attaches the datagram sending the result to the destination host.
- `rfc-1812` §2.3
  > Encapsulating and decapsulating the IP datagrams with the
  > connected network framing (e.g., an Ethernet header and
  > checksum),
- Note: RFC 9293 is the current definition of TCP: its section 3.1 defines the segment's header and places it after the IP header. This confirms the first half, as does RFC 1122.
- Note: RFC 791 defines IPv4 and, in section 2.2, how a datagram is carried over each network on its path, with a fresh local network header on each one. It does not use the word frame; RFC 1122 gives that word, and RFC 1812 says the framing is put on and taken off for each network a router connects. RFC 1122 and RFC 1812 confirm the second half as two separate standards.
- Note: The statement leaves out fragmentation, where one datagram travels as several packets. RFC 1122 allows for both, since its packet is a whole datagram or a fragment of one, and either way it travels in a frame.
- Note: None of the four RFCs is obsoleted. The updates to RFC 1122, RFC 791 and RFC 1812 change other things (the ID field, the type of service field, source quench, directed broadcasts, retransmission timing, MPLS checks), not the segment, the datagram, the packet or the frame.

### entry "encapsulation": lessons — ✅

- Note: The `osi-model` term is the same idea in one line: each layer's data is carried within the unit of the layer below. That agrees with the first statement.
- Note: The `what-is-ip` term is the same act seen at one step, the packet put in a frame for the next link. The second statement gives exactly that step as an example, so the line is narrower than the definition and does not contradict it.

### entry "layer": names — ✅

- Note: The one name is the term itself. The first statement uses it for one level of a protocol stack, and X.200, the Microsoft page and RFC 1122 all use the word for that thing.

### entry "layer": statement "layer-1" — ✅

Text: A layer is one level in a stack of network protocols, with its own set of functions.

- `itu-x200` §5.2.1.2
  > (N)-layer: A subdivision of the OSI architecture, constituted by subsystems of the same rank (N).
- `itu-x200` §5.2.2.1
  > According to this technique, each open system is viewed as logically composed of an ordered set of (N)-subsystems,
  > represented for convenience in the vertical sequence shown in Figure 3. … (N)-subsystems of the same rank (N) collectively form the (N)-layer of the Reference Model
  > of Open Systems Interconnection.
- `microsoft-osi` §Introduction
  > The ISO Open Systems Interconnection (OSI) Reference model describes networking as "a series of protocol layers with a specific set of functions allocated to each layer.
- `rfc-1122` §1.1.3
  > To communicate using the Internet system, a host must implement
  > the layered set of protocols comprising the Internet protocol
  > suite.
- `rfc-1122` §1.1.3
  > The application layer is the top layer of the Internet
  > protocol suite. … The application layer of the
  > Internet suite essentially combines the functions of the
  > top two layers -- Presentation and Application -- of the
  > OSI reference model.
- Note: X.200 is the defining standard for the layer as an idea in the OSI model: it defines the term and orders the layers one above another. The set of functions for each layer is in the Microsoft passage, and RFC 1122 speaks of layers and their functions in the Internet suite, so two independent sources agree on the whole statement.
- Note: "Level in a stack" is an everyday way to say what X.200 calls a rank in a vertical sequence. The statement leaves out sublayers.
- Note: ITU-T lists X.200 (07/94) as in force. The Microsoft page is live. RFC 1122 is an Internet Standard and is not obsoleted.

### entry "layer": statement "layer-2" — ✅

Text: Each layer except the top offers services to the layer above, which uses them without needing the details of how they are done.

- `itu-x200` §5.2.2.3
  > Except for the highest layer, each (N)-layer provides (N+1)-entities in the (N+1)-layer with an (N)-service at
  > (N)-SAP(s).
- `itu-x200` §5.2.2.5
  > The services of an (N)-layer are provided to the (N+1)-layer using the (N)-functions performed within the
  > (N)-layer and as necessary the services available from the (N–1)-layer.
- `itu-x200` §7.4.2.1
  > The transport-service provides transparent transfer of data between session-entities and relieves them from any
  > concern with the detailed way in which reliable and cost effective transfer of data is achieved.
- `itu-x200` §7.5.2.3
  > It makes invisible to transport-entities how underlying resources such as
  > data-link-connections are used to provide network-connections.
- `microsoft-osi` §Introduction
  > Each layer offers specific services to higher layers while shielding these layers from the details of how the services are implemented.
- Note: X.200 is the defining standard for the services one layer gives the next. It states the first half outright, with the same exception for the highest layer.
- Note: The second half, that the details stay hidden, is stated for every layer by Microsoft. X.200 states it for the transport and network layers, each towards the layer above it. The two sources agree and nothing cited speaks against it.
- Note: The statement leaves out that a real program sometimes does look at a lower layer's details. That is the rarer case, and the statement describes the design.
- Note: ITU-T lists X.200 (07/94) as in force, and the Microsoft page is live.

### entry "layer": lessons — ✅

- Note: The `osi-model` term is a layer in the same sense, seen inside the seven-layer model: a job of its own and a place in the order. That matches a level with its own functions. The number seven belongs to that model, and the definition gives no number that it could contradict.

## The sources

All checked on 2026-12-26.

- `itu-x200`: current. ITU-T's page for X.200 lists the 07/94 edition as in force and the 11/88 edition as superseded.
- `microsoft-osi`: current. The page is live on Microsoft Learn, last updated 2025-01-31, with no notice of retirement.
- `nist-sp800-77r1`: current. The CSRC page lists Revision 1 (June 2020) as final. It replaces the 2005 edition, and shows no withdrawal or later revision.
- `paloalto-layer-7`: current. The page is live and describes the OSI model as it is taught today.
- `rfc-1122`: current. Internet Standard, not obsoleted. It is updated by nine RFCs, none of which changes section 1.1.3 or 1.3.3.
- `rfc-1812`: current. Proposed Standard, not obsoleted. It is updated by RFC 2644 and RFC 6633, neither of which changes section 2.3.
- `rfc-791`: current. Internet Standard, not obsoleted. It is updated by RFC 1349, RFC 2474 and RFC 6864, none of which changes how a datagram is carried.
- `rfc-9293`: current. Internet Standard, not obsoleted and not updated. It replaces RFC 793.
