```json fact-check
{
  "slug": "what-is-tls",
  "hash": "033cdba786da1840d4a1f829ca692e32936d3a1324417f684e92bc2a6d48c71d",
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
    "units[0].overview.facts[0] (Overview fact \"Used by\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Current version\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"SSL\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Proves identity with\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"Sits\")": "✅",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "✅",
    "units[0].steps[0] (step \"clienthello\")": "✅",
    "units[0].steps[0].facts[0] (step \"clienthello\", fact \"Versions\")": "✅",
    "units[0].steps[0].facts[1] (step \"clienthello\", fact \"Cipher suites\")": "✅",
    "units[0].steps[0].facts[2] (step \"clienthello\", fact \"Name (SNI)\")": "✅",
    "units[0].steps[0].facts[3] (step \"clienthello\", fact \"Key share\")": "✅",
    "units[0].steps[0].events[0] (event \"m1\")": "✅",
    "units[0].steps[0].events[1] (event \"handshake-1\")": "✅",
    "units[0].steps[1] (step \"serverhello\")": "✅",
    "units[0].steps[1].facts[0] (step \"serverhello\", fact \"Version\")": "✅",
    "units[0].steps[1].facts[1] (step \"serverhello\", fact \"Cipher suite\")": "✅",
    "units[0].steps[1].facts[2] (step \"serverhello\", fact \"Key exchange\")": "✅",
    "units[0].steps[1].facts[3] (step \"serverhello\", fact \"Forward secrecy\")": "✅",
    "units[0].steps[1].events[0] (event \"m2\")": "✅",
    "units[0].steps[1].events[1] (event \"handshake-2\")": "✅",
    "units[0].steps[1].events[2] (event \"handshake-3\")": "✅",
    "units[0].steps[1].events[3] (event \"handshake-4\")": "✅",
    "units[0].steps[2] (step \"certificate-verification\")": "✅",
    "units[0].steps[2].facts[0] (step \"certificate-verification\", fact \"Certificate for\")": "✅",
    "units[0].steps[2].facts[1] (step \"certificate-verification\", fact \"Signed by\")": "✅",
    "units[0].steps[2].facts[2] (step \"certificate-verification\", fact \"Checks\")": "✅",
    "units[0].steps[2].facts[3] (step \"certificate-verification\", fact \"Proof of the key\")": "✅",
    "units[0].steps[2].events[0] (event \"m3\")": "✅",
    "units[0].steps[2].events[1] (event \"handshake-5\")": "✅",
    "units[0].steps[2].events[2] (event \"handshake-6\")": "✅",
    "units[0].steps[2].events[3] (event \"m4\")": "✅",
    "units[0].steps[2].events[4] (event \"handshake-7\")": "✅",
    "units[0].steps[3] (step \"handshake-finished\")": "✅",
    "units[0].steps[3].facts[0] (step \"handshake-finished\", fact \"Server sends\")": "✅",
    "units[0].steps[3].facts[1] (step \"handshake-finished\", fact \"Browser sends\")": "✅",
    "units[0].steps[3].facts[2] (step \"handshake-finished\", fact \"Proves\")": "✅",
    "units[0].steps[3].facts[3] (step \"handshake-finished\", fact \"Round trips\")": "✅",
    "units[0].steps[3].events[0] (event \"m5\")": "✅",
    "units[0].steps[3].events[1] (event \"m6\")": "✅",
    "units[0].steps[3].events[2] (event \"handshake-8\")": "✅",
    "units[0].steps[4] (step \"encrypted-application-data\")": "✅",
    "units[0].steps[4].facts[0] (step \"encrypted-application-data\", fact \"Record type\")": "✅",
    "units[0].steps[4].facts[1] (step \"encrypted-application-data\", fact \"Cipher\")": "✅",
    "units[0].steps[4].facts[2] (step \"encrypted-application-data\", fact \"Each record\")": "✅",
    "units[0].steps[4].facts[3] (step \"encrypted-application-data\", fact \"Changed on the way?\")": "✅",
    "units[0].steps[4].events[0] (event \"m7\")": "✅",
    "units[0].steps[4].events[1] (event \"m8\")": "✅",
    "units[0].steps[5] (step \"close-notify\")": "✅",
    "units[0].steps[5].facts[0] (step \"close-notify\", fact \"Alert\")": "✅",
    "units[0].steps[5].facts[1] (step \"close-notify\", fact \"Sent\")": "✅",
    "units[0].steps[5].facts[2] (step \"close-notify\", fact \"Stops\")": "✅",
    "units[0].steps[5].facts[3] (step \"close-notify\", fact \"Then\")": "✅",
    "units[0].steps[5].events[0] (event \"m9\")": "✅",
    "units[0].steps[5].events[1] (event \"m10\")": "✅",
    "units[0].steps[0].deep[0] (step \"clienthello\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"serverhello\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"certificate-verification\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"handshake-finished\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"encrypted-application-data\", Go deeper)": "⚠️",
    "units[0].steps[5].deep[0] (step \"close-notify\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-clienthello\")": "✅",
    "units[0].learn.terms[1] (\"term-serverhello\")": "✅",
    "units[0].learn.terms[2] (\"term-suite\")": "✅",
    "units[0].learn.terms[3] (\"term-keyshare\")": "✅",
    "units[0].learn.terms[4] (\"term-shared\")": "✅",
    "units[0].learn.terms[5] (\"term-cert\")": "✅",
    "units[0].learn.terms[6] (\"term-ca\")": "✅",
    "units[0].learn.terms[7] (\"term-finished\")": "✅",
    "units[0].learn.terms[8] (\"term-close\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-current\")": "✅",
    "units[0].learn.facts[1] (\"fact-retired\")": "✅",
    "units[0].learn.facts[2] (\"fact-gives\")": "✅",
    "units[0].learn.facts[3] (\"fact-certs\")": "✅",
    "units[0].learn.facts[4] (\"fact-defined\")": "✅",
    "units[0].learn.facts[5] (\"fact-handshake\")": "⚠️",
    "units[0].learn.facts[6] (\"fact-runs-on\")": "✅",
    "units[0].learn.facts[7] (\"fact-inside\")": "✅",
    "units[0].learn.facts[8] (\"fact-used\")": "⚠️",
    "units[0].learn.facts[9] (\"fact-sni\")": "✅",
    "units[0].learn.facts[10] (\"fact-kx\")": "✅",
    "units[0].learn.facts[11] (\"fact-fs\")": "✅",
    "units[0].learn.facts[12] (\"fact-keys\")": "✅",
    "units[0].learn.facts[13] (\"fact-checks\")": "✅",
    "units[0].learn.facts[14] (\"fact-chain\")": "✅",
    "units[0].learn.facts[15] (\"fact-certverify\")": "✅",
    "units[0].learn.facts[16] (\"fact-rtt\")": "✅",
    "units[0].learn.facts[17] (\"fact-records\")": "✅",
    "units[0].learn.facts[18] (\"fact-0rtt\")": "✅",
    "units[0].learn.facts[19] (\"fact-trunc\")": "✅",
    "units[0].learn.facts[20] (\"fact-stands\")": "✅",
    "units[0].learn.facts[21] (\"fact-purpose\")": "✅",
    "units[0].learn.facts[22] (\"fact-hello\")": "✅",
    "units[0].learn.facts[23] (\"fact-secret\")": "✅",
    "units[0].learn.facts[24] (\"fact-why-cert\")": "✅",
    "units[0].learn.facts[25] (\"fact-sent\")": "✅",
    "units[0].learn.facts[26] (\"fact-finished\")": "✅",
    "units[0].practice[0].options[0] (question \"same-secret\")": "✅",
    "units[0].practice[0].options[1] (question \"same-secret\")": "✅",
    "units[0].practice[0].options[2] (question \"same-secret\")": "✅",
    "units[0].practice[1].options[0] (question \"certificate-proves\")": "✅",
    "units[0].practice[1].options[1] (question \"certificate-proves\")": "✅",
    "units[0].practice[1].options[2] (question \"certificate-proves\")": "✅",
    "units[0].practice[0].prompt (question \"same-secret\")": "✅",
    "units[0].practice[1].prompt (question \"certificate-proves\")": "✅"
  },
  "sources": [
    {
      "id": "cloudflare-client-certificates",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-pqc-support",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-tls",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-chrome-secure",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-ports",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-app-service-certificates",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-edge-secure",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-ms-sstp",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-sql-tls-1-3",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-tls-protocol",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "nist-sp800-52r2",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "nist-sp800-77r1",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-tls-certificate",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-tls-handshake",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-10024",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5116",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5280",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5869",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6066",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6176",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6797",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7568",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7748",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8314",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8996",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9001",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9110",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9112",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9162",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9293",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9325",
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
      "id": "rfc-9852",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 200,
    "digest": "fb518f86bab750b0f6a4442f2648a4fa6c9ce484f3522cb01b22305a9dd8130f",
    "files": {
      "rfc-9846": "b1bee06a814f92ca4677c85b97519be53869b2bf8edc79ade955fb51c0402b17",
      "rfc-9849": "56cf7f40c41b2566bfe9c3df18e73cd649b7c0e33690439a43582a65a3b3a0cc",
      "nist-sp800-52r2": "aecbcc03e9f6e5dee33f58ea47241bec7aebd4a60ea8f37065ca9058f57abed0",
      "rfc-6066": "6a33cceaa5e1b6518923d9d04ffaa738bad0417806b3c94a995484e140f5cbc0",
      "rfc-10024": "5efcfacef53549ec4ff57450dfec28085b34cf3f34d829c541c0ddbe19230dfe",
      "cloudflare-pqc-support": "af92168a71722c6e80e4e7239349db48ae70e13e1d4f7ac62c7f6fdec0e4784a",
      "rfc-5869": "7a40eb3835b35fc947eb12a2ed614db079d43b26e50dbc537c31fba16397089c",
      "rfc-5280": "a2f2628c0a83b873fc4786abd921f9b2c02395954b655d190bf16b831633345d",
      "rfc-9162": "a0e432ce7580c99fcc8faf0cf3f6191f9ce6b4864f949158e020d4ecb295081f",
      "rfc-6797": "7cefa03f77547532580b7f877b4e6388bb66c20631b624667a0065c14ae3d364",
      "microsoft-edge-secure": "72f6c2caf43bd2146ea6975fb9be79cc6f8942f4bf2e544045d02a55747add00",
      "google-chrome-secure": "2c55a00bdcb0ddcc7a48fa6bbb6a6c4c0661e2e7c54f6a381b9313d1cbde6037",
      "rfc-6176": "026957e8ee1cbe85ad04a1cf3a0fae1ad71fa001e809c813a63d79d3bd79a3eb",
      "rfc-8996": "a8250792df7fc533328f2021dbdcce847bbdfbc703de89a93e18ce165d4b8d14",
      "rfc-9325": "e3475381d056bde1eed65252954cce68250168454387f6799b38660806f215bc",
      "microsoft-sql-tls-1-3": "78a253ebc43d5ecb96b1cf28a5a7e119a5543851718b1f1069604f99eb089fff",
      "rfc-7748": "279ca0ecc5e92e2962e27b846986aeb74729d9dd34bd4a04a362f80dcb596ad3",
      "nist-sp800-77r1": "2343fd37c8cf23a8bfb594b481a867298f4177adf3146228bd365d2b9affe30e",
      "microsoft-ms-sstp": "69a3d331dba16b0101260787fd203b359c542f634a3b2a506d8997c540d58fdc",
      "rfc-7568": "84e8adcafd4cde891e258342f9d5c3381f746d0ff40b196a8b83bb0b6a43c7d1",
      "paloalto-tls-handshake": "f8256c865750af5fd72ba73d4ef44297436011620c982ba5a65416bc4612988e",
      "paloalto-tls-certificate": "9416982e06b9c97a45ca5d2ecb55cf3f35e56dbf29561cd158409d6b82665c6b",
      "cloudflare-tls": "44aa158e4960b25f1667ccbd2a2d4f833336bc3df95bce116a8f2b8f88314f0f",
      "microsoft-app-service-certificates": "0ba92c1ce96e676d2760bba43c913d73b0f0f46b1c580db14ce92f9985d8247d",
      "cloudflare-client-certificates": "d7ad409a66861e1100e0fdd5581921fb56b1fa8ffd7f455a085242f157f0122b",
      "rfc-9852": "79059256740e9453965a1c922e2f4b95c67063fa79e002997eb6da6b4617a34d",
      "rfc-9112": "e4f426bac6206b67fdf9e0da826154f70588db2133a0a86b15cde4ff725d8937",
      "rfc-9001": "3bbaecdf5afd278052a2c48348ce118c4ff8d0cf6b9915549858171b3f98a591",
      "microsoft-tls-protocol": "877aa528bb597105ef4612c9ed62c0def2a13ce0b35f197675703b26c55d1f0c",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "iana-ports": "7ac5ab0c5c9d3aab285e7d50531e6140b13ef73a98c15de047afb40ef3475986",
      "rfc-8314": "d626efa01a2176206b81742b77ca8f0d61e4a669f9ae7798e7ae556afc65aae6",
      "rfc-9525": "ed8116c2435376dffe37ec2ca688c3a8515e36820852b29e0b6cdfbe92abd2c5",
      "rfc-5116": "8762fee7c85e682fce609c75e0f5040ee7efa8fca96969ffd85df37585e0eda1"
    }
  },
  "items": {
    "title": "2237a161066e2a0019cfe040670faf0e4eb18318ca8e6f4eb8304bc5094cf569",
    "units[0].name": "6ed6e6fd9d6c720bd8009a5f151fa32e1aee8ca6036bc333492d0b24b8cf5c17",
    "units[0].osi": "17c8769f2b58beff9273753a44012a077e731b61b24948a7d59567552df0492d",
    "backing (the lesson's subtitle and summary)": "f60c1fec798740a94c1517f7aa794cd818f69cd384f0a6e64e33279b2e42574e",
    "units[0].backing (the unit's full name and purpose)": "e03f4c220b7f4be4ab69e88049f3202d9811e75c194df1cad11564d32772a90e",
    "units[0].scene.backing (the scene)": "6ee39b40e514dfc38a5be9b64ecda99ff193ef5c9697784a0b67c4d48d25f0ae",
    "units[0].overview.hookBacking (the Overview hook)": "bd9003e514a40c116eb876c10a1920785049b4ba0e0d0a0b57f8ca17c10c3418",
    "units[0].overview.backing (the Overview description)": "15587af278fed3747b135ec98898ae63aecc64fb3fa8d044b92565eebb92c2e8",
    "units[0].overview.facts[0] (Overview fact \"Used by\")": "f6fdc57586fa376e49b0b860e9884768a755e70d9f64b06a16fe67912993a48b",
    "units[0].overview.facts[1] (Overview fact \"Current version\")": "1c8f6cbae81b3773e8396e5bdcb97ae0f7f3dd2ed253db669b661b1720ca599f",
    "units[0].overview.facts[2] (Overview fact \"SSL\")": "182268253e495703bac31f8ab6a069d8a0c09ff59a3b3c848885ec5a57970703",
    "units[0].overview.facts[3] (Overview fact \"Proves identity with\")": "614b7a2ac4bb89d15b3a3177e243d05262b7143c5f2ede28460a8970092282ff",
    "units[0].overview.facts[4] (Overview fact \"Sits\")": "5a8049243939245ee5eddd373e625a15709b6681c8ce0ffd68c8960b3e1ff6b1",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "558906a8bb599cebd4850b7edb17a5fba53eb25e74acc4710cfa2efe0f8e4cf3",
    "units[0].steps[0] (step \"clienthello\")": "d352594086a3c1b4a393f035c6e541ee9b5d84228dcae7f72285aac06415babe",
    "units[0].steps[0].facts[0] (step \"clienthello\", fact \"Versions\")": "caa3093c0126f56835a2ea610c75d5e008b99eeea375b16966391fc8427873e2",
    "units[0].steps[0].facts[1] (step \"clienthello\", fact \"Cipher suites\")": "39796a55c7a65e53f8a9dad06037ac0870500d44ae00422e3fec7a255a1ac233",
    "units[0].steps[0].facts[2] (step \"clienthello\", fact \"Name (SNI)\")": "ad157a518cfd96f6093cde35f985dce14489e3c09613c9494dc03c95ef0af3f1",
    "units[0].steps[0].facts[3] (step \"clienthello\", fact \"Key share\")": "53333bf9d2317d9bbbeccd40227984fd32590d5b07c4d4b124810487b9397389",
    "units[0].steps[0].events[0] (event \"m1\")": "efffb9cde83bffd4f392a09e69335bf1a06d6e21545bef81d09a5440f3755be1",
    "units[0].steps[0].events[1] (event \"handshake-1\")": "27cea632f78295a83d927965dea367f3c901122d31707d612462bea3e9321d71",
    "units[0].steps[1] (step \"serverhello\")": "415d03c5bdbd45185df49c5cbc20bb077823a6efada0dda5ae0fa91103d219ba",
    "units[0].steps[1].facts[0] (step \"serverhello\", fact \"Version\")": "9831944105faf478816b233e44f236b45aece3d77a08a3538d3f75004d67df02",
    "units[0].steps[1].facts[1] (step \"serverhello\", fact \"Cipher suite\")": "25d3a98eecd8b933b74ad851d2e3eebfda94c76990c37e825d024206e9fe1477",
    "units[0].steps[1].facts[2] (step \"serverhello\", fact \"Key exchange\")": "836d30bb9a4933837f4e37d09392dde4c64b7882a023a8ddf915ab3327f7dfac",
    "units[0].steps[1].facts[3] (step \"serverhello\", fact \"Forward secrecy\")": "3c8e5e538e1d727c39ea5e7af686e472df1c35c7386742fab135453ef632eb29",
    "units[0].steps[1].events[0] (event \"m2\")": "5dc4636739685afbf73ea276d7bd25e80f9de084ddbb8062d03a198bf48576f1",
    "units[0].steps[1].events[1] (event \"handshake-2\")": "25a010591ff1ea76fc15c18d5a389d5e55eaeef8a6c5824d9b647c1900908550",
    "units[0].steps[1].events[2] (event \"handshake-3\")": "6f57d2544ae6a3c6d6d2b1603efa99090e38bcf60300fdc0d59ee4941c0a6f34",
    "units[0].steps[1].events[3] (event \"handshake-4\")": "8ccd9b23782a0b26d323e2fb282e732e260f066b3c2fcb652420e080116356d3",
    "units[0].steps[2] (step \"certificate-verification\")": "8eeaf0a347041981c0cba2fcf591dae74ece9d46eacaf9223a415238fcf51578",
    "units[0].steps[2].facts[0] (step \"certificate-verification\", fact \"Certificate for\")": "6b27f833fefb2b9ab139d708d203ffaab1990839112fe4dd3b280505bc13c1f6",
    "units[0].steps[2].facts[1] (step \"certificate-verification\", fact \"Signed by\")": "e588cb18b64904d2db89a1df25b3385f2163b9166da3fc56d28de499c663757e",
    "units[0].steps[2].facts[2] (step \"certificate-verification\", fact \"Checks\")": "e9f9f8b8f6f3aa8045383e623f7bf4ff83b6df7a1048afd99c3c5319db31d55d",
    "units[0].steps[2].facts[3] (step \"certificate-verification\", fact \"Proof of the key\")": "2a7774a8edc95b9b69dcb68fd4ec91c11c94eee55794afa02624692dbaeec4b8",
    "units[0].steps[2].events[0] (event \"m3\")": "7409c01e60951c8b5379d5a595136d3346b02f194918bbbfc93990145c1edadd",
    "units[0].steps[2].events[1] (event \"handshake-5\")": "c33a0d1372648c9371a8cb963f2252cd2801a010cfff68a5eb0c612d92dbc46e",
    "units[0].steps[2].events[2] (event \"handshake-6\")": "50546ead93ffdc17748d13571f723a120aaf18cd72457b5d517a1f4d5359a3a4",
    "units[0].steps[2].events[3] (event \"m4\")": "17619b2aa85ac3d9b7536c134156b5c6011a6f1fcd99cd20939b5d7864819cdb",
    "units[0].steps[2].events[4] (event \"handshake-7\")": "237b38d2bd3341732079fd164c7a4091844ef957c36e5b186f0ecb6de56bd25d",
    "units[0].steps[3] (step \"handshake-finished\")": "a15efa508a89641a4c38b5d9091668925e87d9ec51f2d9da7570cd69e9e52cf3",
    "units[0].steps[3].facts[0] (step \"handshake-finished\", fact \"Server sends\")": "3854e9172ae02a2bfb17149dac5f5d6bac2358cc860d14d56289b2376e813a66",
    "units[0].steps[3].facts[1] (step \"handshake-finished\", fact \"Browser sends\")": "ca5446d2608131eb932616168cbc14663de736f993b421bfe3617248ee189340",
    "units[0].steps[3].facts[2] (step \"handshake-finished\", fact \"Proves\")": "d225129de508e7829d325af49e33700d2f7319ac012877f0ee3a7318768ca595",
    "units[0].steps[3].facts[3] (step \"handshake-finished\", fact \"Round trips\")": "738b50c628af82713fa16e8c3f0bd0aa03bdb439305716f3ee937c1f5389d31a",
    "units[0].steps[3].events[0] (event \"m5\")": "d045cce143cde549da6cb870e64d08fc2a4bcfa73c3cf256a0434126767586d6",
    "units[0].steps[3].events[1] (event \"m6\")": "b2c58b7cea1f12d617a449d0989dbaeb2f6696ef599986e26b752744c2ccc430",
    "units[0].steps[3].events[2] (event \"handshake-8\")": "86bd5667c509fe43cb4e418bb52380979963e96dd7bf4c0d7d3942254cb9c718",
    "units[0].steps[4] (step \"encrypted-application-data\")": "973958bdec6109ad3e02f32c8a6ebfd34a89f5a06fb3c30748aa0240352d5c7c",
    "units[0].steps[4].facts[0] (step \"encrypted-application-data\", fact \"Record type\")": "8c70fb39bad42fec7ce4a44197f4aa714233cc0db8176a65e7b8eaaa7356091b",
    "units[0].steps[4].facts[1] (step \"encrypted-application-data\", fact \"Cipher\")": "88b53b42673660776a1a0f26b9174bef3b9f711ac038dbe312427830f0d3579c",
    "units[0].steps[4].facts[2] (step \"encrypted-application-data\", fact \"Each record\")": "cdf70630915a75d549f29c408f0be088227e4ce0054cb9151f44f90bec813d8a",
    "units[0].steps[4].facts[3] (step \"encrypted-application-data\", fact \"Changed on the way?\")": "83d19fd3e33497df4949653c0d1a71a8edad6bd1d241d5498293e71cfd3d91fe",
    "units[0].steps[4].events[0] (event \"m7\")": "871c8b341026609f02ef8210a4c62879faad584ac4704760602a5d1a7cf09569",
    "units[0].steps[4].events[1] (event \"m8\")": "b5f12a90936eb1b3ca619f49e692973b98a9bdd5b5b174174aef6fbc71267633",
    "units[0].steps[5] (step \"close-notify\")": "c37577b4ed705f0cc21d4c64617061b867f4d9855cf1423f6ce82b7a84ca6ca5",
    "units[0].steps[5].facts[0] (step \"close-notify\", fact \"Alert\")": "2ac6f7287eea229daa768501bfc0336bd4a66b78a9e0c6ed99bfc64ad9a73c3c",
    "units[0].steps[5].facts[1] (step \"close-notify\", fact \"Sent\")": "303f68d3c78549f0a6c919d3d538e656fc305e70e97af955c3777c15b390dadb",
    "units[0].steps[5].facts[2] (step \"close-notify\", fact \"Stops\")": "fc02fe51a9dd11bdeba29b42c3d3c08ab00250365dd5f29a30419891d56403c3",
    "units[0].steps[5].facts[3] (step \"close-notify\", fact \"Then\")": "bc1cf7b417c8de6225277a91c559f5113945a18d03624a297ab57085a2ec46de",
    "units[0].steps[5].events[0] (event \"m9\")": "9fd4da8e400a72d219074c5dff1e17fa802a0c519f81050d862cd54756e9b76b",
    "units[0].steps[5].events[1] (event \"m10\")": "bd63532ba5db1eee36335d72647c485d2800ee7574993299bcf3a6b3cec6904a",
    "units[0].steps[0].deep[0] (step \"clienthello\", Go deeper)": "fa64ddc5118d6473ca366626ac8f4fc7dd75cebbfea99d380e8059f970a3a4fa",
    "units[0].steps[1].deep[0] (step \"serverhello\", Go deeper)": "2362673224ea41e5bf1a7e4bf33c34ecf06fc6bda075db54e0095c2f78858962",
    "units[0].steps[2].deep[0] (step \"certificate-verification\", Go deeper)": "e21572b8977ca96a379f1f052cf7415da1ad70caaccc8a560eab56f7c6743994",
    "units[0].steps[3].deep[0] (step \"handshake-finished\", Go deeper)": "c53fc790ef1de4a9a4bbb9b174bbdbf27d8c836df0a548d12f1f71a76da49242",
    "units[0].steps[4].deep[0] (step \"encrypted-application-data\", Go deeper)": "67d3ecac3e9db22fde004c7f977a99c1a534993d9404bd95307eb6e919f50824",
    "units[0].steps[5].deep[0] (step \"close-notify\", Go deeper)": "5a9b144ffcf537dd09e9a8bd2db1134bf768134ee17cb09be6a535da92d561a3",
    "units[0].learn.lead[0] (\"lead-1\")": "e9d71e68439b518c432297c51289aa22345b17b1528d29c68c102e85f07ce4dc",
    "units[0].learn.terms[0] (\"term-clienthello\")": "8e4eb76db768b4807fa5328c1bac97e795de3902d83e2d203af4caa00bfbb6e8",
    "units[0].learn.terms[1] (\"term-serverhello\")": "80cfd1544f4ec1b18ddebfe2a70a754aee2684a2056b1003691ae44abf5e8cbe",
    "units[0].learn.terms[2] (\"term-suite\")": "cc705ef883c59b6465aef1f9acf703513aa8605948d75c18dc68c1d110e3f936",
    "units[0].learn.terms[3] (\"term-keyshare\")": "dfbc3521c7d601f6ffa428df523cf64a4a26c88ebbec9dfbdf69abc1b29ab41d",
    "units[0].learn.terms[4] (\"term-shared\")": "85daae0a6769cdad614d2164248d6f7f6025af2b8244bb289df4079aaadd2139",
    "units[0].learn.terms[5] (\"term-cert\")": "2b7b1ed54c1be589f3d786f16d5fdb957bee9f73529ae469aba7d9185a97f61f",
    "units[0].learn.terms[6] (\"term-ca\")": "5c5dcac141a46c26380352b93ebbf7a41f9e4aa6367ae24c48d70215a15a8d47",
    "units[0].learn.terms[7] (\"term-finished\")": "f72def68bb52beb93d9147303fde3c68951e0889b4dd6ac60556f952fcc2b667",
    "units[0].learn.terms[8] (\"term-close\")": "38072ec14e70a0415954b49b55342fa26c0a54648698b53210ddc9460a2c2e53",
    "units[0].learn.pattern (\"pattern\")": "f9a36296805ac09d0e4779463366859c937dc45fb38f7ac3a9283c36d95ae0a5",
    "units[0].learn.why[0] (\"why-1\")": "49d562c923ff8186a58fe0f3358758e9c3fd3297546832db2c20cfbbb0f08d7d",
    "units[0].learn.why[1] (\"why-2\")": "12609a9c0932a3e28b2d46fc50c4754718c818b6196991ef108e00d4b7c8d5d6",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "ebe28025c1b1976c5b8c28497784bc1079d41e0bb724d059f7083dd4613501c7",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "584aad022b259b1ef41d0c516e5cf0d5454e12851d84ebdfef1a1c2686cc4912",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "332901fbee3a17ffcf77cdc1251b1a6ebd224c1c508e803a2fe41ec0e4c00dd6",
    "units[0].learn.deep[3] (\"deep-4\", Learn's Go deeper)": "8ab141a1d2da196e25bbb6639acdd28be7a076c0e33901d44b84560ed0cabfc3",
    "units[0].learn.facts[0] (\"fact-current\")": "e15d43bd07969df9d43b9a4d77a7478f26aaacb8d324e77f12e88c3b31cbfa09",
    "units[0].learn.facts[1] (\"fact-retired\")": "a794cbb2a0cc1048c9b5e1a596af00551bbd070cce4616953cd617f3e35f6951",
    "units[0].learn.facts[2] (\"fact-gives\")": "3a6f11ef004bb27c8c9857054bcb5d308655b059ce1a8fcdead75ad46dd3f71d",
    "units[0].learn.facts[3] (\"fact-certs\")": "84031cd40ffe5f565a884825763d65fcaf5e695e33f983fddea38f2e5938bba2",
    "units[0].learn.facts[4] (\"fact-defined\")": "4fd15b3fee616f1b2454e4c4313848e5f0b837d3fefd580d673c5942754263d4",
    "units[0].learn.facts[5] (\"fact-handshake\")": "3c58556e3fa720dd20a9f9392f9b63af5725bf68e8d5775f1b3f5cd155f80b49",
    "units[0].learn.facts[6] (\"fact-runs-on\")": "8829b878e233a40afdadbedfe32c1cbe6fe456a31c979c5d4a7b6c1449e64701",
    "units[0].learn.facts[7] (\"fact-inside\")": "085d4af65bbb863c895ec133cb60e752a21d48568998233c869a75580541575e",
    "units[0].learn.facts[8] (\"fact-used\")": "a60936a885952d610f779534bffa86f2fd57e4e3bfb8abcd0789c24209db7a22",
    "units[0].learn.facts[9] (\"fact-sni\")": "809d3ca2008cc5fd0923c3d706fcf66551d20a33e7b968c02f53a21c78a5bf85",
    "units[0].learn.facts[10] (\"fact-kx\")": "02a3ba778c97eae0a5383b76bb9705a54dc6390048a80bf357a783dc5cabb58c",
    "units[0].learn.facts[11] (\"fact-fs\")": "d7fd7b653148597442a86f3c9f301fd982d28f2067b65fb093bfc74aa9e97c37",
    "units[0].learn.facts[12] (\"fact-keys\")": "db7c5cb7f9d2eccc52367db47e682b82d04070d60f26e67f36fb1209f3bc7b4f",
    "units[0].learn.facts[13] (\"fact-checks\")": "0241008377466aa1074ea4f2521748b3effe22af831b30890ea8372e928d5058",
    "units[0].learn.facts[14] (\"fact-chain\")": "80d9ce3006620480c1b479469011b57216d9ad2528d2351ab8c08323d1eee652",
    "units[0].learn.facts[15] (\"fact-certverify\")": "331b063cf37b81313e91b4842d8dfbf83c6a48fef88a6c27dc48b8882ca4896f",
    "units[0].learn.facts[16] (\"fact-rtt\")": "167472bac19dd2ebcc518e700df545ec7169dcf8e4aed7e4303a274cdaaaf7f7",
    "units[0].learn.facts[17] (\"fact-records\")": "6f8a816654c57317a886b52fb75455678acd44d1217a338b8d7df297c392222f",
    "units[0].learn.facts[18] (\"fact-0rtt\")": "3b05a0f51cb48441f8ca9c601b6e5f7830db1e1cf4edb705155378f116d8a8e8",
    "units[0].learn.facts[19] (\"fact-trunc\")": "9d4ecb49bbdd490d125f8adb0fedf8bfb1a8c467f7d413c8d48c24b5bdc6fb83",
    "units[0].learn.facts[20] (\"fact-stands\")": "e474796076c48652f495cac22a0ef42fdffbefd2def263f3eb1897e40ee5f9d5",
    "units[0].learn.facts[21] (\"fact-purpose\")": "16b2d025bd74e3a2683f54df0fa94471c7c618c7abb0a20ac135e7c1e78d48e9",
    "units[0].learn.facts[22] (\"fact-hello\")": "8daf57f86b1fdd94d384cc5d3cbd89cc1d93b0d0f085c3cb203e8e63e807b420",
    "units[0].learn.facts[23] (\"fact-secret\")": "61cb6bbfe2fe4cfb481ca4aca0764fb7062b862005d91faafdab431304742e2c",
    "units[0].learn.facts[24] (\"fact-why-cert\")": "577cbaf778fc694f103c6ae58c01a6ad8415cf0a3a8ad8b9e69a84f55bb7cdf4",
    "units[0].learn.facts[25] (\"fact-sent\")": "ebd3fc198a8d45a65574e6639fd5a0b529d5cd5bd3c2af6dca5894a920e06b35",
    "units[0].learn.facts[26] (\"fact-finished\")": "502e7ddff0bd93ca06f05243a1ef2fe7f7e5f1b423e026adb09d40c0e021a589",
    "units[0].practice[0].options[0] (question \"same-secret\")": "e29b8137c3c335802ca2c5ae2108a9a78e476a86eca85ce8d3bdb0c892a9b90f",
    "units[0].practice[0].options[1] (question \"same-secret\")": "464dada8d21d7f30358c36008c98c19def2724bd0bdc603eec21db1e538aa9a0",
    "units[0].practice[0].options[2] (question \"same-secret\")": "1c096aff9a0207c1daecbe6472b9a01de55e91df128c9d8cf45d800bc6ba9536",
    "units[0].practice[1].options[0] (question \"certificate-proves\")": "b42726e47e9d435025e6d5126f0f50de23d6b43d4b5751d66768cf56a44a9a82",
    "units[0].practice[1].options[1] (question \"certificate-proves\")": "818756a85a365bf3d031afca5306b12ffa3bfe2570351efcbf4484d5adc1e1be",
    "units[0].practice[1].options[2] (question \"certificate-proves\")": "7cd60fb84d6dbce12ffeebead760ef1ed131d8e310e1d635f4df8eeb26e38b60",
    "units[0].practice[0].prompt (question \"same-secret\")": "ff368caa7cc2d5ee3af49b983ddab4d0926b1d7a888b40538a0be60afeab7aad",
    "units[0].practice[1].prompt (question \"certificate-proves\")": "eaefe70033038b31c2fe52a683fd991b2078330a1cff810f8d4465b668b0d5e3"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: what-is-tls

## Claims

### units[0].osi — ✅

Text: OSI badge: spans

- Note: The badge names no layer. Checked every source met for a single OSI layer, and none gives one. Microsoft puts TLS between the application and transport layers, and SP 800-52r2 section 1 puts it on top of the transport protocol. SP 800-77r1 (sections 2.1 and 8) does group TLS with the transport layer, but in a four-layer IP model that has no session or presentation layer, and it warns that the split between layers is not always clear; it says nothing about an OSI layer. SP 800-52r2 section 1.2 uses the transport layer in the same loose way.

### units[0].steps[0].deep[0] (step "clienthello", Go deeper) — ✅

Text: TLS 1.3 has five cipher suites, such as TLS_AES_128_GCM_SHA256 and TLS_CHACHA20_POLY1305_SHA256. The site’s name goes in the server_name extension (SNI), unencrypted, so one server can hold certificates for many sites. The supported groups list the key-exchange methods. A post-quantum hybrid is now widely used: X25519 with ML-KEM, named X25519MLKEM768.

- `rfc-9846` §B.4
  > This specification defines the following cipher suites for use with TLS 1.3. …
  > TLS_AES_128_GCM_SHA256 | {0x13,0x01} … TLS_AES_256_GCM_SHA384 | {0x13,0x02} …
  > TLS_CHACHA20_POLY1305_SHA256 | {0x13,0x03} … TLS_AES_128_CCM_SHA256 | {0x13,0x04} …
  > TLS_AES_128_CCM_8_SHA256 | {0x13,0x05}
- Note: defining standard, section B.4: defines the TLS 1.3 cipher suites.
- `rfc-9849` §1
  > The plaintext Server Name Indication (SNI) extension in ClientHello messages, which leaks the
  > target domain for a given connection, is perhaps the most sensitive information left unencrypted
  > in TLS 1.3.
- `nist-sp800-52r2` §E.3
  > the client still sends the server name indication (SNI) extension (see Section 3.4.1.2) to the
  > server in plain text.
- `rfc-6066` §3
  > It may be desirable for clients to provide this information to facilitate secure connections to
  > servers that host multiple 'virtual' servers at a single underlying network address. … MAY use
  > the information contained in the extension to guide its selection of an appropriate certificate
  > to return to the client,
- Note: defining standard, section 3: RFC 6066 defines the server_name extension.
- `rfc-9846` §4.5.1.2
  > The "server_name" [RFC6066] extension is used to guide certificate selection.
- Note: defining standard, section 4.5.1.2: defines how a TLS certificate is chosen and its type.
- `rfc-9846` §4.3.7
  > the "supported_groups" extension indicates the named groups which the client supports for key
  > exchange, ordered from most preferred to least preferred.
- Note: defining standard, section 4.3.7: defines the supported_groups extension.
- `rfc-10024` §Abstract
  > This document defines three hybrid key agreement mechanisms for TLS 1.3 -- X25519MLKEM768,
  > SecP256r1MLKEM768, and SecP384r1MLKEM1024 -- that combine the post-quantum ML-KEM
- Note: defining standard, section Abstract: RFC 10024 defines the X25519MLKEM768 group for TLS 1.3.
- `rfc-10024` §2
  > The first group uses X25519 [RFC7748], is widely deployed, and often serves as the most
  > practical choice for a single PQ/T hybrid combiner [RFC9794] in TLS 1.3.
- Note: defining standard, section 2: RFC 10024 defines the hybrid group it describes here.
- `cloudflare-pqc-support` §Browsers
  > Default in Chrome 131+ … Default in Edge 131+ … Default in Firefox 132+ (Desktop), 145+
  > (Android) … Default in Safari 26+
- Note: The five are the ones the TLS 1.3 specification itself defines; further suites can be registered. The name in clear text is still the ordinary case: Encrypted ClientHello (RFC 9849) can hide it, and the text leaves that out.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 9849 is not obsoleted or updated; SP 800-52r2 is the current revision (NIST plans a revision, not yet drafted); RFC 6066 is not obsoleted; its updates leave the server_name extension as it is; RFC 10024 is not obsoleted or updated; `cloudflare-pqc-support` is live.

### units[0].steps[1].deep[0] (step "serverhello", Go deeper) — ✅

Text: This is elliptic-curve Diffie-Hellman, X25519, paired here with ML-KEM, a post-quantum method. Every connection uses fresh key shares, so someone who records the traffic and later steals the server’s private key still can’t decrypt it; that’s forward secrecy. From the shared secret, both sides derive separate keys for each direction (with HKDF). If the client guessed the wrong method, the server sends a HelloRetryRequest, costing a round trip.

- `rfc-9846` §7.4.2
  > The ECDH shared secret is the result of applying the ECDH scalar multiplication function to the
  > secret key (into scalar input) and the peer's public key (into u-coordinate point input).
- Note: defining standard, section 7.4.2: defines the elliptic-curve shared secret in TLS.
- `rfc-10024` §Abstract
  > This document defines three hybrid key agreement mechanisms for TLS 1.3 -- X25519MLKEM768,
  > SecP256r1MLKEM768, and SecP384r1MLKEM1024 -- that combine the post-quantum ML-KEM
- Note: defining standard, section Abstract: RFC 10024 defines the X25519MLKEM768 group for TLS 1.3.
- `rfc-10024` §2
  > The first group uses X25519 [RFC7748], is widely deployed, and often serves as the most
  > practical choice for a single PQ/T hybrid combiner [RFC9794] in TLS 1.3.
- Note: defining standard, section 2: RFC 10024 defines the hybrid group it describes here.
- `cloudflare-pqc-support` §Browsers
  > Default in Chrome 131+ … Default in Edge 131+ … Default in Firefox 132+ (Desktop), 145+
  > (Android) … Default in Safari 26+
- `rfc-9846` §4.3.8
  > Clients and Servers MUST NOT reuse a key share for multiple connections.
- Note: defining standard, section 4.3.8: defines the key_share extension.
- `rfc-9846` §F.1
  > is compromised after the handshake is complete, this does not compromise the security of the
  > session key … If fresh asymmetric keys are used for each connection, then the output keys are
  > forward secret.
- Note: defining standard, section F.1: states the properties the TLS handshake is designed to have.
- `rfc-9846` §7.3
  > [sender]_write_key = HKDF-Expand-Label(Secret, "key", "", key_length) … [sender] denotes the
  > sending side.
- Note: defining standard, section 7.3: defines the traffic keys.
- `rfc-9846` §F.1.1
  > Key derivation in TLS 1.3 uses HKDF as defined in [RFC5869] and its two components, HKDF-Extract
  > and HKDF-Expand.
- `rfc-5869` §Abstract
  > This document specifies a simple Hashed Message Authentication Code (HMAC)-based key derivation
  > function (HKDF), which can be used as a building block in various protocols and applications.
- Note: defining standard, section Abstract: RFC 5869 defines HKDF; the TLS specification points to it.
- `rfc-9846` §4.2.1
  > If the server selects an asymmetric key exchange group and the client did not offer a compatible
  > "key_share" extension in the initial ClientHello, the server MUST respond with a
  > HelloRetryRequest (Section 4.2.4) message.
- Note: defining standard, section 4.2.1: defines how the two sides negotiate.
- Note: It leaves out resumption with a pre-shared key alone, which has no forward secrecy. The peer has to accept a reused share from an old implementation, but senders must make a new one each time. The extra round trip of a retry is stated in section 4.3.8 too.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 10024 is not obsoleted or updated; `cloudflare-pqc-support` is live; RFC 5869 is not obsoleted or updated.

### units[0].steps[2].deep[0] (step "certificate-verification", Go deeper) — ✅

Text: The server sends a chain: its own certificate and an intermediate CA’s. The root CA is already in the browser’s or system’s trust store. The browser also checks the certificate hasn’t been revoked, and certificates are recorded in public Certificate Transparency logs, where anyone can spot one issued by mistake. A self-signed certificate isn’t trusted, because nobody vouches for it.

- `rfc-9846` §4.5.1
  > The sender's certificate MUST come in the first CertificateEntry in the list. Each following
  > certificate SHOULD directly certify the one immediately preceding it. Because certificate
  > validation requires that trust anchors be distributed independently, a certificate that
  > specifies a trust anchor MAY be omitted from the chain,
- Note: defining standard, section 4.5.1: defines the Certificate message.
- `rfc-5280` §3.2
  > may be needed, comprising a certificate of the public key owner (the end entity) signed by one
  > CA, and zero or more additional certificates of CAs signed by other CAs. Such chains, called
  > certification paths, are required because a public key user is only initialized with a limited
  > number of assured CA public keys.
- `rfc-5280` §6.1
  > certificate 1 is issued by the trust anchor; … the certificate was valid at the time in
  > question.
- Note: defining standard, section 6.1: RFC 5280 defines path validation.
- `rfc-5280` §6.1.3
  > The signature on the certificate can be verified … The certificate validity period includes the
  > current time. … At the current time, the certificate is not revoked.
- Note: defining standard, section 6.1.3: RFC 5280 defines the per-certificate checks.
- `nist-sp800-52r2` §4.2.2
  > The client shall perform revocation checking of the server certificate.
- `rfc-9162` §Abstract
  > publicly logging the existence of Transport Layer Security (TLS) server certificates as they are
  > issued or observed, in a manner that allows anyone to audit certification authority (CA)
  > activity and notice the issuance of suspect certificates
- Note: defining standard, section Abstract: RFC 9162 is the current Certificate Transparency document and replaces RFC 6962. It is Experimental; NIST states the same independently.
- `nist-sp800-52r2` §3.4.2.15
  > This is done through the use of public logs of certificates, public log monitoring, and public
  > certificate auditing. … Monitors watch certificate logs for suspicious certificates, such as
  > those that were not authorized by the domain they claim to represent.
- `rfc-6797` §11.3
  > that organization's root certification authority (CA) certificate is not typically embedded by
  > default in browser and/or operating system CA certificate stores, … then secure connections to
  > that site will fail,
- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > Outdated security configuration (not valid, expired, self-signed) This website's certificate is
  > invalid, or something is severely wrong with the security of the site.
- `google-chrome-secure` §Resolve security and connection issues
  > The Chrome Root Program lists the root certificates trusted by Chrome to authenticate HTTPS
  > sites. … Chrome will add custom root certificates from the certificates used by your computer's
  > operating system.
- Note: It speaks of a site’s own certificate: a root CA’s certificate is itself self-signed, and a self-signed one can be trusted if someone installs it, both left out. Revocation checking is the standard’s rule; browsers do it in lighter ways, and it is skipped for some short-lived certificates (RFC 9608). A chain can hold more than one intermediate.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 5280 is not obsoleted; its nine updates do not change this; SP 800-52r2 is the current revision (NIST plans a revision, not yet drafted); RFC 9162 is not obsoleted or updated; RFC 6797 is not obsoleted or updated; `microsoft-edge-secure` is live; `google-chrome-secure` is live.

### units[0].steps[3].deep[0] (step "handshake-finished", Go deeper) — ✅

Text: Finished carries an HMAC over a hash of the whole handshake. In TLS 1.3, the server’s EncryptedExtensions, Certificate, CertificateVerify and Finished all arrive in one flight right after the ServerHello; this walkthrough takes them one at a time to show each job. A resumed connection can even send data with its very first message (0-RTT), at the cost of replay protection.

- `rfc-9846` §4.5.3
  > HMAC(finished_key, Transcript-Hash(Handshake Context, Certificate*, CertificateVerify*))
- Note: defining standard, section 4.5.3: defines the Finished message.
- `rfc-9846` §4.1
  > This value is computed by hashing the concatenation of each included handshake message,
- Note: defining standard, section 4.1: defines the transcript hash.
- `rfc-9846` §4.4.1
  > In all handshakes, the server MUST send the EncryptedExtensions message immediately after the
  > ServerHello message.
- Note: defining standard, section 4.4.1: defines the EncryptedExtensions message.
- `rfc-9846` §4.5
  > These three messages are always sent as the last messages in their handshake flight.
- Note: defining standard, section 4.5: defines the authentication messages.
- `rfc-9846` §2.3
  > TLS 1.3 allows clients to send data on the first flight ("early data"). … There are no
  > guarantees of non-replay between connections.
- Note: defining standard, section 2.3: the TLS specification defines the 1-RTT and 0-RTT flows.
- Note: A CertificateRequest can also sit in the server’s flight when the client is asked for a certificate. Each side’s hash covers the messages up to its own Finished.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].steps[4].deep[0] (step "encrypted-application-data", Go deeper) — ⚠️

Text: Each message travels in one or more TLS records of up to 16 KB, protected with AEAD (here AES-128-GCM), which encrypts and authenticates in one go. Every record has its own sequence number, so records can’t be replayed or reordered. Keys can be refreshed mid-connection with KeyUpdate. A watcher still sees each record’s size and timing.

- `rfc-9846` §5.1
  > The record layer fragments information blocks into TLSPlaintext records carrying data in chunks
  > of 2^14 bytes or less.
- Note: defining standard, section 5.1: defines the TLS record and its size limit.
- `rfc-9846` §5.2
  > all ciphers are modeled as "Authenticated Encryption with Associated Data" (AEAD) [RFC5116].
  > AEAD functions provide a unified encryption and authentication operation … If the decryption
  > fails, the receiver MUST terminate the connection with a "bad_record_mac" alert.
- Note: defining standard, section 5.2: defines how records are protected.
- `rfc-9846` §5.3
  > A 64-bit sequence number is maintained separately for reading and writing records. The
  > appropriate sequence number is incremented by one after reading or writing each record.
- Note: defining standard, section 5.3: defines the record sequence number and nonce.
- `rfc-9846` §F.2
  > An attacker should not be able to cause the receiver to accept a record which it has already
  > accepted or cause the receiver to accept record N+1 without having first processed record N.
- Note: defining standard, section F.2: states the guarantees of the record layer.
- `rfc-9846` §4.7.3
  > The KeyUpdate handshake message is used to indicate that the sender is updating its sending
  > cryptographic keys. This message can be sent by either peer after it has sent a Finished
  > message.
- Note: defining standard, section 4.7.3: defines the KeyUpdate message.
- `rfc-9846` §F.3
  > TLS is susceptible to a variety of traffic analysis attacks based on observing the length and
  > timing of encrypted packets
- Note: defining standard, section F.3: states what TLS leaves visible to a watcher.
- Note: Everything the part says is true, and a beginner would not be misled. Section 5.2 does say that every TLS 1.3 cipher is of the AEAD kind.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

What is wrong: Citation gap only. The part names AES-128-GCM as the AEAD in use, and none of its six cited sections names that cipher (some speak of AEAD in general, and 4.7.3 mentions only an AES-128 key). The sources already cited under "fact-records" state it: `rfc-5116` section 5.1 and `rfc-9846` section 9.1. Citing them here would close it; no wording has to change.

### units[0].steps[5].deep[0] (step "close-notify", Go deeper) — ✅

Text: TLS alerts carry a level and a description: close_notify ends a connection normally, and others report errors, such as bad_certificate, handshake_failure or decrypt_error. Cutting a connection without close_notify, to make a download look complete, is a truncation attack. SSL 2.0 and 3.0, TLS 1.0 and TLS 1.1 are all retired; use 1.2 or 1.3.

- `rfc-9846` §6
  > Alert messages convey a description of the alert and a legacy field that conveyed the severity
  > level of the message in previous versions of TLS. Alerts are divided into two classes: closure
  > alerts and error alerts.
- Note: defining standard, section 6: defines the alert protocol.
- `rfc-9846` §6.1
  > The client and the server must share knowledge that the connection is ending in order to avoid a
  > truncation attack. … This alert notifies the recipient that the sender will not send any more
  > messages on this connection.
- Note: defining standard, section 6.1: defines close_notify.
- `rfc-9846` §6.2
  > indicates that the sender was unable to negotiate an acceptable set of security parameters given
  > the options available. … A certificate was corrupt, contained signatures that did not verify
  > correctly, etc. … A handshake (not record layer) cryptographic operation failed,
- Note: defining standard, section 6.2: defines the error alerts.
- `rfc-6176` §2
  > A man-in-the-middle can easily insert a TCP FIN to close the session, and the peer is unable to
  > determine whether or not it was a legitimate end of the session.
- `rfc-9846` §E.5
  > The security of SSL 2.0 [SSL2], SSL 3.0 [RFC6101], TLS 1.0 [RFC2246], and TLS 1.1 [RFC4346] are
  > considered insufficient for the reasons enumerated in [RFC6176], [RFC7568], and [RFC8996] and
  > they MUST NOT be negotiated for any reason.
- Note: defining standard, section E.5: sets which old versions may no longer be used.
- `rfc-8996` §Abstract
  > This document formally deprecates Transport Layer Security (TLS) versions 1.0 (RFC 2246) and 1.1
  > (RFC 4346).
- Note: defining standard, section Abstract: RFC 8996 is the document that retires TLS 1.0 and 1.1.
- `rfc-9325` §3.1.1
  > Implementations MUST NOT negotiate SSL version 2. … Implementations MUST NOT negotiate SSL
  > version 3. … Implementations MUST NOT negotiate TLS version 1.0 [RFC2246]. … Implementations
  > MUST NOT negotiate TLS version 1.1 [RFC4346]. … Implementations MUST support TLS 1.2 [RFC5246].
- Note: The level field is still in the message but no longer decides anything in TLS 1.3. The download is an everyday illustration of data cut short. One non-error alert besides close_notify (user_canceled) is left out.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 6176 is not obsoleted; RFC 8996 updates it in the same direction; RFC 8996 is not obsoleted or updated; RFC 9325 is not obsoleted; its updates (RFC 9852, RFC 10015) do not change this.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: In one round trip, the browser and the server agree on secret keys although others can watch, the server proves who it is, and both check that the handshake wasn’t changed on the way.

- `rfc-9846` §2
  > Authenticate the server (and, optionally, the client) and provide key confirmation and handshake
  > integrity.
- Note: defining standard, section 2: the TLS specification defines the handshake and its message order.
- `rfc-9846` §F.1
  > The shared session keys should be known only to the communicating parties and not to the
  > attacker
- Note: defining standard, section F.1: states the properties the TLS handshake is designed to have.
- `rfc-9846` §2.3
  > As shown in Figure 4, the 0-RTT data is just added to the 1-RTT handshake in the first flight.
- Note: defining standard, section 2.3: the TLS specification defines the 1-RTT and 0-RTT flows.
- `microsoft-sql-tls-1-3` §Differences between TLS 1.2 and TLS 1.3
  > TLS 1.3 reduces the number of round trips from two to one during the handshake phase,
- Note: The ordinary full handshake is meant; a wrong key-share guess adds a round trip, which the lesson says elsewhere.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; `microsoft-sql-tls-1-3` is live.

### units[0].learn.terms[0] ("term-clienthello") — ✅

Text: ClientHello: The browser’s opening message: what it supports

- `rfc-9846` §4.2.2
  > When a client first connects to a server, it is REQUIRED to send the ClientHello as its first
  > TLS message. … A list of the symmetric cipher options supported by the client,
- Note: defining standard, section 4.2.2: defines the ClientHello message.
- `rfc-9846` §2
  > which contains a random nonce (ClientHello.random); its offered protocol versions; a list of
  > symmetric cipher/hash pairs;
- Note: defining standard, section 2: the TLS specification defines the handshake and its message order.
- Note: It says browser where the source says client.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.terms[1] ("term-serverhello") — ✅

Text: ServerHello: The server’s choice, with its key share

- `rfc-9846` §2
  > then the ServerHello contains a "key_share" extension with the server's ephemeral asymmetric key
  > exchange share;
- Note: defining standard, section 2: the TLS specification defines the handshake and its message order.
- `rfc-9846` §4.2.3
  > The single cipher suite selected by the server from the ClientHello.cipher_suites list.
- Note: defining standard, section 4.2.3: defines the ServerHello message.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.terms[2] ("term-suite") — ✅

Text: Cipher suite: A set of encryption methods, such as TLS_AES_128_GCM_SHA256

- `rfc-9846` §B.4
  > A cipher suite defines the pair of the AEAD algorithm and hash algorithm to be used with HKDF. …
  > This specification defines the following cipher suites for use with TLS 1.3. …
  > TLS_AES_128_GCM_SHA256 | {0x13,0x01}
- Note: defining standard, section B.4: defines the TLS 1.3 cipher suites.
- Note: In TLS 1.3 the set is one encryption algorithm and one hash; the everyday wording is looser.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.terms[3] ("term-keyshare") — ✅

Text: Key share: The public half of a key, sent across

- `rfc-9846` §4.3.8
  > In the ClientHello message, the "extension_data" field of this extension contains a
  > "KeyShareClientHello" value: … server_share: A single KeyShareEntry value that is in the same
  > group as one of the client's shares.
- Note: defining standard, section 4.3.8: defines the key_share extension.
- `rfc-9846` §7.4.2
  > The public key to put into the KeyShareEntry.key_exchange structure is the result of applying
  > the ECDH scalar multiplication function to the secret key
- Note: defining standard, section 7.4.2: defines the elliptic-curve shared secret in TLS.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.terms[4] ("term-shared") — ✅

Text: Shared secret: The same secret, made on both sides

- `rfc-7748` §6.1
  > Using their generated values and the received input, Alice computes X25519(a, K_B) and Bob
  > computes X25519(b, K_A). Both now share K = X25519(a, X25519(b, 9)) = X25519(b, X25519(a, 9)) as
  > a shared secret.
- `rfc-9846` §7.4.2
  > The ECDH shared secret is the result of applying the ECDH scalar multiplication function to the
  > secret key (into scalar input) and the peer's public key (into u-coordinate point input).
- Note: defining standard, section 7.4.2: defines the elliptic-curve shared secret in TLS.
- `rfc-9846` §F.1
  > The handshake needs to output the same set of session keys on both sides of the handshake,
- Note: defining standard, section F.1: states the properties the TLS handshake is designed to have.
- Note: currency, checked 2026-12-25: RFC 7748 is not obsoleted or updated; RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.terms[5] ("term-cert") — ✅

Text: Certificate: What proves a server’s identity: a name tied to a public key, signed by someone trusted

- `rfc-5280` §3.1
  > This confidence is obtained through the use of public key certificates, which are data
  > structures that bind public key values to subjects. The binding is asserted by having a trusted
  > CA digitally sign each certificate.
- Note: defining standard, section 3.1: RFC 5280 defines the Internet profile of the X.509 certificate.
- Note: The certificate proves identity together with the server’s signature (CertificateVerify), which the lesson teaches on its own.
- Note: currency, checked 2026-12-25: RFC 5280 is not obsoleted; its nine updates do not change this.

### units[0].learn.terms[6] ("term-ca") — ✅

Text: Certificate authority (CA): The organisation that signs certificates

- `rfc-5280` §3
  > CA: certification authority; … CAs are responsible for indicating the revocation status of the
  > certificates that they issue.
- Note: defining standard, section 3: RFC 5280 defines the certificate model for the Internet and the CA in it.
- `rfc-9846` §C.2
  > certificates should always be verified to ensure proper signing by a trusted certificate
  > authority (CA).
- Note: The two sources spell the first word differently (certification and certificate); both forms are in use.
- Note: currency, checked 2026-12-25: RFC 5280 is not obsoleted; its nine updates do not change this; RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.terms[7] ("term-finished") — ✅

Text: Finished: Proof that nobody changed the handshake

- `rfc-9846` §4.5.3
  > Recipients of Finished messages MUST verify that the contents are correct and if incorrect MUST
  > terminate the connection with a "decrypt_error" alert.
- Note: defining standard, section 4.5.3: defines the Finished message.
- `rfc-9846` §2
  > A MAC (Message Authentication Code) over the entire handshake. This message provides key
  > confirmation for the shared secrets established in the handshake,
- Note: defining standard, section 2: the TLS specification defines the handshake and its message order.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.terms[8] ("term-close") — ✅

Text: close_notify: The encrypted alert saying a side has finished sending

- `rfc-9846` §6.1
  > The client and the server must share knowledge that the connection is ending in order to avoid a
  > truncation attack. … This alert notifies the recipient that the sender will not send any more
  > messages on this connection.
- Note: defining standard, section 6.1: defines close_notify.
- `rfc-9846` §6
  > Like other messages, alert messages are encrypted as specified by the current connection state.
- Note: defining standard, section 6: defines the alert protocol.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.pattern ("pattern") — ✅

Text: ClientHello, ServerHello, Certificate, Finished, Application Data. Every full handshake starts this way; a resumed one skips the certificate. After Finished, the app’s data travels encrypted until close_notify.

- `rfc-9846` §2
  > Figure 1 below shows the basic full TLS handshake: … Finally, the client and server exchange
  > Authentication messages. … At this point, the handshake is complete, and the client and server
  > derive the keying material required by the record layer to exchange application-layer data
  > protected through authenticated encryption.
- Note: defining standard, section 2: the TLS specification defines the handshake and its message order.
- `rfc-9846` §2.2
  > As the server is authenticating via a PSK, it does not send a Certificate or a CertificateVerify
  > message.
- Note: defining standard, section 2.2: the TLS specification defines resumption.
- `rfc-9846` §4.7
  > TLS also allows other messages to be sent after the main handshake. These messages use a
  > handshake content type and are encrypted under the appropriate application traffic key.
- Note: defining standard, section 4.7: defines the messages sent after the handshake.
- `rfc-9846` §4.5.3
  > Once a side has sent its Finished message and has received and validated the Finished message
  > from its peer, it may begin to send and receive Application Data over the connection.
- Note: defining standard, section 4.5.3: defines the Finished message.
- `rfc-9846` §6.1
  > The client and the server must share knowledge that the connection is ending in order to avoid a
  > truncation attack. … This alert notifies the recipient that the sender will not send any more
  > messages on this connection.
- Note: defining standard, section 6.1: defines close_notify.
- Note: The five names are the main ones in order. EncryptedExtensions and CertificateVerify are left out, and so is the retry after a wrong key-share guess, which repeats the hello and keeps the order.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.why[0] ("why-1") — ✅

Text: TLS gives any app three things at once: privacy (nobody can read it), integrity (nobody can change it unnoticed) and authentication (you know who’s on the other end).

- `rfc-9846` §1
  > The primary goal of TLS is to provide a secure channel between two communicating peers; the only
  > requirement from the underlying transport is a reliable, in-order data stream. … The server side
  > of the channel is always authenticated; … Data sent over the channel after establishment is only
  > visible to the endpoints. … Data sent over the channel after establishment cannot be modified by
  > attackers without detection.
- Note: defining standard, section 1: the TLS specification sets out the properties the protocol gives.
- Note: The specification always authenticates the server; the client is optional.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.why[1] ("why-2") — ✅

Text: HTTPS, secure email, VPNs and many other apps borrow it instead of inventing their own.

- `rfc-9325` §1
  > are used to protect data exchanged over a wide variety of application protocols, including HTTP
  > [RFC9112] [RFC9113], IMAP [RFC9051], Post Office Protocol (POP) [STD53], SIP [RFC3261], SMTP
  > [RFC5321], and the Extensible Messaging and Presence Protocol (XMPP)
- `nist-sp800-77r1` §8.2
  > Although these are still called SSL VPNs, they now use the TLS protocol rather than the older
  > SSL protocol.
- `nist-sp800-52r2` §1
  > TLS is a layered protocol that runs on top of a reliable transport protocol—typically the
  > Transmission Control Protocol (TCP). Application protocols, such as the Hypertext Transfer
  > Protocol (HTTP) and the Internet Message Access Protocol (IMAP), can run above TLS.
- `rfc-9846` §1
  > TLS is application protocol independent; higher-level protocols can layer on top of TLS
  > transparently.
- Note: defining standard, section 1: the TLS specification sets out the properties the protocol gives.
- `microsoft-ms-sstp` §1.3 Overview
  > When a client establishes an SSTP-based VPN connection, it first establishes a TCP connection to
  > the SSTP server over TCP port 443. SSL/TLS handshake occurs over this TCP connection.
- Note: Not every VPN uses TLS (IPsec and WireGuard do not), and the text does not say so. RFC 9325 and SP 800-52r2 each say on their own that many kinds of application use TLS.
- Note: currency, checked 2026-12-25: RFC 9325 is not obsoleted; its updates (RFC 9852, RFC 10015) do not change this; SP 800-77r1 is the current revision; SP 800-52r2 is the current revision (NIST plans a revision, not yet drafted); RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; `microsoft-ms-sstp` is live.

### units[0].learn.deep[0] ("deep-1", Learn's Go deeper) — ✅

Text: SSL was Netscape’s original (SSL 2.0 in 1995, 3.0 in 1996).

- `nist-sp800-52r2` §1.1
  > The Secure Sockets Layer (SSL) protocol was designed by the Netscape Corporation to meet the
  > security needs of client and server applications. … SSL 2.0 was released in 1995 but had
  > well-known security vulnerabilities, which were addressed by the 1996 release of SSL 3.0.
- `rfc-6176` §6.2
  > Hickman, Kipp, "The SSL Protocol", Netscape Communications Corp., Feb 9, 1995.
- `rfc-7568` §1
  > Since it was released in 1996, the SSLv3 protocol [RFC6101] has been subject to a long series of
  > attacks,
- Note: A first version of SSL existed and was never released, which the text leaves out.
- Note: currency, checked 2026-12-25: SP 800-52r2 is the current revision (NIST plans a revision, not yet drafted); RFC 6176 is not obsoleted; RFC 8996 updates it in the same direction; RFC 7568 is not obsoleted; RFC 8996 updates it in the same direction.

### units[0].learn.deep[1] ("deep-2", Learn's Go deeper) — ✅

Text: TLS 1.0 followed in 1999, 1.2 in 2008, and 1.3 in 2018, which cut the handshake to one round trip and removed old, weak options such as RSA key exchange, CBC ciphers, RC4 and SHA-1.

- `rfc-8996` §Abstract
  > TLS version 1.2 became the recommended version for IETF protocols in 2008 (subsequently being
  > obsoleted by TLS version 1.3 in 2018),
- `rfc-9325` §3.1.1
  > TLS 1.0 (published in 1999) does not support many modern, strong cipher suites. … the
  > standardization of TLS 1.2 in 2008,
- `rfc-9846` §12.2
  > Dierks, T. and C. Allen, "The TLS Protocol Version 1.0", RFC 2246, DOI 10.17487/RFC2246, January
  > 1999,
- `rfc-9325` §8.1
  > RFC 5246, DOI 10.17487/RFC5246, August 2008, … RFC 8446, DOI 10.17487/RFC8446, August 2018,
- `microsoft-sql-tls-1-3` §Differences between TLS 1.2 and TLS 1.3
  > TLS 1.3 reduces the number of round trips from two to one during the handshake phase, … Here's a
  > list of algorithms and ciphers removed in TLS 1.3: RC4 stream cipher RSA key exchange SHA-1 hash
  > function CBC (block) mode ciphers
- `paloalto-tls-handshake` §TLS Handshake FAQs
  > A standard TLS 1.2 handshake takes approximately two round trips between the client and server,
  > while TLS 1.3 reduces this to one.
- `nist-sp800-52r2` §1.1
  > and the removal of cipher suites that use RSA key transport or static Diffie- … the CBC mode of
  > operation, or SHA-1.
- `rfc-9846` §1.3
  > The list of supported symmetric encryption algorithms has been pruned of all algorithms that are
  > considered legacy. … Static RSA and Diffie-Hellman cipher suites have been removed;
- Note: defining standard, section 1.3: the TLS 1.3 specification lists what the version dropped.
- `rfc-9846` §E.5
  > Implementations MUST NOT offer or negotiate RC4 cipher suites for any version of TLS for any
  > reason.
- Note: defining standard, section E.5: sets which old versions may no longer be used.
- Note: TLS 1.1 (2006) is left out here. SHA-1 may still appear in old certificates as a last resort. RFC 9846 replaced the 2018 text of TLS 1.3 in July 2026; the version is the same.
- Note: currency, checked 2026-12-25: RFC 8996 is not obsoleted or updated; RFC 9325 is not obsoleted; its updates (RFC 9852, RFC 10015) do not change this; RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; `microsoft-sql-tls-1-3` is live; `paloalto-tls-handshake` is live; SP 800-52r2 is the current revision (NIST plans a revision, not yet drafted).

### units[0].learn.deep[2] ("deep-3", Learn's Go deeper) — ✅

Text: “SSL certificate” is still a common name for a TLS certificate.

- `paloalto-tls-certificate` §TLS vs SSL Certificates
  > While the term "SSL certificate" is still widely used in marketing, the SSL (Secure Sockets
  > Layer) protocol is technically obsolete.
- `cloudflare-tls` §What is a TLS certificate?
  > the certificate is also known as an "SSL certificate" because of the naming confusion described
  > above
- `microsoft-app-service-certificates` §Add and manage TLS/SSL certificates in Azure App Service
  > The certificates are currently called Transport Layer Security (TLS) certificates. They were
  > previously known as Secure Sockets Layer (SSL) certificates.
- Note: Palo Alto Networks and Cloudflare each state it on their own.
- Note: currency, checked 2026-12-25: `paloalto-tls-certificate` is live; `cloudflare-tls` is live; `microsoft-app-service-certificates` is live.

### units[0].learn.deep[3] ("deep-4", Learn's Go deeper) — ✅

Text: Mutual TLS (mTLS) asks the client for a certificate too.

- `rfc-9846` §4.4.2
  > A server which is authenticating with a certificate MAY optionally request a certificate from
  > the client.
- Note: defining standard, section 4.4.2: defines the CertificateRequest message.
- `cloudflare-client-certificates` §Client certificates (mTLS)
  > Mutual TLS (mTLS) adds a second check: the server also verifies the client's identity using a
  > client certificate.
- `paloalto-tls-handshake` §TLS Handshake FAQs
  > In a two-way handshake, also known as Mutual TLS (mTLS), both the client and the server must
  > present certificates.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; `cloudflare-client-certificates` is live; `paloalto-tls-handshake` is live.

### units[0].learn.facts[0] ("fact-current") — ✅

Text: Current: TLS 1.3 (1.2 still common)

- `rfc-9846` §Abstract
  > This document specifies version 1.3 of the Transport Layer Security (TLS) protocol. TLS allows
  > client/server applications to communicate over the Internet in a way that is designed to prevent
  > eavesdropping, tampering, and message forgery.
- Note: defining standard, section Abstract: RFC 9846 is the document that specifies TLS 1.3 itself.
- `rfc-9852` §1
  > TLS 1.3 [TLS13] is in widespread use and fixes most known deficiencies with TLS 1.2. … TLS 1.2
  > [TLS12] is in use and can be configured such that it provides good security properties.
- `rfc-9325` §3.1.1
  > TLS 1.2 is implemented and deployed more widely than TLS 1.3 at this time,
- Note: RFC 9325 dates from 2022; RFC 9852 (July 2026) still reports TLS 1.2 in use.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 9852 is not obsoleted or updated; RFC 9325 is not obsoleted; its updates (RFC 9852, RFC 10015) do not change this.

### units[0].learn.facts[1] ("fact-retired") — ✅

Text: Retired: SSL 2.0, 3.0, TLS 1.0, 1.1

- `rfc-9846` §E.5
  > The security of SSL 2.0 [SSL2], SSL 3.0 [RFC6101], TLS 1.0 [RFC2246], and TLS 1.1 [RFC4346] are
  > considered insufficient for the reasons enumerated in [RFC6176], [RFC7568], and [RFC8996] and
  > they MUST NOT be negotiated for any reason.
- Note: defining standard, section E.5: sets which old versions may no longer be used.
- `rfc-8996` §Abstract
  > This document formally deprecates Transport Layer Security (TLS) versions 1.0 (RFC 2246) and 1.1
  > (RFC 4346).
- Note: defining standard, section Abstract: RFC 8996 is the document that retires TLS 1.0 and 1.1.
- `rfc-9325` §3.1.1
  > Implementations MUST NOT negotiate SSL version 2. … Implementations MUST NOT negotiate SSL
  > version 3. … Implementations MUST NOT negotiate TLS version 1.0 [RFC2246]. … Implementations
  > MUST NOT negotiate TLS version 1.1 [RFC4346]. … Implementations MUST support TLS 1.2 [RFC5246].
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 8996 is not obsoleted or updated; RFC 9325 is not obsoleted; its updates (RFC 9852, RFC 10015) do not change this.

### units[0].learn.facts[2] ("fact-gives") — ✅

Text: Gives: privacy, integrity, authentication

- `rfc-9846` §1
  > The primary goal of TLS is to provide a secure channel between two communicating peers; the only
  > requirement from the underlying transport is a reliable, in-order data stream. … The server side
  > of the channel is always authenticated; … Data sent over the channel after establishment is only
  > visible to the endpoints. … Data sent over the channel after establishment cannot be modified by
  > attackers without detection.
- Note: defining standard, section 1: the TLS specification sets out the properties the protocol gives.
- Note: Privacy is the everyday word for the source’s confidentiality.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[3] ("fact-certs") — ✅

Text: Certificates: X.509, from a CA

- `rfc-9846` §4.5.1.2
  > The certificate type MUST be X.509v3 [RFC5280], unless explicitly negotiated otherwise
- Note: defining standard, section 4.5.1.2: defines how a TLS certificate is chosen and its type.
- `rfc-5280` §3.1
  > This confidence is obtained through the use of public key certificates, which are data
  > structures that bind public key values to subjects. The binding is asserted by having a trusted
  > CA digitally sign each certificate.
- Note: defining standard, section 3.1: RFC 5280 defines the Internet profile of the X.509 certificate.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 5280 is not obsoleted; its nine updates do not change this.

### units[0].learn.facts[4] ("fact-defined") — ✅

Text: Defined in: RFC 9846

- `rfc-9846` §Abstract
  > This document specifies version 1.3 of the Transport Layer Security (TLS) protocol. TLS allows
  > client/server applications to communicate over the Internet in a way that is designed to prevent
  > eavesdropping, tampering, and message forgery.
- Note: defining standard, section Abstract: RFC 9846 is the document that specifies TLS 1.3 itself.
- Note: RFC 9846 obsoletes RFC 8446 and is not itself obsoleted.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[5] ("fact-handshake") — ⚠️

Text: TLS 1.3 handshake: runs on the TCP connection: the ClientHello offers cipher suites (sets of encryption methods) and a key share; the server picks a suite and answers with ServerHello, its certificate, CertificateVerify and Finished; the client’s Finished ends it; it costs one round trip, and everything after the key exchange is encrypted

- `rfc-9846` §Abstract
  > This document specifies version 1.3 of the Transport Layer Security (TLS) protocol. TLS allows
  > client/server applications to communicate over the Internet in a way that is designed to prevent
  > eavesdropping, tampering, and message forgery.
- Note: defining standard, section Abstract: RFC 9846 is the document that specifies TLS 1.3 itself.
- `rfc-9846` §2
  > Establish shared keying material and select the cryptographic parameters. Everything after this
  > phase is encrypted. … Upon receiving the server's messages, the client responds with its
  > Authentication messages, namely Certificate and CertificateVerify (if requested), and Finished.
- Note: defining standard, section 2: the TLS specification defines the handshake and its message order.
- `rfc-9846` §4.2.1
  > A list of cipher suites which indicates the AEAD algorithm/HKDF hash pairs which the client
  > supports.
- Note: defining standard, section 4.2.1: defines how the two sides negotiate.
- `rfc-9846` §4.2.3
  > The single cipher suite selected by the server from the ClientHello.cipher_suites list.
- Note: defining standard, section 4.2.3: defines the ServerHello message.
- `rfc-9846` §2.3
  > As shown in Figure 4, the 0-RTT data is just added to the 1-RTT handshake in the first flight.
- Note: defining standard, section 2.3: the TLS specification defines the 1-RTT and 0-RTT flows.
- `rfc-9112` §9.7
  > It initiates a connection to the server on the appropriate port and sends the TLS ClientHello to
  > begin the TLS handshake. When the TLS handshake has finished, the client may then initiate the
  > first HTTP request. All HTTP data MUST be sent as TLS "application data"
- Note: defining standard, section 9.7: RFC 9112 defines how HTTP/1.1 starts and runs over TLS.
- `rfc-9001` §1
  > Absent packet loss, most new connections can be established and secured within a single round
  > trip;
- Note: The statement is true in the ordinary case and a beginner would not be misled. Every other claim in the value is stated by the cited sections.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 9112 is an Internet Standard; RFC 9931 updates it for protocol switching only; RFC 9001 is not obsoleted or updated.

What is wrong: Citation gap only. The value says the handshake runs on the TCP connection, and none of the seven cited sections names TCP: `rfc-9112` section 9.7 speaks only of a connection to a port, and `rfc-9001` is about QUIC, which does not use TCP. The sources already cited under "fact-runs-on" state it: `nist-sp800-52r2` section 1 and `microsoft-tls-protocol`. Citing both here would close it; no wording has to change.

### units[0].learn.facts[6] ("fact-runs-on") — ✅

Text: Runs on: a TCP connection already opened by TCP’s three-way handshake; TLS sits between TCP and the app, and when it is done, TCP closes the connection (FIN)

- `rfc-9846` §1
  > The primary goal of TLS is to provide a secure channel between two communicating peers; the only
  > requirement from the underlying transport is a reliable, in-order data stream. … The server side
  > of the channel is always authenticated; … Data sent over the channel after establishment is only
  > visible to the endpoints. … Data sent over the channel after establishment cannot be modified by
  > attackers without detection.
- Note: defining standard, section 1: the TLS specification sets out the properties the protocol gives.
- `nist-sp800-52r2` §1
  > TLS is a layered protocol that runs on top of a reliable transport protocol—typically the
  > Transmission Control Protocol (TCP). Application protocols, such as the Hypertext Transfer
  > Protocol (HTTP) and the Internet Message Access Protocol (IMAP), can run above TLS.
- `microsoft-tls-protocol` §Transport Layer Security protocol
  > The TLS (and SSL) protocols are located between the application protocol layer and the TCP/IP
  > layer,
- `microsoft-tls-protocol` §Transport Layer Security protocol
  > TLS and SSL assume that a connection-oriented transport, typically TCP, is in use.
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- Note: defining standard, section 3.5: RFC 9293 defines how TCP opens a connection.
- `rfc-9293` §3.1
  > FIN: 1 bit No more data from sender.
- Note: defining standard, section 3.1: RFC 9293 defines the FIN flag.
- `rfc-9293` §3.6
  > CLOSE is an operation meaning "I have no more data to send." … In this case, a FIN segment can
  > be constructed and placed on the outgoing segment queue.
- Note: defining standard, section 3.6: RFC 9293 defines how TCP closes a connection.
- `rfc-9112` §9.7
  > It initiates a connection to the server on the appropriate port and sends the TLS ClientHello to
  > begin the TLS handshake. When the TLS handshake has finished, the client may then initiate the
  > first HTTP request. All HTTP data MUST be sent as TLS "application data"
- Note: defining standard, section 9.7: RFC 9112 defines how HTTP/1.1 starts and runs over TLS.
- Note: TLS inside QUIC does not run on TCP; the lesson speaks of the ordinary case.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; SP 800-52r2 is the current revision (NIST plans a revision, not yet drafted); `microsoft-tls-protocol` is live; RFC 9293 is not obsoleted or updated; RFC 9112 is an Internet Standard; RFC 9931 updates it for protocol switching only.

### units[0].learn.facts[7] ("fact-inside") — ✅

Text: Here, encrypted: HTTPS: the browser’s HTTP, such as GET / and a 200 OK reply, sent as TLS application data on TCP port 443

- `rfc-9112` §9.7
  > It initiates a connection to the server on the appropriate port and sends the TLS ClientHello to
  > begin the TLS handshake. When the TLS handshake has finished, the client may then initiate the
  > first HTTP request. All HTTP data MUST be sent as TLS "application data"
- Note: defining standard, section 9.7: RFC 9112 defines how HTTP/1.1 starts and runs over TLS.
- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP over
  > TLS) is the default.
- Note: defining standard, section 4.2.2: RFC 9110 defines the https scheme and its default port.
- `rfc-9112` §3
  > A request-line begins with a method token, followed by a single space (SP), the request-target,
- Note: defining standard, section 3: RFC 9112 defines the request line.
- `rfc-9110` §15.3.1
  > The 200 (OK) status code indicates that the request has succeeded. … GET | the target resource
- Note: defining standard, section 15.3.1: RFC 9110 defines status code 200.
- `iana-ports` §Registry
  > https 443 tcp http protocol over TLS/SSL
- Note: defining standard, section Registry: the live registry assigns port 443.
- Note: GET / is the lesson’s example of a request line. HTTP/3 runs over QUIC instead of TCP, which is left out.
- Note: currency, checked 2026-12-25: RFC 9112 is an Internet Standard; RFC 9931 updates it for protocol switching only; RFC 9110 is not obsoleted or updated; the live registry, last updated 2026-12-24.

### units[0].learn.facts[8] ("fact-used") — ⚠️

Text: Used by: HTTPS, secure email, VPNs and many other apps

- `rfc-9325` §1
  > are used to protect data exchanged over a wide variety of application protocols, including HTTP
  > [RFC9112] [RFC9113], IMAP [RFC9051], Post Office Protocol (POP) [STD53], SIP [RFC3261], SMTP
  > [RFC5321], and the Extensible Messaging and Presence Protocol (XMPP)
- `rfc-9112` §9.7
  > It initiates a connection to the server on the appropriate port and sends the TLS ClientHello to
  > begin the TLS handshake. When the TLS handshake has finished, the client may then initiate the
  > first HTTP request. All HTTP data MUST be sent as TLS "application data"
- Note: defining standard, section 9.7: RFC 9112 defines how HTTP/1.1 starts and runs over TLS.
- `rfc-8314` §1
  > TLS version 1.2 or greater be used for all traffic between MUAs and Mail Submission Servers, and
  > also between MUAs and Mail Access Servers.
- Note: defining standard, section 1: RFC 8314 sets how mail apps use TLS.
- `nist-sp800-77r1` §8.2
  > The most common IPsec alternative is the SSL VPN. Although these are still called SSL VPNs, they
  > now use the TLS protocol rather than the older SSL protocol.
- `microsoft-ms-sstp` §1.3 Overview
  > When a client establishes an SSTP-based VPN connection, it first establishes a TCP connection to
  > the SSTP server over TCP port 443. SSL/TLS handshake occurs over this TCP connection.
- Note: HTTPS, secure email and VPNs are each confirmed by two independent cited sources. The statement is true, and a beginner would not be misled.
- Note: currency, checked 2026-12-25: RFC 9325 is not obsoleted; its updates (RFC 9852, RFC 10015) do not change this; RFC 9112 is an Internet Standard; RFC 9931 updates it for protocol switching only; RFC 8314 is not obsoleted; RFC 8997 updates it to ask for TLS 1.2 or later; SP 800-77r1 is the current revision; `microsoft-ms-sstp` is live.

What is wrong: Confirmation gap only. The words "and many other apps" rest on `rfc-9325` section 1 alone, which carries no defining marker; the other cited sections each speak of one use only (the web, mail or a VPN). The same claim under "why-2" also cites `nist-sp800-52r2` section 1, which states the wide use on its own. Citing it here would close it; no wording has to change.

### units[0].learn.facts[9] ("fact-sni") — ✅

Text: Name (SNI): the ClientHello names the site in plain text, so one server can hold certificates for many sites

- `rfc-9849` §1
  > The plaintext Server Name Indication (SNI) extension in ClientHello messages, which leaks the
  > target domain for a given connection, is perhaps the most sensitive information left unencrypted
  > in TLS 1.3.
- `nist-sp800-52r2` §E.3
  > the client still sends the server name indication (SNI) extension (see Section 3.4.1.2) to the
  > server in plain text.
- `rfc-6066` §3
  > It may be desirable for clients to provide this information to facilitate secure connections to
  > servers that host multiple 'virtual' servers at a single underlying network address. … MAY use
  > the information contained in the extension to guide its selection of an appropriate certificate
  > to return to the client,
- Note: defining standard, section 3: RFC 6066 defines the server_name extension.
- `rfc-9846` §4.5.1.2
  > The "server_name" [RFC6066] extension is used to guide certificate selection.
- Note: defining standard, section 4.5.1.2: defines how a TLS certificate is chosen and its type.
- Note: Encrypted ClientHello (RFC 9849) can hide the name where both ends support it; the ordinary case is meant.
- Note: currency, checked 2026-12-25: RFC 9849 is not obsoleted or updated; SP 800-52r2 is the current revision (NIST plans a revision, not yet drafted); RFC 6066 is not obsoleted; its updates leave the server_name extension as it is; RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[10] ("fact-kx") — ✅

Text: Key exchange: usually X25519, now widely paired with ML-KEM, a post-quantum method (together named X25519MLKEM768)

- `rfc-10024` §Abstract
  > This document defines three hybrid key agreement mechanisms for TLS 1.3 -- X25519MLKEM768,
  > SecP256r1MLKEM768, and SecP384r1MLKEM1024 -- that combine the post-quantum ML-KEM
- Note: defining standard, section Abstract: RFC 10024 defines the X25519MLKEM768 group for TLS 1.3.
- `rfc-10024` §2
  > The first group uses X25519 [RFC7748], is widely deployed, and often serves as the most
  > practical choice for a single PQ/T hybrid combiner [RFC9794] in TLS 1.3.
- Note: defining standard, section 2: RFC 10024 defines the hybrid group it describes here.
- `cloudflare-pqc-support` §Browsers
  > Default in Chrome 131+ … Default in Edge 131+ … Default in Firefox 132+ (Desktop), 145+
  > (Android) … Default in Safari 26+
- Note: X25519 is the usual curve in practice; the specification itself makes secp256r1 the mandatory one, which the word usually allows for.
- Note: currency, checked 2026-12-25: RFC 10024 is not obsoleted or updated; `cloudflare-pqc-support` is live.

### units[0].learn.facts[11] ("fact-fs") — ✅

Text: Forward secrecy: fresh key shares for every connection, so a private key stolen later can’t decrypt recorded traffic

- `rfc-9846` §4.3.8
  > Clients and Servers MUST NOT reuse a key share for multiple connections.
- Note: defining standard, section 4.3.8: defines the key_share extension.
- `rfc-9846` §F.1
  > is compromised after the handshake is complete, this does not compromise the security of the
  > session key … If fresh asymmetric keys are used for each connection, then the output keys are
  > forward secret.
- Note: defining standard, section F.1: states the properties the TLS handshake is designed to have.
- Note: A resumption that uses a pre-shared key alone has no forward secrecy; left out.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[12] ("fact-keys") — ✅

Text: Keys: derived from the shared secret with HKDF, separate for each direction

- `rfc-9846` §7.3
  > [sender]_write_key = HKDF-Expand-Label(Secret, "key", "", key_length) … [sender] denotes the
  > sending side.
- Note: defining standard, section 7.3: defines the traffic keys.
- `rfc-9846` §F.1.1
  > Key derivation in TLS 1.3 uses HKDF as defined in [RFC5869] and its two components, HKDF-Extract
  > and HKDF-Expand.
- `rfc-5869` §Abstract
  > This document specifies a simple Hashed Message Authentication Code (HMAC)-based key derivation
  > function (HKDF), which can be used as a building block in various protocols and applications.
- Note: defining standard, section Abstract: RFC 5869 defines HKDF; the TLS specification points to it.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 5869 is not obsoleted or updated.

### units[0].learn.facts[13] ("fact-checks") — ✅

Text: Certificate checks: the name matches, the dates are valid, the signatures lead back to a CA the browser trusts, and it hasn’t been revoked

- `rfc-9525` §6.3
  > This section describes how the client must determine if the presented DNS name matches the
  > reference DNS name. … Each label MUST match in order for the names to be considered a match,
- Note: defining standard, section 6.3: RFC 9525 defines name matching for TLS certificates.
- `rfc-5280` §6.1.3
  > The signature on the certificate can be verified … The certificate validity period includes the
  > current time. … At the current time, the certificate is not revoked.
- Note: defining standard, section 6.1.3: RFC 5280 defines the per-certificate checks.
- `rfc-5280` §6.1
  > certificate 1 is issued by the trust anchor; … the certificate was valid at the time in
  > question.
- Note: defining standard, section 6.1: RFC 5280 defines path validation.
- `rfc-9846` §C.2
  > certificates should always be verified to ensure proper signing by a trusted certificate
  > authority (CA).
- `nist-sp800-52r2` §4.2.2
  > The client shall perform revocation checking of the server certificate.
- Note: Revocation checking is the standards’ rule; how strictly a browser does it varies, and it is skipped for some short-lived certificates (RFC 9608).
- Note: currency, checked 2026-12-25: RFC 9525 is not obsoleted or updated; RFC 5280 is not obsoleted; its nine updates do not change this; RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; SP 800-52r2 is the current revision (NIST plans a revision, not yet drafted).

### units[0].learn.facts[14] ("fact-chain") — ✅

Text: Chain: the site’s certificate is signed by an intermediate, which is signed by a root certificate the browser or system already trusts

- `rfc-5280` §3.2
  > may be needed, comprising a certificate of the public key owner (the end entity) signed by one
  > CA, and zero or more additional certificates of CAs signed by other CAs. Such chains, called
  > certification paths, are required because a public key user is only initialized with a limited
  > number of assured CA public keys.
- `rfc-5280` §6.1
  > certificate 1 is issued by the trust anchor; … the certificate was valid at the time in
  > question.
- `google-chrome-secure` §Resolve security and connection issues
  > The Chrome Root Program lists the root certificates trusted by Chrome to authenticate HTTPS
  > sites. … Chrome will add custom root certificates from the certificates used by your computer's
  > operating system.
- `rfc-9846` §4.5.1
  > Each following certificate SHOULD directly certify the one immediately preceding it. Because
  > certificate validation requires that trust anchors be distributed independently,
- Note: defining standard, section 4.5.1: defines the Certificate message.
- Note: One intermediate is the ordinary case; the standard allows none or several.
- Note: currency, checked 2026-12-25: RFC 5280 is not obsoleted; its nine updates do not change this; `google-chrome-secure` is live; RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[15] ("fact-certverify") — ✅

Text: CertificateVerify: the server’s signature over the whole handshake with its certificate’s private key (such as ecdsa_secp256r1_sha256), proving the certificate is its own

- `rfc-9846` §4.5.2
  > This message is used to provide explicit proof that an endpoint possesses the private key
  > corresponding to its certificate. The CertificateVerify message also provides integrity for the
  > handshake up to this point.
- Note: defining standard, section 4.5.2: defines the CertificateVerify message.
- `rfc-9846` §4.3.3
  > applies to signatures in CertificateVerify messages. … ECDSA algorithms */
  > ecdsa_secp256r1_sha256(0x0403),
- Note: defining standard, section 4.3.3: defines the signature scheme names.
- Note: The signature covers the handshake up to that message.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[16] ("fact-rtt") — ✅

Text: Round trips: one for a TLS 1.3 handshake; TLS 1.2 took two

- `rfc-9846` §2.3
  > As shown in Figure 4, the 0-RTT data is just added to the 1-RTT handshake in the first flight.
- Note: defining standard, section 2.3: the TLS specification defines the 1-RTT and 0-RTT flows.
- `microsoft-sql-tls-1-3` §Differences between TLS 1.2 and TLS 1.3
  > TLS 1.3 reduces the number of round trips from two to one during the handshake phase,
- `paloalto-tls-handshake` §TLS Handshake FAQs
  > A standard TLS 1.2 handshake takes approximately two round trips between the client and server,
  > while TLS 1.3 reduces this to one.
- Note: A retry after a wrong guess and 0-RTT resumption are taught elsewhere in the lesson.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; `microsoft-sql-tls-1-3` is live; `paloalto-tls-handshake` is live.

### units[0].learn.facts[17] ("fact-records") — ✅

Text: Records: each up to 16 KB, encrypted and checked with AEAD (AES-128-GCM, AES-256-GCM or ChaCha20-Poly1305) and numbered, so none can be replayed or reordered; one altered on the way ends the connection

- `rfc-9846` §5.1
  > The record layer fragments information blocks into TLSPlaintext records carrying data in chunks
  > of 2^14 bytes or less.
- Note: defining standard, section 5.1: defines the TLS record and its size limit.
- `rfc-9846` §5.2
  > all ciphers are modeled as "Authenticated Encryption with Associated Data" (AEAD) [RFC5116].
  > AEAD functions provide a unified encryption and authentication operation … If the decryption
  > fails, the receiver MUST terminate the connection with a "bad_record_mac" alert.
- Note: defining standard, section 5.2: defines how records are protected.
- `rfc-9846` §5.3
  > A 64-bit sequence number is maintained separately for reading and writing records. The
  > appropriate sequence number is incremented by one after reading or writing each record.
- Note: defining standard, section 5.3: defines the record sequence number and nonce.
- `rfc-9846` §9.1
  > A TLS-compliant application MUST implement the TLS_AES_128_GCM_SHA256 [GCM] cipher suite and
  > SHOULD implement the TLS_AES_256_GCM_SHA384 [GCM] and TLS_CHACHA20_POLY1305_SHA256 [RFC8439]
  > cipher suites
- Note: defining standard, section 9.1: defines which suites an implementation has to have.
- `rfc-9846` §F.2
  > An attacker should not be able to cause the receiver to accept a record which it has already
  > accepted or cause the receiver to accept record N+1 without having first processed record N. …
  > records which are delivered out of order result in AEAD deprotection failures.
- Note: defining standard, section F.2: states the guarantees of the record layer.
- `rfc-5116` §5.1
  > The AEAD_AES_128_GCM authenticated encryption algorithm works as specified in [GCM], using
  > AES-128 as the block cipher,
- Note: defining standard, section 5.1: RFC 5116 defines AES-128-GCM as an AEAD algorithm.
- Note: The two AES-CCM suites are left out of the list. The limit counts the data in a record, before the few bytes that encryption adds.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 5116 is not obsoleted or updated.

### units[0].learn.facts[18] ("fact-0rtt") — ✅

Text: 0-RTT: a resumed connection may send data in its first message, but that data can be replayed

- `rfc-9846` §2.3
  > TLS 1.3 allows clients to send data on the first flight ("early data"). … There are no
  > guarantees of non-replay between connections.
- Note: defining standard, section 2.3: the TLS specification defines the 1-RTT and 0-RTT flows.
- `rfc-9846` §2.2
  > PSKs can also be established in a previous connection and then used to establish a new
  > connection ("session resumption" or "resuming" with a PSK).
- Note: defining standard, section 2.2: the TLS specification defines resumption.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[19] ("fact-trunc") — ✅

Text: close_notify: each side says it has finished sending, so a cut-off connection can’t pass for a complete one (a truncation attack); other alerts report errors

- `rfc-9846` §6.1
  > The client and the server must share knowledge that the connection is ending in order to avoid a
  > truncation attack. … This alert notifies the recipient that the sender will not send any more
  > messages on this connection. … If a transport-level close is received prior to a "close_notify",
  > the receiver cannot know that all the data that was sent has been received.
- Note: defining standard, section 6.1: defines close_notify.
- `rfc-9846` §6
  > Error alerts indicate abortive closure of the connection
- Note: defining standard, section 6: defines the alert protocol.
- `rfc-6176` §2
  > A man-in-the-middle can easily insert a TCP FIN to close the session, and the peer is unable to
  > determine whether or not it was a legitimate end of the session.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 6176 is not obsoleted; RFC 8996 updates it in the same direction.

### units[0].learn.facts[20] ("fact-stands") — ✅

Text: Stands for: Transport Layer Security; SSL (Secure Sockets Layer) is its old name

- `rfc-9846` §Abstract
  > This document specifies version 1.3 of the Transport Layer Security (TLS) protocol. TLS allows
  > client/server applications to communicate over the Internet in a way that is designed to prevent
  > eavesdropping, tampering, and message forgery.
- Note: defining standard, section Abstract: RFC 9846 is the document that specifies TLS 1.3 itself.
- `nist-sp800-77r1` §8.2
  > Although these are still called SSL VPNs, they now use the TLS protocol rather than the older
  > SSL protocol.
- `microsoft-app-service-certificates` §Add and manage TLS/SSL certificates in Azure App Service
  > The certificates are currently called Transport Layer Security (TLS) certificates. They were
  > previously known as Secure Sockets Layer (SSL) certificates.
- `paloalto-tls-certificate` §TLS vs SSL Certificates
  > While the term "SSL certificate" is still widely used in marketing, the SSL (Secure Sockets
  > Layer) protocol is technically obsolete.
- `nist-sp800-52r2` §1.1
  > The Secure Sockets Layer (SSL) protocol was designed by the Netscape Corporation … While TLS 1.0
  > is based on SSL 3.0, and the differences between them are not dramatic,
- Note: SSL was, more exactly, the earlier protocol that TLS was built from and renamed after; as a beginner’s line, old name holds, and the lesson lists the SSL versions as separate and retired.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; SP 800-77r1 is the current revision; `microsoft-app-service-certificates` is live; `paloalto-tls-certificate` is live; SP 800-52r2 is the current revision (NIST plans a revision, not yet drafted).

### units[0].learn.facts[21] ("fact-purpose") — ✅

Text: Purpose: a secure channel between two ends: encrypted, unchanged on the way, with the server’s identity checked

- `rfc-9846` §1
  > The primary goal of TLS is to provide a secure channel between two communicating peers; the only
  > requirement from the underlying transport is a reliable, in-order data stream. … The server side
  > of the channel is always authenticated; … Data sent over the channel after establishment is only
  > visible to the endpoints. … Data sent over the channel after establishment cannot be modified by
  > attackers without detection.
- Note: defining standard, section 1: the TLS specification sets out the properties the protocol gives.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[22] ("fact-hello") — ✅

Text: ClientHello carries: the TLS versions the browser speaks, its cipher suites, a random number, and a key share made fresh for this connection, for the method it guesses the server will pick; a wrong guess costs a HelloRetryRequest and another round trip

- `rfc-9846` §2
  > which contains a random nonce (ClientHello.random); its offered protocol versions; a list of
  > symmetric cipher/hash pairs;
- Note: defining standard, section 2: the TLS specification defines the handshake and its message order.
- `rfc-9846` §4.3.8
  > though saving the round trip of HelloRetryRequest. … Clients and Servers MUST NOT reuse a key
  > share for multiple connections.
- Note: defining standard, section 4.3.8: defines the key_share extension.
- `rfc-9846` §4.2.1
  > If the server selects an asymmetric key exchange group and the client did not offer a compatible
  > "key_share" extension in the initial ClientHello, the server MUST respond with a
  > HelloRetryRequest (Section 4.2.4) message.
- Note: defining standard, section 4.2.1: defines how the two sides negotiate.
- Note: A client may send shares for more than one method; the ordinary single guess is described.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[23] ("fact-secret") — ✅

Text: Shared secret: each side sends the public half of a new key and keeps the other half; combining its secret half with the other’s public half gives both the same secret, which never crosses the network, and nobody watching can work it out

- `rfc-7748` §6.1
  > Using their generated values and the received input, Alice computes X25519(a, K_B) and Bob
  > computes X25519(b, K_A). Both now share K = X25519(a, X25519(b, 9)) = X25519(b, X25519(a, 9)) as
  > a shared secret.
- `rfc-9846` §7.4.2
  > The ECDH shared secret is the result of applying the ECDH scalar multiplication function to the
  > secret key (into scalar input) and the peer's public key (into u-coordinate point input).
- Note: defining standard, section 7.4.2: defines the elliptic-curve shared secret in TLS.
- `rfc-9846` §4.3.8
  > In the ClientHello message, the "extension_data" field of this extension contains a
  > "KeyShareClientHello" value: … server_share: A single KeyShareEntry value that is in the same
  > group as one of the client's shares.
- Note: defining standard, section 4.3.8: defines the key_share extension.
- `rfc-9846` §F.1
  > The shared session keys should be known only to the communicating parties and not to the
  > attacker
- Note: defining standard, section F.1: states the properties the TLS handshake is designed to have.
- Note: This is how X25519 works. In the hybrid, the ML-KEM part works a little differently (the server sends back a secret locked with the browser’s public key), which is left out.
- Note: currency, checked 2026-12-25: RFC 7748 is not obsoleted or updated; RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[24] ("fact-why-cert") — ✅

Text: Why a certificate: the key exchange alone doesn’t show who is on the other end: without a checked certificate, an impostor in the middle could do the same key exchange

- `rfc-9846` §C.5
  > Using a public key contained in a certificate but without validation of the certificate chain or
  > any of its contents. Either technique used alone is vulnerable to man-in-the-middle attacks and
  > therefore unsafe for general use.
- Note: defining standard, section C.5: sets the rule on TLS without server authentication.
- `microsoft-app-service-certificates` §Frequently asked questions
  > X25519MLKEM768 combines classical and post-quantum key exchange to establish TLS keys. The
  > certificate authenticates your app through a separate part of the TLS handshake.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; `microsoft-app-service-certificates` is live.

### units[0].learn.facts[25] ("fact-sent") — ✅

Text: Certificate message: the server sends its own certificate first, then the one that signed it (here the intermediate’s); the root, which the browser already holds, can be left out

- `rfc-9846` §4.5.1
  > The sender's certificate MUST come in the first CertificateEntry in the list. Each following
  > certificate SHOULD directly certify the one immediately preceding it. Because certificate
  > validation requires that trust anchors be distributed independently, a certificate that
  > specifies a trust anchor MAY be omitted from the chain,
- Note: defining standard, section 4.5.1: defines the Certificate message.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].learn.facts[26] ("fact-finished") — ✅

Text: Finished: a code (an HMAC) over every handshake message so far, made with a key from the handshake; each side checks the other’s, and if it doesn’t match, the connection ends

- `rfc-9846` §2
  > A MAC (Message Authentication Code) over the entire handshake.
- Note: defining standard, section 2: the TLS specification defines the handshake and its message order.
- `rfc-9846` §4.5
  > using a MAC key derived from the Base Key.
- Note: defining standard, section 4.5: defines the authentication messages.
- `rfc-9846` §4.5.3
  > Recipients of Finished messages MUST verify that the contents are correct and if incorrect MUST
  > terminate the connection with a "decrypt_error" alert. … HMAC(finished_key,
  > Transcript-Hash(Handshake Context, Certificate*, CertificateVerify*))
- Note: defining standard, section 4.5.3: defines the Finished message.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].practice[0].options[0] (question "same-secret") — ✅

Text: Option: The server sends it, protected by a password. Feedback: Not quite. The key itself never crosses the network. (answer: no)

- `rfc-9846` §F.1
  > The shared session keys should be known only to the communicating parties and not to the
  > attacker
- Note: defining standard, section F.1: states the properties the TLS handshake is designed to have.
- `rfc-7748` §6.1
  > Using their generated values and the received input, Alice computes X25519(a, K_B) and Bob
  > computes X25519(b, K_A). Both now share K = X25519(a, X25519(b, 9)) = X25519(b, X25519(a, 9)) as
  > a shared secret.
- Note: The wrong answer is marked wrong, correctly.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; RFC 7748 is not obsoleted or updated.

### units[0].practice[0].options[1] (question "same-secret") — ✅

Text: Option: Each sends a public half, and combining the halves gives both the same secret. Feedback: Right. That’s the key exchange, and nobody watching can work the secret out. (answer: yes)

- `rfc-7748` §6.1
  > Using their generated values and the received input, Alice computes X25519(a, K_B) and Bob
  > computes X25519(b, K_A). Both now share K = X25519(a, X25519(b, 9)) = X25519(b, X25519(a, 9)) as
  > a shared secret.
- `rfc-9846` §F.1
  > The shared session keys should be known only to the communicating parties and not to the
  > attacker
- Note: defining standard, section F.1: states the properties the TLS handshake is designed to have.
- `rfc-9846` §2
  > The server processes the ClientHello and determines the appropriate cryptographic parameters for
  > the connection. It then responds with its own ServerHello (Section 4.2.3), which indicates the
  > negotiated connection parameters. The combination of the ClientHello and the ServerHello
  > determines the shared keys.
- Note: defining standard, section 2: the TLS specification defines the handshake and its message order.
- Note: Marked as the answer, correctly. The mathematics is that of X25519.
- Note: currency, checked 2026-12-25: RFC 7748 is not obsoleted or updated; RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].practice[0].options[2] (question "same-secret") — ✅

Text: Option: It’s inside the certificate. Feedback: Not quite. The certificate proves who the server is. The key comes from the key exchange. (answer: no)

- `microsoft-app-service-certificates` §Frequently asked questions
  > X25519MLKEM768 combines classical and post-quantum key exchange to establish TLS keys. The
  > certificate authenticates your app through a separate part of the TLS handshake.
- `rfc-9846` §2
  > The server processes the ClientHello and determines the appropriate cryptographic parameters for
  > the connection. It then responds with its own ServerHello (Section 4.2.3), which indicates the
  > negotiated connection parameters. The combination of the ClientHello and the ServerHello
  > determines the shared keys.
- Note: defining standard, section 2: the TLS specification defines the handshake and its message order.
- Note: The wrong answer is marked wrong, correctly.
- Note: currency, checked 2026-12-25: `microsoft-app-service-certificates` is live; RFC 9846 (July 2026) is current, with nothing obsoleting or updating it.

### units[0].practice[1].options[0] (question "certificate-proves") — ✅

Text: Option: That the key really belongs to techconcepts.app. Feedback: Yes. A trusted CA vouches for the name and the key. (answer: yes)

- `rfc-5280` §3.1
  > This confidence is obtained through the use of public key certificates, which are data
  > structures that bind public key values to subjects. The binding is asserted by having a trusted
  > CA digitally sign each certificate.
- Note: defining standard, section 3.1: RFC 5280 defines the Internet profile of the X.509 certificate.
- Note: Marked as the answer, correctly.
- Note: currency, checked 2026-12-25: RFC 5280 is not obsoleted; its nine updates do not change this.

### units[0].practice[1].options[1] (question "certificate-proves") — ✅

Text: Option: That the site has no viruses. Feedback: Not quite. A certificate says nothing about what’s on the site, only who it is. (answer: no)

- `rfc-5280` §3.1
  > This confidence is obtained through the use of public key certificates, which are data
  > structures that bind public key values to subjects. The binding is asserted by having a trusted
  > CA digitally sign each certificate.
- Note: defining standard, section 3.1: RFC 5280 defines the Internet profile of the X.509 certificate.
- `microsoft-edge-secure` §Verify the connection icon in the address bar
  > However, even websites with valid certificates may have a poor reputation, so always check the
  > URL in the address bar
- Note: The wrong answer is marked wrong, correctly.
- Note: currency, checked 2026-12-25: RFC 5280 is not obsoleted; its nine updates do not change this; `microsoft-edge-secure` is live.

### units[0].practice[1].options[2] (question "certificate-proves") — ✅

Text: Option: That the connection is encrypted. Feedback: Not quite. The keys from the key exchange do the encrypting. The certificate proves identity. (answer: no)

- `rfc-9846` §1
  > The record protocol divides traffic up into a series of records, each of which is independently
  > protected using the traffic keys.
- Note: defining standard, section 1: the TLS specification sets out the properties the protocol gives.
- `microsoft-app-service-certificates` §Frequently asked questions
  > X25519MLKEM768 combines classical and post-quantum key exchange to establish TLS keys. The
  > certificate authenticates your app through a separate part of the TLS handshake.
- Note: The wrong answer is marked wrong, correctly.
- Note: currency, checked 2026-12-25: RFC 9846 (July 2026) is current, with nothing obsoleting or updating it; `microsoft-app-service-certificates` is live.

## Traced and unbacked items

Each was read against the words of the Learn parts on its `Traces:` line, or, for the title, the unit name and the prompts, against all the cited parts. The addresses (192.168.1.100, 198.51.100.7), ports, times and sizes in the walkthrough are example data.

- title: ✅
- units[0].name: ✅
- backing (the lesson's subtitle and summary): ✅
- units[0].backing (the unit's full name and purpose): ✅
- units[0].scene.backing (the scene): ✅
- units[0].overview.hookBacking (the Overview hook): ✅
- units[0].overview.backing (the Overview description): ✅
- units[0].overview.facts[0] (Overview fact "Used by"): ✅
- units[0].overview.facts[1] (Overview fact "Current version"): ✅
- units[0].overview.facts[2] (Overview fact "SSL"): ✅
- units[0].overview.facts[3] (Overview fact "Proves identity with"): ✅
- units[0].overview.facts[4] (Overview fact "Sits"): ✅
- units[0].overview.facts[5] (Overview fact "This example"): ✅
- units[0].steps[0] (step "clienthello"): ✅
- units[0].steps[0].facts[0] (step "clienthello", fact "Versions"): ✅
- units[0].steps[0].facts[1] (step "clienthello", fact "Cipher suites"): ✅
- units[0].steps[0].facts[2] (step "clienthello", fact "Name (SNI)"): ✅
- units[0].steps[0].facts[3] (step "clienthello", fact "Key share"): ✅
- units[0].steps[0].events[0] (event "m1"): ✅
- units[0].steps[0].events[1] (event "handshake-1"): ✅
- units[0].steps[1] (step "serverhello"): ✅
- units[0].steps[1].facts[0] (step "serverhello", fact "Version"): ✅
- units[0].steps[1].facts[1] (step "serverhello", fact "Cipher suite"): ✅
- units[0].steps[1].facts[2] (step "serverhello", fact "Key exchange"): ✅
- units[0].steps[1].facts[3] (step "serverhello", fact "Forward secrecy"): ✅
- units[0].steps[1].events[0] (event "m2"): ✅
- units[0].steps[1].events[1] (event "handshake-2"): ✅
- units[0].steps[1].events[2] (event "handshake-3"): ✅
- units[0].steps[1].events[3] (event "handshake-4"): ✅
- units[0].steps[2] (step "certificate-verification"): ✅
- units[0].steps[2].facts[0] (step "certificate-verification", fact "Certificate for"): ✅
- units[0].steps[2].facts[1] (step "certificate-verification", fact "Signed by"): ✅
- units[0].steps[2].facts[2] (step "certificate-verification", fact "Checks"): ✅
- units[0].steps[2].facts[3] (step "certificate-verification", fact "Proof of the key"): ✅
- units[0].steps[2].events[0] (event "m3"): ✅
- units[0].steps[2].events[1] (event "handshake-5"): ✅
- units[0].steps[2].events[2] (event "handshake-6"): ✅
- units[0].steps[2].events[3] (event "m4"): ✅
- units[0].steps[2].events[4] (event "handshake-7"): ✅
- units[0].steps[3] (step "handshake-finished"): ✅
- units[0].steps[3].facts[0] (step "handshake-finished", fact "Server sends"): ✅
- units[0].steps[3].facts[1] (step "handshake-finished", fact "Browser sends"): ✅
- units[0].steps[3].facts[2] (step "handshake-finished", fact "Proves"): ✅
- units[0].steps[3].facts[3] (step "handshake-finished", fact "Round trips"): ✅
- units[0].steps[3].events[0] (event "m5"): ✅
- units[0].steps[3].events[1] (event "m6"): ✅
- units[0].steps[3].events[2] (event "handshake-8"): ✅
- units[0].steps[4] (step "encrypted-application-data"): ✅
- units[0].steps[4].facts[0] (step "encrypted-application-data", fact "Record type"): ✅
- units[0].steps[4].facts[1] (step "encrypted-application-data", fact "Cipher"): ✅
- units[0].steps[4].facts[2] (step "encrypted-application-data", fact "Each record"): ✅
- units[0].steps[4].facts[3] (step "encrypted-application-data", fact "Changed on the way?"): ✅
- units[0].steps[4].events[0] (event "m7"): ✅
- units[0].steps[4].events[1] (event "m8"): ✅
- units[0].steps[5] (step "close-notify"): ✅
- units[0].steps[5].facts[0] (step "close-notify", fact "Alert"): ✅
- units[0].steps[5].facts[1] (step "close-notify", fact "Sent"): ✅
- units[0].steps[5].facts[2] (step "close-notify", fact "Stops"): ✅
- units[0].steps[5].facts[3] (step "close-notify", fact "Then"): ✅
- units[0].steps[5].events[0] (event "m9"): ✅
- units[0].steps[5].events[1] (event "m10"): ✅
- units[0].practice[0].prompt (question "same-secret"): ✅
- units[0].practice[1].prompt (question "certificate-proves"): ✅

Remarks on items that pass:

- Step "serverhello", narrative: it links the two facts of "fact-secret" with "so". The mathematics is the other half of the reason; the sentence before it gives that half, so it is a simplification and not a wrong cause.
- Step "close-notify", narrative: "encrypted like everything else" is about this stage of the connection; the two hello messages came earlier, in the clear, as the lesson says.
- Step "certificate-verification", events: "a CA the laptop trusts" shortens the chain, in which an intermediate signs and a trusted root stands behind it.

## Sources

- `cloudflare-client-certificates`: current. The publisher’s own page, live, and describes a current product or practice. Checked 2026-12-25.
- `cloudflare-pqc-support`: current. The publisher’s own page, live, and describes a current product or practice. Checked 2026-12-25.
- `cloudflare-tls`: current. The site refused a command-line read (403), so the page was read in the built-in browser; live, and describes current practice. Checked 2026-12-25.
- `google-chrome-secure`: current. Live. The cited section is on the page’s Computer version, which is what a desktop browser opens; that version was saved. The Android version has no such section. Checked 2026-12-25.
- `iana-ports`: current. Live registry, last updated 2026-12-24. Checked 2026-12-25.
- `microsoft-app-service-certificates`: current. The publisher’s own page, live, and describes a current product or practice. Checked 2026-12-25.
- `microsoft-edge-secure`: current. The publisher’s own page, live, and describes a current product or practice. Checked 2026-12-25.
- `microsoft-ms-sstp`: current. The publisher’s own page, live, and describes a current product or practice. Checked 2026-12-25.
- `microsoft-sql-tls-1-3`: current. The publisher’s own page, live, and describes a current product or practice. Checked 2026-12-25.
- `microsoft-tls-protocol`: current. The publisher’s own page, live, and describes a current product or practice. Checked 2026-12-25.
- `nist-sp800-52r2`: current. CSRC lists it as final and not withdrawn. A planning note of 2026-11-19 says it will be revised; no draft of a third revision is out. Checked 2026-12-25.
- `nist-sp800-77r1`: current. CSRC lists it as final, not withdrawn or superseded. Checked 2026-12-25.
- `paloalto-tls-certificate`: current. The publisher’s own page, live, and describes a current product or practice. Checked 2026-12-25.
- `paloalto-tls-handshake`: current. The publisher’s own page, live, and describes a current product or practice. Checked 2026-12-25.
- `rfc-10024`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-5116`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-5280`: current. Not obsoleted. Updated by RFC 6818, 8398, 8399, 9549, 9598, 9608, 9618, 9925 and 10007; the abstracts of the relevant ones were read. RFC 9608 lets a certificate opt out of revocation checking; the ordinary case stands. Checked 2026-12-25.
- `rfc-5869`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-6066`: current. Not obsoleted. Updated by RFC 8446, 8449, 9325 and 9846; the server_name extension stands. Checked 2026-12-25.
- `rfc-6176`: current. Not obsoleted; updated by RFC 8996. Checked 2026-12-25.
- `rfc-6797`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-7568`: current. Not obsoleted; updated by RFC 8996. Checked 2026-12-25.
- `rfc-7748`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-8314`: current. Not obsoleted; updated by RFC 8997. Checked 2026-12-25.
- `rfc-8996`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-9001`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-9110`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-9112`: current. STD 99, not obsoleted; updated by RFC 9931, which does not touch the claims. Checked 2026-12-25.
- `rfc-9162`: current. Not obsoleted. Experimental; it is the document that replaced RFC 6962. Checked 2026-12-25.
- `rfc-9293`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-9325`: current. BCP 195, not obsoleted. Updated by RFC 9852 (new protocols need TLS 1.3) and RFC 10015 (old key exchanges in TLS 1.2); the claims hold. Checked 2026-12-25.
- `rfc-9525`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-9846`: current. RFC Editor index: Proposed Standard, July 2026; obsoletes RFC 8446; not obsoleted or updated. Checked 2026-12-25.
- `rfc-9849`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-9852`: current. RFC Editor index: not obsoleted, not updated. Checked 2026-12-25.

## Limit overrides

None.
