```json fact-check
{
  "slug": "glossary/packets",
  "base": "36549f68dccdabca008ccae52ad0855e506289ae8b3ba37b33016ba9c65ddbe4",
  "hash": "dc930ab676dbbdc50b2bc1dfb7240765b1c3601f32c9770e89583db38117205c",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"header\": names": "✅",
    "entry \"header\", sense \"layer\": label": "✅",
    "entry \"header\", sense \"layer\": statement \"header-layer-1\"": "✅",
    "entry \"header\", sense \"layer\": statement \"header-layer-2\"": "✅",
    "entry \"header\", sense \"layer\": lessons": "✅",
    "entry \"header\", sense \"http\": label": "✅",
    "entry \"header\", sense \"http\": statement \"header-http-1\"": "✅",
    "entry \"header\", sense \"http\": statement \"header-http-2\"": "✅",
    "entry \"header\", sense \"http\": lessons": "✅"
  },
  "sources": [
    { "id": "nist-sp800-77r1", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-1122", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9110", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9293", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 12,
    "digest": "2cb26829f20193d03d924ff79c6b2031b3c36033d6f95baef659dba4a4ef69cf",
    "files": {
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "nist-sp800-77r1": "2343fd37c8cf23a8bfb594b481a867298f4177adf3146228bd365d2b9affe30e",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a"
    }
  }
}
```

# Re-check: glossary/packets

## Items judged

### entry "header": names — ✅

- Note: "Header" is the word both senses define. "Header field" is given by the first HTTP statement, in the plural, with "headers" as its short form. RFC 9110 §6.3 gives both for the same thing. "Header field" is a name in the HTTP sense only: in the layer sense it would mean one field inside a header.

### entry "header", sense "layer": label — ✅

- Note: both statements of this sense are about the headers that protocols at different layers add, which is where the label places them.

### entry "header", sense "layer": statement "header-layer-1" — ✅

"A header is control information, such as addresses, that a protocol puts at the front of the data it carries."

- `rfc-9293` §4
  > Control information at the beginning of a message, segment, fragment, packet, or block of data.
- `nist-sp800-77r1` §2.1, footnote 6
  > At each layer, the logical units are typically composed of a header and a payload. The payload consists of the information passed down from the previous layer, while the header contains layer-specific information such as addresses.
- Note: two independent sources, an IETF standard and a NIST guide, both define a header as a protocol's own information kept with, and apart from, the data carried. They support the details unevenly: the position at the front is worded by RFC 9293, and NIST shows it only by naming the header ahead of the payload; the addresses example is NIST's.
- Note: it leaves out that a protocol may also add information after the data, which the statement does not rule out.
- Note: RFC 9293 is an Internet Standard and is not obsoleted or updated. NIST SP 800-77 Rev. 1 is the final version, not withdrawn.

### entry "header", sense "layer": statement "header-layer-2" — ✅

"As data passes down the layers, they add their own headers, so a frame starts with a link-layer header, then an IP header, then a TCP header."

- `nist-sp800-77r1` §2.1
  > When a user wants to transfer data across networks, the data is passed from the highest layer through intermediate layers to the lowest layer, with each layer adding additional information.
- `nist-sp800-77r1` §2.1
  > Essentially, the data produced by a layer is encapsulated in a larger container by the layer below it.
- `rfc-1122` §1.3.3
  > A frame is the unit of transmission in a link layer protocol, and consists of a link-layer header followed by a packet.
- `rfc-1122` §1.3.3
  > An IP datagram consists of an IP header followed by transport layer data
- `rfc-1122` §1.3.3
  > A segment consists of a TCP header followed by application data. A segment is transmitted by encapsulation inside an IP datagram.
- Note: both sources describe the wrapping of each layer's data by the layer below. RFC 1122 gives the order link, IP, TCP outright; NIST gives the same order through its list of the layers, with TCP above IP above the data link.
- Note: said loosely, it describes a frame that carries TCP. It leaves out frames that carry UDP or no transport header at all, and later IP fragments. It uses no absolute that rules them out.
- Note: RFC 1122 is an Internet Standard, not obsoleted. It is updated by nine RFCs, and none changes these terms; RFC 9293, which replaces its TCP requirements, still places the TCP header after the IP header (§3.1).

### entry "header", sense "layer": lessons — ✅

- Note: the osi-model term names the same thing in the same sense, and its idea line, information a layer puts ahead of what it carries, agrees with the definition.

### entry "header", sense "http": label — ✅

- Note: both statements of this sense are about HTTP's header fields.

### entry "header", sense "http": statement "header-http-1" — ✅

"In HTTP, header fields (headers, for short) are name and value pairs sent before the content of a request or a response."

- `rfc-9110` §6.3
  > Fields (Section 5) that are sent or received before the content are referred to as "header fields" (or just "headers", colloquially).
- `rfc-9110` §5
  > HTTP uses "fields" to provide data in the form of extensible name/ value pairs with a registered key namespace.
- `rfc-9110` §3.4
  > The request might also contain header fields (Section 6.3) for request modifiers, client information, and representation metadata
- `rfc-9110` §3.4
  > The response might also contain header fields for server information, resource metadata, and representation metadata
- Note: RFC 9110 is the current standard for HTTP's semantics. It defines what a field is (§5), what makes one a header field (§6.3), and the request and response messages that hold them (§3.4), so the marker is right on all three citations.
- Note: it leaves out that a message may have no content, in which case the header fields are still sent.
- Note: RFC 9110 is an Internet Standard and is not obsoleted or updated.

### entry "header", sense "http": statement "header-http-2" — ✅

"They can describe the sender or the content, change what the message means, or add context."

- `rfc-9110` §6.3
  > Each header field might modify or extend message semantics, describe the sender, define the content, or provide additional context.
- Note: RFC 9110 §6.3 is the section that defines header fields and what they may do, so the marker is right.
- Note: the statement says "change" for both modifying and extending the meaning, and "describe" where the standard has the content defined. Both are plain wordings of the same facts.
- Note: RFC 9110 is an Internet Standard and is not obsoleted or updated.

### entry "header", sense "http": lessons — ✅

- Note: the what-is-http term names the same thing in the same sense. Its idea line, extra information sent with a request or a response, is thinner than the definition and does not contradict it.

## Sources

- `nist-sp800-77r1`: the PDF was read from nvlpubs.nist.gov. NIST's own page for the publication is live, lists Rev. 1 as final (June 2020), and shows no withdrawal or later revision. Checked 2026-12-25.
- `rfc-1122`: the RFC Editor lists it as an Internet Standard, obsoleted by nothing. Checked 2026-12-25.
- `rfc-9110`: the RFC Editor lists it as an Internet Standard, obsoleted and updated by nothing. Checked 2026-12-25.
- `rfc-9293`: the RFC Editor lists it as an Internet Standard, obsoleted and updated by nothing. Checked 2026-12-25.
