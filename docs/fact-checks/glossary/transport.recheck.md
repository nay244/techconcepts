```json fact-check
{
  "slug": "glossary/transport",
  "base": "3c9e8fa04f03ecabe10cc87592431f4bf0e7c15f1651d6f76e46c42c89594592",
  "hash": "e8f0db81fcac5570cd0d49f3aaaa12a59959e88fe0bd4688b03ec9614e8cdf53",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"ack\": names": "✅",
    "entry \"ack\", sense \"tcp\": label": "✅",
    "entry \"ack\", sense \"tcp\": statement \"ack-tcp-1\"": "✅",
    "entry \"ack\", sense \"tcp\": statement \"ack-tcp-2\"": "✅",
    "entry \"ack\", sense \"tcp\": statement \"ack-tcp-3\"": "✅",
    "entry \"ack\", sense \"tcp\": lessons": "✅",
    "entry \"ack\", sense \"dhcp\": label": "✅",
    "entry \"ack\", sense \"dhcp\": statement \"ack-dhcp-1\"": "✅",
    "entry \"ack\", sense \"dhcp\": statement \"ack-dhcp-2\"": "✅",
    "entry \"ack\", sense \"dhcp\": lessons": "✅"
  },
  "sources": [
    { "id": "microsoft-dhcp-basics", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-2131", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9293", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 9,
    "digest": "c339b45f1ed096ac7074e2982ba8d858677246202cada745ef9e967c9aeec8f1",
    "files": {
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-2131": "a043b705785b81762505ded4cf71d61392b2b1da2b4ce1e32c13bc984de5f4a5",
      "microsoft-dhcp-basics": "92608907da89e7da1d4832dcdf44c18ba08064988c4309aaa6cd9127be945f03"
    }
  }
}
```

# Re-check: glossary/transport

Ten items judged, all in the entry "ack".

### entry "ack": names — ✅

- Note: "ACK" is given by both senses' first statements, as the TCP flag and as the DHCP message. "DHCPACK" is given by the first DHCP statement as the message's full type name, and both of that statement's sources use it.

### entry "ack", sense "tcp": label — ✅

- Note: "In TCP" is where this sense applies, and all three of its statements are about TCP's flag and acknowledgment number.

### entry "ack", sense "tcp": statement "ack-tcp-1" — ✅

"In TCP, ACK (acknowledge) is a flag in a segment’s header: the segment’s acknowledgment number gives the next byte the sender expects."

- `rfc-9293` §4
  > A control bit (acknowledge) occupying no sequence space, which indicates that the acknowledgment field of this segment specifies the next sequence number the sender of this segment is expecting to receive
- `rfc-9293` §3.1
  > If the ACK control bit is set, this field contains the value of the next sequence number the sender of the segment is expecting to receive.
  > …
  > Control bits: The control bits are also known as "flags".
- Note: RFC 9293 is the defining standard. It defines the TCP header, with the ACK bit and the acknowledgment number field, and its glossary expands ACK as the claim does.
- Note: The claim says "byte" for a sequence number. §3.4 numbers every octet of data, so this is the same thing in plain words; it leaves out that SYN and FIN each use up a number too.
- Note: RFC 9293 is an Internet Standard; the RFC Editor lists nothing that obsoletes or updates it.

### entry "ack", sense "tcp": statement "ack-tcp-2" — ✅

"That confirms that every byte before it has arrived."

- `rfc-9293` §3.4
  > The acknowledgment mechanism employed is cumulative so that an acknowledgment of sequence number X indicates that all octets up to but not including X have been received.
- Note: RFC 9293 is the defining standard for TCP's sequence numbers and cumulative acknowledgment. The absolute "every" is the section's own.
- Note: RFC 9293 is current, with nothing that obsoletes or updates it.

### entry "ack", sense "tcp": statement "ack-tcp-3" — ✅

"Once a connection is open, every segment carries one."

- `rfc-9293` §3.1
  > Once a connection is established, this is always sent.
- `rfc-9293` §3.8
  > Note that, once in the ESTABLISHED state, all segments must carry current acknowledgment information.
- Note: RFC 9293 is the defining standard for the segment's fields and for what each segment carries during data exchange. The absolute "every" is stated in both sections.
- Note: "Open" is the everyday word for the established state.
- Note: RFC 9293 is current, with nothing that obsoletes or updates it.

### entry "ack", sense "tcp": lessons — ✅

- Note: The `what-is-tcp` term is TCP's ACK, the same sense, and its idea line agrees with the second statement.

### entry "ack", sense "dhcp": label — ✅

- Note: "In DHCP" is where this sense applies, and both of its statements are about the DHCP message.

### entry "ack", sense "dhcp": statement "ack-dhcp-1" — ✅

"In DHCP, the ACK (DHCPACK) is the message a DHCP server sends to confirm a client’s request for an address."

- `rfc-2131` §3.1
  > The server selected in the DHCPREQUEST message commits the binding for the client to persistent storage and responds with a DHCPACK message containing the configuration parameters for the requesting client.
- `microsoft-dhcp-basics` §DHCPACK
  > The DHCP server responds to the DHCPREQUEST with a DHCPACK, thus completing the initialization cycle.
  > …
  > The DHCP Option section identifies the packet as an ACK.
- Note: RFC 2131 is the defining standard for DHCP's messages, DHCPACK among them, and for this exchange. Microsoft's page is a second, independent source that says the same.
- Note: The claim leaves out the rarer DHCPACK that answers a client which already has an address and asks only for other settings (§3.4).
- Note: RFC 2131 is not obsoleted. Its updates (RFC 3396, 4361, 5494 and 6842) concern long options, client identifiers and ARP number assignment, and none changes this. Microsoft's page is live.

### entry "ack", sense "dhcp": statement "ack-dhcp-2" — ✅

"It carries the address the client may now use, its other settings and how long the lease lasts."

- `rfc-2131` §3.1
  > DHCPACK - Server to client with configuration parameters, including committed network address.
  > …
  > The client SHOULD perform a final check on the parameters (e.g., ARP for allocated network address), and notes the duration of the lease specified in the DHCPACK message.
- `microsoft-dhcp-basics` §DHCPACK
  > The YIADDR field contains the client's address
  > …
  > DHCP: IP Address Lease Time = 16 Days, 0:00:00
  > …
  > DHCP: Subnet Mask = 255.255.240.0
  > …
  > DHCP: Router = 192.168.48.1
- Note: RFC 2131 is the defining standard for what the DHCPACK holds.
- Note: The claim leaves out the client's last check that nobody else is using the address, and the settings-only DHCPACK of §3.4, which has no lease time.
- Note: RFC 2131 is not obsoleted and none of its updates changes this. Microsoft's page is live.

### entry "ack", sense "dhcp": lessons — ✅

- Note: Both listed terms are DHCP's acknowledge message. The `dhcp` idea speaks of the router, which is the DHCP server on a usual home network, so it is a plainer form of the definition and does not contradict it. The `what-is-dhcp` idea says the same as the first statement.

## The sources

- `microsoft-dhcp-basics`: the page was live on Microsoft Learn on 2026-12-25, not marked archived or retired, last updated 2026-12-14. It names RFC 2131 as the current DHCP standard.
- `rfc-2131`: the RFC Editor's record, read 2026-12-25, lists nothing that obsoletes it. It is updated by RFC 3396, 4361, 5494 and 6842, and none affects these claims.
- `rfc-9293`: the RFC Editor's record, read 2026-12-25, lists it as an Internet Standard with nothing that obsoletes or updates it.
