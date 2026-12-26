```json fact-check
{
  "slug": "dhcp",
  "hash": "52c0b641c4a564b39340d2426f9bd3625e73f93323b1ea841dc385765cc4cf43",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].osi": "✅",
    "backing (the lesson's subtitle and summary)": "⚠️",
    "units[0].backing (the unit's full name and purpose)": "✅",
    "units[0].scene.backing (the scene)": "✅",
    "units[0].overview.hookBacking (the Overview hook)": "✅",
    "units[0].overview.backing (the Overview description)": "✅",
    "units[0].overview.facts[0] (Overview fact \"Ports\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Hands out\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Exchange\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Lease\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"Defined in\")": "✅",
    "units[0].steps[0] (step \"discover\")": "✅",
    "units[0].steps[0].facts[0] (step \"discover\", fact \"From\")": "✅",
    "units[0].steps[0].facts[1] (step \"discover\", fact \"To\")": "✅",
    "units[0].steps[0].facts[2] (step \"discover\", fact \"MAC destination\")": "✅",
    "units[0].steps[0].facts[3] (step \"discover\", fact \"Laptop MAC\")": "✅",
    "units[0].steps[0].events[0] (event \"msg-discover\")": "✅",
    "units[0].steps[1] (step \"offer\")": "✅",
    "units[0].steps[1].facts[0] (step \"offer\", fact \"Address offered\")": "✅",
    "units[0].steps[1].facts[1] (step \"offer\", fact \"Subnet mask\")": "✅",
    "units[0].steps[1].facts[2] (step \"offer\", fact \"Gateway\")": "✅",
    "units[0].steps[1].facts[3] (step \"offer\", fact \"Lease\")": "✅",
    "units[0].steps[1].events[0] (event \"msg-offer\")": "✅",
    "units[0].steps[2] (step \"request\")": "✅",
    "units[0].steps[2].facts[0] (step \"request\", fact \"Address requested\")": "✅",
    "units[0].steps[2].facts[1] (step \"request\", fact \"Server chosen\")": "✅",
    "units[0].steps[2].facts[2] (step \"request\", fact \"Sent from\")": "✅",
    "units[0].steps[2].events[0] (event \"msg-request\")": "✅",
    "units[0].steps[3] (step \"acknowledge\")": "⚠️",
    "units[0].steps[3].facts[0] (step \"acknowledge\", fact \"Address\")": "✅",
    "units[0].steps[3].facts[1] (step \"acknowledge\", fact \"Lease\")": "✅",
    "units[0].steps[3].facts[2] (step \"acknowledge\", fact \"Lease table row\")": "✅",
    "units[0].steps[3].events[0] (event \"msg-ack\")": "✅",
    "units[0].steps[3].events[1] (event \"lease-add\")": "✅",
    "units[0].steps[4] (step \"renew\")": "✅",
    "units[0].steps[4].facts[0] (step \"renew\", fact \"Renews at\")": "✅",
    "units[0].steps[4].facts[1] (step \"renew\", fact \"Sent to\")": "✅",
    "units[0].steps[4].facts[2] (step \"renew\", fact \"New expiry\")": "✅",
    "units[0].steps[4].events[0] (event \"msg-renew-request\")": "✅",
    "units[0].steps[4].events[1] (event \"msg-renew-ack\")": "✅",
    "units[0].steps[4].events[2] (event \"lease-renew\")": "⚠️",
    "units[0].steps[0].deep[0] (step \"discover\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"offer\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"request\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"acknowledge\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"renew\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-broadcast\")": "✅",
    "units[0].learn.terms[1] (\"term-discover\")": "✅",
    "units[0].learn.terms[2] (\"term-offer\")": "✅",
    "units[0].learn.terms[3] (\"term-request\")": "✅",
    "units[0].learn.terms[4] (\"term-ack\")": "✅",
    "units[0].learn.terms[5] (\"term-lease-table\")": "✅",
    "units[0].learn.terms[6] (\"term-lease\")": "✅",
    "units[0].learn.terms[7] (\"term-renew\")": "✅",
    "units[0].learn.terms[8] (\"term-ip\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-ports\")": "✅",
    "units[0].learn.facts[1] (\"fact-first\")": "✅",
    "units[0].learn.facts[2] (\"fact-t1\")": "✅",
    "units[0].learn.facts[3] (\"fact-t2\")": "✅",
    "units[0].learn.facts[4] (\"fact-no-server\")": "✅",
    "units[0].learn.facts[5] (\"fact-defined\")": "✅",
    "units[0].learn.facts[6] (\"fact-home\")": "✅",
    "units[0].learn.facts[7] (\"fact-settings\")": "✅",
    "units[0].learn.facts[8] (\"fact-mac\")": "✅",
    "units[0].learn.facts[9] (\"fact-replies\")": "✅",
    "units[0].learn.facts[10] (\"fact-request\")": "✅",
    "units[0].learn.facts[11] (\"fact-ack\")": "✅",
    "units[0].learn.facts[12] (\"fact-ignore\")": "✅",
    "units[0].learn.facts[13] (\"fact-link\")": "✅",
    "units[0].learn.facts[14] (\"fact-name\")": "✅",
    "units[0].practice[0].options[0] (question \"why-shout\")": "✅",
    "units[0].practice[0].options[1] (question \"why-shout\")": "✅",
    "units[0].practice[0].options[2] (question \"why-shout\")": "✅",
    "units[0].practice[1].options[0] (question \"no-repeats\")": "✅",
    "units[0].practice[1].options[1] (question \"no-repeats\")": "✅",
    "units[0].practice[1].options[2] (question \"no-repeats\")": "✅",
    "units[0].practice[2].options[0] (question \"when-renew\")": "✅",
    "units[0].practice[2].options[1] (question \"when-renew\")": "✅",
    "units[0].practice[2].options[2] (question \"when-renew\")": "✅",
    "units[0].practice[0].prompt (question \"why-shout\")": "✅",
    "units[0].practice[1].prompt (question \"no-repeats\")": "✅",
    "units[0].practice[2].prompt (question \"when-renew\")": "✅"
  },
  "sources": [
    {
      "id": "canonical-dhcp-concepts",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisco-dhcp-troubleshoot",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-nest-lan-ip",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-dhcp-basics",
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
      "id": "microsoft-ipconfig",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-network-settings",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "prosec-dhcp",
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
      "id": "rfc-5227",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-791",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-894",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "splunk-osi-model",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 159,
    "digest": "c6c8ff3131db77bc96cdf413b719a4e23f85ff9fded44b706281a9cf1b0b85b0",
    "files": {
      "splunk-osi-model": "046b99f8b7f48a00454e2ca6f31855ddda69a0e119f3efcd78c46165a7db3c9d",
      "prosec-dhcp": "c3c78082c180a3097ddd38c5cb759f67fa61422f09fe476f08a9b01431c7d36d",
      "rfc-2131": "a043b705785b81762505ded4cf71d61392b2b1da2b4ce1e32c13bc984de5f4a5",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "rfc-2132": "0cfbedab7cfe859624ae78c07a722bc51bf8ea123a7b43b099fc546ddcf00b90",
      "cisco-dhcp-troubleshoot": "8f2b685cebff66fa3fef55452600e867e9ab2ad6effab044f180801415747208",
      "microsoft-dhcp-basics": "92608907da89e7da1d4832dcdf44c18ba08064988c4309aaa6cd9127be945f03",
      "microsoft-dhcp-troubleshoot": "e40b7d58ff29e5a31330bba50944971efc082a71c75bb30c2dd3184749cf1bd8",
      "microsoft-ipconfig": "a8c6b951b96374dfb72594279366e6708942ea7bc48cc2691306fe3eab8e9b20",
      "microsoft-network-settings": "65aaa9ad046eec7c2c432d10ae764a27caa9a80dc48ed94414344b07bbad72cd",
      "google-nest-lan-ip": "3c152b22e8bc274c8434fb4f1236ffbb860fdc8936f81c8912470b51b6a942fa",
      "microsoft-dhcp-server": "ab7227b952ff1997d9dfc9ab20ba59791b2cf4ef5ecc334a9625387ab7264cd5",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "canonical-dhcp-concepts": "fe37138fbf176303bd499f2f31462ba37f633edbd9e6410dba0dc5eaf8387ea8",
      "rfc-5227": "bfe6de915c68fddffa6bee54dd217a377d2c694c4233cef1696c936d4202ecd4",
      "microsoft-dhcp-training": "dac0dc937237d7dc5d5e20f331274589ece582e9286dc36814fe46c224b34638",
      "rfc-3927": "8f267f455dc791ca9c63b8a4ff6a9abeb61f6cfbfc288b29483c593fe4cb90e6",
      "rfc-894": "be88b9301e53f986aca3a0e55e488d1d79bae3f88fe3f257640397bc089e7035"
    }
  },
  "items": {
    "title": "27b33ed0f694e89dafbdb5eb7d9975849988eabed01aeec5cbf964043eb02cda",
    "units[0].name": "73571337af6dbc06d87da831bd0221b5c7df07d4c20ddbba20aeaf983e434ec7",
    "units[0].osi": "a4e7dff1de4db92c14fa8a40b450cec03c58070559b546d48fadf47694154706",
    "backing (the lesson's subtitle and summary)": "fea7dba80f88fdf471850aaa8e726f2fce920504a71c022cc021ed548846ed0a",
    "units[0].backing (the unit's full name and purpose)": "41398827dfcc0169da47915a6c1b8860ed2753d3f8d7c74b32bfdbd2b8d376be",
    "units[0].scene.backing (the scene)": "d51bf72289950d4f6b34f6bdacb1a6d1896ca425083055a9534942a786def3bf",
    "units[0].overview.hookBacking (the Overview hook)": "35f94cb4a8dce97736423aac85cde7c1020869349930fea37e68941e827c194f",
    "units[0].overview.backing (the Overview description)": "7fce32c9bb43ea3edb94b773e1c761564c15bdd11d1d5ba8d1baa56ca9c06568",
    "units[0].overview.facts[0] (Overview fact \"Ports\")": "9262aa7c5c7dd8ad776b271e9c8f5a123d42e2dc41ba390f960a8d19bd043a9f",
    "units[0].overview.facts[1] (Overview fact \"Hands out\")": "d3e95085c8189e111a71109b4ad6b413c18c09bac86c5dc777a4f74c3c9d7ba7",
    "units[0].overview.facts[2] (Overview fact \"Exchange\")": "ed82697f28cb4574b4420e360c7a181e0a645aa1f96300b5b03cf382a02f6e83",
    "units[0].overview.facts[3] (Overview fact \"Lease\")": "5bf1e58d4c41c2416cff03acf8fe80efcdc841fc5d125dd49b2fa4a8952dda80",
    "units[0].overview.facts[4] (Overview fact \"Defined in\")": "1f82133a10744fa46069072011b1ab6bc539cd22a4470e47186f4e1ec3d250f0",
    "units[0].steps[0] (step \"discover\")": "052fbc0a9614094a545b7890f189740479e6075b8fa3964645a5b2605fbc0b3e",
    "units[0].steps[0].facts[0] (step \"discover\", fact \"From\")": "d7c10eb895b11c1eff99f7f2c33f3ab56582cbd957a6078cf7713d836c0f2d66",
    "units[0].steps[0].facts[1] (step \"discover\", fact \"To\")": "752d6bcbc6fedf170fab97d5420dc3d25ab65baa20165bd17162992fbc07c0f3",
    "units[0].steps[0].facts[2] (step \"discover\", fact \"MAC destination\")": "200d8e75caf514f5ceb6de61cbe4586651a56702ede9c25b3d111baf29c3af1f",
    "units[0].steps[0].facts[3] (step \"discover\", fact \"Laptop MAC\")": "18e34b1c071df05e899e3149d141d5d28a7d7a3c731ad721d8b7f7da577ea618",
    "units[0].steps[0].events[0] (event \"msg-discover\")": "829e77d7667cd1cf78a304628fe8dbe7dba2abe609ef18d9668c9f2bbeb2709e",
    "units[0].steps[1] (step \"offer\")": "6447a8cc143b6ec84eab57cb2fc7e3a956d2cc5a0de563a5120cb8eceb5f0b43",
    "units[0].steps[1].facts[0] (step \"offer\", fact \"Address offered\")": "f24f76479e5c70a291b81e98dd5eb560a452e40d8f364acb43d8af5bed040a6a",
    "units[0].steps[1].facts[1] (step \"offer\", fact \"Subnet mask\")": "5c885856f43efa1a8082a261e2b029a94c690423dea7298406aad889054183c0",
    "units[0].steps[1].facts[2] (step \"offer\", fact \"Gateway\")": "f21d329a1840aaa506549796dfb10c95b502d8a9a7d05c8bbf474dde4b03c245",
    "units[0].steps[1].facts[3] (step \"offer\", fact \"Lease\")": "2b5a0db8ed6d045513fac6cb283aeafe392c07b8adc8d1a0a085aba0e74c9f85",
    "units[0].steps[1].events[0] (event \"msg-offer\")": "2641981917d174c31483f73b3e39431940b0ece6016a6c05c97f14f5eb27c51a",
    "units[0].steps[2] (step \"request\")": "8063fd01aa0a64432e4d6fb33a21abf58d68d2bb80e135e0b4fc8b834184846e",
    "units[0].steps[2].facts[0] (step \"request\", fact \"Address requested\")": "0ed8c1dd02c2abf2cf74a2dbe98053829f002cd3c7c42e2246b2d2c1feac2abb",
    "units[0].steps[2].facts[1] (step \"request\", fact \"Server chosen\")": "e528b5b198f58436577ea944a420b16e3470e94665d8f1f3c7d43b014990ca84",
    "units[0].steps[2].facts[2] (step \"request\", fact \"Sent from\")": "af4e333920d556cc73d8da16b0c66212fbeb5ff87fac988f271cfa7e547aaa30",
    "units[0].steps[2].events[0] (event \"msg-request\")": "7188ff70e4ec84a67139b191d5d7359573484287c74d89c6e7465bc22c43abd5",
    "units[0].steps[3] (step \"acknowledge\")": "71a4f0479e5f36a8f0e228c50a6ce3087fa20aaa4b23d75b6432d1e306f79722",
    "units[0].steps[3].facts[0] (step \"acknowledge\", fact \"Address\")": "6b6c88529c8b0d4a2258d8e4b3fcddd0ce64eeda704a2ecb6adc53a19768e091",
    "units[0].steps[3].facts[1] (step \"acknowledge\", fact \"Lease\")": "29003594560b0515abf0c47e19f1f97a66e2522f9019aff9126e187f6320f128",
    "units[0].steps[3].facts[2] (step \"acknowledge\", fact \"Lease table row\")": "f4e64a7f4d2781a021089f0e5776ad539a831e9bdd8c60705986d190cecfe69e",
    "units[0].steps[3].events[0] (event \"msg-ack\")": "417180fff9f18d90a5e85a845c31bc1b3565c95c501d5501fb2c0e69352f300e",
    "units[0].steps[3].events[1] (event \"lease-add\")": "a171a5bf6731bea97a52363f07548fe5e2b948aab3d2e252cf0dbcf968fce17b",
    "units[0].steps[4] (step \"renew\")": "fc8b8ade21ef0874f9192d7c354c04d4e202cc1d4b0b66499508b8bdea14da9a",
    "units[0].steps[4].facts[0] (step \"renew\", fact \"Renews at\")": "4b9c58f1ae38fed5856355926a0301f3cde8fad63d0f3181d5a1ccaf537060a0",
    "units[0].steps[4].facts[1] (step \"renew\", fact \"Sent to\")": "018ff2cca2202d1de159306b137e69b1fe32d8f7a6251c0f1140bee0b13b452c",
    "units[0].steps[4].facts[2] (step \"renew\", fact \"New expiry\")": "d626478cf7a723bad7dd3a2da7bec9601f3e1dbd6561c5d5b985b331d47227a9",
    "units[0].steps[4].events[0] (event \"msg-renew-request\")": "ba90257d86ab278fb9a0812c76a05f403467e65512a45711bbd73f9a0ece9c61",
    "units[0].steps[4].events[1] (event \"msg-renew-ack\")": "4201e2c21d68358c291144330b45a1052dc05bc7d080d77e37d5c6d179f0e6ff",
    "units[0].steps[4].events[2] (event \"lease-renew\")": "679fda7b1ec9f6ef5c89ff32e8b4604064ec40a3ac84e8c1bbb186c7f093b127",
    "units[0].steps[0].deep[0] (step \"discover\", Go deeper)": "a97e616a92fa53a4a772b3965a5af78a8136944dc37e7b37be34a2698f14e2f9",
    "units[0].steps[1].deep[0] (step \"offer\", Go deeper)": "2d2a7cc354e27ac7cd5d84371d3af000fedac6cb9dd5d6566173e7007ada544f",
    "units[0].steps[2].deep[0] (step \"request\", Go deeper)": "6423ac3ce09f67df44db81150f511cc37752e03163595b0951fb08045dca915c",
    "units[0].steps[3].deep[0] (step \"acknowledge\", Go deeper)": "332456406d8c8c853ec6f6a8e9b8acbf19386723f7a1b07828905bea1dcb1f00",
    "units[0].steps[4].deep[0] (step \"renew\", Go deeper)": "e51291f26754d80adb5eabfd1d2ea55f33dbeac7f8d9423648aa4353f62da9a6",
    "units[0].learn.lead[0] (\"lead-1\")": "10c59e45837e90cd2542916d0827cc7b2911df4826af574c7f2431c9c541de3f",
    "units[0].learn.terms[0] (\"term-broadcast\")": "c397dfe0a564b3b1c6cba8d509178fefcfcf464245a38f06c44eee1b5519e0f0",
    "units[0].learn.terms[1] (\"term-discover\")": "f2038e4bb8137aa49cd02c1979d0355c39bb37389c5d47949065af8a02a40f44",
    "units[0].learn.terms[2] (\"term-offer\")": "dd0b2099741cedc5e7dbba8fe222e0a2018d3b3d77c16af0ebda09fae7c6bc7a",
    "units[0].learn.terms[3] (\"term-request\")": "26b5a4a2dd0ac6297d2d13c1f671dc40807d4b2db4f5d342801fc975987aa2ba",
    "units[0].learn.terms[4] (\"term-ack\")": "e41f07e88736c175d2802ca0a8aa5c0ab2d80c7a7c50b30a33bf323b24704d7d",
    "units[0].learn.terms[5] (\"term-lease-table\")": "418bfe28bc514cc33c5f90e2a44703dc4a5f1fedc2367cd86a0f1b5a75413e92",
    "units[0].learn.terms[6] (\"term-lease\")": "61b45307c312dc20c4fc5e52c8147a9f16b44761496d7b46ee2b93429358137c",
    "units[0].learn.terms[7] (\"term-renew\")": "b0016c86e75237f92b6f450f8f958ab93cddf3fb5558374c894a822ce6277e0f",
    "units[0].learn.terms[8] (\"term-ip\")": "377a691be2e6b1790a98cd166c64ef89c0ad0accbf8043ed9ce727b701e2150e",
    "units[0].learn.pattern (\"pattern\")": "2bcc53053ae88a18374f7da4fa24582f79d001c4275f1182a01a1bd592187a6f",
    "units[0].learn.why[0] (\"why-1\")": "4682f0a40ac77c3745f21033ba53c27b4adff1fd022be954b6a8e6609da011a6",
    "units[0].learn.why[1] (\"why-2\")": "a6f3e49e5bc7815f64bae60cc39d9ebd52056ad78982e3e556428b4bfeace073",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "ad2197a6e0a89371017efec2dfc2a07e16b8cb68067de013a626c03b9cf35a39",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "989d8b133d966e7031bbb71e60acdd394f31837afe4a168016786264e1dd663f",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "aaff59055636727e66d516849c64a8c6bf12bbaec37b8b7e5be2415945059698",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "8880ce153b2978a1cafa9e78dc9deeb2e5fdd62917f5742c9a0c9b4a70682416",
    "units[0].learn.facts[0] (\"fact-ports\")": "d8fd75df765921214d2455556b73aef41a85ff61b2dcfeb9bd35654531b47764",
    "units[0].learn.facts[1] (\"fact-first\")": "f63b65a990aea9fb6d86aae04028482169c4c313608813c573fd302ba2051382",
    "units[0].learn.facts[2] (\"fact-t1\")": "e7bebca2afcd87fc2498b6a4c3b21f01d650ee8b40f1630860c98d0a1eb0ac52",
    "units[0].learn.facts[3] (\"fact-t2\")": "b5e8ccd937a52cb2e9a5c7031872f997551f294a9f96c3c2005c1615db8a90dc",
    "units[0].learn.facts[4] (\"fact-no-server\")": "9216d18805e256796d7e2f68442e530a9b1d1df43f6011e9d0346e7643e1fa55",
    "units[0].learn.facts[5] (\"fact-defined\")": "60dd1433105d3c55a34e4f25093d282df2d92cdb9f77df7eb8e99929c7658f59",
    "units[0].learn.facts[6] (\"fact-home\")": "24421a9f4b68a1acf7854822c290375cf44e2efc666a7976dec4ffe111ea7868",
    "units[0].learn.facts[7] (\"fact-settings\")": "f819ac501e77df6f1f87c06e745746d0731fdbfc2e59f5f315691d5618af26b8",
    "units[0].learn.facts[8] (\"fact-mac\")": "4e720ff62d9e4d0bc5a48986769ce8965c50ef97850aa15c11dce5e83e3aa985",
    "units[0].learn.facts[9] (\"fact-replies\")": "05a1a338f26a985e1377d1cf0ab46d1b2f49bc0fa26269c33ab93521ebd1b593",
    "units[0].learn.facts[10] (\"fact-request\")": "90f222692f349ddc8d5d0dfc0e8cae59d67bd791e6376a4737e970371ad6610e",
    "units[0].learn.facts[11] (\"fact-ack\")": "c5b9ba2bf5d51f3fe8b929239a5fe5051548a112942e9b529e61284a1d3e1bde",
    "units[0].learn.facts[12] (\"fact-ignore\")": "83e5c2c1e5bf1c5bc5e1217a44247dd204d80b1c2e2ee43ce94fa69030650505",
    "units[0].learn.facts[13] (\"fact-link\")": "cbbe39d5c92325276bb5d3c882ffd6704a7faa0a830f3ca97c4cd0c857891ea4",
    "units[0].learn.facts[14] (\"fact-name\")": "98a8ef025ebf15adfca014d9841fdae4f9c17252e51afd653cd6571804a42f5a",
    "units[0].practice[0].options[0] (question \"why-shout\")": "e281f6cedd0984297f1f28f23e23ce84e08fd3456dc87de543c11f926f79af74",
    "units[0].practice[0].options[1] (question \"why-shout\")": "9d57ee39f8f9816a89f67d95a64a529820575d0df111f8642e7ac8a41cf57e2c",
    "units[0].practice[0].options[2] (question \"why-shout\")": "c074ad8d84db922ebbe550c0d8c5219edaad42716fa795a5af52975ccee9334e",
    "units[0].practice[1].options[0] (question \"no-repeats\")": "63742582fd94851c307728ee4f8440ea43ee61530ce19bea9592a128b49ce8fc",
    "units[0].practice[1].options[1] (question \"no-repeats\")": "5d597661ab079e4cf194bee9ced1480717209c86a4c59394f18e11687aa0ae78",
    "units[0].practice[1].options[2] (question \"no-repeats\")": "cf52f50420c35a14ecd5fb1c0949009fe63ffc6da391360aebfbde2e9ce5b7a0",
    "units[0].practice[2].options[0] (question \"when-renew\")": "61cc7b1782897b367635dcd7febc3b1347afd7153aba9bbaa30c081c0a76b21f",
    "units[0].practice[2].options[1] (question \"when-renew\")": "f0d054b94aa23dea0558d6ee2825067dacf26f2ec6d411a84432800f373473bd",
    "units[0].practice[2].options[2] (question \"when-renew\")": "2fde663c8fceb2d37f4f276bfab2a038a246d29e2fe2df0541fab8bd702c18fd",
    "units[0].practice[0].prompt (question \"why-shout\")": "cf9e657cbfe0a75585e473f620cc75885864e451a5915621153b100be5602dfb",
    "units[0].practice[1].prompt (question \"no-repeats\")": "3eb2bf78443ded49bd1a3cf9905d71fd84935940c0e1a8b05a0eb4456271a711",
    "units[0].practice[2].prompt (question \"when-renew\")": "6115e27b370e9363d817fa153273fa0ae825eb677dcdd45dd71fc562a8c6447b"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: dhcp

89 of 92 items pass, and 3 are ⚠️. Every source was read on 2026-12-25.

## Claims

### units[0].osi — ✅

Text: layers: 7

- `splunk-osi-model` §Layer 7: Application Layer
  > This layer provides the protocols that allow software/apps to transmit data, including:
  > … DNS Telnet DHCP
- `prosec-dhcp` §This is DHCP - introduction
  > This protocol works at Layer 7 (Application Layer) of the OSI model.
- Note: Two independent community blogs, from different companies and authors, each name DHCP itself at this layer. Community sources only.
- Note: The badge names one layer, so the rule for a badge that spans layers does not apply. The defining RFCs say only that DHCP runs over UDP and name no OSI layer. No source met in this run puts DHCP at another OSI layer.
- Note: Every source cited here was found current; see the sources below.

### units[0].steps[0].deep[0] (step "discover", Go deeper) — ✅

Text: text: It is a broadcast to 255.255.255.255, sent from 0.0.0.0, the source used before the laptop has an address, to UDP port 67, where DHCP servers listen.

- `rfc-2131` §4.1
  > DHCP uses UDP as its transport protocol. DHCP messages from a client to a server are
  > sent to the 'DHCP server' port (67) … DHCP messages broadcast by a client prior to that
  > client obtaining its IP address must have the source address field in the IP header set
  > to 0.
- `rfc-2131` §4.4.1
  > The client then broadcasts the DHCPDISCOVER on the local hardware broadcast address to
  > the 0xffffffff IP broadcast address and 'DHCP server' UDP port.
- `rfc-1122` §3.2.1.3
  > Limited broadcast. … A datagram with this destination address will be received by every
  > host on the connected physical network but will not be forwarded outside that network.
- Note: RFC 2131 is the current document defining the DHCP exchange, its ports and its source address before an address is given. RFC 1122 defines the special addresses: all zeros as the source while a host learns its own address, and all ones as the limited broadcast. The hexadecimal value in the RFC is 255.255.255.255.
- Note: Every source cited here was found current; see the sources below.

### units[0].steps[1].deep[0] (step "offer", Go deeper) — ✅

Text: text: Along with the address, the Offer carries a subnet mask, a default gateway and a DNS server. It names the laptop’s MAC address, which is how the phone knows the Offer isn’t for it.

- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network
  > address in the 'yiaddr' field (and other configuration parameters in DHCP options).
- `rfc-2132` §3.3
  > The subnet mask option specifies the client's subnet mask
- `rfc-2132` §3.5
  > The router option specifies a list of IP addresses for routers on the client's subnet.
- `rfc-2132` §3.8
  > The domain name server option specifies a list of Domain Name System (STD 13, RFC 1035
  > [8]) name servers available to the client.
- `cisco-dhcp-troubleshoot` §DHCPOFFER
  > The subnet mask and default gateway are specified in the options field, subnet mask and
  > router options, respectively. Other common options in the DHCPOFFER message include IP
  > Address lease time, renewal time, domain name server … includes the client hardware
  > address in the chaddr field of the offer, so the client knows that it is the intended
  > destination.
- `rfc-2131` §2
  > chaddr 16 Client hardware address.
- `rfc-2131` §4.4.1
  > The client MUST include its hardware address in the 'chaddr' field, if necessary for
  > delivery of DHCP reply messages.
- `microsoft-dhcp-basics` §DHCPOFFER
  > Note the CHADDR field still contains the physical address of the requesting client.
- Note: RFC 2131 defines the message and its hardware address field; RFC 2132 defines the subnet mask, router and domain name server options.
- Note: Said more loosely than the sources: the options sent are the ones the server is set up with, and a device also matches the transaction number. The hardware address as the way to tell who an Offer is for is stated by Cisco, and RFC 6842, an update to RFC 2131 read in this run, does not change that for a laptop that sends its hardware address.
- Note: Every source cited here was found current; see the sources below.

### units[0].steps[2].deep[0] (step "request", Go deeper) — ✅

Text: text: The Request is still sent from 0.0.0.0, because the address isn’t the laptop’s until the router confirms. A field called the server identifier says whose offer won, so any other DHCP server can free up the address it offered.

- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must
  > have the source address field in the IP header set to 0.
- `rfc-2131` §3.1
  > Those servers not selected by the DHCPREQUEST message use the message as notification
  > that the client has declined that server's offer.
- `rfc-2132` §9.7
  > DHCP clients also indicate which of several lease offers is being accepted by including
  > this option in a DHCPREQUEST message. The identifier is the IP address of the selected
  > server. The code for this option is 54, and its length is 4.
- `microsoft-dhcp-basics` §DHCPREQUEST
  > The client retains 0.0.0.0 because the client hasn't received verification from the
  > server that it's okay to start using the address offered. … This lets those other DHCP
  > servers know they can release their offered addresses and return them to their available
  > pools.
- Note: RFC 2131 defines this message and its source address; RFC 2132 §9.7 defines the server identifier option.
- Note: Every source cited here was found current; see the sources below.

### units[0].steps[3].deep[0] (step "acknowledge", Go deeper) — ✅

Text: text: The confirmation is called an ACK.

- `rfc-2131` §3.1
  > responds with a DHCPACK message containing the configuration parameters for the
  > requesting client.
- Note: RFC 2131 defines the message; the lesson uses the short everyday form of its name.
- Note: Every source cited here was found current; see the sources below.

### units[0].steps[4].deep[0] (step "renew", Go deeper) — ✅

Text: text: Renewal happens at half the lease, 43,200 seconds here. If the router doesn’t answer, the laptop asks any server at 87.5% of the lease, and if the lease runs out it starts again with a Discover. On Windows, ipconfig /renew does this on demand.

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST
  > message to the server to extend its lease. … If no DHCPACK arrives before time T2, the
  > client moves to REBINDING state and sends (via broadcast) a DHCPREQUEST message to
  > extend its lease. … T1 defaults to (0.5 * duration_of_lease). T2 defaults to (0.875 *
  > duration_of_lease). … If the lease expires before the client receives a DHCPACK, the
  > client moves to INIT state, MUST immediately stop any other network processing
- `rfc-2131` §4.4.1
  > The client begins in INIT state and forms a DHCPDISCOVER message.
- `cisco-dhcp-troubleshoot` §Renew the Lease
  > When one half of the lease time has expired (T1=0.5 x LT), the client tries to renew the
  > lease. … it attempts to renew the address from any DHCP server after the original DHCP
  > server has not responded to the renewal requests within a time T2. The default value of
  > T2 is ( 7/8 x LT).
- `microsoft-dhcp-troubleshoot` §More information
  > These are made to any DHCP server within range of the client. These are sent after 87.5
  > percent of the IP address lease duration
- `microsoft-ipconfig` §Parameters
  > Renews DHCP configuration for all adapters (if an adapter is not specified)
- `cisco-dhcp-troubleshoot` §C. Verify Issue as a Startup Problem
  > Issue the command ipconfig/renew in the command prompt window.
- Note: RFC 2131 §4.4.5 defines both times and what happens at expiry. Half of 86,400 seconds is 43,200.
- Note: The percentages are the defaults; a server may set others, and the standard asks for a little randomness. The Windows command is confirmed by Microsoft and by Cisco, and it asks for a renewal at any time.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: text: Your laptop joined the Wi-Fi with no address. Four messages later it had one, lent by the router for 24 hours. These are the terms for each part.

- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet. … Each server
  > may respond with a DHCPOFFER message that includes an available network address in the
  > 'yiaddr' field (and other configuration parameters in DHCP options). … The client
  > broadcasts a DHCPREQUEST message that MUST include the 'server identifier' option to
  > indicate which server it has selected … responds with a DHCPACK message containing the
  > configuration parameters for the requesting client.
- `rfc-2131` §2.2
  > the period over which a network address is allocated to a client is referred to as a
  > "lease" [11]. The client may extend its lease with subsequent requests.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: RFC 2131 defines the four-message exchange and the lease. The 24 hours is the lesson's example value.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.terms[0] ("term-broadcast") — ✅

Text: idea: A message to every device on the network at once | name: Broadcast

- `rfc-1122` §3.2.1.3
  > Limited broadcast. … A datagram with this destination address will be received by every
  > host on the connected physical network but will not be forwarded outside that network.
- `rfc-2131` §4.4.4
  > The DHCP client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM messages, unless the
  > client knows the address of a DHCP server.
- Note: RFC 1122 defines the limited broadcast address and who receives it. RFC 2131 §4.4.4 defines which DHCP messages use broadcast; it is not what the meaning of the word rests on.
- Note: Leaves out directed broadcasts to another network.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.terms[1] ("term-discover") — ✅

Text: idea: The client’s broadcast asking for an address | name: Discover

- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet. …
  > DHCPDISCOVER - Client broadcast to locate available servers.
- Note: RFC 2131 defines this message. The standard describes it as locating servers; in the ordinary case that is how a device asks for an address.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.terms[2] ("term-offer") — ✅

Text: idea: The server’s answer, with a free address and a time limit | name: Offer

- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network
  > address in the 'yiaddr' field (and other configuration parameters in DHCP options).
- `rfc-2132` §9.2
  > In a server reply (DHCPOFFER), a DHCP server uses this option to specify the lease time
  > it is willing to offer.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: RFC 2131 defines the message and RFC 2132 §9.2 the lease time it carries.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.terms[3] ("term-request") — ✅

Text: idea: The client’s message accepting an offer, or asking to keep its address | name: Request

- `rfc-2131` §3.1
  > DHCPREQUEST - Client message to servers either (a) requesting offered parameters from
  > one server and implicitly declining offers from all others, … or (c) extending the lease
  > on a particular network address.
- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST
  > message to the server to extend its lease. … T1 defaults to (0.5 * duration_of_lease).
- `rfc-2132` §9.7
  > DHCP clients also indicate which of several lease offers is being accepted by including
  > this option in a DHCPREQUEST message. The identifier is the IP address of the selected
  > server. The code for this option is 54, and its length is 4.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: RFC 2131 defines the message; RFC 2132 §9.7 defines the option that names the server. Leaves out the use after a restart, to check an earlier address.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.terms[4] ("term-ack") — ✅

Text: idea: The server’s confirmation that the client can use the address | name: Acknowledge (ACK)

- `rfc-2131` §3.1
  > responds with a DHCPACK message containing the configuration parameters for the
  > requesting client. … At this point, the client is configured.
- `rfc-2131` §4.4.1
  > Once the DHCPACK message from the server arrives, the client is initialized and moves to
  > BOUND state.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: RFC 2131 defines the message and what the client does when it arrives.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.terms[5] ("term-lease-table") — ✅

Text: idea: The server’s list of which device has which address | name: Lease table

- `rfc-2131` §1.5
  > A binding is a collection of configuration parameters, including at least an IP address,
  > associated with or "bound to" a DHCP client. Bindings are managed by DHCP servers.
- `rfc-2131` §3.1
  > The server selected in the DHCPREQUEST message commits the binding for the client to
  > persistent storage
- `cisco-dhcp-troubleshoot` §DHCPACK
  > Meanwhile, the DHCP server stores the lease in its database and uniquely identifies it
  > with the client identifier or chaddr, and the associated IP address.
- `microsoft-dhcp-server` §Why use DHCP?
  > The DHCP server stores the configuration information in a database
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: RFC 2131 defines the binding that the server stores. The sources say binding or database; the lesson uses an everyday name for the same record.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.terms[6] ("term-lease") — ✅

Text: idea: The set time an address is lent for | name: Lease

- `rfc-2131` §2.2
  > the period over which a network address is allocated to a client is referred to as a
  > "lease" [11]. The client may extend its lease with subsequent requests.
- Note: RFC 2131 defines the term. Leaves out the endless lease the standard also allows.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.terms[7] ("term-renew") — ✅

Text: idea: Asking to keep the address, halfway through the lease | name: Renew

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST
  > message to the server to extend its lease. … T1 defaults to (0.5 * duration_of_lease).
- `rfc-2131` §2.2
  > the period over which a network address is allocated to a client is referred to as a
  > "lease" [11]. The client may extend its lease with subsequent requests.
- Note: RFC 2131 §4.4.5 defines when and how a client renews. Half is the default time.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.terms[8] ("term-ip") — ✅

Text: idea: The laptop’s own address on the network, where messages to it are sent | name: IP address

- `rfc-791` §2.3
  > The datagrams are routed from one internet module to another through individual networks
  > based on the interpretation of an internet address. … An address indicates where it is.
- `rfc-2131` §1.5
  > A binding is a collection of configuration parameters, including at least an IP address,
  > associated with or "bound to" a DHCP client. Bindings are managed by DHCP servers.
- Note: RFC 791 is the Internet Standard that defines the IPv4 address; its later updates cover the type of service and identification fields, not addressing. Leaves out devices with more than one address.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.pattern ("pattern") — ✅

Text: names: Discover, Offer, Request, Acknowledge | note: DORA: remember the first four in order: Discover, Offer, Request, Acknowledge.

- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet. … Each server
  > may respond with a DHCPOFFER message that includes an available network address in the
  > 'yiaddr' field (and other configuration parameters in DHCP options). … The client
  > broadcasts a DHCPREQUEST message that MUST include the 'server identifier' option to
  > indicate which server it has selected … responds with a DHCPACK message containing the
  > configuration parameters for the requesting client.
- `microsoft-dhcp-troubleshoot` §More information
  > Broadcast-based DORA (Discover, Offer, Request, Acknowledgement).
- `canonical-dhcp-concepts` §The network version of DORA
  > The DHCP negotiation process is known as DORA: Discover, Offer, Request, Acknowledge.
- Note: RFC 2131 defines the four messages and their order. The short name is confirmed by Microsoft and by Canonical, two independent publishers.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.why[0] ("why-1") — ✅

Text: text: Without DHCP you would type an address into every device yourself, and two devices could end up with the same one.

- `rfc-2131` §1.6
  > Allow automated assignment of configuration parameters to new clients to avoid hand
  > configuration for new clients
- `microsoft-dhcp-server` §Why use DHCP?
  > Without DHCP, IP addresses for new computers or computers that are moved from one subnet
  > to another must be configured manually
- `rfc-5227` §1
  > Historically, accidentally configuring two Internet hosts with the same IP address has
  > often been an annoying and hard-to-diagnose problem.
- Note: RFC 2131 defines the protocol and its goals; RFC 5227 defines an address conflict and how a host detects one. Leaves out other automatic ways, such as a self-given local address.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.why[1] ("why-2") — ✅

Text: text: DHCP does this automatically. The server keeps a list of which device has which address, so that no two of its clients use the same one at once.

- `rfc-2131` §1.5
  > A binding is a collection of configuration parameters, including at least an IP address,
  > associated with or "bound to" a DHCP client. Bindings are managed by DHCP servers.
- `rfc-2131` §1.6
  > Guarantee that any specific network address will not be in use by more than one DHCP
  > client at a time … Allow automated assignment of configuration parameters to new clients
- `rfc-2131` §2.2
  > The allocation mechanism (the collection of DHCP servers) guarantees not to reallocate
  > that address within the requested time
- `cisco-dhcp-troubleshoot` §DHCPACK
  > Meanwhile, the DHCP server stores the lease in its database and uniquely identifies it
  > with the client identifier or chaddr, and the associated IP address.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: RFC 2131 defines the binding and this guarantee. The lesson limits the promise to the server's own clients, as the standard does.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.deep[0] ("deep-1", Learn's Go deeper) — ✅

Text: text: DHCP messages travel over UDP.

- `rfc-2131` §4.1
  > DHCP uses UDP as its transport protocol.
- Note: RFC 2131 defines this.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.deep[1] ("deep-2", Learn's Go deeper) — ✅

Text: text: Before it has an address, a device sends from 0.0.0.0 to 255.255.255.255, the address that means every device on this network.

- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must
  > have the source address field in the IP header set to 0.
- `rfc-2131` §4.4.1
  > The client then broadcasts the DHCPDISCOVER on the local hardware broadcast address to
  > the 0xffffffff IP broadcast address and 'DHCP server' UDP port.
- `rfc-1122` §3.2.1.3
  > Limited broadcast. … A datagram with this destination address will be received by every
  > host on the connected physical network but will not be forwarded outside that network.
- Note: RFC 2131 defines the source and destination for these messages, and RFC 1122 defines what the two addresses mean.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.deep[2] ("deep-3", Learn's Go deeper) — ✅

Text: text: The client renews at half the lease, often called T1, with a Request sent straight to its server, whose address it knows, so it doesn’t broadcast; the server’s ACK starts the lease again.

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST
  > message to the server to extend its lease. … the client computes the lease expiration
  > time as the sum of the time at which the client sent the DHCPREQUEST message and the
  > duration of the lease in the DHCPACK message. … T1 defaults to (0.5 *
  > duration_of_lease).
- `rfc-2131` §4.4.4
  > The DHCP client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM messages, unless the
  > client knows the address of a DHCP server.
- `microsoft-dhcp-training` §DHCP lease renewal
  > the client sends a unicast DHCPREQUEST message. … If renewal is successful, the lease
  > period resets.
- `cisco-dhcp-troubleshoot` §Renew the Lease
  > When one half of the lease time has expired (T1=0.5 x LT), the client tries to renew the
  > lease.
- Note: RFC 2131 defines this step. Its §4.4.4 gives the reason the lesson gives, that the client knows the server's address. Microsoft adds a second reason, that the client now has an address of its own; the two do not conflict.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.deep[3] ("deep-4", Learn's Go deeper) — ✅

Text: text: If its own server doesn’t answer, it asks any server at 87.5% of the lease, called T2.

- `rfc-2131` §4.4.5
  > If no DHCPACK arrives before time T2, the client moves to REBINDING state and sends (via
  > broadcast) a DHCPREQUEST message to extend its lease. … T2 defaults to (0.875 *
  > duration_of_lease).
- `microsoft-dhcp-troubleshoot` §More information
  > These are made to any DHCP server within range of the client. These are sent after 87.5
  > percent of the IP address lease duration
- `cisco-dhcp-troubleshoot` §Renew the Lease
  > it attempts to renew the address from any DHCP server after the original DHCP server has
  > not responded to the renewal requests within a time T2. The default value of T2 is ( 7/8
  > x LT).
- Note: RFC 2131 defines T2. The percentage is the default.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[0] ("fact-ports") — ✅

Text: label: Ports | value: UDP 67 (server), UDP 68 (client)

- `rfc-2131` §4.1
  > DHCP uses UDP as its transport protocol. DHCP messages from a client to a server are
  > sent to the 'DHCP server' port (67), and DHCP messages from a server to a client are
  > sent to the 'DHCP client' port (68).
- `microsoft-dhcp-troubleshoot` §More information
  > All communication is done on UDP ports 67 and 68.
- Note: RFC 2131 defines both ports.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[1] ("fact-first") — ✅

Text: label: First messages | value: from 0.0.0.0 to 255.255.255.255: the client, the device asking for an address, doesn’t know the server yet

- `rfc-2131` §1.5
  > A DHCP client is an Internet host using DHCP to obtain configuration parameters such as
  > a network address.
- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must
  > have the source address field in the IP header set to 0.
- `rfc-2131` §4.4.1
  > The client then broadcasts the DHCPDISCOVER on the local hardware broadcast address to
  > the 0xffffffff IP broadcast address and 'DHCP server' UDP port.
- `rfc-2131` §4.4.4
  > The DHCP client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM messages, unless the
  > client knows the address of a DHCP server.
- `rfc-1122` §3.2.1.3
  > Limited broadcast. … A datagram with this destination address will be received by every
  > host on the connected physical network but will not be forwarded outside that network.
- Note: RFC 2131 defines these messages; RFC 1122 defines the two special addresses.
- Note: Said loosely: by the time of its Request the client has heard from a server, and it broadcasts then so that every server hears its choice. The lesson says so itself in its line on the Request.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[2] ("fact-t1") — ✅

Text: label: Renew (T1) | value: at 50% of the lease

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST
  > message to the server to extend its lease. … T1 defaults to (0.5 * duration_of_lease).
- `rfc-2132` §9.11
  > This option specifies the time interval from address assignment until the client
  > transitions to the RENEWING state.
- `microsoft-dhcp-troubleshoot` §More information
  > These are sent directly to the DHCP server from the DHCP client to renew the IP address
  > assignment after 50 percent of the IP address lease time.
- Note: RFC 2131 defines T1 and its default; RFC 2132 §9.11 defines the option that can set it.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[3] ("fact-t2") — ✅

Text: label: Rebind (T2) | value: at 87.5% of the lease

- `rfc-2131` §4.4.5
  > If no DHCPACK arrives before time T2, the client moves to REBINDING state and sends (via
  > broadcast) a DHCPREQUEST message to extend its lease. … T2 defaults to (0.875 *
  > duration_of_lease).
- `rfc-2132` §9.12
  > This option specifies the time interval from address assignment until the client
  > transitions to the REBINDING state.
- `microsoft-dhcp-troubleshoot` §More information
  > These are made to any DHCP server within range of the client. These are sent after 87.5
  > percent of the IP address lease duration
- Note: RFC 2131 defines T2 and its default; RFC 2132 §9.12 defines the option that can set it.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[4] ("fact-no-server") — ✅

Text: label: No server answers | value: the device may give itself an address that starts with 169.254, which works only on its local network

- `rfc-3927` §Abstract
  > This document describes how a host may automatically configure an interface with an IPv4
  > address within the 169.254/16 prefix that is valid for communication with other devices
  > connected to the same physical (or logical) link.
- `rfc-3927` §1
  > Link-Local communication using IPv4 Link-Local addresses is not suitable for
  > communication with devices not directly connected to the same physical (or logical)
  > link.
- Note: RFC 3927 is the current document defining these addresses; nothing obsoletes or updates it.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[5] ("fact-defined") — ✅

Text: label: Defined in | value: RFC 2131, RFC 2132

- `rfc-2131` §1
  > DHCP consists of two components: a protocol for delivering host-specific configuration
  > parameters from a DHCP server to a host and a mechanism for allocation of network
  > addresses to hosts.
- `rfc-2132` §1
  > This document specifies options for use with both the Dynamic Host Configuration
  > Protocol and the Bootstrap Protocol.
- Note: RFC 2131 defines the protocol and RFC 2132 its options. Both are updated by later RFCs and neither is obsoleted. This is the IPv4 version, which is the one the lesson shows.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[6] ("fact-home") — ✅

Text: label: In a home | value: the Wi-Fi router is the DHCP server, with a pool of addresses to lend

- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: Confirmed by two independent vendors: Microsoft says the router sets the address settings, and Google places the address pool among the router's own settings. Leaves out homes where another device does this.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[7] ("fact-settings") — ✅

Text: label: Hands out | value: an IP address, the subnet mask, the default gateway (the router) and the DNS server, with a lease time

- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network
  > address in the 'yiaddr' field (and other configuration parameters in DHCP options).
- `rfc-2132` §3.3
  > The subnet mask option specifies the client's subnet mask
- `rfc-2132` §3.5
  > The router option specifies a list of IP addresses for routers on the client's subnet.
- `rfc-2132` §3.8
  > The domain name server option specifies a list of Domain Name System (STD 13, RFC 1035
  > [8]) name servers available to the client.
- `rfc-2132` §9.2
  > In a server reply (DHCPOFFER), a DHCP server uses this option to specify the lease time
  > it is willing to offer.
- `cisco-dhcp-troubleshoot` §DHCPOFFER
  > The subnet mask and default gateway are specified in the options field, subnet mask and
  > router options, respectively. Other common options in the DHCPOFFER message include IP
  > Address lease time, renewal time, domain name server
- Note: RFC 2131 defines the exchange, and RFC 2132 defines each of these options. Leaves out that a server sends the options it is set up with.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[8] ("fact-mac") — ✅

Text: label: MAC address | value: the client’s messages and the server’s replies carry the laptop’s hardware address, so the server can tell clients apart and the laptop knows a reply is for it

- `rfc-2131` §4.4.1
  > The client MUST include its hardware address in the 'chaddr' field, if necessary for
  > delivery of DHCP reply messages.
- `rfc-2131` §4.3.1
  > 'chaddr' 'chaddr' from 'chaddr' from 'chaddr' from client DHCPDISCOVER client
  > DHCPREQUEST client DHCPREQUEST
- `rfc-2131` §2
  > chaddr 16 Client hardware address.
- `rfc-2131` §3.1
  > The combination of 'client identifier' or 'chaddr' and assigned network address
  > constitute a unique identifier for the client's lease
- `microsoft-dhcp-basics` §DHCPDISCOVER
  > identifies the client in two places using the physical address of the network card.
- `cisco-dhcp-troubleshoot` §DHCPOFFER
  > includes the client hardware address in the chaddr field of the offer, so the client
  > knows that it is the intended destination.
- Note: RFC 2131 defines the field and copies it from the client's message into the server's reply.
- Note: RFC 4361, an update read in this run, prefers a separate client identifier and keeps the hardware address for clients that send none. Microsoft's page shows a client whose identifier is its hardware address. The claim stays true in the ordinary case and leaves the identifier out.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[9] ("fact-replies") — ✅

Text: label: Replies | value: from port 67 to port 68, sent straight to the laptop at the offered address, or broadcast

- `rfc-2131` §4.1
  > DHCP messages from a server to a client are sent to the 'DHCP client' port (68). … If
  > the broadcast bit is not set and 'giaddr' is zero and 'ciaddr' is zero, then the server
  > unicasts DHCPOFFER and DHCPACK messages to the client's hardware address and 'yiaddr'
  > address. … the DHCP message SHOULD be sent as an IP broadcast using an IP broadcast
  > address
- `microsoft-dhcp-troubleshoot` §More information
  > All communication is done on UDP ports 67 and 68.
- Note: RFC 2131 defines the server's port, the client's port and both ways of sending a reply. Leaves out replies that go through a relay agent.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[10] ("fact-request") — ✅

Text: label: The Request | value: is broadcast from 0.0.0.0 and names the chosen server (option 54, server identifier) and the address (option 50); other servers take back their offers

- `rfc-2131` §3.1
  > The client broadcasts a DHCPREQUEST message that MUST include the 'server identifier'
  > option to indicate which server it has selected … The 'requested IP address' option MUST
  > be set to the value of 'yiaddr' in the DHCPOFFER message from the server. … Those
  > servers not selected by the DHCPREQUEST message use the message as notification that the
  > client has declined that server's offer.
- `rfc-2131` §4.1
  > DHCP messages broadcast by a client prior to that client obtaining its IP address must
  > have the source address field in the IP header set to 0.
- `rfc-2132` §9.7
  > DHCP clients also indicate which of several lease offers is being accepted by including
  > this option in a DHCPREQUEST message. The identifier is the IP address of the selected
  > server. The code for this option is 54, and its length is 4.
- `rfc-2132` §9.1
  > The code for this option is 50, and its length is 4.
- `microsoft-dhcp-basics` §DHCPREQUEST
  > The client retains 0.0.0.0 because the client hasn't received verification from the
  > server that it's okay to start using the address offered. … This lets those other DHCP
  > servers know they can release their offered addresses
- Note: RFC 2131 defines the message; RFC 2132 §9.7 and §9.1 define the two options and their numbers.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[11] ("fact-ack") — ✅

Text: label: After the ACK | value: the client uses the address and settings; not before

- `rfc-2131` §3.1
  > The client receives the DHCPACK message with configuration parameters. … At this point,
  > the client is configured.
- `microsoft-dhcp-basics` §DHCPREQUEST
  > The client retains 0.0.0.0 because the client hasn't received verification from the
  > server that it's okay to start using the address offered.
- Note: RFC 2131 defines when the client is configured, and Microsoft states that it waits for the confirmation.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[12] ("fact-ignore") — ✅

Text: label: Who answers | value: only a DHCP server; the other devices that receive a broadcast, like the phone, don’t

- `rfc-2131` §1
  > A host should not act as a DHCP server unless explicitly configured to do so by a system
  > administrator.
- `canonical-dhcp-concepts` §The network version of DORA
  > Every machine on the network will see the packet, but they will ignore it when they look
  > at the payload.
- `rfc-1122` §3.2.1.3
  > Limited broadcast. … A datagram with this destination address will be received by every
  > host on the connected physical network but will not be forwarded outside that network.
- Note: RFC 2131 defines who answers, and RFC 1122 defines who receives the broadcast. Leaves out relay agents, which pass messages on to a server.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[13] ("fact-link") — ✅

Text: label: On the link | value: the broadcast goes to the hardware address ff:ff:ff:ff:ff:ff, which means every device

- `rfc-2131` §4.4.1
  > The client then broadcasts the DHCPDISCOVER on the local hardware broadcast address to
  > the 0xffffffff IP broadcast address and 'DHCP server' UDP port.
- `rfc-894` §Address Mappings
  > should be mapped to the broadcast Ethernet address (of all binary ones,
  > FF-FF-FF-FF-FF-FF hex).
- Note: RFC 2131 defines that the message uses the hardware broadcast address; RFC 894, an Internet Standard, defines which address that is for IP over Ethernet. Wi-Fi uses the same form of address.
- Note: Every source cited here was found current; see the sources below.

### units[0].learn.facts[14] ("fact-name") — ✅

Text: label: Stands for | value: Dynamic Host Configuration Protocol, the way a device gets its address and other settings

- `rfc-2131` §Abstract
  > The Dynamic Host Configuration Protocol (DHCP) provides a framework for passing
  > configuration information to hosts on a TCPIP network.
- `rfc-2131` §1
  > The Dynamic Host Configuration Protocol (DHCP) provides configuration parameters to
  > Internet hosts.
- `rfc-2131` §1.5
  > A DHCP client is an Internet host using DHCP to obtain configuration parameters such as
  > a network address.
- Note: RFC 2131 defines the protocol and gives its full name.
- Note: Every source cited here was found current; see the sources below.

### units[0].practice[0].options[0] (question "why-shout") — ✅

Text: text: It doesn’t know yet who hands out addresses. | feedback: Right. It has no address and doesn’t know the DHCP server’s, so it broadcasts to every device. That message is the Discover. | right: True

- `rfc-2131` §4.4.4
  > The DHCP client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM messages, unless the
  > client knows the address of a DHCP server.
- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet.
- `rfc-1122` §3.2.1.3
  > Limited broadcast. … A datagram with this destination address will be received by every
  > host on the connected physical network but will not be forwarded outside that network.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: Marked as the answer, and it is. RFC 2131 defines when the client broadcasts, and RFC 1122 defines who receives it.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].practice[0].options[1] (question "why-shout") — ✅

Text: text: A broadcast is faster than asking one device. | feedback: Not quite. Speed isn’t the reason. The laptop broadcasts because it doesn’t know yet who hands out addresses. | right: False

- `rfc-2131` §4.4.4
  > The DHCP client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM messages, unless the
  > client knows the address of a DHCP server.
- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet.
- Note: Not the answer. RFC 2131 defines the reason for broadcasting, an unknown server address, and says nothing of speed.
- Note: Every source cited here was found current; see the sources below.

### units[0].practice[0].options[2] (question "why-shout") — ✅

Text: text: So the phone can answer if the router is busy. | feedback: Not quite. The phone doesn’t hand out addresses, so it doesn’t answer the broadcast. The laptop broadcasts because it doesn’t know yet who to ask. | right: False

- `rfc-2131` §1
  > A host should not act as a DHCP server unless explicitly configured to do so by a system
  > administrator.
- `canonical-dhcp-concepts` §The network version of DORA
  > Every machine on the network will see the packet, but they will ignore it when they look
  > at the payload.
- `rfc-2131` §4.4.4
  > The DHCP client broadcasts DHCPDISCOVER, DHCPREQUEST and DHCPINFORM messages, unless the
  > client knows the address of a DHCP server.
- Note: Not the answer. RFC 2131 defines who may answer. Leaves out a phone set up as a hotspot, which is not this network.
- Note: Every source cited here was found current; see the sources below.

### units[0].practice[1].options[0] (question "no-repeats") — ✅

Text: text: It gives every device the same address, then changes it later. | feedback: Not quite. Two devices with the same address couldn’t both work properly. The router keeps a list and offers a free address. | right: False

- `rfc-5227` §2.4
  > It is not possible for two different hosts using the same IP address on the same network
  > to operate reliably.
- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network
  > address in the 'yiaddr' field (and other configuration parameters in DHCP options).
- `rfc-2131` §1.5
  > A binding is a collection of configuration parameters, including at least an IP address,
  > associated with or "bound to" a DHCP client. Bindings are managed by DHCP servers.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: Not the answer. RFC 5227 defines an address conflict and its effects; RFC 2131 defines the free address and the stored binding.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].practice[1].options[1] (question "no-repeats") — ✅

Text: text: It records each lease in its lease table, and offers addresses that are free. | feedback: Right. The lease table is the router’s list of which device has which address. | right: True

- `rfc-2131` §3.1
  > Each server may respond with a DHCPOFFER message that includes an available network
  > address in the 'yiaddr' field (and other configuration parameters in DHCP options). …
  > The server selected in the DHCPREQUEST message commits the binding for the client to
  > persistent storage
- `rfc-2131` §1.5
  > A binding is a collection of configuration parameters, including at least an IP address,
  > associated with or "bound to" a DHCP client. Bindings are managed by DHCP servers.
- `cisco-dhcp-troubleshoot` §DHCPACK
  > Meanwhile, the DHCP server stores the lease in its database and uniquely identifies it
  > with the client identifier or chaddr, and the associated IP address.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: The answer. RFC 2131 defines both halves: a free address is offered, and the binding is stored.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].practice[1].options[2] (question "no-repeats") — ✅

Text: text: It asks the phone which addresses are taken. | feedback: Not quite. The phone doesn’t keep track of addresses. The router does, in its lease table. | right: False

- `rfc-2131` §1.5
  > A binding is a collection of configuration parameters, including at least an IP address,
  > associated with or "bound to" a DHCP client. Bindings are managed by DHCP servers.
- `rfc-2131` §1
  > DHCP is built on a client-server model, where designated DHCP server hosts allocate
  > network addresses and deliver configuration parameters to dynamically configured hosts.
- `cisco-dhcp-troubleshoot` §DHCPACK
  > Meanwhile, the DHCP server stores the lease in its database and uniquely identifies it
  > with the client identifier or chaddr, and the associated IP address.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: Not the answer. RFC 2131 defines that servers manage the bindings. Leaves out that a server may test an address before it offers it.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].practice[2].options[0] (question "when-renew") — ✅

Text: text: After about 12 hours, halfway through. | feedback: Yes. Asking halfway leaves plenty of time if the router doesn’t answer. That’s a Renew. | right: True

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST
  > message to the server to extend its lease. … T1 defaults to (0.5 * duration_of_lease). …
  > the client SHOULD wait one-half of the remaining time until T2 (in RENEWING state)
- `microsoft-dhcp-troubleshoot` §More information
  > These are sent directly to the DHCP server from the DHCP client to renew the IP address
  > assignment after 50 percent of the IP address lease time.
- `microsoft-network-settings` §Change TCP/IP Settings
  > When you select Automatic (DHCP), the IP address settings and DNS server address setting
  > are set automatically by your router or other access point (recommended).
- `google-nest-lan-ip` §Set a custom LAN IP
  > Under “DHCP address pool,” customize your starting and ending IP addresses.
- Note: The answer: half of 24 hours is 12. RFC 2131 defines the time and the further tries before the lease ends, which is the spare time the feedback speaks of.
- Note: The router as the DHCP server is confirmed by Microsoft and by Google, two independent vendors.
- Note: Every source cited here was found current; see the sources below.

### units[0].practice[2].options[1] (question "when-renew") — ✅

Text: text: Only once the 24 hours have run out. | feedback: Not quite. Waiting until the end could leave the laptop without an address for a while. It asks halfway through. | right: False

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST
  > message to the server to extend its lease. … T1 defaults to (0.5 * duration_of_lease). …
  > If the lease expires before the client receives a DHCPACK, the client moves to INIT
  > state, MUST immediately stop any other network processing
- `microsoft-dhcp-troubleshoot` §More information
  > These are sent directly to the DHCP server from the DHCP client to renew the IP address
  > assignment after 50 percent of the IP address lease time.
- Note: Not the answer. RFC 2131 defines the halfway time and that a client whose lease ends must stop and start again.
- Note: Every source cited here was found current; see the sources below.

### units[0].practice[2].options[2] (question "when-renew") — ✅

Text: text: Every time it sends a message. | feedback: Not quite. It first asks halfway through the 24 hours, not with each message. | right: False

- `rfc-2131` §4.4.5
  > At time T1 the client moves to RENEWING state and sends (via unicast) a DHCPREQUEST
  > message to the server to extend its lease. … T1 defaults to (0.5 * duration_of_lease).
- `microsoft-dhcp-troubleshoot` §More information
  > These are sent directly to the DHCP server from the DHCP client to renew the IP address
  > assignment after 50 percent of the IP address lease time.
- Note: Not the answer. RFC 2131 defines a time, not a message count, as what starts a renewal.
- Note: Every source cited here was found current; see the sources below.

## Traced parts and unbacked items

- `title` (unbacked): ✅
- `units[0].name` (unbacked): ✅
- `backing (the lesson's subtitle and summary)` (traced): ⚠️ The summary says the laptop needs these settings to go online. No part it traces to says so: they list what is handed out, and say that the client uses the address and settings after the ACK. Being able to go online, and needing the settings for it, is an outcome and a condition that no Learn part states. It is not false (RFC 2131 §1.3 supports it, but no part cites it). Either say it in a cited Learn part, or cut it here.
- `units[0].backing (the unit's full name and purpose)` (traced): ✅
- `units[0].scene.backing (the scene)` (traced): ✅
- `units[0].overview.hookBacking (the Overview hook)` (traced): ✅
- `units[0].overview.backing (the Overview description)` (traced): ✅
- `units[0].overview.facts[0] (Overview fact "Ports")` (traced): ✅
- `units[0].overview.facts[1] (Overview fact "Hands out")` (traced): ✅
- `units[0].overview.facts[2] (Overview fact "Exchange")` (traced): ✅
- `units[0].overview.facts[3] (Overview fact "Lease")` (traced): ✅
- `units[0].overview.facts[4] (Overview fact "Defined in")` (traced): ✅
- `units[0].steps[0] (step "discover")` (traced): ✅
- `units[0].steps[0].facts[0] (step "discover", fact "From")` (traced): ✅
- `units[0].steps[0].facts[1] (step "discover", fact "To")` (traced): ✅
- `units[0].steps[0].facts[2] (step "discover", fact "MAC destination")` (traced): ✅
- `units[0].steps[0].facts[3] (step "discover", fact "Laptop MAC")` (traced): ✅
- `units[0].steps[0].events[0] (event "msg-discover")` (traced): ✅
- `units[0].steps[1] (step "offer")` (traced): ✅
- `units[0].steps[1].facts[0] (step "offer", fact "Address offered")` (traced): ✅
- `units[0].steps[1].facts[1] (step "offer", fact "Subnet mask")` (traced): ✅
- `units[0].steps[1].facts[2] (step "offer", fact "Gateway")` (traced): ✅
- `units[0].steps[1].facts[3] (step "offer", fact "Lease")` (traced): ✅
- `units[0].steps[1].events[0] (event "msg-offer")` (traced): ✅
- `units[0].steps[2] (step "request")` (traced): ✅
- `units[0].steps[2].facts[0] (step "request", fact "Address requested")` (traced): ✅
- `units[0].steps[2].facts[1] (step "request", fact "Server chosen")` (traced): ✅
- `units[0].steps[2].facts[2] (step "request", fact "Sent from")` (traced): ✅
- `units[0].steps[2].events[0] (event "msg-request")` (traced): ✅
- `units[0].steps[3] (step "acknowledge")` (traced): ⚠️ The sentence that the laptop can now go online states an outcome that none of the traced parts, nor any other Learn part, states. The nearest, fact-ack, says only that the client uses the address and settings after the ACK. It is not false (RFC 2131 §1.3 supports it, but no part cites it). Either say it in a cited Learn part, or word it as fact-ack does. The rest of the step traces.
- `units[0].steps[3].facts[0] (step "acknowledge", fact "Address")` (traced): ✅
- `units[0].steps[3].facts[1] (step "acknowledge", fact "Lease")` (traced): ✅
- `units[0].steps[3].facts[2] (step "acknowledge", fact "Lease table row")` (traced): ✅
- `units[0].steps[3].events[0] (event "msg-ack")` (traced): ✅
- `units[0].steps[3].events[1] (event "lease-add")` (traced): ✅
- `units[0].steps[4] (step "renew")` (traced): ✅
- `units[0].steps[4].facts[0] (step "renew", fact "Renews at")` (traced): ✅
- `units[0].steps[4].facts[1] (step "renew", fact "Sent to")` (traced): ✅
- `units[0].steps[4].facts[2] (step "renew", fact "New expiry")` (traced): ✅
- `units[0].steps[4].events[0] (event "msg-renew-request")` (traced): ✅
- `units[0].steps[4].events[1] (event "msg-renew-ack")` (traced): ✅
- `units[0].steps[4].events[2] (event "lease-renew")` (traced): ⚠️ The summary gives the wrong distance. A renewal at 12 hours moves the end of the lease from hour 24 to hour 36, which is half a lease later, not a full one. Moving the end by a full lease would leave 36 hours to run, and the same row says 24. The traced part, deep-3, says that the lease starts again: say that, or that the end is now a full lease away.
- `units[0].practice[0].prompt (question "why-shout")` (unbacked): ✅
- `units[0].practice[1].prompt (question "no-repeats")` (unbacked): ✅
- `units[0].practice[2].prompt (question "when-renew")` (unbacked): ✅

## Sources

The status of each RFC was read from the RFC Editor's own record.

- `canonical-dhcp-concepts`: Live post on Canonical's blog. The exchange it describes is still current practice. Current. Checked 2026-12-25.
- `cisco-dhcp-troubleshoot`: Live Cisco support document, updated September 2023. Current. Checked 2026-12-25.
- `google-nest-lan-ip`: Live Google help page for a current product. Current. Checked 2026-12-25.
- `microsoft-dhcp-basics`: Live Microsoft Learn page, updated January 2023. It lists old Windows versions, but the message exchange it describes is the current one. Current. Checked 2026-12-25.
- `microsoft-dhcp-server`: Live Microsoft Learn page, updated May 2025, for Windows Server 2016 to 2025. Current. Checked 2026-12-25.
- `microsoft-dhcp-training`: Live Microsoft Learn training unit. Current. Checked 2026-12-25.
- `microsoft-dhcp-troubleshoot`: Live Microsoft Learn page, updated December 2022. Current. Checked 2026-12-25.
- `microsoft-ipconfig`: Live Microsoft Learn command reference. Current. Checked 2026-12-25.
- `microsoft-network-settings`: Live Microsoft Support page for current Windows. Current. Checked 2026-12-25.
- `prosec-dhcp`: Live post on ProSec's blog. The layer it gives is current practice. Current. Checked 2026-12-25.
- `rfc-1122`: Internet Standard, not obsoleted. Its updates cover TCP, ICMP source quench, type of service, the IPv4 identification field and MPLS testing, none of which touches the special addresses. Current. Checked 2026-12-25.
- `rfc-2131`: Draft Standard, not obsoleted. Updated by RFC 3396, 4361, 5494 and 6842, all read for what they change: long options, client identifiers and registry rules. The claims hold. Current. Checked 2026-12-25.
- `rfc-2132`: Draft Standard, not obsoleted. Updated by RFC 3442, 3942, 4361, 4833 and 5494. RFC 3442 lets a classless route list replace the router option; the router option stays the ordinary case. The claims hold. Current. Checked 2026-12-25.
- `rfc-3927`: Proposed Standard, not obsoleted or updated. Current. Checked 2026-12-25.
- `rfc-5227`: Proposed Standard, not obsoleted or updated. Current. Checked 2026-12-25.
- `rfc-791`: Internet Standard, not obsoleted. Updated by RFC 1349, 2474 and 6864, on header fields other than the addresses. Current. Checked 2026-12-25.
- `rfc-894`: Internet Standard, not obsoleted or updated. Current. Checked 2026-12-25.
- `splunk-osi-model`: Live post on Splunk's blog, dated May 2025. Current. Checked 2026-12-25.

## Limit overrides

None.
