```json fact-check
{
  "slug": "arp",
  "hash": "e348092479cccc8f8632228d8e8024813f34ee95c4b410f93affc724a4fc9017",
  "checked": "2026-12-26",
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
    "units[0].overview.facts[0] (Overview fact \"Asks\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Answered by\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Kept in\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Reaches\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "✅",
    "units[0].overview.facts[5] (Overview fact \"Defined in\")": "✅",
    "units[0].steps[0] (step \"who-has\")": "✅",
    "units[0].steps[0].facts[0] (step \"who-has\", fact \"Looking for\")": "✅",
    "units[0].steps[0].facts[1] (step \"who-has\", fact \"In the cache\")": "✅",
    "units[0].steps[0].facts[2] (step \"who-has\", fact \"Sent to\")": "✅",
    "units[0].steps[0].events[0] (event \"s1-miss\")": "✅",
    "units[0].steps[0].events[1] (event \"s1-ask\")": "✅",
    "units[0].steps[1] (step \"only-the-owner\")": "✅",
    "units[0].steps[1].facts[0] (step \"only-the-owner\", fact \"Who answers\")": "✅",
    "units[0].steps[1].facts[1] (step \"only-the-owner\", fact \"Sent to\")": "✅",
    "units[0].steps[1].facts[2] (step \"only-the-owner\", fact \"Answer\")": "✅",
    "units[0].steps[1].events[0] (event \"s2-answer\")": "✅",
    "units[0].steps[2] (step \"cache-fills\")": "✅",
    "units[0].steps[2].facts[0] (step \"cache-fills\", fact \"Cache now\")": "✅",
    "units[0].steps[2].facts[1] (step \"cache-fills\", fact \"Frame sent to\")": "✅",
    "units[0].steps[2].facts[2] (step \"cache-fills\", fact \"Packet for\")": "✅",
    "units[0].steps[2].events[0] (event \"s3-add\")": "✅",
    "units[0].steps[2].events[1] (event \"s3-packet\")": "✅",
    "units[0].steps[3] (step \"send-again\")": "✅",
    "units[0].steps[3].facts[0] (step \"send-again\", fact \"In the cache\")": "✅",
    "units[0].steps[3].facts[1] (step \"send-again\", fact \"Broadcasts\")": "✅",
    "units[0].steps[3].facts[2] (step \"send-again\", fact \"ARP messages\")": "✅",
    "units[0].steps[3].events[0] (event \"s4-hit\")": "✅",
    "units[0].steps[3].events[1] (event \"s4-packet\")": "✅",
    "units[0].steps[4] (step \"entry-runs-out\")": "✅",
    "units[0].steps[4].facts[0] (step \"entry-runs-out\", fact \"The entry\")": "✅",
    "units[0].steps[4].facts[1] (step \"entry-runs-out\", fact \"How long\")": "✅",
    "units[0].steps[4].facts[2] (step \"entry-runs-out\", fact \"Then\")": "✅",
    "units[0].steps[4].events[0] (event \"s5-remove\")": "✅",
    "units[0].steps[4].events[1] (event \"s5-miss\")": "✅",
    "units[0].steps[4].events[2] (event \"s5-ask\")": "✅",
    "units[0].steps[4].events[3] (event \"s5-answer\")": "✅",
    "units[0].steps[4].events[4] (event \"s5-add\")": "✅",
    "units[0].steps[0].deep[0] (step \"who-has\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"only-the-owner\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"cache-fills\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"send-again\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"entry-runs-out\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-arp\")": "✅",
    "units[0].learn.terms[1] (\"term-mac\")": "✅",
    "units[0].learn.terms[2] (\"term-cache\")": "✅",
    "units[0].learn.terms[3] (\"term-broadcast\")": "✅",
    "units[0].learn.terms[4] (\"term-request\")": "✅",
    "units[0].learn.terms[5] (\"term-reply\")": "✅",
    "units[0].learn.terms[6] (\"term-gateway\")": "✅",
    "units[0].learn.terms[7] (\"term-timeout\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "⚠️",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-spoof\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-ipv6\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-probe\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-defined\")": "✅",
    "units[0].learn.facts[1] (\"fact-osi\")": "✅",
    "units[0].learn.facts[2] (\"fact-job\")": "✅",
    "units[0].learn.facts[3] (\"fact-arp\")": "✅",
    "units[0].learn.facts[4] (\"fact-broadcast\")": "✅",
    "units[0].learn.facts[5] (\"fact-cache-first\")": "✅",
    "units[0].learn.facts[6] (\"fact-frame\")": "✅",
    "units[0].learn.facts[7] (\"fact-life\")": "✅",
    "units[0].learn.facts[8] (\"fact-ask-again\")": "✅",
    "units[0].learn.facts[9] (\"fact-local\")": "✅",
    "units[0].learn.facts[10] (\"fact-command\")": "✅",
    "units[0].learn.facts[11] (\"fact-wait\")": "✅",
    "units[0].learn.facts[12] (\"fact-name\")": "✅",
    "units[0].practice[0].options[0] (question \"cache-hit\")": "✅",
    "units[0].practice[0].options[1] (question \"cache-hit\")": "✅",
    "units[0].practice[0].options[2] (question \"cache-hit\")": "✅",
    "units[0].practice[1].options[0] (question \"who-answers\")": "✅",
    "units[0].practice[1].options[1] (question \"who-answers\")": "✅",
    "units[0].practice[1].options[2] (question \"who-answers\")": "✅",
    "units[0].practice[2].options[0] (question \"far-away\")": "✅",
    "units[0].practice[2].options[1] (question \"far-away\")": "✅",
    "units[0].practice[0].prompt (question \"cache-hit\")": "✅",
    "units[0].practice[1].prompt (question \"who-answers\")": "✅",
    "units[0].practice[2].prompt (question \"far-away\")": "✅"
  },
  "sources": [
    { "id": "cisco-arp-config", "current": true, "checked": "2026-12-26" },
    { "id": "cisco-dai", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-network-layer", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-arp", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-arp-caching", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-tcpip-subnetting", "current": true, "checked": "2026-12-26" },
    { "id": "openbsd-man-arp-4", "current": true, "checked": "2026-12-26" },
    { "id": "openbsd-man-arp-8", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1122", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1812", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-4861", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-5227", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-791", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-826", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-894", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-919", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9542", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9724", "current": true, "checked": "2026-12-26" }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-26",
    "count": 122,
    "digest": "409db04015846746564ba4337ca9ee69b520e114ef2dcb01840f39e6414aa3a3",
    "files": {
      "cisco-arp-config": "e8d3791da89827ea9c228824b235c91ca0d013950488bd101f261f2e6206eb71",
      "cloudflare-network-layer": "1cf2e66fac7cd30bfef3ded27701a90c65cdd16542d2ff64ea035bfeda733ecc",
      "rfc-826": "01bc62fe6a37e90f1246ac43e8e145f1322b4ed1474836145c3da93d2bd3c8a6",
      "cisco-dai": "69d1b7c2e0db83cd35757d3a7b0f4519e220c09b99f38556d4817c76ad0888a1",
      "rfc-1812": "72c2c27fecd3eef085f978a8c0ee5f364877708bfc0251af1c8437b56ad2f56d",
      "rfc-894": "be88b9301e53f986aca3a0e55e488d1d79bae3f88fe3f257640397bc089e7035",
      "rfc-5227": "bfe6de915c68fddffa6bee54dd217a377d2c694c4233cef1696c936d4202ecd4",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "microsoft-arp-caching": "64d2ee2e93f03b1c7cacd679c0e05fcc8edaa66bcee15b962964f963ca08bca5",
      "microsoft-arp": "1549e853a8db1ed521cc0102ae484264237bab25f2919620b6dc0afe1f9b1dfe",
      "rfc-9724": "b0ad27b88fe2c18981558885cff56b523539a5d69784a5188887ab0fbb06095e",
      "openbsd-man-arp-4": "b2b30dd5e4cbad813e8ecd569a15b711052a7b81b5d06905bd9bb91ad84263fc",
      "rfc-919": "37d6bdb202cd4336e0922b862dbcff0516cd0d7cfa5219d0109e16545b1df64e",
      "microsoft-tcpip-subnetting": "5e1698ee44b04d507ec13a5926e35486aadf7c274d2273e8d7e6647169ba2f6e",
      "rfc-4861": "1a4309c117d765a7c0edfcb2297fc90c3c09f0fcae255f15e53b20748bcc09fb",
      "rfc-9542": "5c52f6cb6aacb1dea947a206bc8775ec8aaed52d74b92c600f1b1166d5c3c0f1",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "openbsd-man-arp-8": "33019d5321f995fe4e5d75bb8cca1a10c6dd3f30defc93b923a7cb745504e82e"
    }
  },
  "items": {
    "title": "1b7202918e3066be6dde9dc5c8b8ecde25d0240a9f6098f0439ff1fa02295217",
    "units[0].name": "da1d1c8e180731bab60f7f60655486430ae0a423ea4763933b2f9e333dbbc1c0",
    "units[0].osi": "689a5be17e5f77c1cbc152286bdd3f64296b5c5b944f388a858ab2f8f87b9581",
    "backing (the lesson's subtitle and summary)": "adc447b3a2e6e238646102ce67d1cc3aa0a34c92e3686ea26334407547a1eed1",
    "units[0].backing (the unit's full name and purpose)": "42a40341dd3d1798576b7a724d3681f18626aa63968baf041b6c97e655aee793",
    "units[0].scene.backing (the scene)": "a8b3243d9d48ce3d2748515e3298bb640b94e5f8db379274c3730f0db21c5a44",
    "units[0].overview.hookBacking (the Overview hook)": "b3d54f4e92e55f26c7322a5f042bddd8037a9de7d436863bee6ae02d39f23b08",
    "units[0].overview.backing (the Overview description)": "1854639da82de3b65cf7b22d1f418c089dbd3ca5d240769fde33dd51ef194081",
    "units[0].overview.facts[0] (Overview fact \"Asks\")": "1fee108c55bbf5fa01b7c0071f286c72e2e195513a08c22a6bd5bc83606f1545",
    "units[0].overview.facts[1] (Overview fact \"Answered by\")": "62c65df4ce6670122fdbe85dbfc546f8e1686ee43306cae8082f6c3ba33cf974",
    "units[0].overview.facts[2] (Overview fact \"Kept in\")": "7874f82183fc03ed86dc34488e3c46c81708443761699b9e117c99ebf9267b3d",
    "units[0].overview.facts[3] (Overview fact \"Reaches\")": "c39b5020bcd787c8296dee5784a1cf7ecfe4590851aab4b394f7f8ca4c6b98c4",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "1c8a653b23fac582bf31a0e983668e4dbcfddbe9615bf52e8f38c1effa70ac4c",
    "units[0].overview.facts[5] (Overview fact \"Defined in\")": "b2ec139a2066ed649059ff9483fbb8e933ab427dd9d0e0f50821610baf754f51",
    "units[0].steps[0] (step \"who-has\")": "0fc8f119bdb689e39dff784f335f27ac8f7ccba9cbf5f692d1022c7d2123b41a",
    "units[0].steps[0].facts[0] (step \"who-has\", fact \"Looking for\")": "21cb2d258becf73066e0e770df192d28358d0fc6dc17ad4f1daf75bda5ab7546",
    "units[0].steps[0].facts[1] (step \"who-has\", fact \"In the cache\")": "d65d0cf562f6eec3f6c348cf5a7d11b12d80bafe42100529d79be8de09724010",
    "units[0].steps[0].facts[2] (step \"who-has\", fact \"Sent to\")": "a809f06e0af32448a0debb9211b3869d7568461baac7483ffca0edabca819a9c",
    "units[0].steps[0].events[0] (event \"s1-miss\")": "080c2826c612a224ad2253b61f1cf62507221a939d97df0ebf6b6e4508ee1743",
    "units[0].steps[0].events[1] (event \"s1-ask\")": "e10b8ba04330f6f171031d67f85432cad87837c3a3bc8e05b64359d7ad35418c",
    "units[0].steps[1] (step \"only-the-owner\")": "099606a03dc5a263730a2abc74a1c7013fa647c1cc02cb2205f3a344f9d484c2",
    "units[0].steps[1].facts[0] (step \"only-the-owner\", fact \"Who answers\")": "72f24c66cc8d366ed1a640fba0612023e3e6f2ce4e05652e659d2be0149802c3",
    "units[0].steps[1].facts[1] (step \"only-the-owner\", fact \"Sent to\")": "5322bab5f5b1cbcae1b72ecb816c7c9d9db391b7a27048e1bc7f758a6bf83cdd",
    "units[0].steps[1].facts[2] (step \"only-the-owner\", fact \"Answer\")": "51527990c9d813434b25b6f389d16faf18cf21149d878ed8ffb0013e9525b7c1",
    "units[0].steps[1].events[0] (event \"s2-answer\")": "7598ef627c3247d00bd6343b49917036b906c12ec90168d4223a3cba8af1db24",
    "units[0].steps[2] (step \"cache-fills\")": "e13aa9cd5e217848184f06b66772651258628752e27e2d73f017e7c16ecf0d6d",
    "units[0].steps[2].facts[0] (step \"cache-fills\", fact \"Cache now\")": "970d30c614ebfc98a52cc095c45c2d99568689fb8bb35742a79752e752d5fcf7",
    "units[0].steps[2].facts[1] (step \"cache-fills\", fact \"Frame sent to\")": "32181ed97251a093adac14f978d24a2c027e61721b1d12aa82eae366ab30b50f",
    "units[0].steps[2].facts[2] (step \"cache-fills\", fact \"Packet for\")": "c863c70a5c9fddec36db063c4aa5d88576e6b47f4562441622b95e7eb3335d71",
    "units[0].steps[2].events[0] (event \"s3-add\")": "eab9a147cba0194aa3aa8df8c43fae740ac498cfaff666ec33785a38555cade4",
    "units[0].steps[2].events[1] (event \"s3-packet\")": "1fa9af8019a5c5a82fc25384ed591cb0eec964a45d28f38d43fd3a2016eac918",
    "units[0].steps[3] (step \"send-again\")": "ed746b4f2e8afbcc393c82a18c1d64a844814d7e993feea35ecee148a5449b83",
    "units[0].steps[3].facts[0] (step \"send-again\", fact \"In the cache\")": "62af6e31d8877e396a542239b3edc4f713d6dd338b911d6415739c738117d686",
    "units[0].steps[3].facts[1] (step \"send-again\", fact \"Broadcasts\")": "460bc5c483c82f6a67333512327166097275d0ca903fbe1eb067b3b6b7601f06",
    "units[0].steps[3].facts[2] (step \"send-again\", fact \"ARP messages\")": "5d93adc60e25461fe70628b74ecbc290409f85963c61eaecd86071590c219fd2",
    "units[0].steps[3].events[0] (event \"s4-hit\")": "8973ad32540e25cf0ebee45b8ae3e668d14756bff4b9d3efb4ffeb9f94622252",
    "units[0].steps[3].events[1] (event \"s4-packet\")": "26389b11d65cc8750a72e2380feec113f9c9f5aefd2250667f98bdbe4f924dbf",
    "units[0].steps[4] (step \"entry-runs-out\")": "41c17f24eecdce6f4fc208ae0e628b12f3b7b1f3f1175efc8bf931f4537d740f",
    "units[0].steps[4].facts[0] (step \"entry-runs-out\", fact \"The entry\")": "ae592f9dd3f98b2e3b2bfdf50b5cb45a1303847d846c9945ae7da0abeb79b5ff",
    "units[0].steps[4].facts[1] (step \"entry-runs-out\", fact \"How long\")": "84e8132879707bd9928035e3c10894b79652265d12319c323d92d5fb925a3b35",
    "units[0].steps[4].facts[2] (step \"entry-runs-out\", fact \"Then\")": "6700472cd4b60ba089ae5cae27c333e2c97ab21cc5f27f2891433caaa4169d2a",
    "units[0].steps[4].events[0] (event \"s5-remove\")": "74aeb9ef50174f9796d7713c77e349792b61100283ccec1b95423eeba6ddfbcb",
    "units[0].steps[4].events[1] (event \"s5-miss\")": "1475a3436f07896151179bcee748d4764cfeec778a4386ca2b3df8f1b2bd941e",
    "units[0].steps[4].events[2] (event \"s5-ask\")": "ae9852263a83fb88eaeb1611c4567d9527e9e44cffdac2ee845292d7ad4c501d",
    "units[0].steps[4].events[3] (event \"s5-answer\")": "cc4fd3b68b888e2f1afc5c2b8500e68ac504ca4b399994cca797b818c05c71ba",
    "units[0].steps[4].events[4] (event \"s5-add\")": "eab9a147cba0194aa3aa8df8c43fae740ac498cfaff666ec33785a38555cade4",
    "units[0].steps[0].deep[0] (step \"who-has\", Go deeper)": "c08a50a5bcf18d1c12b679af6b01e04c49299533da4f0020d64562325c59cba4",
    "units[0].steps[1].deep[0] (step \"only-the-owner\", Go deeper)": "134a77555c49077629eeae1c7fef4e10389a0e4dd2233a871a6627bc98909db9",
    "units[0].steps[2].deep[0] (step \"cache-fills\", Go deeper)": "e2f4a33904af5a4a65cb8f367414c8ac15ddb5b58ee479d93a73edbfca1e46ec",
    "units[0].steps[3].deep[0] (step \"send-again\", Go deeper)": "288063996adbdfe4b88da239b8bdf013b5fd77fde26d25e658c853dab3148c78",
    "units[0].steps[4].deep[0] (step \"entry-runs-out\", Go deeper)": "d54c2b9d788e8a35ccde5e7f3ddad873d90f442afd2ecf8ca9cd4877457fefa0",
    "units[0].learn.lead[0] (\"lead-1\")": "20bd0d63dbfef66ab1d2c52953b148d5f25ad0f7a589f4c4e741b0571d1c0983",
    "units[0].learn.terms[0] (\"term-arp\")": "a7f4ce70fb82d4bfcbeaf8834089add583c2fc9de99bbb5aff91b32851a881b3",
    "units[0].learn.terms[1] (\"term-mac\")": "a52323087842e8c3b2c090a2033e0223456d6dc7985458674b33119ef8f3083c",
    "units[0].learn.terms[2] (\"term-cache\")": "2b74ab43d83b2c82cbc1141b5a678f3aaf00afc915a932d69304b0ca0bf8174e",
    "units[0].learn.terms[3] (\"term-broadcast\")": "0cb4a87c39910712b27e4bc8481e3ade4d9226d51a171df84ed96ba7affcd293",
    "units[0].learn.terms[4] (\"term-request\")": "f8c8c9bf8100f4d95affc2374cd583464a67c42fb33a6f7e37dffd197dccc3c9",
    "units[0].learn.terms[5] (\"term-reply\")": "9eece3678807bc2e9ddcad2b7716c4ba590e5df203e267804fd3c0fac5a6a670",
    "units[0].learn.terms[6] (\"term-gateway\")": "bfd9abcc59703893bfbb22fa00fd94a43e60c1e794dd4c6af8df0dff2eef1f07",
    "units[0].learn.terms[7] (\"term-timeout\")": "8c1256835bf4a22ef06179280ace3479771c525febaa50c4f0e4c2cd1f20d38d",
    "units[0].learn.pattern (\"pattern\")": "a702f4f819e4b1cd8bca674b939d7515aee7b29f3aab0a10cf42e6c621f25af9",
    "units[0].learn.why[0] (\"why-1\")": "ea8b4a0ca5e4dade8253b8aeb06398c03c87d505d4397a0f770a55f3da4b2f7d",
    "units[0].learn.why[1] (\"why-2\")": "8035783b7a1e0c8ec73332660e89eed0a2ec212ca64cedc07f1089f7661ef61e",
    "units[0].learn.deep[0] (\"deep-spoof\", Learn's Go deeper)": "ee89418eadea381f95d5277dc5bd954d22ee3003522b0e15c2e4420303216f73",
    "units[0].learn.deep[1] (\"deep-ipv6\", Learn's Go deeper)": "f8279b88ad43f1dc5af78c054652bd151db3b5c3aa1acb197cbac3db442cb317",
    "units[0].learn.deep[2] (\"deep-probe\", Learn's Go deeper)": "67b74feb970d3d260a3eae0e7eb395ee9ac45be5c616b62af915205399de25e3",
    "units[0].learn.facts[0] (\"fact-defined\")": "c32e73d7d9e438599b8b3ad4a84ae789595de5438fb3c676cdd0c6b01dbcec0b",
    "units[0].learn.facts[1] (\"fact-osi\")": "62d6104407043893ca90f5af8843308f71174b0241f151980764fe94b4cf01d4",
    "units[0].learn.facts[2] (\"fact-job\")": "e86f5019bb5f7b106241dc78e34df69ccc8b534dd2f85a42cdb185ae9095d325",
    "units[0].learn.facts[3] (\"fact-arp\")": "f9db03ae92a56bbaebb20fe90eaee3d92e554b26f0eb96298aadf909a4070dad",
    "units[0].learn.facts[4] (\"fact-broadcast\")": "a392326e72c4abdf0d32dcd6459a7ca1913b3559d3af9e92dab83c90b72d39d9",
    "units[0].learn.facts[5] (\"fact-cache-first\")": "09f17d4190d67f42d8ca1a312948c3960bf6ca8db36c3b0bb9c24d6f61ce7607",
    "units[0].learn.facts[6] (\"fact-frame\")": "da7ed22fdc9280b3f1c87d5e48dec5bc38091de65fdad60f203530d01b85991e",
    "units[0].learn.facts[7] (\"fact-life\")": "48580edd345644e89f100cba9ddadb8fc056207609bb7a12a1721a5dd2cba193",
    "units[0].learn.facts[8] (\"fact-ask-again\")": "97c01810b11573d5cf4d3f0d71e7796dbfd49329fc7189133f88f6162af6a09c",
    "units[0].learn.facts[9] (\"fact-local\")": "035c656c1aaee2a184c9995da092e66ec7669e1edaf18985af596f3f68c540b2",
    "units[0].learn.facts[10] (\"fact-command\")": "813d4fc0be06f3fad6a038c1915b947ea6bc57732218b5818d70f1ae8b1b1142",
    "units[0].learn.facts[11] (\"fact-wait\")": "22d63a90e6dff0a2a6ffd60df19ee1a1d81d429ca522141fa2900f06f065c55b",
    "units[0].learn.facts[12] (\"fact-name\")": "089d2f02ef1420db834cc7efe738c2f0b8e8340c3c84bb10566494994e7c3491",
    "units[0].practice[0].options[0] (question \"cache-hit\")": "215a240557b5a971f8e4032d3a975d826d92b50ad16281d9197b772e5c81fe33",
    "units[0].practice[0].options[1] (question \"cache-hit\")": "00d454c7f75e4b4a1b0aa23a0a314c43067d86230d29a8ec4c2143d78005e0c5",
    "units[0].practice[0].options[2] (question \"cache-hit\")": "4522a17c490e561fd9ee11506312411e363f0367c170bcd4ab4cfcd7d3d043a7",
    "units[0].practice[1].options[0] (question \"who-answers\")": "b6f76e2dce089e94ba90da945a88c2f64577d0c6b7020f30e23ec1ccf38539f9",
    "units[0].practice[1].options[1] (question \"who-answers\")": "535cf1beded15f30bb90201dbf58829c5783142766404ad198d366c33d716094",
    "units[0].practice[1].options[2] (question \"who-answers\")": "46eaad0e7bb785ec10b251a8c836bb5e6f8507c2c37074575151fb7130eb0a99",
    "units[0].practice[2].options[0] (question \"far-away\")": "7a712216f3d1d25f0dd34344dbd08d1091a451390c2dc13e6638490f91d40394",
    "units[0].practice[2].options[1] (question \"far-away\")": "da4a5db4d7717d167f497b1fd6edfa9df1ca0b81dfe15d4457caecf8df76cb57",
    "units[0].practice[0].prompt (question \"cache-hit\")": "7f7833696800ba1178de2c4e50bdbb6003626c0e522281a410cc3d79d175509e",
    "units[0].practice[1].prompt (question \"who-answers\")": "956520302d14b9368068d3ddfd6b4c6baf5e4cccbc20c73eeac161b53c0a2ff4",
    "units[0].practice[2].prompt (question \"far-away\")": "11492fa55c79fe8208234b3206a58ccc6c81f9868fbbc40cddc058bd6ccfae7a"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact check: arp

## Claims

### units[0].osi — ✅

Text: OSI layer 3.

- `cisco-arp-config` §Layer 2 and Layer 3 Addressing
  > Some of the Layer 3 protocols used to perform the mapping are:
  > Address Resolution Protocol (ARP)
- `cloudflare-network-layer` §What is the OSI model?
  > Network layer: Handles the routing and sending of data between different networks. The most important protocols at this layer are IP, ICMP, ARP, and BGP.
- Note: two independent publishers each place ARP at layer 3 of the OSI model. The badge leaves out that this is a convention: RFC 1122 treats ARP in its link-layer chapter, but that is the Internet model, not the OSI one. No cited page puts ARP at another OSI layer.
- Note: both pages are live and describe current practice.

### units[0].steps[0].deep[0] (step "who-has", Go deeper) — ✅

Text: A request names the asker’s own MAC address and IP address, and the IP address it wants. It doesn’t fill in the MAC address it wants, because that is what it is looking for.

- `rfc-826` §Packet Generation
  > ar$op to ares_op$REQUEST, ar$sha with the 48.bit ethernet address
  > of itself, ar$spa with the protocol address of itself, and ar$tpa
  > with the protocol address of the machine that is trying to be
  > accessed. It does not set ar$tha to anything in particular,
  > because it is this value that it is trying to determine.
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > SHA—Sender hardware address. Specifies the Layer 2 hardware address of the device sending the message.
  > SPA—Sender protocol address. Specifies the IP address of the sending device.
- Note: RFC 826 defines the ARP message and how each field of a request is filled. It is an Internet Standard and is not obsoleted.
- Note: leaves out the ARP probe, a special request that leaves the asker's IP address blank.

### units[0].steps[1].deep[0] (step "only-the-owner", Go deeper) — ✅

Text: The router also writes down the laptop’s addresses from the request, so it can send straight back without asking.

- `rfc-826` §Packet Reception
  > If Merge_flag is false, add the triplet <protocol type,
  > sender protocol address, sender hardware address> to
  > the translation table.
- `rfc-826` §An Example
  > If Y's Internet module then
  > wants to talk to X, this will also succeed since Y has remembered
  > the information from X's request for Address Resolution.
- `cisco-dai` §Understanding Dynamic ARP Inspection
  > When the switch
  > and Host B receive the ARP request, they populate their ARP caches with an ARP binding for a host with the IP address IA and
  > a MAC address MA
- Note: RFC 826 defines the reception procedure, including this step. Neither RFC that updates it changes the step.

### units[0].steps[2].deep[0] (step "cache-fills", Go deeper) — ✅

Text: At each hop, a router finds the link-layer address of the next hop and puts the packet in a new frame for that link.

- `rfc-1812` §5.2.1.2
  > (10) The forwarder determines the Link Layer address of the packet's
  > next hop.
  > …
  > (11) The forwarder encapsulates the IP datagram (or each of the
  > fragments thereof) in an appropriate Link Layer frame and queues
  > it for output on the interface selected in step 5.
- `rfc-894` §Frame Format
  > IP datagrams are transmitted in standard Ethernet frames.
- Note: RFC 1812 defines how an IPv4 router forwards a packet, and RFC 894 defines how IP is carried in Ethernet frames. Neither is obsoleted, and the updates to RFC 1812 (RFC 2644 on directed broadcasts, RFC 6633 on source quench) do not touch these steps.
- Note: leaves out links that have no link-layer addresses, such as point-to-point ones.

### units[0].steps[3].deep[0] (step "send-again", Go deeper) — ✅

Text: ARP doesn’t broadcast on a timer: a device asks when it needs an address it doesn’t have.

- `rfc-826` §Why is it done this way??
  > Periodic broadcasting is definitely not desired.
  > …
  > The protocol described in this paper distributes information as
  > it is needed
- `cisco-arp-config` §ARP Caching
  > To minimize broadcasts and
  > limit wasteful use of network resources, Address Resolution Protocol (ARP) caching was implemented.
- `rfc-5227` §2.1
  > A host MUST NOT perform this check periodically as a matter of
  > course.
- Note: RFC 826 defines ARP and says why it does not repeat broadcasts. RFC 5227 updates it and defines the address check, which it also bars from running on a timer.
- Note: leaves out that some devices check a stored entry now and then with a request sent to one device, which is not a broadcast.

### units[0].steps[4].deep[0] (step "entry-runs-out", Go deeper) — ✅

Text: Many devices let you change how long entries are kept, for example on a network where entries come and go a lot.

- `rfc-1122` §2.3.2.1
  > If this mechanism involves a timeout, it SHOULD be
  > possible to configure the timeout value.
- `cisco-arp-config` §Static and Dynamic Entries in the ARP Cache
  > The default time limit is 4 hours. If the network has a great many routes that
  > are added and deleted from the cache, the time limit should be adjusted.
- `microsoft-arp-caching` §More information
  > You can change the "BaseReachable Time" value by typing the following example command at the command prompt:
- Note: RFC 1122 sets the requirements for a host's ARP cache timeout. It is an Internet Standard and not obsoleted; none of its updates concern ARP.
- Note: the word for how many devices is the lesson's own; the standard recommends the setting and two vendors offer it.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: To send on your own network, a device needs the next device’s MAC address. ARP finds it: the device broadcasts a request, only the device with that IP address replies, and the answer is kept in a cache for next time.

- `rfc-826` §Packet Generation
  > It then causes
  > this packet to be broadcast to all stations on the Ethernet cable
  > originally determined by the routing mechanism.
- `rfc-826` §Packet Reception
  > ?Am I the target protocol address?
- `rfc-826` §An Example
  > Machine X gets the reply packet from Y, forms the map from
  > <ET(IP), IPA(Y)> to EA(Y)
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > Only the device with the matching IP address replies to the sending
  > device with a packet containing the MAC address for the device (except in the case of “proxy ARP”). The source device adds
  > the destination device MAC address to its ARP table for future reference
- Note: RFC 826 defines the whole exchange. It is current.
- Note: leaves out proxy ARP, where a router answers for another device, and IPv6, which the lesson covers in its own part. The forged replies taught further on are an attack on this rule, not a second ordinary case.

### units[0].learn.terms[0] ("term-arp") — ✅

Text: ARP: The protocol that finds the MAC address for an IP address on your own network.

- `rfc-826` §Abstract
  > Presented here is a protocol that allows dynamic
  > distribution of the information needed to build tables to
  > translate an address A in protocol P's address space into a
  > 48.bit Ethernet address.
- `rfc-826` §Packet Generation
  > to convert the <protocol type, target protocol address>
  > pair to a 48.bit Ethernet address.
- `cisco-arp-config` §Address Resolution Protocol
  > ARP finds the hardware address,
  > also known as Media Access Control (MAC) address, of a host from its known IP address.
- `microsoft-arp` §Introduction
  > The ARP cache contains one or more tables that are used to store IP addresses and their resolved Ethernet or Token Ring physical addresses.
- Note: RFC 826 defines ARP. It is current.

### units[0].learn.terms[1] ("term-mac") — ✅

Text: MAC address: The hardware number of a network card.

- `rfc-9724` §2.1
  > Wi-Fi interfaces have an L2 address
  > (also referred to as a MAC address)
  > …
  > A universally administered address is uniquely assigned to a device
  > by its manufacturer.
- `cisco-arp-config` §Layer 2 and Layer 3 Addressing
  > use media access control (MAC) addresses that are “burned in” to the
  > network interface card (NIC).
- Note: leaves out addresses set by software, such as the random ones phones use on Wi-Fi. They still stand for the network interface, so the short definition holds.
- Note: RFC 9724 is current; nothing obsoletes or updates it.

### units[0].learn.terms[2] ("term-cache") — ✅

Text: ARP cache: Your device’s list of IP addresses and the MAC address that goes with each.

- `rfc-1122` §2.3.2.1
  > An implementation of the Address Resolution Protocol (ARP)
  > [LINK:2] MUST provide a mechanism to flush out-of-date cache
  > entries.
- `microsoft-arp` §Introduction
  > The ARP cache contains one or more tables that are used to store IP addresses and their resolved Ethernet or Token Ring physical addresses.
- `cisco-arp-config` §Address Resolution Protocol
  > ARP maintains a cache (table) in which
  > MAC addresses are mapped to IP addresses.
- `openbsd-man-arp-4` §DESCRIPTION
  > ARP caches Internet-Ethernet address mappings.
- Note: RFC 1122 is the standard that sets how a host's ARP cache must behave. What the cache holds is stated outright by three independent vendors, so the claim does not depend on the marker.
- Note: leaves out that a device with several network cards keeps a list for each.

### units[0].learn.terms[3] ("term-broadcast") — ✅

Text: Broadcast: A message to every device on the network at once.

- `rfc-919` §3
  > broadcasting provides a fast and simple way for a host
  > to reach all of its neighbors.
- `rfc-894` §Address Mappings
  > The broadcast Internet address (the address on that network with a
  > host part of all binary ones) should be mapped to the broadcast
  > Ethernet address (of all binary ones, FF-FF-FF-FF-FF-FF hex).
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > If there is no entry, the source device sends a broadcast message to every device on
  > the network.
- Note: RFC 919 defines broadcasting on IP networks. It is an Internet Standard, with nothing obsoleting or updating it.

### units[0].learn.terms[4] ("term-request") — ✅

Text: ARP request: The broadcast that asks which device has an IP address.

- `rfc-826` §Packet Generation
  > It then causes
  > this packet to be broadcast to all stations on the Ethernet cable
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > If there is no entry, the source device sends a broadcast message to every device on
  > the network. Each device compares the IP address to its own.
- `cisco-dai` §Understanding Dynamic ARP Inspection
  > Host B generates a broadcast
  > message for all hosts within the broadcast domain to obtain the MAC address associated with the IP address of Host A.
- Note: RFC 826 defines the request message. It is current.
- Note: leaves out requests sent to one device only, used to check an entry a device already has.

### units[0].learn.terms[5] ("term-reply") — ✅

Text: ARP reply: The owner’s answer, sent only to the device that asked: its MAC address.

- `rfc-826` §Packet Reception
  > Swap hardware and protocol fields, putting the local
  > hardware and protocol addresses in the sender fields.
  > Set the ar$op field to ares_op$REPLY
  > Send the packet to the (new) target hardware address on
  > the same hardware on which the request was received.
- `rfc-826` §An Example
  > opcode to reply, and sends the packet directly (not broadcast) to
  > EA(X).
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > Only the device with the matching IP address replies to the sending
  > device with a packet containing the MAC address for the device
- Note: RFC 826 defines the reply message and where it is sent. RFC 5227, which updates it, allows a broadcast reply but says the direct one is usual; the definition leaves that and proxy ARP out.

### units[0].learn.terms[6] ("term-gateway") — ✅

Text: Default gateway: The router your device sends to when a packet is for another network.

- `rfc-1122` §3.3.1.2
  > the host chooses a "default"
  > gateway and sends the datagram to it.
- `microsoft-tcpip-subnetting` §Default gateways
  > In TCP/IP terms, a router that is specified on a host, which links the host's subnet to other networks, is called a default gateway.
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > When the destination device lies on a remote network, one beyond another Layer 3 device, the process is the same except that
  > the sending device sends an ARP request for the MAC address of the default gateway.
- Note: RFC 1122 defines how a host picks its gateway. It is current.
- Note: leaves out devices with more than one gateway or their own extra routes.

### units[0].learn.terms[7] ("term-timeout") — ✅

Text: Cache timeout: How long an entry stays in the cache before it’s removed.

- `rfc-1122` §2.3.2.1
  > (1) Timeout -- Periodically time out cache entries,
  > even if they are in use.
- `cisco-arp-config` §ARP Caching
  > Dynamic entries are added by Cisco software, kept for a period of time, and then removed.
- `openbsd-man-arp-4` §DESCRIPTION
  > These routes time out
  > periodically (normally 20 minutes after validated; entries are not validated
  > when not in use).
- Note: RFC 1122 sets the rules for the ARP cache timeout. It is current.
- Note: leaves out that some systems count from the last time the entry was confirmed.

### units[0].learn.pattern ("pattern") — ⚠️

Text: Look in the cache; Broadcast a request; The owner replies; Keep the answer; Send the frame. What a device does each time it needs the MAC address of another device on its network, in outline.

- `rfc-826` §Packet Generation
  > The Address Resolution module
  > tries to find this pair in a table. If it finds the pair, it
  > gives the corresponding 48.bit Ethernet address back to the
  > caller (hardware driver) which then transmits the packet. If it
  > does not
- `rfc-826` §Packet Reception
  > Send the packet to the (new) target hardware address on
  > the same hardware on which the request was received.
- `rfc-826` §An Example
  > The next time X's Internet module tries to send
  > a packet to Y on the Ethernet, the translation will succeed
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > If there is no entry, the source device sends a broadcast message to every device on
  > the network.
- `openbsd-man-arp-4` §DESCRIPTION
  > When an interface
  > requests a mapping for an address not in the cache, ARP queues the message
  > which requires the mapping and broadcasts a message on the associated
  > network requesting the address mapping.
- Note: the five names and their order are right for a cache that has no answer, and RFC 826 is the current document that defines the procedure.

What is wrong: the note says a device does all five steps each time it needs a MAC address. Every cited section makes the broadcast, the reply and the storing depend on the cache having no answer. When it has one, which is the more common case and the one that this lesson's step "send-again", "why-1" and "fact-cache-first" teach, the device goes from the first step to the last. The note needs the condition, for example that this is what happens when the cache has no answer.

### units[0].learn.why[0] ("why-1") — ✅

Text: Keeping answers saves the network a broadcast for every packet: ARP asks only when it needs to.

- `cisco-arp-config` §ARP Caching
  > This minimizes the use of valuable network resources to broadcast for the same address each
  > time a datagram is sent.
- `rfc-826` §Why is it done this way??
  > The protocol described in this paper distributes information as
  > it is needed, and only once (probably) per boot of a machine.
- Note: RFC 826 defines ARP and gives this reason for its design. It is current. Its estimate of once per start-up is older than cache timeouts, and the lesson does not repeat it.

### units[0].learn.why[1] ("why-2") — ✅

Text: On your own network, devices deliver frames by MAC address, so an IP address alone isn’t enough to send.

- `rfc-826` §Abstract
  > To actually transmit the Ethernet packet
  > a 48.bit Ethernet address must be generated.
- `rfc-894` §Frame Format
  > IP datagrams are transmitted in standard Ethernet frames.
- `cisco-arp-config` §Layer 2 and Layer 3 Addressing
  > Layer 2 addresses are used for local transmissions between devices that are directly connected.
- Note: RFC 826 defines the step from an IP address to the hardware address, and RFC 894 defines IP in Ethernet frames. Both are current Internet Standards.

### units[0].learn.deep[0] ("deep-spoof", Learn's Go deeper) — ✅

Text: ARP doesn’t check answers. A device on your network can send forged replies, called ARP spoofing, so that others send their traffic through it.

- `cisco-dai` §Understanding Dynamic ARP Inspection
  > because ARP allows
  > a gratuitous reply from a host even if an ARP request was not received, an ARP spoofing attack and the poisoning of ARP caches
  > can occur. After the attack, all traffic from the device under attack flows through the attacker’s computer and then to the
  > router, switch, or host.
- `rfc-5227` §5
  > A malicious
  > host may send fraudulent ARP packets on the network, interfering with
  > the correct operation of other hosts. For example, it is easy for a
  > host to answer all ARP Requests with Replies giving its own hardware
  > address, thereby claiming ownership of every address on the network.
- Note: both sources state that a device can send false replies that claim others' addresses, and that ARP lets it. The name of the attack is given by Cisco alone among this part's two citations.
- Note: leaves out that some network equipment can be set to check ARP messages, which is a feature added to the switch and not part of ARP.

### units[0].learn.deep[1] ("deep-ipv6", Learn's Go deeper) — ✅

Text: IPv6 doesn’t use ARP: its Neighbor Discovery does the same job.

- `rfc-4861` §1
  > Nodes (hosts and routers) use
  > Neighbor Discovery to determine the link-layer addresses for
  > neighbors known to reside on attached links
- `rfc-4861` §3.1
  > The IPv6 Neighbor Discovery protocol corresponds to a combination of
  > the IPv4 protocols Address Resolution Protocol [ARP], ICMP Router
  > Discovery [RDISC], and ICMP Redirect [ICMPv4].
- Note: RFC 4861 defines Neighbor Discovery. It is not obsoleted. The twelve RFCs that update it add options, timings and router behaviour; none brings ARP to IPv6 or takes this job away.
- Note: leaves out the other jobs Neighbor Discovery does.

### units[0].learn.deep[2] ("deep-probe", Learn's Go deeper) — ✅

Text: Many devices that have just got an address first check that nobody else has it, with an ARP probe.

- `rfc-5227` §2.1
  > Before beginning to use an IPv4 address (whether received from manual
  > configuration, DHCP, or some other means), a host implementing this
  > specification MUST test to see if the address is already in use, by
  > broadcasting ARP Probe packets.
- `rfc-5227` §2.1.1
  > An ARP Request constructed this way, with an all-zero
  > 'sender IP address', is referred to as an 'ARP Probe'.
- `rfc-5227` §1.2
  > a specific ARP Request should be generated when an interface
  > is configured, to discover if the address is already in use
- Note: RFC 5227 defines the ARP probe and when it is sent. Nothing obsoletes or updates it.
- Note: the RFC binds the devices that follow it and gives no count, so the lesson's loose word for how many is its own, and rightly short of all.

### units[0].learn.facts[0] ("fact-defined") — ✅

Text: Defined in: RFC 826, An Ethernet Address Resolution Protocol (1982).

- `rfc-826` §Title
  > November 1982
  > An Ethernet Address Resolution Protocol
- `rfc-5227` §1.2
  > The existing rules for "Packet Generation" and "Packet
  > Reception" still apply exactly as specified in RFC 826.
- Note: RFC 826 is the document that defines ARP, listed as an Internet Standard. RFC 5227 and RFC 5494 update it without replacing it.
- Note: gives the first part of the title and leaves out its long second part.

### units[0].learn.facts[1] ("fact-osi") — ✅

Text: OSI layer: 3, network.

- `cisco-arp-config` §Layer 2 and Layer 3 Addressing
  > Some of the Layer 3 protocols used to perform the mapping are:
  > Address Resolution Protocol (ARP)
- `cloudflare-network-layer` §What is the OSI model?
  > The most important protocols at this layer are IP, ICMP, ARP, and BGP.
- Note: two independent publishers. As with the badge, this is a convention, and the Internet model of RFC 1122 files ARP under its link layer.

### units[0].learn.facts[2] ("fact-job") — ✅

Text: What it does: finds the MAC address that goes with an IP address.

- `rfc-826` §Abstract
  > translate an address A in protocol P's address space into a
  > 48.bit Ethernet address.
- `cisco-arp-config` §Address Resolution Protocol
  > ARP finds the hardware address,
  > also known as Media Access Control (MAC) address, of a host from its known IP address.
- Note: RFC 826 defines this translation. It is current.

### units[0].learn.facts[3] ("fact-arp") — ✅

Text: ARP: broadcasts a request to every device on the network, asking which one has an IP address, and gives its own addresses; every device reads the request, but only the one with that IP address replies with its MAC address, to the asker alone, and the others ignore it; the asker keeps the answer in its ARP cache.

- `rfc-826` §Packet Generation
  > ar$sha with the 48.bit ethernet address
  > of itself, ar$spa with the protocol address of itself, and ar$tpa
  > with the protocol address of the machine that is trying to be
  > accessed.
- `rfc-826` §Packet Reception
  > Negative conditionals indicate an end of processing and a
  > discarding of the packet.
- `rfc-826` §An Example
  > opcode to reply, and sends the packet directly (not broadcast) to
  > EA(X).
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > Each device compares the IP address to its own. Only the device with the matching IP address replies to the sending
  > device with a packet containing the MAC address for the device (except in the case of “proxy ARP”). The source device adds
  > the destination device MAC address to its ARP table for future reference
- `cisco-dai` §Understanding Dynamic ARP Inspection
  > All
  > hosts within the broadcast domain receive the ARP request, and Host A responds with its MAC address.
- Note: RFC 826 defines each step. It is current.
- Note: leaves out proxy ARP and broadcast replies, and that a device which already has the asker in its cache may refresh that entry before it drops the request.

### units[0].learn.facts[4] ("fact-broadcast") — ✅

Text: Sent to: ff:ff:ff:ff:ff:ff, the broadcast address: every device on the network reads it.

- `rfc-826` §Packet Generation
  > the broadcast address for the hardware (all
  > ones in the case of the 10Mbit Ethernet)
  > …
  > It then causes
  > this packet to be broadcast to all stations on the Ethernet cable
- `rfc-894` §Address Mappings
  > Ethernet address (of all binary ones, FF-FF-FF-FF-FF-FF hex).
- `rfc-9542` §2.1.1
  > If it is zero, the MAC address is unicast. If
  > it is a one, the address is groupcast (multicast or broadcast).
- `cisco-dai` §Understanding Dynamic ARP Inspection
  > All
  > hosts within the broadcast domain receive the ARP request
- `rfc-5227` §1.2
  > every host
  > implementing ARP is *already* required to process every received
  > ARP packet
- Note: RFC 826 defines that a request is broadcast. RFC 894 writes the address out in full. RFC 9542 only shows that a broadcast address is a group address, so the claim rests on the others.
- Note: leaves out devices that do not speak ARP.

### units[0].learn.facts[5] ("fact-cache-first") — ✅

Text: Before asking: a device looks in its ARP cache; if the answer is there, it sends at once and asks nobody.

- `rfc-826` §Packet Generation
  > tries to find this pair in a table. If it finds the pair, it
  > gives the corresponding 48.bit Ethernet address back to the
  > caller (hardware driver) which then transmits the packet.
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > Before a device sends a datagram to another device, it looks in its ARP cache to see if there is a MAC address and corresponding
  > IP address for the destination device.
- `microsoft-arp-caching` §More information
  > If the entry is in the "Reachable" state, Windows Vista TCP/IP hosts do not send ARP requests to the network. Therefore, Windows Vista TCP/IP hosts use the information in the cache.
- Note: RFC 826 defines this lookup. It is current.
- Note: leaves out that Windows marks an entry it has not used for a while as stale and checks it again before relying on it. The lesson folds this into an entry running out, so a beginner keeps the right idea: a good entry is used without asking, an old one means asking again.

### units[0].learn.facts[6] ("fact-frame") — ✅

Text: On the network: each IP packet, data with a header that says which IP address it’s going to, travels across your network in a frame, such as an Ethernet frame, addressed to the next device’s MAC address.

- `rfc-791` §3.1
  > A summary of the contents of the internet header follows:
  > …
  > Destination Address: 32 bits
  > The destination address. See section 3.2.
- `rfc-894` §Frame Format
  > IP datagrams are transmitted in standard Ethernet frames.
  > …
  > The data field contains the IP header followed immediately by the IP
  > data.
- `rfc-826` §Abstract
  > To actually transmit the Ethernet packet
  > a 48.bit Ethernet address must be generated.
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > creates a data-link header and trailer that encapsulates
  > the packet, and proceeds to transfer the data.
- Note: RFC 791 defines the IP header, RFC 894 the Ethernet framing of IP, and RFC 826 the finding of the hardware address. None is obsoleted; the updates to RFC 791 concern other header fields.

### units[0].learn.facts[7] ("fact-life") — ✅

Text: How long it’s kept: an entry is removed after a while; how long depends on the device, and it can be changed.

- `rfc-1122` §2.3.2.1
  > MUST provide a mechanism to flush out-of-date cache
  > entries. If this mechanism involves a timeout, it SHOULD be
  > possible to configure the timeout value.
- `cisco-arp-config` §ARP Caching
  > Dynamic entries are added by Cisco software, kept for a period of time, and then removed.
- `cisco-arp-config` §Static and Dynamic Entries in the ARP Cache
  > The default time limit is 4 hours.
- `openbsd-man-arp-4` §DESCRIPTION
  > (normally 20 minutes after validated; entries are not validated
  > when not in use)
- `microsoft-arp-caching` §More information
  > If an entry is not used for a time between 15 to 45 seconds, it changes to the "Stale" state.
- Note: RFC 1122 sets the requirement to clear old entries. It is current. The three vendors' times differ, which shows that it depends on the device.
- Note: leaves out entries typed in by hand, which stay, and devices such as phones that offer no setting for it.

### units[0].learn.facts[8] ("fact-ask-again") — ✅

Text: When the entry is gone: for the next packet, the device broadcasts a request again.

- `rfc-826` §Packet Generation
  > If it finds the pair, it
  > gives the corresponding 48.bit Ethernet address back to the
  > caller (hardware driver) which then transmits the packet. If it
  > does not, it probably informs the caller that it is throwing the
  > packet away (on the assumption the packet will be retransmitted
  > by a higher network layer), and generates an Ethernet packet with
  > a type field of ether_type$ADDRESS_RESOLUTION.
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > If there is no entry, the source device sends a broadcast message to every device on
  > the network.
- `microsoft-arp-caching` §More information
  > Then, the host must send an ARP Request for IPV4 to the network when any IP datagram is sent to that destination.
- Note: RFC 826 defines what happens when the table has no entry. It is current.

### units[0].learn.facts[9] ("fact-local") — ✅

Text: Reaches: only your own network: routers don’t pass the broadcast on, so for anything farther a device asks for its router’s MAC address.

- `cisco-arp-config` §Proxy ARP
  > the router that separates the devices will not send a broadcast message because routers
  > do not pass hardware-layer broadcasts.
- `rfc-1812` §5.3.4
  > A router MUST NOT forward any packet that the router received as a
  > Link Layer broadcast, unless it is directed to an IP Multicast
  > address.
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > the sending device sends an ARP request for the MAC address of the default gateway.
- `rfc-826` §Packet Generation
  > As a packet is sent down through the network layers, routing
  > determines the protocol address of the next hop for the packet
- `rfc-1122` §3.3.1
  > If the destination is on a connected network, the
  > datagram is sent directly to the destination host; otherwise,
  > it has to be routed to a gateway on a connected network.
- Note: RFC 1812 defines what a router may forward, RFC 1122 how a host picks the next hop, and RFC 826 whose address is then looked up. All three are current.
- Note: leaves out proxy ARP, where the router answers but still does not pass the broadcast on.

### units[0].learn.facts[10] ("fact-command") — ✅

Text: To see it: on Windows and OpenBSD, arp -a lists the cache and arp -d deletes an entry.

- `microsoft-arp` §Parameters
  > Deletes the ARP entry for the specified inet_addr.
- `microsoft-arp` §Examples
  > To display the arp cache tables for all interfaces, type:
  > arp -a
- `openbsd-man-arp-8` §DESCRIPTION
  > Display all of the current ARP entries.
  > …
  > Delete an entry for the host called hostname.
- Note: two independent publishers state the same two options, each for its own system, and the claim is limited to those two systems.
- Note: leaves out that deleting needs an address after the option, and administrator rights on OpenBSD.
- Note: both pages are live. Microsoft's lists Windows 11 and Windows Server 2025, and OpenBSD's is the manual of the current version.

### units[0].learn.facts[11] ("fact-wait") — ✅

Text: While it waits: the device keeps the packet, at least the latest one, and sends it once the answer comes.

- `rfc-1122` §2.3.2.2
  > The link layer SHOULD save (rather than discard) at least
  > one (the latest) packet of each set of packets destined to
  > the same unresolved IP address, and transmit the saved
  > packet when the address has been resolved.
- `openbsd-man-arp-4` §DESCRIPTION
  > If a response is provided, the new
  > mapping is cached and any pending message is transmitted. ARP will queue at
  > most one packet while waiting for a response to a mapping request; only the
  > most recently transmitted packet is kept.
- Note: RFC 1122 defines this waiting behaviour for hosts. It is later than RFC 826, whose own example drops the packet, and it recommends keeping it instead, so the lesson gives the current practice.

### units[0].learn.facts[12] ("fact-name") — ✅

Text: Stands for: Address Resolution Protocol.

- `rfc-826` §Title
  > An Ethernet Address Resolution Protocol
- `cisco-arp-config` §Address Resolution Protocol
  > The Address Resolution Protocol (ARP) feature performs a required function in IP routing.
- `microsoft-arp` §Introduction
  > The arp command displays and modifies entries in the Address Resolution Protocol (ARP) cache.
- Note: RFC 826 defines the protocol and names it in its title. It is current.

### units[0].practice[0].options[0] (question "cache-hit") — ✅

Text: Sends the frame straight to 00:00:5E:00:53:01. (The answer.) Right. The answer is in the cache, so there’s nothing to ask.

- `rfc-826` §Packet Generation
  > If it finds the pair, it
  > gives the corresponding 48.bit Ethernet address back to the
  > caller (hardware driver) which then transmits the packet.
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > it looks in its ARP cache to see if there is a MAC address and corresponding
  > IP address for the destination device. If there is no entry, the source device sends a broadcast message to every device on
  > the network.
- Note: RFC 826 defines this lookup. It is current. Leaves out entries gone stale, as in "fact-cache-first".

### units[0].practice[0].options[1] (question "cache-hit") — ✅

Text: Broadcasts “Who has 192.168.1.1?” again. (Not the answer.) Not quite. It broadcasts a request when the cache has no answer, for example after the entry has been removed. Here the answer is there.

- `rfc-826` §Packet Generation
  > If it finds the pair, it
  > gives the corresponding 48.bit Ethernet address back to the
  > caller (hardware driver) which then transmits the packet.
- `cisco-arp-config` §ARP Caching
  > This minimizes the use of valuable network resources to broadcast for the same address each
  > time a datagram is sent.
  > …
  > Dynamic entries are added by Cisco software, kept for a period of time, and then removed.
- Note: RFC 826 defines when a request is made. It is current.

### units[0].practice[0].options[2] (question "cache-hit") — ✅

Text: Asks the router to confirm its address first. (Not the answer.) Not quite. While the answer is in its cache, the laptop just uses it.

- `microsoft-arp-caching` §More information
  > If the entry is in the "Reachable" state, Windows Vista TCP/IP hosts do not send ARP requests to the network. Therefore, Windows Vista TCP/IP hosts use the information in the cache.
- `rfc-826` §Packet Generation
  > If it finds the pair, it
  > gives the corresponding 48.bit Ethernet address back to the
  > caller (hardware driver) which then transmits the packet.
- Note: RFC 826 defines this lookup, with no confirming step. It is current.
- Note: leaves out that the same Microsoft section has Windows ask again when an entry has gone unused for some seconds and turned stale. That is the exception to the plain rule, and the lesson treats an old entry as one that has run out, so a beginner is not misled about an entry that is still good.

### units[0].practice[1].options[0] (question "who-answers") — ✅

Text: Ignores it: it isn’t 192.168.1.1. (The answer.) Yes. Every device reads the request, but only the one with that address answers.

- `rfc-826` §Packet Reception
  > Negative conditionals indicate an end of processing and a
  > discarding of the packet.
  > …
  > ?Am I the target protocol address?
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > Each device compares the IP address to its own. Only the device with the matching IP address replies to the sending
  > device
- Note: RFC 826 defines the reception steps. It is current. Leaves out proxy ARP, and that the phone may refresh an entry it already has for the laptop.

### units[0].practice[1].options[1] (question "who-answers") — ✅

Text: Answers with its own MAC address. (Not the answer.) Not quite. Only the device that has 192.168.1.1 answers, here the router.

- `rfc-826` §Packet Reception
  > ?Am I the target protocol address?
  > Yes:
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > Only the device with the matching IP address replies to the sending
  > device with a packet containing the MAC address for the device
- Note: RFC 826 defines who replies. It is current. Leaves out proxy ARP.

### units[0].practice[1].options[2] (question "who-answers") — ✅

Text: Passes the request on to other networks. (Not the answer.) Not quite. ARP stays on your own network.

- `cisco-arp-config` §Proxy ARP
  > the router that separates the devices will not send a broadcast message because routers
  > do not pass hardware-layer broadcasts.
- `rfc-826` §Packet Generation
  > It then causes
  > this packet to be broadcast to all stations on the Ethernet cable
  > originally determined by the routing mechanism.
- Note: RFC 826 defines how far a request is sent: the one local network it is broadcast on. It is current.

### units[0].practice[2].options[0] (question "far-away") — ✅

Text: The router’s, 192.168.1.1. (The answer.) Right. The packet’s next stop is the default gateway, so that’s the MAC address it needs.

- `rfc-826` §Packet Generation
  > As a packet is sent down through the network layers, routing
  > determines the protocol address of the next hop for the packet
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > When the destination device lies on a remote network, one beyond another Layer 3 device, the process is the same except that
  > the sending device sends an ARP request for the MAC address of the default gateway.
- Note: RFC 826 defines that the address looked up is the next hop's. It is current.

### units[0].practice[2].options[1] (question "far-away") — ✅

Text: example.net’s, 203.0.113.80. (Not the answer.) Not quite. ARP only reaches your own network, and example.net isn’t on it.

- `cisco-arp-config` §Proxy ARP
  > routers
  > do not pass hardware-layer broadcasts. Therefore, the addresses cannot be resolved.
- `cisco-arp-config` §Overview of the Address Resolution Protocol
  > When the destination device lies on a remote network, one beyond another Layer 3 device, the process is the same except that
  > the sending device sends an ARP request for the MAC address of the default gateway.
- `rfc-826` §Packet Generation
  > this packet to be broadcast to all stations on the Ethernet cable
- Note: RFC 826 defines the reach of a request. It is current.

## Traced and unbacked items

Unbacked:

- `title` — ✅ The bare name of the protocol.
- `units[0].name` — ✅ The bare name of the protocol.
- `units[0].practice[0].prompt (question "cache-hit")` — ✅ An example cache entry; no false premise.
- `units[0].practice[1].prompt (question "who-answers")` — ✅ Laptop and phone share one network, so the phone does receive the broadcast.
- `units[0].practice[2].prompt (question "far-away")` — ✅ The address is outside the laptop's network, as the prompt says.

Traced, the lesson and its Overview:

- `backing (the lesson's subtitle and summary)` — ✅ Says what the terms, "why-1", "why-2" and "fact-cache-first" say.
- `units[0].backing (the unit's full name and purpose)` — ✅ Matches "fact-name" and "fact-job".
- `units[0].scene.backing (the scene)` — ✅ Example addresses and labels only; the cache's two columns match "term-cache".
- `units[0].overview.hookBacking (the Overview hook)` — ✅ That the laptop already has the router's IP address follows from "fact-arp", where that address is what it asks with.
- `units[0].overview.backing (the Overview description)` — ✅ Its "only" matches "fact-cache-first" and "why-1". An ARP probe also asks about an address with no answer in the cache, so "deep-probe" does not go against it.
- `units[0].overview.facts[0] (Overview fact "Asks")` — ✅ Matches "term-request".
- `units[0].overview.facts[1] (Overview fact "Answered by")` — ✅ Matches "fact-arp".
- `units[0].overview.facts[2] (Overview fact "Kept in")` — ✅ Matches "term-cache".
- `units[0].overview.facts[3] (Overview fact "Reaches")` — ✅ Matches "fact-local".
- `units[0].overview.facts[4] (Overview fact "OSI layer")` — ✅ Matches "fact-osi".
- `units[0].overview.facts[5] (Overview fact "Defined in")` — ✅ Matches "fact-defined".

Traced, step "who-has":

- `units[0].steps[0] (step "who-has")` — ✅ Gateway, frame, empty cache, broadcast and waiting packet are all in the traced parts.
- `units[0].steps[0].facts[0] (step "who-has", fact "Looking for")` — ✅ The router's MAC address, by "fact-local".
- `units[0].steps[0].facts[1] (step "who-has", fact "In the cache")` — ✅ The state shown in the scene.
- `units[0].steps[0].facts[2] (step "who-has", fact "Sent to")` — ✅ Matches "fact-broadcast".
- `units[0].steps[0].events[0] (event "s1-miss")` — ✅ The lookup of "fact-cache-first", with no answer.
- `units[0].steps[0].events[1] (event "s1-ask")` — ✅ Sender, broadcast address and question match "fact-arp" and "fact-broadcast"; the times and addresses are example data.

Traced, step "only-the-owner":

- `units[0].steps[1] (step "only-the-owner")` — ✅ Every device reads, one answers, to the asker alone: "fact-arp".
- `units[0].steps[1].facts[0] (step "only-the-owner", fact "Who answers")` — ✅ Matches "fact-arp".
- `units[0].steps[1].facts[1] (step "only-the-owner", fact "Sent to")` — ✅ Matches "fact-arp".
- `units[0].steps[1].facts[2] (step "only-the-owner", fact "Answer")` — ✅ The router's example MAC address.
- `units[0].steps[1].events[0] (event "s2-answer")` — ✅ From the router to the laptop's own MAC address, as "term-reply" says.

Traced, step "cache-fills":

- `units[0].steps[2] (step "cache-fills")` — ✅ Keep the answer, then send the waiting packet: "fact-arp", "fact-wait", "fact-frame". It uses nothing from the note of "pattern" that is marked down above.
- `units[0].steps[2].facts[0] (step "cache-fills", fact "Cache now")` — ✅ The example entry.
- `units[0].steps[2].facts[1] (step "cache-fills", fact "Frame sent to")` — ✅ Matches "fact-frame".
- `units[0].steps[2].facts[2] (step "cache-fills", fact "Packet for")` — ✅ The packet keeps its far address while the frame goes to the router.
- `units[0].steps[2].events[0] (event "s3-add")` — ✅ Matches "fact-arp".
- `units[0].steps[2].events[1] (event "s3-packet")` — ✅ Matches "fact-frame" and "fact-wait".

Traced, step "send-again":

- `units[0].steps[3] (step "send-again")` — ✅ Matches "fact-cache-first" and "why-1".
- `units[0].steps[3].facts[0] (step "send-again", fact "In the cache")` — ✅ The entry added in the step before.
- `units[0].steps[3].facts[1] (step "send-again", fact "Broadcasts")` — ✅ Matches "fact-cache-first".
- `units[0].steps[3].facts[2] (step "send-again", fact "ARP messages")` — ✅ Matches "fact-cache-first", where it asks nobody.
- `units[0].steps[3].events[0] (event "s4-hit")` — ✅ The lookup finds the entry.
- `units[0].steps[3].events[1] (event "s4-packet")` — ✅ Matches "fact-cache-first" and "fact-frame".

Traced, step "entry-runs-out":

- `units[0].steps[4] (step "entry-runs-out")` — ✅ Matches "fact-life", then "fact-ask-again".
- `units[0].steps[4].facts[0] (step "entry-runs-out", fact "The entry")` — ✅ Matches "fact-life".
- `units[0].steps[4].facts[1] (step "entry-runs-out", fact "How long")` — ✅ Matches "fact-life".
- `units[0].steps[4].facts[2] (step "entry-runs-out", fact "Then")` — ✅ Matches "fact-ask-again".
- `units[0].steps[4].events[0] (event "s5-remove")` — ✅ Matches "term-timeout".
- `units[0].steps[4].events[1] (event "s5-miss")` — ✅ The lookup after the entry has gone.
- `units[0].steps[4].events[2] (event "s5-ask")` — ✅ The same request as the first one.
- `units[0].steps[4].events[3] (event "s5-answer")` — ✅ The same reply as the first one.
- `units[0].steps[4].events[4] (event "s5-add")` — ✅ The answer is kept again.

## Sources

All checked on 2026-12-26. RFC status is from the RFC Editor's own record for each RFC.

- `cisco-arp-config` — current. The page is live, in the guide for IOS XE 17.x; it says it was updated on 15 November 2022.
- `cisco-dai` — current. The page is live, for IOS XE 17.18.x; it says it was updated on 31 July 2025.
- `cloudflare-network-layer` — current. A command-line read was refused, so it was read in the browser; the saved text holds the opening and the cited section. A live explainer page.
- `microsoft-arp` — current. Live, updated 15 August 2025, and applies to Windows 11 and Windows Server 2025.
- `microsoft-arp-caching` — current. Live, updated 12 February 2026, and applies to supported Windows Server versions; its text describes the behaviour that began with Windows Vista.
- `microsoft-tcpip-subnetting` — current. The page is live.
- `openbsd-man-arp-4` — current. The live manual page of the current version.
- `openbsd-man-arp-8` — current. The live manual page of the current version.
- `rfc-1122` — current. Internet Standard, not obsoleted. Its updates concern TCP, type of service, source quench, the IP identification field and MPLS, not ARP or gateway choice.
- `rfc-1812` — current. Not obsoleted. RFC 2644 changes the default for directed IP broadcasts, and RFC 6633 drops source quench; neither touches the cited sections.
- `rfc-4861` — current. Not obsoleted. Updated by RFCs 5942, 6980, 7048, 7527, 7559, 8028, 8319, 8425, 9131, 9685, 9762 and 9926; none changes the cited facts.
- `rfc-5227` — current. Not obsoleted or updated.
- `rfc-791` — current. Internet Standard, not obsoleted. Its updates concern the type of service and identification fields.
- `rfc-826` — current. Internet Standard, not obsoleted. RFC 5227 keeps its rules and adds the address check; RFC 5494 concerns number assignment.
- `rfc-894` — current. Internet Standard, not obsoleted or updated.
- `rfc-919` — current. Internet Standard, not obsoleted or updated.
- `rfc-9542` — current. Best Current Practice, not obsoleted or updated.
- `rfc-9724` — current. Informational, not obsoleted or updated.

## Limit overrides

None.
