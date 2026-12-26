```json fact-check
{
  "slug": "proxies",
  "hash": "952f9674b1f932d47a4537ed8fd67fec746fbd3dc2a18832f2064078d734b870",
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
    "units[0].overview.facts[0] (Overview fact \"Does\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Forward proxy\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Reverse proxy\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"The site sees\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "✅",
    "units[0].steps[0] (step \"straight\")": "✅",
    "units[0].steps[0].facts[0] (step \"straight\", fact \"Your laptop\")": "✅",
    "units[0].steps[0].facts[1] (step \"straight\", fact \"The site sees\")": "✅",
    "units[0].steps[0].facts[2] (step \"straight\", fact \"Can read the request\")": "✅",
    "units[0].steps[0].facts[3] (step \"straight\", fact \"Going to\")": "✅",
    "units[0].steps[0].events[0] (event \"s1-get\")": "✅",
    "units[0].steps[0].events[1] (event \"s1-row\")": "✅",
    "units[0].steps[0].events[2] (event \"s1-page\")": "✅",
    "units[0].steps[1] (step \"set-to-use\")": "✅",
    "units[0].steps[1].facts[0] (step \"set-to-use\", fact \"The proxy\")": "✅",
    "units[0].steps[1].facts[1] (step \"set-to-use\", fact \"Your browser asks\")": "✅",
    "units[0].steps[1].facts[2] (step \"set-to-use\", fact \"The proxy\")": "✅",
    "units[0].steps[1].facts[3] (step \"set-to-use\", fact \"The answer\")": "✅",
    "units[0].steps[1].events[0] (event \"s2-connect\")": "✅",
    "units[0].steps[1].events[1] (event \"s2-tcp\")": "✅",
    "units[0].steps[1].events[2] (event \"s2-ok\")": "✅",
    "units[0].steps[2] (step \"tunnel\")": "✅",
    "units[0].steps[2].facts[0] (step \"tunnel\", fact \"The site sees\")": "✅",
    "units[0].steps[2].facts[1] (step \"tunnel\", fact \"The proxy reads\")": "✅",
    "units[0].steps[2].facts[2] (step \"tunnel\", fact \"The proxy knows\")": "✅",
    "units[0].steps[2].facts[3] (step \"tunnel\", fact \"A proxy\")": "✅",
    "units[0].steps[2].events[0] (event \"s3-in\")": "✅",
    "units[0].steps[2].events[1] (event \"s3-out\")": "✅",
    "units[0].steps[2].events[2] (event \"s3-row\")": "✅",
    "units[0].steps[2].events[3] (event \"s3-back\")": "✅",
    "units[0].steps[2].events[4] (event \"s3-page\")": "✅",
    "units[0].steps[3] (step \"reverse-proxy\")": "✅",
    "units[0].steps[3].facts[0] (step \"reverse-proxy\", fact \"techconcepts.app’s address\")": "✅",
    "units[0].steps[3].facts[1] (step \"reverse-proxy\", fact \"Your encrypted connection\")": "✅",
    "units[0].steps[3].facts[2] (step \"reverse-proxy\", fact \"The web server\")": "✅",
    "units[0].steps[3].events[0] (event \"s4-get\")": "✅",
    "units[0].steps[3].events[1] (event \"s4-note\")": "✅",
    "units[0].steps[4] (step \"passed-on\")": "✅",
    "units[0].steps[4].facts[0] (step \"passed-on\", fact \"The server sees\")": "✅",
    "units[0].steps[4].facts[1] (step \"passed-on\", fact \"Your address\")": "✅",
    "units[0].steps[4].facts[2] (step \"passed-on\", fact \"Inside the site\")": "✅",
    "units[0].steps[4].facts[3] (step \"passed-on\", fact \"A reverse proxy can also\")": "✅",
    "units[0].steps[4].events[0] (event \"s5-get\")": "✅",
    "units[0].steps[4].events[1] (event \"s5-row\")": "✅",
    "units[0].steps[4].events[2] (event \"s5-ok\")": "✅",
    "units[0].steps[4].events[3] (event \"s5-page\")": "✅",
    "units[0].steps[0].deep[0] (step \"straight\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"set-to-use\", Go deeper)": "⚠️",
    "units[0].steps[2].deep[0] (step \"tunnel\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"reverse-proxy\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"passed-on\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "⚠️",
    "units[0].learn.lead[1] (\"lead-2\")": "✅",
    "units[0].learn.terms[0] (\"term-proxy\")": "⚠️",
    "units[0].learn.terms[1] (\"term-forward\")": "✅",
    "units[0].learn.terms[2] (\"term-reverse\")": "✅",
    "units[0].learn.terms[3] (\"term-tunnel\")": "✅",
    "units[0].learn.terms[4] (\"term-xff\")": "✅",
    "units[0].learn.terms[5] (\"term-termination\")": "✅",
    "units[0].learn.terms[6] (\"term-cache\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "⚠️",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-inspect\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-cdn\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-transparent\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-sees\")": "✅",
    "units[0].learn.facts[1] (\"fact-knows\")": "✅",
    "units[0].learn.facts[2] (\"fact-passes-on\")": "✅",
    "units[0].learn.facts[3] (\"fact-not-sealed\")": "✅",
    "units[0].learn.facts[4] (\"fact-connect\")": "✅",
    "units[0].learn.facts[5] (\"fact-https\")": "✅",
    "units[0].learn.facts[6] (\"fact-here\")": "✅",
    "units[0].learn.facts[7] (\"fact-termination\")": "✅",
    "units[0].learn.facts[8] (\"fact-inside\")": "✅",
    "units[0].learn.facts[9] (\"fact-cache\")": "✅",
    "units[0].learn.facts[10] (\"fact-nat\")": "✅",
    "units[0].learn.facts[11] (\"fact-setup\")": "⚠️",
    "units[0].learn.facts[12] (\"fact-osi\")": "✅",
    "units[0].learn.facts[13] (\"fact-request\")": "✅",
    "units[0].learn.facts[14] (\"fact-padlock\")": "⚠️",
    "units[0].practice[0].options[0] (question \"who-sees\")": "✅",
    "units[0].practice[0].options[1] (question \"who-sees\")": "✅",
    "units[0].practice[0].options[2] (question \"who-sees\")": "✅",
    "units[0].practice[1].options[0] (question \"reverse\")": "✅",
    "units[0].practice[1].options[1] (question \"reverse\")": "✅",
    "units[0].practice[0].prompt (question \"who-sees\")": "✅",
    "units[0].practice[1].prompt (question \"reverse\")": "✅"
  },
  "sources": [
    {
      "id": "cloudflare-gateway-proxy",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-how-works",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-http-headers",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-mixed-content",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-network-layers",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-tls-decryption",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-cdn-overview",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-https-lb",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-lb-overview",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-swp-overview",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-swp-tls",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-app-gateway",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-app-gateway-how",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-app-gateway-tls",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-edge-secure",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-what-is-proxy",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-windows-proxy",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-proxy-server",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-3022",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4787",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7239",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-791",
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
      "id": "rfc-9293",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9846",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 246,
    "digest": "cf1333c3b7e660389244ee5d9e46f57e257b38156417e0ad81bcaddb57e2912b",
    "files": {
      "google-lb-overview": "0d194380a9a2fbd928e33abdccf050c5c25494a4ff04cdf874d9698545f483a1",
      "cloudflare-network-layers": "048e93c675a2e21e33c7a1f514a1a4f53ad46c4f794873f523afac3f9bb123ee",
      "cloudflare-gateway-proxy": "e92d18909def1a2aded07a24c079b67b0bb99f3f13f24e0bd0117cd6ffc47a0b",
      "microsoft-app-gateway": "4530c1b3270e7ccc7e10085f63be23791ee71d428cc3decac1a513c2c9bf4e6f",
      "microsoft-app-gateway-how": "507f551323ba25d016797f6dfecfd514faee553e93069f113ca8c3dd8e585165",
      "rfc-3022": "c57fe60c46eff630d4d82eece5bf624ba3ac80f16711e7acdb44a28e01331d86",
      "rfc-4787": "5db82ec5f0d6b9b0fc0a37ce7d5b40592e4e6f41562ba8fbc55f1daa52648405",
      "microsoft-windows-proxy": "11d58ff653da6464fbc633490393788d21ccc5f83dd81c3310740309a614975c",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "google-swp-overview": "e00ba308f16b2bbc6c1d7fe004691cf3a828525f3811efcb426d1dd22a5416d6",
      "microsoft-what-is-proxy": "b82dc18c69bc11500e67d52c28615f6d53fb8a69f5aab15482e63b64f8b23417",
      "paloalto-proxy-server": "53200cde2b4d44d2fef6a62cbeeada921e9e1a36464a269f5e99f57b457253d5",
      "rfc-7239": "f15c45c9e079684bc4284d041be63285923962448cb0d8540d54106c68c2a40d",
      "cloudflare-http-headers": "dbf0931b4d05cc3031a674ef602ef2e6091e92fce7607d1d82d76f4046688f67",
      "microsoft-app-gateway-tls": "95dac126535da2cbf3697e2237afa1aa97c5d7841bf985f6047e676b3034bc69",
      "cloudflare-how-works": "ff255b3561042438dfa34b7599954c6d7551809c8a8d96923833cc88c2a7ac5e",
      "google-https-lb": "8bc1480c0cb7507280129d9ee0aeca7bf75bdd36b1ee80e4d1ccbd750ce1750a",
      "rfc-9111": "aeb52adb3279d5f23dae34f68af11bd5cef0a0aff7ffcd014c9ca93c5302cf3e",
      "google-cdn-overview": "5cef16c4a09850dcf83b85c9620975e4431e7315baf30973ba0cd8277b0ba08a",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "google-swp-tls": "7add66073f035f7bdf0bfc74a7cccc9cab7dc37a56e9d2eb40165328261a4ea3",
      "cloudflare-tls-decryption": "a78fe1cb795fa381e9bf70205ce801b4222e25fca18d17bbe1b90fd141f2f8af",
      "rfc-9846": "b1bee06a814f92ca4677c85b97519be53869b2bf8edc79ade955fb51c0402b17",
      "rfc-9112": "e4f426bac6206b67fdf9e0da826154f70588db2133a0a86b15cde4ff725d8937",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "microsoft-edge-secure": "3106fcd74202759b88217f6283798c416d29c7ce2302367df1501dbb535304d5",
      "cloudflare-mixed-content": "bca2ae950148bfc619603e7b161b48ea58c6f277ec178cc42519bf26bae7d744"
    }
  },
  "items": {
    "title": "8c64e20ab19a1f4b301c6d7f17325c7df7b6edb5e8d5829dec829bf1e36ac483",
    "units[0].name": "9246a02889012d2493dc5450ba5792b05eb1ae6ceb12b70254e767de48231a47",
    "units[0].osi": "43a10eae3c9d1be657b16530a5089454b1749fb70cf28072831cb2a504c8fdfd",
    "backing (the lesson's subtitle and summary)": "3f945f373e843d72bfa4e46a549e07a63f7a183bb9871253daf728aa809a100f",
    "units[0].backing (the unit's full name and purpose)": "dd12f420037a3fb5821ffc517839d1ce96599ec83d8b14e173dc157daca47301",
    "units[0].scene.backing (the scene)": "6f5e97802fa1b5f4ed01a9af7bf130e42d6fe1c6d46d6c9c07edf676b1b4167a",
    "units[0].overview.hookBacking (the Overview hook)": "47f01da8a23ecc7efa4fac98daa2825640467ebde47d1b052a7a102944a8c9a1",
    "units[0].overview.backing (the Overview description)": "e57c8c15dac05237cc5fb60f23c521cc1ae4550d4a00e7a13b3e9969777a287c",
    "units[0].overview.facts[0] (Overview fact \"Does\")": "08487c17aa249544295d4406505a43c2e01e1d8164929788f46cc915554a3af8",
    "units[0].overview.facts[1] (Overview fact \"Forward proxy\")": "cb2964c84d981326d418c58928c9a988eab516b70f2b32d49b4edae3b52bb7f0",
    "units[0].overview.facts[2] (Overview fact \"Reverse proxy\")": "1492aec236ead2967205a9c6b65bd5d12bbb57d554e86b9d56a44827019e0762",
    "units[0].overview.facts[3] (Overview fact \"The site sees\")": "0a8ad77fde132b6bf9ec9b2286bd18aee42eb9560203902ba26fc48bd5605d3f",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "0448557f8c3e9e109bbfcf50bb388ee56cdab743d7b15abeab9f61ab57e24e84",
    "units[0].steps[0] (step \"straight\")": "a05fe841c088b1e88b9ca9ecdecf74b652713776ef51f2f24db9c351ceec7098",
    "units[0].steps[0].facts[0] (step \"straight\", fact \"Your laptop\")": "b32a465bb1c345db7d1d6203254dab148a47dd302340f32b2210e790469b460c",
    "units[0].steps[0].facts[1] (step \"straight\", fact \"The site sees\")": "8fb45dcea56537d73efbaaf4f4d11cd21a22660d7913e1792bc182f1a703e1d3",
    "units[0].steps[0].facts[2] (step \"straight\", fact \"Can read the request\")": "3444bf7b22c3006df383d12750984465d6b3004a7c7956e4ad57897de7259a16",
    "units[0].steps[0].facts[3] (step \"straight\", fact \"Going to\")": "c17d64ede5464f34ad81846cd151224e60ffee048db86ec5ea4a4dad7373d1b0",
    "units[0].steps[0].events[0] (event \"s1-get\")": "993831176aa75db641fd9e9b613d4b78413e578328c0df42702377e729a436b1",
    "units[0].steps[0].events[1] (event \"s1-row\")": "1755dc1ffd08da19a39ea30ba1f5d60a49b47fc066fc8afff2d20613caa93c29",
    "units[0].steps[0].events[2] (event \"s1-page\")": "48dd81d8d5dff7e849fd1a238654cf6c3ac31c076bf039fe0c6627a22644529d",
    "units[0].steps[1] (step \"set-to-use\")": "b4991a3e736d535a8b88ed8b1a944e95e2c539ffebc9ea0684c080090c800bab",
    "units[0].steps[1].facts[0] (step \"set-to-use\", fact \"The proxy\")": "e47be5e55d66c30e47551bc9c6a7972e94bcff6789ae25375b0f9321bbd57270",
    "units[0].steps[1].facts[1] (step \"set-to-use\", fact \"Your browser asks\")": "c36758b65ac83909f93e47eeccfb5525d7e12ea3d4c986c91ac66a34f4fd3c91",
    "units[0].steps[1].facts[2] (step \"set-to-use\", fact \"The proxy\")": "b012058e514704c283a3b4b1895e5ddbec80bed1a11e419c8d2825ccf6380cc6",
    "units[0].steps[1].facts[3] (step \"set-to-use\", fact \"The answer\")": "9da69dbd23173507f072119ae5e89e909cc2ab19d69447cdc850c6a6ba04c981",
    "units[0].steps[1].events[0] (event \"s2-connect\")": "0231d17047e4289122b8261e207927b51334e4575d5f3ef10e9ef7c44d81c1f2",
    "units[0].steps[1].events[1] (event \"s2-tcp\")": "47df18b791d00b8a813c2ec04f797007e922ef501d4d6eff7616ce9aa58e4cd5",
    "units[0].steps[1].events[2] (event \"s2-ok\")": "e32f388c1f3bdb5bbc343e2d87e68d64778f836fbc18f6dde7e8401237bfaa3f",
    "units[0].steps[2] (step \"tunnel\")": "0f8e95cb73f04a9b6905b6f0aae796c28a6dab96848d3fceb96b68e76e152887",
    "units[0].steps[2].facts[0] (step \"tunnel\", fact \"The site sees\")": "42dd44952013f84e08e67459837b2f3b521492a7e114e6cc7fc395215f857ae2",
    "units[0].steps[2].facts[1] (step \"tunnel\", fact \"The proxy reads\")": "4b4b9fde3f8f42b6526cf7000c5cb54602158b34fc54b3771917f0c7eb9197e9",
    "units[0].steps[2].facts[2] (step \"tunnel\", fact \"The proxy knows\")": "39427defedcff99012aad97fffa02714c3a5a0184a1b502e8303fa9225a5da88",
    "units[0].steps[2].facts[3] (step \"tunnel\", fact \"A proxy\")": "9273a33a0ad7e8224ff831a357ea3e903e36e92a127a96f7067ebb7aee06a371",
    "units[0].steps[2].events[0] (event \"s3-in\")": "38754f1ef5d3e6ab1775e04169557816224d7b6f99cfd6307a19e280fdea48d8",
    "units[0].steps[2].events[1] (event \"s3-out\")": "9fd1fe3d1740d0322dbaa6dfd330cf85fd256c5b679a6d6e2828a3f1de700601",
    "units[0].steps[2].events[2] (event \"s3-row\")": "355af051bdc4a20b74d19b36882e0b8c66b7c698403485310f4efd304eb93e70",
    "units[0].steps[2].events[3] (event \"s3-back\")": "70d401d4392aac9905e48070cae1913579376f3694d1ff68fca28eacfe5f4e8b",
    "units[0].steps[2].events[4] (event \"s3-page\")": "5c33b0a88860c4d06a0b1fdc47595220e0212b3593f73a0307d97449c50b86ae",
    "units[0].steps[3] (step \"reverse-proxy\")": "95d7489b88b459ae1b42c167dbd7a504d4f433c1604b51c7534138a3ddd70944",
    "units[0].steps[3].facts[0] (step \"reverse-proxy\", fact \"techconcepts.app’s address\")": "fece1666c9b93df3a468311e613610cf56af063aa0c9b9541423ffaafc9920b4",
    "units[0].steps[3].facts[1] (step \"reverse-proxy\", fact \"Your encrypted connection\")": "7005310f5ff79ca19efad1383bd9a7f18908f76d5a9f686588745cfababc98d5",
    "units[0].steps[3].facts[2] (step \"reverse-proxy\", fact \"The web server\")": "e236e3731f1565fee8afeb4a13ed0241acf5696b7f4f3d55424cbfbaf560cb07",
    "units[0].steps[3].events[0] (event \"s4-get\")": "c4b2b3fdc9256191ea4489457a27f90924820f5d55c9aa8e25d304097a5e160a",
    "units[0].steps[3].events[1] (event \"s4-note\")": "1dada7cb736d6ebec7e0c1302de556df50e83848c0a659f418f6a45e65597d46",
    "units[0].steps[4] (step \"passed-on\")": "70fda63dadd94325d1b54a5c08af968d6fb0534f66be7da76296d73c49e68975",
    "units[0].steps[4].facts[0] (step \"passed-on\", fact \"The server sees\")": "a595a41be2bb3c35a50027c8f327cf6c5bcc81f2911aa07914ba89a063cc1ba7",
    "units[0].steps[4].facts[1] (step \"passed-on\", fact \"Your address\")": "c9418956172a07cad903db6449d6b1fa46b211915da5fef0abbe8592b84c75dc",
    "units[0].steps[4].facts[2] (step \"passed-on\", fact \"Inside the site\")": "a2f5d8ef3f0b726270a28d6c6b76335fa5f8f9108c70626a884a0678f5d04e39",
    "units[0].steps[4].facts[3] (step \"passed-on\", fact \"A reverse proxy can also\")": "776fd83b99cb7ff009e20a698d72684b4453621abfbf9a77eae36cc61c6a64f0",
    "units[0].steps[4].events[0] (event \"s5-get\")": "66925619c2d7a8319ccfddb5624f72351579eaf9f49f3bed7565c900a394e38c",
    "units[0].steps[4].events[1] (event \"s5-row\")": "8d94756653db0df72e54b106322c9d6d2fc3e12347c5c864a4a375b2e56b77a5",
    "units[0].steps[4].events[2] (event \"s5-ok\")": "4f7d792217f6a44e22dc3abccd08f78373194ecbb0cf46427e2c6662c43b234c",
    "units[0].steps[4].events[3] (event \"s5-page\")": "650fb27cbfc252778e56919ba227c8028c9106016e907c4306a243d92fdcf8c2",
    "units[0].steps[0].deep[0] (step \"straight\", Go deeper)": "141c5cea2f15f3e17e70f0267dec81a498ebdfa84592ef9bf9c09ee08d8e7517",
    "units[0].steps[1].deep[0] (step \"set-to-use\", Go deeper)": "5b114b7bac3ea9b290f335834255c31161d2cf22719d343955601d96717970db",
    "units[0].steps[2].deep[0] (step \"tunnel\", Go deeper)": "c51634640e7cac5890919d4fd70bade5bb0ccea36bb3d1103341ab62752a8303",
    "units[0].steps[3].deep[0] (step \"reverse-proxy\", Go deeper)": "1725d17dc21cb6be8d680191a352ee03e2f09f2fd0c700fd494b31fc4a28c651",
    "units[0].steps[4].deep[0] (step \"passed-on\", Go deeper)": "493a6c4684a915d3c39ea28ee182a69e5f8e4f769ffd8d4e98c9175558dcaaf1",
    "units[0].learn.lead[0] (\"lead-1\")": "c46f482923e184c83b074e6a4bc6c499af7d17c86ae0216943dbf8204b79710c",
    "units[0].learn.lead[1] (\"lead-2\")": "5663d2c0e578c8ea884ee95803765166ee67bb08ba31b08e070d761142930adc",
    "units[0].learn.terms[0] (\"term-proxy\")": "3423a302da62810632550b0e6aa43ab87457624c8a5fd3dad6fe340fa0e5f1d9",
    "units[0].learn.terms[1] (\"term-forward\")": "c47087a99b8b9e091c77b00f516c74edb9105117629a4fbceddb903dd77c8538",
    "units[0].learn.terms[2] (\"term-reverse\")": "f59151538856ee85b5832001354444a41c28d25a07b8d96a5bec5059032a1936",
    "units[0].learn.terms[3] (\"term-tunnel\")": "cea0acbf9f722b09cf45a9905b112d85b3900723f19a389e0a5c7430e1fb7dd9",
    "units[0].learn.terms[4] (\"term-xff\")": "3680f42a566f6f4f574e670736bcc4815a09bd369b826d483733dcad6cf62eed",
    "units[0].learn.terms[5] (\"term-termination\")": "150f9ab3514cc175d29dcd5287e4f2c97eddbb98e29e1b30e42c9598efe27190",
    "units[0].learn.terms[6] (\"term-cache\")": "851faf5df2aa4af82be293af3661d0ede40d81f4d7f75f2cb77aaa1a583abec1",
    "units[0].learn.pattern (\"pattern\")": "50aa84b5f853821adf4b9abe211f75851beace67e441acfd2604214ba1d5a0b0",
    "units[0].learn.why[0] (\"why-1\")": "d70f2b5a550991edf5048888fe005d170953297a61b1cbbf30e5d130324ea331",
    "units[0].learn.why[1] (\"why-2\")": "e96fe27ae7b8ae1efc433d542611a6e816043c0f004779d48791c95f9722d244",
    "units[0].learn.deep[0] (\"deep-inspect\", Learn's Go deeper)": "97d32a24b7743de7320abb3124875f7ac3fa3f7b9794593e1828ef4737c9b23b",
    "units[0].learn.deep[1] (\"deep-cdn\", Learn's Go deeper)": "728a05fa17ce8b463313e5f43dd937da095d3cb46acd8d729277ae069bbc6beb",
    "units[0].learn.deep[2] (\"deep-transparent\", Learn's Go deeper)": "3046797c85dcd947169cd8a78a44ddcd1275e0392c9ec54a6f4569367126a71f",
    "units[0].learn.facts[0] (\"fact-sees\")": "9a4a2eec773af8a4ec8a5e4a6aff3d33988e5dd9bceb576f85c031b91edd9c9f",
    "units[0].learn.facts[1] (\"fact-knows\")": "fb57f5159838ff9d335c3a0d02b0b7c7d738728f7fdc91038a0b0be7bd426b52",
    "units[0].learn.facts[2] (\"fact-passes-on\")": "b95473f8bd3173c1dd2e9ab4bcca82025bd19923f72a99944fe87827f5848821",
    "units[0].learn.facts[3] (\"fact-not-sealed\")": "8c15d6c01802ffad129eb29a575fb108d5e3c311045dd7dd4aa6297575d3d6bf",
    "units[0].learn.facts[4] (\"fact-connect\")": "06b73f0dab3dd5cb3a73eb751b22a31a4c494603e8c10d5bd779c80b1f4b4ad4",
    "units[0].learn.facts[5] (\"fact-https\")": "38ceb69116362c9089afe7f8b59f84812da88a035c977476731b99fc26027f18",
    "units[0].learn.facts[6] (\"fact-here\")": "3bb5d6c41a7a3c3fb4ae1d3b141505de2f7685888e153f4b6b3e5a6f116ae6fa",
    "units[0].learn.facts[7] (\"fact-termination\")": "74459f0775bf4d7f0ef04fae3bb7528a43aadc872df881b1040573170967c58b",
    "units[0].learn.facts[8] (\"fact-inside\")": "fc17bd49c929f8578372c0138964a1e03b82df6c9f32a4766cd183e10cec84dd",
    "units[0].learn.facts[9] (\"fact-cache\")": "af55de999ec1bc0a52e22e0761e99d71ef75cb3307cf95a369f913841c4b972f",
    "units[0].learn.facts[10] (\"fact-nat\")": "881b03681d66a726bd1f00fa9b6831bf70f39dc077d38341e27e086021c1dc95",
    "units[0].learn.facts[11] (\"fact-setup\")": "afba7bdf257b02850a81a12416fe3c42aa8a6216b927e339db9145a8a6883549",
    "units[0].learn.facts[12] (\"fact-osi\")": "8ce6530cbfef01fc2d11a5eb870fd5a697fe5c98538afc469110a470fd03f503",
    "units[0].learn.facts[13] (\"fact-request\")": "ecdeef1d0fa76f2c0cb4a9afe005b2bf53aa6426d4f8e1b6c56be78d45ad57b5",
    "units[0].learn.facts[14] (\"fact-padlock\")": "0acce424146ce2675155f123b41ec5432498578aa9c25127f3cb088dba435f76",
    "units[0].practice[0].options[0] (question \"who-sees\")": "39be994189c6b3ef1b53192386192f89f2ff8c6e54cd3a6f6202a834c64c9dc7",
    "units[0].practice[0].options[1] (question \"who-sees\")": "c8b9bafa6edf8fed7b58a196da0b2bc73aa98c2c443e2d8396854c09e74c42ae",
    "units[0].practice[0].options[2] (question \"who-sees\")": "9b13a04795121e66457a1df7ecbf88ac7e0ba888b5d68a3c6f9b2e34b74a78a8",
    "units[0].practice[1].options[0] (question \"reverse\")": "0bc4df900af62664f89adec489691ff0f10bb007a5292da9b8d689aec1843b83",
    "units[0].practice[1].options[1] (question \"reverse\")": "825fe72fe609f641bf51fbee3123222109b383a7689638d5c5132084428db474",
    "units[0].practice[0].prompt (question \"who-sees\")": "d4005f480447119d1f9385b47736f95f3ce9d660eadd110c79fa9753f866c92f",
    "units[0].practice[1].prompt (question \"reverse\")": "42bbc5f886a9edea10de78429f11da4381f4d435d6df6bdaa15f39853e469707"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: proxies

## The claims

### units[0].osi — ✅

Claim: Layers 4 and 7

- `google-lb-overview` §Application Load Balancers
  > Application Load Balancers are proxy-based Layer 7 load balancers
- `google-lb-overview` §Proxy Network Load Balancers
  > Proxy Network Load Balancers are Layer 4 reverse proxy load balancers that distribute TCP traffic
- `cloudflare-network-layers` §Network Layers
  > 7 Application layer … Cloudflare Gateway (outbound only)
- `cloudflare-network-layers` §Network Layers
  > 4 Transport layer … Cloudflare Gateway (outbound only)
- `cloudflare-gateway-proxy` §Proxy
  > When a user connects to the Gateway proxy, Gateway will accept the connection and establish a new,
  > separate connection to the origin server.
- `microsoft-app-gateway` §What is Azure Application Gateway?
  > Application Gateway operates at the application layer (OSI layer 7)
- `microsoft-app-gateway-how` §Modifications to the request
  > Application gateway inserts six additional headers to all requests before it forwards the requests
  > to the backend. These headers are x-forwarded-for,
- `microsoft-app-gateway-how` §Modifications to the request
  > all incoming requests are proxied to the backend.
- Note: Google and Microsoft each put a proxy that reads web requests at layer 7. Google puts its TCP proxies at layer 4, and Cloudflare lists its proxying Gateway at both 7 and 4, so each layer has two independent publishers.
- Note: The two Cloudflare pages and the second Microsoft page only show that these products are proxies.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].steps[0].deep[0] (step "straight", Go deeper) — ✅

Claim: Every device at home goes out through your router’s one public address.

- `rfc-3022` §2.2
  > nodes on the private network could be allowed simultaneous access to the external network, using the
  > single registered IP address with the aid of NAPT.
- `rfc-3022` §2.2
  > This model fits the requirements of most Small Office Home Office (SOHO) groups
- `rfc-4787` §3
  > NAPT allows multiple internal hosts to share a single public IP address simultaneously.
- `rfc-4787` §3
  > NAPT is by far the most commonly deployed NAT device.
- Note: Leaves out IPv6, where devices can have public addresses of their own, and homes behind a provider's shared address. True for the ordinary IPv4 home.
- Note: RFC 3022 is not obsoleted or updated. RFC 4787 is updated by RFC 6888 and RFC 7857, which change requirements for NAT devices and not this fact.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].steps[1].deep[0] (step "set-to-use", Go deeper) — ⚠️

Claim: Your laptop knows to use the proxy because it’s set up with the proxy’s address. Organisations often set their devices up this way, to check and log their web traffic.

- `microsoft-windows-proxy` §Summary
  > When you’re connected to the internet and using a proxy server while browsing the web, that traffic
  > goes through the proxy server instead of coming directly from your Windows PC.
- `microsoft-windows-proxy` §Summary
  > In some cases, your company or organization might require a proxy server.
- `microsoft-windows-proxy` §To set up a proxy server connection manually
  > enter the proxy server name or IP address and port (optional) in the respective boxes.
- `rfc-9110` §3.7
  > A "proxy" is a message-forwarding agent that is chosen by the client, usually via local
  > configuration rules, to receive requests for some type(s) of absolute URI and attempt to satisfy
  > those requests
- `rfc-9110` §3.7
  > Proxies are often used to group an organization's HTTP requests through a common intermediary for
  > the sake of security services, annotation services, or shared caching.
- `google-swp-overview` §How Secure Web Proxy works
  > your workloads, such as virtual machines (VMs) and containers, are configured to send all outbound
  > web requests to the central Secure Web Proxy instance.
- `google-swp-overview` §How Secure Web Proxy works
  > the proxy inspects the request and applies your security policies to determine whether to allow or
  > deny the connection.
- `microsoft-what-is-proxy` §Forward proxy
  > Log outgoing traffic for monitoring.
- `microsoft-what-is-proxy` §Forward proxy
  > Control access to external resources.
- `paloalto-proxy-server` §Forward proxy
  > A forward proxy acts on behalf of the client. It sits between internal users and external services,
  > forwarding client requests to the internet.
- `paloalto-proxy-server` §Forward proxy
  > This is the most common type of proxy in enterprise networks, where it's used for traffic filtering,
  > TLS decryption, policy enforcement, and user activity logging.
- Note: What is wrong: this part also cites `google-swp-overview` for a section called Deployment modes. The live page (last updated 2026-12-10), read by command line and in a browser today, no longer has that section or its anchor; the words survive only as a menu heading. That citation supports nothing now, so it must be removed or replaced. The other citations do confirm both sentences.
- Note: "Often" is looser than the sources, which also say many company proxies need no setup on the device.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: here, a proxy as something the client is configured to use.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].steps[2].deep[0] (step "tunnel", Go deeper) — ✅

Claim: Over plain HTTP there’s no encryption. Your browser hands the proxy the whole request, so the proxy can read it, and it can add your address in a header before passing it on.

- `paloalto-proxy-server` §HTTP/HTTPS proxy
  > HTTP proxies can inspect unencrypted traffic, while HTTPS proxies can decrypt and inspect
  > TLS-encrypted traffic if configured with the appropriate certificates.
- `rfc-9110` §3.7
  > A "proxy" is a message-forwarding agent that is chosen by the client, usually via local
  > configuration rules, to receive requests for some type(s) of absolute URI and attempt to satisfy
  > those requests
- `rfc-7239` §4
  > Information passed in this header field can be, for example, the source IP address of the request
- `rfc-7239` §4
  > This applies to forwarding proxies, as well as reverse proxies.
- `cloudflare-http-headers` §X-Forwarded-For
  > X-Forwarded-For maintains proxy server and original visitor IP addresses.
- `cloudflare-http-headers` §X-Forwarded-For
  > Cloudflare will send X-Forwarded-For: 203.0.113.1 to the origin.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: here, the proxy that receives the client's requests. RFC 7239 defines the Forwarded header, which carries the client's address.
- Note: RFC 7239 is not obsoleted or updated.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].steps[3].deep[0] (step "reverse-proxy", Go deeper) — ✅

Claim: Ending HTTPS at the reverse proxy saves the servers behind it that work, and lets the reverse proxy read each request to choose where it goes.

- `microsoft-app-gateway-tls` §TLS termination
  > Removing this work from the backend servers allows them to focus on what they are most efficient at,
  > delivering content.
- `microsoft-app-gateway-tls` §TLS termination
  > By decrypting the traffic, the application gateway has access to the request content, such as
  > headers, URI, and so on, and can use this data to route requests.
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > A reverse proxy can be configured to decrypt all incoming requests and encrypt all outgoing
  > responses, freeing up valuable resources on the origin server.
- `google-https-lb` §Architecture
  > The HTTP(S) proxy uses a URL map to make a routing determination based on HTTP attributes (such as
  > the request path, cookies, or headers).
- Note: Microsoft and Cloudflare each state the saved work; Microsoft and Google each state routing by what the request says.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].steps[4].deep[0] (step "passed-on", Go deeper) — ✅

Claim: A reverse proxy can keep a copy of the page and give it to the next reader without asking the server, but only if the site’s response allows it. A response marked no-store or private isn’t kept for others.

- `rfc-9111` §3
  > the no-store cache directive is not present in the response
- `rfc-9111` §3
  > if the cache is shared: the private response directive is either not present or allows a shared
  > cache to store a modified response
- `rfc-9111` §5.2.2.5
  > The no-store response directive indicates that a cache MUST NOT store any part of either the
  > immediate request or the response and MUST NOT use the response to satisfy any other request.
- `rfc-9111` §5.2.2.7
  > The unqualified private response directive indicates that a shared cache MUST NOT store the response
  > (i.e., the response is intended for a single user).
- `rfc-9111` §1
  > A cache stores cacheable responses to reduce the response time and network bandwidth consumption on
  > future equivalent requests.
- `rfc-9111` §1
  > A "shared cache" is a cache that stores responses for reuse by more than one user; shared caches are
  > usually (but not always) deployed as a part of an intermediary.
- `google-cdn-overview` §Serve content from a cache
  > Your origin server uses HTTP headers to indicate which responses are cached.
- `google-cdn-overview` §Serve content from a cache
  > popular requests for cacheable content are served from a cache most of the time
- Note: Defining: RFC 9111 is the current document that defines HTTP caching: what a shared cache may store, and the no-store and private directives.
- Note: Leaves out the check a cache makes when its copy is no longer fresh, and the rare directives that override no-store.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.lead[0] ("lead-1") — ⚠️

Claim: A **proxy** is a server that stands between you and a site. Your request goes to the proxy, and the proxy opens a connection of its own to the site and passes the request on. So the site sees the proxy’s address, not yours. A connection is an agreed two-way path for data between two computers.

- `rfc-9110` §3.7
  > A "proxy" is a message-forwarding agent that is chosen by the client, usually via local
  > configuration rules, to receive requests for some type(s) of absolute URI and attempt to satisfy
  > those requests
- `rfc-9110` §3.7
  > HTTP enables the use of intermediaries to satisfy requests through a chain of connections.
- `microsoft-what-is-proxy` §What is a proxy?
  > A proxy is an intermediary server that sits between a client (such as your application) and a
  > destination server (such as a back-end API). When your application sends a request, the proxy
  > receives it first.
- `microsoft-what-is-proxy` §What is a proxy?
  > The proxy can then forward the request to the target server, modify it, block it, or return a
  > response directly.
- `paloalto-proxy-server` §How do proxy servers work?
  > The proxy responds to the request back to the client to keep the session open, and opens a second
  > connection to the destination.
- `cloudflare-gateway-proxy` §Proxy
  > When a user connects to the Gateway proxy, Gateway will accept the connection and establish a new,
  > separate connection to the origin server.
- `rfc-7239` §1
  > these proxies make the requests appear as if they originated from the proxy's IP address
- `paloalto-proxy-server` §How do proxy servers hide IP addresses?
  > Thus, the destination server sees the proxy's IP address, not the user's
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between
  > hosts.
- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- Note: What is wrong: this part also cites `google-swp-overview` for a section called Deployment modes. The live page (last updated 2026-12-10), read by command line and in a browser today, no longer has that section or its anchor; the words survive only as a menu heading. That citation supports nothing now, so it must be removed or replaced. Every sentence is confirmed by the other citations.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: here, the proxy. RFC 9293 is the current definition of TCP, including the connection.
- Note: Leaves out answers served from the proxy's own cache and proxies that add your address in a header, which the lesson teaches elsewhere.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.lead[1] ("lead-2") — ✅

Claim: A **forward proxy** works for the people whose devices are set to use it. A **reverse proxy** works for a site: it stands in front of the site’s servers.

- `rfc-9110` §3.7
  > A "proxy" is a message-forwarding agent that is chosen by the client, usually via local
  > configuration rules, to receive requests for some type(s) of absolute URI and attempt to satisfy
  > those requests
- `rfc-9110` §3.7
  > A "gateway" (a.k.a. "reverse proxy") is an intermediary that acts as an origin server for the
  > outbound connection but translates received requests and forwards them inbound to another server or
  > servers.
- `microsoft-what-is-proxy` §What is a proxy?
  > a proxy acts on behalf of either the client or the server to mediate communication.
- `microsoft-what-is-proxy` §Forward proxy
  > A forward proxy sits in front of the client. When your application makes a request, it goes through
  > the proxy, which decides whether and how to forward it.
- `microsoft-what-is-proxy` §Reverse proxy
  > A reverse proxy sits in front of the server.
- `paloalto-proxy-server` §Forward proxy
  > A forward proxy acts on behalf of the client. It sits between internal users and external services,
  > forwarding client requests to the internet.
- `paloalto-proxy-server` §Reverse proxy
  > A reverse proxy acts on behalf of a server or service. It receives incoming requests from external
  > clients and routes them to backend systems.
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > A reverse proxy is a network of servers that sits in front of web servers and either forwards
  > requests to those web servers, or handles requests on behalf of the web servers.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: both the proxy and the reverse proxy, which it also calls a gateway.
- Note: Leaves out transparent proxies, which the lesson covers in its own paragraph.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.terms[0] ("term-proxy") — ⚠️

Claim: Proxy (proxy server): A server that takes your request and passes it on over a connection of its own

- `rfc-9110` §3.7
  > A "proxy" is a message-forwarding agent that is chosen by the client, usually via local
  > configuration rules, to receive requests for some type(s) of absolute URI and attempt to satisfy
  > those requests
- `rfc-9110` §3.7
  > HTTP enables the use of intermediaries to satisfy requests through a chain of connections.
- `microsoft-what-is-proxy` §What is a proxy?
  > A proxy is an intermediary server that sits between a client (such as your application) and a
  > destination server (such as a back-end API). When your application sends a request, the proxy
  > receives it first.
- `microsoft-what-is-proxy` §What is a proxy?
  > The proxy can then forward the request to the target server, modify it, block it, or return a
  > response directly.
- `paloalto-proxy-server` §How do proxy servers work?
  > The proxy responds to the request back to the client to keep the session open, and opens a second
  > connection to the destination.
- `cloudflare-gateway-proxy` §Proxy
  > When a user connects to the Gateway proxy, Gateway will accept the connection and establish a new,
  > separate connection to the origin server.
- `microsoft-windows-proxy` §Summary
  > When you’re connected to the internet and using a proxy server while browsing the web, that traffic
  > goes through the proxy server instead of coming directly from your Windows PC.
- Note: What is wrong: this part also cites `google-swp-overview` for a section called Deployment modes. The live page (last updated 2026-12-10), read by command line and in a browser today, no longer has that section or its anchor; the words survive only as a menu heading. That citation supports nothing now, so it must be removed or replaced. The definition itself is confirmed by the other citations.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: here, the proxy.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.terms[1] ("term-forward") — ✅

Claim: Forward proxy: A proxy that devices are set to use, working for them on the way out

- `rfc-9110` §3.7
  > A "proxy" is a message-forwarding agent that is chosen by the client, usually via local
  > configuration rules, to receive requests for some type(s) of absolute URI and attempt to satisfy
  > those requests
- `microsoft-what-is-proxy` §Forward proxy
  > A forward proxy sits in front of the client. When your application makes a request, it goes through
  > the proxy, which decides whether and how to forward it.
- `paloalto-proxy-server` §Forward proxy
  > A forward proxy acts on behalf of the client. It sits between internal users and external services,
  > forwarding client requests to the internet.
- `paloalto-proxy-server` §Explicit proxy
  > An explicit proxy requires the client device or application to be configured with the proxy's
  > address.
- `microsoft-windows-proxy` §To set up a proxy server connection manually
  > enter the proxy server name or IP address and port (optional) in the respective boxes.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: it calls this kind simply a proxy, chosen by the client. The two vendors give the name.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.terms[2] ("term-reverse") — ✅

Claim: Reverse proxy: A proxy in front of a site’s servers, working for the site: requests for the site reach it first

- `rfc-9110` §3.7
  > A "gateway" (a.k.a. "reverse proxy") is an intermediary that acts as an origin server for the
  > outbound connection but translates received requests and forwards them inbound to another server or
  > servers.
- `microsoft-what-is-proxy` §Reverse proxy
  > A reverse proxy sits in front of the server.
- `microsoft-what-is-proxy` §Reverse proxy
  > The reverse proxy receives incoming requests and forwards them to one of several back-end servers.
- `paloalto-proxy-server` §Reverse proxy
  > A reverse proxy acts on behalf of a server or service. It receives incoming requests from external
  > clients and routes them to backend systems.
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > A reverse proxy is a network of servers that sits in front of web servers and either forwards
  > requests to those web servers, or handles requests on behalf of the web servers.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: the reverse proxy, or gateway.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.terms[3] ("term-tunnel") — ✅

Claim: Tunnel: A connection a proxy only relays, both ways, without reading or changing it. A CONNECT request asks for one

- `rfc-9110` §3.7
  > A "tunnel" acts as a blind relay between two connections without changing the messages.
- `rfc-9110` §9.3.6
  > The CONNECT method requests that the recipient establish a tunnel to the destination origin server
  > identified by the request target and, if successful, thereafter restrict its behavior to blind
  > forwarding of data, in both directions, until the tunnel is closed.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: both the tunnel and the CONNECT method.
- Note: RFC 9110 is not obsoleted or updated.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.terms[4] ("term-xff") — ✅

Claim: X-Forwarded-For: A header in which a proxy writes the address a request came from. The standard form is called Forwarded

- `rfc-7239` §4
  > Information passed in this header field can be, for example, the source IP address of the request
- `rfc-7239` §1
  > A common way to disclose this information is by using the non-standard header fields such as
  > X-Forwarded-For, X-Forwarded-By, and X-Forwarded-Proto.
- `rfc-7239` §1
  > This document standardizes a header field called "Forwarded"
- `cloudflare-http-headers` §X-Forwarded-For
  > X-Forwarded-For maintains proxy server and original visitor IP addresses.
- `cloudflare-http-headers` §X-Forwarded-For
  > Cloudflare will send X-Forwarded-For: 203.0.113.1 to the origin.
- `microsoft-what-is-proxy` §Common headers and proxy considerations
  > X-Forwarded-For: Indicates the original IP address of the client.
- `microsoft-app-gateway-how` §Modifications to the request
  > Application gateway inserts six additional headers to all requests before it forwards the requests
  > to the backend. These headers are x-forwarded-for,
- `google-https-lb` §X-Forwarded-For header
  > The load balancer appends two IP addresses to the X-Forwarded-For header, separated by a single
  > comma, in the following order: The IP address of the client that connects to the load balancer
- Note: RFC 7239 is the document that defines Forwarded, the standard header. X-Forwarded-For itself is confirmed by Cloudflare, Microsoft and Google.
- Note: Leaves out that the header can hold a list, when there are several proxies.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.terms[5] ("term-termination") — ✅

Claim: TLS termination: Ending HTTPS at the reverse proxy: it holds the site’s certificate, decrypts what you send and encrypts what it sends back, so it can read the request

- `microsoft-app-gateway-tls` §TLS termination
  > To configure TLS termination, a TLS/SSL certificate must be added to the listener. This allows the
  > Application Gateway to decrypt incoming traffic and encrypt response traffic to the client.
- `microsoft-app-gateway-tls` §TLS termination
  > By decrypting the traffic, the application gateway has access to the request content, such as
  > headers, URI, and so on, and can use this data to route requests.
- `google-https-lb` §Architecture
  > For HTTPS load balancing, the target HTTPS proxy uses SSL certificates to prove its identity to
  > clients.
- `google-https-lb` §Architecture
  > The HTTP(S) proxy uses a URL map to make a routing determination based on HTTP attributes (such as
  > the request path, cookies, or headers).
- `paloalto-proxy-server` §Reverse proxy
  > Reverse proxies are typically used for load balancing, TLS termination, traffic steering, and web
  > application protection.
- `microsoft-what-is-proxy` §Reverse proxy
  > Terminate TLS/SSL connections.
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > A reverse proxy can be configured to decrypt all incoming requests and encrypt all outgoing
  > responses, freeing up valuable resources on the origin server.
- Note: All five pages are live and describe current products or practice.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.terms[6] ("term-cache") — ✅

Claim: Cache: Copies of answers kept to answer the next request, when the response allows it

- `rfc-9111` §1
  > A cache stores cacheable responses to reduce the response time and network bandwidth consumption on
  > future equivalent requests.
- `rfc-9111` §3
  > the no-store cache directive is not present in the response
- `rfc-9111` §3
  > if the cache is shared: the private response directive is either not present or allows a shared
  > cache to store a modified response
- `google-cdn-overview` §Serve content from a cache
  > Your origin server uses HTTP headers to indicate which responses are cached.
- `google-cdn-overview` §Serve content from a cache
  > popular requests for cacheable content are served from a cache most of the time
- Note: Defining: RFC 9111 is the current document that defines HTTP caching: the cache itself.
- Note: Leaves out that a cached answer also has to be fresh or rechecked.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.pattern ("pattern") — ⚠️

Claim: Take the request; Allow or block it; Open its own connection; Pass the answer back. What a proxy does with a request, forward or reverse. Its own connection is a new TCP connection to the server. Through a tunnel it can’t read the request, so it only connects and passes the encrypted bytes both ways.

- `rfc-9110` §3.7
  > HTTP enables the use of intermediaries to satisfy requests through a chain of connections.
- `rfc-9110` §3.7
  > A "proxy" is a message-forwarding agent that is chosen by the client, usually via local
  > configuration rules, to receive requests for some type(s) of absolute URI and attempt to satisfy
  > those requests
- `rfc-9110` §9.3.6
  > The CONNECT method requests that the recipient establish a tunnel to the destination origin server
  > identified by the request target and, if successful, thereafter restrict its behavior to blind
  > forwarding of data, in both directions, until the tunnel is closed.
- `microsoft-what-is-proxy` §What is a proxy?
  > The proxy can then forward the request to the target server, modify it, block it, or return a
  > response directly.
- `microsoft-what-is-proxy` §How a proxy works
  > Forwarding the request to the target server and then relaying the response back to the client.
- `microsoft-what-is-proxy` §How a proxy works
  > Rejecting the request based on rules or access policies.
- `google-swp-overview` §How Secure Web Proxy works
  > the proxy inspects the request and applies your security policies to determine whether to allow or
  > deny the connection.
- `cloudflare-gateway-proxy` §Proxy
  > When a user connects to the Gateway proxy, Gateway will accept the connection and establish a new,
  > separate connection to the origin server.
- `cloudflare-gateway-proxy` §Proxy algorithm
  > Gateway establishes separate TCP connections between the user and Gateway and between Gateway and
  > the origin server.
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > A reverse proxy is a network of servers that sits in front of web servers and either forwards
  > requests to those web servers, or handles requests on behalf of the web servers.
- `paloalto-proxy-server` §How do proxy servers work?
  > The proxy responds to the request back to the client to keep the session open, and opens a second
  > connection to the destination.
- Note: What is wrong: this part also cites `google-swp-overview` for a section called Deployment modes. The live page (last updated 2026-12-10), read by command line and in a browser today, no longer has that section or its anchor; the words survive only as a menu heading. That citation supports nothing now, so it must be removed or replaced. The four steps and the tunnel sentence are confirmed by the other citations.
- Note: Also wrong: that the proxy's own connection is specifically a TCP one is stated outright only by Cloudflare among the sections cited here. The others say only that it is a separate connection. A second publisher is needed for that word, or it can go.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: intermediaries, tunnels and CONNECT.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.why[0] ("why-1") — ✅

Claim: Organisations use a forward proxy to control and log their people’s web traffic, and to share one cache.

- `rfc-9110` §3.7
  > Proxies are often used to group an organization's HTTP requests through a common intermediary for
  > the sake of security services, annotation services, or shared caching.
- `microsoft-what-is-proxy` §Forward proxy
  > Control access to external resources.
- `microsoft-what-is-proxy` §Forward proxy
  > Log outgoing traffic for monitoring.
- `google-swp-overview` §How Secure Web Proxy works
  > the proxy inspects the request and applies your security policies to determine whether to allow or
  > deny the connection.
- `paloalto-proxy-server` §Forward proxy
  > This is the most common type of proxy in enterprise networks, where it's used for traffic filtering,
  > TLS decryption, policy enforcement, and user activity logging.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: the proxy, and here its usual purposes, the shared cache among them. Control and logging have Microsoft and Palo Alto Networks as well.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.why[1] ("why-2") — ✅

Claim: Sites use a reverse proxy to spread requests over several servers, to answer from copies, to handle HTTPS for their servers, and so readers never need the servers’ own addresses.

- `rfc-9110` §3.7
  > Gateways are often used to encapsulate legacy or untrusted information services, to improve server
  > performance through "accelerator" caching, and to enable partitioning or load balancing of HTTP
  > services across multiple machines.
- `microsoft-what-is-proxy` §Reverse proxy
  > Load balance traffic across multiple services.
- `microsoft-what-is-proxy` §Reverse proxy
  > Serve cached responses to reduce back-end load.
- `microsoft-what-is-proxy` §Reverse proxy
  > Terminate TLS/SSL connections.
- `microsoft-what-is-proxy` §Reverse proxy
  > Hide internal service details from the public internet.
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > distributes incoming traffic evenly among different servers
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > Subsequent Parisian users who browse the site will then get the locally cached version from the
  > Parisian reverse proxy server
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > A reverse proxy can be configured to decrypt all incoming requests and encrypt all outgoing
  > responses, freeing up valuable resources on the origin server.
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > a web site or service never needs to reveal the IP address of their origin servers
- `paloalto-proxy-server` §Reverse proxy
  > Reverse proxies are typically used for load balancing, TLS termination, traffic steering, and web
  > application protection.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: the reverse proxy, with load balancing and caching among its uses.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.deep[0] ("deep-inspect", Learn's Go deeper) — ✅

Claim: Some organisations have their proxy decrypt HTTPS to check it. The proxy then shows your browser a certificate of its own for each site, which works only on devices set up to trust the organisation.

- `google-swp-tls` §How it works
  > Secure Web Proxy generates a temporary certificate for www.example.com in real time.
- `google-swp-tls` §How it works
  > traffic is decrypted within the Secure Web Proxy instance.
- `google-swp-tls` §Client trust requirements
  > clients trust the connection only if your private root CA is pre-installed.
- `cloudflare-tls-decryption` §TLS decryption
  > When you turn on TLS decryption, Gateway will decrypt all traffic sent over HTTPS, apply your HTTP
  > policies, and then re-encrypt the request with a user-side certificate.
- `cloudflare-tls-decryption` §TLS decryption
  > Without it, information contained within HTTPS encryption, such as the full URL, headers, and
  > request body, will not be visible to Gateway.
- `cloudflare-tls-decryption` §Turn on TLS decryption
  > ensure you have installed either a Cloudflare-generated certificate or custom certificate on your
  > users' devices.
- `paloalto-proxy-server` §HTTP/HTTPS proxy
  > HTTP proxies can inspect unencrypted traffic, while HTTPS proxies can decrypt and inspect
  > TLS-encrypted traffic if configured with the appropriate certificates.
- Note: Google and Cloudflare each state all of it. "Works only on" is the ordinary case: elsewhere the browser shows a warning.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.deep[1] ("deep-cdn", Learn's Go deeper) — ✅

Claim: A content delivery network (CDN) is the same idea on a large scale: reverse proxies in many places, each keeping copies of a site’s pages near the readers there.

- `rfc-9110` §3.8
  > content delivery networks that use gateway caching to optimize regional and global distribution of
  > popular sites
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > A reverse proxy is a network of servers that sits in front of web servers and either forwards
  > requests to those web servers, or handles requests on behalf of the web servers.
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > Subsequent Parisian users who browse the site will then get the locally cached version from the
  > Parisian reverse proxy server
- `google-cdn-overview` §Cloud CDN overview
  > Cloud CDN (Content Delivery Network) uses Google's global edge network to serve content closer to
  > users
- Note: Leaves out that a cache fills only as readers ask, so not every place holds every page.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.deep[2] ("deep-transparent", Learn's Go deeper) — ✅

Claim: Some networks put a proxy in the way without your device being set to use one. It’s called a transparent, or interception, proxy.

- `rfc-9110` §3.7
  > an "interception proxy" [RFC3040] (also commonly known as a "transparent proxy" [RFC1919]) differs
  > from an HTTP proxy because it is not chosen by the client.
- `rfc-9110` §3.7
  > Interception proxies are commonly found on public network access points
- `microsoft-what-is-proxy` §Transparent proxy
  > A transparent proxy intercepts traffic without the client being explicitly configured to use it.
- `paloalto-proxy-server` §Transparent proxy
  > Transparent proxies intercept traffic without requiring users to manually configure proxy settings.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: here it names the interception, or transparent, proxy.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[0] ("fact-sees") — ✅

Claim: The site sees: the proxy’s address, not yours: the connection is the proxy’s

- `rfc-7239` §1
  > these proxies make the requests appear as if they originated from the proxy's IP address
- `paloalto-proxy-server` §How do proxy servers hide IP addresses?
  > Thus, the destination server sees the proxy's IP address, not the user's
- `paloalto-proxy-server` §How do proxy servers work?
  > The proxy replaces the user's IP address with its own and forwards the request to the destination
  > site.
- `rfc-9110` §3.7
  > A request or response message that travels the whole chain will pass through four separate
  > connections.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: here, that each side of an intermediary is a separate connection.
- Note: Leaves out the header that can still carry your address, which the lesson's next facts teach.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[1] ("fact-knows") — ✅

Claim: The proxy sees: your address, and the name and port of each site you ask for, and it can log them

- `rfc-9110` §9.3.6
  > consisting of only the host and port number of the tunnel destination, separated by a colon.
- `microsoft-what-is-proxy` §Forward proxy
  > Log outgoing traffic for monitoring.
- `paloalto-proxy-server` §Can my IP be tracked if I use a proxy?
  > If the proxy logs your activity or leaks your IP, it can be traced.
- `paloalto-proxy-server` §Forward proxy
  > This is the most common type of proxy in enterprise networks, where it's used for traffic filtering,
  > TLS decryption, policy enforcement, and user activity logging.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: the CONNECT request, which names the site and port. That the proxy sees your address follows from your connection being made to it, and Palo Alto Networks says a proxy can give it away.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[2] ("fact-passes-on") — ✅

Claim: Your address: still reaches the site if a proxy that reads the request writes it in a header, a named piece of information sent with the request

- `rfc-7239` §4
  > Information passed in this header field can be, for example, the source IP address of the request
- `cloudflare-http-headers` §X-Forwarded-For
  > X-Forwarded-For maintains proxy server and original visitor IP addresses.
- `cloudflare-http-headers` §X-Forwarded-For
  > Cloudflare will send X-Forwarded-For: 203.0.113.1 to the origin.
- `microsoft-what-is-proxy` §Common headers and proxy considerations
  > When a request passes through a proxy, certain headers are added or modified to preserve important
  > metadata.
- `microsoft-what-is-proxy` §Common headers and proxy considerations
  > X-Forwarded-For: Indicates the original IP address of the client.
- `rfc-9110` §6.3
  > Fields (Section 5) that are sent or received before the content are referred to as "header fields"
  > (or just "headers", colloquially).
- Note: RFC 7239 defines the Forwarded header; RFC 9110 defines header fields.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[3] ("fact-not-sealed") — ✅

Claim: Does a proxy encrypt?: not by itself; over HTTPS the encryption is your browser’s and the site’s

- `paloalto-proxy-server` §What does a proxy server do?
  > Proxies are used for privacy, access control, and performance optimization—but do not encrypt
  > traffic by default.
- `paloalto-proxy-server` §What are the limitations of proxy servers?
  > Basic proxies don't encrypt traffic, exposing data on public or untrusted networks.
- `rfc-9110` §9.3.6
  > Tunnels are commonly used to create an end-to-end virtual connection, through one or more proxies,
  > which can then be secured using TLS
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the endpoints.
- Note: RFC 9110 defines CONNECT and RFC 9846 defines TLS 1.3, whose protection runs between its two endpoints.
- Note: Leaves out proxies that offer an encrypted link to themselves, which "not by itself" allows for.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[4] ("fact-connect") — ✅

Claim: HTTPS through a forward proxy: an HTTP CONNECT request for the site’s name and port; a 2xx answer, such as 200 OK; then a tunnel, encrypted end to end by HTTPS, that the proxy only relays

- `rfc-9110` §9.3.6
  > The CONNECT method requests that the recipient establish a tunnel to the destination origin server
  > identified by the request target and, if successful, thereafter restrict its behavior to blind
  > forwarding of data, in both directions, until the tunnel is closed.
- `rfc-9110` §9.3.6
  > consisting of only the host and port number of the tunnel destination, separated by a colon.
- `rfc-9110` §9.3.6
  > Any 2xx (Successful) response indicates that the sender (and all inbound proxies) will switch to
  > tunnel mode immediately after the response header section
- `rfc-9110` §9.3.6
  > Tunnels are commonly used to create an end-to-end virtual connection, through one or more proxies,
  > which can then be secured using TLS
- `rfc-9110` §3.7
  > A "tunnel" acts as a blind relay between two connections without changing the messages.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: CONNECT, its answer and the tunnel.
- Note: RFC 9931 updates RFC 9112 on when a client may send data after CONNECT; it changes nothing here.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[5] ("fact-https") — ✅

Claim: HTTPS: sends every HTTP message encrypted, as TLS application data, so only its two ends, your browser and the site, can read what’s inside

- `rfc-9112` §9.7
  > All HTTP data MUST be sent as TLS "application data"
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the endpoints.
- `rfc-9110` §4.2.2
  > A client MUST ensure that its HTTP requests for an "https" resource are secured, prior to being
  > communicated, and that it only accepts secured responses to those requests.
- `cloudflare-tls-decryption` §TLS decryption
  > Without it, information contained within HTTPS encryption, such as the full URL, headers, and
  > request body, will not be visible to Gateway.
- Note: RFC 9112 defines how HTTP/1.1 is carried in TLS, RFC 9846 defines TLS 1.3, and RFC 9110 defines the https scheme.
- Note: When a reverse proxy or an inspecting proxy ends the encryption, it is one of the two ends; the lesson says so elsewhere.
- Note: RFC 9846 is current and not obsoleted. RFC 9112 is updated by RFC 9931, which does not touch this.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[6] ("fact-here") — ✅

Claim: The site here: techconcepts.app, over HTTPS: messages go to its IP address, the address a message is sent to, and to port 443, the number that says which program a message is for

- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP over TLS)
  > is the default.
- `rfc-791` §2.3
  > An address indicates where it is.
- `rfc-791` §2.3
  > The datagrams are routed from one internet module to another through individual networks based on
  > the interpretation of an internet address.
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between
  > hosts.
- Note: RFC 9110 defines the https scheme and its default port, RFC 791 defines IP and its addresses, and RFC 9293 defines TCP and its port numbers.
- Note: RFC 791 is updated by RFCs 1349, 2474 and 6864, on other header fields. "Program" is the everyday word for the standard's application service.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[7] ("fact-termination") — ✅

Claim: A reverse proxy: can hold the site’s certificate, which a server uses to prove who it is, and decrypt HTTPS itself, then use what it reads to choose which server gets the request

- `microsoft-app-gateway-tls` §TLS termination
  > To configure TLS termination, a TLS/SSL certificate must be added to the listener. This allows the
  > Application Gateway to decrypt incoming traffic and encrypt response traffic to the client.
- `microsoft-app-gateway-tls` §TLS termination
  > By decrypting the traffic, the application gateway has access to the request content, such as
  > headers, URI, and so on, and can use this data to route requests.
- `google-https-lb` §Architecture
  > For HTTPS load balancing, the target HTTPS proxy uses SSL certificates to prove its identity to
  > clients.
- `google-https-lb` §Architecture
  > The HTTP(S) proxy uses a URL map to make a routing determination based on HTTP attributes (such as
  > the request path, cookies, or headers).
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > A reverse proxy can be configured to decrypt all incoming requests and encrypt all outgoing
  > responses, freeing up valuable resources on the origin server.
- `paloalto-proxy-server` §Reverse proxy
  > Reverse proxies are typically used for load balancing, TLS termination, traffic steering, and web
  > application protection.
- `rfc-9110` §4.3.3
  > The connection establishment and certificate verification are used as proof of authority.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: here, how a certificate shows that a server speaks for the site.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[8] ("fact-inside") — ✅

Claim: Behind a reverse proxy: plain, unencrypted HTTP to port 80, or encrypted again: the site chooses

- `microsoft-app-gateway-tls` §TLS termination
  > Application Gateway supports TLS termination at the gateway, after which traffic typically flows
  > unencrypted to the backend servers.
- `microsoft-app-gateway-tls` §End-to-end TLS encryption
  > Application Gateway then initiates a new TLS connection to the backend server and re-encrypts data
- `google-https-lb` §Protocol to the backends
  > HTTP, which uses HTTP/1.1 and no TLS
- `google-https-lb` §Protocol to the backends
  > HTTPS, which uses HTTP/1.1 and TLS
- `rfc-9110` §4.2.1
  > If the port subcomponent is empty or not given, TCP port 80 (the reserved port for WWW services) is
  > the default.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: the http scheme and its default port, 80. Leaves out that a site can pick another port.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[9] ("fact-cache") — ✅

Claim: Copies: only when the response lets it be kept: one marked no-store or private isn’t kept for others

- `rfc-9111` §3
  > the no-store cache directive is not present in the response
- `rfc-9111` §3
  > if the cache is shared: the private response directive is either not present or allows a shared
  > cache to store a modified response
- `rfc-9111` §5.2.2.5
  > The no-store response directive indicates that a cache MUST NOT store any part of either the
  > immediate request or the response and MUST NOT use the response to satisfy any other request.
- `rfc-9111` §5.2.2.7
  > The unqualified private response directive indicates that a shared cache MUST NOT store the response
  > (i.e., the response is intended for a single user).
- `google-cdn-overview` §Serve content from a cache
  > Your origin server uses HTTP headers to indicate which responses are cached.
- `google-cdn-overview` §Serve content from a cache
  > popular requests for cacheable content are served from a cache most of the time
- Note: Defining: RFC 9111 is the current document that defines HTTP caching: what may be stored, no-store and private.
- Note: Leaves out the other storage conditions and the rare overrides.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[10] ("fact-nat") — ✅

Claim: Your home router: swaps your laptop’s private address for your home’s public one, the address seen outside

- `rfc-3022` §2.2
  > nodes on the private network could be allowed simultaneous access to the external network, using the
  > single registered IP address with the aid of NAPT.
- `rfc-3022` §2.2
  > This model fits the requirements of most Small Office Home Office (SOHO) groups
- `rfc-4787` §3
  > NAPT allows multiple internal hosts to share a single public IP address simultaneously.
- `rfc-4787` §3
  > NAPT is by far the most commonly deployed NAT device.
- Note: Leaves out that the port is translated too, and homes behind a provider's shared address.
- Note: RFC 4787's updates, RFC 6888 and RFC 7857, do not change this.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[11] ("fact-setup") — ⚠️

Claim: A forward proxy is used by: devices set up with its address

- `rfc-9110` §3.7
  > A "proxy" is a message-forwarding agent that is chosen by the client, usually via local
  > configuration rules, to receive requests for some type(s) of absolute URI and attempt to satisfy
  > those requests
- `microsoft-windows-proxy` §Summary
  > When you’re connected to the internet and using a proxy server while browsing the web, that traffic
  > goes through the proxy server instead of coming directly from your Windows PC.
- `microsoft-windows-proxy` §To set up a proxy server connection manually
  > enter the proxy server name or IP address and port (optional) in the respective boxes.
- `paloalto-proxy-server` §Explicit proxy
  > An explicit proxy requires the client device or application to be configured with the proxy's
  > address.
- Note: What is wrong: this part also cites `google-swp-overview` for a section called Deployment modes. The live page (last updated 2026-12-10), read by command line and in a browser today, no longer has that section or its anchor; the words survive only as a menu heading. That citation supports nothing now, so it must be removed or replaced. The fact itself is confirmed by the other citations.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: the proxy as the client's own configured choice. Automatic discovery and transparent proxies are left out.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[12] ("fact-osi") — ✅

Claim: OSI layer: 7 when it reads web requests; some work at 4

- `google-lb-overview` §Application Load Balancers
  > Application Load Balancers are proxy-based Layer 7 load balancers
- `google-lb-overview` §Proxy Network Load Balancers
  > Proxy Network Load Balancers are Layer 4 reverse proxy load balancers that distribute TCP traffic
- `cloudflare-network-layers` §Network Layers
  > 7 Application layer … Cloudflare Gateway (outbound only)
- `cloudflare-network-layers` §Network Layers
  > 4 Transport layer … Cloudflare Gateway (outbound only)
- `cloudflare-gateway-proxy` §Proxy
  > When a user connects to the Gateway proxy, Gateway will accept the connection and establish a new,
  > separate connection to the origin server.
- `microsoft-app-gateway` §What is Azure Application Gateway?
  > Application Gateway operates at the application layer (OSI layer 7)
- `microsoft-app-gateway-how` §Modifications to the request
  > Application gateway inserts six additional headers to all requests before it forwards the requests
  > to the backend. These headers are x-forwarded-for,
- `microsoft-app-gateway-how` §Modifications to the request
  > all incoming requests are proxied to the backend.
- Note: Google and Microsoft each put a proxy that reads web requests at layer 7. Google puts its TCP proxies at layer 4, and Cloudflare lists its proxying Gateway at both 7 and 4, so each layer has two independent publishers.
- Note: The two Cloudflare pages and the second Microsoft page only show that these products are proxies.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[13] ("fact-request") — ✅

Claim: An HTTP page request: GET asks for a page, and GET / for the page at the site’s bare address; the answer 200 OK sends it back

- `rfc-9110` §9.3.1
  > The GET method requests transfer of a current selected representation for the target resource.
- `rfc-9110` §15.3.1
  > The 200 (OK) status code indicates that the request has succeeded.
- `rfc-9112` §3.2.1
  > If the target URI's path component is empty, the client MUST send "/" as the path within the
  > origin-form of request-target.
- Note: RFC 9110 defines GET and 200 (OK); RFC 9112 defines the form of the request line, with a lone slash for an empty path.
- Note: RFC 9112's update, RFC 9931, does not touch this.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].learn.facts[14] ("fact-padlock") — ⚠️

Claim: The padlock: your browser shows it when the page came over HTTPS from a site with a valid certificate

- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > The website you’re visiting has a valid certificate issued by a trusted authority.
- `cloudflare-mixed-content` §Mixed content errors
  > Normally, if your website loads all resources securely over HTTPS, visitors observe a lock icon in
  > the address bar of their browser.
- Note: What is wrong: it says the reader's browser shows a padlock, but Chrome, one of the most widely used browsers, no longer does. Google announced that Chrome 117 would replace the lock with a settings-style icon (Chromium Blog, 2 May 2023), and Chrome's help page today lists the secure state as a plain default icon. A Chrome reader would look for a padlock, find none, and could think a secure page is not secure. It needs a limit such as "some browsers, such as Edge".
- Note: The two cited pages do state it for the browsers they describe: Edge's picture for the secure state is a padlock, and Cloudflare speaks of browsers in general. The Chrome pages are not cited by the lesson and were read only to judge whether the claim is current.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].practice[0].options[0] (question "who-sees") — ✅

Claim: The site sees the proxy’s address. The proxy sees the site’s name, but can’t read your request. Feedback: Right. The proxy opens its own connection, so the site sees the proxy. It learns the site’s name from your CONNECT, but your request is encrypted by HTTPS. (right: true)

- `rfc-9110` §9.3.6
  > The CONNECT method requests that the recipient establish a tunnel to the destination origin server
  > identified by the request target and, if successful, thereafter restrict its behavior to blind
  > forwarding of data, in both directions, until the tunnel is closed.
- `rfc-9110` §9.3.6
  > consisting of only the host and port number of the tunnel destination, separated by a colon.
- `rfc-9110` §9.3.6
  > Tunnels are commonly used to create an end-to-end virtual connection, through one or more proxies,
  > which can then be secured using TLS
- `rfc-7239` §1
  > these proxies make the requests appear as if they originated from the proxy's IP address
- `paloalto-proxy-server` §How do proxy servers hide IP addresses?
  > Thus, the destination server sees the proxy's IP address, not the user's
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the endpoints.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: CONNECT and its tunnel. RFC 9846 defines TLS 1.3.
- Note: Leaves out organisations that decrypt HTTPS at the proxy, which the lesson teaches as a special case.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].practice[0].options[1] (question "who-sees") — ✅

Claim: The proxy encrypts your request, so no one can tell which site you visit. Feedback: Not quite. A proxy doesn’t encrypt by itself: the encryption is HTTPS’s. And the proxy itself sees which site you asked for. (right: false)

- `paloalto-proxy-server` §What does a proxy server do?
  > Proxies are used for privacy, access control, and performance optimization—but do not encrypt
  > traffic by default.
- `paloalto-proxy-server` §What are the limitations of proxy servers?
  > Basic proxies don't encrypt traffic, exposing data on public or untrusted networks.
- `rfc-9110` §9.3.6
  > consisting of only the host and port number of the tunnel destination, separated by a colon.
- `rfc-9110` §9.3.6
  > Tunnels are commonly used to create an end-to-end virtual connection, through one or more proxies,
  > which can then be secured using TLS
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the endpoints.
- Note: Correctly marked as not the answer.
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: the CONNECT request, which names the site to the proxy. RFC 9846 defines TLS 1.3.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].practice[0].options[2] (question "who-sees") — ✅

Claim: The site still sees your home’s address. Feedback: Not quite. The site’s connection comes from the proxy, so it sees the proxy’s address. Yours only reaches it if a proxy writes it in a header, and a tunnel can’t. (right: false)

- `rfc-7239` §1
  > these proxies make the requests appear as if they originated from the proxy's IP address
- `paloalto-proxy-server` §How do proxy servers hide IP addresses?
  > Thus, the destination server sees the proxy's IP address, not the user's
- `rfc-7239` §4
  > Information passed in this header field can be, for example, the source IP address of the request
- `rfc-9110` §3.7
  > A "tunnel" acts as a blind relay between two connections without changing the messages.
- `cloudflare-http-headers` §X-Forwarded-For
  > X-Forwarded-For maintains proxy server and original visitor IP addresses.
- `cloudflare-http-headers` §X-Forwarded-For
  > Cloudflare will send X-Forwarded-For: 203.0.113.1 to the origin.
- Note: Correctly marked as not the answer.
- Note: RFC 7239 defines the Forwarded header; RFC 9110 defines the tunnel, which leaves messages unchanged.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].practice[1].options[0] (question "reverse") — ✅

Claim: The site. It takes readers’ requests and passes each to a server behind it. Feedback: Right. A reverse proxy works for the site. It can also end HTTPS, spread requests over several servers, and answer from copies the site allows. (right: true)

- `rfc-9110` §3.7
  > A "gateway" (a.k.a. "reverse proxy") is an intermediary that acts as an origin server for the
  > outbound connection but translates received requests and forwards them inbound to another server or
  > servers.
- `rfc-9110` §3.7
  > Gateways are often used to encapsulate legacy or untrusted information services, to improve server
  > performance through "accelerator" caching, and to enable partitioning or load balancing of HTTP
  > services across multiple machines.
- `microsoft-what-is-proxy` §Reverse proxy
  > The reverse proxy receives incoming requests and forwards them to one of several back-end servers.
- `microsoft-what-is-proxy` §Reverse proxy
  > Load balance traffic across multiple services.
- `microsoft-what-is-proxy` §Reverse proxy
  > Serve cached responses to reduce back-end load.
- `microsoft-what-is-proxy` §Reverse proxy
  > Terminate TLS/SSL connections.
- `paloalto-proxy-server` §Reverse proxy
  > A reverse proxy acts on behalf of a server or service. It receives incoming requests from external
  > clients and routes them to backend systems.
- `paloalto-proxy-server` §Reverse proxy
  > Reverse proxies are typically used for load balancing, TLS termination, traffic steering, and web
  > application protection.
- `cloudflare-how-works` §Cloudflare as a reverse proxy
  > A reverse proxy is a network of servers that sits in front of web servers and either forwards
  > requests to those web servers, or handles requests on behalf of the web servers.
- `rfc-9111` §3
  > the no-store cache directive is not present in the response
- `rfc-9111` §3
  > if the cache is shared: the private response directive is either not present or allows a shared
  > cache to store a modified response
- Note: Defining: RFC 9110 is the current document that defines HTTP semantics: the reverse proxy. RFC 9111 defines which responses a cache may keep.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

### units[0].practice[1].options[1] (question "reverse") — ✅

Claim: The readers. It hides their addresses from the site. Feedback: Not quite. It works for the site, and it can pass each reader’s address on to the server in a header such as X-Forwarded-For. (right: false)

- `rfc-7239` §4
  > Information passed in this header field can be, for example, the source IP address of the request
- `rfc-7239` §4
  > This applies to forwarding proxies, as well as reverse proxies.
- `microsoft-app-gateway-how` §Modifications to the request
  > Application gateway inserts six additional headers to all requests before it forwards the requests
  > to the backend. These headers are x-forwarded-for,
- `cloudflare-http-headers` §X-Forwarded-For
  > X-Forwarded-For maintains proxy server and original visitor IP addresses.
- `cloudflare-http-headers` §X-Forwarded-For
  > Cloudflare will send X-Forwarded-For: 203.0.113.1 to the origin.
- `google-https-lb` §X-Forwarded-For header
  > The load balancer appends two IP addresses to the X-Forwarded-For header, separated by a single
  > comma, in the following order: The IP address of the client that connects to the load balancer
- `microsoft-what-is-proxy` §Reverse proxy
  > A reverse proxy sits in front of the server.
- Note: Correctly marked as not the answer.
- Note: RFC 7239 defines the Forwarded header, which covers reverse proxies too.
- Note: Currency: every source cited here was checked on 2026-12-25 (see The sources).

## The traced, example and unbacked items

The lesson has no analogy.

- `title` (unbacked): ✅
- `units[0].name` (unbacked): ✅
- `backing (the lesson's subtitle and summary)` (traced): ✅
- `units[0].backing (the unit's full name and purpose)` (traced): ✅
- `units[0].scene.backing (the scene)` (traced): ✅
- `units[0].overview.hookBacking (the Overview hook)` (traced): ✅
- `units[0].overview.backing (the Overview description)` (traced): ✅
- `units[0].overview.facts[0] (Overview fact "Does")` (traced): ✅
- `units[0].overview.facts[1] (Overview fact "Forward proxy")` (traced): ✅
- `units[0].overview.facts[2] (Overview fact "Reverse proxy")` (traced): ✅
- `units[0].overview.facts[3] (Overview fact "The site sees")` (traced): ✅
- `units[0].overview.facts[4] (Overview fact "OSI layer")` (traced): ✅
- `units[0].steps[0] (step "straight")` (traced): ✅
- `units[0].steps[0].facts[0] (step "straight", fact "Your laptop")` (example): ✅
- `units[0].steps[0].facts[1] (step "straight", fact "The site sees")` (traced): ✅
- `units[0].steps[0].facts[2] (step "straight", fact "Can read the request")` (traced): ✅
- `units[0].steps[0].facts[3] (step "straight", fact "Going to")` (traced): ✅
- `units[0].steps[0].events[0] (event "s1-get")` (traced): ✅
- `units[0].steps[0].events[1] (event "s1-row")` (traced): ✅
- `units[0].steps[0].events[2] (event "s1-page")` (traced): ✅
- `units[0].steps[1] (step "set-to-use")` (traced): ✅
- `units[0].steps[1].facts[0] (step "set-to-use", fact "The proxy")` (example): ✅
- `units[0].steps[1].facts[1] (step "set-to-use", fact "Your browser asks")` (traced): ✅
- `units[0].steps[1].facts[2] (step "set-to-use", fact "The proxy")` (traced): ✅
- `units[0].steps[1].facts[3] (step "set-to-use", fact "The answer")` (traced): ✅
- `units[0].steps[1].events[0] (event "s2-connect")` (traced): ✅
- `units[0].steps[1].events[1] (event "s2-tcp")` (traced): ✅
- `units[0].steps[1].events[2] (event "s2-ok")` (traced): ✅
- `units[0].steps[2] (step "tunnel")` (traced): ✅
- `units[0].steps[2].facts[0] (step "tunnel", fact "The site sees")` (traced): ✅
- `units[0].steps[2].facts[1] (step "tunnel", fact "The proxy reads")` (traced): ✅
- `units[0].steps[2].facts[2] (step "tunnel", fact "The proxy knows")` (traced): ✅
- `units[0].steps[2].facts[3] (step "tunnel", fact "A proxy")` (traced): ✅
- `units[0].steps[2].events[0] (event "s3-in")` (traced): ✅
- `units[0].steps[2].events[1] (event "s3-out")` (traced): ✅
- `units[0].steps[2].events[2] (event "s3-row")` (traced): ✅
- `units[0].steps[2].events[3] (event "s3-back")` (traced): ✅
- `units[0].steps[2].events[4] (event "s3-page")` (traced): ✅
- `units[0].steps[3] (step "reverse-proxy")` (traced): ✅
- `units[0].steps[3].facts[0] (step "reverse-proxy", fact "techconcepts.app’s address")` (traced): ✅
- `units[0].steps[3].facts[1] (step "reverse-proxy", fact "Your encrypted connection")` (traced): ✅
- `units[0].steps[3].facts[2] (step "reverse-proxy", fact "The web server")` (traced): ✅
- `units[0].steps[3].events[0] (event "s4-get")` (traced): ✅
- `units[0].steps[3].events[1] (event "s4-note")` (traced): ✅
- `units[0].steps[4] (step "passed-on")` (traced): ✅
- `units[0].steps[4].facts[0] (step "passed-on", fact "The server sees")` (traced): ✅
- `units[0].steps[4].facts[1] (step "passed-on", fact "Your address")` (traced): ✅
- `units[0].steps[4].facts[2] (step "passed-on", fact "Inside the site")` (traced): ✅
- `units[0].steps[4].facts[3] (step "passed-on", fact "A reverse proxy can also")` (traced): ✅
- `units[0].steps[4].events[0] (event "s5-get")` (traced): ✅
- `units[0].steps[4].events[1] (event "s5-row")` (traced): ✅
- `units[0].steps[4].events[2] (event "s5-ok")` (traced): ✅
- `units[0].steps[4].events[3] (event "s5-page")` (traced): ✅
- `units[0].practice[0].prompt (question "who-sees")` (unbacked): ✅
- `units[0].practice[1].prompt (question "reverse")` (unbacked): ✅

## The sources

- `cloudflare-gateway-proxy`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `cloudflare-how-works`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `cloudflare-http-headers`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `cloudflare-mixed-content`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `cloudflare-network-layers`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `cloudflare-tls-decryption`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `google-cdn-overview`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `google-https-lb`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `google-lb-overview`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `google-swp-overview`: the page is live and was last updated on 2026-12-10, but its Deployment modes section, cited five times, is gone. Checked 2026-12-25.
- `google-swp-tls`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `microsoft-app-gateway`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `microsoft-app-gateway-how`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `microsoft-app-gateway-tls`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `microsoft-edge-secure`: the page is live and describes the current browser; its picture for a secure connection is a padlock. Checked 2026-12-25.
- `microsoft-what-is-proxy`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `microsoft-windows-proxy`: the page is live and describes a current product or current practice. Checked 2026-12-25.
- `paloalto-proxy-server`: the page is live, an explainer of current practice. Checked 2026-12-25.
- `rfc-3022`: Informational; the RFC Editor lists nothing that obsoletes or updates it. Checked 2026-12-25.
- `rfc-4787`: Best Current Practice; not obsoleted. Updated by RFC 6888 and RFC 7857, neither of which changes the cited section's facts. Checked 2026-12-25.
- `rfc-7239`: Proposed Standard; not obsoleted or updated. Checked 2026-12-25.
- `rfc-791`: Internet Standard; not obsoleted. Updated by RFC 1349, RFC 2474 and RFC 6864, on other header fields. Checked 2026-12-25.
- `rfc-9110`: Internet Standard; not obsoleted or updated. Checked 2026-12-25.
- `rfc-9111`: Internet Standard; not obsoleted or updated. Checked 2026-12-25.
- `rfc-9112`: Internet Standard; not obsoleted. Updated by RFC 9931, whose rules on CONNECT were read and change no claim here. Checked 2026-12-25.
- `rfc-9293`: Internet Standard; not obsoleted or updated. Checked 2026-12-25.
- `rfc-9846`: Proposed Standard, July 2026; the current TLS 1.3 document, not obsoleted or updated. Checked 2026-12-25.

## The limit overrides

None.
