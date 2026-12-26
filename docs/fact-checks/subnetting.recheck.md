```json fact-check
{
  "slug": "subnetting",
  "base": "de70c2ea6c77f616ef83c0643096c62b06ac82ceca1b8cf8ff4400a5d9d3e174",
  "hash": "27777445d9238aa5ba3669891c8916357d56a5f1c6ef0eaec721796e070ac831",
  "checked": "2026-12-26",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].steps[5] (step \"point-to-point\")": "✅",
    "units[0].steps[5].facts[2] (step \"point-to-point\", fact \"Usable addresses\")": "✅",
    "units[0].steps[5].facts[3] (step \"point-to-point\", fact \"Typical use\")": "✅",
    "units[0].steps[5].events[0] (event \"mask-30\")": "✅",
    "units[0].steps[5].events[2] (event \"usable-30\")": "✅",
    "units[0].learn.terms[9] (\"term-p2p\")": "✅",
    "units[0].practice[0].prompt (question \"usable-26\")": "✅",
    "units[0].practice[1].prompt (question \"via-router\")": "✅",
    "units[0].practice[2].prompt (question \"why-30\")": "✅"
  },
  "sources": [
    { "id": "cisco-ip-subnets", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-3021", "current": true, "checked": "2026-12-26" }
  ],
  "quotes": {
    "checked": "2026-12-26",
    "count": 3,
    "digest": "eca259580a06df602cd54d05f4ca14e6279d56cf12d5f66fc92763188a148e9c",
    "files": {
      "rfc-3021": "e19bf6ce80f4d5c9f82c2b7c08802bf8a1b8f8f00fea348dffac1142646861e7",
      "cisco-ip-subnets": "effaba61933c6be414b0ea6aff554e9e4818bb9cd5da5d346d91bdc8123050b1"
    }
  }
}
```

# Re-check: subnetting

## The claim

### units[0].learn.terms[9] ("term-p2p") — ✅

Point-to-point link: A link that joins exactly two devices, such as two routers; a /30 gives it two usable addresses, one for each end

- `rfc-3021` §1
  > One option, which is used today on some parts of
  > the Internet, is to simply not number point-to-point links between
  > routers.
- `rfc-3021` §1
  > In current practice, numbered Internet subnets do not use longer than
  > a 30-bit subnet mask (in most cases), which requires four addresses
  > per link - two host addresses, one all-zeros network, and one
  > all-ones broadcast.  This is unfortunate for point-to-point links, since
  > they can only possibly have two identifying endpoints and don't
  > support the notion of broadcast
- `cisco-ip-subnets` §31-bit Subnets
  > A 30-bit subnet mask allows for four IPv4 addresses: two host addresses, one all-zeros network, and one all-ones broadcast address. A point-to-point link can only have two host addresses.
- Note: Two independent sources, an RFC and a vendor's page. Both give the link two ends or two host addresses and no more, and both give a /30 two host addresses. "Usable" is the lesson's everyday word for a host address, and "devices" is its word for the RFC's endpoints.
- Note: The two routers are an example, and the RFC speaks of such links as running between routers. Cisco's words count host addresses rather than devices, which comes to the same thing with one address for each end.
- Note: It leaves out that a /31 also gives such a link two addresses, and that some links between routers carry no addresses at all. It does not say a /30 is the only choice, and the lesson's facts name /31 links, so nothing false is left behind.
- Note: RFC 3021 is a Proposed Standard, with no RFC obsoleting or updating it. The Cisco page is live and was last revised in July 2023.

## The traced parts

### units[0].steps[5] (step "point-to-point") — ✅

- Note: The link with exactly two ends, the two routers and one address for each end are in "term-p2p" and "why-2". The 4 addresses with 2 usable are in "fact-30", and the two host bits and the two addresses kept back follow from "fact-usable", "term-netaddr" and "term-broadcast".
- Note: The example is worked correctly. At /30 the block size is 4, so the subnet starting at .4 has .7 as its broadcast address and .5 and .6 for devices. All of them are documentation addresses.
- Note: The narrative names only routers when it introduces the point-to-point link, as its own example. It does not say other devices cannot be joined this way, and "term-p2p" says routers are one case. The closing remark on waste repeats "why-2" loosely.
- Note: In its place, last of the six steps, it uses only ideas the earlier steps have taught: host bits, the prefix, and the network and broadcast addresses.

### units[0].steps[5].facts[2] (step "point-to-point", fact "Usable addresses") — ✅

- Note: The count of 2 is in "fact-30" and "term-p2p". The two addresses are the step's own example values, and they are the two left between the network address .4 and the broadcast address .7 listed in the fact before it.

### units[0].steps[5].facts[3] (step "point-to-point", fact "Typical use") — ✅

- Note: "term-p2p" pairs the /30 with a link of two devices and gives two routers as its example. "Typical" says that example a little more loosely, and does not rule out another use.

### units[0].steps[5].events[0] (event "mask-30") — ✅

- Note: The mask and prefix are in "fact-30". The 30 network bits and 2 host bits follow from "term-prefix" and "term-mask" for an address of 32 bits. The board's address is the office router's, as the step gives it.

### units[0].steps[5].events[2] (event "usable-30") — ✅

- Note: Two usable addresses, one for each end, is what "term-p2p" says. The values .5 and .6 are the right two for this subnet, the board gives each to the router the step names, and it follows in order from the event before it, which leaves two addresses over.

## The unbacked items

### title — ✅

- Note: It names the topic and claims nothing beyond the cited Learn parts.

### units[0].name — ✅

- Note: It names the topic and claims nothing beyond the cited Learn parts.

### units[0].practice[0].prompt (question "usable-26") — ✅

- Note: No false premise. "fact-26" gives the count the question asks for, and "fact-usable" gives the way to work it out.

### units[0].practice[1].prompt (question "via-router") — ✅

- Note: No false premise. At /26 the two addresses are in different subnets, .0 and .64, so the message has a first stop to ask about, which "lead-2" and "term-gateway" teach. Both addresses are private ones.

### units[0].practice[2].prompt (question "why-30") — ✅

- Note: No false premise. The /30 on this link is the lesson's own example, and "term-p2p", "fact-30" and "why-2" give the reason. The prompt does not say a /30 is the only possible choice.

## The sources

- `rfc-3021`: current. The RFC Editor's info page and its record for the document show a Proposed Standard that nothing obsoletes or updates. The text was read from the RFC Editor's site. Checked 2026-12-26.
- `cisco-ip-subnets`: current. The page is live on Cisco's own support site, carries no retired or archived mark, and its latest revision is 4.0 of 7 July 2023. It is Cisco's own documentation, so it is an allowed vendor source. Checked 2026-12-26.
