```json fact-check
{
  "slug": "what-is-http",
  "hash": "f09abd63d1dc3ea35a6022975461795af315bf8282b58842004c60a6712febf0",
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
    "units[0].overview.facts[2] (Overview fact \"Rides on\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Shape\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "✅",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "✅",
    "units[0].steps[0] (step \"client-request\")": "✅",
    "units[0].steps[0].facts[0] (step \"client-request\", fact \"URL\")": "✅",
    "units[0].steps[0].facts[1] (step \"client-request\", fact \"Scheme\")": "✅",
    "units[0].steps[0].facts[2] (step \"client-request\", fact \"Host\")": "✅",
    "units[0].steps[0].facts[3] (step \"client-request\", fact \"Path\")": "✅",
    "units[0].steps[1] (step \"dns-resolution\")": "✅",
    "units[0].steps[1].facts[0] (step \"dns-resolution\", fact \"Asks\")": "✅",
    "units[0].steps[1].facts[1] (step \"dns-resolution\", fact \"Question\")": "✅",
    "units[0].steps[1].facts[2] (step \"dns-resolution\", fact \"Answer\")": "✅",
    "units[0].steps[1].facts[3] (step \"dns-resolution\", fact \"Takes\")": "✅",
    "units[0].steps[1].events[0] (event \"m1\")": "✅",
    "units[0].steps[1].events[1] (event \"m2\")": "✅",
    "units[0].steps[2] (step \"tcp-connection\")": "✅",
    "units[0].steps[2].facts[0] (step \"tcp-connection\", fact \"From\")": "✅",
    "units[0].steps[2].facts[1] (step \"tcp-connection\", fact \"To\")": "✅",
    "units[0].steps[2].facts[2] (step \"tcp-connection\", fact \"Messages\")": "✅",
    "units[0].steps[2].facts[3] (step \"tcp-connection\", fact \"Then\")": "✅",
    "units[0].steps[2].events[0] (event \"m3\")": "✅",
    "units[0].steps[2].events[1] (event \"m4\")": "✅",
    "units[0].steps[2].events[2] (event \"m5\")": "✅",
    "units[0].steps[3] (step \"http-exchange\")": "✅",
    "units[0].steps[3].facts[0] (step \"http-exchange\", fact \"Request line\")": "✅",
    "units[0].steps[3].facts[1] (step \"http-exchange\", fact \"Host\")": "✅",
    "units[0].steps[3].facts[2] (step \"http-exchange\", fact \"Status\")": "✅",
    "units[0].steps[3].facts[3] (step \"http-exchange\", fact \"Content-Type\")": "✅",
    "units[0].steps[3].events[0] (event \"m6\")": "✅",
    "units[0].steps[3].events[1] (event \"m7\")": "✅",
    "units[0].steps[3].events[2] (event \"files-1\")": "✅",
    "units[0].steps[4] (step \"render-page\")": "✅",
    "units[0].steps[4].facts[0] (step \"render-page\", fact \"Requests\")": "✅",
    "units[0].steps[4].facts[1] (step \"render-page\", fact \"Types\")": "✅",
    "units[0].steps[4].facts[2] (step \"render-page\", fact \"Same connection\")": "✅",
    "units[0].steps[4].facts[3] (step \"render-page\", fact \"Unchanged files\")": "✅",
    "units[0].steps[4].events[0] (event \"m8\")": "✅",
    "units[0].steps[4].events[1] (event \"m9\")": "✅",
    "units[0].steps[4].events[2] (event \"files-2\")": "✅",
    "units[0].steps[4].events[3] (event \"m10\")": "✅",
    "units[0].steps[4].events[4] (event \"m11\")": "✅",
    "units[0].steps[4].events[5] (event \"files-3\")": "✅",
    "units[0].steps[0].deep[0] (step \"client-request\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"dns-resolution\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"tcp-connection\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"http-exchange\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"render-page\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-2\")": "✅",
    "units[0].learn.lead[1] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-client\")": "✅",
    "units[0].learn.terms[1] (\"term-url\")": "✅",
    "units[0].learn.terms[2] (\"term-ip\")": "✅",
    "units[0].learn.terms[3] (\"term-tcp\")": "✅",
    "units[0].learn.terms[4] (\"term-method\")": "✅",
    "units[0].learn.terms[5] (\"term-path\")": "✅",
    "units[0].learn.terms[6] (\"term-headers\")": "✅",
    "units[0].learn.terms[7] (\"term-status\")": "✅",
    "units[0].learn.terms[8] (\"term-html\")": "✅",
    "units[0].learn.terms[9] (\"term-rendering\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.why[2] (\"why-3\")": "✅",
    "units[0].learn.why[3] (\"why-4\")": "✅",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-port\")": "✅",
    "units[0].learn.facts[1] (\"fact-rides\")": "✅",
    "units[0].learn.facts[2] (\"fact-used\")": "✅",
    "units[0].learn.facts[3] (\"fact-url\")": "✅",
    "units[0].learn.facts[4] (\"fact-request\")": "✅",
    "units[0].learn.facts[5] (\"fact-response\")": "✅",
    "units[0].learn.facts[6] (\"fact-type\")": "✅",
    "units[0].learn.facts[7] (\"fact-methods\")": "✅",
    "units[0].learn.facts[8] (\"fact-status\")": "✅",
    "units[0].learn.facts[9] (\"fact-versions\")": "✅",
    "units[0].learn.facts[10] (\"fact-defined\")": "✅",
    "units[0].learn.facts[11] (\"fact-dns\")": "✅",
    "units[0].learn.facts[12] (\"fact-tcp\")": "✅",
    "units[0].learn.facts[13] (\"fact-files\")": "✅",
    "units[0].learn.facts[14] (\"fact-osi\")": "✅",
    "units[0].practice[0].options[0] (question \"status-404\")": "✅",
    "units[0].practice[0].options[1] (question \"status-404\")": "✅",
    "units[0].practice[0].options[2] (question \"status-404\")": "✅",
    "units[0].practice[1].options[0] (question \"more-files\")": "✅",
    "units[0].practice[1].options[1] (question \"more-files\")": "✅",
    "units[0].practice[1].options[2] (question \"more-files\")": "✅",
    "units[0].practice[0].prompt (question \"status-404\")": "✅",
    "units[0].practice[1].prompt (question \"more-files\")": "✅"
  },
  "sources": [
    {
      "id": "cloudflare-network-layers",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-media-types",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-app-gateway",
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
      "id": "rfc-3986",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6265",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6335",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-791",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9000",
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
      "id": "rfc-9113",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9114",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9205",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9293",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9499",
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
    },
    {
      "id": "whatwg-url",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 156,
    "digest": "bb85178f074a4c6b7b7f0671b5ed431402a8fa683150370707ecb6ece058fd04",
    "files": {
      "cloudflare-network-layers": "048e93c675a2e21e33c7a1f514a1a4f53ad46c4f794873f523afac3f9bb123ee",
      "microsoft-app-gateway": "4530c1b3270e7ccc7e10085f63be23791ee71d428cc3decac1a513c2c9bf4e6f",
      "rfc-3986": "3102dae4b68cebe40337730312fcb612297b8928547267e8b3d1ee6002b2d683",
      "whatwg-url": "1d7a626300d39ba08079d9a9dc2eee65874147d28eea45b03ac153db414b524e",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "rfc-9111": "aeb52adb3279d5f23dae34f68af11bd5cef0a0aff7ffcd014c9ca93c5302cf3e",
      "rfc-1034": "d6b10a71441df879cc2817d23f2dad120c8a5f87e74eba1e4ed4b743a76a891a",
      "rfc-1035": "d14ae809fc9b41bbcae26bb38c937c9515808b944f3252b00de9fe0e95f4fdfb",
      "rfc-6335": "a78d74017b69a480034b81a8951f05ea35841ae4769ab4fe9787ecc689fb783a",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-9112": "e4f426bac6206b67fdf9e0da826154f70588db2133a0a86b15cde4ff725d8937",
      "rfc-9114": "6b84555c88eeebcf5d2b2e1d9d7b58630abc97ab877b2cf62dee4cd635db34e4",
      "rfc-9113": "a00ef91b64e111a282e77ec66980f5242e77c0bb5e33e0927e3b6757080506de",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "whatwg-html": "6a62acd82e18b4f95a7a3635563b93d8dee2580c664f1a1bbd9b1d1dabca980a",
      "rfc-9499": "270b62df854911dddd246f6c081952106897983a5e02dfe8b3819d72843d9ab1",
      "rfc-6265": "dc4177094813e85a44a7897b892b76bc09160b3a03aea44f0f511f3a98f91933",
      "rfc-9000": "f88aae47f8b18e102024916e975e919201d8dde689cba79b01079eaedd402e22",
      "rfc-9205": "43f73e1abf672f4183892a022efe9e71fd40d2def597e546cfb3c035990e2675",
      "iana-media-types": "ee8859a90d9154dfd3bd5eadfa7db8980fe594afaa393db9fc1933fc02d5ba79",
      "whatwg-fetch": "42df5bfd09d7878cd3e1f14201aebb0c7e0648f9ff537d57abca449a19fcc8da"
    }
  },
  "items": {
    "title": "67499fe6da59d1f10d5a1d86aae49e4dc8c4c1c02977449d86718f2ae77cd565",
    "units[0].name": "95303fe9cdbcafdfdacc2cac5c7ad942d0fb6fe3405ec785b1db48777c4293c2",
    "units[0].osi": "392d58dee0db6171e5f5d839d99c37d69da9c53b5782c8b4a4d4d583f3c8ead3",
    "backing (the lesson's subtitle and summary)": "eb08f130c132b41fc5f519ec9dcb03b3d184a8a1de8f600ebc676c0569aeb89c",
    "units[0].backing (the unit's full name and purpose)": "aef5cff9405e70942f26e558febd6924a79e4ff941d14af96ac3e1d50497b5dc",
    "units[0].scene.backing (the scene)": "618c36a67a6106fcddaf44f0ab8373b959d74370c6faaa36439b19591afe302e",
    "units[0].overview.hookBacking (the Overview hook)": "3b177af7977bcd9366d503fbbd0511e6a1b14b0867f29e3618d74371bdea224d",
    "units[0].overview.backing (the Overview description)": "8f2afbc3d3065523c977deba9916cbae4ee7f14cac1237acb49c368d79f07525",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "4d33cafd39095c98a41a758e89833a67815f4e1e432bf7e754d872bed26585f8",
    "units[0].overview.facts[1] (Overview fact \"Port\")": "1571a8b21b714f492b556113b30ba742cdc79e2ef5d5d3a147d17088dd4bb116",
    "units[0].overview.facts[2] (Overview fact \"Rides on\")": "9032eb29d349e50dce5156042ceb37905bd6cfaa76090434dbe2d9547710a89e",
    "units[0].overview.facts[3] (Overview fact \"Shape\")": "e241f125ac7cf139fd668a925e48a46faf825fff3969b5547ae1d323001b7472",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "33728f08a7c17d7e8aa226ec05570ccda2c731484659b99d2c5c6741af4efdf4",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "84524852a0ccd399f76ccbda8394100e77f0242a9391c9981005c2e3f5a98b8e",
    "units[0].steps[0] (step \"client-request\")": "badb3f5ebc9dec8e8b2097b456a14e45c24a901b7a7e4a201dac94ea2e71fc90",
    "units[0].steps[0].facts[0] (step \"client-request\", fact \"URL\")": "d0b3d817594b141ca0a5bf454ac248583e22e6fd0b06b504ae47d2b2978ad9b6",
    "units[0].steps[0].facts[1] (step \"client-request\", fact \"Scheme\")": "fda2c19f0bb524d6906c0f3bbe7df8f500ec2348fb4a5d19c7051cff62c0c561",
    "units[0].steps[0].facts[2] (step \"client-request\", fact \"Host\")": "d02ec7cc791e8fb680e577e8e13b656b9f7061c72166775d74b633b07c346568",
    "units[0].steps[0].facts[3] (step \"client-request\", fact \"Path\")": "12eacf9f5593e591a9cf1d46c8c6c710f1ba565c695251aae7bd617e25dd1483",
    "units[0].steps[1] (step \"dns-resolution\")": "e0cd153c12b271ccdedc8b192eaba924cc4cfd6cddfdd502b60464cf00800b78",
    "units[0].steps[1].facts[0] (step \"dns-resolution\", fact \"Asks\")": "5d4ebc0953ab95bc3364e9b5660fbf8e92ea71351aee472068ddf6e1641547aa",
    "units[0].steps[1].facts[1] (step \"dns-resolution\", fact \"Question\")": "dd847fdf08ffc3f9f9f912d20e3b4da20970af545edd767e51d7f4988c368a90",
    "units[0].steps[1].facts[2] (step \"dns-resolution\", fact \"Answer\")": "58ef808c9123099de80fe0f9dace2c6a9bc76f2a8a3585f18f1c70aca7894231",
    "units[0].steps[1].facts[3] (step \"dns-resolution\", fact \"Takes\")": "228af08f8ba147e43012e97a90c7fa1df53f585e1617084c516434195214d549",
    "units[0].steps[1].events[0] (event \"m1\")": "18dba4be7be85a28b19c95228a320263d3f2cff87ce9cfd7312a7da738bc97f6",
    "units[0].steps[1].events[1] (event \"m2\")": "a7f4fe71c432734bac9a2ab92852c0ce5ed15a0986753ba4e06c847072ff066a",
    "units[0].steps[2] (step \"tcp-connection\")": "e4b2e3a2f1119e5abb73e2d871fc2b2f46968666ddc53b9796906f7934dbb701",
    "units[0].steps[2].facts[0] (step \"tcp-connection\", fact \"From\")": "59718adcc7df85cc8e7c09ea1bde3ab02f1e09b4cde15764bed893cd1ee254d1",
    "units[0].steps[2].facts[1] (step \"tcp-connection\", fact \"To\")": "f1d5f07c8dcb69b5c5da7b041774347aa0c6d523ac55250862e6a9c5f33c1413",
    "units[0].steps[2].facts[2] (step \"tcp-connection\", fact \"Messages\")": "76d9c2e2b76012e2d4c3f318dfbec9dfa34cc46caa54b9ee8b6bb18bd88654fd",
    "units[0].steps[2].facts[3] (step \"tcp-connection\", fact \"Then\")": "e63c59a1493d4fe5a18a186ebef78d63cf34821b8b0942560a0427101b859b95",
    "units[0].steps[2].events[0] (event \"m3\")": "f2602c215d7d6c240fa30def2f47fc582cc84f0f4b4404ee2079bc859d0a2cbb",
    "units[0].steps[2].events[1] (event \"m4\")": "fe5a59fd290a4d84caa4a41c02523cd749f1402ed87ddb04a75b2e4328f0c0fa",
    "units[0].steps[2].events[2] (event \"m5\")": "b5f140aab88666244b18d748c735efca660b6f4b04af948374a5d70d8f0d4e4b",
    "units[0].steps[3] (step \"http-exchange\")": "bcf6164d7a970290767144aa8e454f2125a5f3c33520063660716777a7cd1590",
    "units[0].steps[3].facts[0] (step \"http-exchange\", fact \"Request line\")": "10f43fd69c98f794e7502a6c169a7edc1efc2d6d72fd2478a6e16a071a1af868",
    "units[0].steps[3].facts[1] (step \"http-exchange\", fact \"Host\")": "dbfb9207decaacfb9e666ee6f00c88cac9a84e91af8b4751adaf0d5323be933d",
    "units[0].steps[3].facts[2] (step \"http-exchange\", fact \"Status\")": "507533b38786c01610fdc80ddf097bb6166b08181b966869c2d63abe75f20271",
    "units[0].steps[3].facts[3] (step \"http-exchange\", fact \"Content-Type\")": "45a27b3798ae9edf2f52c66cb129affdcbb58f7db56bbb53fd28afee6d790f30",
    "units[0].steps[3].events[0] (event \"m6\")": "c0e7fe589dd77c26c8689a0fa617040bb7bdf023626bebba3fe9be52d767d21f",
    "units[0].steps[3].events[1] (event \"m7\")": "f74912b7d715a5c48d4c8df8b38b953df676239ae5b18d2922034e74f261ed69",
    "units[0].steps[3].events[2] (event \"files-1\")": "4b3c1e119594b3cda20c06f39776200e0cc6998d02b795013402230831e1b38f",
    "units[0].steps[4] (step \"render-page\")": "8d55336b370e43903a0a338556b5042edb951c0bee5292737cb00bcbce14c4fc",
    "units[0].steps[4].facts[0] (step \"render-page\", fact \"Requests\")": "7587c164feead7c7f04a5730f9a358efb0b00fe1658ecbaf45da7cde0814ac64",
    "units[0].steps[4].facts[1] (step \"render-page\", fact \"Types\")": "10e99cadb52c1257c20b44782b163c7c050a9a18f312a091491de519ed8ee4c7",
    "units[0].steps[4].facts[2] (step \"render-page\", fact \"Same connection\")": "5548ee10b722f0eac169032c1080cb5c072b2a43da51f27ccc0a9d962b3beb2f",
    "units[0].steps[4].facts[3] (step \"render-page\", fact \"Unchanged files\")": "efd1a0efe1153a1e2f9110e887ac751ea9d39a7ba1fbfab35cb5a4bf7783d207",
    "units[0].steps[4].events[0] (event \"m8\")": "6900a8670437ce8dbe8ba59e00721797dd9e4dee464d7e339aacd85be584bb90",
    "units[0].steps[4].events[1] (event \"m9\")": "e7afb57c61b917e132719744d85871952e0005df0927af1849a434a3f7f49647",
    "units[0].steps[4].events[2] (event \"files-2\")": "d95fe96388ca30557702ea70286d3f00721634fe9876b6fdf783cfab9871ecbd",
    "units[0].steps[4].events[3] (event \"m10\")": "afbe2cf08af112b73d5f60f6570ca00b729487972e066cb6ca1c6a2865f883c0",
    "units[0].steps[4].events[4] (event \"m11\")": "947875168d5f2152fb23398541c85bfabdd91ab95d2bac778e5b46a3fb50c25b",
    "units[0].steps[4].events[5] (event \"files-3\")": "40154b1c2675d0464a768c2c3f660f7e2e2b0d9c73bfefe26dbd3f2a186410bc",
    "units[0].steps[0].deep[0] (step \"client-request\", Go deeper)": "85180c36be3c5f579a615c7637cda036756ea59b99f25f9255ca381730b5a307",
    "units[0].steps[1].deep[0] (step \"dns-resolution\", Go deeper)": "8853f0b353495144c0a91a932520c6232e8bd62cd490ae91ed64c9a219447bb4",
    "units[0].steps[2].deep[0] (step \"tcp-connection\", Go deeper)": "f92aed280d785e25d4e539725a94ffca1c765fad0927300548f0c0d4bef4b4a7",
    "units[0].steps[3].deep[0] (step \"http-exchange\", Go deeper)": "7794919c8da45b017666d3936e69781c2034a13ce8a0dd598e999e897f79b3d4",
    "units[0].steps[4].deep[0] (step \"render-page\", Go deeper)": "5e224c239877690577cd195ef0e3ad692a04f285a594bb4773c0b41eaba02f41",
    "units[0].learn.lead[0] (\"lead-2\")": "6c4db94379b41d371483451b5a54ca388a71617f882f88e462c62d84a6ed7f60",
    "units[0].learn.lead[1] (\"lead-1\")": "1b62afd2d5f157d8bd4502a2c58b58d5bcc72ea5f8badc1054fc4dc54f172218",
    "units[0].learn.terms[0] (\"term-client\")": "8f20b3d76b5cbdd8246dfb7901cd705759fc542268dc0c3a6539cb767906bbfb",
    "units[0].learn.terms[1] (\"term-url\")": "59c04f50059c941146cfef5f39c89dd781a30be23fd498222454e3bbabfdda7e",
    "units[0].learn.terms[2] (\"term-ip\")": "9d9fb4dd08a735caf2094d3fd4777c6dbb91cf5b62b91e0262781180f92e18af",
    "units[0].learn.terms[3] (\"term-tcp\")": "1ff112aa343fd4d7acacafe5921339ba4129da09df292792f1bba495f3740244",
    "units[0].learn.terms[4] (\"term-method\")": "e5d70b0d45d8e80eb6480c83316950ee9d05b89b8b5daa9b778bd01bd3987190",
    "units[0].learn.terms[5] (\"term-path\")": "d1d9298ff4a0ab140b742ea249844d0c1723e0570caee1ac12934242308e66d3",
    "units[0].learn.terms[6] (\"term-headers\")": "2a0871b55ac84c3b0760fcae662c9f0d10b199b1db231976cea33f0dc9779621",
    "units[0].learn.terms[7] (\"term-status\")": "5c6f2e52dc170737afed4deecbbe78710c3ff2fffa487d03a95e3ca599f7e1ca",
    "units[0].learn.terms[8] (\"term-html\")": "4ff8c3fd8d12af83eebe688f7707d4d6adf7d7ccb86db04f635840f96241ff60",
    "units[0].learn.terms[9] (\"term-rendering\")": "6bb4ec81c18e31fd39e59a87723a06db133b78f3a831704fb43a2b9ff096d267",
    "units[0].learn.pattern (\"pattern\")": "7f87b538b5da0d533c8f5cae0ace8659a8c2f9656534fbf20f1dd8c3061ba3d1",
    "units[0].learn.why[0] (\"why-1\")": "eda2aa3f9388ce2d8e2a7f08dbf06e7e92385edc7eb6b6b10cc9a7dbef92c87e",
    "units[0].learn.why[1] (\"why-2\")": "25e7e1a4b4705cebbb4adda17f254632f5d6ab608d665d8204140f68233646f1",
    "units[0].learn.why[2] (\"why-3\")": "bdb563e0fddb480b04ea46c2a14d72d5773ed7851df15e282aa7f1ad14b8be82",
    "units[0].learn.why[3] (\"why-4\")": "8601790f18d283a68df528b8c701005a5791e4916300465e65989334618b6e58",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "40b5989ef03141a70571da914c117aed980d2ff0874ea36a24c46539379214a0",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "7b908d59dbefabaeddf2ee5172b7112c3f564b7d571e71f21d1e7b903b7f31f3",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "48a189422554da79d9ca111dc44c675f55da9e014cc7e2969de8e841591066c7",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "16905d71639fd76ce67677c80d39a9eba03242b778debded1593be6c8e8d760c",
    "units[0].learn.facts[0] (\"fact-port\")": "ab93e388c8c0939ad80a1e7c2c8f49565ee03307202f7631fc08a3fdce8631e8",
    "units[0].learn.facts[1] (\"fact-rides\")": "b8e61de4ca821f45cddb88258179a8b3140f41e4192f8951c3d27edab066d171",
    "units[0].learn.facts[2] (\"fact-used\")": "7aea9ea2edfd9e3c2e3f78943b3fb2b4e0590058cd6635e0a89f70581a753998",
    "units[0].learn.facts[3] (\"fact-url\")": "7e2ca255e13b454b1f9a3df8b83e1e51b1a0e0723681859cf96c4481d4489ca4",
    "units[0].learn.facts[4] (\"fact-request\")": "5ba4553208b5472cd8a49ec88b47e94c23496e5592096beb0532ef9879b4737e",
    "units[0].learn.facts[5] (\"fact-response\")": "9b30e1207a21c16d1c5830af460d9b102086a5b4369202f0b86fc682eb9b0458",
    "units[0].learn.facts[6] (\"fact-type\")": "2d2dfe57a1a714d99f0a0f06c4774ca7998b3ddacff6a06c23412ce3f763d4f3",
    "units[0].learn.facts[7] (\"fact-methods\")": "4052c8ff4d5800b95653daf4be6e9107d4deca543c38f0d700fcddce0753d69b",
    "units[0].learn.facts[8] (\"fact-status\")": "3aa6643c3213c23e30e3661ef06d1e1e67d95b10602d469bf9eac1a6b5e61bce",
    "units[0].learn.facts[9] (\"fact-versions\")": "9671da33c6ff2fa74b9553b820976fc6b00df4f274e65de045d025b6d5f27616",
    "units[0].learn.facts[10] (\"fact-defined\")": "a5e4bb0654326c22e1998cabcfe891ffab07b916f582731f9af5fb452f8509dc",
    "units[0].learn.facts[11] (\"fact-dns\")": "b0093d74ef44a5cd700570de5a15e253cf2edd514bf6b397c9ca0a509ee78840",
    "units[0].learn.facts[12] (\"fact-tcp\")": "8679cca32a970370bd763d0b2f81780f6c34fd537292fcfc2a25fbbee527a52e",
    "units[0].learn.facts[13] (\"fact-files\")": "320fb9f006de93142809f0615877ad4ae67fbe0891fbcffbd37df4d6e919dec8",
    "units[0].learn.facts[14] (\"fact-osi\")": "87250c472f8f4e1092e05e74fcd5c8cc24b1be456a1aff74c9646f0905bcd633",
    "units[0].practice[0].options[0] (question \"status-404\")": "d0a2917ba5608d12c75c36555fb067b25e0bce6c92f7da6308bf511e0dd561fa",
    "units[0].practice[0].options[1] (question \"status-404\")": "be0b74babd0b867129d6dbbc72ceba18b193b4ddc3236458cc6bf11741714253",
    "units[0].practice[0].options[2] (question \"status-404\")": "cf8a62a5dae178ecd44acba1f5bad449a172afdad514fe5f053390d088496fc3",
    "units[0].practice[1].options[0] (question \"more-files\")": "b49a3c3b124349f6128b8eecf6e77df3b0bfa5b5c944ded201477077e9113651",
    "units[0].practice[1].options[1] (question \"more-files\")": "c84ea29079021021cd1f3129df9a8bd0eb05fc8ea89c1ee88aa429df80c19c27",
    "units[0].practice[1].options[2] (question \"more-files\")": "ca95c771a8746df2c75557b3fd4e775ceaf49da4c599dab7fe5bddf233103ccd",
    "units[0].practice[0].prompt (question \"status-404\")": "b48563dd49fe8aa9dfca3c52e5c272341a982f39919f2083fb697f58796204b5",
    "units[0].practice[1].prompt (question \"more-files\")": "6abe17955c1b37d34324b2f192b467757a1cae3d1f08f31ef0848614467587d9"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: what-is-http

## Claims

### units[0].osi — ✅

Text: OSI layer 7.

- `cloudflare-network-layers` §Network Layers
  > 7 Application layer … HTTP, DNS
- `microsoft-app-gateway` §What is Azure Application Gateway?
  > Application Gateway makes intelligent routing decisions based on HTTP request attributes like
  > URL paths and host headers. … Application Gateway operates at the application layer (OSI layer
  > 7)
- Note: Two publishers place HTTP at layer 7. Neither page is a standard, but both are the vendors' own current documentation, and no source read in this run places HTTP at another layer.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].steps[0].deep[0] (step "client-request", Go deeper) — ✅

Text: A URL has parts: the scheme (http), the host (example.net), an optional port (80 is assumed for http, 443 for https), the path (/), and sometimes a query (?q=…) and a fragment (#top). Before going to the network, the browser can look in its cache first; a fresh saved copy can mean no request at all.

- `rfc-3986` §3
  > The generic URI syntax consists of a hierarchical sequence of components referred to as the
  > scheme, authority, path, query, and fragment. … hier-part = "//" authority path-abempty
- `whatwg-url` §4.1
  > The following table lists how valid URL strings, when parsed, map to a URL’s components. …
  > Scheme Host Port Path Query Fragment
- `rfc-9110` §4.2.1
  > If the port subcomponent is empty or not given, TCP port 80 (the reserved port for WWW services)
  > is the default.
- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP over
  > TLS) is the default.
- `whatwg-url` §4.2
  > The default port for a special scheme is listed in the second column on the same row. … "http"
  > 80 "https" 443
- `rfc-9110` §7.3.1
  > If the client has a cache [CACHING] and the request can be satisfied by it, then the request is
  > usually directed there first.
- `rfc-9111` §4.2
  > When a response is fresh, it can be used to satisfy subsequent requests without contacting the
  > origin server, thereby improving efficiency.
- Note: Defining: RFC 3986 (STD 66) defines the URI and URL syntax and its components; RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes; RFC 9111 (STD 98) defines HTTP caching, freshness and validation.
- Note: The port sits inside the authority part, and userinfo is left out. Whether a saved copy exists, and whether it is still fresh, is left to the wording.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].steps[1].deep[0] (step "dns-resolution", Go deeper) — ✅

Text: This is a DNS query for the A record of example.net, sent over UDP to port 53. If the laptop looked the name up recently, its own cache can answer, with no message sent.

- `rfc-1034` §5.2.1
  > Host name to host address translation. … Given a character string, the caller wants one or more
  > 32 bit IP addresses.  Under the DNS, it translates into a request for type A RRs.
- `rfc-1035` §3.2.2
  > A 1 a host address
- `rfc-1035` §4.2.1
  > Messages sent using UDP user server port 53 (decimal). … is the recommended method for standard
  > queries in the Internet.
- `rfc-1034` §5.1
  > The resolver is located on the same machine as the program that requests the resolver's services
  > … A very important goal of the resolver is to eliminate network delay and name server load from
  > most requests by answering them from its cache of prior results.
- Note: Defining: RFC 1034 (STD 13) defines the DNS resolver, its functions and its cache; RFC 1035 (STD 13) defines the A record type and DNS transport on port 53.
- Note: Simplified: DNS may also run over TCP or an encrypted transport, and a browser usually asks for an IPv6 address too. RFC 7766, which updates RFC 1035, lets a resolver start with TCP but still describes most DNS traffic as UDP.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].steps[2].deep[0] (step "tcp-connection", Go deeper) — ✅

Text: The laptop uses a temporary port of its own (here 50310) and connects to port 80, the standard port for plain HTTP. The three messages are SYN, SYN-ACK and ACK. Once it’s open, many requests can share the connection; HTTP/1.1 keeps it open by default.

- `rfc-6335` §6
  > the Dynamic Ports, also known as the Private or Ephemeral Ports, from 49152-65535 (never
  > assigned)
- `rfc-6335` §8.1.2
  > Application software may simply use any dynamic port that is available on the local host,
  > without any sort of assignment.
- `rfc-9110` §4.2.1
  > If the port subcomponent is empty or not given, TCP port 80 (the reserved port for WWW services)
  > is the default.
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection. … TCP Peer A begins
  > by sending a SYN segment … TCP Peer B sends a SYN and acknowledges the SYN it received from TCP
  > Peer A. … TCP Peer A responds with an empty segment containing an ACK for TCP Peer B's SYN
- `rfc-9293` §3.5.1
  > A SYN-ACK is returned (line 3)
- `rfc-9112` §9.3
  > HTTP/1.1 defaults to the use of "persistent connections", allowing multiple requests and
  > responses to be carried over a single connection.
- Note: Defining: RFC 6335 (BCP 165) defines the port number ranges and their use; RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes; RFC 9293 (STD 7) defines TCP, its connection and its handshake; RFC 9112 (STD 99) defines the HTTP/1.1 message format, request target and connection handling.
- Note: 50310 is inside the dynamic range. The other updates to connection handling (RFC 9931 on protocol switching) do not touch this claim.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].steps[3].deep[0] (step "http-exchange", Go deeper) — ✅

Text: The request line is GET / HTTP/1.1, and in HTTP/1.1 the Host header (Host: example.net) is required, because one server can hold many sites. Other methods: POST sends data for the server to process, PUT and DELETE change things on the server, HEAD asks for headers only. Status codes come in five families: 1xx received, still going, 2xx success, 3xx more to do (301 look elsewhere, 304 use your saved copy), 4xx a problem with the request (403, 404), 5xx a problem on the server (500, 503).

- `rfc-9112` §3
  > A request-line begins with a method token, followed by a single space (SP), the request-target,
  > and another single space (SP), and ends with the protocol version.
- `rfc-9112` §3.2
  > A client MUST send a Host header field (Section 7.2 of [HTTP]) in all HTTP/1.1 request messages.
- `rfc-9110` §7.2
  > The "Host" header field in a request provides the host and port information from the target URI,
  > enabling the origin server to distinguish among resources while servicing requests for multiple
  > host names.
- `rfc-9110` §9.3.2
  > The HEAD method is identical to GET except that the server MUST NOT send content in the
  > response.
- `rfc-9110` §9.3.3
  > The POST method requests that the target resource process the representation enclosed in the
  > request according to the resource's own specific semantics.
- `rfc-9110` §9.3.4
  > The PUT method requests that the state of the target resource be created or replaced with the
  > state defined by the representation enclosed in the request message content.
- `rfc-9110` §9.3.5
  > The DELETE method requests that the origin server remove the association between the target
  > resource and its current functionality.
- `rfc-9110` §15
  > 1xx (Informational): The request was received, continuing process … 2xx (Successful): The
  > request was successfully received, understood, and accepted … 3xx (Redirection): Further action
  > needs to be taken in order to complete the request … 4xx (Client Error): The request contains
  > bad syntax or cannot be fulfilled … 5xx (Server Error): The server failed to fulfill an
  > apparently valid request
- `rfc-9110` §15.4.2
  > The 301 (Moved Permanently) status code indicates that the target resource has been assigned a
  > new permanent URI and any future references to this resource ought to use one of the enclosed
  > URIs.
- `rfc-9110` §15.4.5
  > the server is therefore redirecting the client to make use of that stored representation as if
  > it were the content of a 200 (OK) response.
- `rfc-9110` §15.5.4
  > The 403 (Forbidden) status code indicates that the server understood the request but refuses to
  > fulfill it.
- `rfc-9110` §15.5.5
  > The 404 (Not Found) status code indicates that the origin server did not find a current
  > representation for the target resource or is not willing to disclose that one exists.
- `rfc-9110` §15.6.1
  > The 500 (Internal Server Error) status code indicates that the server encountered an unexpected
  > condition that prevented it from fulfilling the request.
- `rfc-9110` §15.6.4
  > The 503 (Service Unavailable) status code indicates that the server is currently unable to
  > handle the request due to a temporary overload or scheduled maintenance, which will likely be
  > alleviated after some delay.
- Note: Defining: RFC 9112 (STD 99) defines the HTTP/1.1 message format, request target and connection handling; RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Each status code's meaning is shortened. PUT creates or replaces and DELETE removes, which the text covers as changing things on the server.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].steps[4].deep[0] (step "render-page", Go deeper) — ✅

Text: Browsers often fetch several files at once, over more than one connection. HTTP/2 and HTTP/3 let many requests share one connection at the same time. A file the browser already has can be checked instead of fetched: if it hasn’t changed, the server answers 304 Not Modified with no body.

- `rfc-9112` §9
  > Most clients maintain multiple connections in parallel, including more than one connection per
  > server endpoint.
- `rfc-9114` §1.1
  > Because HTTP/1.1 does not include a multiplexing layer, multiple TCP connections are often used
  > to service requests in parallel.
- `rfc-9114` §6.1
  > All client-initiated bidirectional streams are used for HTTP requests and responses. … at least
  > 100 request streams SHOULD be permitted at a time.
- `rfc-9113` §1
  > HTTP/2 addresses these issues by defining an optimized mapping of HTTP's semantics to an
  > underlying connection.  Specifically, it allows interleaving of messages on the same connection
- `rfc-9111` §4.3
  > it can use the conditional request mechanism (Section 13 of [HTTP]) in the forwarded request to
  > give the next inbound server an opportunity to choose a valid stored response to use, updating
  > the stored metadata in the process, or to replace the stored response(s) with a new response.
- `rfc-9110` §13.1.3
  > Transfer of the selected representation's data is avoided if that data has not changed.
- `rfc-9110` §15.4.5
  > the client, which made the request conditional, already has a valid representation … A 304
  > response is terminated by the end of the header section; it cannot contain content or trailers.
- Note: Defining: RFC 9112 (STD 99) defines the HTTP/1.1 message format, request target and connection handling; RFC 9114 defines HTTP/3; RFC 9113 defines HTTP/2 and its framing; RFC 9111 (STD 98) defines HTTP caching, freshness and validation; RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: The number of connections depends on the browser and the HTTP version.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.lead[0] ("lead-2") — ✅

Text: The browser requests a page or file from a web server, and the server sends back a response: a status code and, if that is 200 OK, the file.

- `rfc-9110` §3.4
  > A client sends requests to a server in the form of a "request" message with a method (Section 9)
  > and request target (Section 7.1). … A server responds to a client's request by sending one or
  > more "response" messages, each including a status code (Section 15).
- `rfc-9110` §15.3.1
  > The 200 (OK) status code indicates that the request has succeeded. … GET | the target resource
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Leaves out other successful codes and the bodies that error responses usually carry.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.lead[1] ("lead-1") — ✅

Text: In HTTP/1.1, both are plain text.

- `rfc-9114` §1.1
  > HTTP/1.1 ([HTTP/1.1]) uses whitespace-delimited text fields to convey HTTP messages.  While
  > these exchanges are human readable, using whitespace for message formatting leads to parsing
  > complexity
- `rfc-9110` §1.2
  > HTTP/1.1 was designed to refine the protocol's features while retaining compatibility with the
  > existing text-based messaging syntax
- Note: This is about the message format. The body of a response can be an image or compressed data, which the text leaves out; RFC 9114 describes the exchanges just as loosely. Two separate RFCs state it.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.terms[0] ("term-client") — ✅

Text: The program that sends requests, such as your browser / Client

- `rfc-9110` §3.3
  > An HTTP "client" is a program that establishes a connection to a server for the purpose of
  > sending one or more HTTP requests.
- `rfc-9110` §3.5
  > The term "user agent" refers to any of the various client programs that initiate a request. …
  > The most familiar form of user agent is the general-purpose Web browser
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.terms[1] ("term-url") — ✅

Text: The web address of a page or file / URL

- `rfc-3986` §1.1.3
  > The term "Uniform Resource Locator" (URL) refers to the subset of URIs that, in addition to
  > identifying a resource, provide a means of locating the resource by describing its primary
  > access mechanism (e.g., its network "location").
- Note: Defining: RFC 3986 (STD 66) defines the URI and URL syntax and its components.
- Note: The registered definition covers any resource, not only pages and files.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.terms[2] ("term-ip") — ✅

Text: The address a message is sent to / IP address

- `rfc-791` §2.3
  > The datagrams are routed from one internet module to another through individual networks based
  > on the interpretation of an internet address. … An address indicates where it is.
- `rfc-9110` §4.3.2
  > a client MAY attempt access by resolving the host identifier to an IP address, establishing a
  > TCP connection to that address on the indicated port, and sending over that connection an HTTP
  > request message containing a request target that matches the client's target URI (Section 7.1).
- Note: Defining: RFC 791 (STD 5) defines IPv4 and its addresses.
- Note: RFC 791 covers IPv4; the idea is the same for IPv6.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.terms[3] ("term-tcp") — ✅

Text: An agreed two-way path for data between two computers / TCP connection

- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections, though applications are free to
  > send data only unidirectionally, if they so choose.
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.  This procedure
  > normally is initiated by one TCP peer and responded to by another TCP peer.
- `rfc-9293` §4
  > connection A logical communication path identified by a pair of sockets.
- Note: Defining: RFC 9293 (STD 7) defines TCP, its connection and its handshake.
- Note: RFC 9293's own word for the path is logical; two-way comes from §2.2 and agreed from the handshake in §3.5.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.terms[4] ("term-method") — ✅

Text: What the request asks for: GET asks the server to send something / Method (GET)

- `rfc-9110` §9.1
  > it indicates the purpose for which the client has made this request and what is expected by the
  > client as a successful result.
- `rfc-9110` §9.3.1
  > The GET method requests transfer of a current selected representation for the target resource.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.terms[5] ("term-path") — ✅

Text: Which page or file on the site / Path

- `rfc-3986` §3.3
  > The path component contains data, usually organized in hierarchical form, that, along with data
  > in the non-hierarchical query component (Section 3.4), serves to identify a resource within the
  > scope of the URI's scheme and naming authority (if any).
- `rfc-9110` §4.2.1
  > The hierarchical path component and optional query component identify the target resource within
  > that origin server's namespace.
- Note: Defining: RFC 3986 (STD 66) defines the URI and URL syntax and its components.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.terms[6] ("term-headers") — ✅

Text: Extra information sent with a request or a response / Headers

- `rfc-9110` §6.3
  > Fields (Section 5) that are sent or received before the content are referred to as "header
  > fields" (or just "headers", colloquially). … Each header field might modify or extend message
  > semantics, describe the sender, define the content, or provide additional context.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.terms[7] ("term-status") — ✅

Text: A three-digit number in a response that says how the request went / Status code

- `rfc-9110` §15
  > The status code of a response is a three-digit integer code that describes the result of the
  > request and the semantics of the response, including whether the request was successful and what
  > content is enclosed (if any).
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.terms[8] ("term-html") — ✅

Text: The text that describes the page / HTML

- `whatwg-html` §1.3
  > HTML is the World Wide Web's core markup language.
- `whatwg-html` §1.10
  > HTML documents consist of a tree of elements and text.
- Note: Defining: the HTML Standard defines HTML, its rendering and render blocking.
- Note: Describes markup in a beginner's words.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.terms[9] ("term-rendering") — ✅

Text: Drawing the page from its HTML and styles / Rendering

- `whatwg-html` §15.1
  > In the absence of style-layer rules to the contrary (e.g. author style sheets), user agents are
  > expected to render an element so that it conveys to the user the meaning that the element
  > represents, as described by this specification.
- `whatwg-html` §4.6.8.23
  > The specified resource is a CSS style sheet that describes how to present the document.
- Note: Defining: the HTML Standard defines HTML, its rendering and render blocking.
- Note: The HTML Standard's rendering section says how elements and styles are presented; painting itself is spread over CSS specifications.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.pattern ("pattern") — ✅

Text: Client Request, DNS Resolution, TCP Connection, HTTP Exchange, Render. Opening a page over plain HTTP goes through these five, though a saved copy, a remembered name or an open connection can skip a step. The HTTP exchange repeats for every file the page needs from the server.

- `rfc-9110` §4.3.2
  > a client MAY attempt access by resolving the host identifier to an IP address, establishing a
  > TCP connection to that address on the indicated port, and sending over that connection an HTTP
  > request message containing a request target that matches the client's target URI (Section 7.1).
- `rfc-9110` §7.3.1
  > If the client has a cache [CACHING] and the request can be satisfied by it, then the request is
  > usually directed there first.
- `rfc-9111` §4.2
  > When a response is fresh, it can be used to satisfy subsequent requests without contacting the
  > origin server, thereby improving efficiency.
- `rfc-1034` §5.1
  > The resolver is located on the same machine as the program that requests the resolver's services
  > … A very important goal of the resolver is to eliminate network delay and name server load from
  > most requests by answering them from its cache of prior results.
- `rfc-9112` §9.3
  > HTTP/1.1 defaults to the use of "persistent connections", allowing multiple requests and
  > responses to be carried over a single connection.
- `whatwg-html` §15.1
  > In the absence of style-layer rules to the contrary (e.g. author style sheets), user agents are
  > expected to render an element so that it conveys to the user the meaning that the element
  > represents, as described by this specification.
- `whatwg-html` §4.2.4
  > The link element allows authors to link their document to other resources. … Each link created
  > for a link element is handled separately.
- `whatwg-html` §4.8.3
  > If the src attribute is present, it must contain a valid non-empty URL potentially surrounded by
  > spaces referencing a non-interactive, optionally animated, image resource
- `rfc-9499` §6
  > A resolver performs queries for a name, type, and class, and receives responses.  The logical
  > function is called "resolution".
- `rfc-9110` §3.9
  > The following example illustrates a typical HTTP/1.1 message exchange for a GET request (Section
  > 9.3.1)
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes; RFC 9111 (STD 98) defines HTTP caching, freshness and validation; RFC 1034 (STD 13) defines the DNS resolver, its functions and its cache; RFC 9112 (STD 99) defines the HTTP/1.1 message format, request target and connection handling; the HTML Standard defines HTML, its rendering and render blocking.
- Note: Browser details such as preconnecting, proxies and HTTPS upgrades are left out. The names are plain labels for the stages in RFC 9110 §4.3.2 plus drawing.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.why[0] ("why-1") — ✅

Text: Every web server follows the same HTTP rules, so a browser can open a site it has never seen.

- `rfc-9110` §1.1
  > HTTP hides the details of how a service is implemented by presenting a uniform interface to
  > clients that is independent of the types of resources provided.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Leaves out that a server and a browser must also share a version.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.why[1] ("why-2") — ✅

Text: Because HTTP/1.1 is plain text, you can read its messages yourself.

- `rfc-9114` §1.1
  > HTTP/1.1 ([HTTP/1.1]) uses whitespace-delimited text fields to convey HTTP messages.  While
  > these exchanges are human readable, using whitespace for message formatting leads to parsing
  > complexity
- `rfc-9110` §1.2
  > HTTP/1.1 was designed to refine the protocol's features while retaining compatibility with the
  > existing text-based messaging syntax
- Note: As with lead-1, it speaks of the message format, not of a binary or compressed body.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.why[2] ("why-3") — ✅

Text: Plain HTTP isn’t encrypted, so anyone on the way can read it.

- `rfc-9110` §4.3.2
  > This is a very weak sense of authority because it depends on both client-specific name
  > resolution mechanisms and communication that might not be secured from an on-path attacker.
- `rfc-9112` §11.4
  > HTTP relies on underlying transport protocols to provide message confidentiality when that is
  > desired. … The "https" scheme can be used to identify resources that require a confidential
  > connection
- `rfc-9110` §4.2.2
  > In this context, "secured" specifically means that the server has been authenticated as acting
  > on behalf of the identified authority and all HTTP communication with that server has
  > confidentiality and integrity protection that is acceptable to both client and server.
- Note: The sources put it as an absence of confidentiality and exposure to someone on the path; the text says the same in plain words.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.why[3] ("why-4") — ✅

Text: HTTPS fixes that.

- `rfc-9110` §4.2.2
  > In this context, "secured" specifically means that the server has been authenticated as acting
  > on behalf of the identified authority and all HTTP communication with that server has
  > confidentiality and integrity protection that is acceptable to both client and server.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: HTTPS protects the exchange itself, not every trace of it, such as the server's address.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.deep[0] ("deep-1", Learn's Go deeper) — ✅

Text: HTTP doesn’t remember anything between requests; each one stands alone.

- `rfc-9110` §3.3
  > HTTP is defined as a stateless protocol, meaning that each request message's semantics can be
  > understood in isolation
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Statelessness is a property of the protocol; the next statement says how sites get round it.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.deep[1] ("deep-2", Learn's Go deeper) — ✅

Text: Sites remember you with cookies: names and values the server asks the browser to send back with later requests.

- `rfc-6265` §1
  > Using the Set-Cookie header field, an HTTP server can pass name/value pairs and associated
  > metadata (called cookies) to a user agent.
- `rfc-6265` §3
  > In subsequent requests, the user agent returns a Cookie request header to the origin server.
  > The Cookie header contains cookies the user agent received in previous Set-Cookie headers.
- Note: Defining: RFC 6265 defines cookies.
- Note: Leaves out each cookie's scope and expiry.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.deep[2] ("deep-3", Learn's Go deeper) — ✅

Text: HTTP/1.1 is plain text, HTTP/2 sends the same meaning as binary frames, and HTTP/3 runs over QUIC, on UDP.

- `rfc-9114` §1.1
  > HTTP/1.1 ([HTTP/1.1]) uses whitespace-delimited text fields to convey HTTP messages.  While
  > these exchanges are human readable, using whitespace for message formatting leads to parsing
  > complexity
- `rfc-9110` §1.2
  > HTTP/1.1 was designed to refine the protocol's features while retaining compatibility with the
  > existing text-based messaging syntax
- `rfc-9113` §1
  > HTTP/2 addresses these issues by defining an optimized mapping of HTTP's semantics to an
  > underlying connection. … HTTP/2 also enables more efficient processing of messages through use
  > of binary message framing.
- `rfc-9114` §1
  > HTTP/3 supports the same semantics over a new transport protocol: QUIC.
- `rfc-9000` §1
  > QUIC packets are carried in UDP datagrams [UDP] to better facilitate deployment in existing
  > systems and networks.
- Note: Defining: RFC 9113 defines HTTP/2 and its framing; RFC 9114 defines HTTP/3.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.deep[3] ("deep-4", Learn's Go deeper) — ✅

Text: Drawing waits for a stylesheet the page links to before its body begins, if it applies to this screen, until it has loaded or failed, or a timeout passes.

- `whatwg-html` §4.6.8.23
  > A link element of this type is implicitly potentially render-blocking if the element was created
  > by its node document's parser. … If element's media attribute's value matches the environment
  > and element is potentially render-blocking, then block rendering on element. … Fire an event
  > named load at element. … Otherwise, fire an event named error at element. … Unblock rendering on
  > element.
- `whatwg-html` §3.1.6
  > A Document document allows adding render-blocking elements if document's content type is
  > "text/html" and the body element of document is null. … The current high resolution time given
  > document's relevant global object has not exceeded an implementation-defined timeout value.
- `whatwg-html` §8.1.7.3
  > Filter non-renderable documents: Remove from docs any Document object doc for which any of the
  > following are true: … doc is render-blocked;
- Note: Defining: the HTML Standard defines HTML, its rendering and render blocking.
- Note: Checked against each condition: media match, body not yet started, load or error, timeout.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[0] ("fact-port") — ✅

Text: Port / 80 (HTTPS: 443)

- `rfc-9110` §4.2.1
  > If the port subcomponent is empty or not given, TCP port 80 (the reserved port for WWW services)
  > is the default.
- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP over
  > TLS) is the default.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Default ports; another can be given in the URL.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[1] ("fact-rides") — ✅

Text: Rides on / TCP, which rides on IP (HTTP/3: QUIC, on UDP)

- `rfc-9112` §9
  > For example, the "http" URI scheme (Section 4.2.1 of [HTTP]) indicates a default connection of
  > TCP over IP, with a default TCP port of 80
- `rfc-9293` §2.2
  > The application byte-stream is conveyed over the network via TCP segments, with each TCP segment
  > sent as an Internet Protocol (IP) datagram.
- `rfc-9114` §1
  > HTTP/3 supports the same semantics over a new transport protocol: QUIC.
- `rfc-9000` §1
  > QUIC packets are carried in UDP datagrams [UDP] to better facilitate deployment in existing
  > systems and networks.
- `rfc-9110` §1.2
  > by using QUIC as a secure multiplexed transport over UDP instead of TCP.
- Note: Defining: RFC 9112 (STD 99) defines the HTTP/1.1 message format, request target and connection handling; RFC 9114 defines HTTP/3; RFC 9000 defines QUIC and its carriage in UDP.
- Note: TLS, which sits between HTTP and TCP for HTTPS, is left out.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[2] ("fact-used") — ✅

Text: Used for / web pages, and apps that talk to servers

- `rfc-9110` §1.2
  > HTTP has been the primary information transfer protocol for the World Wide Web since its
  > introduction in 1990.
- `rfc-9110` §3.5
  > The most familiar form of user agent is the general-purpose Web browser … Other common user
  > agents include … mobile apps
- `rfc-9205` §1
  > Applications other than Web browsing often use HTTP [HTTP] as a substrate, a practice sometimes
  > referred to as creating "HTTP-based APIs", "REST APIs", or just "HTTP APIs". … How does it
  > coexist with other uses of HTTP -- especially Web browsing?
- Note: RFC 9110 and RFC 9205 are different documents and each names both uses.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[3] ("fact-url") — ✅

Text: URL parts / scheme, host, port, path, query, fragment

- `rfc-3986` §3
  > The generic URI syntax consists of a hierarchical sequence of components referred to as the
  > scheme, authority, path, query, and fragment.
- `rfc-3986` §3.2
  > authority = [ userinfo "@" ] host [ ":" port ]
- `whatwg-url` §4.1
  > The following table lists how valid URL strings, when parsed, map to a URL’s components. …
  > Scheme Host Port Path Query Fragment
- Note: Defining: RFC 3986 (STD 66) defines the URI and URL syntax and its components; the URL Standard defines the URL record and its parts.
- Note: Userinfo is left out.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[4] ("fact-request") — ✅

Text: A request / a request line (method, target, version), then headers; for a GET sent straight to the server, the target is the path and any query, and / when the URL has no path; HTTP/1.1 requires a Host header, which names the site

- `rfc-9112` §3
  > A request-line begins with a method token, followed by a single space (SP), the request-target,
  > and another single space (SP), and ends with the protocol version.
- `rfc-9112` §3.2.1
  > When making a request directly to an origin server, other than a CONNECT or server-wide OPTIONS
  > request (as detailed below), a client MUST send only the absolute path and query components of
  > the target URI as the request-target.  If the target URI's path component is empty, the client
  > MUST send "/" as the path within the origin-form of request-target.
- `rfc-9112` §3.2
  > A client MUST send a Host header field (Section 7.2 of [HTTP]) in all HTTP/1.1 request messages.
- `rfc-9112` §2.1
  > An HTTP/1.1 message consists of a start-line followed by a CRLF and a sequence of octets in a
  > format similar to the Internet Message Format [RFC5322]: zero or more header field lines
  > (collectively referred to as the "headers" or the "header section"), an empty line indicating
  > the end of the header section, and an optional message body.
- `rfc-9110` §7.2
  > The "Host" header field in a request provides the host and port information from the target URI,
  > enabling the origin server to distinguish among resources while servicing requests for multiple
  > host names.
- Note: Defining: RFC 9112 (STD 99) defines the HTTP/1.1 message format, request target and connection handling; RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[5] ("fact-response") — ✅

Text: A response / a status line (version, status code and, optionally, a reason such as OK), then headers, then any content

- `rfc-9112` §4
  > The first line of a response message is the status-line, consisting of the protocol version, a
  > space (SP), the status code, and another space and ending with an OPTIONAL textual phrase
  > describing the status code.
- `rfc-9112` §2.1
  > An HTTP/1.1 message consists of a start-line followed by a CRLF and a sequence of octets in a
  > format similar to the Internet Message Format [RFC5322]: zero or more header field lines
  > (collectively referred to as the "headers" or the "header section"), an empty line indicating
  > the end of the header section, and an optional message body.
- `rfc-9110` §6.4
  > HTTP messages often transfer a complete or partial representation as the message "content": a
  > stream of octets sent after the header section
- Note: Defining: RFC 9112 (STD 99) defines the HTTP/1.1 message format, request target and connection handling; RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[6] ("fact-type") — ✅

Text: Content-Type / names a file’s media type, such as text/html, text/css or image/png

- `rfc-9110` §8.3
  > The "Content-Type" header field indicates the media type of the associated representation
- `iana-media-types` §Media Types, text
  > css text/css … html text/html
- `iana-media-types` §Media Types, image
  > png PNG image/png
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes; the IANA registry is where media types are registered.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[7] ("fact-methods") — ✅

Text: Some methods / GET, POST, PUT, DELETE, HEAD

- `rfc-9110` §9.1
  > This specification defines a number of standardized methods that are commonly used in HTTP, as
  > outlined by the following table. … | GET | Transfer a current representation of the … | HEAD |
  > Same as GET, but do not transfer the … | POST | Perform resource-specific processing on … | PUT
  > | Replace all current representations of the … | DELETE | Remove all current representations of
  > the
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[8] ("fact-status") — ✅

Text: Status families / 1xx received, still going; 2xx success (200 OK); 3xx more to do (304 Not Modified: use your saved copy); 4xx request problem; 5xx server problem

- `rfc-9110` §15
  > 1xx (Informational): The request was received, continuing process … 2xx (Successful): The
  > request was successfully received, understood, and accepted … 3xx (Redirection): Further action
  > needs to be taken in order to complete the request … 4xx (Client Error): The request contains
  > bad syntax or cannot be fulfilled … 5xx (Server Error): The server failed to fulfill an
  > apparently valid request
- `rfc-9110` §15.3.1
  > The 200 (OK) status code indicates that the request has succeeded.
- `rfc-9110` §15.4.5
  > the server is therefore redirecting the client to make use of that stored representation as if
  > it were the content of a 200 (OK) response.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[9] ("fact-versions") — ✅

Text: Major versions / HTTP/1.1, HTTP/2, HTTP/3

- `rfc-9110` §1.2
  > HTTP/1.1 was designed … HTTP/2 ([HTTP/2]) introduced … HTTP/3 ([HTTP/3]) provides … All three
  > major versions of HTTP rely on the semantics defined by this document.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[10] ("fact-defined") — ✅

Text: Defined in / RFC 9110 (the Hypertext Transfer Protocol’s shared meaning); RFC 9112, RFC 9113 and RFC 9114 (the versions)

- `rfc-9110` §Abstract
  > This document describes the overall architecture of HTTP, establishes common terminology, and
  > defines aspects of the protocol that are shared by all versions.
- `rfc-9110` §1.2
  > This revision of HTTP separates the definition of semantics (this document) and caching
  > ([CACHING]) from the current HTTP/1.1 messaging syntax ([HTTP/1.1]) to allow each major protocol
  > version to progress independently while referring to the same core semantics.
- `rfc-9112` §1
  > This document specifies how HTTP semantics are conveyed using the HTTP/1.1 message syntax,
  > framing, and connection management mechanisms.
- `rfc-9113` §Abstract
  > This specification describes an optimized expression of the semantics of the Hypertext Transfer
  > Protocol (HTTP), referred to as HTTP version 2 (HTTP/2).
- `rfc-9114` §1.2
  > This document defines HTTP/3: a mapping of HTTP semantics over the QUIC transport protocol
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes; RFC 9112 (STD 99) defines the HTTP/1.1 message format, request target and connection handling; RFC 9113 defines HTTP/2 and its framing; RFC 9114 defines HTTP/3.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[11] ("fact-dns") — ✅

Text: DNS resolution / a resolver turns a name into an IP address, which can take from milliseconds to seconds; UDP to port 53 is the recommended way to send a query, such as one for an A record

- `rfc-1034` §5.2.1
  > Host name to host address translation. … Given a character string, the caller wants one or more
  > 32 bit IP addresses.  Under the DNS, it translates into a request for type A RRs.
- `rfc-1035` §3.2.2
  > A 1 a host address
- `rfc-1035` §4.2.1
  > Messages sent using UDP user server port 53 (decimal). … is the recommended method for standard
  > queries in the Internet.
- `rfc-9499` §6
  > A resolver performs queries for a name, type, and class, and receives responses.  The logical
  > function is called "resolution".
- `rfc-9110` §4.3.2
  > the registered name is an indirect identifier for use with a name resolution service, such as
  > DNS, to find an address for an appropriate origin server.
- `rfc-1034` §5.1
  > the amount of time that a resolver will take to complete can vary quite a bit, from milliseconds
  > to several seconds.
- Note: Defining: RFC 1034 (STD 13) defines the DNS resolver, its functions and its cache; RFC 1035 (STD 13) defines the A record type and DNS transport on port 53.
- Note: RFC 7766 relaxes the rule to try UDP first and calls TCP a valid alternative, but does not withdraw RFC 1035's recommendation. An A record holds an IPv4 address.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[12] ("fact-tcp") — ✅

Text: TCP connection / HTTP/1.1 sends its messages over TCP, which needs a connection first; a handshake of three messages (SYN, SYN-ACK, ACK) opens it, and HTTP/1.1 keeps it open for more requests by default

- `rfc-9112` §9
  > For example, the "http" URI scheme (Section 4.2.1 of [HTTP]) indicates a default connection of
  > TCP over IP, with a default TCP port of 80
- `rfc-9293` §2.2
  > TCP is connection oriented
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection. … TCP Peer A begins
  > by sending a SYN segment … TCP Peer B sends a SYN and acknowledges the SYN it received from TCP
  > Peer A. … TCP Peer A responds with an empty segment containing an ACK for TCP Peer B's SYN
- `rfc-9293` §3.5.1
  > A SYN-ACK is returned (line 3)
- `rfc-9112` §9.3
  > HTTP/1.1 defaults to the use of "persistent connections", allowing multiple requests and
  > responses to be carried over a single connection.
- Note: Defining: RFC 9112 (STD 99) defines the HTTP/1.1 message format, request target and connection handling; RFC 9293 (STD 7) defines TCP, its connection and its handshake.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[13] ("fact-files") — ✅

Text: Other files / a page names more files, such as a stylesheet (how it looks) and images; each one the browser hasn’t saved is fetched with its own GET

- `whatwg-html` §4.6.8.23
  > The specified resource is a CSS style sheet that describes how to present the document.
- `whatwg-html` §4.8.3
  > If the src attribute is present, it must contain a valid non-empty URL potentially surrounded by
  > spaces referencing a non-interactive, optionally animated, image resource
- `whatwg-fetch` §2.2.5
  > A request has an associated method (a method). Unless stated otherwise it is `GET`. … A request
  > has an associated URL (a URL). … HTML’s <img src> … HTML’s <link rel=stylesheet>
- `rfc-9110` §9.3.1
  > The GET method requests transfer of a current selected representation for the target resource.
- `rfc-9111` §4.2
  > When a response is fresh, it can be used to satisfy subsequent requests without contacting the
  > origin server, thereby improving efficiency.
- Note: Defining: the Fetch Standard defines the request a browser makes, with its method and URL; RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes; RFC 9111 (STD 98) defines HTTP caching, freshness and validation.
- Note: A saved copy that has gone stale is checked with the server; files embedded in the HTML need no request.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].learn.facts[14] ("fact-osi") — ✅

Text: OSI layer / 7, application

- `cloudflare-network-layers` §Network Layers
  > 7 Application layer … HTTP, DNS
- `microsoft-app-gateway` §What is Azure Application Gateway?
  > Application Gateway makes intelligent routing decisions based on HTTP request attributes like
  > URL paths and host headers. … Application Gateway operates at the application layer (OSI layer
  > 7)
- Note: Two publishers, each its own current documentation; no source read in this run disagrees.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].practice[0].options[0] (question "status-404") — ✅

Text: The server found nothing at that path. Feedback: Right. 404 means the server answered, but found nothing at that path, or won’t say whether anything is there. (right: true)

- `rfc-9110` §15.5.5
  > The 404 (Not Found) status code indicates that the origin server did not find a current
  > representation for the target resource or is not willing to disclose that one exists.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Correct as the answer.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].practice[0].options[1] (question "status-404") — ✅

Text: The server is too busy to answer. Feedback: Not quite. A busy server may answer 503, a 5xx code. 404 means nothing was found at that path. (right: false)

- `rfc-9110` §15.6.4
  > The 503 (Service Unavailable) status code indicates that the server is currently unable to
  > handle the request due to a temporary overload or scheduled maintenance, which will likely be
  > alleviated after some delay.
- `rfc-9110` §15.5.5
  > The 404 (Not Found) status code indicates that the origin server did not find a current
  > representation for the target resource or is not willing to disclose that one exists.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Correctly marked as not the answer. A busy server is not obliged to send 503, which the word may allows for.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].practice[0].options[2] (question "status-404") — ✅

Text: The page came back fine. Feedback: Not quite. That’s 200 OK. 404 means nothing was found at that path. (right: false)

- `rfc-9110` §15.3.1
  > The 200 (OK) status code indicates that the request has succeeded.
- `rfc-9110` §15.5.5
  > The 404 (Not Found) status code indicates that the origin server did not find a current
  > representation for the target resource or is not willing to disclose that one exists.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Correctly marked as not the answer.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].practice[1].options[0] (question "more-files") — ✅

Text: They arrive inside the HTML. Feedback: Not quite. Here the HTML only names them, so the browser asks for each one. (right: false)

- `whatwg-html` §4.2.4
  > The link element allows authors to link their document to other resources. … The address of the
  > link(s) is given by the href attribute. … Each link created for a link element is handled
  > separately. … Fetch request with
- `whatwg-html` §4.8.3
  > If the src attribute is present, it must contain a valid non-empty URL potentially surrounded by
  > spaces referencing a non-interactive, optionally animated, image resource
- `whatwg-fetch` §2.2.5
  > The input to fetch is a request. … A request has an associated URL (a URL). … HTML’s <img src> …
  > HTML’s <link rel=stylesheet>
- Note: Correctly marked as not the answer. The HTML Standard and the Fetch Standard are two separate standards, and each ties the image and stylesheet elements to a request. Inline styles and data URLs are possible; the word Here limits the statement to this page.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].practice[1].options[1] (question "more-files") — ✅

Text: It sends a separate request for each file. Feedback: Yes. One GET per file; here they share the open connection. (right: true)

- `whatwg-fetch` §2.2.5
  > A request has an associated method (a method). Unless stated otherwise it is `GET`. … A request
  > has an associated URL (a URL). … HTML’s <img src> … HTML’s <link rel=stylesheet>
- `whatwg-html` §4.6.8.23
  > The specified resource is a CSS style sheet that describes how to present the document. … The
  > appropriate times to fetch and process this type of link are:
- `rfc-9110` §9.3.1
  > The GET method requests transfer of a current selected representation for the target resource.
- `rfc-9112` §9.3
  > HTTP/1.1 defaults to the use of "persistent connections", allowing multiple requests and
  > responses to be carried over a single connection.
- Note: Defining: RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes; RFC 9112 (STD 99) defines the HTTP/1.1 message format, request target and connection handling.
- Note: Correct as the answer. Fetch's table of initiators ties each element to a request.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

### units[0].practice[1].options[2] (question "more-files") — ✅

Text: It asks the DNS resolver for them. Feedback: Not quite. DNS turns the name into an address; it doesn’t hold the files. They come from the web server, one request each. (right: false)

- `rfc-1034` §5.2.1
  > Host name to host address translation. … Given a character string, the caller wants one or more
  > 32 bit IP addresses.  Under the DNS, it translates into a request for type A RRs.
- `rfc-9110` §4.3.2
  > a client MAY attempt access by resolving the host identifier to an IP address, establishing a
  > TCP connection to that address on the indicated port, and sending over that connection an HTTP
  > request message containing a request target that matches the client's target URI (Section 7.1).
- Note: Defining: RFC 1034 (STD 13) defines the DNS resolver, its functions and its cache; RFC 9110 (STD 97) defines HTTP semantics: clients, methods, header fields, status codes and the http and https schemes.
- Note: Correctly marked as not the answer. RFC 1034 lists what a resolver returns; the page's files are requested from the origin server.
- Note: Currency: every source cited here is current as of 2026-12-25; see Sources.

## Traced, example and unbacked parts

- title — ✅: No claim beyond the cited parts, and no false premise.
- units[0].name — ✅: No claim beyond the cited parts, and no false premise.
- backing (the lesson's subtitle and summary) — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].backing (the unit's full name and purpose) — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].scene.backing (the scene) — ✅: The table and log columns are labels; the addresses are RFC 1918 and RFC 5737 examples.
- units[0].overview.hookBacking (the Overview hook) — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].overview.backing (the Overview description) — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].overview.facts[0] (Overview fact "Used for") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].overview.facts[1] (Overview fact "Port") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].overview.facts[2] (Overview fact "Rides on") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].overview.facts[3] (Overview fact "Shape") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].overview.facts[4] (Overview fact "OSI layer") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].overview.facts[5] (Overview fact "This example") — ✅: Example data only.
- units[0].steps[0] (step "client-request") — ✅: The URL as the thing that says which protocol to use is a plain reading of its scheme part (fact-url) beside the HTTP and HTTPS ports (fact-port).
- units[0].steps[0].facts[0] (step "client-request", fact "URL") — ✅: Example data only.
- units[0].steps[0].facts[1] (step "client-request", fact "Scheme") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[0].facts[2] (step "client-request", fact "Host") — ✅: Example data only.
- units[0].steps[0].facts[3] (step "client-request", fact "Path") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[1] (step "dns-resolution") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[1].facts[0] (step "dns-resolution", fact "Asks") — ✅: Example data only.
- units[0].steps[1].facts[1] (step "dns-resolution", fact "Question") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[1].facts[2] (step "dns-resolution", fact "Answer") — ✅: Example data only.
- units[0].steps[1].facts[3] (step "dns-resolution", fact "Takes") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[1].events[0] (event "m1") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[1].events[1] (event "m2") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[2] (step "tcp-connection") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[2].facts[0] (step "tcp-connection", fact "From") — ✅: Example data only.
- units[0].steps[2].facts[1] (step "tcp-connection", fact "To") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[2].facts[2] (step "tcp-connection", fact "Messages") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[2].facts[3] (step "tcp-connection", fact "Then") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[2].events[0] (event "m3") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[2].events[1] (event "m4") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[2].events[2] (event "m5") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[3] (step "http-exchange") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[3].facts[0] (step "http-exchange", fact "Request line") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[3].facts[1] (step "http-exchange", fact "Host") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[3].facts[2] (step "http-exchange", fact "Status") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[3].facts[3] (step "http-exchange", fact "Content-Type") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[3].events[0] (event "m6") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[3].events[1] (event "m7") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[3].events[2] (event "files-1") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4] (step "render-page") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4].facts[0] (step "render-page", fact "Requests") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4].facts[1] (step "render-page", fact "Types") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4].facts[2] (step "render-page", fact "Same connection") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4].facts[3] (step "render-page", fact "Unchanged files") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4].events[0] (event "m8") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4].events[1] (event "m9") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4].events[2] (event "files-2") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4].events[3] (event "m10") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4].events[4] (event "m11") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].steps[4].events[5] (event "files-3") — ✅: Says nothing beyond the Learn parts it names; sizes, times, addresses and file names are example values.
- units[0].practice[0].prompt (question "status-404") — ✅: No claim beyond the cited parts, and no false premise.
- units[0].practice[1].prompt (question "more-files") — ✅: No claim beyond the cited parts, and no false premise.

## Sources

- `cloudflare-network-layers`: current. Live page, modified 2026-10-12. Checked 2026-12-25.
- `iana-media-types`: current. The live registry in its XML form, updated 2026-12-23. Checked 2026-12-25.
- `microsoft-app-gateway`: current. Live page, dated 2026-09-10, describing the current v2 product; only the older v1 is retired. Checked 2026-12-25.
- `rfc-1034`: current. RFC Editor index and info page: internet standard, not obsoleted, updated by RFC1101, RFC1183, RFC1348, RFC1876, RFC1982, RFC2065, RFC2181, RFC2308, RFC2535, RFC4033, RFC4034, RFC4035, RFC4343, RFC4592, RFC5936, RFC8020, RFC8482, RFC8767, RFC9471. The updates that could bear on the claims (RFC 7766 for transport, RFC 8767, RFC 9471, RFC 8482) were looked at; the claims hold. Checked 2026-12-25.
- `rfc-1035`: current. RFC Editor index and info page: internet standard, not obsoleted, updated by RFC1101, RFC1183, RFC1348, RFC1876, RFC1982, RFC1995, RFC1996, RFC2065, RFC2136, RFC2137, RFC2181, RFC2308, RFC2535, RFC2673, RFC2845, RFC3425, RFC3658, RFC4033, RFC4034, RFC4035, RFC4343, RFC5936, RFC5966, RFC6604, RFC7766, RFC8482, RFC8490, RFC8767, RFC9619. RFC 7766 (transport), RFC 8767, RFC 9619 and RFC 8482 were looked at; the claims hold. Checked 2026-12-25.
- `rfc-3986`: current. RFC Editor index and info page: internet standard, not obsoleted, updated by RFC7320, RFC8820. RFC 8820 (which replaced RFC 7320) is guidance on URI ownership; the components are unchanged. Checked 2026-12-25.
- `rfc-6265`: current. RFC Editor index and info page: proposed standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-6335`: current. RFC Editor index and info page: best current practice, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-791`: current. RFC Editor index and info page: internet standard, not obsoleted, updated by RFC1349, RFC2474, RFC6864. The updates concern the identification and type-of-service fields, not addressing. Checked 2026-12-25.
- `rfc-9000`: current. RFC Editor index and info page: proposed standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9110`: current. RFC Editor index and info page: internet standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9111`: current. RFC Editor index and info page: internet standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9112`: current. RFC Editor index and info page: internet standard, not obsoleted, updated by RFC9931. RFC 9931 covers switching protocols and CONNECT, and changes nothing the lesson says. Checked 2026-12-25.
- `rfc-9113`: current. RFC Editor index and info page: proposed standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9114`: current. RFC Editor index and info page: proposed standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9205`: current. RFC Editor index and info page: best current practice, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9293`: current. RFC Editor index and info page: internet standard, not obsoleted, no updates. Checked 2026-12-25.
- `rfc-9499`: current. RFC Editor index and info page: best current practice, not obsoleted, no updates. Checked 2026-12-25.
- `whatwg-fetch`: current. Living Standard, last updated 21 December 2026. Checked 2026-12-25.
- `whatwg-html`: current. Living Standard, last updated 21 December 2026. Checked 2026-12-25.
- `whatwg-url`: current. Living Standard, last updated 8 December 2026. Checked 2026-12-25.

## Limit overrides

None.
