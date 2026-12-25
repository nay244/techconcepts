```json fact-check
{
  "slug": "glossary/web",
  "base": "f4acec1f3e4a23f9eb371466bce5b7cde7fd47357b627883d33492d608f5ce27",
  "hash": "190d46cc01442585b4e78fc1790cbf4058f33d4e2995715d541247d3e8bb9cac",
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
    "entry \"padlock\": statement \"padlock-3\"": "✅",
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
    "digest": "39b04b9195bd24c2c5189771e0b54f01e1f0098b172ba9e179cee3d34d93d12a",
    "files": {
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "rfc-9112": "e4f426bac6206b67fdf9e0da826154f70588db2133a0a86b15cde4ff725d8937",
      "microsoft-edge-https-first": "59d052b3ebc26a40b091a60ecaa3f97b96199428664bcf834acc6829ec100731",
      "cloudflare-mixed-content": "bca2ae950148bfc619603e7b161b48ea58c6f277ec178cc42519bf26bae7d744",
      "microsoft-edge-secure": "3d2bff5e377442be9ccb56608f73f3de98f924ae9f0a22b932f07459f3470ddf",
      "google-chrome-secure": "62bb329f6b71d28899f120a3beecfaca598db0c44477c43fdb7bcc505886654f",
      "rfc-8555": "a40983bbf91f2bd3a976d1c16520aa4418c02ba6d6f1ddcaf772881f823b2497"
    }
  }
}
```

# Re-check: glossary/web

## The items

### entry "https": names — ✅

- Note: both names are given by the entry's first statement. Its cited sources use the short name for the thing itself, and the RFC's scheme table and the Microsoft page both give the full name.

### entry "https": statement "https-1" — ✅

"HTTPS, the Hypertext Transfer Protocol Secure, is HTTP sent over a connection secured with TLS."

- `rfc-9110` §4.2
  > | https      | Hypertext Transfer Protocol Secure | 4.2.2   |
- Note: RFC 9110 defines the https URI scheme, and this table gives the scheme its full name.
- `rfc-9110` §4.2.2
  > server listening for TCP connections on a given port and capable of
  > establishing a TLS ([TLS13]) connection that has been secured for
  > HTTP communication.
- Note: this section is the current definition of the https scheme. RFC 9110 replaced RFC 2818, the older document on HTTP over TLS.
- `rfc-9112` §9.7
  > Conceptually, HTTP/TLS is simply sending HTTP messages over a
  > connection secured via TLS [TLS13].
- Note: RFC 9112 defines how HTTP/1.1 is carried over TLS.
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > HTTPS (Hypertext Transfer Protocol Secure) encrypts that data, keeping your information private and secure.
- Note: currency. Neither RFC is obsoleted. RFC 9112 is updated by RFC 9931, read in this run: it covers data sent before a protocol change is confirmed and does not alter §9.7.

### entry "https": statement "https-2" — ✅

"Secured means the server has proved it acts for the name in the address, and the messages are kept confidential and protected from changes on the way."

- `rfc-9110` §4.2.2
  > In this context, "secured" specifically means
  > that the server has been authenticated as acting on behalf of the
  > identified authority and all HTTP communication with that server has
  > confidentiality and integrity protection that is acceptable to both
  > client and server.
- Note: this section defines what secured means for https.
- Note: simplified. The statement leaves out that the protection is whatever both sides accept, and says "the name" where the authority is a host, which can also be an IP address, with an optional port. In the ordinary case it is a name.
- Note: currency. RFC 9110 is an Internet Standard, not obsoleted and not updated.

### entry "https": statement "https-3" — ✅

"An https URL uses port 443 unless it names another port."

- `rfc-9110` §4.2.2
  > If the port
  > subcomponent is empty or not given, TCP port 443 (the reserved port
  > for HTTP over TLS) is the default.
- Note: this section defines the scheme's default port.
- Note: currency. RFC 9110 is an Internet Standard, not obsoleted and not updated.

### entry "https": lessons — ✅

- Note: the lesson's term is the same thing in the same sense. Its idea line is plainer than the definition and does not contradict it.

### entry "padlock": names — ✅

- Note: the first statement uses the name for the icon, and the Microsoft page it cites calls the icon by that name.

### entry "padlock": statement "padlock-1" — ✅

"The padlock is the lock icon that browsers such as Microsoft Edge show by the address of a site reached over HTTPS."

- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > If the site is secure (HTTPS), you’ll see a padlock icon before the URL.
- `cloudflare-mixed-content` §Mixed content errors
  > Normally, if your website loads all resources securely over HTTPS, visitors observe a lock icon in the address bar of their browser.
- Note: two independent publishers. Microsoft states it for Edge, Cloudflare for browsers in general.
- Note: simplified. It leaves out that the icon can be missing on an HTTPS page that also loads parts over HTTP. It does not say every browser shows a padlock, which matters because some use another icon.
- Note: currency. Both pages are live and describe current products. Cloudflare's is dated 21 October 2026.

### entry "padlock": statement "padlock-2" — ✅

"It means the connection uses HTTPS and the site’s certificate is valid, so others can’t read what is sent."

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > The website you’re visiting has a valid certificate issued by a trusted authority. The information sent to and from the site is secure and can't be intercepted by an attacker.
- `cloudflare-mixed-content` §Mixed content errors
  > This indicates your site has a working SSL certificate and all resources loaded by the site are loaded over HTTPS.
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > HTTPS (Hypertext Transfer Protocol Secure) encrypts that data, keeping your information private and secure.
- `google-chrome-secure` §What each security symbol means
  > Information you send or get through the site is private between you and the site.
- Note: Microsoft and Cloudflare each state the HTTPS part and the certificate part. Microsoft and Google each state that others cannot read what is sent.
- Note: Google's words are about Chrome's own symbol for a secure connection, so they support what a secure connection gives, not what a padlock looks like.
- Note: simplified. "Others" means anyone between the reader and the site; the site itself reads what it is sent.
- Note: currency. All four pages are live and describe current products.

### entry "padlock": statement "padlock-3" — ✅

"It does not prove a site is trustworthy, so take care with what you share."

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > However, even websites with valid certificates may have a poor reputation, so always check the URL in the address bar to be sure you’re on the intended site before you enter any information.
- `google-chrome-secure` §What each security symbol means
  > Even when connected to a site securely, always be careful when you share sensitive or personal information.
- `rfc-8555` §1
  > The CA is not required to attempt to verify the
  > requester's real-world identity.
- Note: Microsoft and Google are independent and both give the limit and the advice. The RFC gives the reason, for the most common type of certificate.
- Note: currency. Both pages are live. RFC 8555 is a Proposed Standard, not obsoleted and not updated.

### entry "padlock": lessons — ✅

- Note: the lesson's term is the same icon in the same sense. Its idea line, an encrypted connection and a name that checked out, agrees with HTTPS and a valid certificate in the definition.

## The sources

All checked on 2026-12-25.

- `cloudflare-mixed-content`: live on Cloudflare's documentation site, last updated 21 October 2026. Current.
- `google-chrome-secure`: live on Google's Chrome Help. The address opens the Android version of the page. Current.
- `microsoft-edge-https-first`: live on Microsoft Support, with no archived or retired notice. Current.
- `microsoft-edge-secure`: live on Microsoft Support, with no archived or retired notice. Current.
- `rfc-8555`: the RFC Editor lists it as a Proposed Standard, with nothing obsoleting or updating it. Current.
- `rfc-9110`: the RFC Editor lists it as an Internet Standard, with nothing obsoleting or updating it. Current.
- `rfc-9112`: the RFC Editor lists it as an Internet Standard, not obsoleted. RFC 9931 (March 2026) updates it and leaves §9.7 as it was. Current.
