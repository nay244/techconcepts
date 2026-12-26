```json fact-check
{
  "slug": "what-is-smtp",
  "hash": "54cb9ffe9a6d38be91a36d89dfdbd6074a58b99f316c8ee1f1f3e338fbc1f41f",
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
    "units[0].overview.facts[1] (Overview fact \"Ports\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Replies\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Finds the next server with\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "✅",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "✅",
    "units[0].steps[0] (step \"tcp-and-tls-handshake\")": "✅",
    "units[0].steps[0].facts[0] (step \"tcp-and-tls-handshake\", fact \"To\")": "✅",
    "units[0].steps[0].facts[1] (step \"tcp-and-tls-handshake\", fact \"Port\")": "✅",
    "units[0].steps[0].facts[2] (step \"tcp-and-tls-handshake\", fact \"Messages\")": "✅",
    "units[0].steps[0].facts[3] (step \"tcp-and-tls-handshake\", fact \"Why encrypted\")": "✅",
    "units[0].steps[0].events[0] (event \"m1\")": "✅",
    "units[0].steps[0].events[1] (event \"m2\")": "✅",
    "units[0].steps[0].events[2] (event \"m3\")": "✅",
    "units[0].steps[0].events[3] (event \"m4\")": "✅",
    "units[0].steps[0].events[4] (event \"m5\")": "✅",
    "units[0].steps[1] (step \"ehlo-and-authentication\")": "✅",
    "units[0].steps[1].facts[0] (step \"ehlo-and-authentication\", fact \"Greeting\")": "✅",
    "units[0].steps[1].facts[1] (step \"ehlo-and-authentication\", fact \"Extended hello\")": "⚠️",
    "units[0].steps[1].facts[2] (step \"ehlo-and-authentication\", fact \"Log in\")": "✅",
    "units[0].steps[1].facts[3] (step \"ehlo-and-authentication\", fact \"Codes\")": "✅",
    "units[0].steps[1].events[0] (event \"m6\")": "✅",
    "units[0].steps[1].events[1] (event \"m7\")": "✅",
    "units[0].steps[1].events[2] (event \"m8\")": "✅",
    "units[0].steps[1].events[3] (event \"m9\")": "✅",
    "units[0].steps[1].events[4] (event \"m10\")": "✅",
    "units[0].steps[2] (step \"message-submission\")": "✅",
    "units[0].steps[2].facts[0] (step \"message-submission\", fact \"Envelope\")": "✅",
    "units[0].steps[2].facts[1] (step \"message-submission\", fact \"Message\")": "✅",
    "units[0].steps[2].facts[2] (step \"message-submission\", fact \"Ends with\")": "✅",
    "units[0].steps[2].facts[3] (step \"message-submission\", fact \"Result\")": "✅",
    "units[0].steps[2].events[0] (event \"m11\")": "✅",
    "units[0].steps[2].events[1] (event \"m12\")": "✅",
    "units[0].steps[2].events[2] (event \"m13\")": "✅",
    "units[0].steps[2].events[3] (event \"m14\")": "✅",
    "units[0].steps[2].events[4] (event \"m15\")": "✅",
    "units[0].steps[2].events[5] (event \"m16\")": "✅",
    "units[0].steps[2].events[6] (event \"m17\")": "✅",
    "units[0].steps[2].events[7] (event \"m18\")": "✅",
    "units[0].steps[2].events[8] (event \"trip-1\")": "✅",
    "units[0].steps[3] (step \"mx-lookup\")": "✅",
    "units[0].steps[3].facts[0] (step \"mx-lookup\", fact \"Question\")": "✅",
    "units[0].steps[3].facts[1] (step \"mx-lookup\", fact \"Answer\")": "✅",
    "units[0].steps[3].facts[2] (step \"mx-lookup\", fact \"Its address\")": "✅",
    "units[0].steps[3].facts[3] (step \"mx-lookup\", fact \"No MX?\")": "✅",
    "units[0].steps[3].events[0] (event \"m19\")": "✅",
    "units[0].steps[3].events[1] (event \"m20\")": "✅",
    "units[0].steps[3].events[2] (event \"trip-2\")": "✅",
    "units[0].steps[4] (step \"server-relay-and-starttls\")": "✅",
    "units[0].steps[4].facts[0] (step \"server-relay-and-starttls\", fact \"To\")": "✅",
    "units[0].steps[4].facts[1] (step \"server-relay-and-starttls\", fact \"Port\")": "✅",
    "units[0].steps[4].facts[2] (step \"server-relay-and-starttls\", fact \"Encryption\")": "✅",
    "units[0].steps[4].facts[3] (step \"server-relay-and-starttls\", fact \"No login\")": "✅",
    "units[0].steps[4].events[0] (event \"m21\")": "✅",
    "units[0].steps[4].events[1] (event \"m22\")": "✅",
    "units[0].steps[4].events[2] (event \"m23\")": "✅",
    "units[0].steps[4].events[3] (event \"m24\")": "✅",
    "units[0].steps[4].events[4] (event \"m25\")": "✅",
    "units[0].steps[4].events[5] (event \"m26\")": "✅",
    "units[0].steps[4].events[6] (event \"m27\")": "✅",
    "units[0].steps[4].events[7] (event \"m28\")": "✅",
    "units[0].steps[4].events[8] (event \"m29\")": "✅",
    "units[0].steps[4].events[9] (event \"m30\")": "✅",
    "units[0].steps[5] (step \"message-delivery\")": "✅",
    "units[0].steps[5].facts[0] (step \"message-delivery\", fact \"Sent together\")": "✅",
    "units[0].steps[5].facts[1] (step \"message-delivery\", fact \"Replies\")": "✅",
    "units[0].steps[5].facts[2] (step \"message-delivery\", fact \"Result\")": "⚠️",
    "units[0].steps[5].facts[3] (step \"message-delivery\", fact \"Collected later by\")": "✅",
    "units[0].steps[5].events[0] (event \"m31\")": "✅",
    "units[0].steps[5].events[1] (event \"m32\")": "✅",
    "units[0].steps[5].events[2] (event \"m33\")": "✅",
    "units[0].steps[5].events[3] (event \"m34\")": "⚠️",
    "units[0].steps[5].events[4] (event \"trip-3\")": "✅",
    "units[0].steps[0].deep[0] (step \"tcp-and-tls-handshake\", Go deeper)": "✅",
    "units[0].steps[0].deep[1] (step \"tcp-and-tls-handshake\", Go deeper)": "✅",
    "units[0].steps[0].deep[2] (step \"tcp-and-tls-handshake\", Go deeper)": "✅",
    "units[0].steps[0].deep[3] (step \"tcp-and-tls-handshake\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"ehlo-and-authentication\", Go deeper)": "✅",
    "units[0].steps[1].deep[1] (step \"ehlo-and-authentication\", Go deeper)": "✅",
    "units[0].steps[1].deep[2] (step \"ehlo-and-authentication\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"message-submission\", Go deeper)": "✅",
    "units[0].steps[2].deep[1] (step \"message-submission\", Go deeper)": "✅",
    "units[0].steps[2].deep[2] (step \"message-submission\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"mx-lookup\", Go deeper)": "✅",
    "units[0].steps[3].deep[1] (step \"mx-lookup\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"server-relay-and-starttls\", Go deeper)": "✅",
    "units[0].steps[4].deep[1] (step \"server-relay-and-starttls\", Go deeper)": "✅",
    "units[0].steps[4].deep[2] (step \"server-relay-and-starttls\", Go deeper)": "✅",
    "units[0].steps[4].deep[3] (step \"server-relay-and-starttls\", Go deeper)": "✅",
    "units[0].steps[5].deep[0] (step \"message-delivery\", Go deeper)": "✅",
    "units[0].steps[5].deep[1] (step \"message-delivery\", Go deeper)": "✅",
    "units[0].steps[5].deep[2] (step \"message-delivery\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-outgoing\")": "✅",
    "units[0].learn.terms[1] (\"term-ehlo\")": "✅",
    "units[0].learn.terms[2] (\"term-auth\")": "✅",
    "units[0].learn.terms[3] (\"term-envelope\")": "✅",
    "units[0].learn.terms[4] (\"term-data\")": "✅",
    "units[0].learn.terms[5] (\"term-reply\")": "✅",
    "units[0].learn.terms[6] (\"term-mx\")": "✅",
    "units[0].learn.terms[7] (\"term-starttls\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.why[2] (\"why-3\")": "✅",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-codes\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-ports\")": "✅",
    "units[0].learn.facts[1] (\"fact-commands\")": "✅",
    "units[0].learn.facts[2] (\"fact-codes\")": "✅",
    "units[0].learn.facts[3] (\"fact-checks\")": "✅",
    "units[0].learn.facts[4] (\"fact-greeting\")": "✅",
    "units[0].learn.facts[5] (\"fact-content\")": "✅",
    "units[0].learn.facts[6] (\"fact-defined\")": "✅",
    "units[0].learn.facts[7] (\"fact-tcp\")": "✅",
    "units[0].learn.facts[8] (\"fact-rides\")": "✅",
    "units[0].learn.facts[9] (\"fact-implicit\")": "✅",
    "units[0].learn.facts[10] (\"fact-tls\")": "✅",
    "units[0].learn.facts[11] (\"fact-plain\")": "✅",
    "units[0].learn.facts[12] (\"fact-ehlo-name\")": "✅",
    "units[0].learn.facts[13] (\"fact-end\")": "✅",
    "units[0].learn.facts[14] (\"fact-250\")": "✅",
    "units[0].learn.facts[15] (\"fact-mx\")": "✅",
    "units[0].learn.facts[16] (\"fact-pipelining\")": "✅",
    "units[0].learn.facts[17] (\"fact-ehlo-again\")": "✅",
    "units[0].learn.facts[18] (\"fact-received\")": "✅",
    "units[0].learn.facts[19] (\"fact-relay\")": "✅",
    "units[0].learn.facts[20] (\"fact-osi\")": "✅",
    "units[0].learn.facts[21] (\"fact-name\")": "✅",
    "units[0].learn.facts[22] (\"fact-ehlo-reply\")": "✅",
    "units[0].practice[0].options[0] (question \"find-server\")": "✅",
    "units[0].practice[0].options[1] (question \"find-server\")": "✅",
    "units[0].practice[0].options[2] (question \"find-server\")": "✅",
    "units[0].practice[1].options[0] (question \"queued\")": "✅",
    "units[0].practice[1].options[1] (question \"queued\")": "✅",
    "units[0].practice[1].options[2] (question \"queued\")": "✅",
    "units[0].practice[0].prompt (question \"find-server\")": "✅",
    "units[0].practice[1].prompt (question \"queued\")": "✅"
  },
  "sources": [
    {
      "id": "cloudflare-layer-7",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-app-passwords",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-lsa-oauth",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-ports",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-app-passwords",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-outbound-smtp",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-outlook-com-settings",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-layer-7",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1035",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1870",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1939",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2920",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-3207",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4616",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4954",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5321",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5598",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6376",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6409",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7208",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7672",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7817",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8314",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8461",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9051",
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
    },
    {
      "id": "rfc-9989",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 163,
    "digest": "185ed3d43bd68e6d2d8adab09d656edb18daa3d192b7dbed4569410da839c66b",
    "files": {
      "paloalto-layer-7": "6c47af602754cdc229b0d7dd5e5d723fa80f62c672c36cd3fc89cb9064d28525",
      "cloudflare-layer-7": "4ecdc8bc8662006f03a23b94f00ae611dbce26fbb38e2e4c3317234c14d84e64",
      "rfc-8314": "d626efa01a2176206b81742b77ca8f0d61e4a669f9ae7798e7ae556afc65aae6",
      "rfc-3207": "b004a203791a1ca664d39a49d73369f88f5f3870486a6639e3f833df2118e4ac",
      "rfc-6409": "66ed4284fbd7bdc47aa1896f2898204111a09f83061cf02ebeb056961fb9cadf",
      "rfc-5321": "7d560eddff1b213c17d4e1e5f95005728b2f05bc2b3947f0fcc91717c6707634",
      "microsoft-azure-outbound-smtp": "b7217264f5dc030a9ad877a195497a30ece85859115c67f16419b1a74c0ec56c",
      "rfc-2920": "679ed54a0afd15b7bbe0f84aa8f2fca620be93b3e4b9bfcfe58b436bde6fedcc",
      "rfc-4954": "6bf118f556749d08d1bfae92cefbdebf6084324ceba262a87af1efbe0e16d50a",
      "rfc-1870": "7c560c3b4d017beeaf66a9a5c55f6e8449574b33f637c970259e4f54fe6498f9",
      "rfc-4616": "33aa677ab7b8efe52e86147c63b38dd8dd5de96438c63e10ba8a04504bbdbca4",
      "google-lsa-oauth": "f7655f76fc3c6a826c735026189ff54717e9b8ae8c01ec8bb4c495145cfc148c",
      "google-app-passwords": "1a8722ed2ff2153dcb5bc59e83a4ca7484d545fd9a058ed006620ff99d7b477d",
      "microsoft-outlook-com-settings": "3948ccf965e698edba1e00e69254d2332ab575286a7241269557f02b268a2cf0",
      "microsoft-app-passwords": "ab3ba0e347cdee4966f173e5678ce02373cb3959f5161d1dacbd6622079dd867",
      "rfc-9989": "cdd78e2918a210ca0f1bcd167dfd9e5555a9331506bcea988432793b71fd0c1e",
      "rfc-7208": "3cca3f2551f50d24a7b6423a7451d285df077863dab4bb261080ee87844f2d5b",
      "rfc-6376": "00ae1e26aa19e0b8a6087435a524d23e824e2c31ebd62544dd714923bf8553f0",
      "rfc-1035": "d14ae809fc9b41bbcae26bb38c937c9515808b944f3252b00de9fe0e95f4fdfb",
      "rfc-8461": "31296488efa6ce89fb3a8a26a17ffe3b75f9379acc709aa5f82af6c9ae71283e",
      "rfc-7672": "f42a3a4e0eada0c82195659c8e8b691d9e82bd51399009ed7ce1c173d8163ce7",
      "rfc-5598": "80702e8e4da554bac8270af89fbf01ca35f43957b659afc475e4b9e3fcc3f87c",
      "rfc-1939": "1c02e8a3208e33416807597629dfab693354359563d4ae1a9b242374e05886c9",
      "rfc-9051": "acf52a50eb748ea21b5ffdcb31c761d3fbba6242d53d4f53c2555de039c5c3cf",
      "iana-ports": "7ac5ab0c5c9d3aab285e7d50531e6140b13ef73a98c15de047afb40ef3475986",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-9846": "b1bee06a814f92ca4677c85b97519be53869b2bf8edc79ade955fb51c0402b17",
      "rfc-7817": "658ca5af0ef7fd952308032ce1d8d9fb10c50cd7c34f40fffff33f02279e603e"
    }
  },
  "items": {
    "title": "775f210c35d0d888ebf7095985c1d9fbaf8db981cac049e4c3081e2496e785ad",
    "units[0].name": "3965a977685b743e387ab88be151aef106a64cdb75d1417c9fdbcb21921adc5a",
    "units[0].osi": "d5faab46a56b3a0d0f84f92370e46873692eee70f14ad096f1d4f575afaf827a",
    "backing (the lesson's subtitle and summary)": "04b9b6be3dc26c275fa811b659928f12c7a1adb515bbc7eaca4fd45888dc6483",
    "units[0].backing (the unit's full name and purpose)": "5255e7318782b66e4df30e09b89a8a62b554fcb94da282437d81e7b38ec3b9db",
    "units[0].scene.backing (the scene)": "3030b71091d7198520bfbc8195b187656fc41d80715680ca0f81440b766220b4",
    "units[0].overview.hookBacking (the Overview hook)": "8c75c64c025e879d735e861f7c05036a5016fb788c1f2aed0a0e2720ad317495",
    "units[0].overview.backing (the Overview description)": "62744de69d4eeb7417b63fa9b33fe4caa1ce8eb6db5bb57111e514f63406545c",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "0fbae888c9c550c3aa2b90a9c253ce3146b2027d4dc79241df4677f46e78c6b4",
    "units[0].overview.facts[1] (Overview fact \"Ports\")": "a3eda61bf8c70788f7468740349c34c50a11ac45972826f664aa0b57733b902c",
    "units[0].overview.facts[2] (Overview fact \"Replies\")": "6132ca1675869ed895178c49b425b4ceacaa7e808a51610422c5fbaacf6adeca",
    "units[0].overview.facts[3] (Overview fact \"Finds the next server with\")": "4ca3f480c6067dc8e5454b7d53e7b5a383b13c01e4d199671984232977b107d2",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "33728f08a7c17d7e8aa226ec05570ccda2c731484659b99d2c5c6741af4efdf4",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "25aa8945e19e6d549245d0e729c9b1ebf142b512e617040f4f643b94428c4f89",
    "units[0].steps[0] (step \"tcp-and-tls-handshake\")": "64fa91044b2874f4a2dee796eff562a647e630757c5d78a366ce82dd529825c3",
    "units[0].steps[0].facts[0] (step \"tcp-and-tls-handshake\", fact \"To\")": "f1c2ffb84b817824c5d442c9f3e6310d41490fbad7146d1a01aeef8060053c97",
    "units[0].steps[0].facts[1] (step \"tcp-and-tls-handshake\", fact \"Port\")": "89f1e70997194052db6e73ff209d0d534ec1e25da22ef2c52fe514ba2f3014a2",
    "units[0].steps[0].facts[2] (step \"tcp-and-tls-handshake\", fact \"Messages\")": "170902d043162fec912d1c079651e30b77a00d3308ee1dbb690b15031e6247b0",
    "units[0].steps[0].facts[3] (step \"tcp-and-tls-handshake\", fact \"Why encrypted\")": "56520bf58196a84db124554f1b21afa346321e027e8a6cd18c2a629c1f1f7e8a",
    "units[0].steps[0].events[0] (event \"m1\")": "ed351abf6aaa325ae67c4376a1a9a4d3c3b3b6ce5717587abd824d189581c8fc",
    "units[0].steps[0].events[1] (event \"m2\")": "1c7d44e628ce216f67ab3b50bedd5b61ab8f2082c292f7cdfceca2b90ec6fb00",
    "units[0].steps[0].events[2] (event \"m3\")": "6a81c3daf9035c957fa1d21115906a0158ba4a08f5bf3011cbd3fed9db7e4e61",
    "units[0].steps[0].events[3] (event \"m4\")": "a21d109a2f20156d696091cd30b2bb59a44a90f735320b3a69da63db63894aed",
    "units[0].steps[0].events[4] (event \"m5\")": "431516ed2faaac6918747c1f5ba0c95ed6af9cf30cd2fb3b210a3372c77b7872",
    "units[0].steps[1] (step \"ehlo-and-authentication\")": "17b9637211cff52b7dabc7ab734efc2c709d2ed28b92ba1182b1e1eddbe26957",
    "units[0].steps[1].facts[0] (step \"ehlo-and-authentication\", fact \"Greeting\")": "cc00c560931708d1f37d8c193194320ff0dfe50004fe0ba507436ad1d2ac4437",
    "units[0].steps[1].facts[1] (step \"ehlo-and-authentication\", fact \"Extended hello\")": "1eb4a6a0ceca4d19a86ec77f6975de906c479b32f56790fab32c96eada690480",
    "units[0].steps[1].facts[2] (step \"ehlo-and-authentication\", fact \"Log in\")": "6a7934173be5d871ddd1987e0833a33c99715a0448ea5718b35562ed1c9e4c98",
    "units[0].steps[1].facts[3] (step \"ehlo-and-authentication\", fact \"Codes\")": "99ea8a1410d6438c2d10cb6e1113c797f4b090af0906477de128db25521768cd",
    "units[0].steps[1].events[0] (event \"m6\")": "6a02efa360abc0573694a17d23efeaa68712c1bc50c2b669af3bc8f42d8a0063",
    "units[0].steps[1].events[1] (event \"m7\")": "b61a9cfcf59a7e2202fcd1a06aad7c4fb0b7972bb57b39d3a0d7d0006a7dc87c",
    "units[0].steps[1].events[2] (event \"m8\")": "0912eba7e6c36937eaf578c2abaf5c0b1a30eb52e5e4f181aa45a280cd7036a7",
    "units[0].steps[1].events[3] (event \"m9\")": "48de66736a2880592a57eab9e3c207b55ea1decab88dc11bb47b7989b8c42590",
    "units[0].steps[1].events[4] (event \"m10\")": "5387707a566655fd41e63f05f5f7a5164fd2d88b78e6a38a4f690d5ce783862e",
    "units[0].steps[2] (step \"message-submission\")": "75f483d1951bb5f774ac66eb3fa3e8beb5661cf9711d923ec719ce788c2d0c00",
    "units[0].steps[2].facts[0] (step \"message-submission\", fact \"Envelope\")": "31351e323da8715cbe1be405bd45ca0f3123b9d37b455a09207b1fae7a6a50d2",
    "units[0].steps[2].facts[1] (step \"message-submission\", fact \"Message\")": "21c8b3c30b3bed68e8a83c6ca9e94180452bc2f0577b1e3179668dcdde81ed0a",
    "units[0].steps[2].facts[2] (step \"message-submission\", fact \"Ends with\")": "80edeaade0afd5c4f9f3d1ccf6da70f220ae93765e9b1efa63c5c99dd60dd897",
    "units[0].steps[2].facts[3] (step \"message-submission\", fact \"Result\")": "c1cc5270c2c961dfe86294a766f23e622ddd9c97bd98d93d2442346ed9dca633",
    "units[0].steps[2].events[0] (event \"m11\")": "490b4dc987847cc6d343055091d0ab8d91241027774e01b3f144543092848423",
    "units[0].steps[2].events[1] (event \"m12\")": "71313def5f28642dba548e153efa416b11b870ed88b6ab25ef6dc6407eff510d",
    "units[0].steps[2].events[2] (event \"m13\")": "908be7c585143a526804e6e217c8db22f5edd57855c4f8e67e29085ba5213d05",
    "units[0].steps[2].events[3] (event \"m14\")": "5c1d4bdb94c6f9430e07b44c98feb1c5363eecb67db9b12749c9bfb88dc12de1",
    "units[0].steps[2].events[4] (event \"m15\")": "4d67307378cf1865323ceba6745f1c57c06d630dc8659f6bc75a2499a4423f03",
    "units[0].steps[2].events[5] (event \"m16\")": "562980772835c5f92366b92f53e48db4d3a89cde35fae4e89e0c4f35b3803d3a",
    "units[0].steps[2].events[6] (event \"m17\")": "6ddd0250487c7a988006ccc7ad27090862f36dde9e0ed122bf46dc5cb1210f2a",
    "units[0].steps[2].events[7] (event \"m18\")": "968be2ff6c1d025cf7eb272cb8f7c70bd0c5b00c1aa5e2c26d2372cb7b62f4e1",
    "units[0].steps[2].events[8] (event \"trip-1\")": "ca8673b2a02859c1c8532b5005a95cdc6d34bbbbe6fb81bc63e8d50bf92021b8",
    "units[0].steps[3] (step \"mx-lookup\")": "5fdee90418e5ce69c1d8d33971af8d3bdc570ba400da6c4c237851a310de6891",
    "units[0].steps[3].facts[0] (step \"mx-lookup\", fact \"Question\")": "99a0477dfa102810a926e447a83462d64f1bfd85670f1510e90e4a5c8a0f7f52",
    "units[0].steps[3].facts[1] (step \"mx-lookup\", fact \"Answer\")": "dd7653869b63fa633f70ea3a5faec2a162bac835956eb6e4893ba38965edd41b",
    "units[0].steps[3].facts[2] (step \"mx-lookup\", fact \"Its address\")": "10a5ea5fa61f6c9afe91581ccc5abbb7e51a6d03730cdc1426636558dfb14607",
    "units[0].steps[3].facts[3] (step \"mx-lookup\", fact \"No MX?\")": "0c4ff759d0fdb8b49f63163cd58afda995fd10bc513151ee571e4ed0ec879c9a",
    "units[0].steps[3].events[0] (event \"m19\")": "0535995ea9dc32d343629d836ebd86f97259392dd5a393349c01650703c9e2b5",
    "units[0].steps[3].events[1] (event \"m20\")": "27eb6bc8d7b6e3f7c11d265961d07ead0e6929b6fa769cb6e77ae4f8bdcf24b3",
    "units[0].steps[3].events[2] (event \"trip-2\")": "70504527320d95c8ee109da7569b196c816c9de0814bf62aefb4746e9c0a12a8",
    "units[0].steps[4] (step \"server-relay-and-starttls\")": "4fc194714c309a9e7c381836425b991d37aba80e23b0efa88a2bc1a53a7bb6a9",
    "units[0].steps[4].facts[0] (step \"server-relay-and-starttls\", fact \"To\")": "08e6c79394eabd82b7c7d8ac85dc91fff425d4338b2800cdf9992375d20d6462",
    "units[0].steps[4].facts[1] (step \"server-relay-and-starttls\", fact \"Port\")": "0c6d916d0d0fadebcf18ab65b762bde04644b727290e162634546067bd028454",
    "units[0].steps[4].facts[2] (step \"server-relay-and-starttls\", fact \"Encryption\")": "15bbb22e922c87f8e402084c920c1ccd6926cd2685dc13012203ff13c308c815",
    "units[0].steps[4].facts[3] (step \"server-relay-and-starttls\", fact \"No login\")": "e72534cda54486ee1b1a8e84934ed9e9e67fb5e3759fbee4a0eda295e2fa44c7",
    "units[0].steps[4].events[0] (event \"m21\")": "57d74dc26995601eebab532d696c7c4b8b12c4727c13334a1b35dc5c3ff7383e",
    "units[0].steps[4].events[1] (event \"m22\")": "13acfdc065c735b31a6fabde34e61d565b1ea78fb899146e89b78a3d902aeb18",
    "units[0].steps[4].events[2] (event \"m23\")": "0f092cd6e29f7f673e874a610830aa64597fbfc3c9733b952e1ba6b9ea639c63",
    "units[0].steps[4].events[3] (event \"m24\")": "508438e0c98180066d5e7e1bf5cfa5bd176b96804c1936d6d51d03b511a61b77",
    "units[0].steps[4].events[4] (event \"m25\")": "6d1c0faa69655f54aebc67ee9af4613bf7607c45e474c2579eb4444d6fbdfda4",
    "units[0].steps[4].events[5] (event \"m26\")": "ae84832430b4a69bbebe3397080f0290e714e8000a14ebdc361d4526ab12e533",
    "units[0].steps[4].events[6] (event \"m27\")": "6fa142e848841a764ed2b3c8dcab696a2b6a2e66e2dfb27787bf0c2a9ad26d6d",
    "units[0].steps[4].events[7] (event \"m28\")": "adbbb3b9965fbacb3468d0a3390409cfc8a9836b00118c6f432a707cc2c0b914",
    "units[0].steps[4].events[8] (event \"m29\")": "1a143bcd92858658fb28d32590bf2f66c66f42e4fc48791ab3ec5c8f08c3fb17",
    "units[0].steps[4].events[9] (event \"m30\")": "ce035383fef03adb070bde323bdc4e219b066eaebbb58e8f5198de081f3c30e4",
    "units[0].steps[5] (step \"message-delivery\")": "133824188e445d9657b49b50c61092c98097fdc48da4d1c38af8382cc641d329",
    "units[0].steps[5].facts[0] (step \"message-delivery\", fact \"Sent together\")": "6361231b6c2c3c413ebd200d9c4aa39d50a778b855b408f68881ff43c4ff0669",
    "units[0].steps[5].facts[1] (step \"message-delivery\", fact \"Replies\")": "cfbb87594709a7e79e666352c2833488cae16756e490a35024400c010db6ec7c",
    "units[0].steps[5].facts[2] (step \"message-delivery\", fact \"Result\")": "09b59543c1237e423b17cb888cfa24d1ef91370bfc73151027fba8e003ee867b",
    "units[0].steps[5].facts[3] (step \"message-delivery\", fact \"Collected later by\")": "d4f607a5b9aac411d4774e25e41f1f2cce9f80d5abf23997e3ea8b5f2d4d6e28",
    "units[0].steps[5].events[0] (event \"m31\")": "ff95a13c648dca4a61ba6d81d7e2433308b6c57ab5f2dd2e2418c2f9bc1336b2",
    "units[0].steps[5].events[1] (event \"m32\")": "fe762068c618b3ee0f936004db143bce183e244bbfbca33c09c579d16e7e0f41",
    "units[0].steps[5].events[2] (event \"m33\")": "816afe38d105f5fb1a86426796b02f0468a1af1d2282a503900947b480ee8165",
    "units[0].steps[5].events[3] (event \"m34\")": "f0bfd4860531e65b985bccb2b965a63b6d48cdad99cba51a9df93ee0a625271b",
    "units[0].steps[5].events[4] (event \"trip-3\")": "5ded97b6f54eb54b2a34b715adca684e11a941f8ee8ea27d2d52e4651bad22c1",
    "units[0].steps[0].deep[0] (step \"tcp-and-tls-handshake\", Go deeper)": "f32bd64c7ee7280835302e78c766a6f6378190fe2b811502607f956cd480358e",
    "units[0].steps[0].deep[1] (step \"tcp-and-tls-handshake\", Go deeper)": "a8f2b4e5a66a33fd959a3958a3047757cfc980c44399a17d06dc8ec5a83ab9d7",
    "units[0].steps[0].deep[2] (step \"tcp-and-tls-handshake\", Go deeper)": "3aa0e27c96999759a9d465637ab231a1f9fc1b31832bf3ed930589490706874f",
    "units[0].steps[0].deep[3] (step \"tcp-and-tls-handshake\", Go deeper)": "19b5b35b294b5fce9d1b2e546e9b56c68fd467a02c37d17d0aab22a3be56ff5d",
    "units[0].steps[1].deep[0] (step \"ehlo-and-authentication\", Go deeper)": "f0c8b4c7b33ab6737c00e05019c61757ef6c3408410b149897213da956e21004",
    "units[0].steps[1].deep[1] (step \"ehlo-and-authentication\", Go deeper)": "0f2d427270b4d0943831935a9a265300d71c5a9962e27359f2dd1acf079cc609",
    "units[0].steps[1].deep[2] (step \"ehlo-and-authentication\", Go deeper)": "f223aa830f597b1ff7ceb375d8bd580484ab3e5e090307fcc67e773b6c048451",
    "units[0].steps[2].deep[0] (step \"message-submission\", Go deeper)": "13c72db11410d1010c0a0e7b67157c890132799bc37f1bc096786f2e47007ada",
    "units[0].steps[2].deep[1] (step \"message-submission\", Go deeper)": "20cbd54b311dff2d8eea4bed7d4267c7c6cc0de7a80d8a5ef0eb4acde9a4d149",
    "units[0].steps[2].deep[2] (step \"message-submission\", Go deeper)": "e96249b160de157ce396d1d5cca70cc6c580c26ba540cdf8c9cee0a2ce25b0b2",
    "units[0].steps[3].deep[0] (step \"mx-lookup\", Go deeper)": "3adf3d0deb9375db5d187deee8ff4fe6e004a6232e5b97cd1fae5772f0c885df",
    "units[0].steps[3].deep[1] (step \"mx-lookup\", Go deeper)": "17cf05c2a31760d25d58ce9f7e194476105e70a838e764f6f11bb54710212bfb",
    "units[0].steps[4].deep[0] (step \"server-relay-and-starttls\", Go deeper)": "af38690426a6fe34b80ac20b8a3e6c8dd6ff41ac88821daabfd0c4c922cd17cd",
    "units[0].steps[4].deep[1] (step \"server-relay-and-starttls\", Go deeper)": "81a606b7b292ac8bc4daebddfc7e8be6e6846b71570aacc9d853a4e1344c632b",
    "units[0].steps[4].deep[2] (step \"server-relay-and-starttls\", Go deeper)": "1543861b51f20e53d26c20cab86567f22d3c47daac6d947edff0ce45992ceb85",
    "units[0].steps[4].deep[3] (step \"server-relay-and-starttls\", Go deeper)": "1ce02f9939a04375f94cfc46b1ef6b6d75d8d24fbdbc65c7a6153451a69717e5",
    "units[0].steps[5].deep[0] (step \"message-delivery\", Go deeper)": "582f047467e74217ce617df4e9d05c146d0c135823cbfc419608f8be2757309d",
    "units[0].steps[5].deep[1] (step \"message-delivery\", Go deeper)": "5ef446b5b9e9336dcd889c7fa7910ff8a9cc0d8023c7b227f4e95e4c3eef93fb",
    "units[0].steps[5].deep[2] (step \"message-delivery\", Go deeper)": "91346e5a16d8a33ac1817dbacdfb7ae25a982344084915a4db3f9feac42afbde",
    "units[0].learn.lead[0] (\"lead-1\")": "d36d7a6e06a64edbf8e2a9b632cfe2e21d718e947f17fddee6cba6244eb42edd",
    "units[0].learn.terms[0] (\"term-outgoing\")": "6664adc27e23a5dd235cda5913d6dac207eae37030d6de546cd6bc089275d0fb",
    "units[0].learn.terms[1] (\"term-ehlo\")": "2b5298ef124dc05ba9f573740211bb12f03ee09d974e3c80a4e23c2f1f0f60e0",
    "units[0].learn.terms[2] (\"term-auth\")": "9dd82e549d26c293a92b19a90eea3052b442a0db19f5674e397bf557e84d9d98",
    "units[0].learn.terms[3] (\"term-envelope\")": "2188125429b3abca7977140a03c81276e1eeea4b6f0d1fcb0926e40815ccf33a",
    "units[0].learn.terms[4] (\"term-data\")": "550e7237a55df28c5012e0e372f1dd4826049d8b8b4778466a94a91115e24c01",
    "units[0].learn.terms[5] (\"term-reply\")": "1451f31c0c57e513d4e26eb1d90b3f1d4a8a1266d2f3e604946272e6392ff06f",
    "units[0].learn.terms[6] (\"term-mx\")": "b3e2fc5fe4dd9780013f94e8abf2544ebd09d6e52b467243c248351303830df1",
    "units[0].learn.terms[7] (\"term-starttls\")": "d11daedac0da6cc92c951f0a5a2db98c70e57bc64a11b4fcd4f2f31fc564b205",
    "units[0].learn.pattern (\"pattern\")": "5e0a9bf4c77646874200bc1d2486062abf009eb209573d26c16a891f5531ce0f",
    "units[0].learn.why[0] (\"why-1\")": "542d423aaea4ca36b9894e97e7c0b252d574ff1e99d8dc7b2fcacfff56b8d1c3",
    "units[0].learn.why[1] (\"why-2\")": "a61a9ebda2a2c02b43df34ed5db53b0e3a3f07e852627fa6c7e6b26f5ff58c5b",
    "units[0].learn.why[2] (\"why-3\")": "186824e31dc510411103150a59446f1663efb36d18eaa845e6ac238c7135befa",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "e773da916784238f04955c197de6b94c2a6ad7909e0730d1d5540d3d1b40c39c",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "1952c8b5b0f69f2433e3bf8c8fceaead44b6bd0d27219e5f4bd3768daccc221c",
    "units[0].learn.deep[2] (\"deep-codes\", Learn's Go deeper)": "f1d084ccf6cc3867882ed4f35f58f68f035e8bdfb37c443ffb929dc41976432f",
    "units[0].learn.facts[0] (\"fact-ports\")": "06e87833fac09b6c1281b7b002a2eedf57ff9335bf3d0944100034e30b706077",
    "units[0].learn.facts[1] (\"fact-commands\")": "3ae13a56fe31e8bfc096eca200ebab262c0c053d8ca6f26a07fb567f2c7fae97",
    "units[0].learn.facts[2] (\"fact-codes\")": "3829d771eb4d4be22ab1e5e7eecef8256cfa79da32c54268bf495c68317e23f3",
    "units[0].learn.facts[3] (\"fact-checks\")": "b17ef5d7a201fba547f2a39dc60c2854fcb52eb443f90cd1a3482b0e878a62a8",
    "units[0].learn.facts[4] (\"fact-greeting\")": "666be5337b29b60d55201472e62f5f0712bd02bb5b04ed7ef22f5200045cfdae",
    "units[0].learn.facts[5] (\"fact-content\")": "ab28ca399467935bf987a3b6daba3816539f00a0608dff422a864f82bdc67eae",
    "units[0].learn.facts[6] (\"fact-defined\")": "f31c02bb65e94d457560f61b14a63d9bb0e30b67b107842b976384880c6d45c8",
    "units[0].learn.facts[7] (\"fact-tcp\")": "ed33e8546b4029c21c182de77414f58bc9ee4fbe2cb6f35280edac09a771e51d",
    "units[0].learn.facts[8] (\"fact-rides\")": "5d14b7a3fc4d9ee19f5d03bc65b8c7c1de1bb969e2aae699f19056bd274cc0b2",
    "units[0].learn.facts[9] (\"fact-implicit\")": "7ea51b5979fad0278f0929f0274b31f49085d43c7bd090a2f46a703d61e1a336",
    "units[0].learn.facts[10] (\"fact-tls\")": "1d097f069641475f07cee849d94082fc83f27fa91de2596be3339ab38eb0f2e6",
    "units[0].learn.facts[11] (\"fact-plain\")": "cd7f1fb35bd6ecd77ebc4f9da19d8b596fb9f4aeab2255303aefa990850a2721",
    "units[0].learn.facts[12] (\"fact-ehlo-name\")": "b60ca533c5b031cecf8d071f6d2ab85b8c99c2e77255c563eff338b25ab04e9e",
    "units[0].learn.facts[13] (\"fact-end\")": "6a70bacc11eb522ca108f8957881eea43500f6d7bd78616b7a1034130615a893",
    "units[0].learn.facts[14] (\"fact-250\")": "edd0c48f9ba1a57eff2142ddc3c25aa07cc1f8fb27b3548de19ee1da1805328e",
    "units[0].learn.facts[15] (\"fact-mx\")": "1001f1a7f6a90e6d370a86bcb8fcbdd31848b3da71e573f8cdb6aa64b1d4fb8b",
    "units[0].learn.facts[16] (\"fact-pipelining\")": "fc9d2fbbab7e70b435449a17c3db3eea337c6bb88b9a05968510242d967acbf8",
    "units[0].learn.facts[17] (\"fact-ehlo-again\")": "99379f2a80f0d7e5aff3d1d4183f8ae92df260815ba2efca7b7ceb5ec2f687a9",
    "units[0].learn.facts[18] (\"fact-received\")": "d322eeb02a9cb1d0288599d74a67d8aeaf4d743c42825aef3354b2efea65f585",
    "units[0].learn.facts[19] (\"fact-relay\")": "3e5d2d003ee01d85856d776c042659b165b978ab6ff642add6b824d15b3c97b6",
    "units[0].learn.facts[20] (\"fact-osi\")": "ee4e4545d40bda01f4a5cfd1c8c5555c98416247bf56860cbbba307c6938e438",
    "units[0].learn.facts[21] (\"fact-name\")": "e617928ec3f1a4980df8a810e02fdaa2db764c932870929b5fddc57cb99697ff",
    "units[0].learn.facts[22] (\"fact-ehlo-reply\")": "edd51a6a3607da244bfad23dd916264290f53b76043794cd3499dffa6d70fc3d",
    "units[0].practice[0].options[0] (question \"find-server\")": "783c06253a445aac22f05c862862b8319a835ea2dfd042f1f25c2c6e6bb2f610",
    "units[0].practice[0].options[1] (question \"find-server\")": "825de1631233c3bd77939bf8db182147429af064b8515c75f51e234cf64a8795",
    "units[0].practice[0].options[2] (question \"find-server\")": "3bb3477efe025f8ae67cddc97bc6e24891c0bca6549a8e944271b0db30060862",
    "units[0].practice[1].options[0] (question \"queued\")": "0e9dc5a4f9507015165f543c851e48b4dd5b479c3125ee2c9df742afb10401df",
    "units[0].practice[1].options[1] (question \"queued\")": "6782a756ca828e47fe729aca593607d18def3d69ed239d3ddf5a5e0d5a315baf",
    "units[0].practice[1].options[2] (question \"queued\")": "524ffca2cb468b4c61b2cfe370582df130cfd97c97b6e62d85f54492fa89b01b",
    "units[0].practice[0].prompt (question \"find-server\")": "65c27d226c9dc4324ab8a11c967c47bad1868f27539f090105f2d1fa4ffeb90f",
    "units[0].practice[1].prompt (question \"queued\")": "f2276f1568fb882519aec466b26c44dfc4c044a850665dcf6dbc4b80f6967cea"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: what-is-smtp

Checked 2026-12-25 against each source, read in this run.

## Claims

### units[0].osi — ✅

Text: OSI layer 7

- `paloalto-layer-7` §How does Layer 7 handle different application protocols?
  > For instance, HTTP is used for web browsing, SMTP for email, and FTP for file transfers.
- `paloalto-layer-7` §What Is Layer 7?
  > Layer 7 is the application layer and highest level of the Open Systems Interconnection (OSI)
  > model
- `cloudflare-layer-7` §What does layer 7 do?
  > API calls and responses belong to this layer, and some of the main protocols used are HTTP and
  > SMTP (Simple Mail Transfer Protocol, which email applications use).
- Note: The vendor pages are live and describe current practice.
- Note: two independent publishers, Palo Alto Networks and Cloudflare, each place SMTP at layer 7 of the OSI model. Both are vendors' own explainer pages.

### units[0].steps[0].deep[0] (step "tcp-and-tls-handshake", Go deeper) — ✅

Text: Port 465 starts TLS straight away (implicit TLS).

- `rfc-8314` §2
  > The term "Implicit TLS" refers to the automatic negotiation of TLS whenever a TCP connection is
  > made on a particular TCP port that is used exclusively by that server for TLS connections.
- `rfc-8314` §3.3
  > When a TCP connection is established for the "submissions" service (default port 465), a TLS
  > handshake begins immediately.
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later.

### units[0].steps[0].deep[1] (step "tcp-and-tls-handshake", Go deeper) — ✅

Text: Port 587 starts in plain text and upgrades with the STARTTLS command.

- `rfc-8314` §3
  > With STARTTLS, the client establishes a cleartext application session and determines whether to
  > issue a STARTTLS command based on server capabilities and client configuration. If the client
  > issues a STARTTLS command, a TLS handshake follows that can upgrade the connection.
- `rfc-3207` §4
  > After receiving a 220 response to a STARTTLS command, the client MUST start the TLS negotiation
  > before giving any other SMTP commands.
- `rfc-8314` §3.3
  > clients and servers SHOULD implement both STARTTLS on port 587 and Implicit TLS on port 465 for
  > this transition period.
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: RFC 3207 defines the STARTTLS command for SMTP and what follows it.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later; RFC 3207 is updated by RFC 7817, on certificate checks only.

### units[0].steps[0].deep[2] (step "tcp-and-tls-handshake", Go deeper) — ✅

Text: Both are for submission, mail coming from a person’s app.

- `rfc-8314` §3.3
  > Once the TLS session is established, Message Submission protocol data [RFC6409] is exchanged as
  > TLS application data for the remainder of the TCP connection. … clients and servers SHOULD
  > implement both STARTTLS on port 587 and Implicit TLS on port 465 for this transition period.
- `rfc-6409` §3.1
  > Port 587 is reserved for email message submission as specified in this document. Messages
  > received on this port are defined to be submissions. The protocol used is ESMTP [SMTP-MTA], with
  > additional restrictions or allowances as specified here.
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: RFC 6409 defines message submission from a mail app, its server role and port 587, as separate from relaying between servers.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later; RFC 6409 is updated by RFC 8314, which adds port 465.
- Note: the two sections together give both ports as submission ports. A site may also take submissions on port 25, which the sentence leaves out.

### units[0].steps[0].deep[3] (step "tcp-and-tls-handshake", Go deeper) — ✅

Text: Port 25 is for servers passing mail on, and many networks block it going out, to stop spam. The TLS/SSL lesson covers the handshake.

- `rfc-8314` §7.3
  > This registration made no sense, as the SMTP transport MX infrastructure has no way to specify a
  > port, so port 25 is always used.
- `rfc-5321` §4.5.4.2
  > The SMTP server SHOULD attempt to keep a pending listen on the SMTP port (specified by IANA as
  > port 25) at all times. This requires the support of multiple incoming TCP connections for SMTP.
- `rfc-6409` §1
  > due to the prevalence of machines that have worms, viruses, or other malicious software that
  > generate large amounts of spam, many sites now prohibit outbound traffic on the standard SMTP
  > port (port 25), funneling all mail submissions through submission servers.
- `microsoft-azure-outbound-smtp` §All other subscription types
  > The Azure platform blocks outbound SMTP connections on TCP port 25 for deployed VMs.
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 6409 defines message submission from a mail app, its server role and port 587, as separate from relaying between servers.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 6409 is updated by RFC 8314, which adds port 465. The vendor pages are live and describe current practice.
- Note: the blocking is confirmed twice: RFC 6409 states it with its reason (spam), and Microsoft documents that it does so on its own cloud. The last sentence only points to another lesson. RFC 6409 also allows a site to take submissions on port 25, which the sentence leaves out.

### units[0].steps[1].deep[0] (step "ehlo-and-authentication", Go deeper) — ✅

Text: EHLO (extended hello) replaced the older HELO; the 250 reply lists extensions such as SIZE, PIPELINING and AUTH PLAIN.

- `rfc-5321` §2.2.1
  > The SMTP command EHLO, superseding the earlier HELO,
- `rfc-5321` §2.2.2
  > A corresponding EHLO keyword value is associated with each extension.
- `rfc-2920` §2
  > the EHLO keyword value associated with the extension is PIPELINING;
- `rfc-4954` §3
  > The EHLO keyword value associated with this extension is "AUTH". … The AUTH EHLO keyword
  > contains as a parameter a space-separated list of the names of available [SASL] mechanisms.
- `rfc-1870` §3
  > the EHLO keyword value associated with this extension is "SIZE";
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 2920 defines the PIPELINING extension.
- Note: RFC 4954 defines the AUTH extension, its command and its 235 reply.
- Note: RFC 1870 defines the SIZE extension.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 4954 is updated by RFC 5248, on registering enhanced status codes only.
- Note: the gloss in brackets puts the extension mechanism of §2.2.1 in plain words. Older clients may still use HELO, and servers still accept it; the sentence leaves that out. A server lists only the extensions it has.

### units[0].steps[1].deep[1] (step "ehlo-and-authentication", Go deeper) — ✅

Text: AUTH PLAIN sends the username and password as they are, which is why the connection was encrypted first.

- `rfc-4616` §2
  > The client presents the authorization identity (identity to act as), followed by a NUL (U+0000)
  > character, followed by the authentication identity (identity whose password will be used),
  > followed by a NUL (U+0000) character, followed by the clear-text password.
- `rfc-4616` §1
  > The PLAIN mechanism should not be used without adequate data security protection as this
  > mechanism affords no integrity or confidentiality protections itself.
- `rfc-4954` §4
  > Server sites SHOULD NOT use any configuration which permits a plaintext password mechanism
  > without such a protection mechanism against password snooping.
- Note: RFC 4616 defines the PLAIN sign-in mechanism.
- Note: RFC 4954 defines the AUTH extension, its command and its 235 reply.
- Note: Currency: no RFC cited here is obsoleted; RFC 4616 is updated by RFC 8996, which only retires old TLS versions; RFC 4954 is updated by RFC 5248, on registering enhanced status codes only.
- Note: on the wire the text is Base64-encoded, which hides nothing; the sentence leaves that out.

### units[0].steps[1].deep[2] (step "ehlo-and-authentication", Go deeper) — ✅

Text: Many apps use an app password or a sign-in token instead of your real password.

- `google-lsa-oauth` §Transition from less secure apps to OAuth
  > You will no longer use a password for access (with the exception of app passwords). … OAuth
  > allows apps to access accounts with a digital key instead of requiring a user to enter their
  > username and password.
- `google-app-passwords` §Sign in with app passwords
  > An app password is a 16-digit passcode that gives a less secure app or device permission to
  > access your Google Account.
- `microsoft-outlook-com-settings` §POP, IMAP, and SMTP settings for Outlook.com
  > Outlook.com requires the use of Modern Auth / OAuth2.
- `microsoft-outlook-com-settings` §POP, IMAP, and SMTP settings for Outlook.com
  > If your password is not being recognized, or if you want to add your Outlook.com account to a
  > smart device like a home security camera, you may need an app password.
- `microsoft-app-passwords` §How to get and use app passwords
  > An app password is a long, randomly generated password that you provide only once instead of
  > your regular password when signing in to an app or device that doesn't support two-step
  > verification.
- Note: The vendor pages are live and describe current practice.
- Note: two independent publishers, Google and Microsoft, each describe both the app password and the OAuth sign-in. The Microsoft app password page answers at a newer address on the same site, and is live.

### units[0].steps[2].deep[0] (step "message-submission", Go deeper) — ✅

Text: The envelope (MAIL FROM, RCPT TO) is what servers deliver by.

- `rfc-5321` §2.3.1
  > A mail object contains an envelope and content. … It consists of an originator address … one or
  > more recipient addresses
- `rfc-5321` §3.3
  > RCPT TO:<forward-path> … identifying one recipient.
- `rfc-5321` §7.2
  > There is no inherent relationship between either "reverse" (from MAIL, SAML, etc., commands) or
  > "forward" (RCPT) addresses in the SMTP transaction ("envelope") and the addresses in the header
  > section.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].steps[2].deep[1] (step "message-submission", Go deeper) — ✅

Text: The From: and To: you see are headers inside the message, and they can differ from the envelope. That is how a sender can be forged. SPF, DKIM and DMARC check for that.

- `rfc-5321` §7.2
  > There is no inherent relationship between either "reverse" (from MAIL, SAML, etc., commands) or
  > "forward" (RCPT) addresses in the SMTP transaction ("envelope") and the addresses in the header
  > section.
- `rfc-5321` §7.1
  > SMTP mail is inherently insecure in that it is feasible for even fairly casual users to
  > negotiate directly with receiving and relaying SMTP servers and create messages that will trick
  > a naive recipient into believing that they came from somewhere else.
- `rfc-9989` §1
  > Abusive email often includes unauthorized and deceptive use of a domain name in the "From"
  > header field … DMARC leverages these two protocols, providing a method for Domain Owners to
  > publish a DNS TXT record describing the email authentication policies for the Author Domain and
  > to request specific handling for messages using that domain that fail validation checks.
- `rfc-7208` §Abstract
  > Email on the Internet can be forged in a number of ways. … a receiving host can check such
  > authorization.
- `rfc-6376` §Abstract
  > Assertion of responsibility is validated through a cryptographic signature and by querying the
  > Signer's domain directly to retrieve the appropriate public key.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 9989 defines DMARC, and replaced RFC 7489.
- Note: RFC 7208 defines SPF.
- Note: RFC 6376 defines DKIM signatures.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 7208 is updated by RFCs 7372, 8553 and 8616, on codes and naming; RFC 6376 is updated by RFCs 8301, 8463, 8553 and 8616, on algorithms and naming.
- Note: SPF and DKIM do not look at the visible From on their own; DMARC ties their result to it. Read as the three working together, the sentence is true.

### units[0].steps[2].deep[2] (step "message-submission", Go deeper) — ✅

Text: The message ends with a line holding a single dot. The 354 reply means “start sending, end with a dot”.

- `rfc-5321` §4.1.1.4
  > The mail data are terminated by a line containing only a period
- `rfc-5321` §4.2.3
  > 354 Start mail input; end with <CRLF>.<CRLF>
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: the words in quotation marks are the lesson's own gloss of code 354, and match its meaning.

### units[0].steps[3].deep[0] (step "mx-lookup", Go deeper) — ✅

Text: A domain can list several MX records with priorities: senders try the lowest number first and fall back to the others.

- `rfc-5321` §5.1
  > the SMTP client MUST be able to try (and retry) each of the relevant addresses in this list in
  > order, until a delivery attempt succeeds. … MX records contain a preference indication that MUST
  > be used in sorting if more than one such record appears (see below). Lower numbers are more
  > preferred than higher ones.
- `rfc-1035` §3.3.9
  > Lower values are preferred.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 1035 defines the DNS protocol, the MX record and DNS over UDP.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 1035: it has many updates; none changes the point used here (RFC 7766 requires TCP support as well, and UDP stays in use).

### units[0].steps[3].deep[1] (step "mx-lookup", Go deeper) — ✅

Text: If there’s no MX record at all, senders try the domain’s A record.

- `rfc-5321` §5.1
  > If an empty list of MXs is returned, the address is treated as if it was associated with an
  > implicit MX RR, with a preference of 0, pointing to that host.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: the address can equally be an IPv6 one (an AAAA record), which the sentence leaves out.

### units[0].steps[4].deep[0] (step "server-relay-and-starttls", Go deeper) — ✅

Text: STARTTLS upgrades a plain connection to TLS.

- `rfc-8314` §3
  > With STARTTLS, the client establishes a cleartext application session and determines whether to
  > issue a STARTTLS command based on server capabilities and client configuration. If the client
  > issues a STARTTLS command, a TLS handshake follows that can upgrade the connection.
- `rfc-3207` §4
  > After receiving a 220 response to a STARTTLS command, the client MUST start the TLS negotiation
  > before giving any other SMTP commands.
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: RFC 3207 defines the STARTTLS command for SMTP and what follows it.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later; RFC 3207 is updated by RFC 7817, on certificate checks only.

### units[0].steps[4].deep[1] (step "server-relay-and-starttls", Go deeper) — ✅

Text: Between servers it’s opportunistic: if the other side doesn’t offer it, many servers send in plain text anyway.

- `rfc-8461` §1
  > The STARTTLS extension to SMTP [RFC3207] allows SMTP clients and hosts to negotiate the use of a
  > TLS channel for encrypted mail transmission. … While this opportunistic encryption protocol by
  > itself provides a high barrier against passive man-in-the-middle traffic interception
- `rfc-7672` §1.1
  > When a TLS-encrypted communication channel is not available, message transmission takes place in
  > the clear.
- `rfc-3207` §4
  > A publicly-referenced SMTP server MUST NOT require use of the STARTTLS extension in order to
  > deliver mail locally.
- Note: RFC 8461 defines MTA-STS.
- Note: RFC 7672 defines DANE for SMTP and the terms for opportunistic TLS between mail servers.
- Note: RFC 3207 defines the STARTTLS command for SMTP and what follows it.
- Note: Currency: no RFC cited here is obsoleted; RFC 3207 is updated by RFC 7817, on certificate checks only.

### units[0].steps[4].deep[2] (step "server-relay-and-starttls", Go deeper) — ✅

Text: MTA-STS and DANE let a domain insist on TLS.

- `rfc-8461` §Abstract
  > to specify whether sending SMTP servers should refuse to deliver to MX hosts that do not offer
  > TLS with a trusted server certificate.
- `rfc-7672` §1
  > With opportunistic DANE TLS, traffic from SMTP clients to domains that publish "usable" DANE
  > TLSA records in accordance with this memo is authenticated and encrypted.
- Note: RFC 8461 defines MTA-STS.
- Note: RFC 7672 defines DANE for SMTP and the terms for opportunistic TLS between mail servers.
- Note: Currency: no RFC cited here is obsoleted.
- Note: the receiving domain publishes the policy, and it works with sending servers that support it; the sentence leaves that condition out.

### units[0].steps[4].deep[3] (step "server-relay-and-starttls", Go deeper) — ✅

Text: There’s no AUTH here: Sam’s server takes mail for its own users without a login, though it can still refuse a message under its own rules.

- `rfc-6409` §1
  > In order to permit unconstrained communications, SMTP is not often authenticated during message
  > relay.
- `rfc-6409` §3.2
  > For example, some sites might configure their MTAs to reject all RCPT commands for messages that
  > do not reference local users
- `rfc-5321` §7.9
  > It is a well-established principle that an SMTP server may refuse to accept mail for any
  > operational or technical reason that makes sense to the site providing the server.
- Note: RFC 6409 defines message submission from a mail app, its server role and port 587, as separate from relaying between servers.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 6409 is updated by RFC 8314, which adds port 465; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: the source says relay is seldom authenticated, so a private arrangement with a login is possible; the ordinary case is as written.

### units[0].steps[5].deep[0] (step "message-delivery", Go deeper) — ✅

Text: Sending several commands without waiting for each reply is PIPELINING, offered in the EHLO reply.

- `rfc-2920` §3
  > responds with code 250 to the EHLO command, and the response includes the EHLO keyword value
  > PIPELINING, then the server SMTP has indicated that it can accommodate SMTP command pipelining.
- `rfc-2920` §3.1
  > the client SMTP may then elect to transmit groups of SMTP commands in batches without waiting
  > for a response to each individual command.
- Note: RFC 2920 defines the PIPELINING extension.
- Note: Currency: no RFC cited here is obsoleted.
- Note: only the last command of a group may be one like DATA; the sentence leaves that out.

### units[0].steps[5].deep[1] (step "message-delivery", Go deeper) — ✅

Text: Every server adds a Received: line to the message’s headers, so you can trace its path.

- `rfc-5321` §4.4
  > When an SMTP server receives a message for delivery or further processing, it MUST insert trace
  > ("time stamp" or "Received") information at the beginning of the message content
- `rfc-5321` §3.7.2
  > the most important use of Received: lines is for debugging mail faults
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: §4.4 is the section on trace information, which is what these lines are for.

### units[0].steps[5].deep[2] (step "message-delivery", Go deeper) — ✅

Text: If delivery fails for good (5xx), your server sends you a bounce, a message saying it couldn’t be delivered. If the failure is temporary (4xx), it keeps trying for a few days.

- `rfc-5321` §3.6.3
  > later finds that the destination is incorrect or that the mail cannot be delivered for some
  > other reason, then it MUST construct an "undeliverable mail" notification message and send it to
  > the originator of the undeliverable mail
- `rfc-5321` §4.2.5
  > if attempts to deliver the message fail due to permanent conditions, or if repeated attempts to
  > deliver the message fail due to transient conditions, returning appropriate notification to the
  > sender of the original message
- `rfc-5321` §4.5.4.1
  > Retries continue until the message is transmitted or the sender gives up; the give-up time
  > generally needs to be at least 4-5 days.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: "a few days" stands for the four to five days the source gives as the usual minimum.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: SMTP is the protocol used for both steps, the rules for sending email from your app to your server, and from your server to Sam’s. Most of it is readable text: short commands and numbered replies.

- `rfc-6409` §1
  > SMTP [SMTP-MTA] was defined as a message *transfer* protocol, that is, a means to route (if
  > needed) and deliver finished (complete) messages. … SMTP is now also widely used as a message
  > *submission* protocol, that is, a means for Message User Agents (MUAs) to introduce new messages
  > into the MTA routing network.
- `rfc-5321` §2.1
  > SMTP commands are generated by the SMTP client and sent to the SMTP server. SMTP replies are
  > sent from the SMTP server to the SMTP client in response to the commands.
- `rfc-5321` §1.1
  > Using SMTP, a process can transfer mail to another process on the same network or to some other
  > network via a relay or gateway process accessible to both networks.
- `rfc-5321` §2.4
  > All commands begin with a command verb. All replies begin with a three digit numeric code. …
  > Commands and replies are composed of characters from the ASCII character set [6].
- Note: RFC 6409 defines message submission from a mail app, its server role and port 587, as separate from relaying between servers.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 6409 is updated by RFC 8314, which adds port 465; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: "most of it" allows for the encryption around it and for the encoded parts of messages and logins.

### units[0].learn.terms[0] ("term-outgoing") — ✅

Text: Outgoing mail server: The server your mail app sends your messages to

- `rfc-8314` §2
  > The term "Mail Submission Server" refers to a server for the protocol specified in [RFC6409] (or
  > one of its predecessors or successors) for submission of outgoing messages for delivery to
  > recipients.
- `rfc-6409` §2.1
  > An MSA acts as a submission server to accept messages from MUAs, and it either delivers them or
  > acts as an SMTP client to relay them to an MTA.
- `microsoft-outlook-com-settings` §POP, IMAP, and SMTP settings for Outlook.com
  > Incoming and outgoing servers are the same.
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: RFC 6409 defines message submission from a mail app, its server role and port 587, as separate from relaying between servers.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later; RFC 6409 is updated by RFC 8314, which adds port 465. The vendor pages are live and describe current practice.

### units[0].learn.terms[1] ("term-ehlo") — ✅

Text: EHLO: The command a sender starts with, asking what the server supports

- `rfc-5321` §3.2
  > the client normally sends the EHLO command to the server, indicating the client's identity. …
  > use of EHLO indicates that the client is able to process service extensions and requests that
  > the server provide a list of the extensions it supports.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: in the ordinary case; the older HELO is the exception it leaves out.

### units[0].learn.terms[2] ("term-auth") — ✅

Text: AUTH: How your app logs in, so the server knows you may send

- `rfc-4954` §1
  > an SMTP client may indicate an authentication mechanism to the server, perform an authentication
  > protocol exchange
- `rfc-6409` §3.3
  > Numerous methods have been used to ensure that only authorized users are able to submit
  > messages. … It allows the MSA to determine an authorization identity for the message submission
- Note: RFC 4954 defines the AUTH extension, its command and its 235 reply.
- Note: RFC 6409 defines message submission from a mail app, its server role and port 587, as separate from relaying between servers.
- Note: Currency: no RFC cited here is obsoleted; RFC 4954 is updated by RFC 5248, on registering enhanced status codes only; RFC 6409 is updated by RFC 8314, which adds port 465.
- Note: other ways to authorize a sender exist (§3.3 lists them); AUTH is the ordinary one.

### units[0].learn.terms[3] ("term-envelope") — ✅

Text: MAIL FROM, RCPT TO: The envelope: the addresses servers deliver by, separate from the From and To you see

- `rfc-5321` §3.3
  > RCPT TO:<forward-path> … identifying one recipient.
- `rfc-5321` §2.3.1
  > A mail object contains an envelope and content. … It consists of an originator address … one or
  > more recipient addresses
- `rfc-5321` §7.2
  > There is no inherent relationship between either "reverse" (from MAIL, SAML, etc., commands) or
  > "forward" (RCPT) addresses in the SMTP transaction ("envelope") and the addresses in the header
  > section.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.terms[4] ("term-data") — ✅

Text: DATA: The command that sends the message itself

- `rfc-5321` §3.3
  > Then, a DATA command initiates transfer of the mail data
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.terms[5] ("term-reply") — ✅

Text: Reply code: The three-digit answer to each command

- `rfc-5321` §4.2
  > Every command MUST generate exactly one reply. … An SMTP reply consists of a three digit number
  > (transmitted as three numeric characters) followed by some text unless specified otherwise in
  > this document.
- `rfc-5321` §2.4
  > All replies begin with a three digit numeric code.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: a text usually follows the number, and the opening 220 answers no command; both are left out.

### units[0].learn.terms[6] ("term-mx") — ✅

Text: MX record: The DNS record naming the server that takes a domain’s mail

- `rfc-5321` §5.1
  > The lookup first attempts to locate an MX record associated with the name. … That domain name,
  > when queried, MUST return at least one address record (e.g., A or AAAA RR) that gives the IP
  > address of the SMTP server to which the message should be directed.
- `rfc-1035` §3.3.9
  > A <domain-name> which specifies a host willing to act as a mail exchange for the owner name.
- `rfc-5321` §1.1
  > The Mail eXchanger mechanisms of the domain name system (RFC 1035 [2], RFC 974 [12], and Section
  > 5 of this document) are used to identify the appropriate next-hop destination for a message
  > being transported.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 1035 defines the DNS protocol, the MX record and DNS over UDP.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 1035: it has many updates; none changes the point used here (RFC 7766 requires TCP support as well, and UDP stays in use).

### units[0].learn.terms[7] ("term-starttls") — ✅

Text: STARTTLS: The command that turns on TLS encryption for a plain connection

- `rfc-8314` §3
  > With STARTTLS, the client establishes a cleartext application session and determines whether to
  > issue a STARTTLS command based on server capabilities and client configuration. If the client
  > issues a STARTTLS command, a TLS handshake follows that can upgrade the connection.
- `rfc-3207` §4
  > After receiving a 220 response to a STARTTLS command, the client MUST start the TLS negotiation
  > before giving any other SMTP commands.
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: RFC 3207 defines the STARTTLS command for SMTP and what follows it.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later; RFC 3207 is updated by RFC 7817, on certificate checks only.

### units[0].learn.pattern ("pattern") — ✅

Text: EHLO, MAIL FROM, RCPT TO, DATA, 250. Both steps follow this order, app to server and server to server.

- `rfc-5321` §4.1.4
  > A session that will contain mail transactions MUST first be initialized by the use of the EHLO
  > command. … a mail transaction consists of a transaction beginning command, one or more RCPT
  > commands, and a DATA command, in that order.
- `rfc-5321` §3.3
  > When the end of text is successfully received and stored, the SMTP-receiver sends a "250 OK"
  > reply.
- `rfc-6409` §3.1
  > Port 587 is reserved for email message submission as specified in this document. Messages
  > received on this port are defined to be submissions. The protocol used is ESMTP [SMTP-MTA], with
  > additional restrictions or allowances as specified here.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 6409 defines message submission from a mail app, its server role and port 587, as separate from relaying between servers.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 6409 is updated by RFC 8314, which adds port 465.
- Note: it leaves out the login and STARTTLS that come in between, and the 250 that answers each earlier command.

### units[0].learn.why[0] ("why-1") — ✅

Text: Every mail server speaks SMTP, so anyone can email anyone, whatever app or provider each person uses.

- `rfc-5598` §1.1
  > A precept to the design of mail over the open Internet is permitting User-to-User and MTA-to-MTA
  > interoperability without prior, direct arrangement between the independent administrative
  > authorities responsible for handling a message. All participants rely on having the core
  > services universally supported and accessible
- `rfc-8314` §7.3
  > This registration made no sense, as the SMTP transport MX infrastructure has no way to specify a
  > port, so port 25 is always used.
- `rfc-5321` §1.1
  > The objective of the Simple Mail Transfer Protocol (SMTP) is to transfer mail reliably and
  > efficiently.
- `rfc-5321` §4.5.1
  > In order to make SMTP workable, the following minimum implementation MUST be provided by all
  > receivers.
- `rfc-5321` §7.9
  > If sites take excessive advantage of the right to reject traffic, the ubiquity of email
  > availability (one of the strengths of the Internet) will be threatened
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: it leaves out that a server may refuse a sender, which the lesson says elsewhere. RFC 5598 and RFC 5321 each support it, and are different documents.

### units[0].learn.why[1] ("why-2") — ✅

Text: SMTP only sends, though.

- `rfc-5321` §1.1
  > The objective of the Simple Mail Transfer Protocol (SMTP) is to transfer mail reliably and
  > efficiently.
- `rfc-5321` §2.3.10
  > A "delivery" SMTP system is one that receives mail from a transport service environment and
  > passes it to a mail user agent or deposits it in a message store that a mail user agent is
  > expected to subsequently access.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: "only sends" is meant against collecting mail, which the next sentence explains; the receiving server also uses SMTP, which this leaves unsaid.

### units[0].learn.why[2] ("why-3") — ✅

Text: Collecting mail from your mailbox is a different job, done by POP3 or IMAP.

- `rfc-5321` §2.3.10
  > A "delivery" SMTP system is one that receives mail from a transport service environment and
  > passes it to a mail user agent or deposits it in a message store that a mail user agent is
  > expected to subsequently access.
- `rfc-1939` §1
  > Usually, this means that the POP3 protocol is used to allow a workstation to retrieve mail that
  > the server is holding for it.
- `rfc-9051` §Abstract
  > The Internet Message Access Protocol Version 4rev2 (IMAP4rev2) allows a client to access and
  > manipulate electronic mail messages on a server.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 1939 defines POP3.
- Note: RFC 9051 defines the current IMAP, version 4rev2.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 1939 is updated by RFCs 1957, 2449, 6186 and 8314, none of which changes its purpose.
- Note: it leaves out webmail and providers' own app protocols; it does not say these two are the only ways.

### units[0].learn.deep[0] ("deep-1", Learn's Go deeper) — ✅

Text: On its own, SMTP doesn’t check who a message is really from.

- `rfc-5321` §7.1
  > so does the knowledge that SMTP mail inherently cannot be authenticated, or integrity checks
  > provided, at the transport level.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.deep[1] ("deep-2", Learn's Go deeper) — ✅

Text: SPF lists the servers allowed to send for a domain, DKIM signs each message, and DMARC says what to do when those checks fail.

- `rfc-7208` §1
  > Compliant ADMDs publish Sender Policy Framework (SPF) records in the DNS specifying which hosts
  > are permitted to use their names
- `rfc-6376` §Abstract
  > Assertion of responsibility is validated through a cryptographic signature and by querying the
  > Signer's domain directly to retrieve the appropriate public key.
- `rfc-9989` §Abstract
  > DMARC permits the owner of an email's Author Domain to enable validation of the domain's use to
  > indicate the Domain Owner's or Public Suffix Operator's message handling preference regarding
  > failed validation
- Note: RFC 7208 defines SPF.
- Note: RFC 6376 defines DKIM signatures.
- Note: RFC 9989 defines DMARC, and replaced RFC 7489.
- Note: Currency: no RFC cited here is obsoleted; RFC 7208 is updated by RFCs 7372, 8553 and 8616, on codes and naming; RFC 6376 is updated by RFCs 8301, 8463, 8553 and 8616, on algorithms and naming.
- Note: the domain owner states the DMARC preference and the receiver may choose otherwise; that is left out.

### units[0].learn.deep[2] ("deep-codes", Learn's Go deeper) — ✅

Text: Codes worth knowing: 220 ready, 221 bye, 235 logged in, 250 OK, 354 send the message, 421 try later, 550 no such mailbox.

- `rfc-5321` §4.2.3
  > 220 <domain> Service ready … 221 <domain> Service closing transmission channel … 250 Requested
  > mail action okay, completed … 354 Start mail input; end with <CRLF>.<CRLF> … 421 <domain>
  > Service not available, closing transmission channel … 550 Requested action not taken: mailbox
  > unavailable (e.g., mailbox not found, no access, or command rejected for policy reasons)
- `rfc-4954` §6
  > 235 2.7.0 Authentication Succeeded
- `rfc-5321` §4.2.1
  > However, the error condition is temporary, and the action may be requested again.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 4954 defines the AUTH extension, its command and its 235 reply.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 4954 is updated by RFC 5248, on registering enhanced status codes only.
- Note: 550 also covers refusals under a server's own rules; the list gives its best-known meaning.

### units[0].learn.facts[0] ("fact-ports") — ✅

Text: Ports: 25 between servers, 587 (STARTTLS) and 465 (TLS) from apps

- `rfc-8314` §3.3
  > When a TCP connection is established for the "submissions" service (default port 465), a TLS
  > handshake begins immediately.
- `rfc-8314` §7.3
  > This registration made no sense, as the SMTP transport MX infrastructure has no way to specify a
  > port, so port 25 is always used.
- `iana-ports` §Registry
  > smtp 25 tcp Simple Mail Transfer … submissions 465 tcp Message Submission over TLS … submission
  > 587 tcp Message Submission
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: the IANA registry is the record that assigns port numbers to services.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later. The IANA registry is the live one.
- Note: the registry gives the three ports and their services; RFC 8314 gives which ones are for apps and how each uses TLS.

### units[0].learn.facts[1] ("fact-commands") — ✅

Text: Commands: EHLO, AUTH, MAIL FROM, RCPT TO, DATA, QUIT

- `rfc-5321` §4.1.1.1
  > A client SMTP SHOULD start an SMTP session by issuing the EHLO command.
- `rfc-5321` §3.3
  > MAIL FROM:<reverse-path> … RCPT TO:<forward-path> … DATA <CRLF>
- `rfc-5321` §4.1.1.10
  > This command specifies that the receiver MUST send a "221 OK" reply, and then close the
  > transmission channel.
- `rfc-4954` §3
  > A new [SMTP] verb "AUTH" is defined.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 4954 defines the AUTH extension, its command and its 235 reply.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 4954 is updated by RFC 5248, on registering enhanced status codes only.

### units[0].learn.facts[2] ("fact-codes") — ✅

Text: Codes: 2xx done, 3xx go on, 4xx try later, 5xx failed

- `rfc-5321` §4.2.1
  > 2yz Positive Completion reply … The requested action has been successfully completed. … 3yz
  > Positive Intermediate reply … The SMTP client should send another command specifying this
  > information. … 4yz Transient Negative Completion reply … the SMTP client SHOULD try again. … 5yz
  > Permanent Negative Completion reply … The command was not accepted and the requested action did
  > not occur.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.facts[3] ("fact-checks") — ✅

Text: Checks: SPF, DKIM, DMARC

- `rfc-7208` §1
  > Compliant ADMDs publish Sender Policy Framework (SPF) records in the DNS specifying which hosts
  > are permitted to use their names
- `rfc-6376` §Abstract
  > Assertion of responsibility is validated through a cryptographic signature and by querying the
  > Signer's domain directly to retrieve the appropriate public key.
- `rfc-9989` §Abstract
  > DMARC permits the owner of an email's Author Domain to enable validation of the domain's use to
  > indicate the Domain Owner's or Public Suffix Operator's message handling preference regarding
  > failed validation
- Note: RFC 7208 defines SPF.
- Note: RFC 6376 defines DKIM signatures.
- Note: RFC 9989 defines DMARC, and replaced RFC 7489.
- Note: Currency: no RFC cited here is obsoleted; RFC 7208 is updated by RFCs 7372, 8553 and 8616, on codes and naming; RFC 6376 is updated by RFCs 8301, 8463, 8553 and 8616, on algorithms and naming.

### units[0].learn.facts[4] ("fact-greeting") — ✅

Text: Who speaks first: the server, with its 220 greeting

- `rfc-5321` §3.1
  > An SMTP session is initiated when a client opens a connection to a server and the server
  > responds with an opening message. … in the connection greeting reply after the 220 code
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.facts[5] ("fact-content") — ✅

Text: The message: headers such as Subject, From and To, then the body

- `rfc-5321` §2.3.1
  > The SMTP content is sent in the SMTP DATA protocol unit and has two parts: the header section
  > and the body.
- `rfc-5321` §3.3
  > the mail data include the header fields such as those named Date, Subject, To, Cc, and From.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.facts[6] ("fact-defined") — ✅

Text: Defined in: RFC 5321

- `rfc-5321` §1.2
  > This document is a specification of the basic protocol for the Internet electronic mail
  > transport.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: RFC 5321 is the current SMTP specification. Its successor is an approved draft, not yet an RFC.

### units[0].learn.facts[7] ("fact-tcp") — ✅

Text: TCP connection: an agreed two-way path for data between two computers, opened by a handshake of three messages (SYN, SYN-ACK, ACK); port numbers say which program the data is for

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection. … TCP Peer A begins
  > by sending a SYN segment … TCP Peer B sends a SYN and acknowledges the SYN it received from TCP
  > Peer A. … At line 4, TCP Peer A responds with an empty segment containing an ACK for TCP Peer
  > B's SYN
- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections … TCP uses port numbers to identify
  > application services and to multiplex distinct flows between hosts.
- Note: RFC 9293 defines TCP, its handshake and its port numbers.
- Note: Currency: no RFC cited here is obsoleted.

### units[0].learn.facts[8] ("fact-rides") — ✅

Text: SMTP rides on: TCP; from an app, inside TLS

- `rfc-5321` §1.1
  > While this document specifically discusses transport over TCP, other transports are possible.
- `rfc-5321` §4.5.4.2
  > The SMTP server SHOULD attempt to keep a pending listen on the SMTP port (specified by IANA as
  > port 25) at all times. This requires the support of multiple incoming TCP connections for SMTP.
- `rfc-8314` §3.3
  > Once the TLS session is established, Message Submission protocol data [RFC6409] is exchanged as
  > TLS application data for the remainder of the TCP connection.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later.
- Note: on port 587 the first few lines come before TLS starts, which is left out; between servers TLS may be added too, and the lesson says so elsewhere.

### units[0].learn.facts[9] ("fact-implicit") — ✅

Text: Port 465: TLS starts as soon as the connection opens (implicit TLS)

- `rfc-8314` §2
  > The term "Implicit TLS" refers to the automatic negotiation of TLS whenever a TCP connection is
  > made on a particular TCP port that is used exclusively by that server for TLS connections.
- `rfc-8314` §3.3
  > When a TCP connection is established for the "submissions" service (default port 465), a TLS
  > handshake begins immediately.
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later.

### units[0].learn.facts[10] ("fact-tls") — ✅

Text: TLS encryption: a handshake that agrees on keys: the ClientHello asks for an encrypted connection and offers encryption methods; the server picks one and answers with ServerHello, its certificate (which proves who it is) and Finished, and the app checks the certificate’s name; after it, everything is encrypted, readable only by the two ends

- `rfc-9846` §2
  > Once the handshake is complete, the peers use the established keys to protect the
  > application-layer traffic. … In the Key Exchange phase, the client sends the ClientHello … It
  > then responds with its own ServerHello (Section 4.2.3), which indicates the negotiated
  > connection parameters. The combination of the ClientHello and the ServerHello determines the
  > shared keys.
- `rfc-9846` §1
  > Data sent over the channel after establishment is only visible to the endpoints.
- `rfc-8314` §3.3
  > Clients MUST implement the certificate validation mechanism described in [RFC7817].
- `rfc-3207` §4.1
  > A SMTP client would probably only want to authenticate an SMTP server whose server certificate
  > has a domain name that is the domain name that the client thought it was connecting to.
- `rfc-7817` §3
  > MUST check its understanding of the server identity (client's reference identifiers) against the
  > server's identity as presented in the server Certificate message in order to prevent
  > man-in-the-middle attacks.
- Note: RFC 9846 defines TLS 1.3 and its handshake; it replaced earlier TLS specifications.
- Note: RFC 8314 defines TLS for mail submission: implicit TLS, the submissions service on port 465, and STARTTLS on port 587 beside it.
- Note: RFC 3207 defines the STARTTLS command for SMTP and what follows it.
- Note: RFC 7817 defines how a mail client checks a server's certificate.
- Note: Currency: no RFC cited here is obsoleted; RFC 8314 is updated by RFC 8997, which only raises the TLS version to 1.2 or later; RFC 3207 is updated by RFC 7817, on certificate checks only.
- Note: it leaves out the smaller handshake messages, the client's own Finished and resumed sessions without a certificate. It keeps the name check to the app, which matches RFC 7817.

### units[0].learn.facts[11] ("fact-plain") — ✅

Text: Logging in: AUTH PLAIN sends the name and password as they are, so it belongs inside TLS

- `rfc-4616` §2
  > The client presents the authorization identity (identity to act as), followed by a NUL (U+0000)
  > character, followed by the authentication identity (identity whose password will be used),
  > followed by a NUL (U+0000) character, followed by the clear-text password.
- `rfc-4616` §1
  > The PLAIN mechanism should not be used without adequate data security protection as this
  > mechanism affords no integrity or confidentiality protections itself.
- `rfc-4954` §4
  > Server sites SHOULD NOT use any configuration which permits a plaintext password mechanism
  > without such a protection mechanism against password snooping.
- Note: RFC 4616 defines the PLAIN sign-in mechanism.
- Note: RFC 4954 defines the AUTH extension, its command and its 235 reply.
- Note: Currency: no RFC cited here is obsoleted; RFC 4616 is updated by RFC 8996, which only retires old TLS versions; RFC 4954 is updated by RFC 5248, on registering enhanced status codes only.

### units[0].learn.facts[12] ("fact-ehlo-name") — ✅

Text: Name in EHLO: the sender’s own name, or its address in square brackets when it has no name

- `rfc-5321` §2.3.5
  > The domain name given in the EHLO command MUST be either a primary host name (a domain name that
  > resolves to an address RR) or, if the host has no name, an address literal
- `rfc-5321` §4.1.1.1
  > A client SMTP SHOULD start an SMTP session by issuing the EHLO command.
- `rfc-5321` §4.1.3
  > For IPv4 addresses, this form uses four small decimal integers separated by dots and enclosed by
  > brackets such as [123.255.37.2]
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: §2.3.5 and §4.1.3 give the two forms in turn.

### units[0].learn.facts[13] ("fact-end") — ✅

Text: Message ends with: a line holding a single dot (354 asks for it)

- `rfc-5321` §4.1.1.4
  > The mail data are terminated by a line containing only a period
- `rfc-5321` §4.2.3
  > 354 Start mail input; end with <CRLF>.<CRLF>
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.facts[14] ("fact-250") — ✅

Text: 250 after the message: the server has taken the message: it delivers it, or tells you if it can’t

- `rfc-5321` §4.1.1.4
  > In sending a positive "250 OK" completion reply to the end of data indication, the receiver
  > takes full responsibility for the message (see Section 6.1).
- `rfc-5321` §4.2.5
  > it accepts responsibility for: … delivering the message (if the recipient mailbox exists) …
  > returning appropriate notification to the sender of the original message
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.facts[15] ("fact-mx") — ✅

Text: MX (mail exchanger) lookup: a DNS question to a resolver, usually by UDP to port 53; the answer names the mail server with a priority (lowest first), often with its address; with no MX record, senders use the domain’s own address (its A record)

- `rfc-5321` §5.1
  > The lookup first attempts to locate an MX record associated with the name. … If an empty list of
  > MXs is returned, the address is treated as if it was associated with an implicit MX RR, with a
  > preference of 0, pointing to that host.
- `rfc-1035` §3.3.9
  > Lower values are preferred. … MX records cause type A additional section processing for the host
  > specified by EXCHANGE.
- `rfc-1035` §4.2.1
  > Messages sent using UDP user server port 53 (decimal). … UDP is not acceptable for zone
  > transfers, but is the recommended method for standard queries in the Internet.
- `rfc-5321` §1.1
  > The Mail eXchanger mechanisms of the domain name system (RFC 1035 [2], RFC 974 [12], and Section
  > 5 of this document) are used to identify the appropriate next-hop destination for a message
  > being transported.
- `rfc-1035` §2.1
  > domain names are useful as arguments to a local agent, called a resolver, which retrieves
  > information associated with the domain name.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 1035 defines the DNS protocol, the MX record and DNS over UDP.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 1035: it has many updates; none changes the point used here (RFC 7766 requires TCP support as well, and UDP stays in use).
- Note: the domain's own address may be an IPv6 one, which is left out.

### units[0].learn.facts[16] ("fact-pipelining") — ✅

Text: PIPELINING: sending several commands without waiting for each reply, once the EHLO reply offers it

- `rfc-2920` §3
  > responds with code 250 to the EHLO command, and the response includes the EHLO keyword value
  > PIPELINING, then the server SMTP has indicated that it can accommodate SMTP command pipelining.
- `rfc-2920` §3.1
  > the client SMTP may then elect to transmit groups of SMTP commands in batches without waiting
  > for a response to each individual command.
- Note: RFC 2920 defines the PIPELINING extension.
- Note: Currency: no RFC cited here is obsoleted.

### units[0].learn.facts[17] ("fact-ehlo-again") — ✅

Text: After STARTTLS: the session starts over, so the sender sends EHLO again

- `rfc-3207` §4.2
  > Upon completion of the TLS handshake, the SMTP protocol is reset to the initial state … The
  > client SHOULD send an EHLO command as the first command after a successful TLS negotiation.
- Note: RFC 3207 defines the STARTTLS command for SMTP and what follows it.
- Note: Currency: no RFC cited here is obsoleted; RFC 3207 is updated by RFC 7817, on certificate checks only.

### units[0].learn.facts[18] ("fact-received") — ✅

Text: Received:: each server that takes the message adds a line at the top of its headers

- `rfc-5321` §4.4
  > When an SMTP server receives a message for delivery or further processing, it MUST insert trace
  > ("time stamp" or "Received") information at the beginning of the message content … SMTP servers
  > MUST prepend Received lines to messages
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.facts[19] ("fact-relay") — ✅

Text: Between servers: no login: a server takes mail for its own users, and can still refuse it under its own rules

- `rfc-6409` §1
  > In order to permit unconstrained communications, SMTP is not often authenticated during message
  > relay.
- `rfc-6409` §3.2
  > For example, some sites might configure their MTAs to reject all RCPT commands for messages that
  > do not reference local users
- `rfc-5321` §7.9
  > It is a well-established principle that an SMTP server may refuse to accept mail for any
  > operational or technical reason that makes sense to the site providing the server.
- Note: RFC 6409 defines message submission from a mail app, its server role and port 587, as separate from relaying between servers.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 6409 is updated by RFC 8314, which adds port 465; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.facts[20] ("fact-osi") — ✅

Text: OSI layer: 7, application

- `paloalto-layer-7` §How does Layer 7 handle different application protocols?
  > For instance, HTTP is used for web browsing, SMTP for email, and FTP for file transfers.
- `paloalto-layer-7` §What Is Layer 7?
  > Layer 7 is the application layer and highest level of the Open Systems Interconnection (OSI)
  > model
- `cloudflare-layer-7` §What does layer 7 do?
  > API calls and responses belong to this layer, and some of the main protocols used are HTTP and
  > SMTP (Simple Mail Transfer Protocol, which email applications use).
- Note: The vendor pages are live and describe current practice.
- Note: two independent publishers, Palo Alto Networks and Cloudflare, each place SMTP at layer 7 of the OSI model. Both are vendors' own explainer pages.

### units[0].learn.facts[21] ("fact-name") — ✅

Text: Stands for: Simple Mail Transfer Protocol

- `rfc-5321` §1.1
  > The objective of the Simple Mail Transfer Protocol (SMTP) is to transfer mail reliably and
  > efficiently.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].learn.facts[22] ("fact-ehlo-reply") — ✅

Text: Reply to EHLO: the server lists what it supports

- `rfc-5321` §3.2
  > requests that the server provide a list of the extensions it supports.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].practice[0].options[0] (question "find-server") — ✅

Text: Option (the answer): It asks DNS for example.org’s MX record. Feedback: Right. The MX record names the server that takes example.org’s mail.

- `rfc-5321` §5.1
  > The lookup first attempts to locate an MX record associated with the name. … That domain name,
  > when queried, MUST return at least one address record (e.g., A or AAAA RR) that gives the IP
  > address of the SMTP server to which the message should be directed.
- `rfc-1035` §3.3.9
  > A <domain-name> which specifies a host willing to act as a mail exchange for the owner name.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 1035 defines the DNS protocol, the MX record and DNS over UDP.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 1035: it has many updates; none changes the point used here (RFC 7766 requires TCP support as well, and UDP stays in use).

### units[0].practice[0].options[1] (question "find-server") — ✅

Text: Option (not the answer): It sends a copy to every mail server. Feedback: Not quite. It sends to one server, the one DNS names in example.org’s MX record.

- `rfc-5321` §5.1
  > The lookup first attempts to locate an MX record associated with the name. … That domain name,
  > when queried, MUST return at least one address record (e.g., A or AAAA RR) that gives the IP
  > address of the SMTP server to which the message should be directed.
- `rfc-1035` §3.3.9
  > A <domain-name> which specifies a host willing to act as a mail exchange for the owner name.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 1035 defines the DNS protocol, the MX record and DNS over UDP.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 1035: it has many updates; none changes the point used here (RFC 7766 requires TCP support as well, and UDP stays in use).
- Note: with several MX records it tries them in turn, still one server at a time.

### units[0].practice[0].options[2] (question "find-server") — ✅

Text: Option (not the answer): Sam’s app tells it. Feedback: Not quite. Sam’s app isn’t involved yet. Your server finds Sam’s server through DNS, with the MX record.

- `rfc-5321` §5.1
  > The lookup first attempts to locate an MX record associated with the name. … That domain name,
  > when queried, MUST return at least one address record (e.g., A or AAAA RR) that gives the IP
  > address of the SMTP server to which the message should be directed.
- `rfc-5321` §2.3.10
  > A "delivery" SMTP system is one that receives mail from a transport service environment and
  > passes it to a mail user agent or deposits it in a message store that a mail user agent is
  > expected to subsequently access.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

### units[0].practice[1].options[0] (question "queued") — ✅

Text: Option (not the answer): Sam has read the message. Feedback: Not quite. 250 queued only means your server has taken the message. It says nothing about whether Sam has read it.

- `rfc-5321` §4.1.1.4
  > either the message is accepted by the server for delivery and a positive response is returned or
  > it is not accepted and a failure reply is returned.
- `rfc-5321` §4.2.5
  > it accepts responsibility for: … delivering the message (if the recipient mailbox exists)
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- Note: accepting a message is all the reply reports; the source gives it no meaning about reading.

### units[0].practice[1].options[1] (question "queued") — ✅

Text: Option (the answer): Your mail server has the message and will deliver it. Feedback: Yes. Your app’s part is done; your server takes it from there.

- `rfc-5321` §4.1.1.4
  > either the message is accepted by the server for delivery and a positive response is returned or
  > it is not accepted and a failure reply is returned. … In sending a positive "250 OK" completion
  > reply to the end of data indication, the receiver takes full responsibility for the message (see
  > Section 6.1).
- `rfc-6409` §2.1
  > An MSA acts as a submission server to accept messages from MUAs, and it either delivers them or
  > acts as an SMTP client to relay them to an MTA.
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: RFC 6409 defines message submission from a mail app, its server role and port 587, as separate from relaying between servers.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC; RFC 6409 is updated by RFC 8314, which adds port 465.
- Note: it leaves out that delivery can still fail, in which case the server reports back, as the lesson says elsewhere.

### units[0].practice[1].options[2] (question "queued") — ✅

Text: Option (not the answer): It failed and is coming back to you. Feedback: Not quite. Failures start with 4 or 5. A 2 in front means it worked.

- `rfc-5321` §4.2.1
  > 2yz Positive Completion reply … The requested action has been successfully completed. … 4yz
  > Transient Negative Completion reply … 5yz Permanent Negative Completion reply
- Note: RFC 5321 defines SMTP itself: its commands, replies, envelope, order, trace lines and how it finds the next server.
- Note: Currency: no RFC cited here is obsoleted; RFC 5321 is updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.

## Traced, example, analogy and unbacked parts

The sheet has no analogy. Each example holds only RFC 5737 addresses and example names. The scene and events also use the private address 192.168.1.100, which is clearly example data.

- title — unbacked — ✅
- units[0].name — unbacked — ✅
- backing (the lesson's subtitle and summary) — traced — ✅
- units[0].backing (the unit's full name and purpose) — traced — ✅
- units[0].scene.backing (the scene) — traced — ✅
- units[0].overview.hookBacking (the Overview hook) — traced — ✅
- units[0].overview.backing (the Overview description) — traced — ✅
- units[0].overview.facts[0] (Overview fact "Used for") — traced — ✅
- units[0].overview.facts[1] (Overview fact "Ports") — traced — ✅
- units[0].overview.facts[2] (Overview fact "Replies") — traced — ✅
- units[0].overview.facts[3] (Overview fact "Finds the next server with") — traced — ✅
- units[0].overview.facts[4] (Overview fact "OSI layer") — traced — ✅
- units[0].overview.facts[5] (Overview fact "This example") — example — ✅
- units[0].steps[0] (step "tcp-and-tls-handshake") — traced — ✅
- units[0].steps[0].facts[0] (step "tcp-and-tls-handshake", fact "To") — example — ✅
- units[0].steps[0].facts[1] (step "tcp-and-tls-handshake", fact "Port") — traced — ✅
- units[0].steps[0].facts[2] (step "tcp-and-tls-handshake", fact "Messages") — traced — ✅
- units[0].steps[0].facts[3] (step "tcp-and-tls-handshake", fact "Why encrypted") — traced — ✅
- units[0].steps[0].events[0] (event "m1") — traced — ✅
- units[0].steps[0].events[1] (event "m2") — traced — ✅
- units[0].steps[0].events[2] (event "m3") — traced — ✅
- units[0].steps[0].events[3] (event "m4") — traced — ✅
- units[0].steps[0].events[4] (event "m5") — traced — ✅
- units[0].steps[1] (step "ehlo-and-authentication") — traced — ✅
- units[0].steps[1].facts[0] (step "ehlo-and-authentication", fact "Greeting") — traced — ✅
- units[0].steps[1].facts[1] (step "ehlo-and-authentication", fact "Extended hello") — traced — ⚠️. The label gives the full form of EHLO. Neither part it traces to (term-ehlo, fact-ehlo-name) gives that name: they say what EHLO does and what name it carries. The full form is stated only in this step's own Go deeper, which is not among its traces.
- units[0].steps[1].facts[2] (step "ehlo-and-authentication", fact "Log in") — traced — ✅
- units[0].steps[1].facts[3] (step "ehlo-and-authentication", fact "Codes") — traced — ✅
- units[0].steps[1].events[0] (event "m6") — traced — ✅
- units[0].steps[1].events[1] (event "m7") — traced — ✅
- units[0].steps[1].events[2] (event "m8") — traced — ✅
- units[0].steps[1].events[3] (event "m9") — traced — ✅
- units[0].steps[1].events[4] (event "m10") — traced — ✅
- units[0].steps[2] (step "message-submission") — traced — ✅
- units[0].steps[2].facts[0] (step "message-submission", fact "Envelope") — traced — ✅
- units[0].steps[2].facts[1] (step "message-submission", fact "Message") — traced — ✅
- units[0].steps[2].facts[2] (step "message-submission", fact "Ends with") — traced — ✅
- units[0].steps[2].facts[3] (step "message-submission", fact "Result") — traced — ✅
- units[0].steps[2].events[0] (event "m11") — traced — ✅
- units[0].steps[2].events[1] (event "m12") — traced — ✅
- units[0].steps[2].events[2] (event "m13") — traced — ✅
- units[0].steps[2].events[3] (event "m14") — traced — ✅
- units[0].steps[2].events[4] (event "m15") — traced — ✅
- units[0].steps[2].events[5] (event "m16") — traced — ✅
- units[0].steps[2].events[6] (event "m17") — traced — ✅
- units[0].steps[2].events[7] (event "m18") — traced — ✅
- units[0].steps[2].events[8] (event "trip-1") — traced — ✅
- units[0].steps[3] (step "mx-lookup") — traced — ✅
- units[0].steps[3].facts[0] (step "mx-lookup", fact "Question") — traced — ✅
- units[0].steps[3].facts[1] (step "mx-lookup", fact "Answer") — traced — ✅
- units[0].steps[3].facts[2] (step "mx-lookup", fact "Its address") — example — ✅
- units[0].steps[3].facts[3] (step "mx-lookup", fact "No MX?") — traced — ✅
- units[0].steps[3].events[0] (event "m19") — traced — ✅
- units[0].steps[3].events[1] (event "m20") — traced — ✅
- units[0].steps[3].events[2] (event "trip-2") — traced — ✅
- units[0].steps[4] (step "server-relay-and-starttls") — traced — ✅. That port 25 starts unencrypted follows from term-starttls, a command for a plain connection, used here.
- units[0].steps[4].facts[0] (step "server-relay-and-starttls", fact "To") — example — ✅
- units[0].steps[4].facts[1] (step "server-relay-and-starttls", fact "Port") — traced — ✅
- units[0].steps[4].facts[2] (step "server-relay-and-starttls", fact "Encryption") — traced — ✅
- units[0].steps[4].facts[3] (step "server-relay-and-starttls", fact "No login") — traced — ✅
- units[0].steps[4].events[0] (event "m21") — traced — ✅
- units[0].steps[4].events[1] (event "m22") — traced — ✅
- units[0].steps[4].events[2] (event "m23") — traced — ✅
- units[0].steps[4].events[3] (event "m24") — traced — ✅
- units[0].steps[4].events[4] (event "m25") — traced — ✅
- units[0].steps[4].events[5] (event "m26") — traced — ✅
- units[0].steps[4].events[6] (event "m27") — traced — ✅
- units[0].steps[4].events[7] (event "m28") — traced — ✅
- units[0].steps[4].events[8] (event "m29") — traced — ✅
- units[0].steps[4].events[9] (event "m30") — traced — ✅
- units[0].steps[5] (step "message-delivery") — traced — ✅. "to save time" only spells out not waiting for each reply (fact-pipelining).
- units[0].steps[5].facts[0] (step "message-delivery", fact "Sent together") — traced — ✅
- units[0].steps[5].facts[1] (step "message-delivery", fact "Replies") — traced — ✅
- units[0].steps[5].facts[2] (step "message-delivery", fact "Result") — traced — ⚠️. It says a 250 means the message is in Sam's mailbox. The parts it traces to say only that the server has taken the message and will deliver it, or report that it can't (fact-250), and that mail is collected from a mailbox (why-3). RFC 5321 §4.1.1.4 and §4.2.5 also make the 250 an acceptance, with delivery still the server's job to do. A beginner would take the code as proof that the message reached the mailbox.
- units[0].steps[5].facts[3] (step "message-delivery", fact "Collected later by") — traced — ✅
- units[0].steps[5].events[0] (event "m31") — traced — ✅
- units[0].steps[5].events[1] (event "m32") — traced — ✅
- units[0].steps[5].events[2] (event "m33") — traced — ✅
- units[0].steps[5].events[3] (event "m34") — traced — ⚠️. Its plain line says the 250 means the message was delivered to Sam's mailbox. That is the same outcome beyond fact-250 and why-3 as the step's "Result" fact: the 250 says Sam's server has accepted the message, as this step's own narrative puts it.
- units[0].steps[5].events[4] (event "trip-3") — traced — ✅. Read as this leg having reached Sam's server, which is what the row names; if the wording of m34 changes, this row should keep step with it.
- units[0].practice[0].prompt (question "find-server") — unbacked — ✅
- units[0].practice[1].prompt (question "queued") — unbacked — ✅

## Sources

- `cloudflare-layer-7`: current, 2026-12-25: live explainer page, read in the browser because the site refuses a command-line read.
- `google-app-passwords`: current, 2026-12-25: live help page. It says app passwords are no longer recommended in most cases, and still offers them.
- `google-lsa-oauth`: current, 2026-12-25: live help page, on the change that took effect in March 2025.
- `iana-ports`: current, 2026-12-25: live registry, read in its text form. Its smtp entry already points to the approved successor draft of RFC 5321.
- `microsoft-app-passwords`: current, 2026-12-25: live support page; the cited address forwards to its newer address on the same site.
- `microsoft-azure-outbound-smtp`: current, 2026-12-25: live documentation, last updated 2026-03-27; the cited address forwards to its newer address on the same site.
- `microsoft-outlook-com-settings`: current, 2026-12-25: live support page.
- `paloalto-layer-7`: current, 2026-12-25: live explainer page.
- `rfc-1035`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted; it has many updates; none changes the point used here (RFC 7766 requires TCP support as well, and UDP stays in use).
- `rfc-1870`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted.
- `rfc-1939`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted; updated by RFCs 1957, 2449, 6186 and 8314, none of which changes its purpose.
- `rfc-2920`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted.
- `rfc-3207`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted; updated by RFC 7817, on certificate checks only.
- `rfc-4616`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted; updated by RFC 8996, which only retires old TLS versions.
- `rfc-4954`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted; updated by RFC 5248, on registering enhanced status codes only.
- `rfc-5321`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted; updated by RFC 7504, which only adds reply codes 521 and 556; its successor draft (rfc5321bis) is not yet published as an RFC.
- `rfc-5598`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted.
- `rfc-6376`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted; updated by RFCs 8301, 8463, 8553 and 8616, on algorithms and naming.
- `rfc-6409`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted; updated by RFC 8314, which adds port 465.
- `rfc-7208`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted; updated by RFCs 7372, 8553 and 8616, on codes and naming.
- `rfc-7672`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted.
- `rfc-7817`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted.
- `rfc-8314`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted; updated by RFC 8997, which only raises the TLS version to 1.2 or later.
- `rfc-8461`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted.
- `rfc-9051`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted.
- `rfc-9293`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted.
- `rfc-9846`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted.
- `rfc-9989`: current, 2026-12-25: the RFC Editor's record lists it as not obsoleted.

## Limit overrides

None.
