```json fact-check
{
  "slug": "glossary/filtering",
  "base": "e60accb79e7bb95f26a524a1b2af946efee2e989a36ffed88b3c5d12fae11c66",
  "hash": "b1a2454dd919c6b0bf595c0ab44220ad3f38662e1b241e52f13de25d00104e3d",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"port\": names": "✅",
    "entry \"port\": statement \"port-1\"": "✅",
    "entry \"port\": statement \"port-2\"": "✅",
    "entry \"port\": statement \"port-3\"": "✅",
    "entry \"port\": lessons": "✅"
  },
  "sources": [
    { "id": "iana-ports", "current": true, "checked": "2026-12-25" },
    { "id": "nist-sp800-41r1", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-6335", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-768", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9293", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 12,
    "digest": "be29979ba8c9852573b709cdb82b973978f3f332ad449bd326d69186611cce40",
    "files": {
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-6335": "a78d74017b69a480034b81a8951f05ea35841ae4769ab4fe9787ecc689fb783a",
      "rfc-768": "7dc8880e1ecef9c3f9da0db4b876a16e96bfa4f0953cc9d977d414f8f680c2f0",
      "nist-sp800-41r1": "3e8d6457bc4c7af73b417e71003f13c1ce1a3b38be3ab1eea9c4ad143f0cdfc6",
      "iana-ports": "7bc8490f009edb82b7bc40610cadcc5ad655f68882d27cfc1b8905de479ac4a8"
    }
  }
}
```

# Re-check: glossary/filtering

## Claims, names and ties

### entry "port": names — ✅

- Note: Both names, Port and Port number, are given by statement port-1. Its cited sections use both for this thing: RFC 6335 §3 speaks of ports and of port numbers interchangeably, and RFC 9293 §2.2 uses the longer name.

### entry "port": statement "port-1" — ✅

Text: A port, or port number, is a number that TCP and UDP use to tell apart the programs and services on a computer.

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to
  > multiplex distinct flows between hosts.
- `rfc-6335` §3
  > Ports serve two purposes:
  > first, they provide a demultiplexing identifier to differentiate
  > transport sessions between the same pair of endpoints, and second,
  > they may also identify the application protocol and associated
  > service to which processes connect.
- `rfc-6335` §3
  > Port numbers are the original and most widely used means for
  > application and service identification on the Internet. Ports are
  > 16-bit numbers
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port
  > of the sending process
- Note: RFC 9293 defines TCP, including its use of port numbers. RFC 768 defines UDP, including its two port fields. Both markers are right, and RFC 6335 states the claim for both protocols independently.
- Note: The claim leaves out the 16-bit size, that ports also separate several sessions of one program, and that SCTP and DCCP use ports too. It does not say that only TCP and UDP do. "Programs" is the everyday word for processes and applications.
- Note: RFC 9293 and RFC 6335 are neither obsoleted nor updated. RFC 768 is updated only by RFC 9868, which adds options after the user data and leaves the ports as they are.

### entry "port": statement "port-2" — ✅

Text: A server usually listens on its service’s port, such as 21 for FTP or 443 for HTTPS.

- `rfc-6335` §3
  > it is common for many services to have a default
  > port upon which those servers usually listen, when possible, and
  > these ports are recorded by the Internet Assigned Numbers Authority
  > (IANA) through the service name and port number registry
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `iana-ports` §Registry
  > File Transfer Protocol [Control] 21
- `iana-ports` §Registry
  > http protocol over TLS/SSL 443
- Note: The IANA registry is the defining record of which port is assigned to which service, so it defines both numbers: ftp has 21 and https has 443. RFC 6335 and NIST support the listening part between them.
- Note: "Usually" carries the exceptions, such as a server set to another port. The claim leaves out that port 21 is FTP's control port and that FTP moves its data on another connection; the server does listen on 21.
- Note: The registry is live, last updated 2026-12-24. The registry's own description of 443 still names SSL, but the claim does not.

### entry "port": statement "port-3" — ✅

Text: TCP and UDP headers carry a source and a destination port; replies usually go to the source port.

- `rfc-9293` §3.1
  > Source Port: 16 bits
  > … The source port number.
  > … Destination Port: 16 bits
  > … The destination port number.
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port
  > of the sending process, and may be assumed to be the port to which a
  > reply should be addressed in the absence of any other information.
- `rfc-768` §Fields
  > Destination Port has a meaning within the context of a particular
  > internet destination address.
- `nist-sp800-41r1` §2
  > a source port
  > usually identifies the port number on the source host that the destination host should reply to.
- Note: RFC 9293 defines the TCP header format and RFC 768 defines the UDP header format, each with both port fields, so both markers are right. The reply part is stated by RFC 768 for UDP and by NIST for transport protocols with ports.
- Note: The claim leaves out that a UDP sender may leave its source port unused. The field is still in the header, filled with zero, and "usually" covers the replies.
- Note: NIST SP 800-41 Rev. 1 is listed as final, with no withdrawal and no later revision.

### entry "port": lessons — ✅

- Note: The term in `firewalls` is the number a service answers at, with 443 for websites, which agrees with port-2. The term in `what-is-udp` is the number that says which app a message is for, which agrees with port-1. Both name the same thing in the same sense, more thinly, and neither contradicts the definition.

## Sources

- `iana-ports`: the live registry, read in its XML form from IANA; last updated 2026-12-24. Checked 2026-12-25.
- `nist-sp800-41r1`: NIST's publication page lists it as final (September 2009), shows no withdrawal notice, and a search found no later revision. Checked 2026-12-25.
- `rfc-6335`: a Best Current Practice; the RFC Editor lists nothing that obsoletes or updates it. Checked 2026-12-25.
- `rfc-768`: an Internet Standard, not obsoleted; updated by RFC 9868, which was read for the port fields and changes nothing these claims say. Checked 2026-12-25.
- `rfc-9293`: an Internet Standard; the RFC Editor lists nothing that obsoletes or updates it. Checked 2026-12-25.
