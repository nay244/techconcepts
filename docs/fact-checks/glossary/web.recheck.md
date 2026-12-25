```json fact-check
{
  "slug": "glossary/web",
  "base": "f4acec1f3e4a23f9eb371466bce5b7cde7fd47357b627883d33492d608f5ce27",
  "hash": "ee5a96c44944d3d7f52acbc3451c6f5836381a9f71516c4cbeededf006234a15",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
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
    { "id": "rfc-8555", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 9,
    "digest": "a53e9af5df459c7939d0208a6c75a285bede7b68a79969cf83e0668e9ee71972",
    "files": {
      "microsoft-edge-https-first": "e2f21f60aa2f166b141e66fe20c19ce4e5e24c1f7767bdc4a46c7366c68452a4",
      "cloudflare-mixed-content": "bca2ae950148bfc619603e7b161b48ea58c6f277ec178cc42519bf26bae7d744",
      "microsoft-edge-secure": "ff0e80678145b80ea1cd118958972728744b63f4a599594cbd8fb37d2ef72683",
      "google-chrome-secure": "bab92d6e642a9778105cb79f1d204db784b7d0181a2fa89266b638ce49d0fd10",
      "rfc-8555": "a40983bbf91f2bd3a976d1c16520aa4418c02ba6d6f1ddcaf772881f823b2497"
    }
  }
}
```

# Re-check: glossary/web

## Claims

### entry "padlock": statement "padlock-1" — ✅

The padlock is the lock icon that browsers such as Microsoft Edge show by the address of a site reached over HTTPS.

- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > If the site is secure (HTTPS), you’ll see a padlock icon before the URL.
- `cloudflare-mixed-content` §Mixed content errors
  > Normally, if your website loads all resources securely over HTTPS, visitors observe a lock icon in the address bar of their browser.
- Note: Two publishers, Microsoft and Cloudflare, each state it. Both pages are live and describe current products.
- Note: The statement leaves out that a page mixing in plain HTTP parts can lose the icon, and that some browsers use another symbol. It says "browsers such as Microsoft Edge", so it does not claim every browser shows a lock.

### entry "padlock": statement "padlock-2" — ✅

It means the connection uses HTTPS and the site’s certificate is valid, so others can’t read what is sent.

- `cloudflare-mixed-content` §Mixed content errors
  > This indicates your site has a working SSL certificate and all resources loaded by the site are loaded over HTTPS.
- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > The website you’re visiting has a valid certificate issued by a trusted authority. The information sent to and from the site is secure and can't be intercepted by an attacker.
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > HTTPS (Hypertext Transfer Protocol Secure) encrypts that data, keeping your information private and secure.
- `google-chrome-secure` §What each security symbol means
  > Information you send or get through the site is private between you and the site.
- Note: HTTPS in use is stated by Cloudflare and by Microsoft's HTTPS-First page. The valid certificate is stated by Cloudflare (as a working one) and by Microsoft's secure browsing page. That others can't read what is sent is stated by Microsoft and by Google. Each part has two independent publishers.
- Note: The picture beside Microsoft's secure state was opened in this run, and it shows a padlock next to the https address, so that passage is about this icon.
- Note: Google's passage is about Chrome's secure state, which that page does not draw as a lock. It is used here only for what a secure connection means.
- Note: The statement leaves out that an observer can still learn some things about a connection, such as which server is contacted. It speaks of what is sent, so a beginner is not misled.

### entry "padlock": statement "padlock-3" — ✅

It does not prove a site is trustworthy: sites with valid certificates can have a poor reputation.

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > However, even websites with valid certificates may have a poor reputation, so always check the URL in the address bar to be sure you’re on the intended site before you enter any information.
- `google-chrome-secure` §What each security symbol means
  > Even when connected to a site securely, always be careful when you share sensitive or personal information.
- `rfc-8555` §1
  > The only validation the CA is required to perform in the DV issuance process is to verify that the requester has effective control of the domain [CABFBR]. The CA is not required to attempt to verify the requester's real-world identity.
- Note: Microsoft states both halves directly. Google states that a secure connection is not a reason to drop your guard. The RFC gives the fact behind the second half in other words: the most common kind of certificate is issued on control of the domain alone, so a valid one says nothing about the owner's reputation.
- Note: RFC 8555 is a Proposed Standard, with no RFC listed as obsoleting or updating it.

## Names and tie

### entry "padlock": names — ✅

- Note: "Padlock" is the only name. Statement padlock-1 uses it for the icon, and its cited Microsoft page calls the icon by that name.

### entry "padlock": lessons — ✅

- Note: The term in `what-is-https` names the same browser sign in the same sense. Its idea line, a sealed line and a checked name, is a plainer form of an encrypted connection and a valid certificate, and it does not say the site can be trusted, so it agrees with padlock-3.

## Sources

- `cloudflare-mixed-content`: live on Cloudflare's own documentation site, last updated 2026-10-21, checked 2026-12-25.
- `google-chrome-secure`: live on Google's own help site, describes current Chrome, checked 2026-12-25. The saved text is the Android form of the page. The computer form was read too, and says the same.
- `microsoft-edge-https-first`: live on Microsoft's own support site, updated 2026-11-18, checked 2026-12-25.
- `microsoft-edge-secure`: live on Microsoft's own support site, updated 2026-12-02, checked 2026-12-25.
- `rfc-8555`: the RFC Editor's record lists nothing that obsoletes or updates it, checked 2026-12-25.
