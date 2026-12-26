```json fact-check
{
  "slug": "what-is-ip",
  "hash": "99632cb0b8ff196c52511facb0d4a1e3c66b1b4bed4c9a31c6965510e9c638aa",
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
    "units[0].overview.facts[1] (Overview fact \"Addresses\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Each hop\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Guarantees\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "✅",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "✅",
    "units[0].steps[0] (step \"routing-decision\")": "✅",
    "units[0].steps[0].facts[0] (step \"routing-decision\", fact \"Destination\")": "✅",
    "units[0].steps[0].facts[1] (step \"routing-decision\", fact \"My network\")": "✅",
    "units[0].steps[0].facts[2] (step \"routing-decision\", fact \"Same network?\")": "✅",
    "units[0].steps[0].facts[3] (step \"routing-decision\", fact \"So send it to\")": "✅",
    "units[0].steps[1] (step \"arp-resolution\")": "✅",
    "units[0].steps[1].facts[0] (step \"arp-resolution\", fact \"Asks\")": "✅",
    "units[0].steps[1].facts[1] (step \"arp-resolution\", fact \"Sent to\")": "✅",
    "units[0].steps[1].facts[2] (step \"arp-resolution\", fact \"Answer\")": "✅",
    "units[0].steps[1].facts[3] (step \"arp-resolution\", fact \"Kept in\")": "✅",
    "units[0].steps[1].events[0] (event \"m1\")": "✅",
    "units[0].steps[1].events[1] (event \"m2\")": "✅",
    "units[0].steps[2] (step \"ip-encapsulation\")": "✅",
    "units[0].steps[2].facts[0] (step \"ip-encapsulation\", fact \"Source\")": "✅",
    "units[0].steps[2].facts[1] (step \"ip-encapsulation\", fact \"Destination\")": "✅",
    "units[0].steps[2].facts[2] (step \"ip-encapsulation\", fact \"TTL\")": "✅",
    "units[0].steps[2].facts[3] (step \"ip-encapsulation\", fact \"Frame to\")": "✅",
    "units[0].steps[2].events[0] (event \"m3\")": "✅",
    "units[0].steps[2].events[1] (event \"written-1\")": "✅",
    "units[0].steps[3] (step \"nat-and-forwarding\")": "✅",
    "units[0].steps[3].facts[0] (step \"nat-and-forwarding\", fact \"Private source\")": "✅",
    "units[0].steps[3].facts[1] (step \"nat-and-forwarding\", fact \"Replaced with\")": "✅",
    "units[0].steps[3].facts[2] (step \"nat-and-forwarding\", fact \"Each hop\")": "✅",
    "units[0].steps[3].facts[3] (step \"nat-and-forwarding\", fact \"Arrives with\")": "✅",
    "units[0].steps[3].events[0] (event \"m4\")": "✅",
    "units[0].steps[3].events[1] (event \"written-2\")": "✅",
    "units[0].steps[3].events[2] (event \"m5\")": "✅",
    "units[0].steps[3].events[3] (event \"written-3\")": "✅",
    "units[0].steps[4] (step \"return-routing\")": "✅",
    "units[0].steps[4].facts[0] (step \"return-routing\", fact \"Reply to\")": "✅",
    "units[0].steps[4].facts[1] (step \"return-routing\", fact \"Router changes it to\")": "✅",
    "units[0].steps[4].facts[2] (step \"return-routing\", fact \"Path back\")": "✅",
    "units[0].steps[4].facts[3] (step \"return-routing\", fact \"From outside\")": "✅",
    "units[0].steps[4].events[0] (event \"m6\")": "✅",
    "units[0].steps[4].events[1] (event \"written-4\")": "✅",
    "units[0].steps[4].events[2] (event \"m7\")": "✅",
    "units[0].steps[4].events[3] (event \"written-5\")": "✅",
    "units[0].steps[0].deep[0] (step \"routing-decision\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"arp-resolution\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"ip-encapsulation\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"nat-and-forwarding\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"return-routing\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.lead[1] (\"lead-2\")": "✅",
    "units[0].learn.terms[0] (\"term-ip\")": "✅",
    "units[0].learn.terms[1] (\"term-routing\")": "✅",
    "units[0].learn.terms[2] (\"term-gateway\")": "✅",
    "units[0].learn.terms[3] (\"term-mac\")": "✅",
    "units[0].learn.terms[4] (\"term-arp\")": "✅",
    "units[0].learn.terms[5] (\"term-header\")": "✅",
    "units[0].learn.terms[6] (\"term-ttl\")": "✅",
    "units[0].learn.terms[7] (\"term-nat\")": "✅",
    "units[0].learn.terms[8] (\"term-forwarding\")": "✅",
    "units[0].learn.terms[9] (\"term-encapsulation\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-ipv4\")": "✅",
    "units[0].learn.facts[1] (\"fact-ipv6\")": "✅",
    "units[0].learn.facts[2] (\"fact-private\")": "✅",
    "units[0].learn.facts[3] (\"fact-header\")": "✅",
    "units[0].learn.facts[4] (\"fact-defined\")": "✅",
    "units[0].learn.facts[5] (\"fact-osi\")": "✅",
    "units[0].learn.facts[6] (\"fact-label\")": "✅",
    "units[0].learn.facts[7] (\"fact-ttl\")": "✅",
    "units[0].learn.facts[8] (\"fact-arp\")": "✅",
    "units[0].learn.facts[9] (\"fact-frame\")": "✅",
    "units[0].learn.facts[10] (\"fact-hop\")": "✅",
    "units[0].learn.facts[11] (\"fact-nat\")": "✅",
    "units[0].learn.facts[12] (\"fact-reply\")": "✅",
    "units[0].learn.facts[13] (\"fact-outside\")": "✅",
    "units[0].practice[0].options[0] (question \"source-swap\")": "✅",
    "units[0].practice[0].options[1] (question \"source-swap\")": "✅",
    "units[0].practice[0].options[2] (question \"source-swap\")": "✅",
    "units[0].practice[1].options[0] (question \"loops\")": "✅",
    "units[0].practice[1].options[1] (question \"loops\")": "✅",
    "units[0].practice[1].options[2] (question \"loops\")": "✅",
    "units[0].practice[0].prompt (question \"source-swap\")": "✅",
    "units[0].practice[1].prompt (question \"loops\")": "✅"
  },
  "sources": [
    {
      "id": "cisco-dai",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisco-route-command",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-network-layers",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-ip-parameters",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-protocol-numbers",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-arp",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-osi",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-route",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1122",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1812",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1918",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-3022",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-3704",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4271",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4632",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4787",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4861",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4864",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5227",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6250",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7066",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-791",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-792",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8200",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-826",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-894",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9293",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9724",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 208,
    "digest": "e1a6aa73f8a47e04873e76f9d940326b49e9182e1119ae4c759fcf8c8feacae0",
    "files": {
      "cloudflare-network-layers": "048e93c675a2e21e33c7a1f514a1a4f53ad46c4f794873f523afac3f9bb123ee",
      "microsoft-osi": "c0b92f0ae90dae1a0ad2b52d38592e6150dcfd9692ac09091478aff5008c8ae6",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "rfc-4632": "13694a39f586eb2054407780edccdf7c39332e57f067c8008bba4326bfc24fa9",
      "microsoft-route": "3a22184383fd835fe58f913facac0c9a9410bcdfec474f5e9c95c5804f7e1d65",
      "cisco-route-command": "0b59ff9761f82f20946acdf9975a9442b4a5687030044c53bd931d381f3ad3fc",
      "rfc-894": "be88b9301e53f986aca3a0e55e488d1d79bae3f88fe3f257640397bc089e7035",
      "rfc-826": "01bc62fe6a37e90f1246ac43e8e145f1322b4ed1474836145c3da93d2bd3c8a6",
      "cisco-dai": "e9a1f7e9361ac813bd127d8e8029a66ae756163ee9e7ddb484f689942adecd16",
      "microsoft-arp": "1549e853a8db1ed521cc0102ae484264237bab25f2919620b6dc0afe1f9b1dfe",
      "rfc-4861": "1a4309c117d765a7c0edfcb2297fc90c3c09f0fcae255f15e53b20748bcc09fb",
      "rfc-5227": "bfe6de915c68fddffa6bee54dd217a377d2c694c4233cef1696c936d4202ecd4",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "iana-protocol-numbers": "87719866f1d7b0afb9acf32b120c3db3fb73289c8f010ea94e14a17502a2c614",
      "rfc-1812": "72c2c27fecd3eef085f978a8c0ee5f364877708bfc0251af1c8437b56ad2f56d",
      "rfc-3022": "c57fe60c46eff630d4d82eece5bf624ba3ac80f16711e7acdb44a28e01331d86",
      "rfc-4787": "5db82ec5f0d6b9b0fc0a37ce7d5b40592e4e6f41562ba8fbc55f1daa52648405",
      "rfc-792": "58714393ded142bacf188d7e8977eef98f4110c4c87ac94595f750df5664c2c6",
      "rfc-1918": "56c43465298772bc4d899923f1785b7b7bf8dd2c9f2f9a53422800ddc5cf9337",
      "rfc-4864": "b1d91c59a4358eb417749fdf08daed2ccab9052b4d3426718def58e0b33e2b09",
      "rfc-4271": "98b851146abcd56ecbb398dd1a818bcde2dcac6fde3d901c423d988f86eaab76",
      "iana-ip-parameters": "da4e34e9d8b1873fdf11ecafc69f1eec8667e8fe5b556c00135348c737ec210d",
      "rfc-6250": "d592b2bd89f6f85949b3b5638a45d61f93775711ce459a1f7e6f43f09dd284f9",
      "rfc-3704": "79aadfe01455bcb96b1663b0bd299c93649f12e623e20105ee0810839a128f89",
      "rfc-9724": "b0ad27b88fe2c18981558885cff56b523539a5d69784a5188887ab0fbb06095e",
      "rfc-7066": "13210647d7dfba285bed43f6d8be24df9c37e4f66dc5a7e553cfb812400f3e3d",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-8200": "371ae3f133d562db5d6385e6def4ca9914c4f831be228ea7779fd28799c2f490"
    }
  },
  "items": {
    "title": "f33ad85e5f00138a8205754c4b32720f9823447a06791d3b9327da854275e20a",
    "units[0].name": "5899165ed8dc57e167062311c6906ac5c6bca8d0a16c5d5201858a870f4f4ae4",
    "units[0].osi": "c3e9ed14b10d30959e193a4bad8102ec2f4a38f3d244e8a17db38f114da3fd29",
    "backing (the lesson's subtitle and summary)": "6d8e5d7896390b879f0eb93fb7d90dc6decf7f75a0e78d6cfbda2b22fab98952",
    "units[0].backing (the unit's full name and purpose)": "9c15679c9caeaf1314eaa148755ca28346eda69d7fe6b6bb5bccdb86f5b38e16",
    "units[0].scene.backing (the scene)": "41c038dd33c46d50c89d0b6c796af9aa87d566a1552efddb4ba003a0010a0555",
    "units[0].overview.hookBacking (the Overview hook)": "ab596643ff5bd08199f04c33122b0e3cda929b6c1ea5ea75195c0a1f9bd18e0b",
    "units[0].overview.backing (the Overview description)": "774b0dd34da4f66bba77295401ece537dcf4980485cfa89d2a4dd4469c373d7d",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "f35fd6fd54533dd822fdbc99d0fcf1da63ec28438919b011acc0d1d12a1575ae",
    "units[0].overview.facts[1] (Overview fact \"Addresses\")": "d200aa6df3d843f7134d4458d882c477c08da6eff49fcca718b4387e47ce06b5",
    "units[0].overview.facts[2] (Overview fact \"Each hop\")": "cb0a3a9cdb46027098754aec7ec7c88ffdf9abb95cf0c57532af4a6f4bbed728",
    "units[0].overview.facts[3] (Overview fact \"Guarantees\")": "fd66f9a734f1d600628380af02328e739fa7a75069752255048bff0929235e0a",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "1c8a653b23fac582bf31a0e983668e4dbcfddbe9615bf52e8f38c1effa70ac4c",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "6b0cbc0cc6159e1203c4e97428cd239bdab8fd13162ba1f1fbeab0d10e6bb999",
    "units[0].steps[0] (step \"routing-decision\")": "42870fe3eb9a1e70000782764bbebe38cc6b64ce0a074b36c6fb967066a7734a",
    "units[0].steps[0].facts[0] (step \"routing-decision\", fact \"Destination\")": "05ccb056384e9aa7f01907c1b3a2276951ed1459b79a5e36f68899a7d4fc0587",
    "units[0].steps[0].facts[1] (step \"routing-decision\", fact \"My network\")": "a232f30f70c8e597d3268b77e8b61808cab75ea637e999d0b3571cc8a68078a5",
    "units[0].steps[0].facts[2] (step \"routing-decision\", fact \"Same network?\")": "2832fe6908abe476a58ef2dc48fb367495f8d2e59f9a7f2e2aa7cdc3458a9ce4",
    "units[0].steps[0].facts[3] (step \"routing-decision\", fact \"So send it to\")": "470c6f55d6065a374397dfd0fdb5c17dcc575332fe9ef0abf08a7f0b669d6a2e",
    "units[0].steps[1] (step \"arp-resolution\")": "e2cffcef7f20959585baa669241ffd5864e39729bcd82c843cb98f5b64482c72",
    "units[0].steps[1].facts[0] (step \"arp-resolution\", fact \"Asks\")": "b6eee2a16193d3366d83a6ca20f72c0104d4484f21bdb21d27a5cacad5ab2d6c",
    "units[0].steps[1].facts[1] (step \"arp-resolution\", fact \"Sent to\")": "32d165fd5c4522eaf1cb3908b10ab68db6346ecb1c002c6501ca851a68267578",
    "units[0].steps[1].facts[2] (step \"arp-resolution\", fact \"Answer\")": "eefc0827d5d9f64cdee5ffa19053e782f535da09265f084b839bc58b7a1acf4b",
    "units[0].steps[1].facts[3] (step \"arp-resolution\", fact \"Kept in\")": "6bb49548c44c8e5e25d8131d676ec1dd37d3e4ff011bde64e90c3f6772b6dabb",
    "units[0].steps[1].events[0] (event \"m1\")": "e815d1f4b564cd1ab98bfff8f476a50a2cea09bd5c30c8addf75a9f2be2c39f0",
    "units[0].steps[1].events[1] (event \"m2\")": "844917a748cf4e7bb305a42c4749642609a5c3c1ac9ef19643298e2598ce5357",
    "units[0].steps[2] (step \"ip-encapsulation\")": "59b9603c6220f5bf017441aa0e628015fa67d57b049eaf728bb090a8d0239616",
    "units[0].steps[2].facts[0] (step \"ip-encapsulation\", fact \"Source\")": "26d0c148f6b57983f837a342ffbc158903c251e3e64cb013679efcc3f00ba971",
    "units[0].steps[2].facts[1] (step \"ip-encapsulation\", fact \"Destination\")": "582a0d2f6c3ffc9c012d3cea950b9cfe1662e32ef6aa0d56a1e841ae0d8a8080",
    "units[0].steps[2].facts[2] (step \"ip-encapsulation\", fact \"TTL\")": "c4a09bfa79539ca2a07daa39f6361ea6b11d5a412264ab97e6b81867b1d133a2",
    "units[0].steps[2].facts[3] (step \"ip-encapsulation\", fact \"Frame to\")": "c995b594013e356d4c3f20019954ef7197d9ff90109cafe61a9cdda244cef31e",
    "units[0].steps[2].events[0] (event \"m3\")": "bed3b689bf4a8339ef394a7f4faaa8ad65ad3cd07943ff90cee5af20a7cf6941",
    "units[0].steps[2].events[1] (event \"written-1\")": "6d8af60dab65a42d2cdfdc4a1793c1cf8659d002ea93bcd6f9c57087d8e8d4c9",
    "units[0].steps[3] (step \"nat-and-forwarding\")": "037cf26048a8af5f3648bf395485c6b787bb2e839703768efeb7015c41548616",
    "units[0].steps[3].facts[0] (step \"nat-and-forwarding\", fact \"Private source\")": "9d861b8f075741a46bf35e182bf5ad46f7057cf3ab06c2edd8206cf7e9415b46",
    "units[0].steps[3].facts[1] (step \"nat-and-forwarding\", fact \"Replaced with\")": "def54838372150b0f1a8e73fa5710b723a724fc13ca39e4fa0d9948bb39f2402",
    "units[0].steps[3].facts[2] (step \"nat-and-forwarding\", fact \"Each hop\")": "9c7526aac6020a0890943dd52eef489e669762ccb6a88727590c02fe8c89f148",
    "units[0].steps[3].facts[3] (step \"nat-and-forwarding\", fact \"Arrives with\")": "9dc93f839bda418ba1deef9d74b6e9f3b5af589cf276fa87ce0e4e43d2424a07",
    "units[0].steps[3].events[0] (event \"m4\")": "aafbfec4bf38f3e143073bd337713a52707160e9a4158a398b9842fa185e6311",
    "units[0].steps[3].events[1] (event \"written-2\")": "be969b6991c144e30b0cbf9283531212a0de2b2f6832f9921c4e3eb974b2880e",
    "units[0].steps[3].events[2] (event \"m5\")": "6ac3b510b38c54b12fef4bf32a0e5f643389274848fe038fe6204f28035489ef",
    "units[0].steps[3].events[3] (event \"written-3\")": "f20c0362c36b1eabddc86360324ce3a0bdc5b3466d4b533abf12dc1c03554b43",
    "units[0].steps[4] (step \"return-routing\")": "e4a11eaa1152e7e6404f3b9fad992bc95b6c4bc570f0110b56a97d7afc9a597d",
    "units[0].steps[4].facts[0] (step \"return-routing\", fact \"Reply to\")": "1b1099253d2400309d2fe5370787b8e8533685ebb496ba3c9b967917ff2c3f52",
    "units[0].steps[4].facts[1] (step \"return-routing\", fact \"Router changes it to\")": "f9f28abc5c5ed3ac14cf75d92cea8136ad0d644381f6f6890cc1bf85bf8eef1b",
    "units[0].steps[4].facts[2] (step \"return-routing\", fact \"Path back\")": "66b31d4239014ce3760f41d2f67e53538f695322e63c416ab4c502234491447c",
    "units[0].steps[4].facts[3] (step \"return-routing\", fact \"From outside\")": "acb4d0a8be198f005d9c8d0e4b14053e5b060c4d97cb0a146ef8d1dceb016721",
    "units[0].steps[4].events[0] (event \"m6\")": "5ad97cc6645ffa16376bb2969bcfd95a13d53bd829fec83ba55da4bc21c053cb",
    "units[0].steps[4].events[1] (event \"written-4\")": "409da78ef8456a0ff5a85d190ca31eb82f36fde9aaac8ec2de73d0ff598d7812",
    "units[0].steps[4].events[2] (event \"m7\")": "042bad1bc163237f3e1c45e7faa211adcf3449bfe19bf3f3bb4146835f146497",
    "units[0].steps[4].events[3] (event \"written-5\")": "53723df213778a0cdc23278ed7befd5b01f0ea7e0c9c18a5943503014846508c",
    "units[0].steps[0].deep[0] (step \"routing-decision\", Go deeper)": "a31f7e2273502b8e8c03280d43ec885b9a53050b463a3c65e0223c66d188ede8",
    "units[0].steps[1].deep[0] (step \"arp-resolution\", Go deeper)": "34f322a5e4948c009093af7519b13438628627f7e93af76c685e8de5577c233c",
    "units[0].steps[2].deep[0] (step \"ip-encapsulation\", Go deeper)": "88268ea0f24f2c10e7c042a6364a786063bf8db2d7f2925ad52b7dd60075fd47",
    "units[0].steps[3].deep[0] (step \"nat-and-forwarding\", Go deeper)": "a63836ad92d6f92f346e4d666a632ff1fc7752728942005a1f428e7021d2cdca",
    "units[0].steps[4].deep[0] (step \"return-routing\", Go deeper)": "4684ae21ee7141a28b63f18a04cbc268a34c0bba6375e387716662184348cb77",
    "units[0].learn.lead[0] (\"lead-1\")": "357b071e6448444506ae78e5884ce1b9028b4052b4c2e140bc264c7b17783150",
    "units[0].learn.lead[1] (\"lead-2\")": "d61654193a2e57656cde7bde935398fc4dfcc4ec1243d4313492555233df87fb",
    "units[0].learn.terms[0] (\"term-ip\")": "742d0fac57cfe3626aeb4e9732c12d5d582b5ea5aa5d727ca6a6b7f2e30e3820",
    "units[0].learn.terms[1] (\"term-routing\")": "e8f5cd91f8c78a2264f63200e213cfe3319569d049c12ea499032e71f74245e6",
    "units[0].learn.terms[2] (\"term-gateway\")": "4b3dc9c0d1f73da20bb6ebd0d791154ac962c614c5d0abd10af66d4ece455a38",
    "units[0].learn.terms[3] (\"term-mac\")": "3c5be9704a4c3e252c6a000a7cc1589e1efff1ed9b61ffaaecb88f2bc9c6fb01",
    "units[0].learn.terms[4] (\"term-arp\")": "182329d69a6885914a2adcdccbcfab3f347fbf7d9e420d24c138542b66d0352c",
    "units[0].learn.terms[5] (\"term-header\")": "a625ac26047060cb8d22e47175b2f95348f6750f8ed2f18ea71d0d7920f7c195",
    "units[0].learn.terms[6] (\"term-ttl\")": "4059346ba94ec9283b67090b443fd653098bce8cb57c6f964e96aa0374aa4699",
    "units[0].learn.terms[7] (\"term-nat\")": "fac65503675ad130e6c14b6cff786a8a2563879f502abdcacf66a3154bb50e92",
    "units[0].learn.terms[8] (\"term-forwarding\")": "3c8386fd7076e6a2f5bb42ba604db7a92fdd0f08dce266c91763d6da5e831ce8",
    "units[0].learn.terms[9] (\"term-encapsulation\")": "ea3e6ead60d10e4a1fdbc9187d453acbfa71b66302af70ff6ed491f97b89de52",
    "units[0].learn.pattern (\"pattern\")": "b05a120ff10bd8c7cbed46acd0dcea389f07cf418706ce8ed1067a1a119036c0",
    "units[0].learn.why[0] (\"why-1\")": "53348b5bd655366b24812fcf13be25d11dec690de48fce1e283fa611740b53c6",
    "units[0].learn.why[1] (\"why-2\")": "b198cc2de60e22ffa9330c34eda34dae3c1d5231199377d6ba44f6e849c2df32",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "a7737cad74a672739483b2fd39ed1cab7327785506a1b2f8f7539e085817a3e8",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "b2a404da4f0e2cd393063198e30a4720b29308431d733057eadf91aa616841b1",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "000fe1942439764d103a49c3b0d0b28c330a2d5b2ebcd8a87c21a5406fbf1423",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "43f3b20ac9cfa0d4da6c222044c58e245560bd85496bbc068d071943f55e9616",
    "units[0].learn.facts[0] (\"fact-ipv4\")": "c0d9e35a1d6c41055ecf51b89c6dc9cd1091c682955293c94a9a0e8b4647eeb2",
    "units[0].learn.facts[1] (\"fact-ipv6\")": "9384158e99f07c47b682f44d0dcd0b3d9558cf50bde88c1b3e84b58d784de259",
    "units[0].learn.facts[2] (\"fact-private\")": "aed6a5c595fc30235077b1d1df74e3ae2ed28d7ebcb2d20d99a9c9cae3875a44",
    "units[0].learn.facts[3] (\"fact-header\")": "6b5da3a1334ff9ef2975e8359b34df4f55a5b975f87f513c90f4c9d4bcb1de40",
    "units[0].learn.facts[4] (\"fact-defined\")": "a1bc71e3f70b3637163a56ee4d330aef396aef2fce562b57037c066be17a5fff",
    "units[0].learn.facts[5] (\"fact-osi\")": "4210b980d5487fd317df88e301f7681c1c1c0ddcaa689478608eacd9d96a4dec",
    "units[0].learn.facts[6] (\"fact-label\")": "f514aeeeec5df3824ef63f52cd20885edba0f278068ba5ec0570371a26d3f228",
    "units[0].learn.facts[7] (\"fact-ttl\")": "58a2721f3e36caf2a8ef6376ff75962b958523fd7d69676af2a800afeb8b8fc0",
    "units[0].learn.facts[8] (\"fact-arp\")": "b6728c360cb009d8bfcb8db72a996f0c591873a5a240e64424d2e11df3acc314",
    "units[0].learn.facts[9] (\"fact-frame\")": "584eecd1dd33b9d77195068f54547d783d47f95c9efed821a1ebdea183c8357f",
    "units[0].learn.facts[10] (\"fact-hop\")": "c8ff20dedea13bc9986d5db55343666a8dbd9ad98f7b32bd0979553669e1de0a",
    "units[0].learn.facts[11] (\"fact-nat\")": "771f15130ba56af71fd4f9014cf91659833b29c8b9e0968e40a61cf40617a24e",
    "units[0].learn.facts[12] (\"fact-reply\")": "b1e2d6ca5821c17e78695a21052b1d53a864b55fd7a3a472f693f5e49c088f7d",
    "units[0].learn.facts[13] (\"fact-outside\")": "3c98401aa9fa28a15c6e8354a133e7d797edfeac4aaf1cefc14f323a51ab3ed1",
    "units[0].practice[0].options[0] (question \"source-swap\")": "864df7afcac8dc5718585f4d9523122db0a5909e7cc9b9d159ff61f0a9534f61",
    "units[0].practice[0].options[1] (question \"source-swap\")": "64ac68f7f1847d3cbd6d88fae0d973841e39d1071414182950f33f54f2bf56b8",
    "units[0].practice[0].options[2] (question \"source-swap\")": "555a43948f983373a049ee7428b199bac6ee6d1891915dbea9d13db2fa865cd9",
    "units[0].practice[1].options[0] (question \"loops\")": "432df055042d2a9c87a1b7f0979bc01c2693c9f0b93ad809b791c15718dd7c71",
    "units[0].practice[1].options[1] (question \"loops\")": "0f132b9fe2b1fb1c996ed5d4ac4f2911e345d897dbdd8365e0316d6748a76d95",
    "units[0].practice[1].options[2] (question \"loops\")": "5d7e76ebbfa704a8148498e0737a625638e19074f6c0b715828533eb57b55442",
    "units[0].practice[0].prompt (question \"source-swap\")": "0cdc446de44d9b7c5baabb1de4a0d3fc5a548cc42bdb07bd8f6420d9ede7b7fe",
    "units[0].practice[1].prompt (question \"loops\")": "f4720f13ef1895d2de0f10316b4920a904040ea61fc518105e19f6adae650e67"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact check: what-is-ip

## Claims

### units[0].osi — ✅

Text: 3

- `cloudflare-network-layers` §Network Layers
  > 3 Network layer IP, GRE, any packet/protocol
- `microsoft-osi` §Transport layer
  > if the network layer is unreliable or supports datagrams (as with TCP/IP's IP layer or
  > NWLink's IPX layer)
- Note: Two vendors, each placing IP at the network layer of the OSI model. Cloudflare prints the number 3; Microsoft names the layer, in the page's own description of the seven-layer model. Both pages are live and current.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].steps[0].deep[0] (step "routing-decision", Go deeper) — ✅

Text: The laptop compares the destination with its own address and subnet mask: 192.168.1.100/24 covers 192.168.1.0 to 192.168.1.255. Anything outside matches only the default route, 0.0.0.0/0, whose next hop is the gateway, 192.168.1.1. You can see the table with route print on Windows.

- `rfc-1122` §3.3.1.1
  > If the IP destination address bits extracted by the address mask match the IP source address
  > bits extracted by the same mask, then the destination is on the corresponding connected
  > network, and the datagram is to be transmitted directly to the destination host. (c) If not,
  > then the destination is accessible only through a gateway.
- `rfc-1122` §3.3.1.2
  > If the route cache contains no information for a particular destination, the host chooses a
  > "default" gateway and sends the datagram to it.
- `rfc-4632` §3.1
  > the legacy "Class C" network number 192.168.99.0 is defined as the prefix 192.168.99.0/24;
  > the most significant 24 bits are ones and the least significant 8 bits are zeros.
- `rfc-4632` §5.1
  > Note that the degenerate route to prefix 0.0.0.0/0 is used as a default route and MUST be
  > accepted by all implementations.
- `microsoft-route` §Parameters
  > Specifies the forwarding or next hop IP address over which the set of addresses defined by
  > the network destination and subnet mask are reachable.
- `microsoft-route` §Introduction
  > Displays and modifies the entries in the local IP routing table.
- `microsoft-route` §Examples
  > To display the entire contents of the IP routing table, type: route print
- `microsoft-route` §Examples
  > To add a default route with the default gateway address of 192.168.12.1, type: route add
  > 0.0.0.0 mask 0.0.0.0 192.168.12.1
- `cisco-route-command` §Use the Route Command
  > In order to view the entire contents of the IP routing table, issue the route print command.
- Note: RFC 1122 defines a host's choice between local delivery and a gateway; RFC 4632 defines prefix notation and the default route. A /24 leaves 8 bits, 256 addresses, so .0 to .255 is right.
- Note: Leaves out the loopback, multicast and local broadcast entries a real host table also holds; an address on the internet still matches only the default route.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].steps[1].deep[0] (step "arp-resolution", Go deeper) — ✅

Text: The ARP request goes to the broadcast MAC address ff:ff:ff:ff:ff:ff, so every device on the network reads it, and only the owner of 192.168.1.1 replies, directly. The laptop keeps the answer in its ARP cache for a short while. IPv6 does the same job with Neighbor Discovery. Forged ARP replies (ARP spoofing) can trick devices into sending their traffic to an attacker.

- `rfc-894` §Address Mappings
  > the broadcast Ethernet address (of all binary ones, FF-FF-FF-FF-FF-FF hex).
- `rfc-826` §Packet Generation
  > It then causes this packet to be broadcast to all stations on the Ethernet cable originally
  > determined by the routing mechanism.
- `rfc-826` §An Example
  > and broadcasts this packet to everybody on the cable.
- `rfc-826` §An Example
  > sends the packet directly (not broadcast) to EA(X).
- `cisco-dai` §Understanding Dynamic ARP Inspection
  > All hosts within the broadcast domain receive the ARP request, and Host A responds with its
  > MAC address.
- `cisco-dai` §Understanding Dynamic ARP Inspection
  > Hosts with poisoned ARP caches use the MAC address MC as the destination MAC address for
  > traffic intended for IA or IB. This means that Host C intercepts that traffic.
- `rfc-1122` §2.3.2.1
  > An implementation of the Address Resolution Protocol (ARP) [LINK:2] MUST provide a mechanism
  > to flush out-of-date cache entries.
- `rfc-1122` §2.3.2.1
  > Approaches (1) and (2) involve ARP cache timeouts on the order of a minute or less.
- `microsoft-arp` §Introduction
  > The ARP cache contains one or more tables that are used to store IP addresses and their
  > resolved Ethernet or Token Ring physical addresses.
- `rfc-4861` §1
  > Nodes (hosts and routers) use Neighbor Discovery to determine the link-layer addresses for
  > neighbors known to reside on attached links and to quickly purge cached values that become
  > invalid.
- `rfc-4861` §3.1
  > The IPv6 Neighbor Discovery protocol corresponds to a combination of the IPv4 protocols
  > Address Resolution Protocol [ARP], ICMP Router Discovery [RDISC], and ICMP Redirect
  > [ICMPv4].
- `rfc-5227` §5
  > A malicious host may send fraudulent ARP packets on the network, interfering with the
  > correct operation of other hosts. For example, it is easy for a host to answer all ARP
  > Requests with Replies giving its own hardware address, thereby claiming ownership of every
  > address on the network.
- Note: RFC 826 defines ARP. RFC 1122 defines the duty to flush stale ARP cache entries, and RFC 4861 defines Neighbor Discovery.
- Note: Leaves out proxy ARP, where a router answers for another device, and that Neighbor Discovery uses multicast. The later updates to RFC 826 (RFC 5227 and RFC 5494) change neither the broadcast request nor the direct reply.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].steps[2].deep[0] (step "ip-encapsulation", Go deeper) — ✅

Text: An IPv4 header is 20 bytes: version, header length, total length, an ID and fragment fields, TTL, the protocol inside (6 TCP, 17 UDP, 1 ICMP), a checksum, and the two addresses. The Ethernet frame around it carries MAC addresses, which change at every hop; the IP addresses inside stay the same end to end, unless NAT changes them. A packet too big for a link is split up (fragmented), or dropped with an ICMP message if it’s marked Don’t Fragment.

- `rfc-791` §3.1
  > The maximal internet header is 60 octets, and a typical internet header is 20 octets
- `rfc-791` §3.1
  > An identifying value assigned by the sender to aid in assembling the fragments of a
  > datagram.
- `rfc-791` §3.1
  > This field indicates the next level protocol used in the data portion of the internet
  > datagram.
- `rfc-791` §3.1
  > A checksum on the header only. Since some header fields change (e.g., time to live), this is
  > recomputed and verified at each point that the internet header is processed.
- `rfc-791` §3.1
  > Source Address: 32 bits The source address. See section 3.2. Destination Address: 32 bits
  > The destination address. See section 3.2.
- `iana-protocol-numbers` §Assigned Internet Protocol Numbers
  > 6 TCP Transmission Control
- `iana-protocol-numbers` §Assigned Internet Protocol Numbers
  > 17 UDP User Datagram
- `iana-protocol-numbers` §Assigned Internet Protocol Numbers
  > 1 ICMP Internet Control Message
- `rfc-791` §2.2
  > The datagram arrives at a gateway host wrapped in the local network header, the local
  > network interface strips off this header, and turns the datagram over to the internet
  > module.
- `rfc-791` §2.2
  > This local network interface creates a local network header and attaches the datagram
  > sending the result to the destination host.
- `rfc-1812` §5.2.1.2
  > The forwarder determines the Link Layer address of the packet's next hop. … The forwarder
  > encapsulates the IP datagram (or each of the fragments thereof) in an appropriate Link Layer
  > frame and queues it for output on the interface selected in step 5.
- `rfc-3022` §1
  > This solution has the disadvantage of taking away the end-to-end significance of an IP
  > address, and making up for it with increased state in the network.
- `rfc-4787` §3
  > The effect is that the NAPT establishes a NAT session to translate the (private IP address,
  > private port number) tuple to a (public IP address, public port number) tuple, and vice
  > versa, for the duration of the session.
- `rfc-791` §1.1
  > The internet protocol also provides for fragmentation and reassembly of long datagrams, if
  > necessary, for transmission through "small packet" networks.
- `rfc-791` §2.3
  > If internet datagram marked don't fragment cannot be delivered to its destination without
  > fragmenting it, it is to be discarded instead.
- `rfc-792` §Destination Unreachable Message
  > Another case is when a datagram must be fragmented to be forwarded by a gateway yet the
  > Don't Fragment flag is on. In this case the gateway must discard the datagram and may return
  > a destination unreachable message.
- Note: RFC 791 is the current definition of IPv4: its header, addresses and handling. The IANA registry defines the protocol numbers; RFC 792 defines the ICMP message; RFC 1812 defines what an IPv4 router does when it forwards a packet.
- Note: Leaves out options, which can make the header longer than 20 bytes, and the type of service field, which the list does not name. RFC 6864 narrows when the ID field means something but keeps it, and keeps the ban on splitting a packet marked Don't Fragment. The ICMP message is sent in the ordinary case, though RFC 792 makes it optional.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].steps[3].deep[0] (step "nat-and-forwarding", Go deeper) — ✅

Text: The private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Home routers use port address translation: many devices share one public address and are told apart by port numbers in the NAT table. Each router picks the next hop by the longest matching prefix in its routing table; between providers, routes are learned with BGP. A packet whose TTL reaches 0 is dropped, which stops it looping for ever.

- `rfc-1918` §3
  > 10.0.0.0 - 10.255.255.255 (10/8 prefix) 172.16.0.0 - 172.31.255.255 (172.16/12 prefix)
  > 192.168.0.0 - 192.168.255.255 (192.168/16 prefix)
- `rfc-3022` §1
  > NAPT, which would permit multiple nodes in a local network to simultaneously access remote
  > networks using the single IP address assigned to their router.
- `rfc-3022` §2.2
  > NAPT would allow mapping of tuples of the type (local IP addresses, local TU port number) to
  > tuples of the type (registered IP address, assigned TU port number). This model fits the
  > requirements of most Small Office Home Office (SOHO) groups to access external network using
  > a single service provider assigned IP address.
- `rfc-4787` §3
  > NAPT is by far the most commonly deployed NAT device. NAPT allows multiple internal hosts to
  > share a single public IP address simultaneously.
- `rfc-4787` §3
  > The effect is that the NAPT establishes a NAT session to translate the (private IP address,
  > private port number) tuple to a (public IP address, public port number) tuple, and vice
  > versa, for the duration of the session.
- `rfc-4864` §2.3
  > This is done by periodically logging the network address translation details of the private
  > and the public addresses from the NAT device's state database. The subsequent checking of
  > this database is not always a simple task, especially if Port Address Translation is used.
- `rfc-1812` §5.2.4.3
  > Longest Match is a refinement of Basic Match, described above. After performing Basic Match
  > pruning, the algorithm examines the remaining routes to determine which among them have the
  > largest route.length values. All except these are discarded.
- `rfc-4632` §5.1
  > Forwarding in the Internet is done on a longest-match basis.
- `rfc-4271` §1
  > The Border Gateway Protocol (BGP) is an inter-Autonomous System routing protocol. The
  > primary function of a BGP speaking system is to exchange network reachability information
  > with other BGP systems.
- `rfc-1812` §5.3.1
  > If the TTL is reduced to zero (or less), the packet MUST be discarded
- `rfc-1812` §5.3.1
  > Its hop count function is critical to ensuring that routing problems can't melt down the
  > network by causing packets to loop infinitely in the network.
- `rfc-1122` §3.2.1.7
  > terminate Internet routing loops. Although TTL is a time in seconds, it also has some
  > attributes of a hop-count, since each gateway is required to reduce the TTL field by at
  > least one.
- Note: RFC 1918 defines the private ranges, RFC 1812 the next-hop choice and the TTL rule, RFC 4632 longest-match forwarding, and RFC 4271 defines BGP.
- Note: RFC 4864 gives the name port address translation; RFC 3022 and RFC 4787 describe the same thing as NAPT. "Between providers" is a plainer way to say between autonomous systems.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].steps[4].deep[0] (step "return-routing", Go deeper) — ✅

Text: The reply’s TTL starts fresh, at the server’s own default (often 64). The way back doesn’t have to match the way out: each direction is routed on its own. NAT is also why a device at home can’t easily be reached from outside, unless the router forwards a port to it.

- `rfc-791` §1.4
  > It is set by the sender of the datagram and reduced at the points along the route where it
  > is processed. If the time to live reaches zero before the internet datagram reaches its
  > destination, the internet datagram is destroyed.
- `rfc-791` §1.4
  > The internet protocol treats each internet datagram as an independent entity unrelated to
  > any other internet datagram.
- `iana-ip-parameters` §IP Time to Live Parameter
  > The current recommended default time to live (TTL) for the Internet Protocol (IP) is 64
- `rfc-6250` §3.1.1
  > Originally, it was the case that reachability was symmetric (although the path taken may not
  > be), both within a link and across the Internet.
- `rfc-3704` §2.2
  > While this is common at edge network interfaces to their ISP, it is in no sense common
  > between ISPs, which normally use asymmetrical "hot potato" routing.
- `rfc-3022` §2
  > In a traditional NAT, sessions are uni-directional, outbound from the private network.
  > Sessions in the opposite direction may be allowed on an exceptional basis using static
  > address maps for pre-selected hosts.
- `rfc-3022` §2.2
  > All inbound sessions (including TCP, UDP and ICMP query sessions) are assumed to be directed
  > to the NAT router as the end node, unless the target service port is statically mapped to a
  > different node in the local network.
- `rfc-4864` §5.3
  > it makes it quite hard for the equipment to become a worldwide Internet server (HTTP, FTP,
  > etc.) due to the stateful operation of the NAT equipment.
- `rfc-4864` §2.2
  > NAT operators (including domestic users) may be obliged to configure quite complex port
  > mapping rules to allow external access to local applications such as a multi-player game or
  > web servers.
- Note: RFC 791 defines the TTL as set by the sender of each packet; the IANA registry records the default value of 64.
- Note: "Often 64" is the recommended default; some systems start higher. Port forwarding is the beginner's name for the static port mapping the sources describe.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: One packet left your laptop with two addresses on it.

- `rfc-791` §3.1
  > Source Address: 32 bits The source address. See section 3.2. Destination Address: 32 bits
  > The destination address. See section 3.2.
- Note: RFC 791 is the current definition of IPv4: its header, addresses and handling.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.lead[1] ("lead-2") — ✅

Text: Your router replaced its source address once, and every router on the way passed it along.

- `rfc-3022` §2.1
  > NAT translates the source address 10.33.96.5 of the IP header to the globally unique
  > 198.76.29.7 before the packet is forwarded. Likewise, IP packets on the return path go
  > through similar address translations.
- `rfc-4787` §3
  > The effect is that the NAPT establishes a NAT session to translate the (private IP address,
  > private port number) tuple to a (public IP address, public port number) tuple, and vice
  > versa, for the duration of the session.
- `rfc-1812` §5.2.1.2
  > The forwarder determines the next hop IP address for the packet, usually by looking up the
  > packet's destination in the router's routing table.
- Note: RFC 1812 defines what an IPv4 router does when it forwards a packet.
- Note: RFC 4787 confirms the replacement independently of RFC 3022. Leaves out providers that run a second NAT of their own.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.terms[0] ("term-ip") — ✅

Text: The number that says where a device is / IP address

- `rfc-791` §2.3
  > An address indicates where it is.
- `rfc-791` §2.3
  > Addresses are fixed length of four octets (32 bits).
- Note: RFC 791 is the current definition of IPv4: its header, addresses and handling. It defines the IPv4 address.
- Note: "Where" means its place on the network, as in the source, not a street address. An address strictly belongs to an interface.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.terms[1] ("term-routing") — ✅

Text: Choosing where to send a packet: straight to a device on this network, or to the router / Routing decision

- `rfc-1122` §3.3.1.1
  > If the IP destination address bits extracted by the address mask match the IP source address
  > bits extracted by the same mask, then the destination is on the corresponding connected
  > network, and the datagram is to be transmitted directly to the destination host. (c) If not,
  > then the destination is accessible only through a gateway.
- `rfc-791` §1.4
  > The internet modules use the addresses carried in the internet header to transmit internet
  > datagrams toward their destinations. The selection of a path for transmission is called
  > routing.
- Note: RFC 1122 defines the host's local-or-remote decision; RFC 791 defines what routing is.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.terms[2] ("term-gateway") — ✅

Text: The way out of your network: your router / Default gateway

- `rfc-1122` §3.3.1.2
  > If the route cache contains no information for a particular destination, the host chooses a
  > "default" gateway and sends the datagram to it.
- `microsoft-route` §Parameters
  > Specifies the forwarding or next hop IP address over which the set of addresses defined by
  > the network destination and subnet mask are reachable.
- `microsoft-route` §Parameters
  > For remote routes, available across one or more routers, the gateway address is a directly
  > reachable IP address that is assigned to a neighboring router.
- Note: RFC 1122 defines how a host uses a default gateway; its word gateway means router. Microsoft confirms it for a current system.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.terms[3] ("term-mac") — ✅

Text: The hardware number of a network card / MAC address

- `rfc-9724` §2.1
  > A universally administered address is uniquely assigned to a device by its manufacturer.
- `rfc-9724` §2.1
  > the resulting MAC address is globally unique.
- `rfc-826` §Abstract
  > To actually transmit the Ethernet packet a 48.bit Ethernet address must be generated. The
  > addresses of hosts within protocol P are not always compatible with the corresponding
  > Ethernet address (being different lengths or values).
- Note: RFC 9724 ties the MAC address to the device's network controller and its maker. RFC 826's abstract is the plainer second source: a host has a 48-bit Ethernet address, apart from its protocol address, needed to send on Ethernet hardware. It does not speak of a card.
- Note: Leaves out the changing, software-set MAC addresses that phones now use, which RFC 9724 also describes.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.terms[4] ("term-arp") — ✅

Text: The protocol that finds the MAC address for an IP address on your network / ARP

- `rfc-826` §Abstract
  > Presented here is a protocol that allows dynamic distribution of the information needed to
  > build tables to translate an address A in protocol P's address space into a 48.bit Ethernet
  > address.
- `rfc-826` §Packet Generation
  > to convert the <protocol type, target protocol address> pair to a 48.bit Ethernet address.
- Note: RFC 826 defines ARP.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.terms[5] ("term-header") — ✅

Text: The information at the front of a packet, addresses included / IP header

- `rfc-791` §2.2
  > The internet module prepares a datagram header and attaches the data to it.
- `rfc-791` §1.4
  > The internet modules use the addresses carried in the internet header to transmit internet
  > datagrams toward their destinations. The selection of a path for transmission is called
  > routing.
- Note: RFC 791 is the current definition of IPv4: its header, addresses and handling. It defines the header, which comes before the data.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.terms[6] ("term-ttl") — ✅

Text: The hop counter that stops loops / TTL

- `rfc-1122` §3.2.1.7
  > terminate Internet routing loops. Although TTL is a time in seconds, it also has some
  > attributes of a hop-count, since each gateway is required to reduce the TTL field by at
  > least one.
- `rfc-1812` §5.3.1
  > When a router forwards a packet, it MUST reduce the TTL by at least one.
- `rfc-1812` §5.3.1
  > Its hop count function is critical to ensuring that routing problems can't melt down the
  > network by causing packets to loop infinitely in the network.
- Note: RFC 1122 defines the TTL duties of a host and RFC 1812 those of a router.
- Note: Leaves out that the field was first meant as a time in seconds; routers treat it as a hop count.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.terms[7] ("term-nat") — ✅

Text: Swapping a private address for a public one / NAT

- `rfc-3022` §2.1
  > dynamically mapping the set of private addresses to a set of globally valid network
  > addresses.
- `rfc-4787` §3
  > The effect is that the NAPT establishes a NAT session to translate the (private IP address,
  > private port number) tuple to a (public IP address, public port number) tuple, and vice
  > versa, for the duration of the session.
- `rfc-1918` §3
  > 10.0.0.0 - 10.255.255.255 (10/8 prefix) 172.16.0.0 - 172.31.255.255 (172.16/12 prefix)
  > 192.168.0.0 - 192.168.255.255 (192.168/16 prefix)
- Note: RFC 1918 defines the private address ranges; the translation itself is confirmed by RFC 3022 and RFC 4787.
- Note: Leaves out the ports and other kinds of NAT.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.terms[8] ("term-forwarding") — ✅

Text: Passing a packet on to the next router / Forwarding

- `rfc-791` §2.4
  > Gateways implement internet protocol to forward datagrams between networks.
- `rfc-1812` §5.2.1.2
  > The forwarder determines the next hop IP address for the packet, usually by looking up the
  > packet's destination in the router's routing table.
- Note: RFC 791 is the current definition of IPv4: its header, addresses and handling. RFC 1812 defines what an IPv4 router does when it forwards a packet.
- Note: Leaves out the last router, which passes the packet to the destination device itself.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.terms[9] ("term-encapsulation") — ✅

Text: Wrapping the packet in a frame for the next link / Encapsulation

- `rfc-1812` §5.2.1.2
  > The forwarder determines the Link Layer address of the packet's next hop. … The forwarder
  > encapsulates the IP datagram (or each of the fragments thereof) in an appropriate Link Layer
  > frame and queues it for output on the interface selected in step 5.
- `rfc-791` §2.2
  > The internet module prepares a datagram header and attaches the data to it.
- `rfc-791` §2.2
  > This local network interface creates a local network header and attaches the datagram
  > sending the result to the destination host.
- Note: RFC 1812 defines what an IPv4 router does when it forwards a packet. RFC 791 is the current definition of IPv4: its header, addresses and handling.
- Note: Gives the one case the lesson shows; the word also covers other layers.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.pattern ("pattern") — ✅

Text: Routing Decision, ARP Resolution, Encapsulation, NAT, Forwarding / An IPv4 packet you send to the internet leaves this way; ARP is skipped while the answer is in the cache. The routers on the way only forward.

- `rfc-1122` §3.3.1
  > The IP layer chooses the correct next hop for each datagram it sends. If the destination is
  > on a connected network, the datagram is sent directly to the destination host; otherwise, it
  > has to be routed to a gateway on a connected network.
- `rfc-826` §Packet Generation
  > The Address Resolution module tries to find this pair in a table. If it finds the pair, it
  > gives the corresponding 48.bit Ethernet address back to the caller (hardware driver) which
  > then transmits the packet.
- `rfc-1122` §2.3.2.1
  > An implementation of the Address Resolution Protocol (ARP) [LINK:2] MUST provide a mechanism
  > to flush out-of-date cache entries.
- `rfc-1812` §5.2.1.2
  > The forwarder determines the next hop IP address for the packet, usually by looking up the
  > packet's destination in the router's routing table.
- `rfc-1812` §5.2.1.2
  > The forwarder determines the Link Layer address of the packet's next hop. … The forwarder
  > encapsulates the IP datagram (or each of the fragments thereof) in an appropriate Link Layer
  > frame and queues it for output on the interface selected in step 5.
- `rfc-3022` §2.1
  > NAT translates the source address 10.33.96.5 of the IP header to the globally unique
  > 198.76.29.7 before the packet is forwarded. Likewise, IP packets on the return path go
  > through similar address translations.
- `rfc-4787` §3
  > The effect is that the NAPT establishes a NAT session to translate the (private IP address,
  > private port number) tuple to a (public IP address, public port number) tuple, and vice
  > versa, for the duration of the session.
- Note: RFC 1122 defines a host's outbound routing, RFC 826 the cache lookup before a request, and RFC 1812 the router's forwarding steps.
- Note: True of the ordinary home network. "Only forward" sets the later routers against the one that does NAT; the TTL change and the new frame are parts of forwarding. It leaves out providers that run a NAT of their own.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.why[0] ("why-1") — ✅

Text: IP is the one thing every network on the internet agrees on.

- `rfc-1122` §1.1.3
  > All Internet transport protocols use the Internet Protocol (IP) to carry data from source
  > host to destination host.
- `rfc-791` §1.4
  > an internet module resides in each host engaged in internet communication and in each
  > gateway that interconnects networks. These modules share common rules for interpreting
  > address fields
- `rfc-1122` §1.1.2
  > The Internet is a network of networks.
- `rfc-1812` §2.1
  > All Internet protocols use IP as the basic data transport mechanism.
- Note: RFC 791 defines the common rules that every host and gateway follows.
- Note: A general way to say that IP is what the internet's networks have in common. ICMP is counted as part of IP, and IPv4 and IPv6 are both IP.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.why[1] ("why-2") — ✅

Text: Wi-Fi, Ethernet and mobile networks all work differently underneath, but they all carry IP packets, so a packet can cross all of them to reach any public address.

- `rfc-1122` §1.1.3
  > There is a wide variety of link layer protocols, corresponding to the many different types
  > of networks.
- `rfc-791` §1.3
  > This protocol calls on local network protocols to carry the internet datagram to the next
  > gateway or destination host.
- `rfc-9724` §2.1
  > Like any other kind of network interface based on IEEE 802 such as Ethernet (i.e., IEEE
  > 802.3), Wi-Fi interfaces have an L2 address (also referred to as a MAC address)
- `rfc-9724` §1
  > more and more devices are connecting to the Internet either directly (e.g., via Wi-Fi) or
  > indirectly
- `rfc-894` §Frame Format
  > IP datagrams are transmitted in standard Ethernet frames.
- `rfc-7066` §1
  > are making it possible for cellular hosts to have an always-on connection to the Internet.
  > IPv6 [RFC2460] has become essential to such networks as the number of cellular hosts is
  > increasing rapidly.
- `rfc-1918` §3
  > Public hosts can communicate with other hosts inside the enterprise both public and private
  > and can have IP connectivity to public hosts outside the enterprise. Public hosts do not
  > have connectivity to private hosts of other enterprises.
- Note: RFC 894 defines IP over Ethernet, RFC 791 how IP uses the network under it, and RFC 1918 which addresses are private rather than public.
- Note: Leaves out firewalls, and that an IPv4 packet needs an IPv4 address to go to.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.deep[0] ("deep-1", Learn's Go deeper) — ✅

Text: IP is best effort: it guarantees neither delivery nor order, and it doesn’t send a lost packet again. Protocols such as TCP add that.

- `rfc-791` §1.4
  > The internet protocol does not provide a reliable communication facility.
- `rfc-791` §1.4
  > There are no retransmissions.
- `rfc-6250` §2
  > IP provides a connectionless delivery service for variable size packets, which does not
  > guarantee ordering, delivery, or lack of duplication, but is merely best effort
- `rfc-1122` §1.1.3
  > IP is a connectionless or datagram internetwork service, providing no end-to-end delivery
  > guarantees. Thus, IP datagrams may arrive at the destination host damaged, duplicated, out
  > of order, or not at all.
- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications. … TCP reliability
  > consists of detecting packet losses (via sequence numbers) and errors (via per-segment
  > checksums), as well as correction via retransmission.
- Note: RFC 791 defines IP's service and RFC 9293 defines TCP.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.deep[1] ("deep-2", Learn's Go deeper) — ✅

Text: IPv4 has about 4.3 billion addresses, not enough for every device. NAT lets many devices share one public address.

- `rfc-791` §2.3
  > Addresses are fixed length of four octets (32 bits).
- `rfc-4632` §3.1
  > n.n.n.n/32 1 4294967296 "host route"
- `rfc-4864` §2.6
  > the ongoing depletion of the IPv4 address range has already taken the remaining pool of
  > unallocated IPv4 addresses well below 20%.
- `rfc-4864` §2.6
  > the global pool of IPv4 addresses is effectively already exhausted.
- `rfc-4864` §1
  > Although there are many perceived benefits to NAT, its primary benefit of "amplifying"
  > available address space is not needed in IPv6.
- `rfc-1918` §4
  > The obvious advantage of using private address space for the Internet at large is to
  > conserve the globally unique address space by not using it where global uniqueness is not
  > required.
- `rfc-3022` §2.2
  > NAPT would allow mapping of tuples of the type (local IP addresses, local TU port number) to
  > tuples of the type (registered IP address, assigned TU port number). This model fits the
  > requirements of most Small Office Home Office (SOHO) groups to access external network using
  > a single service provider assigned IP address.
- `rfc-4787` §3
  > NAPT is by far the most commonly deployed NAT device. NAPT allows multiple internal hosts to
  > share a single public IP address simultaneously.
- Note: RFC 791 defines the 32-bit address and RFC 4632 gives the count, 4,294,967,296. RFC 1918 defines private address space, and says it is there to save the public addresses.
- Note: The shortage is stated by RFC 4864; RFC 1918 gives the same shortage as the need to conserve. Since then the free pool has shrunk further, so the claim still holds.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.deep[2] ("deep-3", Learn's Go deeper) — ✅

Text: IPv6 uses 128-bit addresses (like 2001:db8::80), enough for every device to have its own public address, and it doesn’t use ARP.

- `rfc-8200` §1
  > IPv6 increases the IP address size from 32 bits to 128 bits, to support more levels of
  > addressing hierarchy, a much greater number of addressable nodes, and simpler
  > autoconfiguration of addresses.
- `rfc-4864` §4.6
  > many expansion-oriented IPv6 deployment scenarios result in multiple IPv6 addresses per
  > device, as opposed to the constriction of IPv4 scenarios where multiple devices are forced
  > to share a scarce global address through a NAT.
- `rfc-4864` §1
  > Although there are many perceived benefits to NAT, its primary benefit of "amplifying"
  > available address space is not needed in IPv6.
- `rfc-4861` §3.1
  > The IPv6 Neighbor Discovery protocol corresponds to a combination of the IPv4 protocols
  > Address Resolution Protocol [ARP], ICMP Router Discovery [RDISC], and ICMP Redirect
  > [ICMPv4].
- Note: RFC 8200 defines IPv6 with its 128-bit addresses; RFC 4861 defines Neighbor Discovery, which stands where ARP does in IPv4.
- Note: RFC 8200 says the larger size is for many more devices, and RFC 4864 that there is no need to share.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.deep[3] ("deep-4", Learn's Go deeper) — ✅

Text: A prefix such as 192.168.1.0/24 names a whole network; the Subnetting lesson goes further.

- `rfc-4632` §3.1
  > the legacy "Class C" network number 192.168.99.0 is defined as the prefix 192.168.99.0/24;
  > the most significant 24 bits are ones and the least significant 8 bits are zeros.
- Note: RFC 4632 defines prefix notation.
- Note: The pointer to another lesson is not a claim about how things work.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[0] ("fact-ipv4") — ✅

Text: IPv4 / 32 bits, like 203.0.113.80

- `rfc-791` §2.3
  > Addresses are fixed length of four octets (32 bits).
- Note: RFC 791 is the current definition of IPv4: its header, addresses and handling.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[1] ("fact-ipv6") — ✅

Text: IPv6 / 128 bits, like 2001:db8::80

- `rfc-8200` §1
  > IPv6 increases the IP address size from 32 bits to 128 bits, to support more levels of
  > addressing hierarchy, a much greater number of addressable nodes, and simpler
  > autoconfiguration of addresses.
- Note: RFC 8200 is the current definition of IPv6. The sample address is from the documentation range.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[2] ("fact-private") — ✅

Text: Private ranges / 10/8, 172.16/12, 192.168/16

- `rfc-1918` §3
  > 10.0.0.0 - 10.255.255.255 (10/8 prefix) 172.16.0.0 - 172.31.255.255 (172.16/12 prefix)
  > 192.168.0.0 - 192.168.255.255 (192.168/16 prefix)
- Note: RFC 1918 defines these three ranges, in this short form.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[3] ("fact-header") — ✅

Text: Header / 20 bytes (IPv4), 40 (IPv6)

- `rfc-791` §3.1
  > The maximal internet header is 60 octets, and a typical internet header is 20 octets
- `rfc-8200` §1
  > IPv6 increases the IP address size from 32 bits to 128 bits, to support more levels of
  > addressing hierarchy, a much greater number of addressable nodes, and simpler
  > autoconfiguration of addresses.
- `rfc-8200` §8.3
  > 20 octets for the minimum-length IPv4 header
- `rfc-8200` §8.3
  > the minimum-length IPv6 header (i.e., an IPv6 header with no extension headers) is 20 octets
  > longer than a minimum-length IPv4 header.
- Note: RFC 791 is the current definition of IPv4: its header, addresses and handling. RFC 8200 defines the IPv6 header; 20 longer than 20 is 40.
- Note: Leaves out IPv4 options and IPv6 extension headers.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[4] ("fact-defined") — ✅

Text: Defined in / RFC 791, Internet Protocol (IPv4); RFC 8200 (IPv6)

- `rfc-791` §3.1
  > The Version field indicates the format of the internet header. This document describes
  > version 4.
- `rfc-791` §1.1
  > The internet protocol provides for transmitting blocks of data called datagrams from sources
  > to destinations, where sources and destinations are hosts identified by fixed length
  > addresses.
- `rfc-8200` §1
  > This document specifies the basic IPv6 header and the initially defined IPv6 extension
  > headers and options.
- Note: Each is the current defining document: neither is obsoleted.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[5] ("fact-osi") — ✅

Text: OSI layer / 3, network

- `cloudflare-network-layers` §Network Layers
  > 3 Network layer IP, GRE, any packet/protocol
- `microsoft-osi` §Transport layer
  > if the network layer is unreliable or supports datagrams (as with TCP/IP's IP layer or
  > NWLink's IPX layer)
- Note: Two vendors, each placing IP at the network layer of the OSI model.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[6] ("fact-label") — ✅

Text: In the header / the source address, the destination address, a TTL, and the protocol inside, such as TCP (6), UDP (17) or ICMP (1)

- `rfc-791` §3.1
  > Source Address: 32 bits The source address. See section 3.2. Destination Address: 32 bits
  > The destination address. See section 3.2.
- `rfc-791` §3.1
  > every module that processes a datagram must decrease the TTL by at least one
- `rfc-791` §3.1
  > This field indicates the next level protocol used in the data portion of the internet
  > datagram.
- `iana-protocol-numbers` §Assigned Internet Protocol Numbers
  > 6 TCP Transmission Control
- `iana-protocol-numbers` §Assigned Internet Protocol Numbers
  > 17 UDP User Datagram
- `iana-protocol-numbers` §Assigned Internet Protocol Numbers
  > 1 ICMP Internet Control Message
- Note: RFC 791 is the current definition of IPv4: its header, addresses and handling. The IANA registry defines the protocol numbers.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[7] ("fact-ttl") — ✅

Text: TTL / set by the sender, 64 by default; each router takes 1 off, and at 0 the packet is dropped

- `rfc-791` §1.4
  > It is set by the sender of the datagram and reduced at the points along the route where it
  > is processed. If the time to live reaches zero before the internet datagram reaches its
  > destination, the internet datagram is destroyed.
- `iana-ip-parameters` §IP Time to Live Parameter
  > The current recommended default time to live (TTL) for the Internet Protocol (IP) is 64
- `rfc-1122` §3.2.1.7
  > terminate Internet routing loops. Although TTL is a time in seconds, it also has some
  > attributes of a hop-count, since each gateway is required to reduce the TTL field by at
  > least one.
- `rfc-1812` §5.3.1
  > When a router forwards a packet, it MUST reduce the TTL by at least one.
- `rfc-1812` §5.3.1
  > If the TTL is reduced to zero (or less), the packet MUST be discarded
- Note: RFC 791 defines the field, RFC 1812 and RFC 1122 its handling, and the IANA registry its default.
- Note: 64 is the recommended default; some systems start higher.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[8] ("fact-arp") — ✅

Text: ARP / a broadcast, sent to ff:ff:ff:ff:ff:ff so that every device on the home network receives it, asks “who has this address?” and gives the asker’s own; only the owner replies, straight back, with its MAC address, and the answer is kept in the ARP cache for a short while

- `rfc-826` §Packet Generation
  > the broadcast address for the hardware (all ones in the case of the 10Mbit Ethernet)
- `rfc-826` §Packet Generation
  > It then causes this packet to be broadcast to all stations on the Ethernet cable originally
  > determined by the routing mechanism.
- `rfc-826` §Packet Generation
  > ar$sha with the 48.bit ethernet address of itself, ar$spa with the protocol address of
  > itself
- `rfc-826` §Packet Reception
  > Negative conditionals indicate an end of processing and a discarding of the packet. … Send
  > the packet to the (new) target hardware address on the same hardware on which the request
  > was received.
- `rfc-826` §An Example
  > and broadcasts this packet to everybody on the cable.
- `rfc-826` §An Example
  > sends the packet directly (not broadcast) to EA(X).
- `rfc-894` §Address Mappings
  > the broadcast Ethernet address (of all binary ones, FF-FF-FF-FF-FF-FF hex).
- `rfc-1122` §2.3.2.1
  > An implementation of the Address Resolution Protocol (ARP) [LINK:2] MUST provide a mechanism
  > to flush out-of-date cache entries.
- `rfc-1122` §2.3.2.1
  > Approaches (1) and (2) involve ARP cache timeouts on the order of a minute or less.
- `microsoft-arp` §Introduction
  > The ARP cache contains one or more tables that are used to store IP addresses and their
  > resolved Ethernet or Token Ring physical addresses.
- `cisco-dai` §Understanding Dynamic ARP Inspection
  > All hosts within the broadcast domain receive the ARP request, and Host A responds with its
  > MAC address.
- Note: RFC 826 defines ARP. RFC 1122 defines the duty to flush stale cache entries.
- Note: Leaves out proxy ARP.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[9] ("fact-frame") — ✅

Text: On each link / the packet travels in a frame, such as an Ethernet or Wi-Fi frame, addressed to the next device’s MAC address; each router puts it in a new frame

- `rfc-894` §Frame Format
  > IP datagrams are transmitted in standard Ethernet frames.
- `rfc-9724` §2.1
  > Like any other kind of network interface based on IEEE 802 such as Ethernet (i.e., IEEE
  > 802.3), Wi-Fi interfaces have an L2 address (also referred to as a MAC address)
- `rfc-791` §2.2
  > The datagram arrives at a gateway host wrapped in the local network header, the local
  > network interface strips off this header, and turns the datagram over to the internet
  > module.
- `rfc-791` §2.2
  > This local network interface creates a local network header and attaches the datagram
  > sending the result to the destination host.
- `rfc-1812` §5.2.1.2
  > The forwarder determines the Link Layer address of the packet's next hop. … The forwarder
  > encapsulates the IP datagram (or each of the fragments thereof) in an appropriate Link Layer
  > frame and queues it for output on the interface selected in step 5.
- Note: RFC 894 defines IP in Ethernet frames; RFC 1812 defines what an IPv4 router does when it forwards a packet.
- Note: RFC 9724 does not say frame: it says Wi-Fi uses the same kind of MAC address, and RFC 1812 that any link gets a frame of its own.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[10] ("fact-hop") — ✅

Text: Each router / reads the destination, picks the next router from its routing table, and passes the packet on; after your router, the next is your provider’s

- `rfc-1812` §5.2.1.2
  > The forwarder determines the next hop IP address for the packet, usually by looking up the
  > packet's destination in the router's routing table.
- `rfc-3022` §2.2
  > Say, an organization has a private IP network and a WAN link to a service provider. The
  > private network's stub router is assigned a globally valid address on the WAN link
- `rfc-3704` §2.2
  > While this is common at edge network interfaces to their ISP, it is in no sense common
  > between ISPs, which normally use asymmetrical "hot potato" routing.
- Note: RFC 1812 defines what an IPv4 router does when it forwards a packet.
- Note: The provider's router coming next rests on RFC 3022, whose drawing shows it across the link, and on RFC 3704, which speaks of an edge network's link to its provider.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[11] ("fact-nat") — ✅

Text: NAT at home / many homes use the same private addresses, which the internet doesn’t carry, so your router puts its own public address on each packet going out, records the change, and changes it back on the reply

- `rfc-1918` §3
  > The address space can thus be used by many enterprises.
- `rfc-1918` §3
  > Because private addresses have no global meaning, routing information about private networks
  > shall not be propagated on inter-enterprise links, and packets with private source or
  > destination addresses should not be forwarded across such links.
- `rfc-3022` §2.1
  > Addresses inside a stub domain are local to that domain and not valid outside the domain.
  > Thus, addresses inside a stub domain can be reused by any other stub domain.
- `rfc-3022` §2.1
  > NAT translates the source address 10.33.96.5 of the IP header to the globally unique
  > 198.76.29.7 before the packet is forwarded. Likewise, IP packets on the return path go
  > through similar address translations.
- `rfc-3022` §2.2
  > Packets on the return path go through similar address and TCP port translations for the
  > target IP address and target TCP port.
- `rfc-4787` §3
  > The effect is that the NAPT establishes a NAT session to translate the (private IP address,
  > private port number) tuple to a (public IP address, public port number) tuple, and vice
  > versa, for the duration of the session.
- Note: RFC 1918 defines private addresses and keeps them off the links between networks. RFC 3022 and RFC 4787 each state the replacement, the kept record and the change back.
- Note: The source speaks of enterprises and local domains; a home is the ordinary case.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[12] ("fact-reply") — ✅

Text: The reply / goes to the public address the server saw, with a TTL the server sets, and is routed on its own, so its path can differ from the way out

- `rfc-4787` §3
  > subsequent response packets from the external endpoint can be received by the NAPT,
  > translated, and forwarded to the internal host.
- `rfc-3022` §2.2
  > Packets on the return path go through similar address and TCP port translations for the
  > target IP address and target TCP port.
- `rfc-791` §1.4
  > It is set by the sender of the datagram and reduced at the points along the route where it
  > is processed. If the time to live reaches zero before the internet datagram reaches its
  > destination, the internet datagram is destroyed.
- `rfc-791` §1.4
  > The internet protocol treats each internet datagram as an independent entity unrelated to
  > any other internet datagram.
- `rfc-6250` §3.1.1
  > Originally, it was the case that reachability was symmetric (although the path taken may not
  > be), both within a link and across the Internet.
- `rfc-3704` §2.2
  > While this is common at edge network interfaces to their ISP, it is in no sense common
  > between ISPs, which normally use asymmetrical "hot potato" routing.
- Note: RFC 791 defines the TTL as set by the sender and each packet as handled on its own.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].learn.facts[13] ("fact-outside") — ✅

Text: From outside / a device at home can’t be reached first, unless the router forwards a port to it

- `rfc-3022` §2
  > In a traditional NAT, sessions are uni-directional, outbound from the private network.
  > Sessions in the opposite direction may be allowed on an exceptional basis using static
  > address maps for pre-selected hosts.
- `rfc-3022` §2.2
  > All inbound sessions (including TCP, UDP and ICMP query sessions) are assumed to be directed
  > to the NAT router as the end node, unless the target service port is statically mapped to a
  > different node in the local network.
- `rfc-6250` §3.1.1
  > It is relatively easy to initiate communication from hosts (A-E in the example diagram) to
  > servers (S), but not vice versa
- `rfc-4864` §2.2
  > NAT operators (including domestic users) may be obliged to configure quite complex port
  > mapping rules to allow external access to local applications such as a multi-player game or
  > web servers.
- Note: Leaves out devices that ask the router to open a port, and IPv6, where a firewall usually plays this part.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].practice[0].options[0] (question "source-swap") — ✅

Text: To hide what’s inside the packet. / Not quite. NAT doesn’t encrypt anything. It replaces a private address with a public one. / False

- `rfc-3022` §Abstract
  > Basic Network Address Translation or Basic NAT is a method by which IP addresses are mapped
  > from one group to another, transparent to end users.
- `rfc-3022` §2.1
  > dynamically mapping the set of private addresses to a set of globally valid network
  > addresses.
- `rfc-4787` §3
  > The effect is that the NAPT establishes a NAT session to translate the (private IP address,
  > private port number) tuple to a (public IP address, public port number) tuple, and vice
  > versa, for the duration of the session.
- `rfc-4864` §2.4
  > although NATs do nothing to provide application level privacy, they do prevent the external
  > tracking and profiling of individual systems by means of their IP addresses
- Note: The option is wrong, and the feedback says why. RFC 3022 and RFC 4787 describe a change of addresses and ports only; RFC 4864 adds that NAT gives the application's data no privacy.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].practice[0].options[1] (question "source-swap") — ✅

Text: Private addresses can’t be reached from the internet, so the router puts its public one on the packet. / Right. That’s NAT, and the router records the change for the reply. / True

- `rfc-1918` §3
  > Public hosts can communicate with other hosts inside the enterprise both public and private
  > and can have IP connectivity to public hosts outside the enterprise. Public hosts do not
  > have connectivity to private hosts of other enterprises.
- `rfc-1918` §3
  > Because private addresses have no global meaning, routing information about private networks
  > shall not be propagated on inter-enterprise links, and packets with private source or
  > destination addresses should not be forwarded across such links.
- `rfc-3022` §2.1
  > NAT translates the source address 10.33.96.5 of the IP header to the globally unique
  > 198.76.29.7 before the packet is forwarded. Likewise, IP packets on the return path go
  > through similar address translations.
- `rfc-3022` §2.2
  > Packets on the return path go through similar address and TCP port translations for the
  > target IP address and target TCP port.
- `rfc-4787` §3
  > The effect is that the NAPT establishes a NAT session to translate the (private IP address,
  > private port number) tuple to a (public IP address, public port number) tuple, and vice
  > versa, for the duration of the session.
- Note: RFC 1918 defines private addresses. The option is the right answer.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].practice[0].options[2] (question "source-swap") — ✅

Text: Every router changes it at every hop. / Not quite. Routers on the way leave the addresses alone; they change the TTL, and the checksum that covers it. Your router replaces the source address once. / False

- `rfc-3022` §1
  > This solution has the disadvantage of taking away the end-to-end significance of an IP
  > address, and making up for it with increased state in the network.
- `rfc-791` §2.2
  > It passes the data to the application program in response to a system call, passing the
  > source address and other parameters as results of the call.
- `rfc-791` §3.1
  > A checksum on the header only. Since some header fields change (e.g., time to live), this is
  > recomputed and verified at each point that the internet header is processed.
- `rfc-1812` §5.3.1
  > When a router forwards a packet, it MUST reduce the TTL by at least one.
- `rfc-3022` §2.1
  > NAT translates the source address 10.33.96.5 of the IP header to the globally unique
  > 198.76.29.7 before the packet is forwarded. Likewise, IP packets on the return path go
  > through similar address translations.
- `rfc-4787` §3
  > The effect is that the NAPT establishes a NAT session to translate the (private IP address,
  > private port number) tuple to a (public IP address, public port number) tuple, and vice
  > versa, for the duration of the session.
- Note: RFC 791 is the current definition of IPv4: its header, addresses and handling. RFC 1812 defines what an IPv4 router does when it forwards a packet.
- Note: The option is wrong, and the feedback says why. Leaves out rarer changes, such as splitting a packet.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].practice[1].options[0] (question "loops") — ✅

Text: Its TTL: every router takes 1 off, and at 0 it’s dropped. / Yes. That hop counter is the TTL. / True

- `rfc-1812` §5.3.1
  > When a router forwards a packet, it MUST reduce the TTL by at least one.
- `rfc-1812` §5.3.1
  > If the TTL is reduced to zero (or less), the packet MUST be discarded
- `rfc-1812` §5.3.1
  > Its hop count function is critical to ensuring that routing problems can't melt down the
  > network by causing packets to loop infinitely in the network.
- `rfc-1122` §3.2.1.7
  > terminate Internet routing loops. Although TTL is a time in seconds, it also has some
  > attributes of a hop-count, since each gateway is required to reduce the TTL field by at
  > least one.
- Note: RFC 1812 defines the router's TTL rule and RFC 1122 its purpose. The option is the right answer.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].practice[1].options[1] (question "loops") — ✅

Text: The server sends it back. / Not quite. A looping packet never reaches the server. Its TTL runs out and a router drops it. / False

- `rfc-1812` §5.3.1
  > If the TTL is reduced to zero (or less), the packet MUST be discarded
- `rfc-1812` §5.3.1
  > Its hop count function is critical to ensuring that routing problems can't melt down the
  > network by causing packets to loop infinitely in the network.
- `rfc-1122` §3.2.1.7
  > terminate Internet routing loops. Although TTL is a time in seconds, it also has some
  > attributes of a hop-count, since each gateway is required to reduce the TTL field by at
  > least one.
- Note: RFC 1812 defines the router's TTL rule. The option is wrong, and the feedback says why.
- Note: Leaves out a brief loop that ends before the TTL does.
- Note: Every source cited here was read and found current on 2026-12-25.

### units[0].practice[1].options[2] (question "loops") — ✅

Text: ARP. / Not quite. ARP only finds MAC addresses on your own network. The TTL stops loops. / False

- `rfc-826` §Abstract
  > Presented here is a protocol that allows dynamic distribution of the information needed to
  > build tables to translate an address A in protocol P's address space into a 48.bit Ethernet
  > address.
- `rfc-826` §Packet Generation
  > It then causes this packet to be broadcast to all stations on the Ethernet cable originally
  > determined by the routing mechanism.
- `rfc-1122` §3.2.1.7
  > terminate Internet routing loops. Although TTL is a time in seconds, it also has some
  > attributes of a hop-count, since each gateway is required to reduce the TTL field by at
  > least one.
- Note: RFC 826 defines ARP. RFC 1122 defines the TTL's purpose. The option is wrong, and the feedback says why.
- Note: Every source cited here was read and found current on 2026-12-25.

## Traced, example, analogy and unbacked parts

- title (unbacked) — ✅
- units[0].name (unbacked) — ✅
- backing (the lesson's subtitle and summary) (traced) — ✅
- units[0].backing (the unit's full name and purpose) (traced) — ✅
- units[0].scene.backing (the scene) (traced) — ✅
- units[0].overview.hookBacking (the Overview hook) (traced) — ✅
- units[0].overview.backing (the Overview description) (traced) — ✅
- units[0].overview.facts[0] (Overview fact "Used for") (traced) — ✅
- units[0].overview.facts[1] (Overview fact "Addresses") (traced) — ✅
- units[0].overview.facts[2] (Overview fact "Each hop") (traced) — ✅
- units[0].overview.facts[3] (Overview fact "Guarantees") (traced) — ✅
- units[0].overview.facts[4] (Overview fact "OSI layer") (traced) — ✅
- units[0].overview.facts[5] (Overview fact "This example") (example) — ✅
- units[0].steps[0] (step "routing-decision") (traced) — ✅
- units[0].steps[0].facts[0] (step "routing-decision", fact "Destination") (example) — ✅
- units[0].steps[0].facts[1] (step "routing-decision", fact "My network") (traced) — ✅
- units[0].steps[0].facts[2] (step "routing-decision", fact "Same network?") (traced) — ✅
- units[0].steps[0].facts[3] (step "routing-decision", fact "So send it to") (traced) — ✅
- units[0].steps[1] (step "arp-resolution") (traced) — ✅
- units[0].steps[1].facts[0] (step "arp-resolution", fact "Asks") (traced) — ✅
- units[0].steps[1].facts[1] (step "arp-resolution", fact "Sent to") (traced) — ✅
- units[0].steps[1].facts[2] (step "arp-resolution", fact "Answer") (traced) — ✅
- units[0].steps[1].facts[3] (step "arp-resolution", fact "Kept in") (traced) — ✅
- units[0].steps[1].events[0] (event "m1") (traced) — ✅
- units[0].steps[1].events[1] (event "m2") (traced) — ✅
- units[0].steps[2] (step "ip-encapsulation") (traced) — ✅
- units[0].steps[2].facts[0] (step "ip-encapsulation", fact "Source") (traced) — ✅
- units[0].steps[2].facts[1] (step "ip-encapsulation", fact "Destination") (traced) — ✅
- units[0].steps[2].facts[2] (step "ip-encapsulation", fact "TTL") (traced) — ✅
- units[0].steps[2].facts[3] (step "ip-encapsulation", fact "Frame to") (traced) — ✅
- units[0].steps[2].events[0] (event "m3") (traced) — ✅
- units[0].steps[2].events[1] (event "written-1") (traced) — ✅
- units[0].steps[3] (step "nat-and-forwarding") (traced) — ✅
- units[0].steps[3].facts[0] (step "nat-and-forwarding", fact "Private source") (traced) — ✅
- units[0].steps[3].facts[1] (step "nat-and-forwarding", fact "Replaced with") (traced) — ✅
- units[0].steps[3].facts[2] (step "nat-and-forwarding", fact "Each hop") (traced) — ✅
- units[0].steps[3].facts[3] (step "nat-and-forwarding", fact "Arrives with") (traced) — ✅
- units[0].steps[3].events[0] (event "m4") (traced) — ✅
- units[0].steps[3].events[1] (event "written-2") (traced) — ✅
- units[0].steps[3].events[2] (event "m5") (traced) — ✅
- units[0].steps[3].events[3] (event "written-3") (traced) — ✅
- units[0].steps[4] (step "return-routing") (traced) — ✅
- units[0].steps[4].facts[0] (step "return-routing", fact "Reply to") (traced) — ✅
- units[0].steps[4].facts[1] (step "return-routing", fact "Router changes it to") (traced) — ✅
- units[0].steps[4].facts[2] (step "return-routing", fact "Path back") (traced) — ✅
- units[0].steps[4].facts[3] (step "return-routing", fact "From outside") (traced) — ✅
- units[0].steps[4].events[0] (event "m6") (traced) — ✅
- units[0].steps[4].events[1] (event "written-4") (traced) — ✅
- units[0].steps[4].events[2] (event "m7") (traced) — ✅
- units[0].steps[4].events[3] (event "written-5") (traced) — ✅
- units[0].practice[0].prompt (question "source-swap") (unbacked) — ✅
- units[0].practice[1].prompt (question "loops") (unbacked) — ✅

The traced parts say nothing beyond the Learn parts they name. The TTL values agree with one another: 64 leaving the laptop, 63 after the home router and 60 after three more; and on the way back 61 at the home router and 60 at the laptop. Every example address is private, or from a documentation range.

## Sources

- `cisco-dai`: live; the guide for the 17.18 release, updated July 2025. Checked 2026-12-25.
- `cisco-route-command`: live, updated December 2022; it names an old Windows, and Microsoft's own page shows the command is the same on current ones. Checked 2026-12-25.
- `cloudflare-network-layers`: live, updated October 2026. Checked 2026-12-25.
- `iana-ip-parameters`: the live registry, read in its XML form. Checked 2026-12-25.
- `iana-protocol-numbers`: the live registry, read in its XML form. Checked 2026-12-25.
- `microsoft-arp`: live, not marked retired, and about current Windows. Checked 2026-12-25.
- `microsoft-osi`: live, not marked retired, and about current Windows. Checked 2026-12-25.
- `microsoft-route`: live, not marked retired, and about current Windows. Checked 2026-12-25.
- `rfc-1122`: not obsoleted, by the RFC Editor's index and info page; RFC 6633, RFC 6864, RFC 9293 and the others that update it leave the cited sections in force. Checked 2026-12-25.
- `rfc-1812`: not obsoleted, by the RFC Editor's index and info page; RFC 2644 and RFC 6633 change directed broadcast and source quench only. Checked 2026-12-25.
- `rfc-1918`: not obsoleted, by the RFC Editor's index and info page; RFC 6761 adds special domain names only. Checked 2026-12-25.
- `rfc-3022`: not obsoleted, by the RFC Editor's index and info page; no later RFC updates it. Checked 2026-12-25.
- `rfc-3704`: not obsoleted, by the RFC Editor's index and info page; RFC 8704 improves a filter and still treats uneven paths as normal. Checked 2026-12-25.
- `rfc-4271`: not obsoleted, by the RFC Editor's index and info page; its updates leave the purpose of BGP as it was. Checked 2026-12-25.
- `rfc-4632`: not obsoleted, by the RFC Editor's index and info page; no later RFC updates it. Checked 2026-12-25.
- `rfc-4787`: not obsoleted, by the RFC Editor's index and info page; RFC 6888 and RFC 7857 adjust requirements, not the terms. Checked 2026-12-25.
- `rfc-4861`: not obsoleted, by the RFC Editor's index and info page; its updates leave address resolution to this protocol. Checked 2026-12-25.
- `rfc-4864`: not obsoleted, by the RFC Editor's index and info page; no later RFC updates it. Checked 2026-12-25.
- `rfc-5227`: not obsoleted, by the RFC Editor's index and info page; no later RFC updates it. Checked 2026-12-25.
- `rfc-6250`: not obsoleted, by the RFC Editor's index and info page; no later RFC updates it. Checked 2026-12-25.
- `rfc-7066`: not obsoleted, by the RFC Editor's index and info page; no later RFC updates it. Checked 2026-12-25.
- `rfc-791`: not obsoleted, by the RFC Editor's index and info page; RFC 1349, RFC 2474 and RFC 6864 change the type of service and ID fields, not a claim made here. Checked 2026-12-25.
- `rfc-792`: not obsoleted, by the RFC Editor's index and info page; its updates leave this message in use. Checked 2026-12-25.
- `rfc-8200`: not obsoleted, by the RFC Editor's index and info page; RFC 9673 changes the handling of one kind of option. Checked 2026-12-25.
- `rfc-826`: not obsoleted, by the RFC Editor's index and info page; RFC 5227 and RFC 5494 leave the exchange as it is. Checked 2026-12-25.
- `rfc-894`: not obsoleted, by the RFC Editor's index and info page; no later RFC updates it. Checked 2026-12-25.
- `rfc-9293`: not obsoleted, by the RFC Editor's index and info page; no later RFC updates it. Checked 2026-12-25.
- `rfc-9724`: not obsoleted, by the RFC Editor's index and info page; no later RFC updates it. Checked 2026-12-25.

## Limit overrides

None.
