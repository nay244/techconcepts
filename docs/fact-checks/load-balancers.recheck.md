```json fact-check
{
  "slug": "load-balancers",
  "base": "44f2d9628338e6aed0cc4ce7519cb9782e94fb26e11dc802f505490e624f5c70",
  "hash": "573fb8f6e7887b0fffca8880c2481d118c0c43c48805d2f572eb0dd156a9d34a",
  "checked": "2026-12-26",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "units[0].steps[0] (step \"one-address\")": "✅"
  },
  "sources": [],
  "quotes": {
    "checked": "2026-12-26",
    "count": 0,
    "digest": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
    "files": {}
  }
}
```

# Re-check: load-balancers

One traced item is judged here. It cites nothing of its own, so no source was fetched.

### units[0].steps[0] (step "one-address") — ✅

Title: One Address, Three Servers. Sub: You reach the balancer, not a server. The narrative has the reader ask example.net for its page, reach the load balancer at 203.0.113.80, and get the page from server A, one of three in the pool.

- Note: The title, the sub and the address belonging to the balancer trace to lead-1 and fact-address, which give readers one address and say it is the balancer's.
- Note: The servers standing behind the balancer, and being called its pool, trace to lead-1 and term-pool.
- Note: The sentence on private addresses gives the same cause in the same direction as fact-private: readers use the balancer's address, and that is why the servers can have private ones. It says they can, not that they must, as fact-private does.
- Note: The balancer passing the request to one server traces to lead-1, term-load-balancer and fact-what. The request being for a web page traces to fact-here.
- Note: The last clause, that A sends the page, is the plain result of A being given a request for a web page and carrying that share of the traffic (lead-1, fact-here). It says which server supplies the page, and more loosely leaves out the path the reply takes back. It does not say the reply skips the balancer.
- Note: The name example.net, the address 203.0.113.80 (in an RFC 5737 range), the letters A, B and C and the count of three are the scene's example values, not claims about load balancers in general.
- Note: In its place as the first step it holds. The request going to A here fits the next step, where the turns go on to B and then C.

## Sources

None: the judged item cites nothing of its own.
