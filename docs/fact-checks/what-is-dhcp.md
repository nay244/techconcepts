```json fact-check
{
  "slug": "what-is-dhcp",
  "hash": "5654eef9061d7ca2defd7df90c9092458bb260e6669a3e4e1e1dc57195fc89a0",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].osi": "⚠️",
    "backing (the lesson's subtitle and summary)": "✅",
    "units[0].backing (the unit's full name and purpose)": "✅",
    "units[0].scene.backing (the scene)": "✅",
    "units[0].overview.hookBacking (the Overview hook)": "✅",
    "units[0].overview.backing (the Overview description)": "✅",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Ports\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Messages\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Also hands out\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"This example\")": "✅",
    "units[0].steps[0] (step \"client-initialization\")": "✅",
    "units[0].steps[0].facts[0] (step \"client-initialization\", fact \"Laptop’s address\")": "✅",
    "units[0].steps[0].facts[1] (step \"client-initialization\", fact \"Knows the router?\")": "✅",
    "units[0].steps[0].facts[2] (step \"client-initialization\", fact \"Needs\")": "✅",
    "units[0].steps[0].facts[3] (step \"client-initialization\", fact \"Server here\")": "✅",
    "units[0].steps[1] (step \"dhcp-discover\")": "✅",
    "units[0].steps[1].facts[0] (step \"dhcp-discover\", fact \"From\")": "✅",
    "units[0].steps[1].facts[1] (step \"dhcp-discover\", fact \"To\")": "✅",
    "units[0].steps[1].facts[2] (step \"dhcp-discover\", fact \"Carries\")": "✅",
    "units[0].steps[1].facts[3] (step \"dhcp-discover\", fact \"Over\")": "✅",
    "units[0].steps[1].events[0] (event \"m1\")": "✅",
    "units[0].steps[2] (step \"dhcp-offer\")": "✅",
    "units[0].steps[2].facts[0] (step \"dhcp-offer\", fact \"Offers\")": "✅",
    "units[0].steps[2].facts[1] (step \"dhcp-offer\", fact \"Mask\")": "✅",
    "units[0].steps[2].facts[2] (step \"dhcp-offer\", fact \"Router and DNS\")": "✅",
    "units[0].steps[2].facts[3] (step \"dhcp-offer\", fact \"Lease\")": "✅",
    "units[0].steps[2].events[0] (event \"m2\")": "✅",
    "units[0].steps[2].events[1] (event \"settings-1\")": "✅",
    "units[0].steps[2].events[2] (event \"settings-2\")": "✅",
    "units[0].steps[2].events[3] (event \"settings-3\")": "✅",
    "units[0].steps[2].events[4] (event \"settings-4\")": "✅",
    "units[0].steps[2].events[5] (event \"settings-5\")": "✅",
    "units[0].steps[3] (step \"dhcp-request\")": "✅",
    "units[0].steps[3].facts[0] (step \"dhcp-request\", fact \"From\")": "✅",
    "units[0].steps[3].facts[1] (step \"dhcp-request\", fact \"To\")": "✅",
    "units[0].steps[3].facts[2] (step \"dhcp-request\", fact \"Asks for\")": "✅",
    "units[0].steps[3].facts[3] (step \"dhcp-request\", fact \"Names the server\")": "✅",
    "units[0].steps[3].events[0] (event \"m3\")": "✅",
    "units[0].steps[3].events[1] (event \"settings-6\")": "✅",
    "units[0].steps[4] (step \"dhcp-acknowledge\")": "✅",
    "units[0].steps[4].facts[0] (step \"dhcp-acknowledge\", fact \"Address\")": "✅",
    "units[0].steps[4].facts[1] (step \"dhcp-acknowledge\", fact \"Router\")": "✅",
    "units[0].steps[4].facts[2] (step \"dhcp-acknowledge\", fact \"DNS\")": "✅",
    "units[0].steps[4].facts[3] (step \"dhcp-acknowledge\", fact \"Four messages\")": "✅",
    "units[0].steps[4].events[0] (event \"m4\")": "✅",
    "units[0].steps[4].events[1] (event \"settings-7\")": "✅",
    "units[0].steps[4].events[2] (event \"settings-8\")": "✅",
    "units[0].steps[4].events[3] (event \"settings-9\")": "✅",
    "units[0].steps[4].events[4] (event \"settings-10\")": "✅",
    "units[0].steps[4].events[5] (event \"settings-11\")": "✅",
    "units[0].steps[5] (step \"lease-renewal\")": "✅",
    "units[0].steps[5].facts[0] (step \"lease-renewal\", fact \"Renews at\")": "✅",
    "units[0].steps[5].facts[1] (step \"lease-renewal\", fact \"Sent to\")": "✅",
    "units[0].steps[5].facts[2] (step \"lease-renewal\", fact \"If no answer\")": "✅",
    "units[0].steps[5].facts[3] (step \"lease-renewal\", fact \"Lease\")": "✅",
    "units[0].steps[5].events[0] (event \"m5\")": "✅",
    "units[0].steps[5].events[1] (event \"m6\")": "✅",
    "units[0].steps[5].events[2] (event \"settings-12\")": "✅",
    "units[0].steps[0].deep[0] (step \"client-initialization\", Go deeper)": "✅",
    "units[0].steps[0].deep[1] (step \"client-initialization\", Go deeper)": "✅",
    "units[0].steps[0].deep[2] (step \"client-initialization\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"dhcp-discover\", Go deeper)": "✅",
    "units[0].steps[1].deep[1] (step \"dhcp-discover\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"dhcp-offer\", Go deeper)": "✅",
    "units[0].steps[2].deep[1] (step \"dhcp-offer\", Go deeper)": "✅",
    "units[0].steps[2].deep[2] (step \"dhcp-offer\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"dhcp-request\", Go deeper)": "✅",
    "units[0].steps[3].deep[1] (step \"dhcp-request\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"dhcp-acknowledge\", Go deeper)": "✅",
    "units[0].steps[4].deep[1] (step \"dhcp-acknowledge\", Go deeper)": "✅",
    "units[0].steps[4].deep[2] (step \"dhcp-acknowledge\", Go deeper)": "✅",
    "units[0].steps[5].deep[0] (step \"lease-renewal\", Go deeper)": "✅",
    "units[0].steps[5].deep[1] (step \"lease-renewal\", Go deeper)": "✅",
    "units[0].steps[5].deep[2] (step \"lease-renewal\", Go deeper)": "✅",
    "units[0].steps[5].deep[3] (step \"lease-renewal\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-client\")": "✅",
    "units[0].learn.terms[1] (\"term-server\")": "✅",
    "units[0].learn.terms[2] (\"term-broadcast\")": "✅",
    "units[0].learn.terms[3] (\"term-discover\")": "✅",
    "units[0].learn.terms[4] (\"term-offer\")": "✅",
    "units[0].learn.terms[5] (\"term-request\")": "✅",
    "units[0].learn.terms[6] (\"term-ack\")": "✅",
    "units[0].learn.terms[7] (\"term-lease\")": "✅",
    "units[0].learn.terms[8] (\"term-ip\")": "✅",
    "units[0].learn.terms[9] (\"term-renewal\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-pool\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-relay\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-snooping\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[3] (\"deep-ipv6\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-ports\")": "✅",
    "units[0].learn.facts[1] (\"fact-messages\")": "✅",
    "units[0].learn.facts[2] (\"fact-renewal\")": "✅",
    "units[0].learn.facts[3] (\"fact-no-server\")": "✅",
    "units[0].learn.facts[4] (\"fact-defined\")": "✅",
    "units[0].learn.facts[5] (\"fact-home\")": "✅",
    "units[0].learn.facts[6] (\"fact-first\")": "✅",
    "units[0].learn.facts[7] (\"fact-settings\")": "✅",
    "units[0].learn.facts[8] (\"fact-discover\")": "✅",
    "units[0].learn.facts[9] (\"fact-replies\")": "✅",
    "units[0].learn.facts[10] (\"fact-offer\")": "✅",
    "units[0].learn.facts[11] (\"fact-request\")": "✅",
    "units[0].learn.facts[12] (\"fact-ack\")": "✅",
    "units[0].learn.facts[13] (\"fact-same\")": "✅",
    "units[0].practice[0].options[0] (question \"broadcast-discover\")": "✅",
    "units[0].practice[0].options[1] (question \"broadcast-discover\")": "✅",
    "units[0].practice[0].options[2] (question \"broadcast-discover\")": "✅",
    "units[0].practice[1].options[0] (question \"renewal\")": "✅",
    "units[0].practice[1].options[1] (question \"renewal\")": "✅",
    "units[0].practice[1].options[2] (question \"renewal\")": "✅",
    "units[0].practice[0].prompt (question \"broadcast-discover\")": "✅",
    "units[0].practice[1].prompt (question \"renewal\")": "✅"
  },
  "sources": [
    {
      "id": "canonical-dhcp-concepts",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisco-dhcp-server",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisco-dhcp-troubleshoot",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-nest-dhcp-reservation",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-nest-lan-ip",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-dhcp-parameters",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-ports",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-dhcp-basics",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-dhcp-quickstart",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-dhcp-server",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-dhcp-training",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-dhcp-troubleshoot",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-network-settings",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-dhcp-messages",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-dhcp-overview",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1122",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2131",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2132",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-3927",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4862",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5227",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7513",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7610",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-791",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9915",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 199,
    "digest": "36980795d4260e5b7032533d80c895f809cf1920f3605aa74cd2cc261dc4f266",
    "files": {
      "rfc-2131": "a043b705785b81762505ded4cf71d61392b2b1da2b4ce1e32c13bc984de5f4a5",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "microsoft-dhcp-basics": "92608907da89e7da1d4832dcdf44c18ba08064988c4309aaa6cd9127be945f03",
      "rfc-3927": "8f267f455dc791ca9c63b8a4ff6a9abeb61f6cfbfc288b29483c593fe4cb90e6",
      "microsoft-dhcp-troubleshoot": "e40b7d58ff29e5a31330bba50944971efc082a71c75bb30c2dd3184749cf1bd8",
      "iana-ports": "7ac5ab0c5c9d3aab285e7d50531e6140b13ef73a98c15de047afb40ef3475986",
      "microsoft-dhcp-training": "dac0dc937237d7dc5d5e20f331274589ece582e9286dc36814fe46c224b34638",
      "paloalto-dhcp-messages": "6bd4aa501ece362a4c2698d3088a0ae31aebfc1cf9ace4e61e16377882141d4e",
      "cisco-dhcp-server": "d749ad4bfcff1b00921246069d5f6501805e6ecad389ab8266718a8a5489c018",
      "cisco-dhcp-troubleshoot": "520e95982a14cde69dd8f497cd9e64274bd7935319b3b807ef11c9dc96cc3b50",
      "rfc-2132": "0cfbedab7cfe859624ae78c07a722bc51bf8ea123a7b43b099fc546ddcf00b90",
      "microsoft-dhcp-server": "ab7227b952ff1997d9dfc9ab20ba59791b2cf4ef5ecc334a9625387ab7264cd5",
      "iana-dhcp-parameters": "3c91a2f39b577814d23a74037eec32c766cb77b30dfb963b36b54bf8b1496823",
      "rfc-5227": "bfe6de915c68fddffa6bee54dd217a377d2c694c4233cef1696c936d4202ecd4",
      "canonical-dhcp-concepts": "0f8996272fc793a941c94bd57ced71c88687d084c39f6f6fc0c2cf73770d58c7",
      "microsoft-network-settings": "1b275708319231328b3af045960a60cf48f012c2f8dd2a41210f9ee22b4b77b9",
      "google-nest-lan-ip": "866696c7bdc30596bada635d8c79b137f90369fca3ddcb079b2a00a74cca5f44",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "microsoft-dhcp-quickstart": "07b0e9f0e5ca19adb68b354299a326b95c2607740d712bf101b2786c9a329833",
      "google-nest-dhcp-reservation": "588b77d4ff91c3850582aae00753473a8067254b29e23af271b3871681e4d78a",
      "paloalto-dhcp-overview": "3d5731b25e35c308b10eec54882d3e7a302af30768e38fcfa578b544eb11fd2b",
      "rfc-7610": "b6ed40396f9025ecdb8aeed19b89aa7d911d8099f8bb0bf063453bc30e9e144e",
      "rfc-7513": "10aa8c1c39c5793aa0710acb86d320270361ccd6070f8128d20ef64c8931879d",
      "rfc-9915": "66eea827cd89f41663c2d33738f154b0067781675b3072c3393d8c9c43f5412f",
      "rfc-4862": "6d3d2af5d2f6c9109b4ebd038ff7a6cec56771bbb0b5d8bd520357e03f097aa2"
    }
  },
  "items": {
    "title": "27b33ed0f694e89dafbdb5eb7d9975849988eabed01aeec5cbf964043eb02cda",
    "units[0].name": "73571337af6dbc06d87da831bd0221b5c7df07d4c20ddbba20aeaf983e434ec7",
    "units[0].osi": "17c8769f2b58beff9273753a44012a077e731b61b24948a7d59567552df0492d",
    "backing (the lesson's subtitle and summary)": "d98896b830d7ee4fa7bc97a338df13f560df3d5112fc793f772ce70999536033",
    "units[0].backing (the unit's full name and purpose)": "dde52aed767fef4f3b39d7597de2371bbd268fd3f0261ebc763212500dfeadc6",
    "units[0].scene.backing (the scene)": "dd500289c91ac354f8dbdf410e6aaeaebd93a34bcd469bb942b58ea62b2397b2",
    "units[0].overview.hookBacking (the Overview hook)": "1e82742ed173dfe9f95f3534fb67c09a10460582e64792e6a9a43245af31b9d5",
    "units[0].overview.backing (the Overview description)": "249cfcab17e1711d2c64f4b9cb6a0045c8beae377c0b2181af66d483e38d3a2c",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "ee719cde6928ff701cc3d2d552ae3d00a6bb00231f455dedbffc65f08595c375",
    "units[0].overview.facts[1] (Overview fact \"Ports\")": "9d5e988d7192f908505829bcdbe837e24d5a2ce0ad5e22fe1e988d2a846b040e",
    "units[0].overview.facts[2] (Overview fact \"Messages\")": "b41e907ba24ebb5affab3bab26ed612e35b682a1ec28bd1f414bf58a96b53b4a",
    "units[0].overview.facts[3] (Overview fact \"Also hands out\")": "258546c600c2a396b8510d78c35be5e463933539068031f5556bda7221c90c5e",
    "units[0].overview.facts[4] (Overview fact \"This example\")": "eda9f36a24c491440c14304cbf7ec7a54b0da8d4692c7a274261f50ee3dc7785",
    "units[0].steps[0] (step \"client-initialization\")": "88be2fcfe1fa6ad7a5756bb3218a970cdefc37edaae39b2638d560a4126bb3ac",
    "units[0].steps[0].facts[0] (step \"client-initialization\", fact \"Laptop’s address\")": "3c7a4eb35425752c0612296f0dfb188ba071d63b9ba8f6707de13972f0aff7d6",
    "units[0].steps[0].facts[1] (step \"client-initialization\", fact \"Knows the router?\")": "c7a8a3d0aeaadc57991442e0bb2cee853db4072d0b05f2344949203924bf944c",
    "units[0].steps[0].facts[2] (step \"client-initialization\", fact \"Needs\")": "dd3474d96e9ebc02a2c9f32d74010d104abf3a77eb1cca7d3c6400a6008dbb4e",
    "units[0].steps[0].facts[3] (step \"client-initialization\", fact \"Server here\")": "4c531c6acabc579107841b96d666b061910c86973b395650d83b04102175e52a",
    "units[0].steps[1] (step \"dhcp-discover\")": "ed609873d2c5c7fd36b575c7748a584b49cd26196ce46d40ca62bfb101cc67e7",
    "units[0].steps[1].facts[0] (step \"dhcp-discover\", fact \"From\")": "61cf13155e6f6c0b8a196c0fdfb8c94e06941444a634e1184f9726bff107eee4",
    "units[0].steps[1].facts[1] (step \"dhcp-discover\", fact \"To\")": "9f58de7be6b9774bd2f0b4adb0046941fa6c32a7385cf506c0bac4758fc0b352",
    "units[0].steps[1].facts[2] (step \"dhcp-discover\", fact \"Carries\")": "6e3caf33b452d5d430684928b348f1e22337143a74015c0c738695d50a0355d1",
    "units[0].steps[1].facts[3] (step \"dhcp-discover\", fact \"Over\")": "f277d361c66509f7d146921f56bb59e06c826ce0ece9aeca7625c9d8477155a5",
    "units[0].steps[1].events[0] (event \"m1\")": "5288eaee90c317bd241e9709980c39097a22bacfdfd2150e67ad7d90b7b33623",
    "units[0].steps[2] (step \"dhcp-offer\")": "7179a3786b269c62cced9f9873a2157bd0afddeb9efb6079be3e3e88f4e3f90b",
    "units[0].steps[2].facts[0] (step \"dhcp-offer\", fact \"Offers\")": "01987d9d38216cfbd7f2c126003df2316b604e85366222f143a04b36aabf3fc0",
    "units[0].steps[2].facts[1] (step \"dhcp-offer\", fact \"Mask\")": "a6c4cb13acf3bef65a6b4712f66010aefb83ceb59e235d8bb9096570d34c9b7a",
    "units[0].steps[2].facts[2] (step \"dhcp-offer\", fact \"Router and DNS\")": "c3692f00590fe37d7320cd4b0c9a077b5560f2184e068c514bd94ac0bae84736",
    "units[0].steps[2].facts[3] (step \"dhcp-offer\", fact \"Lease\")": "42d1f5c78bdc55ac1b0de319cc8d1bd05c3b9298f5da65cc9e32496cd5024add",
    "units[0].steps[2].events[0] (event \"m2\")": "1d1b20a5e083973f8a612f8e4d41a19cb66fd28feb93b9d7f38e8822befb2395",
    "units[0].steps[2].events[1] (event \"settings-1\")": "c1cdf9f34b32dfeb767e3d48674d5e96a4ec20d8dad0323f5985eaad5d0dd0b4",
    "units[0].steps[2].events[2] (event \"settings-2\")": "0ef0d753aeab1deb12ea9ede8d7df95bd964e081e953c88eb891e9dec1745de1",
    "units[0].steps[2].events[3] (event \"settings-3\")": "63477c8ec70c01e30f022775fc73f730484877dd512b05914dbac28317f02d3f",
    "units[0].steps[2].events[4] (event \"settings-4\")": "9974849e620411cfd398074aa924a14513f92359e3d4645dd454ee62295bfa54",
    "units[0].steps[2].events[5] (event \"settings-5\")": "b4b0c231250cdc9571f12a9de196ac271e056de0fe95bab118f994454b104cab",
    "units[0].steps[3] (step \"dhcp-request\")": "7931f2c9c36ea0578d096f0f497af70b4a0a5639b809a655f33b23963a7b0fc5",
    "units[0].steps[3].facts[0] (step \"dhcp-request\", fact \"From\")": "61cf13155e6f6c0b8a196c0fdfb8c94e06941444a634e1184f9726bff107eee4",
    "units[0].steps[3].facts[1] (step \"dhcp-request\", fact \"To\")": "40e478c399432bc36d9360616cfa0356aadcb163b193b6c67c80098d84f7c648",
    "units[0].steps[3].facts[2] (step \"dhcp-request\", fact \"Asks for\")": "dbd3d34022f277c267103e21d6dc9e8508bffe1621920fb00a5deef5241aa625",
    "units[0].steps[3].facts[3] (step \"dhcp-request\", fact \"Names the server\")": "231971d4d871aa1da767d56f38ae6ecc67b3bebdd5bfbfe168f00ec7b32ad2a6",
    "units[0].steps[3].events[0] (event \"m3\")": "6662695ed8a835fea0f9cf9cca287ae1d0b2f634caf167b488267cd088390943",
    "units[0].steps[3].events[1] (event \"settings-6\")": "053659632b50f986dd12b50f2820bff14f95fca59063363b5b2a7e39c7eeb461",
    "units[0].steps[4] (step \"dhcp-acknowledge\")": "aa071e8bee8d6bf4c0c2ebc5374bc3331289bcacd608debf82c96880ab540dea",
    "units[0].steps[4].facts[0] (step \"dhcp-acknowledge\", fact \"Address\")": "3016d779f3fedcd4a1e38496c73b8b2e1a56c5c260be29158ed71cb6e5321f2c",
    "units[0].steps[4].facts[1] (step \"dhcp-acknowledge\", fact \"Router\")": "4b331681733956731c0e0ce7dbf88de2d4ec2c85deafe0440dc2ff8809607d5b",
    "units[0].steps[4].facts[2] (step \"dhcp-acknowledge\", fact \"DNS\")": "4327b04a5a2805c68227185770112a43e8843b16730cddac6ba8d5b728c30cc9",
    "units[0].steps[4].facts[3] (step \"dhcp-acknowledge\", fact \"Four messages\")": "de2382febb47cb780b4a936d7aceaf5df2ca97860704c6e1f10301b714eca7a6",
    "units[0].steps[4].events[0] (event \"m4\")": "2f47d0f1d633a6698618f87ae9991a8530855d467e8406e667fb764db341fc46",
    "units[0].steps[4].events[1] (event \"settings-7\")": "d136f0eb7bef6aa9986bbce0868c187bf24fd13da596bf2d74a133d2e340e8c2",
    "units[0].steps[4].events[2] (event \"settings-8\")": "d450ce3695aacc3fd848f00448bcef80fc6f8bb42138081f95e7c2b4c55ec5db",
    "units[0].steps[4].events[3] (event \"settings-9\")": "d3744c5309828b458fe3d1d077c737e25d8b68ebbcb362c623d86bf457d583f8",
    "units[0].steps[4].events[4] (event \"settings-10\")": "8d63638451ec070bdc8044346859d23c6f1a2bd821fa4e50e63dc7a58e3e8b22",
    "units[0].steps[4].events[5] (event \"settings-11\")": "a938a2fe62ff6c1464e02bcfd7582c72997de1002e57d78f57a3f019f6def596",
    "units[0].steps[5] (step \"lease-renewal\")": "def9cacb71733bb5b8856047011d9f12a3f6bc0688f6415b0e357c669ce295c1",
    "units[0].steps[5].facts[0] (step \"lease-renewal\", fact \"Renews at\")": "f0cbb3fbc2aed20477506aa6700b2fa4ba1b527d73124d20ec7e873625ecd7ee",
    "units[0].steps[5].facts[1] (step \"lease-renewal\", fact \"Sent to\")": "9f708988972327386ed7068835c0ac11a551e149624c111b0d41fd8c313b98a7",
    "units[0].steps[5].facts[2] (step \"lease-renewal\", fact \"If no answer\")": "832e76fc3aa151f749909dc8040617200476473675b4bd50d18f4d915892d0ca",
    "units[0].steps[5].facts[3] (step \"lease-renewal\", fact \"Lease\")": "33edbcc793e7308d56624a69e58cbb33f3f27b590d3f870b1b9fb2d21cce914a",
    "units[0].steps[5].events[0] (event \"m5\")": "ffe653dda717036ae3d8d72e5fba14a7e2ec7fef88dc167e61709ec70e1da91d",
    "units[0].steps[5].events[1] (event \"m6\")": "3445df6c73affcd91f7e9640f6b7817a9ef3728400c6409074fd6a55aadf058d",
    "units[0].steps[5].events[2] (event \"settings-12\")": "b5b8d343810ae8b00bc0aef40eb1c1c82f6984375dfd9351ca054a60a98aaf3d",
    "units[0].steps[0].deep[0] (step \"client-initialization\", Go deeper)": "a3b04184a4781614f22e11145e05be44d390c5ddaf64e34cbf56b7dbbd11ffc1",
    "units[0].steps[0].deep[1] (step \"client-initialization\", Go deeper)": "94e535ad48875cb74f7d2712d22396f8054f1e8679f09909c4f63f10c841bf87",
    "units[0].steps[0].deep[2] (step \"client-initialization\", Go deeper)": "40b0db70cf9f6df8907e74d0b7739d544a84f55c92354629111f783949733d16",
    "units[0].steps[1].deep[0] (step \"dhcp-discover\", Go deeper)": "5cb455866d6d8e18268dec501b6071e608f41817b16241f4ff13961313b85a0c",
    "units[0].steps[1].deep[1] (step \"dhcp-discover\", Go deeper)": "e95a59f4d61ad66f097347ec06da9a4678b04b2570ae7334d36744d7f364eb0c",
    "units[0].steps[2].deep[0] (step \"dhcp-offer\", Go deeper)": "04b484f963525c76465b0ee01694cbdf8c6d02426d5399cae7331c1bf133a22f",
    "units[0].steps[2].deep[1] (step \"dhcp-offer\", Go deeper)": "72fa58d73bd22ba9b335939ab649dcbe7841093b44cf90598277bade951e1159",
    "units[0].steps[2].deep[2] (step \"dhcp-offer\", Go deeper)": "c5ea0609ed36ad3ff7131c527e55ffead1108084a81f65cbdbc2eabce0a77fa6",
    "units[0].steps[3].deep[0] (step \"dhcp-request\", Go deeper)": "5dff8aec97ba54bee18dc687a5880eba6dedcfa652dbc176b092a2769cab6b52",
    "units[0].steps[3].deep[1] (step \"dhcp-request\", Go deeper)": "07e32da81bf524cc71e4578801e792fe085dca1648c8795eaa122b2f4c0e4aa6",
    "units[0].steps[4].deep[0] (step \"dhcp-acknowledge\", Go deeper)": "08f67e66f617cc1c743901178bcfaad71d7af4d620f294864c6e22ed06147a4d",
    "units[0].steps[4].deep[1] (step \"dhcp-acknowledge\", Go deeper)": "054de91713eddb22da993784484d0e00b3f0e70356fdaf680592bc2ea02b481d",
    "units[0].steps[4].deep[2] (step \"dhcp-acknowledge\", Go deeper)": "d32630af5db51a6fefff99039c127b6593331fb68acd9064e1a888184a0f9d10",
    "units[0].steps[5].deep[0] (step \"lease-renewal\", Go deeper)": "b4cecba044773b08996b5f57e14b98a9d120b23a080872b3f35511136b234072",
    "units[0].steps[5].deep[1] (step \"lease-renewal\", Go deeper)": "71c16053bc8ebce33c57dd2a9f00266cc60ce8cd9096c1be34ed27165a1ec8d9",
    "units[0].steps[5].deep[2] (step \"lease-renewal\", Go deeper)": "aaf095e2e00719bc75574e19c692cf9580be43cf63697dde5360fee4263cb6a4",
    "units[0].steps[5].deep[3] (step \"lease-renewal\", Go deeper)": "48a7b82ea5c328f6484b09232396790b5239db19e2bd6fab3e6cf5ed26daacdf",
    "units[0].learn.lead[0] (\"lead-1\")": "e7c1b5272166009c824ceb078d817c7b377c68b4ce99d9d98993172d4ac52248",
    "units[0].learn.terms[0] (\"term-client\")": "3838087c9aaec374ecae2490a75233e7b1518a725f2cfac30082f09574d6afdd",
    "units[0].learn.terms[1] (\"term-server\")": "81aa7d46d913315b1b65822b21de7a39b02496891fea70f8b203fb3910f9d184",
    "units[0].learn.terms[2] (\"term-broadcast\")": "302669e52628b81df40cbdf17a67526861bf058cfd389255c6bca07f4c619e8b",
    "units[0].learn.terms[3] (\"term-discover\")": "f2038e4bb8137aa49cd02c1979d0355c39bb37389c5d47949065af8a02a40f44",
    "units[0].learn.terms[4] (\"term-offer\")": "a58fc93734e0d6e6be0a692f8b3cefd6a69583b45fd38cc24d0f5fd7b2e69886",
    "units[0].learn.terms[5] (\"term-request\")": "9c9a1321cf28eaee6e871c6b56d9227043dbcd29a319425f0915606c74ef0aa8",
    "units[0].learn.terms[6] (\"term-ack\")": "a284a3647e82a9edf724bfdc3ac0b82355026d01f06efdf1922f67497cc24e6c",
    "units[0].learn.terms[7] (\"term-lease\")": "0609e9883f0161dcf14005845e7b9efa82d8537d50c103b06e35e21fbdd1d097",
    "units[0].learn.terms[8] (\"term-ip\")": "377a691be2e6b1790a98cd166c64ef89c0ad0accbf8043ed9ce727b701e2150e",
    "units[0].learn.terms[9] (\"term-renewal\")": "ed5783557f35f8f54ca33881834158ea83a4bbca0b2756996fb01eac5aaeb748",
    "units[0].learn.pattern (\"pattern\")": "405c316cf5fc989d9d3ea0a82d241afcf2fa94874cfab15f3bf4520a7c1dcc15",
    "units[0].learn.why[0] (\"why-1\")": "289b28bbf7fb66d64eae42e183a5ea4edaac42b2539f9c31aecfc9d546815948",
    "units[0].learn.why[1] (\"why-2\")": "09600161e00954a9604e2deb105bdec8ccb299f00967617ae4041913e43a899e",
    "units[0].learn.deep[0] (\"deep-pool\", Learn's Go deeper)": "4f6bc87b66d3026638a73cb0d8f830db03f63f14f1fe3f421a7622359a1ec3a3",
    "units[0].learn.deep[1] (\"deep-relay\", Learn's Go deeper)": "2533399531fdf8a4eae1e21ae14e59f002463eacd818b75b33581d6c32abeccf",
    "units[0].learn.deep[2] (\"deep-snooping\", Learn's Go deeper)": "bed345c1303220515c1480c7751be8de952260efc870eecb6dc4b3bddb642535",
    "units[0].learn.deep[3] (\"deep-ipv6\", Learn's Go deeper)": "1f6ee38f265146015341590ca8ef90ec277315f50b03f896e3810a97b31ba951",
    "units[0].learn.facts[0] (\"fact-ports\")": "825404bd091bbec2243c0c3c7f8ca6aed4005b1348695bba324c07c8a85b3896",
    "units[0].learn.facts[1] (\"fact-messages\")": "3a6585d6516ef50b65ac0d3d2e41b96258973c824c4f6f57eca7e382c1a6498f",
    "units[0].learn.facts[2] (\"fact-renewal\")": "3494872b255483431d2fbc1f6c83a2e7703b76ba099434cbb75b14da61adebe0",
    "units[0].learn.facts[3] (\"fact-no-server\")": "652ecdfb33b68ef6c927fd9c44d90ac3e9c8d579b7ca5d4190912b4d9aa184dc",
    "units[0].learn.facts[4] (\"fact-defined\")": "b36b626cb055ad7ba2ec489003bad53d8c3e59ac42dcd7295e6105b771c3ecf7",
    "units[0].learn.facts[5] (\"fact-home\")": "ea6f85a834d33905b0f5dbcd89b4cfee173fd01fb7a2d92031b27f45167a7167",
    "units[0].learn.facts[6] (\"fact-first\")": "8e366b82118ab9a0f6997636a1d408d799a488b0bc54c3a9bada3af31a7688fd",
    "units[0].learn.facts[7] (\"fact-settings\")": "666aeed68ec3455ae0fd83d776e0cea597aa3cc6331bc02ea3c85ed44817743f",
    "units[0].learn.facts[8] (\"fact-discover\")": "c09c52dbcdd75a9c5734fe0ad9329c7f3b7d1fe92e49fbee6b572ba82fc239fa",
    "units[0].learn.facts[9] (\"fact-replies\")": "66f25233a69ceccd13add17d10094cfa255f281cc74ebd12069b4be77a898f16",
    "units[0].learn.facts[10] (\"fact-offer\")": "0bafc4830a1953e07a4d4b15590bc8fc9fec6c6781dc25604288509a6368764d",
    "units[0].learn.facts[11] (\"fact-request\")": "a709552c359491e888eda1936e2cb2870ebc49284d577a71d27008c6ed7c18eb",
    "units[0].learn.facts[12] (\"fact-ack\")": "f3ff35fa8671ff33c285d837f59bf14d16d60ed5b82679b707119648215a7bb6",
    "units[0].learn.facts[13] (\"fact-same\")": "1647a6881381409434347544d221de16baa45e407ee2e606bd567aae419b6171",
    "units[0].practice[0].options[0] (question \"broadcast-discover\")": "47cb07068e83a5d77dd3d93124af5b71fa99f16904ed4a215a25718bd913460c",
    "units[0].practice[0].options[1] (question \"broadcast-discover\")": "deda2d485fb9ffe910d91ba6b28c9989f161bc2847fc8df412f96149bc272a6b",
    "units[0].practice[0].options[2] (question \"broadcast-discover\")": "7d6cf43eb7701c34eee129d33c09d83db3f9e997664b32fe4d0555b03ddc4bf2",
    "units[0].practice[1].options[0] (question \"renewal\")": "105467b46768aa6ce60cd8cd7b50be3db5c74f2d870a222d07eb8dd28720b119",
    "units[0].practice[1].options[1] (question \"renewal\")": "c29880dd4c1c8a20c88b6b359fd4b3c3edf3dcff23a7666c20752f85b75a4ad4",
    "units[0].practice[1].options[2] (question \"renewal\")": "0711792da22e15b6d931ceaab7a66a334f939e4103fa80256cca6ba871fd5161",
    "units[0].practice[0].prompt (question \"broadcast-discover\")": "2c91ff4ada3bb2e4b1099dbfe71282eff33f482a0c67cd69d94d4a527ffdac9b",
    "units[0].practice[1].prompt (question \"renewal\")": "8b85dbc65d14f640687f6f062d30aa9c03c864130b92fb66dfc2dcfd38d73fb7"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: what-is-dhcp

118 items: 117 ✅, 1 ⚠️, 0 ❌.

## Claims

### units[0].osi — ⚠️

Text: spans

What is wrong: at least two independent publishers of an allowed kind place DHCP at the same single OSI layer, 7, so by the badge rule a badge that says it spans layers does not pass.

- Note: The badge names no single layer, so I looked for allowed publishers that do. Two or more do, and at the same OSI layer. ProSec's company blog (prosec-networks.com/en/blog/dhcp/) puts DHCP at layer 7 of the OSI model. WireX Systems' DHCP explainer (wirexsystems.com/resource/protocols/dhcp/) puts it at the application layer of the OSI model. SynchroNet's blog (synchronet.net/dhcp-dora/) also gives layer 7, while saying it touches layers 2 and 3. I read all three on 2026-12-25; they are community sources with no visible link to one another.
- Note: Also met: GeeksforGeeks puts DHCP at an application layer without naming the model there. None of the lesson's own cited pages names a layer for DHCP, and I found no standard or major vendor page that does. A Cisco Community thread that a search listed could not be opened, so it is not counted.

### units[0].steps[0].deep[0] (step "client-initialization", Go deeper) — ✅

Text: With no address, the client uses 0.0.0.0 as its source and sends to 255.255.255.255, the broadcast address.

- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must have the
  > source address field in the IP header set to 0.
- `rfc-2131` §4.4.1
  > The client then broadcasts the DHCPDISCOVER on the local hardware broadcast address to the
  > 0xffffffff IP broadcast address and 'DHCP server' UDP port.
- `rfc-1122` §3.2.1.3
  > Limited broadcast. It MUST NOT be used as a source address. A datagram with this destination address
  > will be received by every host on the connected physical network but will not be forwarded outside
  > that network.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: RFC 1122 is an Internet Standard and defines how hosts treat the all-zeros source and the limited broadcast address.

### units[0].steps[0].deep[1] (step "client-initialization", Go deeper) — ✅

Text: It may remember its last address on this network and ask for that one again.

- `rfc-2131` §3.2
  > If a client remembers and wishes to reuse a previously allocated network address, a client may
  > choose to omit some of the steps described in the previous section.
- `rfc-2131` §4.4.2
  > The client MUST insert its known network address as a 'requested IP address' option in the
  > DHCPREQUEST message.
- `microsoft-dhcp-basics` §DHCPACK
  > If the client has previously had a DHCP assigned IP address and it is restarted, the client will
  > specifically request the previously leased IP address in a special DHCPREQUEST packet.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].steps[0].deep[2] (step "client-initialization", Go deeper) — ✅

Text: If nobody answers at all, it gives itself a link-local address in 169.254.0.0/16, which only works with its neighbours.

- `rfc-3927` §Abstract
  > This document describes how a host may automatically configure an interface with an IPv4 address
  > within the 169.254/16 prefix that is valid for communication with other devices connected to the
  > same physical (or logical) link.
- `rfc-3927` §1
  > Link-Local communication using IPv4 Link-Local addresses is not suitable for communication with
  > devices not directly connected to the same physical (or logical) link.
- `microsoft-dhcp-troubleshoot` §More information
  > If a Microsoft DHCP client does not receive a valid DHCP IPv4 address, the client is likely
  > configured to use an APIPA address.
- Note: RFC 3927 defines the 169.254/16 link-local addresses; it is not updated or obsoleted.
- Note: Leaves out that a device may do this rather than must; the RFC names Windows and Mac OS as doing it. Neighbours means devices on the same link.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].steps[1].deep[0] (step "dhcp-discover", Go deeper) — ✅

Text: Discover goes from 0.0.0.0:68 to 255.255.255.255:67 over UDP, and carries the laptop’s MAC address so the server can tell clients apart.

- `rfc-2131` §4.1
  > DHCP uses UDP as its transport protocol. DHCP messages from a client to a server are sent to the
  > 'DHCP server' port (67), and DHCP messages from a server to a client are sent to the 'DHCP client'
  > port (68).
- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must have the
  > source address field in the IP header set to 0.
- `rfc-2131` §4.4.1
  > The client then broadcasts the DHCPDISCOVER on the local hardware broadcast address to the
  > 0xffffffff IP broadcast address and 'DHCP server' UDP port.
- `rfc-2131` §4.4.1
  > The client MUST include its hardware address in the 'chaddr' field, if necessary for delivery of
  > DHCP reply messages.
- `rfc-2131` §4.2
  > If the client does not provide a 'client identifier' option, the server MUST use the contents of the
  > 'chaddr' field to identify the client.
- `iana-ports` §Registry
  > bootps 67 udp Bootstrap Protocol Server … bootpc 68 udp Bootstrap Protocol Client
- `microsoft-dhcp-troubleshoot` §More information
  > All communication is done on UDP ports 67 and 68.
- `microsoft-dhcp-basics` §DHCPDISCOVER
  > In the IP section, you can see the Destination address is 255.255.255.255 and the Source address is
  > 0.0.0.0.
- `microsoft-dhcp-basics` §DHCPDISCOVER
  > The DHCP section identifies the packet as a Discover packet and identifies the client in two places
  > using the physical address of the network card.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: The IANA registry gives 67 to the server and 68 to the client, and Microsoft puts all the traffic on that pair, so a client sends from 68.
- Note: Leaves out the separate client identifier option, which RFC 4361 (an update) prefers for telling clients apart. Servers still fall back to the MAC field, and Microsoft's clients put the MAC in the identifier too, so the sentence is true in the ordinary case.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].steps[1].deep[1] (step "dhcp-discover", Go deeper) — ✅

Text: Broadcasts don’t cross routers, so a network whose server is elsewhere needs a DHCP relay (on Cisco, ip helper-address).

- `rfc-1122` §3.2.1.3
  > Limited broadcast. It MUST NOT be used as a source address. A datagram with this destination address
  > will be received by every host on the connected physical network but will not be forwarded outside
  > that network.
- `rfc-2131` §1
  > Using BOOTP relay agents eliminates the necessity of having a DHCP server on each physical network
  > segment.
- `rfc-2131` §1.5
  > A BOOTP relay agent or relay agent is an Internet host or router that passes DHCP messages between
  > DHCP clients and DHCP servers.
- `microsoft-dhcp-training` §How DHCP works
  > Because IP broadcasts aren't routed, you need to configure a DHCP server on each subnet or configure
  > a DHCP relay.
- `microsoft-dhcp-troubleshoot` §More information
  > If the DHCP client and server are located in different logical network segments, a DHCP relay agent
  > acts a forwarder, sending the DHCP broadcast packets back and forth between peers.
- `paloalto-dhcp-messages` §DHCP Messages
  > If there is no DHCP server on its subnet and if DHCP Helper or DHCP Relay is configured properly,
  > the message is forwarded to DHCP servers on a different physical subnet.
- `cisco-dhcp-server` §Prerequisites for Configuring the DHCP Server
  > The Cisco DHCP relay agent is enabled on an interface only when you configure the ip helper-address
  > command.
- `cisco-dhcp-server` §Prerequisites for Configuring the DHCP Server
  > This command enables a DHCP broadcast to be forwarded to the configured DHCP server.
- `cisco-dhcp-troubleshoot` §Configure DHCP/BootP Relay Agent Feature on Cisco IOS® Router
  > Routers, by default, do not forward broadcast packets.
- `cisco-dhcp-troubleshoot` §Configure DHCP/BootP Relay Agent Feature on Cisco IOS® Router
  > To forward the BootP/DHCP request from the client to the DHCP server, the ip helper-address
  > interface command is used.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: RFC 1122 defines the limited broadcast and its reach. The Cisco command is confirmed by Cisco's own documentation for its current IOS XE 17 release and is Cisco's to define; the relay itself rests on RFC 2131, Microsoft, Palo Alto Networks and Cisco.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].steps[2].deep[0] (step "dhcp-offer", Go deeper) — ✅

Text: The Offer carries the address (yiaddr), the subnet mask, the default gateway, the DNS servers and the lease time, here 24 hours.

- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network address in the
  > 'yiaddr' field (and other configuration parameters in DHCP options).
- `rfc-2131` §4.3.1
  > The server MUST return to the client: o The client's network address, as determined by the rules
  > given earlier in this section, o The expiration time for the client's lease, as determined by the
  > rules given earlier in this section, o Parameters requested by the client
- `rfc-2132` §3.3
  > The subnet mask option specifies the client's subnet mask as per RFC 950 [5].
- `rfc-2132` §3.5
  > The router option specifies a list of IP addresses for routers on the client's subnet.
- `rfc-2132` §3.8
  > The domain name server option specifies a list of Domain Name System (STD 13, RFC 1035 [8]) name
  > servers available to the client.
- `rfc-2132` §9.2
  > In a server reply (DHCPOFFER), a DHCP server uses this option to specify the lease time it is
  > willing to offer.
- `microsoft-dhcp-server` §Why use DHCP?
  > Some examples of DHCP options are Router (default gateway), DNS Servers, and DNS Domain Name.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: RFC 2132 defines the options for the mask, the router, the DNS servers and the lease time; its updates do not change them.
- Note: The 24 hours is this lesson's example value. Leaves out that the mask, router and DNS options are sent when the client asks for them and the server has them, which is the ordinary case.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].steps[2].deep[1] (step "dhcp-offer", Go deeper) — ✅

Text: Servers may broadcast the Offer or send it straight to the client’s MAC.

- `rfc-2131` §4.1
  > If 'giaddr' is zero and 'ciaddr' is zero, and the broadcast bit is set, then the server broadcasts
  > DHCPOFFER and DHCPACK messages to 0xffffffff.
- `rfc-2131` §4.1
  > If the broadcast bit is not set and 'giaddr' is zero and 'ciaddr' is zero, then the server unicasts
  > DHCPOFFER and DHCPACK messages to the client's hardware address and 'yiaddr' address.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Leaves out the case where the reply goes back through a relay.

### units[0].steps[2].deep[2] (step "dhcp-offer", Go deeper) — ✅

Text: A network can have more than one DHCP server, so a client may get several offers; it takes one.

- `rfc-2131` §1.6
  > A DHCP client must be prepared to receive multiple responses to a request for configuration
  > parameters. Some installations may include multiple, overlapping DHCP servers to enhance reliability
  > and increase performance.
- `rfc-2131` §3.1
  > The client receives one or more DHCPOFFER messages from one or more servers.
- `rfc-2131` §4.4.1
  > The client collects DHCPOFFER messages over a period of time, selects one DHCPOFFER message from the
  > (possibly many) incoming DHCPOFFER messages
- `microsoft-dhcp-training` §How DHCP works
  > If the client receives multiple DHCPOFFER packets, it selects the first response.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].steps[3].deep[0] (step "dhcp-request", Go deeper) — ✅

Text: The Request still comes from 0.0.0.0, because the laptop can’t use the address until the server confirms it.

- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must have the
  > source address field in the IP header set to 0.
- `rfc-2131` §4.4.1
  > Once the DHCPACK message from the server arrives, the client is initialized and moves to BOUND
  > state.
- `microsoft-dhcp-basics` §DHCPREQUEST
  > The client retains 0.0.0.0 because the client hasn't received verification from the server that it's
  > okay to start using the address offered.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].steps[3].deep[1] (step "dhcp-request", Go deeper) — ✅

Text: It names the chosen server (option 54, server identifier) and the address it wants (option 50, requested IP address).

- `rfc-2131` §4.3.2
  > Client inserts the address of the selected server in 'server identifier', 'ciaddr' MUST be zero,
  > 'requested IP address' MUST be filled in with the yiaddr value from the chosen DHCPOFFER.
- `rfc-2131` §3.1
  > The client broadcasts a DHCPREQUEST message that MUST include the 'server identifier' option to
  > indicate which server it has selected, and that MAY include other options specifying desired
  > configuration values. The 'requested IP address' option MUST be set to the value of 'yiaddr' in the
  > DHCPOFFER message from the server.
- `rfc-2132` §9.7
  > DHCP clients also indicate which of several lease offers is being accepted by including this option
  > in a DHCPREQUEST message. The identifier is the IP address of the selected server. The code for this
  > option is 54, and its length is 4.
- `rfc-2132` §9.1
  > The code for this option is 50, and its length is 4.
- `iana-dhcp-parameters` §BOOTP Vendor Extensions and DHCP Options
  > Requested IP Address … DHCP Server Identification
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: RFC 2132 defines options 50 and 54, and the IANA registry (updated 2026-02-02) lists both codes with it as their reference.

### units[0].steps[4].deep[0] (step "dhcp-acknowledge", Go deeper) — ✅

Text: After the ACK, many clients send an ARP probe for their new address, to make sure nobody else is using it.

- `rfc-2131` §3.1
  > The client SHOULD perform a final check on the parameters (e.g., ARP for allocated network address),
  > and notes the duration of the lease specified in the DHCPACK message.
- `rfc-2131` §2.2
  > the client SHOULD probe the newly received address, e.g., with ARP.
- `rfc-5227` §2.1
  > Before beginning to use an IPv4 address (whether received from manual configuration, DHCP, or some
  > other means), a host implementing this specification MUST test to see if the address is already in
  > use, by broadcasting ARP Probe packets.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: RFC 5227 defines the ARP Probe and is not updated or obsoleted.
- Note: The standards recommend the check and do not count who does it; the claim's word for how common it is stays modest and fits them.

### units[0].steps[4].deep[1] (step "dhcp-acknowledge", Go deeper) — ✅

Text: If the server can’t give the address after all, it replies with a DHCPNAK and the client starts again from Discover.

- `rfc-2131` §3.1
  > If the selected server is unable to satisfy the DHCPREQUEST message (e.g., the requested network
  > address has been allocated), the server SHOULD respond with a DHCPNAK message.
- `rfc-2131` §3.1
  > If the client receives a DHCPNAK message, the client restarts the configuration process.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].steps[4].deep[2] (step "dhcp-acknowledge", Go deeper) — ✅

Text: The four messages, Discover, Offer, Request, Acknowledge, are often remembered as DORA.

- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet. … Each server may respond
  > with a DHCPOFFER message … The client broadcasts a DHCPREQUEST message … responds with a DHCPACK
  > message
- `microsoft-dhcp-troubleshoot` §More information
  > Broadcast-based DORA (Discover, Offer, Request, Acknowledgement).
- `canonical-dhcp-concepts` §The network version of DORA
  > The DHCP negotiation process is known as DORA: Discover, Offer, Request, Acknowledge.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: The nickname rests on Microsoft's and Canonical's pages, two independent publishers; both are live.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].steps[5].deep[0] (step "lease-renewal", Go deeper) — ✅

Text: Renewal starts at T1, half the lease, with a Request sent straight to the server.

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST message to the
  > server to extend its lease.
- `rfc-2131` §4.4.5
  > T1 defaults to (0.5 * duration_of_lease).
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Half the lease is the default, which a server can change.

### units[0].steps[5].deep[1] (step "lease-renewal", Go deeper) — ✅

Text: If the server doesn’t answer, the client broadcasts to any server at T2, seven-eighths of the lease.

- `rfc-2131` §4.4.5
  > T2 is the time at which the client enters the REBINDING state and attempts to contact any server.
- `rfc-2131` §4.4.5
  > If no DHCPACK arrives before time T2, the client moves to REBINDING state and sends (via broadcast)
  > a DHCPREQUEST message to extend its lease.
- `rfc-2131` §4.4.5
  > T2 defaults to (0.875 * duration_of_lease).
- `microsoft-dhcp-troubleshoot` §More information
  > These are sent after 87.5 percent of the IP address lease duration because this indicates that the
  > directed unicast request didn’t work.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Seven-eighths is the default, which a server can change.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].steps[5].deep[2] (step "lease-renewal", Go deeper) — ✅

Text: If the lease runs out, it must stop using the address and start again from Discover.

- `rfc-2131` §4.4.5
  > If the lease expires before the client receives a DHCPACK, the client moves to INIT state, MUST
  > immediately stop any other network processing and requests network initialization parameters as if
  > the client were uninitialized.
- `rfc-2131` §4.4.1
  > The client begins in INIT state and forms a DHCPDISCOVER message.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].steps[5].deep[3] (step "lease-renewal", Go deeper) — ✅

Text: A device that no longer needs its address can send a DHCPRELEASE to give it up.

- `rfc-2131` §4.4.6
  > If the client no longer requires use of its assigned network address (e.g., the client is gracefully
  > shut down), the client sends a DHCPRELEASE message to the server.
- `rfc-2131` §3.1
  > The client may choose to relinquish its lease on a network address by sending a DHCPRELEASE message
  > to the server.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: Four messages gave the laptop its address and settings, and two more renew the lease.

- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet.
- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network address in the
  > 'yiaddr' field (and other configuration parameters in DHCP options).
- `rfc-2131` §3.1
  > The client broadcasts a DHCPREQUEST message that MUST include the 'server identifier' option to
  > indicate which server it has selected, and that MAY include other options specifying desired
  > configuration values. The 'requested IP address' option MUST be set to the value of 'yiaddr' in the
  > DHCPOFFER message from the server.
- `rfc-2131` §3.1
  > The server selected in the DHCPREQUEST message commits the binding for the client to persistent
  > storage and responds with a DHCPACK message containing the configuration parameters for the
  > requesting client.
- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST message to the
  > server to extend its lease.
- `rfc-2131` §4.4.5
  > When the client receives a DHCPACK from the server, the client computes the lease expiration time as
  > the sum of the time at which the client sent the DHCPREQUEST message and the duration of the lease
  > in the DHCPACK message.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].learn.terms[0] ("term-client") — ✅

Text: DHCP client: The device asking for an address

- `rfc-2131` §1.5
  > A DHCP client is an Internet host using DHCP to obtain configuration parameters such as a network
  > address.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].learn.terms[1] ("term-server") — ✅

Text: DHCP server: The one handing addresses out, here your router

- `rfc-2131` §1.5
  > A DHCP server is an Internet host that returns configuration parameters to DHCP clients.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting are set
  > automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: That a home router is the server is confirmed by Microsoft's Windows page and Google's router settings page, two independent vendors.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.terms[2] ("term-broadcast") — ✅

Text: Broadcast: A message to every device on the network at once

- `rfc-1122` §3.2.1.3
  > Limited broadcast. It MUST NOT be used as a source address. A datagram with this destination address
  > will be received by every host on the connected physical network but will not be forwarded outside
  > that network.
- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet.
- Note: RFC 1122 defines the limited broadcast address and who receives it. The claim says network where the source says the connected physical network.

### units[0].learn.terms[3] ("term-discover") — ✅

Text: Discover: The client’s broadcast asking for an address

- `rfc-2131` §3.1
  > DHCPDISCOVER - Client broadcast to locate available servers.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Says asking for an address where the RFC's table says finding servers; the RFC section is about being given an address, so it is the same request in a beginner's words.

### units[0].learn.terms[4] ("term-offer") — ✅

Text: Offer: The server’s answer, with an address the client can take

- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network address in the
  > 'yiaddr' field (and other configuration parameters in DHCP options).
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].learn.terms[5] ("term-request") — ✅

Text: Request: The client’s message accepting an offer, or asking to keep its address

- `rfc-2131` §3.1
  > DHCPREQUEST - Client message to servers either (a) requesting offered parameters from one server and
  > implicitly declining offers from all others, (b) confirming correctness of previously allocated
  > address after, e.g., system reboot, or (c) extending the lease on a particular network address.
- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST message to the
  > server to extend its lease.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].learn.terms[6] ("term-ack") — ✅

Text: Acknowledge: The server’s confirmation that the client can use the address

- `rfc-2131` §3.1
  > DHCPACK - Server to client with configuration parameters, including committed network address.
- `rfc-2131` §4.4.1
  > Once the DHCPACK message from the server arrives, the client is initialized and moves to BOUND
  > state.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].learn.terms[7] ("term-lease") — ✅

Text: Lease: How long the address is lent for

- `rfc-2131` §2.2
  > In this document, the period over which a network address is allocated to a client is referred to as
  > a "lease" [11].
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].learn.terms[8] ("term-ip") — ✅

Text: IP address: The laptop’s own address on the network, where messages to it are sent

- `rfc-791` §2.3
  > The datagrams are routed from one internet module to another through individual networks based on
  > the interpretation of an internet address. … An address indicates where it is.
- `rfc-2131` §1.5
  > A DHCP client is an Internet host using DHCP to obtain configuration parameters such as a network
  > address.
- Note: RFC 791 is the Internet Standard that defines IPv4 and its addresses; its updates (1349, 2474, 6864) concern other header fields.

### units[0].learn.terms[9] ("term-renewal") — ✅

Text: Lease renewal: Asking to keep the address, before the lease runs out

- `rfc-2131` §2.2
  > The client may extend its lease with subsequent requests.
- `rfc-2131` §4.4.5
  > The client maintains two times, T1 and T2, that specify the times at which the client tries to
  > extend its lease on its network address. … T1 MUST be earlier than T2, which, in turn, MUST be
  > earlier than the time at which the client's lease will expire.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].learn.pattern ("pattern") — ✅

Text: Discover / Offer / Request / Acknowledge. DORA: a device getting a new address goes this way. A renewal is just the last two again.

- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet.
- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network address in the
  > 'yiaddr' field (and other configuration parameters in DHCP options).
- `rfc-2131` §3.1
  > The client broadcasts a DHCPREQUEST message that MUST include the 'server identifier' option to
  > indicate which server it has selected, and that MAY include other options specifying desired
  > configuration values. The 'requested IP address' option MUST be set to the value of 'yiaddr' in the
  > DHCPOFFER message from the server.
- `rfc-2131` §3.1
  > The server selected in the DHCPREQUEST message commits the binding for the client to persistent
  > storage and responds with a DHCPACK message containing the configuration parameters for the
  > requesting client.
- `rfc-2131` §3.2
  > The client broadcasts a DHCPREQUEST message on its local subnet. … Servers with knowledge of the
  > client's configuration parameters respond with a DHCPACK message to the client.
- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST message to the
  > server to extend its lease.
- `rfc-2131` §4.4.5
  > When the client receives a DHCPACK from the server, the client computes the lease expiration time as
  > the sum of the time at which the client sent the DHCPREQUEST message and the duration of the lease
  > in the DHCPACK message.
- `microsoft-dhcp-troubleshoot` §More information
  > Broadcast-based DORA (Discover, Offer, Request, Acknowledgement).
- `canonical-dhcp-concepts` §The network version of DORA
  > The DHCP negotiation process is known as DORA: Discover, Offer, Request, Acknowledge.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: The nickname rests on Microsoft and Canonical, two independent publishers.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.why[0] ("why-1") — ✅

Text: Without DHCP, someone would have to type an address, mask, router and DNS server into every phone, laptop and TV, and make sure no two clashed.

- `rfc-2131` §1
  > Manual allocation allows DHCP to be used to eliminate the error-prone process of manually
  > configuring hosts with IP addresses
- `rfc-2131` §1.6
  > Clients should require no manual configuration.
- `rfc-2131` §1.6
  > Guarantee that any specific network address will not be in use by more than one DHCP client at a
  > time
- `microsoft-dhcp-server` §Why use DHCP?
  > Without DHCP, IP addresses for new computers or computers that are moved from one subnet to another
  > must be configured manually
- `microsoft-dhcp-server` §Why use DHCP?
  > Some examples of DHCP options are Router (default gateway), DNS Servers, and DNS Domain Name.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Leaves out that a device can give itself a link-local address, which this lesson covers elsewhere and which does not reach beyond its own link.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.why[1] ("why-2") — ✅

Text: DHCP does it automatically, and takes addresses back from devices that leave.

- `rfc-2131` §1.6
  > Allow automated assignment of configuration parameters to new clients to avoid hand configuration
  > for new clients
- `rfc-2131` §1
  > Dynamic allocation is the only one of the three mechanisms that allows automatic reuse of an address
  > that is no longer needed by the client to which it was assigned.
- `rfc-2131` §2.2
  > In such environments, the allocation mechanism will reuse addresses whose lease has expired.
- `microsoft-dhcp-server` §Why use DHCP?
  > Because the IP addresses are dynamic (leased) rather than static (permanently assigned), addresses
  > no longer in use are automatically returned to the pool for reallocation.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Leaves out that the address comes back when its lease ends or the device releases it, not at the moment the device goes.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.deep[0] ("deep-pool", Learn's Go deeper) — ✅

Text: Servers hand out addresses from a pool (a scope), and can reserve one for a particular MAC so a printer always gets the same address.

- `rfc-2131` §4.3.1
  > A new address allocated from the server's pool of available addresses
- `microsoft-dhcp-server` §Why use DHCP?
  > The DHCP server maintains a pool of IP addresses and leases an address to any DHCP-enabled client
  > when it starts up on the network.
- `microsoft-dhcp-server` §Why use DHCP?
  > Reserved IP addresses associated with particular DHCP clients. This allows consistent assignment of
  > a single IP address to a single DHCP client.
- `microsoft-dhcp-quickstart` §Manage reservations
  > Reservations are stored using a network interface card's (NIC) MAC address and ensure that the DHCP
  > server exclusively leases a specific IP address to a specific MAC address.
- `microsoft-dhcp-quickstart` §Configure an IPv4 scope
  > Scopes are used to indicate the range of IP addresses for your DHCP server and its clients.
- `cisco-dhcp-troubleshoot` §Appendix A: Cisco IOS DHCP Sample Configuration
  > DHCP pool (scope) name is test_dhcp.
- `google-nest-dhcp-reservation` §Set DHCP IP reservation or a Static IP address for a device
  > When you use DHCP IP reservation, your Wi-Fi network assigns the same IP address to a specific
  > device whenever that device connects to your network.
- `google-nest-dhcp-reservation` §Why use DHCP IP reservation or Static IP
  > But sometimes, you want devices to always have the same IP address, for example, a wireless printer.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: The reservation is confirmed by Microsoft and Google, and the word scope by Microsoft and Cisco. Uses pool and scope as one word, as Cisco's sample does; Microsoft's scope is the address range the pool comes from.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.deep[1] ("deep-relay", Learn's Go deeper) — ✅

Text: On bigger networks, a relay on each router forwards broadcasts to a central server.

- `rfc-2131` §1
  > Using BOOTP relay agents eliminates the necessity of having a DHCP server on each physical network
  > segment.
- `rfc-2131` §1.5
  > A BOOTP relay agent or relay agent is an Internet host or router that passes DHCP messages between
  > DHCP clients and DHCP servers.
- `microsoft-dhcp-training` §How DHCP works
  > Because IP broadcasts aren't routed, you need to configure a DHCP server on each subnet or configure
  > a DHCP relay.
- `microsoft-dhcp-server` §Benefits of DHCP Server
  > The forwarding of initial DHCP messages by using a DHCP relay agent, which eliminates the need for a
  > DHCP server on every subnet.
- `paloalto-dhcp-overview` §DHCP
  > A device acting as a DHCP relay agent transmits DHCP messages between DHCP clients and servers.
- `paloalto-dhcp-messages` §DHCP Messages
  > If there is no DHCP server on its subnet and if DHCP Helper or DHCP Relay is configured properly,
  > the message is forwarded to DHCP servers on a different physical subnet.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Speaks generally of each router: a relay is needed only where devices have no server on their own network, and it forwards the DHCP broadcasts, not every broadcast.
- Note: Palo Alto Networks now serves both pages from a new address on the same site; the old links redirect there and the passages are present.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.deep[2] ("deep-snooping", Learn's Go deeper) — ✅

Text: DHCP snooping on switches blocks rogue servers.

- `rfc-7610` §Abstract
  > This document specifies a mechanism for protecting hosts connected to a switched network against
  > rogue DHCPv6 servers. It is based on DHCPv6 packet filtering at the layer 2 device at which the
  > packets are received. A similar mechanism has been widely deployed in IPv4 networks ('DHCP
  > snooping')
- `rfc-7513` §4.3.3
  > In this way, DHCP Server-to-Client messages from bogus DHCP servers are filtered on the perimeter,
  > having entered through untrusted points of attachment.
- Note: Two independent RFCs, both current: RFC 7610 names the widely used IPv4 feature and its purpose, and RFC 7513 describes the same filtering on a device that snoops DHCP.
- Note: Leaves out that the switch blocks the rogue server's messages and has to be told which ports to trust.

### units[0].learn.deep[3] ("deep-ipv6", Learn's Go deeper) — ✅

Text: IPv6 can use DHCPv6, or let devices make their own address (SLAAC).

- `rfc-9915` §Abstract
  > This document specifies the Dynamic Host Configuration Protocol for IPv6 (DHCPv6), an extensible
  > mechanism for configuring nodes with network configuration parameters, IP addresses, and prefixes. …
  > DHCPv6 can operate either in place of or in addition to stateless address autoconfiguration (SLAAC).
- `rfc-4862` §1
  > The stateless mechanism allows a host to generate its own addresses using a combination of locally
  > available information and information advertised by routers.
- Note: RFC 9915 is the current definition of DHCPv6 (it replaced RFC 8415) and RFC 4862 defines SLAAC; its updates (7527, 9762) leave this true.
- Note: Leaves out that a network may use both at once.

### units[0].learn.facts[0] ("fact-ports") — ✅

Text: Ports: UDP 67 (server), 68 (client)

- `iana-ports` §Registry
  > bootps 67 udp Bootstrap Protocol Server … bootpc 68 udp Bootstrap Protocol Client
- `rfc-2131` §4.1
  > DHCP uses UDP as its transport protocol. DHCP messages from a client to a server are sent to the
  > 'DHCP server' port (67), and DHCP messages from a server to a client are sent to the 'DHCP client'
  > port (68).
- Note: The IANA registry is the live list that assigns these ports, and RFC 2131 defines their use by DHCP.

### units[0].learn.facts[1] ("fact-messages") — ✅

Text: Messages: Discover, Offer, Request, Ack, plus others such as NAK and Release

- `rfc-2131` §3.1
  > DHCPDISCOVER - Client broadcast to locate available servers.
- `rfc-2131` §3.1
  > DHCPOFFER - Server to client in response to DHCPDISCOVER with offer of configuration parameters.
- `rfc-2132` §9.6
  > This option is used to convey the type of the DHCP message.
- `iana-dhcp-parameters` §DHCP Message Type 53 Values
  > 1 DHCPDISCOVER … 2 DHCPOFFER … 3 DHCPREQUEST … 5 DHCPACK … 6 DHCPNAK … 7 DHCPRELEASE
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: RFC 2132 defines the message type option and its values, and the IANA registry (updated 2026-02-02) lists them today.

### units[0].learn.facts[2] ("fact-renewal") — ✅

Text: Renewal: at 50% of the lease, a Request straight to the server, whose ACK starts the lease again; with no answer, a broadcast to any server at 87.5%

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST message to the
  > server to extend its lease.
- `rfc-2131` §4.4.5
  > When the client receives a DHCPACK from the server, the client computes the lease expiration time as
  > the sum of the time at which the client sent the DHCPREQUEST message and the duration of the lease
  > in the DHCPACK message.
- `rfc-2131` §4.4.5
  > If no DHCPACK arrives before time T2, the client moves to REBINDING state and sends (via broadcast)
  > a DHCPREQUEST message to extend its lease.
- `rfc-2131` §4.4.5
  > T2 defaults to (0.875 * duration_of_lease).
- `microsoft-dhcp-troubleshoot` §More information
  > These are sent directly to the DHCP server from the DHCP client to renew the IP address assignment
  > after 50 percent of the IP address lease time.
- `microsoft-dhcp-troubleshoot` §More information
  > These are sent after 87.5 percent of the IP address lease duration because this indicates that the
  > directed unicast request didn’t work.
- `microsoft-dhcp-training` §DHCP lease renewal
  > To attempt to renew the IP address lease, the client sends a unicast DHCPREQUEST message.
- `microsoft-dhcp-training` §DHCP lease renewal
  > If renewal is successful, the lease period resets.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Both percentages are defaults, which a server can change.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.facts[3] ("fact-no-server") — ✅

Text: No server?: 169.254.x.x, neighbours only

- `rfc-3927` §Abstract
  > This document describes how a host may automatically configure an interface with an IPv4 address
  > within the 169.254/16 prefix that is valid for communication with other devices connected to the
  > same physical (or logical) link.
- `rfc-3927` §1
  > Link-Local communication using IPv4 Link-Local addresses is not suitable for communication with
  > devices not directly connected to the same physical (or logical) link.
- `rfc-3927` §2.7
  > An IPv4 packet whose source and/or destination address is in the 169.254/16 prefix MUST NOT be sent
  > to any router for forwarding
- `microsoft-dhcp-troubleshoot` §More information
  > If a Microsoft DHCP client does not receive a valid DHCP IPv4 address, the client is likely
  > configured to use an APIPA address.
- Note: RFC 3927 defines these addresses and is not updated or obsoleted.
- Note: Leaves out that a device may be set not to do this.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.facts[4] ("fact-defined") — ✅

Text: Defined in: RFC 2131, Dynamic Host Configuration Protocol

- `rfc-2131` §1
  > The Dynamic Host Configuration Protocol (DHCP) provides configuration parameters to Internet hosts.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: RFC 2131's title is the protocol's full name.

### units[0].learn.facts[5] ("fact-home") — ✅

Text: In a home: the Wi-Fi router is the DHCP server, with a pool of addresses to lend

- `rfc-2131` §4.3.1
  > A new address allocated from the server's pool of available addresses
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting are set
  > automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- `microsoft-dhcp-server` §Why use DHCP?
  > The DHCP server maintains a pool of IP addresses and leases an address to any DHCP-enabled client
  > when it starts up on the network.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Microsoft and Google, two independent vendors, confirm the home router's part. Speaks of the ordinary home; a home can run a separate server.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.facts[6] ("fact-first") — ✅

Text: Before it has an address: a client has no address to send from and doesn’t know the server, so it broadcasts from 0.0.0.0 to 255.255.255.255, every device on its network

- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must have the
  > source address field in the IP header set to 0.
- `rfc-2131` §4.4.1
  > The client then broadcasts the DHCPDISCOVER on the local hardware broadcast address to the
  > 0xffffffff IP broadcast address and 'DHCP server' UDP port.
- `rfc-2131` §4.4.4
  > The DHCP client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM messages, unless the client
  > knows the address of a DHCP server.
- `rfc-1122` §3.2.1.3
  > Limited broadcast. It MUST NOT be used as a source address. A datagram with this destination address
  > will be received by every host on the connected physical network but will not be forwarded outside
  > that network.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: RFC 1122 defines who receives the limited broadcast.

### units[0].learn.facts[7] ("fact-settings") — ✅

Text: Hands out: what a new device needs and doesn’t have yet: an IP address, the subnet mask, the router and the DNS server, with a lease time

- `rfc-2131` §3.1
  > The client receives the DHCPACK message with configuration parameters.
- `rfc-2131` §4.3.1
  > The server MUST return to the client: o The client's network address, as determined by the rules
  > given earlier in this section, o The expiration time for the client's lease, as determined by the
  > rules given earlier in this section, o Parameters requested by the client
- `rfc-2131` §1.6
  > Each client should be able to discover appropriate local configuration parameters without user
  > intervention and incorporate those parameters into its own configuration.
- `rfc-2132` §3.3
  > The subnet mask option specifies the client's subnet mask as per RFC 950 [5].
- `rfc-2132` §3.5
  > The router option specifies a list of IP addresses for routers on the client's subnet.
- `rfc-2132` §3.8
  > The domain name server option specifies a list of Domain Name System (STD 13, RFC 1035 [8]) name
  > servers available to the client.
- `rfc-2132` §9.2
  > In a server reply (DHCPOFFER), a DHCP server uses this option to specify the lease time it is
  > willing to offer.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: RFC 2132 defines the four options.

### units[0].learn.facts[8] ("fact-discover") — ✅

Text: The Discover carries: the laptop’s MAC address, so the server can tell clients apart

- `rfc-2131` §4.4.1
  > The client MUST include its hardware address in the 'chaddr' field, if necessary for delivery of
  > DHCP reply messages.
- `rfc-2131` §4.2
  > If the client does not provide a 'client identifier' option, the server MUST use the contents of the
  > 'chaddr' field to identify the client.
- `microsoft-dhcp-basics` §DHCPDISCOVER
  > The DHCP section identifies the packet as a Discover packet and identifies the client in two places
  > using the physical address of the network card.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Leaves out the separate client identifier option, which RFC 4361 (an update) prefers; servers still use the MAC field when it is missing, and common clients put the MAC in it.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.facts[9] ("fact-replies") — ✅

Text: Replies: from port 67 to port 68, sent straight to the laptop at the offered address, or broadcast

- `rfc-2131` §4.1
  > DHCP uses UDP as its transport protocol. DHCP messages from a client to a server are sent to the
  > 'DHCP server' port (67), and DHCP messages from a server to a client are sent to the 'DHCP client'
  > port (68).
- `rfc-2131` §4.1
  > If the broadcast bit is not set and 'giaddr' is zero and 'ciaddr' is zero, then the server unicasts
  > DHCPOFFER and DHCPACK messages to the client's hardware address and 'yiaddr' address.
- `rfc-2131` §4.1
  > If 'giaddr' is zero and 'ciaddr' is zero, and the broadcast bit is set, then the server broadcasts
  > DHCPOFFER and DHCPACK messages to 0xffffffff.
- `iana-ports` §Registry
  > bootps 67 udp Bootstrap Protocol Server … bootpc 68 udp Bootstrap Protocol Client
- `microsoft-dhcp-troubleshoot` §More information
  > All communication is done on UDP ports 67 and 68.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Leaves out replies that go through a relay.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.facts[10] ("fact-offer") — ✅

Text: An Offer: isn’t final; the server holds the address while the client decides

- `rfc-2131` §4.3.2
  > Because the servers have not committed any network address assignments on the basis of a DHCPOFFER,
  > servers are free to reuse offered network addresses in response to subsequent requests. As an
  > implementation detail, servers SHOULD NOT reuse offered addresses
- `rfc-2131` §4.3.1
  > While not required for correct operation of DHCP, the server SHOULD NOT reuse the selected network
  > address before the client responds to the server's DHCPOFFER message.
- `microsoft-dhcp-basics` §DHCPREQUEST
  > more than one DHCP server may have responded and may be holding a reservation for an Offer made to
  > the client.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Holding the address is what the RFC recommends, not a strict duty; it is the ordinary case.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.facts[11] ("fact-request") — ✅

Text: The Request: is broadcast from 0.0.0.0 and names the chosen server (option 54) and the address (option 50); other servers take back their offers

- `rfc-2131` §3.1
  > The client broadcasts a DHCPREQUEST message that MUST include the 'server identifier' option to
  > indicate which server it has selected, and that MAY include other options specifying desired
  > configuration values. The 'requested IP address' option MUST be set to the value of 'yiaddr' in the
  > DHCPOFFER message from the server.
- `rfc-2131` §3.1
  > Those servers not selected by the DHCPREQUEST message use the message as notification that the
  > client has declined that server's offer.
- `rfc-2131` §4.3.2
  > Client inserts the address of the selected server in 'server identifier', 'ciaddr' MUST be zero,
  > 'requested IP address' MUST be filled in with the yiaddr value from the chosen DHCPOFFER.
- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must have the
  > source address field in the IP header set to 0.
- `rfc-2132` §9.7
  > DHCP clients also indicate which of several lease offers is being accepted by including this option
  > in a DHCPREQUEST message. The identifier is the IP address of the selected server. The code for this
  > option is 54, and its length is 4.
- `rfc-2132` §9.1
  > The code for this option is 50, and its length is 4.
- `iana-dhcp-parameters` §BOOTP Vendor Extensions and DHCP Options
  > Requested IP Address … DHCP Server Identification
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: RFC 2132 defines options 50 and 54, and IANA lists them. This is the Request that answers an offer; a renewal is described in the lesson's own renewal fact.

### units[0].learn.facts[12] ("fact-ack") — ✅

Text: After the ACK: the client uses the address and settings; not before

- `rfc-2131` §3.1
  > The client receives the DHCPACK message with configuration parameters. … At this … point, the client
  > is configured.
- `rfc-2131` §4.4.1
  > Once the DHCPACK message from the server arrives, the client is initialized and moves to BOUND
  > state.
- `microsoft-dhcp-basics` §DHCPREQUEST
  > The client retains 0.0.0.0 because the client hasn't received verification from the server that it's
  > okay to start using the address offered.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].learn.facts[13] ("fact-same") — ✅

Text: Same address: a client that keeps renewing keeps the same address

- `rfc-2131` §2.2
  > The client may extend its lease with subsequent requests.
- `microsoft-dhcp-training` §DHCP lease renewal
  > It's possible for a computer to have the same DHCP-assigned IP address for a long time. This is
  > because the computer renews the lease multiple times.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Leaves out that a server may refuse to extend a lease, which is not the ordinary case.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].practice[0].options[0] (question "broadcast-discover") — ✅

Text: It doesn’t know who the DHCP server is yet. (the answer) Feedback: Right. With no address and no server to ask, it broadcasts to every device.

- `rfc-2131` §4.4.4
  > The DHCP client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM messages, unless the client
  > knows the address of a DHCP server.
- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must have the
  > source address field in the IP header set to 0.
- `rfc-1122` §3.2.1.3
  > Limited broadcast. It MUST NOT be used as a source address. A datagram with this destination address
  > will be received by every host on the connected physical network but will not be forwarded outside
  > that network.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].practice[0].options[1] (question "broadcast-discover") — ✅

Text: Broadcasts are faster. (not the answer) Feedback: Not quite. It broadcasts because it doesn’t know the server’s address yet.

- `rfc-2131` §4.4.4
  > The DHCP client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM messages, unless the client
  > knows the address of a DHCP server.
- `rfc-2131` §3.1
  > DHCPDISCOVER - Client broadcast to locate available servers.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].practice[0].options[2] (question "broadcast-discover") — ✅

Text: To tell every device its new address. (not the answer) Feedback: Not quite. It has no address yet. That’s what it’s asking for.

- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must have the
  > source address field in the IP header set to 0.
- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network address in the
  > 'yiaddr' field (and other configuration parameters in DHCP options).
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

### units[0].practice[1].options[0] (question "renewal") — ✅

Text: Gives the address back. (not the answer) Feedback: Not quite. It only gives it back if it leaves. Halfway through, it asks to keep it.

- `rfc-2131` §4.4.6
  > If the client no longer requires use of its assigned network address (e.g., the client is gracefully
  > shut down), the client sends a DHCPRELEASE message to the server.
- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST message to the
  > server to extend its lease.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: Says leaves where the RFC says the client no longer needs the address, for example at a clean shutdown. Leaves out that a lease can also simply run out.

### units[0].practice[1].options[1] (question "renewal") — ✅

Text: Asks the router directly to keep its address. (the answer) Feedback: Yes. That’s a renewal: a direct Request, and an ACK starts the lease again.

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST message to the
  > server to extend its lease.
- `rfc-2131` §4.4.5
  > When the client receives a DHCPACK from the server, the client computes the lease expiration time as
  > the sum of the time at which the client sent the DHCPREQUEST message and the duration of the lease
  > in the DHCPACK message.
- `microsoft-dhcp-training` §DHCP lease renewal
  > To attempt to renew the IP address lease, the client sends a unicast DHCPREQUEST message.
- `microsoft-dhcp-training` §DHCP lease renewal
  > If renewal is successful, the lease period resets.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.
- Note: the web pages cited here were live on 2026-12-25 and describe current products or practice.

### units[0].practice[1].options[2] (question "renewal") — ✅

Text: Broadcasts a new Discover. (not the answer) Feedback: Not quite. It knows its server now, so it asks it directly.

- `rfc-2131` §4.4.4
  > The DHCP client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM messages, unless the client
  > knows the address of a DHCP server.
- `rfc-2131` §4.1
  > DHCP clients MUST use the IP address provided in the 'server identifier' option for any unicast
  > requests to the DHCP server.
- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST message to the
  > server to extend its lease.
- Note: RFC 2131 is the current definition of DHCP for IPv4: its messages, their fields and the client's and server's procedures. The RFC Editor lists four updates (3396, 4361, 5494, 6842) and no successor; none changes this.

## Traced, example and unbacked parts

- title — ✅
- units[0].name — ✅
- backing (the lesson's subtitle and summary) — ✅ (The last sentence points to another lesson on the site. It says nothing about the technology, no Learn part states it, and I did not check that the lesson exists.)
- units[0].backing (the unit's full name and purpose) — ✅
- units[0].scene.backing (the scene) — ✅
- units[0].overview.hookBacking (the Overview hook) — ✅ (Same closing pointer as the summary, judged the same way.)
- units[0].overview.backing (the Overview description) — ✅
- units[0].overview.facts[0] (Overview fact "Used for") — ✅
- units[0].overview.facts[1] (Overview fact "Ports") — ✅
- units[0].overview.facts[2] (Overview fact "Messages") — ✅
- units[0].overview.facts[3] (Overview fact "Also hands out") — ✅
- units[0].overview.facts[4] (Overview fact "This example") — ✅
- units[0].steps[0] (step "client-initialization") — ✅
- units[0].steps[0].facts[0] (step "client-initialization", fact "Laptop’s address") — ✅
- units[0].steps[0].facts[1] (step "client-initialization", fact "Knows the router?") — ✅
- units[0].steps[0].facts[2] (step "client-initialization", fact "Needs") — ✅
- units[0].steps[0].facts[3] (step "client-initialization", fact "Server here") — ✅
- units[0].steps[1] (step "dhcp-discover") — ✅ (That only a DHCP server answers is not said in those words by the parts it traces to. It follows from them: the message asks for an address, and the server is the one that hands addresses out.)
- units[0].steps[1].facts[0] (step "dhcp-discover", fact "From") — ✅
- units[0].steps[1].facts[1] (step "dhcp-discover", fact "To") — ✅
- units[0].steps[1].facts[2] (step "dhcp-discover", fact "Carries") — ✅
- units[0].steps[1].facts[3] (step "dhcp-discover", fact "Over") — ✅
- units[0].steps[1].events[0] (event "m1") — ✅
- units[0].steps[2] (step "dhcp-offer") — ✅
- units[0].steps[2].facts[0] (step "dhcp-offer", fact "Offers") — ✅
- units[0].steps[2].facts[1] (step "dhcp-offer", fact "Mask") — ✅
- units[0].steps[2].facts[2] (step "dhcp-offer", fact "Router and DNS") — ✅
- units[0].steps[2].facts[3] (step "dhcp-offer", fact "Lease") — ✅
- units[0].steps[2].events[0] (event "m2") — ✅
- units[0].steps[2].events[1] (event "settings-1") — ✅
- units[0].steps[2].events[2] (event "settings-2") — ✅
- units[0].steps[2].events[3] (event "settings-3") — ✅
- units[0].steps[2].events[4] (event "settings-4") — ✅
- units[0].steps[2].events[5] (event "settings-5") — ✅
- units[0].steps[3] (step "dhcp-request") — ✅
- units[0].steps[3].facts[0] (step "dhcp-request", fact "From") — ✅
- units[0].steps[3].facts[1] (step "dhcp-request", fact "To") — ✅
- units[0].steps[3].facts[2] (step "dhcp-request", fact "Asks for") — ✅
- units[0].steps[3].facts[3] (step "dhcp-request", fact "Names the server") — ✅
- units[0].steps[3].events[0] (event "m3") — ✅
- units[0].steps[3].events[1] (event "settings-6") — ✅
- units[0].steps[4] (step "dhcp-acknowledge") — ✅
- units[0].steps[4].facts[0] (step "dhcp-acknowledge", fact "Address") — ✅
- units[0].steps[4].facts[1] (step "dhcp-acknowledge", fact "Router") — ✅
- units[0].steps[4].facts[2] (step "dhcp-acknowledge", fact "DNS") — ✅
- units[0].steps[4].facts[3] (step "dhcp-acknowledge", fact "Four messages") — ✅
- units[0].steps[4].events[0] (event "m4") — ✅
- units[0].steps[4].events[1] (event "settings-7") — ✅
- units[0].steps[4].events[2] (event "settings-8") — ✅
- units[0].steps[4].events[3] (event "settings-9") — ✅
- units[0].steps[4].events[4] (event "settings-10") — ✅
- units[0].steps[4].events[5] (event "settings-11") — ✅
- units[0].steps[5] (step "lease-renewal") — ✅ (Says staying on the network where the Learn part says the client keeps renewing; a device that stays does renew.)
- units[0].steps[5].facts[0] (step "lease-renewal", fact "Renews at") — ✅
- units[0].steps[5].facts[1] (step "lease-renewal", fact "Sent to") — ✅
- units[0].steps[5].facts[2] (step "lease-renewal", fact "If no answer") — ✅
- units[0].steps[5].facts[3] (step "lease-renewal", fact "Lease") — ✅
- units[0].steps[5].events[0] (event "m5") — ✅
- units[0].steps[5].events[1] (event "m6") — ✅
- units[0].steps[5].events[2] (event "settings-12") — ✅
- units[0].practice[0].prompt (question "broadcast-discover") — ✅
- units[0].practice[1].prompt (question "renewal") — ✅

## Sources

- `canonical-dhcp-concepts`: current. Live blog post by Bill Wear, 17 June 2021; still describes current practice. Checked 2026-12-25.
- `cisco-dhcp-server`: current. Live guide for IOS XE 17, updated November 15, 2022. Checked 2026-12-25.
- `cisco-dhcp-troubleshoot`: current. Live page, updated September 22, 2023. Checked 2026-12-25.
- `google-nest-dhcp-reservation`: current. Live help page for a current product. Checked 2026-12-25.
- `google-nest-lan-ip`: current. Live help page for a current product. Checked 2026-12-25.
- `iana-dhcp-parameters`: current. The live registry, last updated 2026-02-02. Checked 2026-12-25.
- `iana-ports`: current. The live registry. Checked 2026-12-25.
- `microsoft-dhcp-basics`: current. Live page. Its examples are old Windows versions, but the exchange it shows is the one RFC 2131 still defines. Checked 2026-12-25.
- `microsoft-dhcp-quickstart`: current. Live page for current Windows Server. Checked 2026-12-25.
- `microsoft-dhcp-server`: current. Live page for Windows Server 2016 to 2025, updated 2025-05-13. Checked 2026-12-25.
- `microsoft-dhcp-training`: current. Live training page. Checked 2026-12-25.
- `microsoft-dhcp-troubleshoot`: current. Live page, updated 2022-12-07. Checked 2026-12-25.
- `microsoft-network-settings`: current. Live Windows support page. Checked 2026-12-25.
- `paloalto-dhcp-messages`: current. Live; the registered address redirects to the publisher's new one, docs.paloaltonetworks.com/ngfw/networking/dhcp/dhcp-messages. Checked 2026-12-25.
- `paloalto-dhcp-overview`: current. Live; the registered address redirects to the publisher's new one, docs.paloaltonetworks.com/ngfw/networking/dhcp. Checked 2026-12-25.
- `rfc-1122`: current. Internet Standard; updated by nine RFCs, none of which touches the address rules cited; not obsoleted. Checked 2026-12-25.
- `rfc-2131`: current. Draft Standard; updated by RFCs 3396, 4361, 5494 and 6842, read today; not obsoleted. Checked 2026-12-25.
- `rfc-2132`: current. Draft Standard; updated by RFCs 3442, 3942, 4361, 4833 and 5494, read today; not obsoleted. Checked 2026-12-25.
- `rfc-3927`: current. Proposed Standard; no updates; not obsoleted. Checked 2026-12-25.
- `rfc-4862`: current. Draft Standard; updated by RFCs 7527 and 9762, read today; not obsoleted. Checked 2026-12-25.
- `rfc-5227`: current. Proposed Standard; no updates; not obsoleted. Checked 2026-12-25.
- `rfc-7513`: current. Proposed Standard; no updates; not obsoleted. Checked 2026-12-25.
- `rfc-7610`: current. Best Current Practice; no updates; not obsoleted. Checked 2026-12-25.
- `rfc-791`: current. Internet Standard; updated by RFCs 1349, 2474 and 6864; not obsoleted. Checked 2026-12-25.
- `rfc-9915`: current. Internet Standard; replaced RFC 8415; no updates; not obsoleted. Checked 2026-12-25.

## Limit overrides

None.
