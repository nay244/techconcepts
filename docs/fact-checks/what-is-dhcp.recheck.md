```json fact-check
{
  "slug": "what-is-dhcp",
  "base": "5654eef9061d7ca2defd7df90c9092458bb260e6669a3e4e1e1dc57195fc89a0",
  "hash": "715d9261631866cc44600a546dafe1070e69db7d788e2a78bbab62918ff62ec5",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "units[0].osi": "✅"
  },
  "sources": [
    { "id": "prosec-dhcp", "current": true, "checked": "2026-12-25" },
    { "id": "splunk-osi-model", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 2,
    "digest": "69a820e57b193418bd92e65e5e38a16c6d9421c42c5769b6114a300a3bc4209b",
    "files": {
      "splunk-osi-model": "4508f10f6bdea4087180994a7569467e6c5059137540d2cff152fdc9dc2d4e7e",
      "prosec-dhcp": "c3c78082c180a3097ddd38c5cb759f67fa61422f09fe476f08a9b01431c7d36d"
    }
  }
}
```

# Re-check: what-is-dhcp

## Claims

### units[0].osi — ✅

The claim: DHCP sits at OSI layer 7.

- `splunk-osi-model` §Layer 7: Application Layer
  > This layer provides the protocols that allow software/apps to transmit data, including: HTTP and HTTPS FTP POP & SMTP DNS Telnet DHCP SNMP
- `prosec-dhcp` §This is DHCP - introduction
  > This protocol works at Layer 7 (Application Layer) of the OSI model.
- Note: each page states the layer itself: Splunk's lists DHCP by name among the layer 7 protocols, and ProSec's says it of DHCP directly. They come from two unrelated publishers, and neither page names the other as its basis.
- Note: ProSec's page also says the client's first request is broadcast at layers 2 and 3. That is about how the packet is addressed, not about where DHCP sits, so it does not contradict the badge.
- Note: both pages are live and describe current practice.

Community sources only

## Sources

- `prosec-dhcp`: live on ProSec's own site, readable without signing in, and an article on how DHCP works, not sponsored content, though it carries links to the company's courses. It is registered as a community source, which is right for a company blog. Checked 2026-12-25.
- `splunk-osi-model`: live on Splunk's own site, readable without signing in, dated 29 May 2025, with two named authors. It is registered as a community source, which is right for a vendor's blog. Checked 2026-12-25.
