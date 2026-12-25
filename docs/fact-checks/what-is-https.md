```json fact-check
{
  "slug": "what-is-https",
  "hash": "c274932ce856359435848f0a575a7ef33207645a06a86b99cb0c4d82fc6aaa1c",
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
    "units[0].overview.facts[2] (Overview fact \"Is\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Proves the site with\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "✅",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "✅",
    "units[0].steps[0] (step \"client-request\")": "✅",
    "units[0].steps[0].facts[0] (step \"client-request\", fact \"URL\")": "✅",
    "units[0].steps[0].facts[1] (step \"client-request\", fact \"Scheme\")": "✅",
    "units[0].steps[0].facts[2] (step \"client-request\", fact \"Before the page\")": "✅",
    "units[0].steps[0].facts[3] (step \"client-request\", fact \"HSTS\")": "✅",
    "units[0].steps[1] (step \"dns-resolution\")": "✅",
    "units[0].steps[1].facts[0] (step \"dns-resolution\", fact \"Asks\")": "✅",
    "units[0].steps[1].facts[1] (step \"dns-resolution\", fact \"Answer\")": "✅",
    "units[0].steps[1].facts[2] (step \"dns-resolution\", fact \"Encrypted?\")": "✅",
    "units[0].steps[1].facts[3] (step \"dns-resolution\", fact \"To hide it\")": "✅",
    "units[0].steps[1].events[0] (event \"m1\")": "✅",
    "units[0].steps[1].events[1] (event \"m2\")": "✅",
    "units[0].steps[1].events[2] (event \"seen-1\")": "✅",
    "units[0].steps[2] (step \"tcp-connection\")": "✅",
    "units[0].steps[2].facts[0] (step \"tcp-connection\", fact \"From\")": "✅",
    "units[0].steps[2].facts[1] (step \"tcp-connection\", fact \"To\")": "✅",
    "units[0].steps[2].facts[2] (step \"tcp-connection\", fact \"Messages\")": "✅",
    "units[0].steps[2].facts[3] (step \"tcp-connection\", fact \"Encrypted?\")": "✅",
    "units[0].steps[2].events[0] (event \"m3\")": "✅",
    "units[0].steps[2].events[1] (event \"m4\")": "✅",
    "units[0].steps[2].events[2] (event \"m5\")": "✅",
    "units[0].steps[2].events[3] (event \"seen-2\")": "✅",
    "units[0].steps[3] (step \"tls-handshake\")": "✅",
    "units[0].steps[3].facts[0] (step \"tls-handshake\", fact \"Version\")": "✅",
    "units[0].steps[3].facts[1] (step \"tls-handshake\", fact \"Certificate for\")": "✅",
    "units[0].steps[3].facts[2] (step \"tls-handshake\", fact \"Shared key made by\")": "✅",
    "units[0].steps[3].facts[3] (step \"tls-handshake\", fact \"Costs\")": "✅",
    "units[0].steps[3].events[0] (event \"m6\")": "✅",
    "units[0].steps[3].events[1] (event \"seen-3\")": "✅",
    "units[0].steps[3].events[2] (event \"m7\")": "✅",
    "units[0].steps[3].events[3] (event \"m8\")": "✅",
    "units[0].steps[3].events[4] (event \"seen-4\")": "✅",
    "units[0].steps[4] (step \"encrypted-http-exchange\")": "✅",
    "units[0].steps[4].facts[0] (step \"encrypted-http-exchange\", fact \"Inside\")": "✅",
    "units[0].steps[4].facts[1] (step \"encrypted-http-exchange\", fact \"On the wire\")": "✅",
    "units[0].steps[4].facts[2] (step \"encrypted-http-exchange\", fact \"Cipher\")": "✅",
    "units[0].steps[4].facts[3] (step \"encrypted-http-exchange\", fact \"A watcher sees\")": "✅",
    "units[0].steps[4].events[0] (event \"m9\")": "✅",
    "units[0].steps[4].events[1] (event \"seen-5\")": "✅",
    "units[0].steps[4].events[2] (event \"m10\")": "✅",
    "units[0].steps[4].events[3] (event \"seen-6\")": "✅",
    "units[0].steps[5] (step \"secure-session\")": "✅",
    "units[0].steps[5].facts[0] (step \"secure-session\", fact \"Padlock means\")": "✅",
    "units[0].steps[5].facts[1] (step \"secure-session\", fact \"Doesn’t mean\")": "✅",
    "units[0].steps[5].facts[2] (step \"secure-session\", fact \"Next visit\")": "✅",
    "units[0].steps[5].facts[3] (step \"secure-session\", fact \"Certificates last\")": "✅",
    "units[0].steps[5].events[0] (event \"m11\")": "✅",
    "units[0].steps[5].events[1] (event \"m12\")": "✅",
    "units[0].steps[5].events[2] (event \"seen-7\")": "✅",
    "units[0].steps[5].events[3] (event \"m13\")": "✅",
    "units[0].steps[0].deep[0] (step \"client-request\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"dns-resolution\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"tcp-connection\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"tls-handshake\", Go deeper)": "⚠️",
    "units[0].steps[4].deep[0] (step \"encrypted-http-exchange\", Go deeper)": "✅",
    "units[0].steps[5].deep[0] (step \"secure-session\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.lead[1] (\"lead-2\")": "✅",
    "units[0].learn.terms[0] (\"term-https\")": "✅",
    "units[0].learn.terms[1] (\"term-port\")": "✅",
    "units[0].learn.terms[2] (\"term-handshake\")": "✅",
    "units[0].learn.terms[3] (\"term-cert\")": "✅",
    "units[0].learn.terms[4] (\"term-ca\")": "✅",
    "units[0].learn.terms[5] (\"term-key\")": "✅",
    "units[0].learn.terms[6] (\"term-encrypted\")": "✅",
    "units[0].learn.terms[7] (\"term-html\")": "✅",
    "units[0].learn.terms[8] (\"term-padlock\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.why[2] (\"why-3\")": "✅",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "⚠️",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-port\")": "✅",
    "units[0].learn.facts[1] (\"fact-is\")": "✅",
    "units[0].learn.facts[2] (\"fact-certs\")": "✅",
    "units[0].learn.facts[3] (\"fact-watch\")": "✅",
    "units[0].learn.facts[4] (\"fact-defined\")": "✅",
    "units[0].learn.facts[5] (\"fact-used\")": "✅",
    "units[0].learn.facts[6] (\"fact-osi\")": "✅",
    "units[0].learn.facts[7] (\"fact-dns\")": "✅",
    "units[0].learn.facts[8] (\"fact-dns-plain\")": "✅",
    "units[0].learn.facts[9] (\"fact-tcp\")": "✅",
    "units[0].learn.facts[10] (\"fact-rides\")": "⚠️",
    "units[0].learn.facts[11] (\"fact-tls\")": "✅",
    "units[0].learn.facts[12] (\"fact-kx\")": "✅",
    "units[0].learn.facts[13] (\"fact-inside\")": "✅",
    "units[0].learn.facts[14] (\"fact-type\")": "✅",
    "units[0].learn.facts[15] (\"fact-files\")": "✅",
    "units[0].learn.facts[16] (\"fact-records\")": "✅",
    "units[0].learn.facts[17] (\"fact-drawing\")": "✅",
    "units[0].learn.facts[18] (\"fact-ticket\")": "✅",
    "units[0].learn.facts[19] (\"fact-validity\")": "✅",
    "units[0].learn.facts[20] (\"fact-honest\")": "✅",
    "units[0].practice[0].options[0] (question \"cafe-wifi\")": "✅",
    "units[0].practice[0].options[1] (question \"cafe-wifi\")": "✅",
    "units[0].practice[0].options[2] (question \"cafe-wifi\")": "✅",
    "units[0].practice[1].options[0] (question \"padlock\")": "✅",
    "units[0].practice[1].options[1] (question \"padlock\")": "✅",
    "units[0].practice[1].options[2] (question \"padlock\")": "✅",
    "units[0].practice[0].prompt (question \"cafe-wifi\")": "✅",
    "units[0].practice[1].prompt (question \"padlock\")": "✅"
  },
  "sources": [
    {
      "id": "cloudflare-cert-validity",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-dns-encryption",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-lb-proxy-modes",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-mixed-content",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-pqc-support",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-chrome-always-secure",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-chrome-secure",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-media-types",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-ports",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "letsencrypt-faq",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "letsencrypt-how",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-app-gateway",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-edge-https-first",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-edge-secure",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-10024",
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
      "id": "rfc-5280",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6066",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6797",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7748",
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
      "id": "rfc-8404",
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
      "id": "rfc-9000",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9001",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9065",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9076",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9110",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9111",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9112",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9114",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9293",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9308",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9499",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9525",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9846",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9849",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "whatwg-fetch",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "whatwg-html",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 198,
    "digest": "72e68b7612af99a5f4d62c9f5b128d827ac0c95fca2b8212fb864898727e5e8c",
    "files": {
      "microsoft-app-gateway": "4530c1b3270e7ccc7e10085f63be23791ee71d428cc3decac1a513c2c9bf4e6f",
      "cloudflare-lb-proxy-modes": "8dbc896bb7afb77b2556e0cd1251eec750fc156f9002781e34d0920f6d32618f",
      "microsoft-edge-https-first": "c029ee83a47e332b4035d73a48fead2a9d6fd3f22ab734cf56db62aaa76a965e",
      "google-chrome-always-secure": "89a896bd507ad5a4ccf7078f1de37c54e93f48878ea132d7db6166eb40542be4",
      "rfc-6797": "7cefa03f77547532580b7f877b4e6388bb66c20631b624667a0065c14ae3d364",
      "whatwg-fetch": "42df5bfd09d7878cd3e1f14201aebb0c7e0648f9ff537d57abca449a19fcc8da",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "rfc-1035": "d14ae809fc9b41bbcae26bb38c937c9515808b944f3252b00de9fe0e95f4fdfb",
      "rfc-9076": "72f6af2881db0300033c3ea7d02f37bf0cd3da09b747eda8b22b8032a4878bf0",
      "rfc-8484": "c2cb41fb72bf45935ba7372fef9d83478ed2ecc7f3749ea9a16b52b06ef0f343",
      "rfc-7858": "872e634c8d5ca4219a90147d356570e7d10046ad12d560e7d8b24f3aa340fdf0",
      "cloudflare-dns-encryption": "dea3086fbb805d6f554808549866c029a71a8076dc2a029fc80b85b60486915b",
      "rfc-9849": "56cf7f40c41b2566bfe9c3df18e73cd649b7c0e33690439a43582a65a3b3a0cc",
      "iana-ports": "7bc8490f009edb82b7bc40610cadcc5ad655f68882d27cfc1b8905de479ac4a8",
      "rfc-9114": "6b84555c88eeebcf5d2b2e1d9d7b58630abc97ab877b2cf62dee4cd635db34e4",
      "rfc-9308": "ebe07ab0c29b58548a43c81f7efdb455661d7282a7cc114c11023522e5142946",
      "rfc-9001": "3bbaecdf5afd278052a2c48348ce118c4ff8d0cf6b9915549858171b3f98a591",
      "rfc-8404": "0e8df89c19f0449a43342dbcb2dc555fcbfcc76a02ab4c00536d0c6cd5e4e00b",
      "rfc-9065": "42301c88685e0defdcdc062396b1eae292724c39d4fb8b70da838a94813bcea6",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-9846": "b1bee06a814f92ca4677c85b97519be53869b2bf8edc79ade955fb51c0402b17",
      "rfc-10024": "5efcfacef53549ec4ff57450dfec28085b34cf3f34d829c541c0ddbe19230dfe",
      "cloudflare-pqc-support": "af92168a71722c6e80e4e7239349db48ae70e13e1d4f7ac62c7f6fdec0e4784a",
      "rfc-6066": "6a33cceaa5e1b6518923d9d04ffaa738bad0417806b3c94a995484e140f5cbc0",
      "rfc-9112": "e4f426bac6206b67fdf9e0da826154f70588db2133a0a86b15cde4ff725d8937",
      "cloudflare-mixed-content": "bca2ae950148bfc619603e7b161b48ea58c6f277ec178cc42519bf26bae7d744",
      "microsoft-edge-secure": "30667d2dd3c92fc21e83a0d9f4675a123332e8a277677d281c1cbd11af9d9c87",
      "rfc-5280": "a2f2628c0a83b873fc4786abd921f9b2c02395954b655d190bf16b831633345d",
      "rfc-9525": "ed8116c2435376dffe37ec2ca688c3a8515e36820852b29e0b6cdfbe92abd2c5",
      "rfc-8555": "a40983bbf91f2bd3a976d1c16520aa4418c02ba6d6f1ddcaf772881f823b2497",
      "rfc-7748": "279ca0ecc5e92e2962e27b846986aeb74729d9dd34bd4a04a362f80dcb596ad3",
      "whatwg-html": "6a62acd82e18b4f95a7a3635563b93d8dee2580c664f1a1bbd9b1d1dabca980a",
      "google-chrome-secure": "246721dae47038f0b93b70b120179964b679b4e3f1baa9714e7dbc26ee2eb791",
      "letsencrypt-how": "22866aa83d2db17cd86c3ba9acc219b0ec83a5a82f5dd9f931ec4dff9a9a5557",
      "rfc-1034": "d6b10a71441df879cc2817d23f2dad120c8a5f87e74eba1e4ed4b743a76a891a",
      "rfc-9499": "270b62df854911dddd246f6c081952106897983a5e02dfe8b3819d72843d9ab1",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "rfc-9000": "f88aae47f8b18e102024916e975e919201d8dde689cba79b01079eaedd402e22",
      "iana-media-types": "ee8859a90d9154dfd3bd5eadfa7db8980fe594afaa393db9fc1933fc02d5ba79",
      "rfc-9111": "aeb52adb3279d5f23dae34f68af11bd5cef0a0aff7ffcd014c9ca93c5302cf3e",
      "cloudflare-cert-validity": "e1a793a5e2c42c13927f544dfb75712b13020c2011c9dc8ad38604f3e7740d02",
      "letsencrypt-faq": "62e8ad20c190b0b98e2a28896883cb706538966d6f30f0ee5760b85ce5c9bf05"
    }
  },
  "items": {
    "title": "440b98121c21b7d938d28f809a2120507daf37e3d8c8eb0bc42ff1f0a07d783f",
    "units[0].name": "58c9b60692d51f3e5e2ec5654d3df7851b8e9f0fa4d1e2e031aea0bedc55d90b",
    "units[0].osi": "01f62c28148a5e3d4883950c1312ab3cad06e82af399e4aeee80b8273592c10b",
    "backing (the lesson's subtitle and summary)": "286141db9140e5f906c2c1f9bcad565dfd8fede19aa9f36d24fcde773e836b05",
    "units[0].backing (the unit's full name and purpose)": "3e8b5db786f5b7368b44fe3b1ef69a4c204d7bedd0d633ee816457de9dafc158",
    "units[0].scene.backing (the scene)": "e37360cbc0ab23d23e0ae724940edf906f6e7525eb4d34ec07f32476110d27f4",
    "units[0].overview.hookBacking (the Overview hook)": "d79a6983c719811e2871f082de880bba8366170002e165f025189e6feffb45fe",
    "units[0].overview.backing (the Overview description)": "ebdb11f95efc288571c290afd7697a00538a3413502dc1fca0e557fd361cffbd",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "fad05f4c653b7ae6da7306914a82916d4d25d3b3435521b79dd91ee23eb5679f",
    "units[0].overview.facts[1] (Overview fact \"Port\")": "2ccf7f1c1fc0ffa5b0b8d7a1b3fd3820202e646074725209f83b2eaff3c9019c",
    "units[0].overview.facts[2] (Overview fact \"Is\")": "451ad022dc247e717033194e3f6b910d7b12479f6dccd802cd160b7b4bfe27df",
    "units[0].overview.facts[3] (Overview fact \"Proves the site with\")": "948fa8135a7aeedc271b59fead34ca5c5047e1dad9b55320bed3eb064486a250",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "33728f08a7c17d7e8aa226ec05570ccda2c731484659b99d2c5c6741af4efdf4",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "a2982d7d0d08dcac52a63d87e8db7e60308a758e056566afb8bc3967a7e969c2",
    "units[0].steps[0] (step \"client-request\")": "e05faa819917c77f4b0a50047a3fca5f38809530f8a1254d336b880a8e8f7554",
    "units[0].steps[0].facts[0] (step \"client-request\", fact \"URL\")": "269ab78053465b1f666a7fe7c9c5c196ea74fb8c03240a7cbb3ae8120375fefc",
    "units[0].steps[0].facts[1] (step \"client-request\", fact \"Scheme\")": "5c9d717d893342cea485ca69bbc85ebc6190e4b69da5918666df94a702bd03a5",
    "units[0].steps[0].facts[2] (step \"client-request\", fact \"Before the page\")": "5c9dd871669b4062f860a633c8b11fccdd5960a7f5ca892c033dfe53c83ef524",
    "units[0].steps[0].facts[3] (step \"client-request\", fact \"HSTS\")": "daaa18e9e031ef34ce0d6639d601404578f1f6943a0e149fd26bec210e2ba021",
    "units[0].steps[1] (step \"dns-resolution\")": "34a072f3846e0428c75b3d6dc33103635f32be1e255f19be738c524b9419fcb6",
    "units[0].steps[1].facts[0] (step \"dns-resolution\", fact \"Asks\")": "5d4ebc0953ab95bc3364e9b5660fbf8e92ea71351aee472068ddf6e1641547aa",
    "units[0].steps[1].facts[1] (step \"dns-resolution\", fact \"Answer\")": "8c6c09cbc5a2a1d3d065bd66160784fb45bf7faff99f19d94b46a19f26d6c9b1",
    "units[0].steps[1].facts[2] (step \"dns-resolution\", fact \"Encrypted?\")": "4c02e45be5afd20f421e9f8250981b19a81e5bd89246f1e070207863830e236f",
    "units[0].steps[1].facts[3] (step \"dns-resolution\", fact \"To hide it\")": "61973b607680fe232296c1ef2b8a740dd8e288f69efd29358f400ff639ba6c8b",
    "units[0].steps[1].events[0] (event \"m1\")": "2dd4542aea88c61661b59cbeddf5284f3c89c61e5475612585b4c3761faf5185",
    "units[0].steps[1].events[1] (event \"m2\")": "b0aee425111d7759bde0d2d8de04759f3f6466a1408f4ae0569183bf5974bc5d",
    "units[0].steps[1].events[2] (event \"seen-1\")": "d7180535248a99f624314e134859fad9ce75c94538c7869c4b878a897a0b6c24",
    "units[0].steps[2] (step \"tcp-connection\")": "74211375640de79750a9dd8e927cd4aec06486a813c67c92ba3b8405aae34c19",
    "units[0].steps[2].facts[0] (step \"tcp-connection\", fact \"From\")": "9d035dfb266c1b42fdee91d9b32f9127558b21be2b99d4a99dbd0cd27cc19b84",
    "units[0].steps[2].facts[1] (step \"tcp-connection\", fact \"To\")": "4768682c070ea25631c3a61bccf3c8738f7bfe73fcf5ba437e1d2604f6c828a9",
    "units[0].steps[2].facts[2] (step \"tcp-connection\", fact \"Messages\")": "76d9c2e2b76012e2d4c3f318dfbec9dfa34cc46caa54b9ee8b6bb18bd88654fd",
    "units[0].steps[2].facts[3] (step \"tcp-connection\", fact \"Encrypted?\")": "5ba17e272166d4ccc6641a8783c52d0449537402f756f789da8901c9bb318f5b",
    "units[0].steps[2].events[0] (event \"m3\")": "0c29c88e687487ccf6b36342f78865b03e5acd46a783064c645acf0a26b5594d",
    "units[0].steps[2].events[1] (event \"m4\")": "40a62e828f521c79a3426756d26fafa441302586ffc422d95b3584e9252bf35f",
    "units[0].steps[2].events[2] (event \"m5\")": "01acb6ad1f0e348993b455a21b62e7bef3c8733c746dfe32835a7467ceebe120",
    "units[0].steps[2].events[3] (event \"seen-2\")": "f3a13c238f243b36f6adb901291e849f62fdbd6fcf5ab694c9ec9277517f59c8",
    "units[0].steps[3] (step \"tls-handshake\")": "5fb7a789a0bb0b54cbbbc3e13acccb5f3fd778b669869b125df41b505a35eb94",
    "units[0].steps[3].facts[0] (step \"tls-handshake\", fact \"Version\")": "7fa5be9cb6e42bcb9d7148616c3a22ebce08e5a72edac3c648702a5bacb3110a",
    "units[0].steps[3].facts[1] (step \"tls-handshake\", fact \"Certificate for\")": "f53410c0f381632faa07b298a6b9a8edfac53308bc65d7e82d7700ac966b2370",
    "units[0].steps[3].facts[2] (step \"tls-handshake\", fact \"Shared key made by\")": "5587361cef8956402527676a105bb37005a309e42b9f352ff5ab66b34c204ddf",
    "units[0].steps[3].facts[3] (step \"tls-handshake\", fact \"Costs\")": "76925986e960300a98feb733bac20f0bb05066f5ddb4db1936beb1d786b2198f",
    "units[0].steps[3].events[0] (event \"m6\")": "736b9278da40fd49c726ff39598cb96e47d2a3d6a3ad136804ae72344dd7ab60",
    "units[0].steps[3].events[1] (event \"seen-3\")": "dacdb7c3d384dea98c1e76ca9dc500bea4e343d8aad283d10dba6c134b1bbc1a",
    "units[0].steps[3].events[2] (event \"m7\")": "e69c51798e588b3b3ad9354321c7a37bcaef721aec8891b8c6b31d7db26ac686",
    "units[0].steps[3].events[3] (event \"m8\")": "cfe6871aa7d83076915cb2331bf69959a46cf886678103edba4699331baad77c",
    "units[0].steps[3].events[4] (event \"seen-4\")": "67ab0f32d164f47f4a76c538fc1a135f24d48f661e548d71707ec1ff35b8d31a",
    "units[0].steps[4] (step \"encrypted-http-exchange\")": "c2deccb672ccd4b08de15fb49968606fb2a7d62a3fb059c9ef9cae6a8cd8eed6",
    "units[0].steps[4].facts[0] (step \"encrypted-http-exchange\", fact \"Inside\")": "b55c904a9529fd84ea578ad6eccb85c0fda9d872cf5a8f1c35f2f3039deac542",
    "units[0].steps[4].facts[1] (step \"encrypted-http-exchange\", fact \"On the wire\")": "69908ba4e68e7e8749d989abdd40b20e45cd6c11978c388459bec7b5590a076c",
    "units[0].steps[4].facts[2] (step \"encrypted-http-exchange\", fact \"Cipher\")": "88b53b42673660776a1a0f26b9174bef3b9f711ac038dbe312427830f0d3579c",
    "units[0].steps[4].facts[3] (step \"encrypted-http-exchange\", fact \"A watcher sees\")": "6b41cb5c7e011ca00d4bcedb7d4660694923c2d3b54033ef1b04485a47de4d30",
    "units[0].steps[4].events[0] (event \"m9\")": "fe1c6fa94b316ad760789dfef4f2b85169ee5aabe440737c68e0859a2459564f",
    "units[0].steps[4].events[1] (event \"seen-5\")": "1dcf1d25f733fc5f2e925e5426220d41a2aaad5f4f466bd5ddc7a7f23f8e11d5",
    "units[0].steps[4].events[2] (event \"m10\")": "b158b9b5fe4ef1b95e415267966888e3ddeb4286f4269f708af6f2d8a6637bd3",
    "units[0].steps[4].events[3] (event \"seen-6\")": "7ff1bb0d6eff744eaf4762a622954441e0f8f339b6bd8a2eaa4c00fcb9d746cb",
    "units[0].steps[5] (step \"secure-session\")": "50e6c9c8ea6751932abcb460dfa883dcaca433548fef05ca951745c831126601",
    "units[0].steps[5].facts[0] (step \"secure-session\", fact \"Padlock means\")": "fd9ef2a2559b34b3a66e75d6719f03a64920ade3ca99ef9c30cce25e15792198",
    "units[0].steps[5].facts[1] (step \"secure-session\", fact \"Doesn’t mean\")": "ab71e27a4e4b47433fdd189872f96761f981bb14c119ebb258ac25d6c81c01de",
    "units[0].steps[5].facts[2] (step \"secure-session\", fact \"Next visit\")": "7c1d9c8fbc0c687de059fe6d66d8a3255ab728a1119d381a383f06b0b7a4108e",
    "units[0].steps[5].facts[3] (step \"secure-session\", fact \"Certificates last\")": "b67ec0e1af9984b4b2b8b5856cb85997cfd166d7087d848d90013f98817d73ba",
    "units[0].steps[5].events[0] (event \"m11\")": "14dc00f996677b9a1145f63ab7182a558a881e5482ffc3d6b251b78f9c5df226",
    "units[0].steps[5].events[1] (event \"m12\")": "67f5d478f7226ae9ce610e07c4155d67c1a53a3d7e5c14c3fe8f753d111c1e21",
    "units[0].steps[5].events[2] (event \"seen-7\")": "2108b2bff218170faae533a123e38c014a80ab379fe8730693c6ae891cbff5a1",
    "units[0].steps[5].events[3] (event \"m13\")": "224a313fd4f3cf30e22219c78399aa4cf5df46a0c3cf28c9a258b54b3c284ace",
    "units[0].steps[0].deep[0] (step \"client-request\", Go deeper)": "c40861084dbae013c47e0908d4d943bf9551ec1f19633b4bf5fe974c46b403a9",
    "units[0].steps[1].deep[0] (step \"dns-resolution\", Go deeper)": "4d3d20035752f4e5ecf20a552ba11223a7456992199c5e2e08c729fa0f2e1a1c",
    "units[0].steps[2].deep[0] (step \"tcp-connection\", Go deeper)": "0a22ef74eb91b36a3c368b3e857270e363456000dcef3fd107b756197bf4fef1",
    "units[0].steps[3].deep[0] (step \"tls-handshake\", Go deeper)": "223f9748241f0f9a827a7d5c80507fab00d28fc387056b4512558a87476523a8",
    "units[0].steps[4].deep[0] (step \"encrypted-http-exchange\", Go deeper)": "8d46f16061278b28a87d0c1bfc8229c81dcd0a05536fae14c19ee22afdd8144a",
    "units[0].steps[5].deep[0] (step \"secure-session\", Go deeper)": "43c2ea978c3c66f31ae9c50de3816cb1699a4536144bcb45080579415fa514e8",
    "units[0].learn.lead[0] (\"lead-1\")": "0a78a6642349508c72f2ae7d82b4a0e260eaec665681fae3c2aee78ee4da5b86",
    "units[0].learn.lead[1] (\"lead-2\")": "b29109f5db37647a273c1728dbea89127ac89d84ba3b1d1fad986e229e0b1fdc",
    "units[0].learn.terms[0] (\"term-https\")": "5964490d75be5f4058ce34750c0fee2e3f2c35ea3755469fc709547ead270d16",
    "units[0].learn.terms[1] (\"term-port\")": "0c04d030c0463ea0be9c223873e6fe887a985765709ea17cd6b58ebfb296c035",
    "units[0].learn.terms[2] (\"term-handshake\")": "960926da72c70a0ee845f74b66445042fcdc11961b72c3f5ee190f04f12abd17",
    "units[0].learn.terms[3] (\"term-cert\")": "d64bfb53f63259632195bde014e7fd232a0a77fc3ad342598bc32ee0b1997fce",
    "units[0].learn.terms[4] (\"term-ca\")": "653796f14de17cd12c296a910772aaf7ff89db2976361be40f59cbac2ee6c310",
    "units[0].learn.terms[5] (\"term-key\")": "8ef95d47f6d2cf9f6f325a068309309e00ff64f26dd3150a80cb5588503e27d6",
    "units[0].learn.terms[6] (\"term-encrypted\")": "ae64023ada2ac5e457161b1e833c0cf00f8ef290d5e6289944368a623659bbbe",
    "units[0].learn.terms[7] (\"term-html\")": "4ff8c3fd8d12af83eebe688f7707d4d6adf7d7ccb86db04f635840f96241ff60",
    "units[0].learn.terms[8] (\"term-padlock\")": "31a68ee7d5615f181cbc3332ca4960689692bbc462ee8a931a462b26129e620d",
    "units[0].learn.pattern (\"pattern\")": "58edd4fd759b782507c7e4f53e32a39c06726432891cf7a42743169a55483bae",
    "units[0].learn.why[0] (\"why-1\")": "ba73c7cf246b5dbd9041494e76a33cf36cf52339cb9be7a5f56cd50f5b6e8d5e",
    "units[0].learn.why[1] (\"why-2\")": "ead0de8b5649dc078f974c1b34de129264e02b0b5e671112f5332f3f7cf4770f",
    "units[0].learn.why[2] (\"why-3\")": "c51d544f45cc2cacc6d92f2d37f3e3cc9e09582e9bbf68c3a16da667990df754",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "ee410553e0236eb4fd911374607d8d882f3ba96532e5c935506ec6886fabb1c9",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "6686453b14cd55822dee5ad08f3d28b438d330d821d82e955fee97870402e26f",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "02b015790d2ca6fe3be70f0742423b5f4c036416da709ba80efc2349944e1606",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "ed74a84b04ee61973db15d6400efb946442a63d7b5673d4d6b9785d8ac64dcfb",
    "units[0].learn.facts[0] (\"fact-port\")": "bf0fbdf45d27f2ff31bf0dae1e03774dded5d6fa500d608885c493e085da7699",
    "units[0].learn.facts[1] (\"fact-is\")": "90da09d90a36b94adcc8b72a6b3390df9527c2354e7c30f3f8ee45530ef612c3",
    "units[0].learn.facts[2] (\"fact-certs\")": "e09b861dbab7cea728517320d3e549c7a83c162fb4ec2cd6986cbbd9e0cfe031",
    "units[0].learn.facts[3] (\"fact-watch\")": "b100d4edaf76fbb7761974640c073f8c9b08c82f9bb11d9f72ec0889ca7bb544",
    "units[0].learn.facts[4] (\"fact-defined\")": "b7c8faa202b4b3f098547320aa35afd7f5d0ab8c9f1e8466ce82cd026ff23395",
    "units[0].learn.facts[5] (\"fact-used\")": "e84d4d55564c099782d9cc884777aafdd0dae8eab972e14ed7e3acf345a58385",
    "units[0].learn.facts[6] (\"fact-osi\")": "8122ade37b2e9758b2b9b4d850291c0bac4fb38fda57b79d128c5faa6d65a5b2",
    "units[0].learn.facts[7] (\"fact-dns\")": "9c7a7ca83f18019e44d43b08a45e4ab46f5df497c083659981bfd509fac5b4f2",
    "units[0].learn.facts[8] (\"fact-dns-plain\")": "7c0d0a7c7b0b56fdb6c97450c63d06c51f9bb0b93490cd4637cab814f1a9de71",
    "units[0].learn.facts[9] (\"fact-tcp\")": "3a6fbc61dfd0c72c6b08f4693f9426e916676d884d2f5ef697452f42831977e7",
    "units[0].learn.facts[10] (\"fact-rides\")": "243d1b7c92645fbdd0d800655820a7996eb45ab9d0fb5188c6e635259bb338da",
    "units[0].learn.facts[11] (\"fact-tls\")": "3c58556e3fa720dd20a9f9392f9b63af5725bf68e8d5775f1b3f5cd155f80b49",
    "units[0].learn.facts[12] (\"fact-kx\")": "596e13470b7adc0f1846e31059328f504f5efe1da2058e305309a900e9d77748",
    "units[0].learn.facts[13] (\"fact-inside\")": "4ef8841b95540373728e3fb13b31c221c502ecdea1c49ce1ced65cc1542e5f90",
    "units[0].learn.facts[14] (\"fact-type\")": "2d2dfe57a1a714d99f0a0f06c4774ca7998b3ddacff6a06c23412ce3f763d4f3",
    "units[0].learn.facts[15] (\"fact-files\")": "320fb9f006de93142809f0615877ad4ae67fbe0891fbcffbd37df4d6e919dec8",
    "units[0].learn.facts[16] (\"fact-records\")": "e85b0770298134bdc4cd9c15ccc52707062691266e4d9e62c5d745a1388848e0",
    "units[0].learn.facts[17] (\"fact-drawing\")": "78fd370ed4a5fdab7977e56d31eb8d970353a8417574a5d595f75c1850bd4515",
    "units[0].learn.facts[18] (\"fact-ticket\")": "5fd3606d6390ad70f8a0823e4d1fcf382d87bca55a0738f8f49fe2b628d63934",
    "units[0].learn.facts[19] (\"fact-validity\")": "4393b86c90a9a9acabbac9ed7f25fb68f89f7bf88a52cdf473292915dc2bd0dc",
    "units[0].learn.facts[20] (\"fact-honest\")": "4b16da420245e06e5a6bbbdf7f0749b59233129f8f28063a77d7eae1597bbd48",
    "units[0].practice[0].options[0] (question \"cafe-wifi\")": "ebea4abc365d8f426bb712906c2e1a6466a908e4747f4b18012881f0277a691d",
    "units[0].practice[0].options[1] (question \"cafe-wifi\")": "e02051f5ca29a9f341227754180db75b49bd60a15580bca3f7d5d00113a6ef6d",
    "units[0].practice[0].options[2] (question \"cafe-wifi\")": "647fb29be5b29daf2e01c2ebbe29e38a7bb18f6694493127e38800891325625f",
    "units[0].practice[1].options[0] (question \"padlock\")": "a36f7b860dfd5ed68aca59f365365cff6343373112994b2404f3b0e5eb0d2335",
    "units[0].practice[1].options[1] (question \"padlock\")": "9bf68dd84092b662480ef313f7c340677301272f1942074330b87bf0fac0ab38",
    "units[0].practice[1].options[2] (question \"padlock\")": "52d4efaedfd388d1a18e559c50672c1f9205176b545944269ab0380cdc412c3c",
    "units[0].practice[0].prompt (question \"cafe-wifi\")": "769a9172ead7a8c3c6d5f609e8e605556a959881d19ad9f191dff9bbb7e35817",
    "units[0].practice[1].prompt (question \"padlock\")": "0e57ec4d3cce569aacd574a500e85d6b21b79b2e51c4c06f2183f8435fc24f6f"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: what-is-https

## Claims

### units[0].osi — ✅

Text: layers: 7

- `microsoft-app-gateway` §What is Azure Application Gateway?
  > Application Gateway operates at the application layer (OSI layer 7)
- `cloudflare-lb-proxy-modes` §Layer 7 load balancing
  > Layer 7 load balancers direct traffic to specific endpoints based on information present
  > in each HTTP/HTTPS request
- Note: Microsoft places request routing on HTTP attributes at layer 7 and Cloudflare names HTTP/HTTPS as layer 7; two vendors, independent of each other. No cited or met source puts HTTPS at another single layer.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].steps[0].deep[0] (step "client-request", Go deeper) — ✅

Text: text: Some browsers upgrade http:// to https:// when they can, by default or as a setting. Many sites also send an HSTS header, which tells the browser to always use HTTPS for them, so a link to http:// is upgraded before anything is sent. The scheme https means port 443 unless the URL names another. Sites on the browser’s HSTS preload list are never contacted over plain HTTP at all.

- `microsoft-edge-https-first` §What is HTTPS-First Mode?
  > HTTPS-First Mode in Microsoft Edge automatically upgrades HTTP connections to HTTPS when
  > possible
- `microsoft-edge-https-first` §Manage HTTPS-First Mode in Microsoft Edge
  > Microsoft Edge has this feature enabled by default
- `google-chrome-always-secure` §Manage Advanced security settings
  > When you turn on Always use secure connections, Chrome upgrades URLs to use HTTPS and
  > displays a warning before you visit a site that doesn’t support it.
- `rfc-6797` §5.1
  > An HTTP host declares itself an HSTS Host by issuing to UAs an HSTS Policy, which is
  > represented by and conveyed via the Strict-Transport-Security HTTP response header field
  > over secure transport (e.g., TLS).
- `rfc-6797` §8.3
  > The UA MUST replace the URI scheme with "https" [RFC2818]
- `whatwg-fetch` §4.1
  > Set request’s current URL’s scheme to "https" if all of the following conditions are
  > true:
- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP
  > over TLS) is the default.
- `rfc-6797` §12.3
  > An HSTS pre-loaded list is a facility whereby web site administrators can have UAs
  > pre-configured with HSTS Policy for their site(s) by the UA vendor(s)
- `rfc-6797` §5.2
  > An HSTS Policy directs UAs to communicate with a Known HSTS Host only over secure
  > transport
- Note: RFC 6797 defines HSTS: the header, the policy and what a browser must do with an http link.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: “Many sites” is a loose everyday quantity; no source counts them. It leaves out that an HSTS policy lasts for a stated time.
- Note: The never in the last sentence is what the HSTS policy requires, and a preloaded browser holds that policy before its first visit.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].steps[1].deep[0] (step "dns-resolution", Go deeper) — ✅

Text: text: Normal DNS travels as plain UDP on port 53. Encrypted DNS hides the lookup too: DNS over HTTPS (DoH, port 443) or DNS over TLS (DoT, port 853), which many browsers and phones can switch on. The DNS lesson shows how the resolver finds the answer.

- `rfc-1035` §4.2.1
  > Messages sent using UDP user server port 53 (decimal).
- `rfc-9076` §1
  > Almost every activity on the Internet starts with a DNS query (and often several).
- `rfc-8484` §1
  > This document defines a specific protocol, DNS over HTTPS (DoH), for sending DNS
  > [RFC1035] queries and getting DNS responses over HTTP
- `rfc-8484` §8.1
  > the use of the HTTPS default port 443 and the ability to mix DoH traffic with other
  > HTTPS traffic on the same connection
- `rfc-7858` §3.1
  > By default, a DNS server that supports DNS over TLS MUST listen for and accept TCP
  > connections on port 853
- `cloudflare-dns-encryption` §Encryption
  > You can also configure your browser to secure your DNS queries. To secure connections on
  > your smartphone, refer to the 1.1.1.1 iOS or Android apps.
- `google-chrome-always-secure` §Manage Advanced security settings
  > if secure Domain Name System (DNS) lookup is turned on, Chrome encrypts your information
  > during the lookup process.
- Note: RFC 1035 defines the DNS message transport, port 53 and the record types.
- Note: RFC 8484 defines DNS over HTTPS.
- Note: RFC 7858 defines DNS over TLS and its port.
- Note: Leaves out that DNS may also use TCP, that some browsers turn encrypted DNS on automatically, and that the resolver itself still sees the name. The last sentence only points to another lesson.
- Note: Browsers and phones: Google’s and Cloudflare’s pages each say so.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].steps[2].deep[0] (step "tcp-connection", Go deeper) — ✅

Text: text: A watcher sees the handshake and both addresses and ports, 192.168.1.100:50812 to 198.51.100.7:443, and port 443 is the port reserved for HTTPS. HTTP/3 skips TCP and runs over QUIC on UDP port 443, with the TLS handshake built into QUIC’s own.

- `rfc-9110` §4.3.3
  > a client MAY attempt access by resolving the host identifier to an IP address,
  > establishing a TCP connection to that address on the indicated port, securing the
  > connection end-to-end by successfully initiating TLS over TCP with confidentiality and
  > integrity protection, and sending over that connection an HTTP request message
- `rfc-9849` §1
  > visible server IP addresses.
- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP
  > over TLS) is the default.
- `iana-ports` §Registry
  > http protocol over TLS/SSL
- `rfc-9114` §1
  > HTTP/3 supports the same semantics over a new transport protocol: QUIC.
- `rfc-9308` §8
  > the default port for HTTP/3 [QUIC-HTTP] is UDP port 443, analogous to HTTP/1.1 or HTTP/2
  > over TLS over TCP.
- `rfc-9001` §3
  > QUIC uses the TLS handshake; TLS uses the reliability, ordered delivery, and record
  > layer provided by QUIC.
- `rfc-9001` §4
  > QUIC carries TLS handshake data in CRYPTO frames
- `rfc-8404` §3.1.1
  > Session encryption at the application level, for example, TLS, currently allows access
  > to the 5-tuple.
- `rfc-8404` §2.1.2
  > All this information can be derived from the cleartext TCP header.
- `rfc-9065` §1
  > it has been common for the transport-layer payload to be protected by encryption and
  > authentication but for the transport-layer headers to be sent unprotected.
- `rfc-9293` §3.1
  > Destination Port: 16 bits The destination port number.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: IANA’s registry defines the port assignments; it lists https at 443 for TCP and for UDP.
- Note: RFC 9114 defines HTTP/3.
- Note: RFC 9001 defines how QUIC uses the TLS handshake.
- Note: Addresses and ports: RFC 8404 and RFC 9065 state it independently. UDP 443: RFC 9308 and IANA’s registry. It leaves out that a home router changes the private address further along the path.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].steps[3].deep[0] (step "tls-handshake", Go deeper) — ⚠️

Text: text: This is TLS 1.3. The ClientHello carries a key share; the ServerHello, certificate, CertificateVerify and Finished come back in one flight; the client’s Finished completes it. The handshake costs one round trip. The key exchange is usually X25519, now widely paired with ML-KEM, a post-quantum method. The ClientHello names the site in plain text (SNI), so a watcher sees the name; Encrypted Client Hello (ECH) can hide it. The TLS/SSL lesson takes the handshake one message at a time.

- `rfc-9846` §Abstract
  > This document specifies version 1.3 of the Transport Layer Security (TLS) protocol.
- `rfc-9846` §2
  > The combination of the ClientHello and the ServerHello determines the shared keys. …
  > Upon receiving the server's messages, the client responds with its Authentication
  > messages, namely Certificate and CertificateVerify (if requested), and Finished.
- `rfc-9846` §2.3
  > the 0-RTT data is just added to the 1-RTT handshake in the first flight.
- `rfc-9001` §1
  > Absent packet loss, most new connections can be established and secured within a single
  > round trip
- `rfc-10024` §Abstract
  > combine the post-quantum ML-KEM (Module-Lattice-Based Key Encapsulation Mechanism) with
  > an ECDHE (Ephemeral Elliptic Curve Diffie-Hellman) exchange.
- `rfc-10024` §2
  > The first group uses X25519 [RFC7748], is widely deployed, and often serves as the most
  > practical choice for a single PQ/T hybrid combiner
- `cloudflare-pqc-support` §Browsers
  > Default in Chrome 131+
- `rfc-9849` §1
  > The plaintext Server Name Indication (SNI) extension in ClientHello messages … This
  > document specifies a new TLS extension called Encrypted Client Hello (ECH) that allows
  > clients to encrypt their ClientHello to the TLS server.
- `rfc-6066` §3
  > clients MAY include an extension of type "server_name" in the (extended) client hello.
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: RFC 10024 defines the X25519 with ML-KEM key agreement for TLS 1.3.
- Note: RFC 6066 defines the server_name (SNI) extension; RFC 9846 updates it and leaves it in the ClientHello.
- Note: The SNI, the flights, the round trip and the key exchange all hold. The X25519 default leaves out other groups.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

Wrong: only the ECH sentence, and only its confirmation. RFC 9849 states it and does define ECH, but its citation is not marked as the defining standard and no other cited section mentions ECH. The sentence is true; marking `rfc-9849` §1 as the defining standard here settles it.

### units[0].steps[4].deep[0] (step "encrypted-http-exchange", Go deeper) — ✅

Text: text: Each TLS record carries the encrypted HTTP, with a check that catches any change (AES-GCM or ChaCha20-Poly1305). A record altered on the way fails the check, and the connection is dropped. A watcher still sees the sizes and timing of records, and the addresses. The path (such as /account), cookies and passwords are all encrypted.

- `rfc-9846` §5.2
  > AEAD functions provide a unified encryption and authentication operation … If the
  > decryption fails, the receiver MUST terminate the connection with a "bad_record_mac"
  > alert.
- `rfc-9846` §9.1
  > A TLS-compliant application MUST implement the TLS_AES_128_GCM_SHA256 [GCM] cipher suite
  > and SHOULD implement the TLS_AES_256_GCM_SHA384 [GCM] and TLS_CHACHA20_POLY1305_SHA256
  > [RFC8439] cipher suites
- `rfc-9846` §F.3
  > TLS is susceptible to a variety of traffic analysis attacks based on observing the
  > length and timing of encrypted packets
- `rfc-9849` §1
  > visible server IP addresses.
- `rfc-9112` §9.7
  > When the TLS handshake has finished, the client may then initiate the first HTTP
  > request. All HTTP data MUST be sent as TLS "application data" but is otherwise treated
  > like a normal connection for HTTP
- `rfc-8404` §3.1.1
  > Session encryption at the application level, for example, TLS, currently allows access
  > to the 5-tuple.
- `rfc-9065` §2.3.2
  > Applications normally expose the endpoint addresses used in the forwarding decisions in
  > network devices.
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: “Any change” is the everyday reading of authenticated encryption. The path, cookies and passwords are parts of the HTTP data, which RFC 9112 puts wholly inside TLS.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].steps[5].deep[0] (step "secure-session", Go deeper) — ✅

Text: text: The padlock appears only when the certificate is valid, in date and issued for this name, and the whole page came over TLS. Scam sites can have valid certificates too: the padlock proves who you’re talking to, not that they’re trustworthy. Resuming with a ticket (a pre-shared key) skips the certificate, and can even send the first request in the first flight (0-RTT).

- `cloudflare-mixed-content` §Mixed content errors
  > This indicates your site has a working SSL certificate and all resources loaded by the
  > site are loaded over HTTPS.
- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > even websites with valid certificates may have a poor reputation, so always check the
  > URL in the address bar
- `rfc-5280` §6.1
  > The algorithm presented in this section validates the certificate with respect to the
  > current date and time.
- `rfc-9525` §6.3
  > Each label MUST match in order for the names to be considered a match
- `rfc-8555` §1
  > The only validation the CA is required to perform in the DV issuance process is to
  > verify that the requester has effective control of the domain [CABFBR]. The CA is not
  > required to attempt to verify the requester's real-world identity.
- `rfc-9846` §2.2
  > As the server is authenticating via a PSK, it does not send a Certificate or a
  > CertificateVerify message.
- `rfc-9846` §2.3
  > TLS 1.3 allows clients to send data on the first flight ("early data").
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: “Appears only when” describes browsers that show a padlock; a user who overrides a warning is left out. Edge warns about poorly reputed sites with valid certificates, and RFC 8555 says why a certificate proves only control of the name.
- Note: “Who you’re talking to” means the site’s name, as the same sentence’s second half makes plain.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.lead[0] ("lead-1") — ✅

Text: text: HTTPS is HTTP with one step added before the browser requests a page: it sets up encryption with the site.

- `rfc-9112` §9.7
  > When the TLS handshake has finished, the client may then initiate the first HTTP
  > request. All HTTP data MUST be sent as TLS "application data" but is otherwise treated
  > like a normal connection for HTTP
- `rfc-9110` §4.2.2
  > A client MUST ensure that its HTTP requests for an "https" resource are secured, prior
  > to being communicated
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.lead[1] ("lead-2") — ✅

Text: text: After that the requests and responses are the same, but only the two ends can read them, and nobody in between can change them unnoticed.

- `rfc-9846` §1
  > Data sent over the channel after establishment is only visible to the endpoints. … Data
  > sent over the channel after establishment cannot be modified by attackers without
  > detection.
- `rfc-9112` §9.7
  > When the TLS handshake has finished, the client may then initiate the first HTTP
  > request. All HTTP data MUST be sent as TLS "application data" but is otherwise treated
  > like a normal connection for HTTP
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.terms[0] ("term-https") — ✅

Text: idea: HTTP over an encrypted connection; name: HTTPS (HTTP Secure)

- `rfc-9112` §9.7
  > HTTP/TLS is simply sending HTTP messages over a connection secured via TLS
- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP
  > over TLS) is the default.
- `rfc-9110` §4.2
  > Hypertext Transfer Protocol Secure
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > HTTPS (Hypertext Transfer Protocol Secure) encrypts that data, keeping your information
  > private and secure.
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.terms[1] ("term-port") — ✅

Text: idea: The port for encrypted web traffic; a port is the number that says which program a message is for; name: Port 443

- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP
  > over TLS) is the default.
- `iana-ports` §Registry
  > http protocol over TLS/SSL
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows
  > between hosts.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: IANA’s registry defines the port assignments; it lists https at 443 for TCP and for UDP.
- Note: RFC 9293 defines TCP.
- Note: The registry lists the port and RFC 9293 says what port numbers do.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.terms[2] ("term-handshake") — ✅

Text: idea: The first messages, which agree on the keys and check the certificate; name: TLS handshake

- `rfc-9846` §1
  > A handshake protocol (Section 4) that authenticates the communicating parties,
  > negotiates cryptographic algorithms and parameters, and establishes shared keying
  > material. … how to interpret the authentication certificates exchanged
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: “First” is the everyday word for a protocol that has to finish before the record protocol can protect data.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.terms[3] ("term-cert") — ✅

Text: idea: What a site uses to prove who it is, signed by an organisation browsers trust; name: Certificate

- `rfc-5280` §3.1
  > public key certificates, which are data structures that bind public key values to
  > subjects. The binding is asserted by having a trusted CA digitally sign each
  > certificate.
- Note: RFC 5280 defines the Internet profile of X.509 certificates and their chains.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.terms[4] ("term-ca") — ✅

Text: idea: The organisation that signs certificates; name: Certificate authority (CA)

- `rfc-5280` §3
  > certification authority;
- `rfc-5280` §3.1
  > public key certificates, which are data structures that bind public key values to
  > subjects. The binding is asserted by having a trusted CA digitally sign each
  > certificate.
- `rfc-9846` §C.2
  > certificates should always be verified to ensure proper signing by a trusted certificate
  > authority (CA).
- Note: RFC 5280 defines the Internet profile of X.509 certificates and their chains.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.terms[5] ("term-key") — ✅

Text: idea: The same secret, worked out on both sides and never sent; name: Shared key

- `rfc-7748` §6.1
  > Alice computes X25519(a, K_B) and Bob computes X25519(b, K_A). Both now share K =
  > X25519(a, X25519(b, 9)) = X25519(b, X25519(a, 9)) as a shared secret.
- `rfc-9846` §F.1
  > The handshake needs to output the same set of session keys on both sides of the
  > handshake
- Note: RFC 7748 (Informational) is the document that defines X25519 and its key agreement.
- Note: With ML-KEM one half travels in encapsulated form; the secret itself is still never sent in the open.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.terms[6] ("term-encrypted") — ✅

Text: idea: Readable only by the two ends; name: Encrypted

- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the
  > endpoints.
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.terms[7] ("term-html") — ✅

Text: idea: The text that describes the page; name: HTML

- `whatwg-html` §1.3
  > HTML is the World Wide Web's core markup language.
- `whatwg-html` §1.10
  > HTML documents consist of a tree of elements and text.
- Note: The HTML Standard defines HTML, the stylesheet link and render blocking.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.terms[8] ("term-padlock") — ✅

Text: idea: The sign that the connection is encrypted and the name checked out; name: Padlock

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > The website you’re visiting has a valid certificate issued by a trusted authority. The
  > information sent to and from the site is secure and can't be intercepted by an attacker.
- `cloudflare-mixed-content` §Mixed content errors
  > This indicates your site has a working SSL certificate and all resources loaded by the
  > site are loaded over HTTPS.
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > If the site is secure (HTTPS), you’ll see a padlock icon before the URL.
- Note: The name check is part of what makes a certificate valid for the site; not every browser draws a padlock.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.pattern ("pattern") — ✅

Text: names: DNS Resolution, TCP Connection, TLS Handshake, Encrypted HTTP; note: Plain HTTP plus the TLS handshake. Everything after the handshake is encrypted.

- `rfc-9110` §4.3.3
  > a client MAY attempt access by resolving the host identifier to an IP address,
  > establishing a TCP connection to that address on the indicated port, securing the
  > connection end-to-end by successfully initiating TLS over TCP with confidentiality and
  > integrity protection, and sending over that connection an HTTP request message
- `rfc-9112` §9.7
  > When the TLS handshake has finished, the client may then initiate the first HTTP
  > request. All HTTP data MUST be sent as TLS "application data" but is otherwise treated
  > like a normal connection for HTTP
- `rfc-9846` §2
  > Key Exchange: Establish shared keying material and select the cryptographic parameters.
  > Everything after this phase is encrypted.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: Leaves out resumed connections and HTTP/3. In TLS 1.3 encryption begins during the handshake, which the note does not contradict.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.why[0] ("why-1") — ✅

Text: text: Without HTTPS, anyone on the path, such as someone on the same café Wi-Fi, your provider or a router on the way, could read your passwords or change the page.

- `google-chrome-secure` §What each security symbol means
  > Someone may be able to view and change the information you send and get through this
  > site.
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > HTTP sends data (like passwords or card numbers) in plain text, making it easier for
  > hackers to intercept.
- `rfc-9110` §4.3.2
  > communication that might not be secured from an on-path attacker.
- Note: The café, the provider and the router are everyday examples of an on-path position. Chrome states both viewing and changing; Edge states the passwords; RFC 9110 states the on-path attacker.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.why[1] ("why-2") — ✅

Text: text: HTTPS prevents both, and your browser checks the site’s certificate, which stops someone pretending to be the site.

- `rfc-9846` §1
  > The server side of the channel is always authenticated
- `rfc-9110` §4.3.4
  > Certificate verification is used to prevent server impersonation by an on-path attacker
  > or by an attacker that controls name resolution.
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: Leaves out that a user can choose to go past a warning.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.why[2] ("why-3") — ✅

Text: text: That’s why browsers now warn you about plain HTTP pages.

- `google-chrome-secure` §What each security symbol means
  > The site doesn't use a private connection. Someone may be able to view and change the
  > information you send and get through this site.
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > If the site is not secure (HTTP), you may see: A “Not secure” label
- Note: The warning is a label in the address bar in the ordinary case.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.deep[0] ("deep-1", Learn's Go deeper) — ✅

Text: text: Certificates are checked along a chain: the site’s certificate is signed by an intermediate, which is signed by a root certificate the browser or system already trusts.

- `rfc-5280` §3.2
  > a chain of multiple certificates … may be needed, comprising a certificate of the public
  > key owner (the end entity) signed by one CA, and zero or more additional certificates of
  > CAs signed by other CAs.
- `rfc-5280` §6.1
  > certificate 1 is issued by the trust anchor;
- `google-chrome-secure` §Resolve security and connection issues
  > The Chrome Root Program lists the root certificates trusted by Chrome to authenticate
  > HTTPS sites.
- Note: RFC 5280 defines the Internet profile of X.509 certificates and their chains.
- Note: Says one intermediate; RFC 5280 allows none or several.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.deep[1] ("deep-2", Learn's Go deeper) — ✅

Text: text: Authorities such as Let’s Encrypt issue certificates automatically (ACME).

- `rfc-8555` §1
  > This document describes an extensible framework for automating the issuance and domain
  > validation procedure, thereby allowing servers and infrastructure software to obtain
  > certificates without user interaction.
- `letsencrypt-how` §How It Works
  > The objective of Let’s Encrypt and the ACME protocol is to make it possible to set up an
  > HTTPS server and have it automatically obtain browser-trusted certificates without any
  > human intervention.
- Note: RFC 8555 defines ACME.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.deep[2] ("deep-3", Learn's Go deeper) — ⚠️

Text: text: A wrong name, an expired certificate or an unknown signer gives a warning.

- `rfc-9110` §4.3.4
  > This process requires that a client be configured with a set of trust anchors. … If the
  > certificate is not valid for the target URI's origin, a user agent MUST either obtain
  > confirmation from the user before proceeding (see Section 3.5) or terminate the
  > connection with a bad certificate error.
- `google-chrome-secure` §Resolve security and connection issues
  > If you get a full-page error message saying "Your connection is not private," then
  > there's a problem with the site, the network, or your device.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

Wrong: neither cited section says that an expired certificate gives a warning. RFC 9110 covers a certificate that does not fit the site and one with no trusted signer, and the Chrome section names no cause. The sentence is true, and `microsoft-edge-secure` (already on this sheet) names expiry outright; citing its section on the connection icon, or RFC 5280 §6.1, would settle it.

### units[0].learn.deep[3] ("deep-4", Learn's Go deeper) — ✅

Text: text: HSTS tells browsers never to use plain HTTP for a site.

- `rfc-6797` §5.2
  > An HSTS Policy directs UAs to communicate with a Known HSTS Host only over secure
  > transport
- Note: RFC 6797 defines HSTS: the header, the policy and what a browser must do with an http link.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[0] ("fact-port") — ✅

Text: label: Port; value: 443 (the default for https; plain HTTP: 80)

- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP
  > over TLS) is the default.
- `rfc-9110` §4.2.1
  > If the port subcomponent is empty or not given, TCP port 80 (the reserved port for WWW
  > services) is the default.
- `iana-ports` §Registry
  > http protocol over TLS/SSL
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: IANA’s registry defines the port assignments; it lists https at 443 for TCP and for UDP.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[1] ("fact-is") — ✅

Text: label: Is; value: HTTP over TLS: every HTTP message goes as TLS application data

- `rfc-9112` §9.7
  > When the TLS handshake has finished, the client may then initiate the first HTTP
  > request. All HTTP data MUST be sent as TLS "application data" but is otherwise treated
  > like a normal connection for HTTP
- `rfc-9110` §4.2.2
  > establishing a TLS ([TLS13]) connection that has been secured for HTTP communication.
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[2] ("fact-certs") — ✅

Text: label: Certificates; value: X.509, signed by a CA

- `rfc-9846` §4.5.1.2
  > The certificate type MUST be X.509v3 [RFC5280], unless explicitly negotiated otherwise
- `rfc-5280` §3.1
  > public key certificates, which are data structures that bind public key values to
  > subjects. The binding is asserted by having a trusted CA digitally sign each
  > certificate.
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: RFC 5280 defines the Internet profile of X.509 certificates and their chains.
- Note: Leaves out the rarer types that can be negotiated.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[3] ("fact-watch") — ✅

Text: label: Watchers still see; value: addresses and ports, the site’s name (SNI), sizes and timing

- `rfc-9849` §1
  > The plaintext Server Name Indication (SNI) extension in ClientHello messages, which
  > leaks the target domain for a given connection, is perhaps the most sensitive
  > information left unencrypted in TLS 1.3.
- `rfc-9846` §1
  > TLS does not hide the length of the data it transmits
- `rfc-9846` §F.3
  > TLS is susceptible to a variety of traffic analysis attacks based on observing the
  > length and timing of encrypted packets
- `rfc-6066` §3
  > clients MAY include an extension of type "server_name" in the (extended) client hello.
- `rfc-9110` §4.3.3
  > establishing a TCP connection to that address on the indicated port
- `rfc-8404` §3.1.1
  > Session encryption at the application level, for example, TLS, currently allows access
  > to the 5-tuple.
- `rfc-9065` §1
  > it has been common for the transport-layer payload to be protected by encryption and
  > authentication but for the transport-layer headers to be sent unprotected.
- `rfc-9065` §2.3.2
  > Applications normally expose the endpoint addresses used in the forwarding decisions in
  > network devices.
- `rfc-9293` §3.1
  > The Internet Protocol (IP) header carries several information fields, including the
  > source and destination host addresses
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: RFC 6066 defines the server_name (SNI) extension; RFC 9846 updates it and leaves it in the ClientHello.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: Leaves out Encrypted Client Hello, which the lesson teaches as something that can hide the name.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[4] ("fact-defined") — ✅

Text: label: Defined in; value: RFC 9110, RFC 9846

- `rfc-9110` §4.2.2
  > The "https" URI scheme is hereby defined for minting identifiers
- `rfc-9846` §Abstract
  > This document specifies version 1.3 of the Transport Layer Security (TLS) protocol.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[5] ("fact-used") — ✅

Text: label: Used for; value: web pages, and apps that talk to servers

- `rfc-9110` §1.2
  > HTTP has been the primary information transfer protocol for the World Wide Web since its
  > introduction in 1990.
- `rfc-9110` §3.5
  > Other common user agents include spiders (web-traversing robots), command-line tools,
  > billboard screens, household appliances, scales, light bulbs, firmware update scripts,
  > mobile apps, and communication devices in a multitude of shapes and sizes.
- `rfc-9114` §1
  > are used for a broad range of services on the Internet.
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > Web addresses (URLs) can begin with either HTTP or HTTPS.
- Note: The apps come from RFC 9110’s list of user agents, which names mobile apps.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[6] ("fact-osi") — ✅

Text: label: OSI layer; value: 7, application

- `microsoft-app-gateway` §What is Azure Application Gateway?
  > Application Gateway operates at the application layer (OSI layer 7)
- `cloudflare-lb-proxy-modes` §Layer 7 load balancing
  > Layer 7 load balancers direct traffic to specific endpoints based on information present
  > in each HTTP/HTTPS request
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[7] ("fact-dns") — ✅

Text: label: DNS resolution; value: a resolver turns a name into an IP address (the address a message is sent to), which can take from milliseconds to seconds; UDP to port 53 is the recommended way to send a query, such as one for an A record

- `rfc-1034` §5.2.1
  > Host name to host address translation.
- `rfc-1035` §3.2.2
  > a host address
- `rfc-1035` §4.2.1
  > Messages sent using UDP user server port 53 (decimal). … UDP is not acceptable for zone
  > transfers, but is the recommended method for standard queries in the Internet.
- `rfc-9499` §6
  > A resolver performs queries for a name, type, and class, and receives responses.
- `rfc-9110` §4.3.2
  > a name resolution service, such as DNS, to find an address for an appropriate origin
  > server.
- `rfc-1034` §5.1
  > the amount of time that a resolver will take to complete can vary quite a bit, from
  > milliseconds to several seconds.
- `rfc-791` §2.3
  > The datagrams are routed from one internet module to another through individual networks
  > based on the interpretation of an internet address.
- Note: RFC 1034 defines DNS concepts, the resolver included.
- Note: RFC 1035 defines the DNS message transport, port 53 and the record types.
- Note: RFC 791 defines the Internet Protocol and its addresses.
- Note: RFC 7766 lets a resolver choose TCP as well; it does not withdraw the use of UDP.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[8] ("fact-dns-plain") — ✅

Text: label: Plain DNS; value: not encrypted, so the name you look up shows; DoH (port 443) or DoT (port 853) can hide it

- `rfc-9076` §5.1
  > if an initiator starts an HTTPS communication with a recipient, the HTTP traffic will be
  > encrypted, but the DNS exchange prior to it will not be.
- `rfc-9076` §1
  > Almost every activity on the Internet starts with a DNS query (and often several).
- `rfc-8484` §1
  > This document defines a specific protocol, DNS over HTTPS (DoH), for sending DNS
  > [RFC1035] queries and getting DNS responses over HTTP
- `rfc-8484` §8.1
  > the use of the HTTPS default port 443 and the ability to mix DoH traffic with other
  > HTTPS traffic on the same connection
- `rfc-7858` §3.1
  > By default, a DNS server that supports DNS over TLS MUST listen for and accept TCP
  > connections on port 853
- `cloudflare-dns-encryption` §Encryption
  > Traditionally, these queries are sent in plaintext — unencrypted and readable by anyone
  > on the network path.
- Note: RFC 8484 defines DNS over HTTPS.
- Note: RFC 7858 defines DNS over TLS and its port.
- Note: The name stays visible to the resolver itself.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[9] ("fact-tcp") — ✅

Text: label: TCP connection; value: an agreed two-way path for data between two computers, opened by three short messages, SYN, SYN-ACK and ACK, known as the TCP handshake; HTTP/1.1 keeps it open for more requests by default

- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `rfc-9112` §9.3
  > HTTP/1.1 defaults to the use of "persistent connections", allowing multiple requests and
  > responses to be carried over a single connection.
- Note: RFC 9293 defines TCP.
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: RFC 9293 calls it the three-way handshake; the lesson’s name for it is the everyday one.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[10] ("fact-rides") — ⚠️

Text: label: Rides on; value: TCP, which rides on IP (HTTP/3: QUIC, on UDP)

- `rfc-9112` §9
  > indicates a default connection of TCP over IP
- `rfc-9293` §2.2
  > with each TCP segment sent as an Internet Protocol (IP) datagram.
- `rfc-9114` §1
  > HTTP/3 supports the same semantics over a new transport protocol: QUIC.
- `rfc-9000` §1
  > QUIC packets are carried in UDP datagrams [UDP] to better facilitate deployment in
  > existing systems and networks.
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: RFC 9114 defines HTTP/3.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

Wrong: only the confirmation of QUIC running on UDP. RFC 9000 states it and does define QUIC, but its citation is not marked as the defining standard and no other cited section mentions UDP. The value is true; marking `rfc-9000` §1 as the defining standard here settles it.

### units[0].learn.facts[11] ("fact-tls") — ✅

Text: label: TLS 1.3 handshake; value: runs on the TCP connection: the ClientHello offers cipher suites (sets of encryption methods) and a key share; the server picks a suite and answers with ServerHello, its certificate, CertificateVerify and Finished; the client’s Finished ends it; it costs one round trip, and everything after the key exchange is encrypted

- `rfc-9846` §Abstract
  > This document specifies version 1.3 of the Transport Layer Security (TLS) protocol.
- `rfc-9846` §2
  > Everything after this phase is encrypted. … Upon receiving the server's messages, the
  > client responds with its Authentication messages, namely Certificate and
  > CertificateVerify (if requested), and Finished.
- `rfc-9846` §4.2.1
  > A list of cipher suites which indicates the AEAD algorithm/HKDF hash pairs which the
  > client supports.
- `rfc-9846` §4.2.3
  > The single cipher suite selected by the server from the ClientHello.cipher_suites list.
- `rfc-9846` §2.3
  > the 0-RTT data is just added to the 1-RTT handshake in the first flight.
- `rfc-9112` §9.7
  > It initiates a connection to the server on the appropriate port and sends the TLS
  > ClientHello to begin the TLS handshake.
- `rfc-9001` §1
  > Absent packet loss, most new connections can be established and secured within a single
  > round trip
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: Leaves out EncryptedExtensions, the optional messages and the retry case, which costs another round trip.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[12] ("fact-kx") — ✅

Text: label: Key exchange; value: each side sends the public half of a new key and keeps the other half, and both work out the same shared secret, which never crosses the network; usually X25519, now widely paired with ML-KEM, a post-quantum method

- `rfc-10024` §Abstract
  > combine the post-quantum ML-KEM (Module-Lattice-Based Key Encapsulation Mechanism) with
  > an ECDHE (Ephemeral Elliptic Curve Diffie-Hellman) exchange.
- `rfc-10024` §2
  > The first group uses X25519 [RFC7748], is widely deployed, and often serves as the most
  > practical choice for a single PQ/T hybrid combiner
- `cloudflare-pqc-support` §Browsers
  > Default in Chrome 131+
- `rfc-7748` §6.1
  > computes K_B = X25519(b, 9), and transmits it to Alice. … Alice computes X25519(a, K_B)
  > and Bob computes X25519(b, K_A). … as a shared secret.
- Note: RFC 10024 defines the X25519 with ML-KEM key agreement for TLS 1.3.
- Note: RFC 7748 (Informational) is the document that defines X25519 and its key agreement.
- Note: In the ML-KEM part the server answers with an encapsulated secret and not a public half; the X25519 part works exactly as described.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[13] ("fact-inside") — ✅

Text: label: What is encrypted; value: the same HTTP as before (in HTTP/1.1, plain text), such as GET / HTTP/1.1 and a 200 OK reply

- `rfc-9112` §9.7
  > When the TLS handshake has finished, the client may then initiate the first HTTP
  > request. All HTTP data MUST be sent as TLS "application data" but is otherwise treated
  > like a normal connection for HTTP
- `rfc-9112` §3
  > A request-line begins with a method token, followed by a single space (SP), the
  > request-target, and another single space (SP), and ends with the protocol version.
- `rfc-9110` §15.3.1
  > The 200 (OK) status code indicates that the request has succeeded.
- `rfc-9114` §1.1
  > HTTP/1.1 ([HTTP/1.1]) uses whitespace-delimited text fields to convey HTTP messages.
  > While these exchanges are human readable
- `rfc-9110` §1.2
  > retaining compatibility with the existing text-based messaging syntax
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[14] ("fact-type") — ✅

Text: label: Content-Type; value: names a file’s media type, such as text/html, text/css or image/png

- `rfc-9110` §8.3
  > The "Content-Type" header field indicates the media type of the associated
  > representation
- `iana-media-types` §Media Types, text
  > css text/css
- `iana-media-types` §Media Types, image
  > PNG image/png
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: IANA’s registry defines the media types.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[15] ("fact-files") — ✅

Text: label: Other files; value: a page names more files, such as a stylesheet (how it looks) and images; each one the browser hasn’t saved is fetched with its own GET

- `whatwg-html` §4.6.8.23
  > The specified resource is a CSS style sheet that describes how to present the document.
- `whatwg-html` §4.8.3
  > Images to use in different situations
- `whatwg-fetch` §2.2.5
  > A request has an associated method (a method). Unless stated otherwise it is `GET`.
- `rfc-9110` §9.3.1
  > The GET method requests transfer of a current selected representation for the target
  > resource.
- `rfc-9111` §4.2
  > When a response is fresh, it can be used to satisfy subsequent requests without
  > contacting the origin server, thereby improving efficiency.
- Note: The Fetch Standard defines a browser’s request, its default method and its destinations (style and image among them).
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: RFC 9111 defines HTTP caching and freshness.
- Note: Leaves out lazy loading, inline styles and revalidation. Fetch §2.2.5 lists both the stylesheet link and the image element as things that make requests.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[16] ("fact-records") — ✅

Text: label: Records; value: each is encrypted and checked (AES-128-GCM, AES-256-GCM or ChaCha20-Poly1305); one altered on the way ends the connection

- `rfc-9846` §5.2
  > If the decryption fails, the receiver MUST terminate the connection with a
  > "bad_record_mac" alert.
- `rfc-9846` §9.1
  > A TLS-compliant application MUST implement the TLS_AES_128_GCM_SHA256 [GCM] cipher suite
  > and SHOULD implement the TLS_AES_256_GCM_SHA384 [GCM] and TLS_CHACHA20_POLY1305_SHA256
  > [RFC8439] cipher suites
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[17] ("fact-drawing") — ✅

Text: label: Drawing; value: Drawing waits for a stylesheet the page links to before its body begins, if it applies to this screen, until it has loaded or failed, or a timeout passes.

- `whatwg-html` §4.6.8.23
  > If element's media attribute's value matches the environment and element is potentially
  > render-blocking, then block rendering on element.
- `whatwg-html` §3.1.6
  > A Document document allows adding render-blocking elements if document's content type is
  > "text/html" and the body element of document is null. … has not exceeded an
  > implementation-defined timeout value.
- `whatwg-html` §8.1.7.3
  > Filter non-renderable documents: Remove from docs any Document object doc for which any
  > of the following are true: doc is render-blocked;
- Note: The HTML Standard defines HTML, the stylesheet link and render blocking.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[18] ("fact-ticket") — ✅

Text: label: Session ticket; value: after the handshake the server may send a ticket (NewSessionTicket); a later visit can resume with it, skip the certificate, and even send its first request at once (0-RTT)

- `rfc-9846` §2.2
  > Once a handshake has completed, the server can send the client a PSK identity … As the
  > server is authenticating via a PSK, it does not send a Certificate or a
  > CertificateVerify message.
- `rfc-9846` §4.7.1
  > the server MAY send a NewSessionTicket message at any time after it has received the
  > client Finished message.
- `rfc-9846` §2.3
  > TLS 1.3 allows clients to send data on the first flight ("early data").
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: The current text calls the ticket a pre-shared key identity; the message is still named NewSessionTicket.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[19] ("fact-validity") — ✅

Text: label: Certificates last; value: a few months (90 days is common), then they’re renewed

- `cloudflare-cert-validity` §Universal SSL
  > Universal certificates have a 90-day validity period. The auto renewal period starts 30
  > days before expiration.
- `letsencrypt-faq` §What is the lifetime for Let’s Encrypt certificates?
  > Our default certificates are valid for 90 days.
- `rfc-5280` §3.1
  > A certificate has a limited valid lifetime, which is indicated in its signed contents.
- Note: Leaves out six-day and one-year certificates; both publishers’ defaults are 90 days.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].learn.facts[20] ("fact-honest") — ✅

Text: label: Padlock does not mean; value: the site is safe or honest: scam sites can have valid certificates too

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > even websites with valid certificates may have a poor reputation, so always check the
  > URL in the address bar
- `rfc-8555` §1
  > The only validation the CA is required to perform in the DV issuance process is to
  > verify that the requester has effective control of the domain [CABFBR]. The CA is not
  > required to attempt to verify the requester's real-world identity.
- Note: Edge says a valid certificate does not mean a good reputation; RFC 8555 says the authority checks control of the name only.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].practice[0].options[0] (question "cafe-wifi") — ✅

Text: text: Everything, including your password.; feedback: Not quite. That would be true of plain HTTP. With HTTPS, the page and your password are encrypted.; right: False

- `rfc-9112` §9.7
  > When the TLS handshake has finished, the client may then initiate the first HTTP
  > request. All HTTP data MUST be sent as TLS "application data" but is otherwise treated
  > like a normal connection for HTTP
- `rfc-9110` §4.2.2
  > all HTTP communication with that server has confidentiality and integrity protection
- `google-chrome-secure` §What each security symbol means
  > Someone may be able to view and change the information you send and get through this
  > site.
- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > HTTP sends data (like passwords or card numbers) in plain text, making it easier for
  > hackers to intercept. HTTPS (Hypertext Transfer Protocol Secure) encrypts that data,
  > keeping your information private and secure.
- Note: RFC 9112 defines HTTP/1.1: its request line, its connections and how it runs over TLS.
- Note: RFC 9110 defines HTTP semantics: the http and https schemes with their default ports, how an https origin is reached, certificate verification for https, methods, status codes and the Content-Type field.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].practice[0].options[1] (question "cafe-wifi") — ✅

Text: text: Which site you went to, but not what you read or typed.; feedback: Right. The addresses and the name show; what you read and type is encrypted.; right: True

- `rfc-9849` §1
  > The target domain may also be visible through other channels, such as plaintext client
  > DNS queries or visible server IP addresses.
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the
  > endpoints.
- `rfc-9846` §F.3
  > TLS is susceptible to a variety of traffic analysis attacks based on observing the
  > length and timing of encrypted packets
- `rfc-8404` §3.1.1
  > Session encryption at the application level, for example, TLS, currently allows access
  > to the 5-tuple.
- `rfc-9065` §2.3.2
  > Applications normally expose the endpoint addresses used in the forwarding decisions in
  > network devices.
- `rfc-6066` §3
  > clients MAY include an extension of type "server_name" in the (extended) client hello.
- `rfc-9076` §5.1
  > if an initiator starts an HTTPS communication with a recipient, the HTTP traffic will be
  > encrypted, but the DNS exchange prior to it will not be.
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: RFC 6066 defines the server_name (SNI) extension; RFC 9846 updates it and leaves it in the ClientHello.
- Note: Leaves out Encrypted Client Hello with encrypted DNS, which can hide the name.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].practice[0].options[2] (question "cafe-wifi") — ✅

Text: text: Nothing at all, not even the site.; feedback: Not quite. The DNS lookup and the name in the ClientHello can show which site it was. The contents stay encrypted.; right: False

- `rfc-9076` §5.1
  > if an initiator starts an HTTPS communication with a recipient, the HTTP traffic will be
  > encrypted, but the DNS exchange prior to it will not be.
- `rfc-9849` §1
  > The plaintext Server Name Indication (SNI) extension in ClientHello messages, which
  > leaks the target domain for a given connection, is perhaps the most sensitive
  > information left unencrypted in TLS 1.3.
- `rfc-6066` §3
  > clients MAY include an extension of type "server_name" in the (extended) client hello.
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the
  > endpoints.
- Note: RFC 6066 defines the server_name (SNI) extension; RFC 9846 updates it and leaves it in the ClientHello.
- Note: RFC 9846 defines TLS 1.3: the handshake, its messages, resumption, the record protection and the cipher suites. It obsoletes RFC 8446.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].practice[1].options[0] (question "padlock") — ✅

Text: text: The connection is encrypted and the site proved its name.; feedback: Yes. It tells you who you’re talking to, and that nobody else can listen in.; right: True

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > The website you’re visiting has a valid certificate issued by a trusted authority. The
  > information sent to and from the site is secure and can't be intercepted by an attacker.
- `cloudflare-mixed-content` §Mixed content errors
  > Normally, if your website loads all resources securely over HTTPS, visitors observe a
  > lock icon in the address bar of their browser.
- Note: Leaves out that who means the site’s name, not its owner.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].practice[1].options[1] (question "padlock") — ✅

Text: text: The site is safe and honest.; feedback: Not quite. A scam site can have a padlock too. It only shows that the name checked out and the connection is encrypted.; right: False

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > even websites with valid certificates may have a poor reputation, so always check the
  > URL in the address bar
- `rfc-8555` §1
  > The only validation the CA is required to perform in the DV issuance process is to
  > verify that the requester has effective control of the domain [CABFBR]. The CA is not
  > required to attempt to verify the requester's real-world identity.
- Note: Leaves out that who runs the site is not checked for the most common certificates.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

### units[0].practice[1].options[2] (question "padlock") — ✅

Text: text: Your laptop has no viruses.; feedback: Not quite. The padlock is only about the connection to this site.; right: False

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > you'll see an icon in the address bar that indicates the security of the connection to
  > the site you're visiting.
- `cloudflare-mixed-content` §Mixed content errors
  > Normally, if your website loads all resources securely over HTTPS, visitors observe a
  > lock icon in the address bar of their browser.
- Note: every source cited here was found current on 2026-12-25 (see Sources).

## Traced, example and unbacked parts

**Traced**

- backing (the lesson's subtitle and summary): ✅
- units[0].backing (the unit's full name and purpose): ✅
- units[0].scene.backing (the scene): ✅
- units[0].overview.hookBacking (the Overview hook): ✅
- units[0].overview.backing (the Overview description): ✅
- units[0].overview.facts[0] (Overview fact "Used for"): ✅
- units[0].overview.facts[1] (Overview fact "Port"): ✅
- units[0].overview.facts[2] (Overview fact "Is"): ✅
- units[0].overview.facts[3] (Overview fact "Proves the site with"): ✅
- units[0].overview.facts[4] (Overview fact "OSI layer"): ✅
- units[0].steps[0] (step "client-request"): ✅
- units[0].steps[0].facts[1] (step "client-request", fact "Scheme"): ✅
- units[0].steps[0].facts[2] (step "client-request", fact "Before the page"): ✅
- units[0].steps[0].facts[3] (step "client-request", fact "HSTS"): ✅
- units[0].steps[1] (step "dns-resolution"): ✅
- units[0].steps[1].facts[2] (step "dns-resolution", fact "Encrypted?"): ✅
- units[0].steps[1].facts[3] (step "dns-resolution", fact "To hide it"): ✅
- units[0].steps[1].events[0] (event "m1"): ✅
- units[0].steps[1].events[1] (event "m2"): ✅
- units[0].steps[1].events[2] (event "seen-1"): ✅
- units[0].steps[2] (step "tcp-connection"): ✅
- units[0].steps[2].facts[1] (step "tcp-connection", fact "To"): ✅
- units[0].steps[2].facts[2] (step "tcp-connection", fact "Messages"): ✅
- units[0].steps[2].facts[3] (step "tcp-connection", fact "Encrypted?"): ✅
- units[0].steps[2].events[0] (event "m3"): ✅
- units[0].steps[2].events[1] (event "m4"): ✅
- units[0].steps[2].events[2] (event "m5"): ✅
- units[0].steps[2].events[3] (event "seen-2"): ✅
- units[0].steps[3] (step "tls-handshake"): ✅
- units[0].steps[3].facts[0] (step "tls-handshake", fact "Version"): ✅
- units[0].steps[3].facts[1] (step "tls-handshake", fact "Certificate for"): ✅
- units[0].steps[3].facts[2] (step "tls-handshake", fact "Shared key made by"): ✅
- units[0].steps[3].facts[3] (step "tls-handshake", fact "Costs"): ✅
- units[0].steps[3].events[0] (event "m6"): ✅
- units[0].steps[3].events[1] (event "seen-3"): ✅
- units[0].steps[3].events[2] (event "m7"): ✅
- units[0].steps[3].events[3] (event "m8"): ✅
- units[0].steps[3].events[4] (event "seen-4"): ✅
- units[0].steps[4] (step "encrypted-http-exchange"): ✅
- units[0].steps[4].facts[0] (step "encrypted-http-exchange", fact "Inside"): ✅
- units[0].steps[4].facts[1] (step "encrypted-http-exchange", fact "On the wire"): ✅
- units[0].steps[4].facts[2] (step "encrypted-http-exchange", fact "Cipher"): ✅
- units[0].steps[4].facts[3] (step "encrypted-http-exchange", fact "A watcher sees"): ✅
- units[0].steps[4].events[0] (event "m9"): ✅
- units[0].steps[4].events[1] (event "seen-5"): ✅
- units[0].steps[4].events[2] (event "m10"): ✅
- units[0].steps[4].events[3] (event "seen-6"): ✅
- units[0].steps[5] (step "secure-session"): ✅ “Many browsers” and “by the address” only place the padlock; they add no value or outcome.
- units[0].steps[5].facts[0] (step "secure-session", fact "Padlock means"): ✅
- units[0].steps[5].facts[1] (step "secure-session", fact "Doesn’t mean"): ✅
- units[0].steps[5].facts[2] (step "secure-session", fact "Next visit"): ✅
- units[0].steps[5].facts[3] (step "secure-session", fact "Certificates last"): ✅
- units[0].steps[5].events[0] (event "m11"): ✅
- units[0].steps[5].events[1] (event "m12"): ✅
- units[0].steps[5].events[2] (event "seen-7"): ✅
- units[0].steps[5].events[3] (event "m13"): ✅

**Example**

- units[0].overview.facts[5] (Overview fact "This example"): ✅ The address is a documentation one; the name is this site’s own.
- units[0].steps[0].facts[0] (step "client-request", fact "URL"): ✅
- units[0].steps[1].facts[0] (step "dns-resolution", fact "Asks"): ✅
- units[0].steps[1].facts[1] (step "dns-resolution", fact "Answer"): ✅
- units[0].steps[2].facts[0] (step "tcp-connection", fact "From"): ✅

**Unbacked**

- title: ✅
- units[0].name: ✅
- units[0].practice[0].prompt (question "cafe-wifi"): ✅
- units[0].practice[1].prompt (question "padlock"): ✅

## Sources

- `cloudflare-cert-validity`: current. Live; last updated 15 October 2026. Checked 2026-12-25.
- `cloudflare-dns-encryption`: current. Live; last updated 5 May 2026. Checked 2026-12-25.
- `cloudflare-lb-proxy-modes`: current. Live; last updated 16 April 2026. Checked 2026-12-25.
- `cloudflare-mixed-content`: current. Live; last updated 21 October 2026. Checked 2026-12-25.
- `cloudflare-pqc-support`: current. Live; last updated 24 June 2026. Checked 2026-12-25.
- `google-chrome-always-secure`: current. Live, and describes current Chrome. The cited section is in the page’s Computer version, which a computer’s browser gets and which was read here; the Android version orders the same text differently. Checked 2026-12-25.
- `google-chrome-secure`: current. Live, and describes current Chrome. The cited section on security and connection issues is in the page’s Computer version, which a computer’s browser gets and which was read here; the Android version’s is shorter and does not mention root certificates. Checked 2026-12-25.
- `iana-media-types`: current. The live registry, in its XML form. Checked 2026-12-25.
- `iana-ports`: current. The live registry, in its XML form; updated 24 December 2026. Checked 2026-12-25.
- `letsencrypt-faq`: current. Live; last updated 28 April 2025, and describes its current defaults. Checked 2026-12-25.
- `letsencrypt-how`: current. Live; last updated 2 August 2025. Checked 2026-12-25.
- `microsoft-app-gateway`: current. Live; last updated 10 September 2026, and describes the current v2 product. Checked 2026-12-25.
- `microsoft-edge-https-first`: current. Live, and describes current Edge. Checked 2026-12-25.
- `microsoft-edge-secure`: current. Live, and describes current Edge. Checked 2026-12-25.
- `rfc-10024`: current. Proposed Standard, August 2026. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-1034`: current. Internet Standard, November 1987. The RFC Editor lists no RFC that obsoletes it, and lists updates. The updates (DNSSEC, negative caching, serve-stale, glue and others) leave the quoted text standing. Checked 2026-12-25.
- `rfc-1035`: current. Internet Standard, November 1987. The RFC Editor lists no RFC that obsoletes it, and lists updates. RFC 7766 also allows TCP first and RFC 9619 limits the question count; UDP on port 53 stands. Checked 2026-12-25.
- `rfc-5280`: current. Proposed Standard, May 2008. The RFC Editor lists no RFC that obsoletes it, and lists updates. RFC 6818 clarifies encodings and self-signed certificates; RFC 9549, 9598, 9608, 9618, 9925 and 10007 cover names in other scripts, revocation, policy checks, unsigned placeholders and CRL key usage; none changes the claims. Checked 2026-12-25.
- `rfc-6066`: current. Proposed Standard, January 2011. The RFC Editor lists no RFC that obsoletes it, and lists updates. RFC 8449 replaces a different extension, RFC 9325 gives usage advice, and RFC 9846 still has clients name the server in the ClientHello. Checked 2026-12-25.
- `rfc-6797`: current. Proposed Standard, November 2012. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-7748`: current. Informational, January 2016. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-7858`: current. Proposed Standard, May 2016. The RFC Editor lists no RFC that obsoletes it, and lists updates. RFC 8310 adds usage profiles; port 853 stands. Checked 2026-12-25.
- `rfc-791`: current. Internet Standard, September 1981. The RFC Editor lists no RFC that obsoletes it, and lists updates. The updates concern the service field and the identification field. Checked 2026-12-25.
- `rfc-8404`: current. Informational, July 2018. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-8484`: current. Proposed Standard, October 2018. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-8555`: current. Proposed Standard, March 2019. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9000`: current. Proposed Standard, May 2021. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9001`: current. Proposed Standard, May 2021. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9065`: current. Informational, July 2021. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9076`: current. Informational, July 2021. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9110`: current. Internet Standard, June 2022. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9111`: current. Internet Standard, June 2022. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9112`: current. Internet Standard, June 2022. The RFC Editor lists no RFC that obsoletes it, and lists updates. RFC 9931 concerns protocol upgrades only. Checked 2026-12-25.
- `rfc-9114`: current. Proposed Standard, June 2022. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9293`: current. Internet Standard, August 2022. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9308`: current. Informational, September 2022. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9499`: current. Best Current Practice, March 2024. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9525`: current. Proposed Standard, November 2023. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9846`: current. Proposed Standard, July 2026. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `rfc-9849`: current. Proposed Standard, March 2026. The RFC Editor lists no RFC that obsoletes it. Checked 2026-12-25.
- `whatwg-fetch`: current. The Living Standard, live. Checked 2026-12-25.
- `whatwg-html`: current. The Living Standard; last updated 21 December 2026. Checked 2026-12-25.

## Limit overrides

None.
