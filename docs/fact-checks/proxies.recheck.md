```json fact-check
{
  "slug": "proxies",
  "base": "00e039f01c152097dcfc35d3cd1a80fc8a16c6b7aa49e7d02b4f218c8e91ea84",
  "hash": "8c78cacec5445f2aec5fd4bfecf8d30a2910a858c2d466ef6c87e94c1a7f6d19",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].steps[1] (step \"set-to-use\")": "✅",
    "units[0].steps[1].facts[2] (step \"set-to-use\", fact \"The proxy\")": "✅",
    "units[0].steps[1].events[1] (event \"s2-tcp\")": "✅",
    "units[0].steps[4] (step \"passed-on\")": "✅",
    "units[0].steps[4].events[0] (event \"s5-get\")": "✅",
    "units[0].steps[4].events[2] (event \"s5-ok\")": "✅",
    "units[0].steps[4].events[3] (event \"s5-page\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].practice[0].prompt (question \"who-sees\")": "✅",
    "units[0].practice[1].prompt (question \"reverse\")": "✅"
  },
  "sources": [
    { "id": "cloudflare-gateway-proxy", "current": true, "checked": "2026-12-25" },
    { "id": "cloudflare-how-works", "current": true, "checked": "2026-12-25" },
    { "id": "google-lb-overview", "current": true, "checked": "2026-12-25" },
    { "id": "google-swp-overview", "current": true, "checked": "2026-12-25" },
    { "id": "microsoft-app-gateway-how", "current": true, "checked": "2026-12-25" },
    { "id": "microsoft-what-is-proxy", "current": true, "checked": "2026-12-25" },
    { "id": "paloalto-proxy-server", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9110", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 10,
    "digest": "820dbebc735625005c439b97dfb022afb15243fbbef5c9bdcd1e3adb26e2a68b",
    "files": {
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "microsoft-what-is-proxy": "b82dc18c69bc11500e67d52c28615f6d53fb8a69f5aab15482e63b64f8b23417",
      "google-swp-overview": "d72d338ff01e3a6fe312f4c13160702f80ffd4d2a77414f4f2cf95619ee43276",
      "microsoft-app-gateway-how": "507f551323ba25d016797f6dfecfd514faee553e93069f113ca8c3dd8e585165",
      "google-lb-overview": "681802130fc991fdd90c58a81fd2263704a982af477e06336fbfbcbef0eb5fe1",
      "cloudflare-gateway-proxy": "e92d18909def1a2aded07a24c079b67b0bb99f3f13f24e0bd0117cd6ffc47a0b",
      "cloudflare-how-works": "ff255b3561042438dfa34b7599954c6d7551809c8a8d96923833cc88c2a7ac5e",
      "paloalto-proxy-server": "ea974f2d9b01e9302fbca5466dd2655327ed7df1e11900df43407f6fab3887d3"
    }
  }
}
```

# Re-check: proxies

## The claim

### units[0].learn.pattern ("pattern") — ✅

Text: "Take the request", "Allow or block it", "Open its own connection", "Pass the answer back". "What a proxy does with a request, forward or reverse. Its own connection is a new TCP connection to the server. For a tunnel, it can allow or block the site and port your browser asks for. Once the tunnel is open, it only passes the encrypted bytes both ways, without reading them."

- `rfc-9110` §3.7
  > A "tunnel" acts as a blind relay between two connections without changing the messages.
- `rfc-9110` §9.3.6
  > thereafter restrict its behavior to blind forwarding of data, in both directions, until the tunnel is closed.
  > … Proxies that support CONNECT SHOULD restrict its use to a limited set of known ports or a configurable list of safe request targets.
- `microsoft-what-is-proxy` §What is a proxy?
  > The proxy can then forward the request to the target server, modify it, block it, or return a response directly.
- `microsoft-what-is-proxy` §How a proxy works
  > Forwarding the request to the target server and then relaying the response back to the client.
- `google-swp-overview` §How Secure Web Proxy works
  > the proxy inspects the request and applies your security policies to determine whether to allow or deny the connection.
- `microsoft-app-gateway-how` §How an application gateway routes a request
  > If a request is valid and not blocked by WAF, the application gateway evaluates the request routing rule
  > … it opens a new TCP session with the backend server based on HTTP settings.
- `google-lb-overview` §Proxy Network Load Balancers
  > Traffic is terminated at the load balancing layer and then forwarded to the closest available backend by using TCP.
- `cloudflare-gateway-proxy` §Proxy
  > Gateway will accept the connection and establish a new, separate connection to the origin server.
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > either forwards requests to those web servers, or handles requests on behalf of the web servers.
- `paloalto-proxy-server` §How do proxy servers work?
  > opens a second connection to the destination.
- Note: RFC 9110 is the current definition of HTTP's intermediaries (proxy, gateway or reverse proxy, and tunnel) in §3.7, and of the CONNECT method, its target of a host and a port, and the proxy's behaviour once the tunnel is up in §9.3.6. Both markers are right.
- Note: Allowing or blocking is confirmed for a forward proxy by Google and Microsoft, and for a reverse proxy by the Application Gateway page. The new TCP connection is confirmed by Microsoft for a reverse proxy and by Cloudflare for a forward one, with Google and Palo Alto agreeing.
- Note: Allowing or blocking by site and port rests on the RFC's advice that proxies limit CONNECT to known ports or a list of safe targets.
- Note: Simplified. A proxy can answer from its own copy, or refuse, and then opens no connection. It can reuse an open connection, or send CONNECT on to another proxy. Not every proxy filters. Cloudflare's product page describes opening its server connection before it filters; the lesson's order is the one the Google and Application Gateway pages give.
- Note: The last sentence is about a tunnel only, and the RFC gives the same limit. A proxy that decrypts HTTPS, which the lesson covers separately, isn't acting as a blind tunnel, so the two agree. The bytes are encrypted because the browser uses HTTPS through the tunnel, not because of the tunnel.
- Note: Every source is current; see the sources below.

## The traced and unbacked items

### title — ✅

- Note: It names the subject and claims nothing.

### units[0].name — ✅

- Note: It names the subject and claims nothing.

### units[0].steps[1] (step "set-to-use") — ✅

- Note: Each statement is in the Learn parts it traces to: the device set to use the proxy, the CONNECT for the name and port, the proxy's own connection, the 200 OK, and the relay that neither reads nor changes. It leaves out that the proxy may refuse. The address is example data.

### units[0].steps[1].facts[2] (step "set-to-use", fact "The proxy") — ✅

- Note: The pattern and the first lead both say it, and it sits in order between the request and the answer.

### units[0].steps[1].events[1] (event "s2-tcp") — ✅

- Note: The pattern gives the new TCP connection, and port 443 is in "fact-here". The addresses and the sending port are example data. Its place, after the CONNECT and before the 200 OK, is right.

### units[0].steps[4] (step "passed-on") — ✅

- Note: The proxy's own connection, plain HTTP, the address the server sees, the header and the encrypted return are all in the parts it traces to. The addresses are example data.

### units[0].steps[4].events[0] (event "s5-get") — ✅

- Note: GET /, port 80 and the header are in the parts it traces to. The rest is example data.

### units[0].steps[4].events[2] (event "s5-ok") — ✅

- Note: The 200 OK with the page, over plain HTTP from port 80, is in the parts it traces to.

### units[0].steps[4].events[3] (event "s5-page") — ✅

- Note: The encrypted return, TLS application data, port 443 and the padlock are in the parts it traces to. The log shows the laptop's own private address, as the laptop sees it, and leaves out the home router's swap.

### units[0].practice[0].prompt (question "who-sees") — ✅

- Note: Opening an HTTPS site through a forward proxy is what the Learn parts describe. No false premise.

### units[0].practice[1].prompt (question "reverse") — ✅

- Note: A reverse proxy in front of the site's web server is what the Learn parts describe. No false premise.

## The sources

All checked on 2026-12-25.

- `rfc-9110`: the RFC Editor lists it as an Internet Standard, with nothing that obsoletes or updates it.
- `microsoft-what-is-proxy`: live on Microsoft Learn, last updated 2026-10-05.
- `microsoft-app-gateway-how`: live on Microsoft Learn, last updated 2026-09-09; a current product.
- `google-swp-overview`: live in Google Cloud's documentation; a current product.
- `google-lb-overview`: live in Google Cloud's documentation; a current product.
- `cloudflare-gateway-proxy`: live in Cloudflare's documentation, last updated 2026-12-07; a current product.
- `cloudflare-how-works`: live in Cloudflare's documentation, last updated 2026-04-20.
- `paloalto-proxy-server`: live on Palo Alto Networks' own site, an explainer page that describes current practice.
