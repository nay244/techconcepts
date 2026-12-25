```json fact-check
{
  "slug": "glossary/web",
  "base": "f4acec1f3e4a23f9eb371466bce5b7cde7fd47357b627883d33492d608f5ce27",
  "hash": "9b1b38a7d2fff8d969e6db302766912a8dbc0969b2d80f520d0fddf083e4ce07",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"https\": names": "✅",
    "entry \"https\": statement \"https-1\"": "✅",
    "entry \"https\": statement \"https-2\"": "✅",
    "entry \"https\": statement \"https-3\"": "✅",
    "entry \"https\": lessons": "✅",
    "entry \"padlock\": names": "✅",
    "entry \"padlock\": statement \"padlock-1\"": "✅",
    "entry \"padlock\": statement \"padlock-2\"": "✅",
    "entry \"padlock\": statement \"padlock-3\"": "⚠️",
    "entry \"padlock\": lessons": "✅"
  },
  "sources": [
    { "id": "cloudflare-mixed-content", "current": true, "checked": "2026-12-25" },
    { "id": "google-chrome-secure", "current": true, "checked": "2026-12-25" },
    { "id": "microsoft-edge-https-first", "current": true, "checked": "2026-12-25" },
    { "id": "microsoft-edge-secure", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-8555", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9110", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9112", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 15,
    "digest": "f2f8fbb42ed39cffa73899626404c2cd105d659c010828613c78240b4818003a",
    "files": {
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "rfc-9112": "e4f426bac6206b67fdf9e0da826154f70588db2133a0a86b15cde4ff725d8937",
      "microsoft-edge-https-first": "81b71e24a0831f372f19c93fa9dfa9ec58c29fb7c138e90155bdb362b248e054",
      "cloudflare-mixed-content": "bca2ae950148bfc619603e7b161b48ea58c6f277ec178cc42519bf26bae7d744",
      "microsoft-edge-secure": "3587ede5818749564d3e55122d650214fd173686aac9fb11fbb3f52fe71c102e",
      "google-chrome-secure": "63ac689924163a5ef47627602e3cb4fbae4e0c33f72956b59261a59592f0bab1",
      "rfc-8555": "a40983bbf91f2bd3a976d1c16520aa4418c02ba6d6f1ddcaf772881f823b2497"
    }
  }
}
```

# Re-check: glossary/web

## Items judged

### entry "https": names — ✅

- Note: statement https-1 gives both names. Its sources give the full name too: the scheme table in RFC 9110 §4.2 and the Microsoft Edge page.

### entry "https": statement "https-1" — ✅

HTTPS, the Hypertext Transfer Protocol Secure, is HTTP sent over a connection secured with TLS.

- `rfc-9110` §4.2
  > https      | Hypertext Transfer Protocol Secure | 4.2.2
- `rfc-9110` §4.2.2
  > server listening for TCP connections on a given port and capable of
  > establishing a TLS ([TLS13]) connection that has been secured for
  > HTTP communication.
- `rfc-9112` §9.7
  > Conceptually, HTTP/TLS is simply sending HTTP messages over a
  > connection secured via TLS [TLS13].
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > HTTPS (Hypertext Transfer Protocol Secure) encrypts that data, keeping your information private and secure.
- Note: RFC 9110 is the document that defines the https URI scheme, and its table gives the scheme's full name. RFC 9112 defines how HTTP/1.1 runs over TLS. Both markers are right.
- Note: RFC 9110 and RFC 9112 are Internet Standards and neither is obsoleted. RFC 9931 updates RFC 9112, on data a client sends before a protocol change is confirmed, and leaves §9.7 as it is.

### entry "https": statement "https-2" — ✅

Secured means the server has proved it acts for the name in the address, and the messages are kept confidential and protected from changes on the way.

- `rfc-9110` §4.2.2
  > In this context, "secured" specifically means
  > that the server has been authenticated as acting on behalf of the
  > identified authority and all HTTP communication with that server has
  > confidentiality and integrity protection that is acceptable to both
  > client and server.
- Note: RFC 9110 defines the https scheme, and this section defines what secured means for it. It is current.
- Note: the claim says "the name in the address" for the authority, which can also be an IP address and holds the port. It leaves out that both sides must find the protection acceptable.

### entry "https": statement "https-3" — ✅

An https URL uses port 443 unless it names another port.

- `rfc-9110` §4.2.2
  > If the port
  > subcomponent is empty or not given, TCP port 443 (the reserved port
  > for HTTP over TLS) is the default.
- Note: RFC 9110 defines the https scheme and its default port. It is current.

### entry "https": lessons — ✅

- Note: the lesson's term names the same thing. Its idea line is plainer than the definition and does not contradict it.

### entry "padlock": names — ✅

- Note: statement padlock-1 uses the word for the thing, and the Microsoft Edge page it cites calls the icon by that name.

### entry "padlock": statement "padlock-1" — ✅

The padlock is the lock icon that browsers such as Microsoft Edge show by the address of a site reached over HTTPS.

- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > If the site is secure (HTTPS), you’ll see a padlock icon before the URL.
- `cloudflare-mixed-content` §Mixed content errors
  > Normally, if your website loads all resources securely over HTTPS, visitors observe a lock icon in the address bar of their browser.
- Note: two independent vendors, both pages live.
- Note: the claim leaves out that a page with some content loaded over HTTP may not get the icon, and that some browsers use another symbol. "Such as" keeps it from claiming every browser.

### entry "padlock": statement "padlock-2" — ✅

It means the connection uses HTTPS and the site’s certificate is valid, so others can’t read what is sent.

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > The website you’re visiting has a valid certificate issued by a trusted authority. The information sent to and from the site is secure and can't be intercepted by an attacker.
- `cloudflare-mixed-content` §Mixed content errors
  > This indicates your site has a working SSL certificate and all resources loaded by the site are loaded over HTTPS.
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > If the site is secure (HTTPS), you’ll see a padlock icon before the URL.
- `google-chrome-secure` §What each security symbol means
  > Information you send or get through the site is private between you and the site.
- Note: Microsoft and Cloudflare each state the HTTPS and certificate part. Microsoft and Google each state that others cannot read what is sent. All four pages are live.
- Note: the claim leaves out that the site itself, at the other end, reads what is sent. Google's page describes Chrome's secure symbol, not a padlock, and is relied on only for what a secure connection keeps private.

### entry "padlock": statement "padlock-3" — ⚠️

It does not prove a site is trustworthy: sites with valid certificates can have a poor reputation.

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > However, even websites with valid certificates may have a poor reputation, so always check the URL in the address bar to be sure you’re on the intended site before you enter any information.
- `google-chrome-secure` §What each security symbol means
  > Even when connected to a site securely, always be careful when you share sensitive or personal information.
- `rfc-8555` §1
  > The
  > only validation the CA is required to perform in the DV issuance
  > process is to verify that the requester has effective control of the
  > domain [CABFBR].
- Note: what is wrong is confirmation, not truth. The first half is supported by Microsoft and Google. The second half, that sites with valid certificates can have a poor reputation, is stated only by Microsoft. Google's page asks for care on a secure connection and says nothing of certificates or reputation. RFC 8555 says what is checked before a certificate is issued, and the claim can only be inferred from that.
- Note: it passes if the second half says what two of these sources state, or if a second independent source states that a site with a valid certificate can be a bad one.
- Note: all three sources are current. RFC 8555 is a Proposed Standard, neither updated nor obsoleted.

### entry "padlock": lessons — ✅

- Note: the lesson's term names the same icon. Its idea line, encryption and a checked name, agrees with the definition.

## Sources

- `cloudflare-mixed-content`: live, last updated 21 October 2026, on Cloudflare's own documentation site. Checked 2026-12-25.
- `google-chrome-secure`: live on Google's own help site, describes current Chrome. Checked 2026-12-25.
- `microsoft-edge-https-first`: live on Microsoft's own support site, describes current Edge. Checked 2026-12-25.
- `microsoft-edge-secure`: live on Microsoft's own support site, describes current Edge. Checked 2026-12-25.
- `rfc-8555`: the RFC Editor lists it as a Proposed Standard, with nothing updating or obsoleting it. Checked 2026-12-25.
- `rfc-9110`: the RFC Editor lists it as an Internet Standard, with nothing updating or obsoleting it. Checked 2026-12-25.
- `rfc-9112`: the RFC Editor lists it as an Internet Standard, not obsoleted, updated by RFC 9931, which does not touch the cited section. Checked 2026-12-25.
