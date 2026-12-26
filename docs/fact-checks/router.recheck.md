```json fact-check
{
  "slug": "router",
  "base": "b88e6305f5d7dbba0693bbbf4540ab1be3689f0f5594e8a18c8cd97a595e7431",
  "hash": "0af941b267fe3ba5c51a0f972d8c5a00d71d89084b2017842b06d4c3caec4d9b",
  "checked": "2026-12-26",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "units[0].steps[0].events[2] (event \"s1-packet\")": "✅",
    "units[0].steps[1].events[2] (event \"s2-packet\")": "✅",
    "units[0].steps[2].events[3] (event \"s3-packet\")": "✅",
    "units[0].steps[3].events[1] (event \"s4-to-c\")": "✅",
    "units[0].steps[3].events[3] (event \"s4-delivered\")": "✅",
    "units[0].steps[4].events[1] (event \"s5-to-isp\")": "✅",
    "units[0].steps[4].events[2] (event \"s5-to-a\")": "✅",
    "units[0].steps[4].events[4] (event \"s5-drop\")": "✅",
    "units[0].steps[4].events[5] (event \"s5-icmp\")": "✅"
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

# Re-check: router

Nine traced items, all events in the Watch steps. None cites a source, so none has a quote. Each was read against the Learn parts on its `Traces:` line and in its place in its step.

### units[0].steps[0].events[2] (event "s1-packet") — ✅

- Note: The laptop sends a packet for an address off its own network to the default gateway, which is what `term-gateway` and `fact-host-table` say. It comes after the event where only the default route matches, so the order holds.
- Note: TTL 64 is this scene's sample starting value. Learn gives no number, only that the sender sets the TTL (`fact-ttl`), and the log does not say that every device starts at 64.
- Note: The source is the laptop's private address, which is right before the home router's swap (`deep-nat`). IPv4 comes from `fact-defined`.

### units[0].steps[1].events[2] (event "s2-packet") — ✅

- Note: The home router uses its default route to the provider's router, as in `term-default-route` and `fact-home`. The event before it matches that same route.
- Note: The TTL goes from 64 to 63, one off at one router, within `fact-ttl`.
- Note: The source is now the router's public address and the short line says the router put it there, which is `deep-nat`.

### units[0].steps[2].events[3] (event "s3-packet") — ✅

- Note: The /24 is the longest of the two matching prefixes in this router's table, and it leads to router b. That is `term-longest-match` and `fact-match`, and it repeats the winner shown in the event just before.
- Note: The TTL goes from 63 to 62 at the provider's router (`fact-ttl`). The public source address is unchanged, as it should be after the home router.

### units[0].steps[3].events[1] (event "s4-to-c") — ✅

- Note: Router b picks router c as the next hop and passes the packet on, which is `fact-hop` and `term-next-hop`. The step's narrative says the same.
- Note: The TTL goes from 62 to 61 at router b (`fact-ttl`).
- Note: The table shown at this point is router c's, and it is labelled as router c's. The log line does not present it as router b's, so its place after that table misleads nobody.

### units[0].steps[3].events[3] (event "s4-delivered") — ✅

- Note: Router c is connected directly to the server's network and delivers to the server itself, which is `term-connected` and the last-hop case in `term-next-hop`. It follows the match on the connected network.
- Note: The TTL goes from 61 to 60 at router c. Four routers have each taken one off the starting 64, so the count agrees with the path drawn.

### units[0].steps[4].events[1] (event "s5-to-isp") — ✅

- Note: One arrow covers two hops, laptop to home router and home router to provider. The plural "default routes" is right for that: the laptop has one (`fact-host-table` in the first step's table, `term-gateway`) and so does the home router (`fact-home`).
- Note: The row shows the packet as it leaves the home router, with the public source address (`deep-nat`) and TTL 63, one router after the start (`fact-ttl`). The short line says it goes out through the router, so a beginner is not told that the laptop owns the public address.

### units[0].steps[4].events[2] (event "s5-to-a") — ✅

- Note: The provider's router has no more specific route for 192.0.2.77 in the table the third step shows, so its default route is used and leads to router a. That is `term-default-route` and `fact-default`.
- Note: The TTL goes from 63 to 62 at the provider's router (`fact-ttl`).

### units[0].steps[4].events[4] (event "s5-drop") — ✅

- Note: Router a has no matching route and no default route, so it drops the packet, which is `fact-no-route`. The short line keeps the condition that a default route is missing too.
- Note: It comes after the event where nothing in router a's table matches, and before the message sent back, so cause and result are in order.

### units[0].steps[4].events[5] (event "s5-icmp") — ✅

- Note: The protocol, the message's name, type 3, code 0 and its meaning are all stated in `fact-no-route`. The message going back when no route matches is `term-unreachable`.
- Note: The arrow ends at the laptop while the logged destination is the home router's public address. That is `deep-nat`: the router swaps the address back on returning error messages, and the step's narrative says so.

## The sources

None. The items judged cite no source.
