```json fact-check
{
  "slug": "glossary/transport",
  "base": "3c9e8fa04f03ecabe10cc87592431f4bf0e7c15f1651d6f76e46c42c89594592",
  "hash": "c0f159dbbc64626592d13f51ea225366072623a3d27df31fa23f283f256b54c2",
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
    "count": 15,
    "digest": "5adee6d62c24230f8af2ee4d7661ecb56acdbc1a1f0c8cad29a2bf62d3c3f8c7",
    "files": {
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-2131": "a043b705785b81762505ded4cf71d61392b2b1da2b4ce1e32c13bc984de5f4a5",
      "microsoft-dhcp-basics": "92608907da89e7da1d4832dcdf44c18ba08064988c4309aaa6cd9127be945f03"
    }
  }
}
```

# Re-check: glossary/transport

### entry "ack": names — ✅

- Note: the names are ACK and DHCPACK. Statement ack-tcp-1 gives ACK for the TCP flag, and ack-dhcp-1 gives both ACK and DHCPACK for the DHCP message. RFC 9293 §4 lists the first under that name, RFC 2131 Table 2 lists DHCPACK, and Microsoft's page uses both forms for the DHCP message.

### entry "ack", sense "tcp": label — ✅

- Note: the label places this sense in TCP, and all three of its statements are about TCP segments.

### entry "ack", sense "tcp": statement "ack-tcp-1" — ✅

Text: In TCP, ACK (acknowledge) is a flag in a segment’s header: the segment’s acknowledgment number gives the next byte the sender expects.

- `rfc-9293` §4
  > A control bit (acknowledge) occupying no sequence space,
  > which indicates that the acknowledgment field of this segment
  > specifies the next sequence number the sender of this segment
  > is expecting to receive
- `rfc-9293` §3.1
  > If the ACK control bit is set, this field contains the value of the
  > next sequence number the sender of the segment is expecting to
  > receive.
- `rfc-9293` §3.1
  > Control bits:  The control bits are also known as "flags".
- Note: RFC 9293 is the document that defines TCP, its header format and the ACK control bit, so the defining marker is right. Section 4 gives the word in brackets.
- Note: the text says byte where the RFC numbers octets with sequence numbers, and "the sender" is the sender of this segment. It leaves implicit that the number counts only while the flag is set. None of this misleads a beginner.
- Note: RFC 9293 is Internet Standard STD 7, neither obsoleted nor updated in the RFC index on 2026-12-25.

### entry "ack", sense "tcp": statement "ack-tcp-2" — ✅

Text: That confirms that every byte before it has arrived.

- `rfc-9293` §3.4
  > The acknowledgment
  > mechanism employed is cumulative so that an acknowledgment of
  > sequence number X indicates that all octets up to but not including X
  > have been received.
- Note: RFC 9293 defines TCP's sequence numbers and its cumulative acknowledgment, so the defining marker is right. The "every" is the RFC's own meaning.
- Note: current, as above, on 2026-12-25.

### entry "ack", sense "tcp": statement "ack-tcp-3" — ✅

Text: Once a connection is open, every segment carries one.

- `rfc-9293` §3.1
  > Once a connection is established, this is always sent.
- `rfc-9293` §3.8
  > Note that,
  > once in the ESTABLISHED state, all segments must carry current
  > acknowledgment information.
- Note: RFC 9293 defines the header field and when it is sent, so the defining marker is right. The "every" is stated by both cited sections.
- Note: it leaves out a rare case. Elsewhere in the RFC, a reset that aborts a connection can be sent without the ACK bit.
- Note: current, as above, on 2026-12-25.

### entry "ack", sense "tcp": lessons — ✅

- Note: the term in what-is-tcp is the TCP acknowledgment, the same thing in the same sense, and its idea line agrees with ack-tcp-2.

### entry "ack", sense "dhcp": label — ✅

- Note: the label places this sense in DHCP, and both of its statements are about the DHCP message.

### entry "ack", sense "dhcp": statement "ack-dhcp-1" — ✅

Text: In DHCP, the ACK (DHCPACK) is the message a DHCP server sends to confirm a client’s request for an address.

- `rfc-2131` §3.1
  > The server selected in the DHCPREQUEST message commits the
  > binding for the client to persistent storage and responds with a
  > DHCPACK message containing the configuration parameters for the
  > requesting client.
- `rfc-2131` §3.1
  > DHCPACK      -  Server to client with configuration parameters,
  > including committed network address.
- `microsoft-dhcp-basics` §DHCPACK
  > The DHCP server responds to the DHCPREQUEST with a DHCPACK, thus completing the initialization cycle.
- `microsoft-dhcp-basics` §DHCPACK
  > The DHCP Option section identifies the packet as an ACK.
- Note: RFC 2131 defines DHCP for IPv4 and its messages, DHCPACK included, so the defining marker is right. Microsoft's page states it independently.
- Note: it leaves out that a server also answers with this message when a client renews a lease or asks only for settings.
- Note: RFC 2131 is not obsoleted. RFC 3396, 4361, 5494 and 6842 update it, on long options, client identifiers and hardware types; none changes what this message is for. Its errata change nothing here. Checked 2026-12-25.

### entry "ack", sense "dhcp": statement "ack-dhcp-2" — ✅

Text: It carries the address the client may now use, its other settings and how long the lease lasts.

- `rfc-2131` §3.1
  > The 'yiaddr' field in the DHCPACK
  > messages is filled in with the selected network address.
- `rfc-2131` §3.1
  > The client receives the DHCPACK message with configuration
  > parameters.  The client SHOULD perform a final check on the
  > parameters (e.g., ARP for allocated network address), and notes the
  > duration of the lease specified in the DHCPACK message.
- `microsoft-dhcp-basics` §DHCPACK
  > The YIADDR field contains the client's address
- `microsoft-dhcp-basics` §DHCPACK
  > DHCP: IP Address Lease Time = 16 Days, 0:00:00
- `microsoft-dhcp-basics` §DHCPACK
  > DHCP: Subnet Mask = 255.255.240.0
- Note: RFC 2131 defines what this message carries, so the defining marker is right. Microsoft's capture shows the same three things: the address, the lease time, and settings such as the subnet mask and router.
- Note: it leaves out the client's last check that nobody else is using the address, and the reply to a client that asked only for settings, which carries no lease.
- Note: current, as above, on 2026-12-25.

### entry "ack", sense "dhcp": lessons — ✅

- Note: the terms in dhcp and what-is-dhcp both name the server's DHCP acknowledgment, the same message as this sense, and their idea line agrees with both statements.

## The sources

- microsoft-dhcp-basics: live on Microsoft's own documentation site on 2026-12-25, with no archived or retired mark. The products it lists are old Windows versions, but the message exchange it describes is still the one RFC 2131 defines, which is current practice. Every claim that cites it also rests on RFC 2131.
- rfc-2131: checked on the RFC Editor's info page and index on 2026-12-25. Draft Standard, not obsoleted, updated by RFC 3396, 4361, 5494 and 6842, each searched for changes to this message, with the passages that touch it read. RFC 4361 and 6842 change how the client identifier is used and returned, which no statement here mentions; nothing they say touches the address, the settings or the lease.
- rfc-9293: checked on the RFC Editor's info page and index on 2026-12-25. Internet Standard (STD 7), not obsoleted and not updated.
