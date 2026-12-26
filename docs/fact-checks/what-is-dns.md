```json fact-check
{
  "slug": "what-is-dns",
  "hash": "ccd8ddb63e78fb61d1d03150af5aa169ff797e586c0c03ea9717f26c8d4eae73",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "title": "✅",
    "units[0].name": "✅",
    "units[0].osi": "✅",
    "backing (the lesson's subtitle and summary)": "✅",
    "units[0].backing (the unit's full name and purpose)": "✅",
    "units[0].scene.backing (the scene)": "✅",
    "units[0].overview.hookBacking (the Overview hook)": "✅",
    "units[0].overview.backing (the Overview description)": "✅",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Port\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Who asks\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Answers kept\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "✅",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "✅",
    "units[0].steps[0] (step \"recursive-query\")": "✅",
    "units[0].steps[0].facts[0] (step \"recursive-query\", fact \"From\")": "✅",
    "units[0].steps[0].facts[1] (step \"recursive-query\", fact \"To\")": "✅",
    "units[0].steps[0].facts[2] (step \"recursive-query\", fact \"Asks for\")": "✅",
    "units[0].steps[0].facts[3] (step \"recursive-query\", fact \"Kind\")": "✅",
    "units[0].steps[0].events[0] (event \"m1\")": "✅",
    "units[0].steps[1] (step \"root-referral\")": "✅",
    "units[0].steps[1].facts[0] (step \"root-referral\", fact \"Asks\")": "✅",
    "units[0].steps[1].facts[1] (step \"root-referral\", fact \"Answer\")": "✅",
    "units[0].steps[1].facts[2] (step \"root-referral\", fact \"Endings like .app\")": "✅",
    "units[0].steps[1].facts[3] (step \"root-referral\", fact \"Kept for\")": "✅",
    "units[0].steps[1].events[0] (event \"m2\")": "✅",
    "units[0].steps[1].events[1] (event \"m3\")": "✅",
    "units[0].steps[1].events[2] (event \"learned-1\")": "✅",
    "units[0].steps[2] (step \"tld-referral\")": "✅",
    "units[0].steps[2].facts[0] (step \"tld-referral\", fact \"Asks\")": "✅",
    "units[0].steps[2].facts[1] (step \"tld-referral\", fact \"Answer\")": "✅",
    "units[0].steps[2].facts[2] (step \"tld-referral\", fact \"That server is\")": "✅",
    "units[0].steps[2].facts[3] (step \"tld-referral\", fact \"Kept for\")": "✅",
    "units[0].steps[2].events[0] (event \"m4\")": "✅",
    "units[0].steps[2].events[1] (event \"m5\")": "✅",
    "units[0].steps[2].events[2] (event \"learned-2\")": "✅",
    "units[0].steps[3] (step \"authoritative-answer\")": "✅",
    "units[0].steps[3].facts[0] (step \"authoritative-answer\", fact \"Asks\")": "✅",
    "units[0].steps[3].facts[1] (step \"authoritative-answer\", fact \"Answer\")": "✅",
    "units[0].steps[3].facts[2] (step \"authoritative-answer\", fact \"TTL\")": "✅",
    "units[0].steps[3].facts[3] (step \"authoritative-answer\", fact \"Other types\")": "✅",
    "units[0].steps[3].events[0] (event \"m6\")": "✅",
    "units[0].steps[3].events[1] (event \"m7\")": "✅",
    "units[0].steps[3].events[2] (event \"learned-3\")": "✅",
    "units[0].steps[4] (step \"response-and-caching\")": "✅",
    "units[0].steps[4].facts[0] (step \"response-and-caching\", fact \"Answer to the laptop\")": "✅",
    "units[0].steps[4].facts[1] (step \"response-and-caching\", fact \"Queries this time\")": "✅",
    "units[0].steps[4].facts[2] (step \"response-and-caching\", fact \"Next time\")": "✅",
    "units[0].steps[4].facts[3] (step \"response-and-caching\", fact \"Took\")": "✅",
    "units[0].steps[4].events[0] (event \"m8\")": "✅",
    "units[0].steps[0].deep[0] (step \"recursive-query\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"root-referral\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"tld-referral\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"authoritative-answer\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"response-and-caching\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-resolver\")": "✅",
    "units[0].learn.terms[1] (\"term-root\")": "✅",
    "units[0].learn.terms[2] (\"term-tld\")": "✅",
    "units[0].learn.terms[3] (\"term-referral\")": "✅",
    "units[0].learn.terms[4] (\"term-auth\")": "✅",
    "units[0].learn.terms[5] (\"term-a\")": "✅",
    "units[0].learn.terms[6] (\"term-ttl\")": "✅",
    "units[0].learn.terms[7] (\"term-cache\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-port\")": "✅",
    "units[0].learn.facts[1] (\"fact-types\")": "✅",
    "units[0].learn.facts[2] (\"fact-root\")": "✅",
    "units[0].learn.facts[3] (\"fact-encrypted\")": "✅",
    "units[0].learn.facts[4] (\"fact-defined\")": "✅",
    "units[0].learn.facts[5] (\"fact-used\")": "✅",
    "units[0].learn.facts[6] (\"fact-who\")": "✅",
    "units[0].learn.facts[7] (\"fact-ttl\")": "✅",
    "units[0].learn.facts[8] (\"fact-cache\")": "✅",
    "units[0].learn.facts[9] (\"fact-osi\")": "✅",
    "units[0].practice[0].options[0] (question \"root-referral\")": "✅",
    "units[0].practice[0].options[1] (question \"root-referral\")": "✅",
    "units[0].practice[0].options[2] (question \"root-referral\")": "✅",
    "units[0].practice[1].options[0] (question \"cached\")": "✅",
    "units[0].practice[1].options[1] (question \"cached\")": "✅",
    "units[0].practice[1].options[2] (question \"cached\")": "✅",
    "units[0].practice[0].prompt (question \"root-referral\")": "✅",
    "units[0].practice[1].prompt (question \"cached\")": "✅"
  },
  "sources": [
    {
      "id": "cloudflare-network-layers",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-ports",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-root-db-app",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-root-servers",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-root-zone",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-root-zone-file",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "icann-rssac-faq",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-365-add-domain",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-ipconfig",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-traffic-manager",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1034",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1035",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2132",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-3596",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-3833",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4033",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5452",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5625",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7720",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7766",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7858",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-791",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8305",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8484",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8555",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8767",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8806",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9076",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9156",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9499",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 140,
    "digest": "1a3d010e3f89a5e3ff3a9048a0f920134bc4b795b510fd6312f8bd7d07de28dd",
    "files": {
      "cloudflare-network-layers": "048e93c675a2e21e33c7a1f514a1a4f53ad46c4f794873f523afac3f9bb123ee",
      "microsoft-traffic-manager": "58ed35774caea23075d38bfa2d526ba39a4c61b70c0920ecc7df64971e1fe26a",
      "rfc-1034": "d6b10a71441df879cc2817d23f2dad120c8a5f87e74eba1e4ed4b743a76a891a",
      "rfc-9499": "270b62df854911dddd246f6c081952106897983a5e02dfe8b3819d72843d9ab1",
      "rfc-9076": "72f6af2881db0300033c3ea7d02f37bf0cd3da09b747eda8b22b8032a4878bf0",
      "rfc-2132": "0cfbedab7cfe859624ae78c07a722bc51bf8ea123a7b43b099fc546ddcf00b90",
      "rfc-5625": "2eb24e4bc70faaddb57fb0786e5e60916b9080c1fd012719722b9a27f91cbade",
      "rfc-1035": "d14ae809fc9b41bbcae26bb38c937c9515808b944f3252b00de9fe0e95f4fdfb",
      "rfc-3596": "2a3d44744086f66a7ba00e7d282dc1f740a3e0b63b4b6f7c763ffc0e61ee1dbb",
      "rfc-8305": "9bb65e288b32acae072d1bf403c609f71c32ea7a5087d0056ee9af3cedca47e1",
      "iana-root-servers": "3f0445d2cf048982a3907c351c35df47e7984142571978d6710bf43032e7e65b",
      "iana-root-zone-file": "ce727eb1d533076334c4f21c6f460353fc87a4fb2f5ea13400512a4da51f4eb7",
      "icann-rssac-faq": "526bc680d01ce664d13b78e3d9c013d39260198742a12e356c618803d393f477",
      "iana-root-db-app": "e1d93525af573bcacd43d351850c6b3521a2d542c2b569e5a6e36cbc131a625d",
      "rfc-8806": "c9eaa51045e2cca3ed53b15ea8a3faf3dccd27c7fd3f555f0f7e76736c5fa3dc",
      "rfc-8555": "a40983bbf91f2bd3a976d1c16520aa4418c02ba6d6f1ddcaf772881f823b2497",
      "microsoft-365-add-domain": "c1beba6b543db54b1c7ce8af49ee997d05bb55f1590df1e5b9a916ca4f69c8f2",
      "microsoft-ipconfig": "a8c6b951b96374dfb72594279366e6708942ea7bc48cc2691306fe3eab8e9b20",
      "rfc-5452": "53af0365af1c491204ae27b523699b7732f79cf606ce84fab3b032df7a966c6b",
      "rfc-3833": "cf91742fee8456127dac921deca98e46b3e9c2b38421f9c8e45a9a31c887a8aa",
      "rfc-4033": "b6803149a879dff56cbaffcb8c5a1795d2a2d2facdc3400ebd9937e38724e4cd",
      "iana-root-zone": "10a33ff6e410eb2b2a967c1ea7fe4c33065f5049af1f7901246669848af9c907",
      "rfc-7720": "4257c69cb6eb49e92819d9f44b5456c3ec702aa737c5256cc9c9cf3ad89c48fd",
      "rfc-8767": "60841115fa4edc1918ef5cd423ca73c99f9e4e192466729941e55e0537bb6bc4",
      "rfc-7766": "9fbf70d43e5c423c2464eafd724ef164490b4d8e341e5d9b5fe1023402bb404f",
      "rfc-8484": "c2cb41fb72bf45935ba7372fef9d83478ed2ecc7f3749ea9a16b52b06ef0f343",
      "rfc-7858": "872e634c8d5ca4219a90147d356570e7d10046ad12d560e7d8b24f3aa340fdf0",
      "rfc-9156": "50b4bcfc02fff681ecaeb9d4043bd395c560e31bb28c90230cd60475203f93d0",
      "iana-ports": "7bc8490f009edb82b7bc40610cadcc5ad655f68882d27cfc1b8905de479ac4a8",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265"
    }
  },
  "items": {
    "title": "5865448762f180dcf07a5cb9e2cf5d958579ab54cdbfcf55735bac73f991bf9c",
    "units[0].name": "e9c4d1c220aeb73cc95216ee1e0e64c8c747b45c75e885270f928bf5105b77a9",
    "units[0].osi": "1f6e44fb1bedaaa2f8dd96959c5b64351fe9c8240572caebe906480193f5bf99",
    "backing (the lesson's subtitle and summary)": "623a0784f4956c8f544a1cbe368eba5036a085e0e68436c071c04bc4ee3e8e0b",
    "units[0].backing (the unit's full name and purpose)": "296ebef53b5cd846c998eb11cfce02ea9cba2f89e27e38ec35aefed1a8353b1a",
    "units[0].scene.backing (the scene)": "81fe176b9ad9a186f9ec5d298f8b3883454bdfb1c3f0ecd095f8680bdde461f4",
    "units[0].overview.hookBacking (the Overview hook)": "f3f0368079dddc69b8975db08f1e7d5d54bcfd31cd8e42fb9cebe9542785abd1",
    "units[0].overview.backing (the Overview description)": "398c9ab5f43581fdb8861338e4dd108e777b8eed86d24c659903c9e6adb2b774",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "dad3e3833b68e48673b98c2586623e0e68521b9519c3333dfa8f568d9e796079",
    "units[0].overview.facts[1] (Overview fact \"Port\")": "7365a106a0fd4916c9270b81398af1e29bb7c5251373e5a838e273c58a10ee64",
    "units[0].overview.facts[2] (Overview fact \"Who asks\")": "4cd837d8a15bded2602b11152825225584dab2d1bd675e7173ac5d5288c15bb9",
    "units[0].overview.facts[3] (Overview fact \"Answers kept\")": "7b6dd9ff5532e4490161b1105a26dfc751dbc847ad24fb028efa9239ca77b583",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "33728f08a7c17d7e8aa226ec05570ccda2c731484659b99d2c5c6741af4efdf4",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "5017aa2f3a9bcb2ef5892486a2b0849fb166a402856d9790308e917dd6b982d2",
    "units[0].steps[0] (step \"recursive-query\")": "b6470a8ec0aeda90cb32a9ee539c66a60e3e7bf55e8c2c6ae94eb8e41d9c8aaf",
    "units[0].steps[0].facts[0] (step \"recursive-query\", fact \"From\")": "e1fa2a82ec44d0bc5a51c2a792886ab845c0cccb481586e30b7af38dc5b335d7",
    "units[0].steps[0].facts[1] (step \"recursive-query\", fact \"To\")": "0a2c4705c730480acd67f941272916d1548e8f440f9003d69cf63ba44bc9d3d8",
    "units[0].steps[0].facts[2] (step \"recursive-query\", fact \"Asks for\")": "044ec701d0ed5afd87e56224113fc73175ffb819d61361e6994be2f63660576c",
    "units[0].steps[0].facts[3] (step \"recursive-query\", fact \"Kind\")": "b8a8250757e221ccf38cba722452b20bf67f90b5b5edbfa5dbb45f9a1c031e56",
    "units[0].steps[0].events[0] (event \"m1\")": "f2699190d47ada9a371199d437a1274a90786f2c9ec47f982eacbb97ed7d6433",
    "units[0].steps[1] (step \"root-referral\")": "878b78945a6cbe0a38278c4c27dd388bfbbd2bfbd2c65f18a1c036f2d994e49c",
    "units[0].steps[1].facts[0] (step \"root-referral\", fact \"Asks\")": "7da3b657a5072fba283439cec1229773f9272e86100d70f09fe27ca3d19f700c",
    "units[0].steps[1].facts[1] (step \"root-referral\", fact \"Answer\")": "5d12f4fd3c7e57d3bc5fcb1c764cda9180821ac32d2ea68f77ef6fd3aa69c78d",
    "units[0].steps[1].facts[2] (step \"root-referral\", fact \"Endings like .app\")": "fab85c8fa328661bbae5b6c44c02e90a1a5126a6d11e58d4866fa2678eae664a",
    "units[0].steps[1].facts[3] (step \"root-referral\", fact \"Kept for\")": "6e498874afad4451ba1f2e858583510fbe5fd379d547812006a8233dd28f29c8",
    "units[0].steps[1].events[0] (event \"m2\")": "5ddf7bdbc0122487d9b390c16fb5754b9883f102c9ff3002a67942e7d94d1c51",
    "units[0].steps[1].events[1] (event \"m3\")": "7c3e0a5f4ce9fdd85a352c93bb23aed19055dfb211b2038e15c3ea002a420c2f",
    "units[0].steps[1].events[2] (event \"learned-1\")": "2d87d4e819129eaafe23e30bb8dd6eb1bb453a01b81aa19fedeeb470738d9577",
    "units[0].steps[2] (step \"tld-referral\")": "31ca564944f7430ef01bf0a7f0c264dfd704b728db0283e4370fc720426f3c37",
    "units[0].steps[2].facts[0] (step \"tld-referral\", fact \"Asks\")": "8e7a83908179a8ca2846b36528ff3a00d0326e8a1dfb18ff6af70487c2924a37",
    "units[0].steps[2].facts[1] (step \"tld-referral\", fact \"Answer\")": "5a187c3a481da4b41940c8630ab74ab94b4f09302fda4e7a282440e8b82fe0f8",
    "units[0].steps[2].facts[2] (step \"tld-referral\", fact \"That server is\")": "07f1b6ecafe222795e5e03cdf31e22652716b70765a246d815f1b5270a8d5ee8",
    "units[0].steps[2].facts[3] (step \"tld-referral\", fact \"Kept for\")": "dec1216e19b37319f910e790db12ee2cb5a8548d3da7d4f598c7f53834df6cbb",
    "units[0].steps[2].events[0] (event \"m4\")": "e040457ee7ceb04c9f4bfe3deab661b9db26d9174a3bda1a12a348aec447fa7f",
    "units[0].steps[2].events[1] (event \"m5\")": "94f29ca374b035b951268186757a9115292bb2531903357ebcec10bce53d4a62",
    "units[0].steps[2].events[2] (event \"learned-2\")": "30cd55e099f90e65e4f754406d458f618e102b0c0d4cabfe71f45901f568596a",
    "units[0].steps[3] (step \"authoritative-answer\")": "5da7b7679cc23d6e245a86d3ba86d2c775591fc5b086516828619cc58f70e391",
    "units[0].steps[3].facts[0] (step \"authoritative-answer\", fact \"Asks\")": "ccc2af630617c7f0b616dbc6ed76e0816323a9e837f2d71f486469531dec2f7b",
    "units[0].steps[3].facts[1] (step \"authoritative-answer\", fact \"Answer\")": "44afe4b718b674159a2f29be2d9862906705203f736a60f36922493fd10a5568",
    "units[0].steps[3].facts[2] (step \"authoritative-answer\", fact \"TTL\")": "d3b3cdecf8b791cca7c8352382f20307e31efcb34f29132add714f405c12e880",
    "units[0].steps[3].facts[3] (step \"authoritative-answer\", fact \"Other types\")": "08b7c1c1d54604d4007d056c00cc4fafa20d745e6bcd4a36f3d676361829be61",
    "units[0].steps[3].events[0] (event \"m6\")": "221701b041b630c361337b26b0ea3e733f212772615a410ec5ae28a46340ddb3",
    "units[0].steps[3].events[1] (event \"m7\")": "a51531d3d186901f5004bef6dadc5ad8d6b175d1ed8ba8794b73f848400c83f6",
    "units[0].steps[3].events[2] (event \"learned-3\")": "21451abb4622fba70c63dfca9c0b0633d59f24a8c5960aa1de8da2d0737385f3",
    "units[0].steps[4] (step \"response-and-caching\")": "6b1f978a4b52a7d222b11824d0725f6ffdbfba37e99b766bcf008f91fc176edb",
    "units[0].steps[4].facts[0] (step \"response-and-caching\", fact \"Answer to the laptop\")": "d26b37ab61e19ae61c314af852cb0dd98958283293f2c1fa44a049e58fd89265",
    "units[0].steps[4].facts[1] (step \"response-and-caching\", fact \"Queries this time\")": "cf00839e690a438acbaed2afbe085e0f7b09e9894233bc5660014fefccf608f0",
    "units[0].steps[4].facts[2] (step \"response-and-caching\", fact \"Next time\")": "18cf0eab93b5402ca89966cc61e575479dadae8e23dc188c0317cc41e51f97bb",
    "units[0].steps[4].facts[3] (step \"response-and-caching\", fact \"Took\")": "f4e8bcc6b7983dd9d97741500297acd2ad49e82c386fd73019cc41e584ea89a3",
    "units[0].steps[4].events[0] (event \"m8\")": "6660a646d346fe87b5a66ddfd774819e3ff85ecc98299902df0ae3766ab11b91",
    "units[0].steps[0].deep[0] (step \"recursive-query\", Go deeper)": "f52a95283f271cdf390d7763daf423f23280605539a5ad7816aca1e31c5bc7c1",
    "units[0].steps[1].deep[0] (step \"root-referral\", Go deeper)": "b0704aa0a70676592862e5a4ac08abce021c52c2e2a8304a0ee46af8144cce18",
    "units[0].steps[2].deep[0] (step \"tld-referral\", Go deeper)": "21949cf1bccdfaf7059480797f6f8f9ee4e076f4ca9095020be9a0ea697cb47d",
    "units[0].steps[3].deep[0] (step \"authoritative-answer\", Go deeper)": "c5e5fe768069660793133e32b13d377d8f8940242e6219d5799755b3338b74fd",
    "units[0].steps[4].deep[0] (step \"response-and-caching\", Go deeper)": "ef53ccaf38c3d0eca08a2409a5a3db9a6de7e74d7bf4acff31580d3d13eba6a3",
    "units[0].learn.lead[0] (\"lead-1\")": "333eb0ffa2230763dad1c1515d314a9088289ccf1a6d54c178b9bd6fe031ad6e",
    "units[0].learn.terms[0] (\"term-resolver\")": "42fe4be94f70e241aa2b64a955204d2c5fbc46352ff48e8f9c49ef2b67b80c9d",
    "units[0].learn.terms[1] (\"term-root\")": "7204045586c1ebc363846db04e4e5ee94e3c3ebe1a263e94df31c2a21d0d38be",
    "units[0].learn.terms[2] (\"term-tld\")": "b188e24f359786830f0e735b465fb787a924dbde6b075dcba93a76ec1a94b8c0",
    "units[0].learn.terms[3] (\"term-referral\")": "726a4067926f91478c259950b0633737e582105b7defd4c4060b9631e7fc6113",
    "units[0].learn.terms[4] (\"term-auth\")": "c759255d263126d592019da5eecfb613d80d5836090c841cd6e0a3fea5ef5e4c",
    "units[0].learn.terms[5] (\"term-a\")": "b6bb8aac5e23b6f99a2eae1853d02de0b9dccc5fcdfd2d17fd563fd0a5e3e98d",
    "units[0].learn.terms[6] (\"term-ttl\")": "61ff8ba0f5d3c2b80f9b0f8f814384b49b2e3ccaf6ef2e14765cd0fb5b0da934",
    "units[0].learn.terms[7] (\"term-cache\")": "997a3ffad6d8ee0aa870c1247b05b25cc647f6c87581c520521d6227a1503b58",
    "units[0].learn.pattern (\"pattern\")": "b006cc76c0b3a26d84dd603e9ee63cab18c9dc25c10deadbb89365be95b510af",
    "units[0].learn.why[0] (\"why-1\")": "ca37d5029b8d1470b9f7299b7d1bbac01de81b7a8788c4ddf194c3d83a33413d",
    "units[0].learn.why[1] (\"why-2\")": "58d34aecfeea932a44152f05fba592fca038edcc7d0172e1e6be34674de6e9ac",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "32870a727ec44af206bc1fde9748a7edb87dcf9a8514bb8c3ad5362a6fede323",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "17ecf910b41275094e8936bd082d07fc19231882bea83376da021a10da80d9c8",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "d019b99b0157eb6b0f1c672a2e21fbdea1ecf338d92caf94cc82b272b4b7389d",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "36583e55db904fb6f6473266b418c81c42a9eb2136ae5e009b5c8b06b2e6c041",
    "units[0].learn.facts[0] (\"fact-port\")": "7cd2c8285b49b60d49e41ff940f00cd55cbb8b987a9c2a111efe2daad5ef4202",
    "units[0].learn.facts[1] (\"fact-types\")": "b0db2c2d42d417dc436ef4aa63af890199cc75cc1c58bc0201e4b52aa1b04630",
    "units[0].learn.facts[2] (\"fact-root\")": "6056c4b3092cb1df79a3e50f9944ca122ffeb3030d883f63f93f3fa83d0445fd",
    "units[0].learn.facts[3] (\"fact-encrypted\")": "da4fb682e3bcd2fe88d7b015db95463990f3195b8eadbc5a1d5138759f592853",
    "units[0].learn.facts[4] (\"fact-defined\")": "6267c64498ea0a388b8ac9bd83c7148dabbd4739a21acae6619ead8a743855f7",
    "units[0].learn.facts[5] (\"fact-used\")": "8f96123f610ff9dfecece323fe2e60c1f67c38c077f78bad42f0b8ce55e945a0",
    "units[0].learn.facts[6] (\"fact-who\")": "180f3654e3b960056991f9563dc98e420696fdfbb8feaad12ed1cc600a1a9aab",
    "units[0].learn.facts[7] (\"fact-ttl\")": "a02fb35574fd0de7fc5bcb3b71e90aaefc1d1b5be351c3a0ce77e40b736dca0b",
    "units[0].learn.facts[8] (\"fact-cache\")": "952bb8c41afece9887defa43953d75e74ccb384e15855c0bffff004bdfa5074c",
    "units[0].learn.facts[9] (\"fact-osi\")": "2280ecbe717815f9e5cd31f6882ba8a8f2b081390472748961cc9d0467dd4f0d",
    "units[0].practice[0].options[0] (question \"root-referral\")": "4bd51fe9bf5c88037f438400df0ada81f00371bf48be35df1d269ef89033a5a1",
    "units[0].practice[0].options[1] (question \"root-referral\")": "f6802b083e137b71a97b32c4d0709319158c02e8f22fdda3b36a03bfb1eea9d6",
    "units[0].practice[0].options[2] (question \"root-referral\")": "899be8ada079ade0872a39887e1493ba0b710aed5fba3aa630671eb1c35adfbd",
    "units[0].practice[1].options[0] (question \"cached\")": "daad3700976870f5984b46a4f9c43ef08a292ec0e280a3f097eb90233533da89",
    "units[0].practice[1].options[1] (question \"cached\")": "24af248c6b4ac4ce693852a1e234287eaf8ba53029d4337320e4c78c36a53d2a",
    "units[0].practice[1].options[2] (question \"cached\")": "572ebd1449976da38f9d5a68cfa0bc7e8b5e603ec3572ea5e8d1cee9c7f25ccf",
    "units[0].practice[0].prompt (question \"root-referral\")": "f261ffcc69c17f81fd14646f94ee218a4760edd8e8ac90c23bccce471909a098",
    "units[0].practice[1].prompt (question \"cached\")": "1fe0f3e1fbfe0197e2b34d7555a7aab6501065bc44f07895a3331399d2d53249"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: what-is-dns

## The claims

### units[0].osi — ✅

Claim: OSI layer 7

- `cloudflare-network-layers` §Network Layers
  > 7 Application layer … HTTP, DNS
- `microsoft-traffic-manager` §How Traffic Manager works
  > Traffic Manager works at the DNS level which is at the Application layer (Layer-7).
- Note: Two different vendors each place DNS at layer 7. No source read in this run puts DNS at another layer.
- Note: Currency. Checked 2026-12-25: cloudflare-network-layers, microsoft-traffic-manager are current (see The sources).

### units[0].steps[0].deep[0] (step "recursive-query", Go deeper) — ✅

Claim: The laptop’s query is recursive: it asks for the final answer, not a pointer to another server. The resolver’s own address comes from the network settings, usually handed out by DHCP. This query asks for an A record (IPv4); a device that can use both IPv4 and IPv6 asks for AAAA (IPv6) as well.

- `rfc-1034` §4.3.1
  > The simplest mode for the client is recursive, since in this mode the name server acts in the role
  > of a resolver and returns either an error or the answer, but never referrals.
- `rfc-9499` §6
  > If recursive service is available and is requested by the RD bit in the query, the server uses its
  > resolver to answer the query.
- `rfc-9076` §5.1
  > For most residential networks and potentially other networks, the typical case is for the user's
  > device to be configured (typically automatically through DHCP or relay agent options) with the
  > addresses of the DNS proxy in the Customer Premises Equipment (CPE), which in turn points to the DNS
  > recursive resolvers at the IAP.
- `rfc-2132` §3.8
  > The domain name server option specifies a list of Domain Name System (STD 13, RFC 1035 [8]) name
  > servers available to the client.
- `rfc-5625` §5
  > most consumers rely on DHCP [RFC2131] to obtain network configuration settings. … but also include
  > DNS-related settings.
- `rfc-1035` §3.2.2
  > A 1 a host address
- `rfc-1035` §3.4.1
  > A 32 bit Internet address.
- `rfc-3596` §2.1
  > The AAAA resource record type is a record specific to the Internet class that stores a single IPv6
  > address.
- `rfc-8305` §3
  > When a client has both IPv4 and IPv6 connectivity and is trying to establish a connection with a
  > named host, it needs to send out both AAAA and A DNS queries.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave; RFC 2132 defines the DHCP option that carries the DNS server list; RFC 1035 (Internet Standard, STD 13) defines the DNS record types and formats named here, and its transport and port; RFC 3596 (Internet Standard) defines the AAAA record; RFC 8305 defines how a dual-stack client looks up a name before connecting.
- Note: The DHCP claim rests on RFC 9076 and RFC 5625, two separate documents that each state it. In a home the address handed out is often the router’s, which passes the question on; the claim leaves that out.
- Note: Currency. Checked 2026-12-25: rfc-1034, rfc-9499, rfc-9076, rfc-2132, rfc-5625, rfc-1035, rfc-3596, rfc-8305 are current (see The sources).

### units[0].steps[1].deep[0] (step "root-referral", Go deeper) — ✅

Claim: There are 13 root server names (a.root-servers.net to m.root-servers.net), together run as hundreds of copies around the world. Endings like .app are top-level domains, TLDs. Resolvers keep the root’s referrals for up to two days, so a resolver that still has one skips the root.

- `iana-root-servers` §Root Name Servers
  > are a network of hundreds of servers in many countries around the world. They are configured in the
  > DNS root zone as 13 named authorities, as follows.
- `iana-root-zone-file` §The root zone’s NS records
  > . 518400 IN NS a.root-servers.net. … 518400 IN NS m.root-servers.net.
- `icann-rssac-faq` §1.1
  > While today there remain 13 RSIs, there are in fact more than 1500 anycast instances in operation
  > throughout the world.
- `rfc-9499` §6
  > "When anycast routing is used to allow more than one server to have the same IP address, each one of
  > those servers is commonly referred to as an 'instance'."
- `rfc-9499` §2
  > A Top-Level Domain is a zone that is one layer below the root, such as "com" or "jp".
- `iana-root-db-app` §.app Top-Level Domain
  > Generic top-level domain
- `rfc-8806` §1
  > the TTL for most TLDs is usually long-lived (on the order of a day or two) and is thus usually
  > already in the cache of the recursive resolver
- `iana-root-zone-file` §The app. NS records
  > app. 172800 IN NS ns-tld1.charlestonroadregistry.com.
- `rfc-9499` §5
  > The maximum "time to live" of a resource record.
- `rfc-1034` §5.3.3
  > The general strategy is to look for locally-available name server RRs, starting at SNAME, then the
  > parent domain name of SNAME, the grandparent, and so on toward the root.
- Note: Defining standards. the root zone file is the root zone’s own data, so it defines the root server names and each TLD’s delegation and TTL; RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: The names a to m and the count come from the live zone file. The copies are confirmed by IANA’s page and by the RSSAC FAQ, written by the committee of root operators. The FAQ gives a figure above fifteen hundred, so "hundreds" is loose and low, but it is IANA’s own current wording and gives a beginner no false idea.
- Note: Every delegation in today’s zone file has a TTL of 172800 seconds, which is two days, and RFC 8806 agrees.
- Note: Currency. Checked 2026-12-25: iana-root-servers, iana-root-zone-file, icann-rssac-faq, rfc-9499, iana-root-db-app, rfc-8806, rfc-1034 are current (see The sources).

### units[0].steps[2].deep[0] (step "tld-referral", Go deeper) — ✅

Claim: The .app servers are the TLD servers for .app. The server they point to is authoritative for techconcepts.app: its answers come from the site’s own records, not from a cache. Most sites have at least two name servers, in case one is down.

- `rfc-9499` §2
  > A Top-Level Domain is a zone that is one layer below the root, such as "com" or "jp".
- `iana-root-db-app` §.app Top-Level Domain
  > Generic top-level domain
- `rfc-9499` §6
  > Authoritative server: "A server that knows the content of a DNS zone from local knowledge, and thus
  > can answer queries about that zone without needing to query other servers."
- `rfc-1034` §2.4
  > Name servers know the parts of the domain tree for which they have complete information; a name
  > server is said to be an AUTHORITY for these parts of the name space.
- `rfc-1034` §4.1
  > A given zone will be available from several name servers to insure its availability in spite of host
  > or communication link failure. By administrative fiat, we require every zone to be available on at
  > least two servers, and many zones have more redundancy than that.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: RFC 1034 requires two servers for every zone, so "most sites" is the softer, true form.
- Note: Currency. Checked 2026-12-25: rfc-9499, iana-root-db-app, rfc-1034 are current (see The sources).

### units[0].steps[3].deep[0] (step "authoritative-answer", Go deeper) — ✅

Claim: Common record types: A (an IPv4 address), AAAA (IPv6), CNAME (this name is another name for that one), MX (the domain’s mail server), NS (its name servers), TXT (notes, often used to prove you own a domain). The site owner sets each TTL; a short one lets changes spread quickly.

- `rfc-1035` §3.2.2
  > A 1 a host address … NS 2 an authoritative name server … CNAME 5 the canonical name for an alias …
  > MX 15 mail exchange … TXT 16 text strings
- `rfc-1035` §3.3.14
  > TXT RRs are used to hold descriptive text.
- `rfc-3596` §2.1
  > The AAAA resource record type is a record specific to the Internet class that stores a single IPv6
  > address.
- `rfc-8555` §8.4
  > the client can prove control of that domain by provisioning a TXT resource record
- `microsoft-365-add-domain` §Add a domain to Microsoft 365
  > After you add the TXT DNS record and verify domain ownership, you're returned to the Microsoft 365
  > admin center window.
- `rfc-1034` §3.6
  > The TTL is assigned by the administrator for the zone where the data originates. … If a change can
  > be anticipated, the TTL can be reduced prior to the change to minimize inconsistency during the
  > change
- Note: Defining standards. RFC 1035 (Internet Standard, STD 13) defines the DNS record types and formats named here, and its transport and port; RFC 3596 (Internet Standard) defines the AAAA record; RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: "Notes" is an everyday word for free text that describes something. "Often" for ownership checks rests on two independent users of the method, ACME and Microsoft 365. "Site owner" stands for the zone’s administrator, who may be a DNS host acting for the owner; the delegation records in the parent zone have a TTL the owner does not set, which is left out.
- Note: Currency. Checked 2026-12-25: rfc-1035, rfc-3596, rfc-8555, microsoft-365-add-domain, rfc-1034 are current (see The sources).

### units[0].steps[4].deep[0] (step "response-and-caching", Go deeper) — ✅

Claim: Caches sit in more than one place: the laptop and the resolver each keep answers until the TTL runs out. A wrong entry in a cache sends people to the wrong place until it expires; DNSSEC lets resolvers check that answers were signed by the domain’s owner.

- `microsoft-ipconfig` §Parameters
  > Displays the contents of the DNS client resolver cache, which includes both entries preloaded from
  > the local Hosts file and any recently obtained resource records for name queries resolved by the
  > computer.
- `rfc-1034` §5.1
  > A very important goal of the resolver is to eliminate network delay and name server load from most
  > requests by answering them from its cache of prior results.
- `rfc-1034` §5.3.2
  > Since resolvers are responsible for discarding old RRs whose TTL has expired
- `rfc-1034` §3.6
  > The meaning of the TTL field is a time limit on how long an RR can be kept in a cache.
- `rfc-9499` §6
  > In general, a recursive resolver is expected to cache the answers it receives
- `rfc-5452` §3
  > Once spoofed, a caching server will repeat the data it wrongfully accepted, and make its clients
  > contact the wrong, and possibly malicious, servers.
- `rfc-3833` §2.3
  > feed bad data into a victim's cache, thus potentially subverting subsequent decisions based on DNS
  > names. … By checking signatures, a resolver can determine whether the data associated with a name
  > really was inserted by the delegated authority for that portion of the DNS name space.
- `rfc-5452` §7.2
  > the attacker has a new window of opportunity each time the TTL 'TTL' of the target domain expires.
- `rfc-4033` §3.1
  > If a security-aware resolver reliably learns a zone's public key, it can authenticate that zone's
  > signed data.
- `rfc-4033` §1
  > The DNS security extensions provide origin authentication and integrity protection for DNS data
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave; RFC 4033 is the core DNSSEC document and defines what DNSSEC provides.
- Note: The laptop’s cache is stated by Microsoft and by RFC 1034 §5.1, which puts the resolver and its cache on the user’s machine. The bad entry is stated by RFC 5452 and RFC 3833.
- Note: Left out: serving stale data after expiry (RFC 8767), and that DNSSEC only helps where the zone is signed and the resolver validates. "Signed by the domain’s owner" is the plain form of signed with the zone’s key. RFC 6840 and RFC 6014 update RFC 4033 without changing this.
- Note: Currency. Checked 2026-12-25: microsoft-ipconfig, rfc-1034, rfc-9499, rfc-5452, rfc-3833, rfc-4033 are current (see The sources).

### units[0].learn.lead[0] ("lead-1") — ✅

Claim: This lookup took four queries to turn a name into an IP address. These are the parts involved and their names.

- `rfc-1034` §5.2.1
  > Host name to host address translation.
- `rfc-1034` §5.3.1
  > One option for implementing a resolver is to move the resolution function out of the local machine
  > and into a name server which supports recursive queries.
- `rfc-1034` §5.3.3
  > if the response contains a better delegation to other servers, cache the delegation information, and
  > go to step 2.
- `rfc-9499` §6
  > In iterative resolution, the client repeatedly makes non-recursive queries and follows referrals
  > and/or aliases.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: The count is this lesson’s own example: one recursive query from the laptop and three from the resolver, which is what the cited procedure gives when nothing is cached and there are three levels.
- Note: Currency. Checked 2026-12-25: rfc-1034, rfc-9499 are current (see The sources).

### units[0].learn.terms[0] ("term-resolver") — ✅

Claim: DNS resolver: A program that asks name servers for answers on your behalf

- `rfc-1034` §2.4
  > RESOLVERS are programs that extract information from name servers in response to client requests.
- `rfc-9499` §6
  > A program "that extract[s] information from name servers in response to client requests."
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: The laptop also has a small resolver of its own; here the name is used for the one that does the search, which is the common use.
- Note: Currency. Checked 2026-12-25: rfc-1034, rfc-9499 are current (see The sources).

### units[0].learn.terms[1] ("term-root") — ✅

Claim: Root server: A server at the top of DNS that knows each ending’s servers

- `iana-root-zone` §Root Zone Management
  > root zone is the highest-level of the naming hierarchy, principally composed of delegations of
  > top-level domains
- `rfc-7720` §1
  > The root servers are authoritative servers of the unique [RFC2826] root zone (".") [ROOTZONE].
- `iana-root-zone-file` §The root zone’s NS records
  > . 518400 IN NS a.root-servers.net. … 518400 IN NS m.root-servers.net.
- `iana-root-zone-file` §The app. NS records
  > app. 172800 IN NS ns-tld1.charlestonroadregistry.com.
- `rfc-1034` §4.2.1
  > That is, parent zones have all the information needed to access servers for their children zones.
- `rfc-1034` §4.3.2
  > Copy the NS RRs for the subzone into the authority section of the reply. Put whatever addresses are
  > available into the additional section
- Note: Defining standards. the root zone file is the root zone’s own data, so it defines the root server names and each TLD’s delegation and TTL; RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: "Knows each ending’s servers" is the plain form of holding each TLD’s delegation.
- Note: Currency. Checked 2026-12-25: iana-root-zone, rfc-7720, iana-root-zone-file, rfc-1034 are current (see The sources).

### units[0].learn.terms[2] ("term-tld") — ✅

Claim: Top-level domain: An ending such as .app, whose servers point to domains’ name servers

- `rfc-9499` §2
  > A Top-Level Domain is a zone that is one layer below the root, such as "com" or "jp".
- `rfc-9499` §7
  > A zone that consists mostly of delegations to child zones.
- `iana-root-db-app` §.app Top-Level Domain
  > Generic top-level domain
- `iana-root-zone` §Root Zone Management
  > root zone is the highest-level of the naming hierarchy, principally composed of delegations of
  > top-level domains
- `rfc-1034` §3.1
  > the labels that compose a domain name are printed or read left to right, from the most specific
  > (lowest, farthest from the root) to the least specific (highest, closest to the root).
- `rfc-1034` §4.2.1
  > That is, parent zones have all the information needed to access servers for their children zones.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: RFC 9499 says most, not all, TLD zones consist mainly of delegations; the line gives the ordinary case.
- Note: Currency. Checked 2026-12-25: rfc-9499, iana-root-db-app, iana-root-zone, rfc-1034 are current (see The sources).

### units[0].learn.terms[3] ("term-referral") — ✅

Claim: Referral: An answer naming servers closer to the goal, usually with addresses

- `rfc-9499` §4
  > A type of response in which a server, signaling that it is not (completely) authoritative for an
  > answer, provides the querying resolver with an alternative place to send its query.
- `rfc-1034` §4.3.1
  > A referral to name servers which have zones which are closer ancestors to the name than the server
  > sending the reply.
- `rfc-1034` §4.3.2
  > Copy the NS RRs for the subzone into the authority section of the reply. Put whatever addresses are
  > available into the additional section
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: "Usually" fits: addresses are added when the server has them. RFC 9471 updates RFC 1034 and makes this stronger for name servers inside the domain.
- Note: Currency. Checked 2026-12-25: rfc-9499, rfc-1034 are current (see The sources).

### units[0].learn.terms[4] ("term-auth") — ✅

Claim: Authoritative server: A name server that holds a domain’s records itself

- `rfc-9499` §6
  > Authoritative server: "A server that knows the content of a DNS zone from local knowledge, and thus
  > can answer queries about that zone without needing to query other servers."
- `rfc-1034` §2.4
  > Name servers know the parts of the domain tree for which they have complete information; a name
  > server is said to be an AUTHORITY for these parts of the name space.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: Currency. Checked 2026-12-25: rfc-9499, rfc-1034 are current (see The sources).

### units[0].learn.terms[5] ("term-a") — ✅

Claim: A record: A DNS record that holds a name’s IPv4 address

- `rfc-1035` §3.2.2
  > A 1 a host address
- `rfc-1035` §3.4.1
  > A 32 bit Internet address.
- Note: Defining standards. RFC 1035 (Internet Standard, STD 13) defines the DNS record types and formats named here, and its transport and port.
- Note: Currency. Checked 2026-12-25: rfc-1035 is current (see The sources).

### units[0].learn.terms[6] ("term-ttl") — ✅

Claim: TTL: How long an answer may be kept: its time to live

- `rfc-8767` §4
  > a 32-bit unsigned integer number of seconds that specifies the duration that the resource record MAY
  > be cached before the source of the information MUST again be consulted.
- `rfc-1034` §3.6
  > The meaning of the TTL field is a time limit on how long an RR can be kept in a cache.
- Note: Defining standards. RFC 8767 §4 holds the amended definition of the TTL; RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: RFC 8767 lets a resolver use expired data when a refresh fails; that exception is left out.
- Note: Currency. Checked 2026-12-25: rfc-8767, rfc-1034 are current (see The sources).

### units[0].learn.terms[7] ("term-cache") — ✅

Claim: DNS cache: Stored answers, checked first and reused until they expire

- `rfc-1034` §5.1
  > A very important goal of the resolver is to eliminate network delay and name server load from most
  > requests by answering them from its cache of prior results.
- `rfc-1034` §5.3.3
  > See if the answer is in local information, and if so return it to the client.
- `rfc-1034` §3.6
  > The meaning of the TTL field is a time limit on how long an RR can be kept in a cache.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: Currency. Checked 2026-12-25: rfc-1034 is current (see The sources).

### units[0].learn.pattern ("pattern") — ✅

Claim: Recursive Query, Root, TLD, Authoritative, Cache. A lookup reads the name from the end: the ending first, the site last.

- `rfc-1034` §5.3.3
  > The root servers will provide eventual access to all of the domain space. … If the response shows a
  > delegation, the resolver should check to see that the delegation is "closer" to the answer than the
  > servers in SLIST are.
- `rfc-1034` §3.1
  > the labels that compose a domain name are printed or read left to right, from the most specific
  > (lowest, farthest from the root) to the least specific (highest, closest to the root).
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: With nothing cached, the resolver goes from the root down the labels, and a name is written with the root end last, so it is used from its end. A resolver with some of it cached starts part of the way down; the lesson says so elsewhere.
- Note: Currency. Checked 2026-12-25: rfc-1034 is current (see The sources).

### units[0].learn.why[0] ("why-1") — ✅

Claim: No single server could hold every name on the internet and answer everyone.

- `rfc-1034` §2.2
  > The sheer size of the database and frequency of updates suggest that it must be maintained in a
  > distributed manner, with local caching to improve performance. Approaches that … attempt to collect
  > a consistent copy of the entire database will become more and more expensive and difficult, and
  > hence should be avoided.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: The source calls a single full copy ever more costly and difficult, and to be avoided; "could" states that as a practical limit.
- Note: Currency. Checked 2026-12-25: rfc-1034 is current (see The sources).

### units[0].learn.why[1] ("why-2") — ✅

Claim: Splitting the work by ending, and letting everyone keep answers for a while, keeps DNS fast and keeps it working even when parts of it are down.

- `rfc-1034` §2.2
  > The sheer size of the database and frequency of updates suggest that it must be maintained in a
  > distributed manner, with local caching to improve performance.
- `rfc-1034` §4.1
  > A given zone will be available from several name servers to insure its availability in spite of host
  > or communication link failure. By administrative fiat, we require every zone to be available on at
  > least two servers, and many zones have more redundancy than that.
- `rfc-1034` §2.3
  > When updates are unavailable due to network or host failure, the usual course is to believe old
  > information while continuing efforts to update it.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: Speed comes from caching (§2.2). Working through failures comes from having several servers for each zone (§4.1) and from trusting older data for a while (§2.3). The sentence gives these jointly and more loosely.
- Note: Currency. Checked 2026-12-25: rfc-1034 is current (see The sources).

### units[0].learn.deep[0] ("deep-1", Learn's Go deeper) — ✅

Claim: Your laptop sends one recursive query, asking for the final answer; the resolver sends iterative ones, following each referral itself.

- `rfc-9499` §6
  > If recursive service is available and is requested by the RD bit in the query, the server uses its
  > resolver to answer the query. … In iterative resolution, the client repeatedly makes non-recursive
  > queries and follows referrals and/or aliases.
- `rfc-1034` §2.3
  > "iterative", in which the server refers the client to another server and lets the client pursue the
  > query.
- `rfc-1034` §4.3.1
  > The simplest mode for the client is recursive, since in this mode the name server acts in the role
  > of a resolver and returns either an error or the answer, but never referrals.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: A resolver that forwards to another resolver is the case left out.
- Note: Currency. Checked 2026-12-25: rfc-9499, rfc-1034 are current (see The sources).

### units[0].learn.deep[1] ("deep-2", Learn's Go deeper) — ✅

Claim: Queries normally use UDP; answers too big for one packet, and copies of a whole zone between name servers, use TCP.

- `rfc-7766` §1
  > Most DNS [RFC1034] transactions take place over UDP [RFC768]. TCP [RFC793] is always used for full
  > zone transfers (using AXFR) and is often used for messages whose sizes exceed the DNS protocol's
  > original 512-byte limit.
- `rfc-1035` §4.2.1
  > UDP is not acceptable for zone transfers, but is the recommended method for standard queries in the
  > Internet.
- `rfc-1035` §4.2
  > datagrams are preferred for queries due to their lower overhead and better performance. Zone refresh
  > activities must use virtual circuits because of the need for reliable transfer.
- Note: Defining standards. RFC 7766 defines the use of TCP by DNS; RFC 1035 (Internet Standard, STD 13) defines the DNS record types and formats named here, and its transport and port.
- Note: "Too big for one packet" is loose: the limit is the size agreed for a UDP message. RFC 8490 and RFC 9103 update RFC 7766; zone transfers over TLS still run on TCP.
- Note: Currency. Checked 2026-12-25: rfc-7766, rfc-1035 are current (see The sources).

### units[0].learn.deep[2] ("deep-3", Learn's Go deeper) — ✅

Claim: DNS over HTTPS (DoH, 443) and DNS over TLS (DoT, 853) hide your lookups from the network.

- `rfc-8484` §8.1
  > DoH encrypts DNS traffic and requires authentication of the server. This mitigates both passive
  > surveillance … the use of the HTTPS default port 443
- `rfc-7858` §3.1
  > By default, a DNS server that supports DNS over TLS MUST listen for and accept TCP connections on
  > port 853
- `rfc-7858` §1
  > nearly all DNS queries [RFC1034] [RFC1035] are sent unencrypted, which makes them vulnerable to
  > eavesdropping by an attacker that has access to the network channel
- Note: Defining standards. RFC 8484 defines DoH; RFC 7858 defines DoT and its port.
- Note: The resolver itself still sees the lookups, and sizes and timing can leak a little; "from the network" keeps the claim to what the sources support. RFC 8310 updates RFC 7858 with authentication profiles and leaves the port alone.
- Note: Currency. Checked 2026-12-25: rfc-8484, rfc-7858 are current (see The sources).

### units[0].learn.deep[3] ("deep-4", Learn's Go deeper) — ✅

Claim: Traditionally the resolver asks each server for the whole name. Many resolvers now tell each server only as much of the name as it needs, so the root is asked about .app.

- `rfc-9156` §2
  > Traditionally, these queries would contain the full QNAME … All other name servers queried while
  > resolving the query only need to receive enough of the QNAME to be able to answer with a delegation.
- `rfc-9156` §1.1
  > Many resolver implementations now support QNAME minimisation.
- `rfc-9076` §6.2
  > the increasing deployment of QNAME minimization [ripe-qname-measurements] reduces the data visible
  > at the authoritative name server.
- Note: Defining standards. RFC 9156 defines query name minimisation.
- Note: That many resolvers do this is stated by RFC 9156 §1.1 and supported by RFC 9076 §6.2. "The root is asked about .app" follows from sending one label more than the server is authoritative for.
- Note: Currency. Checked 2026-12-25: rfc-9156, rfc-9076 are current (see The sources).

### units[0].learn.facts[0] ("fact-port") — ✅

Claim: Port: UDP 53, TCP 53

- `rfc-1035` §4.2
  > The Internet supports name server access using TCP [RFC-793] on server port 53 (decimal) as well as
  > datagram access using UDP [RFC-768] on UDP port 53 (decimal).
- `iana-ports` §Registry
  > domain tcp Domain Name Server 53 domain udp Domain Name Server 53
- Note: Defining standards. RFC 1035 (Internet Standard, STD 13) defines the DNS record types and formats named here, and its transport and port; the IANA registry is what assigns port numbers.
- Note: The registry lists port 53 for both TCP and UDP.
- Note: Currency. Checked 2026-12-25: rfc-1035, iana-ports are current (see The sources).

### units[0].learn.facts[1] ("fact-types") — ✅

Claim: Record types: A, AAAA, CNAME, MX, NS, TXT, PTR

- `rfc-1035` §3.2.2
  > A 1 a host address … NS 2 an authoritative name server … CNAME 5 the canonical name for an alias …
  > PTR 12 a domain name pointer … MX 15 mail exchange … TXT 16 text strings
- `rfc-3596` §2.1
  > The AAAA resource record type is a record specific to the Internet class that stores a single IPv6
  > address.
- Note: Defining standards. RFC 1035 (Internet Standard, STD 13) defines the DNS record types and formats named here, and its transport and port; RFC 3596 (Internet Standard) defines the AAAA record.
- Note: These are common types, not the full list.
- Note: Currency. Checked 2026-12-25: rfc-1035, rfc-3596 are current (see The sources).

### units[0].learn.facts[2] ("fact-root") — ✅

Claim: Root servers: 13 names, hundreds of copies

- `iana-root-servers` §Root Name Servers
  > are a network of hundreds of servers in many countries around the world. They are configured in the
  > DNS root zone as 13 named authorities, as follows.
- `iana-root-zone-file` §The root zone’s NS records
  > . 518400 IN NS a.root-servers.net. … 518400 IN NS m.root-servers.net.
- `icann-rssac-faq` §1.1
  > While today there remain 13 RSIs, there are in fact more than 1500 anycast instances in operation
  > throughout the world.
- Note: Defining standards. the root zone file is the root zone’s own data, so it defines the root server names and each TLD’s delegation and TTL.
- Note: The RSSAC FAQ counts above fifteen hundred copies; IANA’s page says hundreds. The claim is loose but not false, and IANA’s wording is current.
- Note: Currency. Checked 2026-12-25: iana-root-servers, iana-root-zone-file, icann-rssac-faq are current (see The sources).

### units[0].learn.facts[3] ("fact-encrypted") — ✅

Claim: Encrypted: DoH (443), DoT (853)

- `rfc-8484` §8.1
  > DoH encrypts DNS traffic and requires authentication of the server. This mitigates both passive
  > surveillance … the use of the HTTPS default port 443
- `rfc-7858` §3.1
  > By default, a DNS server that supports DNS over TLS MUST listen for and accept TCP connections on
  > port 853
- Note: Defining standards. RFC 8484 defines DoH; RFC 7858 defines DoT and its port.
- Note: RFC 8310 updates RFC 7858 and does not change the port.
- Note: Currency. Checked 2026-12-25: rfc-8484, rfc-7858 are current (see The sources).

### units[0].learn.facts[4] ("fact-defined") — ✅

Claim: Defined in: RFC 1034, RFC 1035 (Domain Name System)

- `rfc-9499` §1
  > The protocol and message format are defined in [RFC1034] and [RFC1035].
- `rfc-1034` §1
  > This RFC is an introduction to the Domain Name System (DNS)
- `rfc-1035` §1
  > This RFC describes the details of the domain system and protocol
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave; RFC 1035 (Internet Standard, STD 13) defines the DNS record types and formats named here, and its transport and port.
- Note: Later RFCs update both documents; neither is obsoleted.
- Note: Currency. Checked 2026-12-25: rfc-9499, rfc-1034, rfc-1035 are current (see The sources).

### units[0].learn.facts[5] ("fact-used") — ✅

Claim: Used for: turning names into IP addresses, which computers need to reach each other; a lookup can take from milliseconds to seconds

- `rfc-791` §2.3
  > An address indicates where it is. … It is the task of higher level (i.e., host-to-host or
  > application) protocols to make the mapping from names to addresses.
- `rfc-1034` §5.2.1
  > Host name to host address translation.
- `rfc-1034` §5.1
  > the amount of time that a resolver will take to complete can vary quite a bit, from milliseconds to
  > several seconds.
- `rfc-9499` §6
  > A resolver performs queries for a name, type, and class, and receives responses.
- Note: Defining standards. RFC 791 (Internet Standard) defines IPv4 and the role of its addresses; RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: RFC 791 states the role of addresses for IPv4; the claim is as true of IPv6.
- Note: Currency. Checked 2026-12-25: rfc-791, rfc-1034, rfc-9499 are current (see The sources).

### units[0].learn.facts[6] ("fact-who") — ✅

Claim: Who asks: your laptop asks a resolver, usually your internet provider’s, set up by DHCP; the resolver asks the rest

- `rfc-9076` §5.1
  > For most residential networks and potentially other networks, the typical case is for the user's
  > device to be configured (typically automatically through DHCP or relay agent options) with the
  > addresses of the DNS proxy in the Customer Premises Equipment (CPE), which in turn points to the DNS
  > recursive resolvers at the IAP.
- `rfc-5625` §1
  > The proxy serves as a convenient default DNS resolver for clients on the LAN, but relies on an
  > upstream resolver (e.g., at an ISP) to perform recursive DNS lookups.
- `rfc-5625` §5
  > most consumers rely on DHCP [RFC2131] to obtain network configuration settings. … but also include
  > DNS-related settings.
- `rfc-5625` §5.1
  > Most gateways learn their own DNS settings via values supplied by an ISP via DHCP or PPP over the
  > WAN interface.
- `rfc-2132` §3.8
  > The domain name server option specifies a list of Domain Name System (STD 13, RFC 1035 [8]) name
  > servers available to the client.
- `rfc-1034` §5.3.1
  > One option for implementing a resolver is to move the resolution function out of the local machine
  > and into a name server which supports recursive queries.
- Note: Defining standards. RFC 2132 defines the DHCP option that carries the DNS server list; RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: In a home the laptop often asks through the router, which passes the question to the provider’s resolver. Public resolvers are the other common choice, which "usually" allows for.
- Note: Currency. Checked 2026-12-25: rfc-9076, rfc-5625, rfc-2132, rfc-1034 are current (see The sources).

### units[0].learn.facts[7] ("fact-ttl") — ✅

Claim: TTL: set by whoever runs the name, counted in seconds; a cache can give an old answer until it runs out, so a change takes a while to reach everyone; the root’s referrals to a TLD last up to two days

- `rfc-1034` §3.6
  > The TTL is assigned by the administrator for the zone where the data originates.
- `rfc-8767` §4
  > a 32-bit unsigned integer number of seconds that specifies the duration that the resource record MAY
  > be cached before the source of the information MUST again be consulted.
- `iana-root-zone-file` §The app. NS records
  > app. 172800 IN NS ns-tld1.charlestonroadregistry.com.
- `rfc-8806` §1
  > the TTL for most TLDs is usually long-lived (on the order of a day or two) and is thus usually
  > already in the cache of the recursive resolver
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave; RFC 8767 §4 holds the amended definition of the TTL; the root zone file is the root zone’s own data, so it defines the root server names and each TLD’s delegation and TTL.
- Note: The two-day figure is the live zone file’s TTL of 172800 seconds. A domain’s delegation in the TLD zone has a TTL set by the TLD, which is left out, as is serving stale data (RFC 8767).
- Note: Currency. Checked 2026-12-25: rfc-1034, rfc-8767, iana-root-zone-file, rfc-8806 are current (see The sources).

### units[0].learn.facts[8] ("fact-cache") — ✅

Claim: Kept by: your laptop and the resolver, until the TTL runs out; the resolver’s copy serves everyone who uses it, and answering most lookups from a cache, with no queries to other servers, keeps DNS fast

- `rfc-1034` §5.1
  > A very important goal of the resolver is to eliminate network delay and name server load from most
  > requests by answering them from its cache of prior results. It follows that caches which are shared
  > by multiple processes, users, machines, etc., are more efficient than non-shared caches.
- `rfc-1034` §5.3.3
  > See if the answer is in local information, and if so return it to the client.
- `rfc-9499` §6
  > In general, a recursive resolver is expected to cache the answers it receives
- `microsoft-ipconfig` §Parameters
  > Displays the contents of the DNS client resolver cache, which includes both entries preloaded from
  > the local Hosts file and any recently obtained resource records for name queries resolved by the
  > computer.
- `rfc-1034` §5.3.1
  > can centralize the cache for a whole local network or organization.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: The laptop’s cache is stated by Microsoft and by RFC 1034 §5.1.
- Note: Currency. Checked 2026-12-25: rfc-1034, rfc-9499, microsoft-ipconfig are current (see The sources).

### units[0].learn.facts[9] ("fact-osi") — ✅

Claim: OSI layer: 7, application

- `cloudflare-network-layers` §Network Layers
  > 7 Application layer … HTTP, DNS
- `microsoft-traffic-manager` §How Traffic Manager works
  > Traffic Manager works at the DNS level which is at the Application layer (Layer-7).
- Note: Two different vendors each say it.
- Note: Currency. Checked 2026-12-25: cloudflare-network-layers, microsoft-traffic-manager are current (see The sources).

### units[0].practice[0].options[0] (question "root-referral") — ✅

Claim: Option: An error: no such name. Feedback: Not quite. The root server doesn’t hold techconcepts.app, but that isn’t an error. It refers the resolver to the .app servers. (not the answer)

- `rfc-1034` §4.3.1
  > A referral to name servers which have zones which are closer ancestors to the name than the server
  > sending the reply.
- `rfc-1034` §4.3.2
  > If a match would take us out of the authoritative data, we have a referral.
- `rfc-9499` §4
  > A type of response in which a server, signaling that it is not (completely) authoritative for an
  > answer, provides the querying resolver with an alternative place to send its query.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: Marked wrong, correctly: a root server holding the .app delegation answers with a referral.
- Note: Currency. Checked 2026-12-25: rfc-1034, rfc-9499 are current (see The sources).

### units[0].practice[0].options[1] (question "root-referral") — ✅

Claim: Option: A referral to the servers for .app. Feedback: Right. A referral names the servers to ask next. (the answer)

- `rfc-1034` §4.3.1
  > A referral to name servers which have zones which are closer ancestors to the name than the server
  > sending the reply.
- `rfc-1034` §4.3.2
  > Copy the NS RRs for the subzone into the authority section of the reply. Put whatever addresses are
  > available into the additional section
- `rfc-9499` §4
  > A type of response in which a server, signaling that it is not (completely) authoritative for an
  > answer, provides the querying resolver with an alternative place to send its query.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: Marked right, correctly.
- Note: Currency. Checked 2026-12-25: rfc-1034, rfc-9499 are current (see The sources).

### units[0].practice[0].options[2] (question "root-referral") — ✅

Claim: Option: The website itself. Feedback: Not quite. No DNS server has the website. They hold records about names, such as a name’s IP address. (not the answer)

- `rfc-1034` §3.6
  > The set of resource information associated with a particular name is composed of separate resource
  > records (RRs).
- `rfc-1035` §3.2.2
  > A 1 a host address
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave; RFC 1035 (Internet Standard, STD 13) defines the DNS record types and formats named here, and its transport and port.
- Note: Marked wrong, correctly. One machine can run both a DNS server and a web server, but DNS itself carries only records.
- Note: Currency. Checked 2026-12-25: rfc-1034, rfc-1035 are current (see The sources).

### units[0].practice[1].options[0] (question "cached") — ✅

Claim: Option: The answer is still in a cache, until its TTL runs out. Feedback: Yes. The laptop and the resolver both cached it, with a TTL of 5 minutes. (the answer)

- `rfc-1034` §5.1
  > A very important goal of the resolver is to eliminate network delay and name server load from most
  > requests by answering them from its cache of prior results.
- `rfc-1034` §5.3.3
  > See if the answer is in local information, and if so return it to the client.
- `rfc-9499` §6
  > In general, a recursive resolver is expected to cache the answers it receives
- `microsoft-ipconfig` §Parameters
  > Displays the contents of the DNS client resolver cache, which includes both entries preloaded from
  > the local Hosts file and any recently obtained resource records for name queries resolved by the
  > computer.
- `rfc-8767` §4
  > a 32-bit unsigned integer number of seconds that specifies the duration that the resource record MAY
  > be cached before the source of the information MUST again be consulted.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave; RFC 8767 §4 holds the amended definition of the TTL.
- Note: Marked right, correctly. One minute is inside the example’s TTL of 300 seconds.
- Note: Currency. Checked 2026-12-25: rfc-1034, rfc-9499, microsoft-ipconfig, rfc-8767 are current (see The sources).

### units[0].practice[1].options[1] (question "cached") — ✅

Claim: Option: The root server remembers you. Feedback: Not quite. The root isn’t asked again at all. The answer comes from a cache. (not the answer)

- `rfc-1034` §5.3.3
  > See if the answer is in local information, and if so return it to the client.
- `rfc-1034` §5.3.1
  > can centralize the cache for a whole local network or organization.
- Note: Defining standards. RFC 1034 (Internet Standard, STD 13) defines the concepts of DNS: its name space, zones, records and TTL, and how servers and resolvers behave.
- Note: Marked wrong, correctly: a cached answer is returned before any server is chosen.
- Note: Currency. Checked 2026-12-25: rfc-1034 is current (see The sources).

### units[0].practice[1].options[2] (question "cached") — ✅

Claim: Option: Each name can only be looked up once. Feedback: Not quite. Names are looked up again whenever the cached answer runs out. (not the answer)

- `rfc-1035` §3.2.1
  > specifies the time interval that the resource record may be cached before the source of the
  > information should again be consulted.
- `rfc-8767` §4
  > a 32-bit unsigned integer number of seconds that specifies the duration that the resource record MAY
  > be cached before the source of the information MUST again be consulted.
- Note: Defining standards. RFC 1035 (Internet Standard, STD 13) defines the DNS record types and formats named here, and its transport and port; RFC 8767 §4 holds the amended definition of the TTL.
- Note: Marked wrong, correctly. Exactly put, the name is looked up again the next time someone asks after the cached answer has expired.
- Note: Currency. Checked 2026-12-25: rfc-1035, rfc-8767 are current (see The sources).

## The traced, example and unbacked items

- `title` (unbacked): ✅
- `units[0].name` (unbacked): ✅
- `backing (the lesson's subtitle and summary)` (traced): ✅
- `units[0].backing (the unit's full name and purpose)` (traced): ✅
- `units[0].scene.backing (the scene)` (traced): ✅ All the addresses are RFC 5737 or RFC 1918 example addresses.
- `units[0].overview.hookBacking (the Overview hook)` (traced): ✅
- `units[0].overview.backing (the Overview description)` (traced): ✅
- `units[0].overview.facts[0] (Overview fact "Used for")` (traced): ✅
- `units[0].overview.facts[1] (Overview fact "Port")` (traced): ✅
- `units[0].overview.facts[2] (Overview fact "Who asks")` (traced): ✅
- `units[0].overview.facts[3] (Overview fact "Answers kept")` (traced): ✅
- `units[0].overview.facts[4] (Overview fact "OSI layer")` (traced): ✅
- `units[0].overview.facts[5] (Overview fact "This example")` (example): ✅ An example name, labelled as this example.
- `units[0].steps[0] (step "recursive-query")` (traced): ✅
- `units[0].steps[0].facts[0] (step "recursive-query", fact "From")` (traced): ✅ Port 50611 is an example value.
- `units[0].steps[0].facts[1] (step "recursive-query", fact "To")` (traced): ✅
- `units[0].steps[0].facts[2] (step "recursive-query", fact "Asks for")` (traced): ✅
- `units[0].steps[0].facts[3] (step "recursive-query", fact "Kind")` (traced): ✅
- `units[0].steps[0].events[0] (event "m1")` (traced): ✅
- `units[0].steps[1] (step "root-referral")` (traced): ✅ .com and .org are only further instances of the endings that term-root covers. "Nothing cached for this name" is true of this run, where the overview says nothing has been kept yet.
- `units[0].steps[1].facts[0] (step "root-referral", fact "Asks")` (traced): ✅
- `units[0].steps[1].facts[1] (step "root-referral", fact "Answer")` (traced): ✅
- `units[0].steps[1].facts[2] (step "root-referral", fact "Endings like .app")` (traced): ✅
- `units[0].steps[1].facts[3] (step "root-referral", fact "Kept for")` (traced): ✅
- `units[0].steps[1].events[0] (event "m2")` (traced): ✅
- `units[0].steps[1].events[1] (event "m3")` (traced): ✅
- `units[0].steps[1].events[2] (event "learned-1")` (traced): ✅
- `units[0].steps[2] (step "tld-referral")` (traced): ✅
- `units[0].steps[2].facts[0] (step "tld-referral", fact "Asks")` (traced): ✅
- `units[0].steps[2].facts[1] (step "tld-referral", fact "Answer")` (traced): ✅
- `units[0].steps[2].facts[2] (step "tld-referral", fact "That server is")` (traced): ✅
- `units[0].steps[2].facts[3] (step "tld-referral", fact "Kept for")` (example): ✅ An example value for the .app server’s referral; it states no rule.
- `units[0].steps[2].events[0] (event "m4")` (traced): ✅
- `units[0].steps[2].events[1] (event "m5")` (traced): ✅
- `units[0].steps[2].events[2] (event "learned-2")` (traced): ✅ The one-day figure is the example value of the same step.
- `units[0].steps[3] (step "authoritative-answer")` (traced): ✅
- `units[0].steps[3].facts[0] (step "authoritative-answer", fact "Asks")` (example): ✅
- `units[0].steps[3].facts[1] (step "authoritative-answer", fact "Answer")` (traced): ✅
- `units[0].steps[3].facts[2] (step "authoritative-answer", fact "TTL")` (traced): ✅
- `units[0].steps[3].facts[3] (step "authoritative-answer", fact "Other types")` (traced): ✅
- `units[0].steps[3].events[0] (event "m6")` (traced): ✅
- `units[0].steps[3].events[1] (event "m7")` (traced): ✅
- `units[0].steps[3].events[2] (event "learned-3")` (traced): ✅
- `units[0].steps[4] (step "response-and-caching")` (traced): ✅
- `units[0].steps[4].facts[0] (step "response-and-caching", fact "Answer to the laptop")` (traced): ✅
- `units[0].steps[4].facts[1] (step "response-and-caching", fact "Queries this time")` (traced): ✅
- `units[0].steps[4].facts[2] (step "response-and-caching", fact "Next time")` (traced): ✅ Holds for the laptop, whose own cache answers.
- `units[0].steps[4].facts[3] (step "response-and-caching", fact "Took")` (traced): ✅ An example time that agrees with the log, inside the range fact-used gives.
- `units[0].steps[4].events[0] (event "m8")` (traced): ✅
- `units[0].practice[0].prompt (question "root-referral")` (unbacked): ✅ True premise: the root holds only the delegations of endings.
- `units[0].practice[1].prompt (question "cached")` (unbacked): ✅ True premise: one minute is inside the five-minute TTL.

Each traced item was read against the Learn parts its Traces line names. Sample addresses, client ports and log times are example data.

## The sources

- `cloudflare-network-layers`: current. live; the page says it was last updated on 12 October 2026. Checked 2026-12-25.
- `iana-ports`: current. the live registry (XML form), updated 2026-12-24. Checked 2026-12-25.
- `iana-root-db-app`: current. live; the delegation is active. Checked 2026-12-25.
- `iana-root-servers`: current. live. Checked 2026-12-25.
- `iana-root-zone`: current. live. Checked 2026-12-25.
- `iana-root-zone-file`: current. live; serial 2026122501. Checked 2026-12-25.
- `icann-rssac-faq`: current. live on ICANN’s own site. Checked 2026-12-25.
- `microsoft-365-add-domain`: current. live; updated 15 December 2026. Checked 2026-12-25.
- `microsoft-ipconfig`: current. live; applies to Windows 11 and Windows Server 2025. Checked 2026-12-25.
- `microsoft-traffic-manager`: current. live; updated 31 July 2026. Checked 2026-12-25.
- `rfc-1034`: current. Internet Standard, not obsoleted. Of its updates, RFC 2181, 8020, 8482, 8767 and 9471 were looked at; none changes a claim here. Checked 2026-12-25.
- `rfc-1035`: current. Internet Standard, not obsoleted. Of its updates, RFC 2181 and 8767 (the TTL), 7766, 8482, 8490 and 9619 were looked at; none changes a claim here. Checked 2026-12-25.
- `rfc-2132`: current. Draft Standard, not obsoleted; its updates do not touch the domain name server option. Checked 2026-12-25.
- `rfc-3596`: current. Internet Standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-3833`: current. Informational, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-4033`: current. Proposed Standard, not obsoleted; updated by RFC 6014 and 6840, which do not change the claims. Checked 2026-12-25.
- `rfc-5452`: current. Proposed Standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-5625`: current. Best Current Practice, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-7720`: current. Best Current Practice, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-7766`: current. Proposed Standard, not obsoleted; updated by RFC 8490 and 9103, which do not change the claims. Checked 2026-12-25.
- `rfc-7858`: current. Proposed Standard, not obsoleted; updated by RFC 8310, which keeps the port. Checked 2026-12-25.
- `rfc-791`: current. Internet Standard, not obsoleted; its updates do not touch §2.3 on addresses. Checked 2026-12-25.
- `rfc-8305`: current. Proposed Standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-8484`: current. Proposed Standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-8555`: current. Proposed Standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-8767`: current. Proposed Standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-8806`: current. Informational, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9076`: current. Informational, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9156`: current. Proposed Standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9499`: current. Best Current Practice, not obsoleted, no updates. Checked 2026-12-25.

RFC status was read from the RFC Editor’s own record of each RFC.

## The limit overrides

None.
