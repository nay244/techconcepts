```json fact-check
{
  "slug": "switch",
  "hash": "394f7eb0496d6ff39b975f4667461276c38410b9d12e6a780fca20ecc8801475",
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
    "units[0].overview.facts[0] (Overview fact \"Learns from\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Known address\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Unknown address\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"OSI layer\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"Defined in\")": "✅",
    "units[0].steps[0] (step \"no-match\")": "✅",
    "units[0].steps[0].facts[0] (step \"no-match\", fact \"Looking for\")": "✅",
    "units[0].steps[0].facts[1] (step \"no-match\", fact \"In the table\")": "✅",
    "units[0].steps[0].facts[2] (step \"no-match\", fact \"Sent out of\")": "✅",
    "units[0].steps[0].facts[3] (step \"no-match\", fact \"Kept by\")": "✅",
    "units[0].steps[0].events[0] (event \"s1-frame\")": "✅",
    "units[0].steps[0].events[1] (event \"s1-match\")": "✅",
    "units[0].steps[1] (step \"learns-the-sender\")": "✅",
    "units[0].steps[1].facts[0] (step \"learns-the-sender\", fact \"Learned from\")": "✅",
    "units[0].steps[1].facts[1] (step \"learns-the-sender\", fact \"On port\")": "✅",
    "units[0].steps[1].facts[2] (step \"learns-the-sender\", fact \"Set up by\")": "✅",
    "units[0].steps[1].events[0] (event \"s2-add\")": "✅",
    "units[0].steps[2] (step \"straight-to-one-port\")": "✅",
    "units[0].steps[2].facts[0] (step \"straight-to-one-port\", fact \"Learned\")": "✅",
    "units[0].steps[2].facts[1] (step \"straight-to-one-port\", fact \"Found\")": "✅",
    "units[0].steps[2].facts[2] (step \"straight-to-one-port\", fact \"Sent out of\")": "✅",
    "units[0].steps[2].events[0] (event \"s3-frame\")": "✅",
    "units[0].steps[2].events[1] (event \"s3-add\")": "✅",
    "units[0].steps[2].events[2] (event \"s3-match\")": "✅",
    "units[0].steps[3] (step \"to-everyone\")": "✅",
    "units[0].steps[3].facts[0] (step \"to-everyone\", fact \"Sent to\")": "✅",
    "units[0].steps[3].facts[1] (step \"to-everyone\", fact \"Sent out of\")": "✅",
    "units[0].steps[3].facts[2] (step \"to-everyone\", fact \"Kept by\")": "✅",
    "units[0].steps[3].facts[3] (step \"to-everyone\", fact \"Learned\")": "✅",
    "units[0].steps[3].events[0] (event \"s4-frame\")": "✅",
    "units[0].steps[3].events[1] (event \"s4-add\")": "✅",
    "units[0].steps[4] (step \"moved\")": "✅",
    "units[0].steps[4].facts[0] (step \"moved\", fact \"Laptop now on\")": "✅",
    "units[0].steps[4].facts[1] (step \"moved\", fact \"Learned from\")": "✅",
    "units[0].steps[4].facts[2] (step \"moved\", fact \"Sent out of\")": "✅",
    "units[0].steps[4].events[0] (event \"s5-frame\")": "✅",
    "units[0].steps[4].events[1] (event \"s5-update\")": "✅",
    "units[0].steps[4].events[2] (event \"s5-match\")": "✅",
    "units[0].steps[0].deep[0] (step \"no-match\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"learns-the-sender\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"straight-to-one-port\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"to-everyone\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"moved\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-switch\")": "✅",
    "units[0].learn.terms[1] (\"term-port\")": "✅",
    "units[0].learn.terms[2] (\"term-frame\")": "✅",
    "units[0].learn.terms[3] (\"term-table\")": "✅",
    "units[0].learn.terms[4] (\"term-learn\")": "✅",
    "units[0].learn.terms[5] (\"term-flood\")": "✅",
    "units[0].learn.terms[6] (\"term-broadcast\")": "✅",
    "units[0].learn.terms[7] (\"term-age\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-hub\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-many\", Learn's Go deeper)": "⚠️",
    "units[0].learn.deep[2] (\"deep-age\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[3] (\"deep-l3\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-start\")": "✅",
    "units[0].learn.facts[1] (\"fact-learn\")": "✅",
    "units[0].learn.facts[2] (\"fact-known\")": "✅",
    "units[0].learn.facts[3] (\"fact-unknown\")": "✅",
    "units[0].learn.facts[4] (\"fact-broadcast\")": "✅",
    "units[0].learn.facts[5] (\"fact-keep\")": "✅",
    "units[0].learn.facts[6] (\"fact-age\")": "✅",
    "units[0].learn.facts[7] (\"fact-move\")": "✅",
    "units[0].learn.facts[8] (\"fact-router\")": "✅",
    "units[0].learn.facts[9] (\"fact-wifi\")": "✅",
    "units[0].learn.facts[10] (\"fact-osi\")": "✅",
    "units[0].learn.facts[11] (\"fact-defined\")": "✅",
    "units[0].practice[0].options[0] (question \"unknown-tv\")": "✅",
    "units[0].practice[0].options[1] (question \"unknown-tv\")": "✅",
    "units[0].practice[0].options[2] (question \"unknown-tv\")": "✅",
    "units[0].practice[1].options[0] (question \"broadcast-ports\")": "✅",
    "units[0].practice[1].options[1] (question \"broadcast-ports\")": "✅",
    "units[0].practice[1].options[2] (question \"broadcast-ports\")": "✅",
    "units[0].practice[0].prompt (question \"unknown-tv\")": "✅",
    "units[0].practice[1].prompt (question \"broadcast-ports\")": "✅"
  },
  "sources": [
    { "id": "cisco-9300-mac-table", "current": true, "checked": "2026-12-26" },
    { "id": "cisco-arp-config", "current": true, "checked": "2026-12-26" },
    { "id": "cisco-network-switch-how", "current": true, "checked": "2026-12-26" },
    { "id": "cisco-unicast-flooding", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-network-switch", "current": true, "checked": "2026-12-26" },
    { "id": "ieee-802-1q-2022", "current": true, "checked": "2026-12-26" },
    { "id": "ieee-eui-guidelines", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-ndis-packet-filter", "current": true, "checked": "2026-12-26" },
    { "id": "openbsd-man-bpf-4", "current": true, "checked": "2026-12-26" },
    { "id": "openbsd-man-bridge-4", "current": true, "checked": "2026-12-26" },
    { "id": "openbsd-man-ifconfig-8", "current": true, "checked": "2026-12-26" },
    { "id": "paloalto-l2-interface", "current": true, "checked": "2026-12-26" },
    { "id": "paloalto-layer-7", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1812", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-4762", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-5556", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-826", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-894", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9542", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9724", "current": true, "checked": "2026-12-26" }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-26",
    "count": 155,
    "digest": "0b46857863c87b02f6f93b9117bb757d0fa13e5464130723e4b4bcd7e055e2ff",
    "files": {
      "cisco-arp-config": "b9341a8a4d38506e43eea54530afbea434088a646a60a47f1a380fd18cb06e5b",
      "cloudflare-network-switch": "59a181c29a18fd7cb916dc96bae3a4e8febd948d12da128401db65b72f2071ab",
      "paloalto-l2-interface": "954140f136cce37b24b2e98b2c2f8fc0b3f235a59a11919492b61d2ecb7e2b91",
      "cisco-unicast-flooding": "758dbd8ecc7e597e08a362415e448c4e7416e2b276c5bd1f185671c716327678",
      "rfc-4762": "5c1f8ae4b6ae226f843c3bd56af3af3971c8bcf4ac55b10f0caaa7bc1f82bb57",
      "cisco-9300-mac-table": "16dc07a492be985c733d78368117138020a6764ca04557fa6dc52fe7ef1f7937",
      "openbsd-man-ifconfig-8": "83e76af516c5686327627beefa44fc362c242c30efdda5d4d9ac8f7a3656b832",
      "openbsd-man-bridge-4": "c87c1a71b0db6aba2efc02610c6adc8eefc8dbd2cebc8e8d8f6d48003067dd59",
      "rfc-826": "01bc62fe6a37e90f1246ac43e8e145f1322b4ed1474836145c3da93d2bd3c8a6",
      "cisco-network-switch-how": "a3a479f498b74bc6df1af884fcddc2e24bd6c0a78f05ace658ba569330497aa3",
      "rfc-5556": "d6e7cda4329a883121d7d846b5f8da92b4f16a964c551c6be18663dba091bfca",
      "rfc-9542": "5c52f6cb6aacb1dea947a206bc8775ec8aaed52d74b92c600f1b1166d5c3c0f1",
      "rfc-894": "be88b9301e53f986aca3a0e55e488d1d79bae3f88fe3f257640397bc089e7035",
      "paloalto-layer-7": "6c8b8fdd7c0826f13ee29b9942071248f77c22757cd49d94215927a94f69bbe6",
      "rfc-9724": "b0ad27b88fe2c18981558885cff56b523539a5d69784a5188887ab0fbb06095e",
      "ieee-eui-guidelines": "2f0e6101d18f1e8bdaef5ccba8dd7f764843e4a9f275ecb93853a0d3f7f76da1",
      "microsoft-ndis-packet-filter": "1dea30787acf20a73de8464f885f5d5367916e20d4e5d006e08d5aad039fd5ec",
      "openbsd-man-bpf-4": "dd3de46dfe24267579feb2f1d9968c4b444ac36f4c19aaa1ecf341d53cb1d209",
      "rfc-1812": "72c2c27fecd3eef085f978a8c0ee5f364877708bfc0251af1c8437b56ad2f56d",
      "ieee-802-1q-2022": "6dc14f586f3028852307e3d14131833b738981b2a24e1be28a73ec932eb1f50f"
    }
  },
  "items": {
    "title": "3fb013adef7f96417a4aa62dd91cbf147a6b57fdd0e202c15a3e65a7d03d1fe5",
    "units[0].name": "0cb36a965a669a1d21bc352f6eeaaad865333b23cafbc9c7bee58041e6190e7b",
    "units[0].osi": "8b4373631a87dc10179b2311d9293de3908f881f6dc6f97f62fa688b69260426",
    "backing (the lesson's subtitle and summary)": "ad3f038dd036496786fd326ffe713696521bf38f374f69e4a895c840499862b8",
    "units[0].backing (the unit's full name and purpose)": "c74496b000fc00f1ae95d2056d7f56cdefaf6ea65b62fb7e98685c8f7a91fae5",
    "units[0].scene.backing (the scene)": "3e70a16dfd4c0abb98c39f3ecfdff0631140e6810ca44f1bd47167faab7bf681",
    "units[0].overview.hookBacking (the Overview hook)": "14e670fe97f55fc2294362e514316071d10b0f6f22dc3f27f1cc45c7678e60f8",
    "units[0].overview.backing (the Overview description)": "66a6a2f5dfc718954b2caf2c39c9a967cc0ecf12cc689333a5bf95a7f28b4568",
    "units[0].overview.facts[0] (Overview fact \"Learns from\")": "569f678a6968f96d00670d24f1bbbea2c0e7efa32d25c27d0de1df56b8b28206",
    "units[0].overview.facts[1] (Overview fact \"Known address\")": "1260eac82eb71e107aaacb92e1dc7ece10a77a06ec40a3fbe6cc05daf519eddf",
    "units[0].overview.facts[2] (Overview fact \"Unknown address\")": "357454bbe1ee42737a6b13bb9a3dcefcb0e8548cacd844b952bc3ccb85942d99",
    "units[0].overview.facts[3] (Overview fact \"OSI layer\")": "85e7b8cdbae34cd153bbaf4ea3780bf0e0f4118673a0a858e1c51c6c77ed6502",
    "units[0].overview.facts[4] (Overview fact \"Defined in\")": "189ef578c3bbbe5298693cd3bad42f94e1cf10283ec2dc2929466202933af897",
    "units[0].steps[0] (step \"no-match\")": "204f9342391d06302893bd12ea19e23d79a8c3683df14d0d90106df7118e635d",
    "units[0].steps[0].facts[0] (step \"no-match\", fact \"Looking for\")": "e632f1c1e75977266dceaf9bd3c1bc9c65013f1e8e37c074e0b997ba9eb6bc55",
    "units[0].steps[0].facts[1] (step \"no-match\", fact \"In the table\")": "0f65ea7bf51154337304bd4bb3f66a36287dbf8c3811d026a819081ebc25dfed",
    "units[0].steps[0].facts[2] (step \"no-match\", fact \"Sent out of\")": "2f1765a7cdbc9f013555c4ea775c320cd2c6db835174c59a8a90b84bc4c1460e",
    "units[0].steps[0].facts[3] (step \"no-match\", fact \"Kept by\")": "ddec2b5666b45d3c6c2956388512328e1c0cc0aa67ca9777324ef8a95ed0b523",
    "units[0].steps[0].events[0] (event \"s1-frame\")": "8513ed6af0db4b57c68962b2197b0a5a282bb5cebe54d7d76759400db21c2e6b",
    "units[0].steps[0].events[1] (event \"s1-match\")": "144d3e44fa159e2c6e06cfae674cfe4418bb4d368ce03853611eba4371ac1310",
    "units[0].steps[1] (step \"learns-the-sender\")": "193350fa4b24f4fcb944fd87599ca937932923d436bb5579b135c39f2afaba19",
    "units[0].steps[1].facts[0] (step \"learns-the-sender\", fact \"Learned from\")": "9df724f005fe8e000dcfe04a7893070072854659adc26a52b9ebacf62433f9d7",
    "units[0].steps[1].facts[1] (step \"learns-the-sender\", fact \"On port\")": "2cbd0bfffe5e491de475f8adb6ca9a6409b0808ad18ded39b35b309a48e26dbf",
    "units[0].steps[1].facts[2] (step \"learns-the-sender\", fact \"Set up by\")": "e237734a9061032e1b3155019f27524f3775893a1c40ad700c1b6a344225e386",
    "units[0].steps[1].events[0] (event \"s2-add\")": "8b0b3a8beb1868443b233206612b661627a5f1907276c11ca907cb5f2be41046",
    "units[0].steps[2] (step \"straight-to-one-port\")": "96ea08f2ee4fdc4caff4b387d7ccc6e5520ccce341db2cf13da2020e90f17b9d",
    "units[0].steps[2].facts[0] (step \"straight-to-one-port\", fact \"Learned\")": "c30cf6a2e306f5cd7b90de2d90933dfbb053e6f926f45f51a76f86251b7dca7c",
    "units[0].steps[2].facts[1] (step \"straight-to-one-port\", fact \"Found\")": "b6d117deb94bfed431c580fee542f37a171238efdf01a459a6927dcadfb5c855",
    "units[0].steps[2].facts[2] (step \"straight-to-one-port\", fact \"Sent out of\")": "a2e791bc92e6e7f25f9dcecdd973b59daac84ff702ac12a4a6db3407294482a4",
    "units[0].steps[2].events[0] (event \"s3-frame\")": "924007f48aa05cad244a163c5ceb48beaf6171b5d444d6bd6d349a733bf68be1",
    "units[0].steps[2].events[1] (event \"s3-add\")": "175b6fbd5a597da283bffe793478f852960d5eddb9912e02ac0d78bafc3ff79e",
    "units[0].steps[2].events[2] (event \"s3-match\")": "106f59fb8b6f1132bff7d493c4511d9cad5bf620e8713d20be5864b69679a031",
    "units[0].steps[3] (step \"to-everyone\")": "265e7a5fe1fbd05023a05c15e2b4b498cddcd4f4d3dcd2b4bd15d7bb230024bc",
    "units[0].steps[3].facts[0] (step \"to-everyone\", fact \"Sent to\")": "d95c329d341f3fc5570cd0ed710f2dc00f1dba9677d60ceed734d79c3a3d3cf6",
    "units[0].steps[3].facts[1] (step \"to-everyone\", fact \"Sent out of\")": "6dae529d6cc880f3af5ea2b77e92154f1468cf05c9758d51811fcf11285da582",
    "units[0].steps[3].facts[2] (step \"to-everyone\", fact \"Kept by\")": "e003e2f65516ae3b4d9c6081d6eaa261ec16dc59637c41e6450015a198914dfe",
    "units[0].steps[3].facts[3] (step \"to-everyone\", fact \"Learned\")": "67b6883ce69d471a225182c96a766b1f3b3bb593a7e09c5f36409a22785ecd51",
    "units[0].steps[3].events[0] (event \"s4-frame\")": "66bf357dddd8a54a54a7b9dd21a247aaa0b93c129e85989577510a70b75ff781",
    "units[0].steps[3].events[1] (event \"s4-add\")": "5cb6be7c4ffe7b6f58bc5ad3c76e66f19a312a0e2fb68ffcfb716e6f317ce167",
    "units[0].steps[4] (step \"moved\")": "3f663c9ee914e24c77bb41901556e30db8274728e02f3e182a46597da5ade516",
    "units[0].steps[4].facts[0] (step \"moved\", fact \"Laptop now on\")": "40f8a08843177289b95b10e9e56621a9c9ee6bdeffad9bdcb4f52087dec5b3ee",
    "units[0].steps[4].facts[1] (step \"moved\", fact \"Learned from\")": "e1b1ad826000e0199f49f1ce38fbe887a620729264d7f811605f4d101d87ca01",
    "units[0].steps[4].facts[2] (step \"moved\", fact \"Sent out of\")": "8f0d4418b67cd9fe87832b142a4f640cdb3082709b4d0f02ba0b79023d3a78cf",
    "units[0].steps[4].events[0] (event \"s5-frame\")": "9d2a8c5cf49d29b6de28e40dbc6a8b6b4a6d61949e0200128d25c652d416448e",
    "units[0].steps[4].events[1] (event \"s5-update\")": "6299e7843e8f8f05350fe6d2912460869f7b894fc74ae31dc79421f3c5431716",
    "units[0].steps[4].events[2] (event \"s5-match\")": "cd7eae5bf469fe5c0b17304b3131f6a833006c7c5801398d0607341119944c52",
    "units[0].steps[0].deep[0] (step \"no-match\", Go deeper)": "c102b26273948ffd7f099aaf84519218ec6aa171184be1829ef3408efc1e8c26",
    "units[0].steps[1].deep[0] (step \"learns-the-sender\", Go deeper)": "e106d43f192e7dd151d904e18c4a87941763a17c6038aac13513442df8459310",
    "units[0].steps[2].deep[0] (step \"straight-to-one-port\", Go deeper)": "e7519ef16cb1bd872f2cc8ccb97fdfa143662276923aa6829e3b60baaf0b6c10",
    "units[0].steps[3].deep[0] (step \"to-everyone\", Go deeper)": "2ae723d742f8d68cce9f1519c6f5f870f1a66437968912885d6d5c76d48761c2",
    "units[0].steps[4].deep[0] (step \"moved\", Go deeper)": "353e4877c9d23088c2c741a198d201ab465f84b88919f480573bd9eb65e1cd82",
    "units[0].learn.lead[0] (\"lead-1\")": "5c9417ea8a626460438bef78d9a968903de7f5f3c39185b65257703078cb44da",
    "units[0].learn.terms[0] (\"term-switch\")": "a96db7ae28277627b0688ab32f5dbb2b9903c0769f2f56c38e84c59420b45793",
    "units[0].learn.terms[1] (\"term-port\")": "1af48325c017a0e1e5c1df74e94c7435907d4fd7c709d703f6151850c1531765",
    "units[0].learn.terms[2] (\"term-frame\")": "bc90e7344e22b5802808d0f55a0dfe2a1a4d28e65d537d087e412c305eb22654",
    "units[0].learn.terms[3] (\"term-table\")": "35cd1f4254c75c487adbc3f21a95f50a59267ea972b752fe7eb16b9448e8170c",
    "units[0].learn.terms[4] (\"term-learn\")": "1341c42487dc44d93d70b575c8b39bfaf81514cce2ca6047688e6375aa1d010d",
    "units[0].learn.terms[5] (\"term-flood\")": "c92d5111650c3b1a8517dae300913d41ca5365b69255089b30136dedbefd5631",
    "units[0].learn.terms[6] (\"term-broadcast\")": "d5ac315d412d371f5fadd87ea24942e7c8c8b301cdf976325e5b587883a326c9",
    "units[0].learn.terms[7] (\"term-age\")": "97fc662c2931fe19727921834a75ee14d5aafedc19a06b1297c9f6ef3255bc46",
    "units[0].learn.pattern (\"pattern\")": "0147cd4e708be6da840acbbb757f4becbca95a8970889f4d1c4135aa469429a1",
    "units[0].learn.why[0] (\"why-1\")": "397b7dec54fe9e788e79e5b0aac0c0777774578241a81ffe66c238b3f3abbf19",
    "units[0].learn.why[1] (\"why-2\")": "28bda7e836778e605c71596895005cf4f3bf5d3d5d8052ecaadc92d7246d211d",
    "units[0].learn.deep[0] (\"deep-hub\", Learn's Go deeper)": "bb60438c4216d9c88e5abe3c177de91132b2da0d19e0504cb5c8860876384771",
    "units[0].learn.deep[1] (\"deep-many\", Learn's Go deeper)": "2924a4f56b2c0df5ad6554af1b76b1ad691f21a452b65730eb22a2a80a6b0c71",
    "units[0].learn.deep[2] (\"deep-age\", Learn's Go deeper)": "c65f12366d880c9d4e9f230b564cdd91b1fa573e05cc10f45e1ab8c5e75b3ba8",
    "units[0].learn.deep[3] (\"deep-l3\", Learn's Go deeper)": "6de193df84acaecd73afa7ae2db3b5ce3097d1ef295fb73157ced15d5ecdb7bb",
    "units[0].learn.facts[0] (\"fact-start\")": "f7f46e7500a516fecf384528510c94d37d64d69c094c4059b3dd686f054f97de",
    "units[0].learn.facts[1] (\"fact-learn\")": "aac819e8d7bd13454c49c7c7b60d44f2cca9c4dd421856c7a3a232c7ba921d5a",
    "units[0].learn.facts[2] (\"fact-known\")": "8fd9f550444827a8a126ac8be9e2524763800b3a3172fd48e2b3d7e185ef6e83",
    "units[0].learn.facts[3] (\"fact-unknown\")": "8a9ed7c00744cfcccf6ab2d474c9b996bdb645f5f535acbab5503e1d579d5222",
    "units[0].learn.facts[4] (\"fact-broadcast\")": "ca5ad5ff0baa0068fc43e94ce8f5b39c1f8a50c5dfc64c8b0ecb032365086e48",
    "units[0].learn.facts[5] (\"fact-keep\")": "cc6ee7559108f8ccfa602f061bc55f7fd9c79fdd7fcb163050cf601e2b3d3875",
    "units[0].learn.facts[6] (\"fact-age\")": "0ee9b7818ababc6b07ca1ebb3d034006ea66c21d7b95d59977af7bf15a0fac6c",
    "units[0].learn.facts[7] (\"fact-move\")": "42f4ebb121f8db9382e42010d9a024fd8b6c44c7da299de24cf3979529c85e2f",
    "units[0].learn.facts[8] (\"fact-router\")": "94367d9c6a1e26f66ce9f8e386a97f176ac71ec0b493fbccebaa0addf3185260",
    "units[0].learn.facts[9] (\"fact-wifi\")": "227d2a0acde93c5eec09615f57122eb00d4d97463e2620901c1fa05044f77ab3",
    "units[0].learn.facts[10] (\"fact-osi\")": "210fbdb52d4da9b27a8c28ee45e329112e918ab12cb942c7a997d69e49cb8e7c",
    "units[0].learn.facts[11] (\"fact-defined\")": "398d0830f9611eae5eae30ec7d4847db6706e3afc9cba6a571c9818c416fae14",
    "units[0].practice[0].options[0] (question \"unknown-tv\")": "95801707b2ac3984062b547889c1dd49332e1f6fb588dce6db30fbf564c13b8f",
    "units[0].practice[0].options[1] (question \"unknown-tv\")": "b8efa089bc4b21a07f7f40d5d0fbf2a52a4c549c8df5a7ad6dcf9bf8c43fbd98",
    "units[0].practice[0].options[2] (question \"unknown-tv\")": "772b01f6751e78915fb54ef96c1df7d7853c7150e90fc0d1fae4bfc6da64af4b",
    "units[0].practice[1].options[0] (question \"broadcast-ports\")": "66acc3a661aad4e18d97d91b3336d72f0db0c89e2a29c66ea85114b468b13989",
    "units[0].practice[1].options[1] (question \"broadcast-ports\")": "1c8031c38e321c97e395201e734af404493058438ef9f173af29fd1e76efdf4a",
    "units[0].practice[1].options[2] (question \"broadcast-ports\")": "2021f8843b7d03f7d60e0b5c75e35c291f38976e93a38538354de3ed0d5839a0",
    "units[0].practice[0].prompt (question \"unknown-tv\")": "25b7475289069ddb722b3429257ec226c881b8c29260683a2ce917aa7d2aa6f8",
    "units[0].practice[1].prompt (question \"broadcast-ports\")": "c0f344f4a2dd1f037d0d0fde7fad13a6f183d7f9ad4cf3b89cd62079a84825ab"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: switch

No citation on the sheet is marked as a defining standard, so every claim is judged on two independent sources. The currency of each source is under "The sources"; a claim's own currency note is given where there is more to say.

## The claims

### units[0].osi — ✅

Text: layer 2.

- `cisco-arp-config` §Devices That Do Not Use ARP
  > Layer 2 switches determine which port is connected to a device to which the message is addressed and send the message only to that port
- `cloudflare-network-switch` §What is a layer 2 switch? What is a layer 3 switch?
  > Most switches, however, are layer 2 switches.
- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > The hosts communicate with the firewall and each other at Layer 2 of the OSI model by exchanging frames.
- Note: Three vendors place the ordinary switch at layer 2. Layer 3 switches are left out of the badge; the lesson names them in its own Go deeper line.

### units[0].steps[0].deep[0] (step "no-match", Go deeper) — ✅

Text: Flooding like this is a normal part of a switch's work, not a fault.

- `cisco-unicast-flooding` §Problem Definition
  > Limited flooding is part of the normal switching process.
- `rfc-4762` §4.1
  > One of attributes of an Ethernet service is that frames sent to
  > broadcast addresses and to unknown destination MAC addresses are
  > flooded to all ports.
- Note: The claim is about the single flood just shown. It leaves out that constant flooding can slow a network, which Cisco also says.

### units[0].steps[1].deep[0] (step "learns-the-sender", Go deeper) — ✅

Text: Entries a switch learns like this are called dynamic; some switches also let you add static ones.

- `cisco-9300-mac-table` §MAC Address Table
  > Dynamic address—A source MAC address that the device learns and then ages when it is not in use.
- `cisco-9300-mac-table` §MAC Address Table
  > Static address—A manually entered unicast address that does not age and that is not lost when the device resets.
- `openbsd-man-ifconfig-8` §discover
  > there is no static entry and no dynamically learned entry for the destination
- `openbsd-man-ifconfig-8` §static
  > Add a static entry into the address cache pointing to interface.
- Note: Both documents describe current products.

### units[0].steps[2].deep[0] (step "straight-to-one-port", Go deeper) — ✅

Text: If a frame's destination is on the same port it came in on, the switch drops it instead of sending it back.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > If the destination address is on the port that sent the packet, the packet is filtered and not forwarded.
- `openbsd-man-bridge-4` §DESCRIPTION
  > If the destination is on the same segment as the origin segment, the bridge will drop the packet because the receiver has already had a chance to see the frame.
- Note: Cisco's word for the drop is a filtering word; the meaning is the same.

### units[0].steps[3].deep[0] (step "to-everyone", Go deeper) — ✅

Text: ARP, which finds a device's MAC address, sends its question as a broadcast, so a switch floods it out of every other port.

- `rfc-826` §An Example
  > and broadcasts this packet to everybody on the cable.
- `cisco-unicast-flooding` §Cause 1: Asymmetric Routing
  > This flooding is due to asymmetric routing, and may stop when server S1 sends a broadcast packet (for example Address Resolution Protocol (ARP)). Switch A will flood this packet to VLAN 1
- `cisco-arp-config` §Address Resolution Protocol
  > ARP finds the hardware address, also known as Media Access Control (MAC) address, of a host from its known IP address.
- `rfc-4762` §4.1
  > frames sent to
  > broadcast addresses and to unknown destination MAC addresses are
  > flooded to all ports.
- Note: Leaves out the unicast ARP checks that some hosts make; the ordinary question is a broadcast. RFC 5227 and RFC 5494 update RFC 826, and neither changes that.
- Note: That ARP finds a MAC address is also the subject of RFC 826's example, where the asking machine is missing the other's Ethernet address.

### units[0].steps[4].deep[0] (step "moved", Go deeper) — ✅

Text: Old entries are removed too. When no frame has come from an address for a while, its entry is dropped, and the device's next frame puts it back.

- `cisco-9300-mac-table` §MAC Address Table
  > A source MAC address that the device learns and then ages when it is not in use.
- `openbsd-man-ifconfig-8` §timeout
  > Set the timeout, in seconds, for addresses in the cache to time. The default is 240 seconds.
- `rfc-4762` §9.1
  > The aging timer for MAC address M SHOULD be reset when a packet with
  > source MAC address M is received.
- `cisco-9300-mac-table` §MAC Address Table Creation
  > The device provides dynamic addressing by learning the source address of packets it receives on each port and adding the address and its associated port number to the address table.
- `openbsd-man-ifconfig-8` §learn
  > Mark interface so that the source address of packets received from the interface are entered into the address cache. This is the default for interfaces added to the bridge.
- Note: Leaves out static entries, which stay, and the setting that turns ageing off. Neither is the ordinary case.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: A switch connects the devices of one wired network. From each frame that comes in, it learns which MAC address is on which port. A frame for an address it has learned goes out of that one port; a frame for an address it hasn't learned, or for everyone, goes out of every port except the one it came in on.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > The device provides dynamic addressing by learning the source address of packets it receives on each port and adding the address and its associated port number to the address table.
- `cisco-9300-mac-table` §MAC Address Table Creation
  > Using the MAC address table, the device forwards the packet only to the port associated with the destination address.
- `openbsd-man-bridge-4` §DESCRIPTION
  > When a frame comes in, the origin segment and the source address are recorded. If the bridge has no knowledge about where the destination is to be found, the bridge will forward the frame to all attached segments. If the destination is known to be on a different segment from its origin, the bridge will forward the packet only to the destination segment.
- `cisco-unicast-flooding` §Causes of Flooding
  > In this case the packet will be flooded out of all forwarding ports in its VLAN (except the port it was received on).
- `cloudflare-network-switch` §How do network switches know the MAC addresses of the devices in their network?
  > It forwards Computer A's message to all other computers on the network (except Computer A); this is known as "flooding"
- `rfc-4762` §4.1
  > frames sent to
  > broadcast addresses and to unknown destination MAC addresses are
  > flooded to all ports.
- `cisco-network-switch-how` §Introduction
  > They connect multiple devices, such as computers, wireless access points, printers, and servers; on the same network within a building or campus.
- `cisco-network-switch-how` §How to setup a network switch with a router?
  > extending the number of devices in your small office network, such as desktop computers, printers, laptops, etc. that have a wired connection to the internet.
- `cisco-unicast-flooding` §Cause 1: Asymmetric Routing
  > Switch A will flood this packet to VLAN 1 and switch B will receive and learn the MAC address of S1.
- `openbsd-man-ifconfig-8` §discover
  > the bridge will forward the packet to all member interfaces that have this flag set. This is the default for interfaces added to the bridge.
- Note: Leaves out VLANs, which can split one switch into several networks, and multicast. A new switch has one network until someone sets up more.

### units[0].learn.terms[0] ("term-switch") — ✅

Text: Switch: A box, also called a network switch, that connects the devices of one network: each plugs into a port with a cable, and the switch passes Ethernet frames between them.

- `cisco-network-switch-how` §Introduction
  > They connect multiple devices, such as computers, wireless access points, printers, and servers; on the same network within a building or campus.
- `cisco-network-switch-how` §How to setup a network switch with a router?
  > so you can setup a network switch to connect with your router.
- `openbsd-man-bridge-4` §DESCRIPTION
  > This link between the interfaces selectively forwards frames from each interface on the bridge to every other interface on the bridge.
- `rfc-5556` §2
  > Ethernet subnets have evolved from 'thicknet' to 'thinnet' to twisted
  > pair with hubs to twisted pair with switches
- `cloudflare-network-switch` §What is a network switch?
  > A network switch connects devices within a network (often a local area network, or LAN*) and forwards data packets to and from those devices.
- `cloudflare-network-switch` §How do network switches know the MAC addresses of the devices in their network?
  > Suppose Computer A is connected to an Ethernet cable that plugs into the switch's Port 1
- Note: Both Cisco and Cloudflare use the longer name for the thing. The idea leaves out virtual switches, which are software and not a box, and VLANs.

### units[0].learn.terms[1] ("term-port") — ✅

Text: Port: A socket on the switch where a device's cable plugs in.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > you can connect any port on the device to other network devices.
- `rfc-5556` §3.1
  > Bridge autolearning already is susceptible to moving
  > nodes between ports, because previously learned associations between
  > the port and link address change.
- `cloudflare-network-switch` §How do network switches know the MAC addresses of the devices in their network?
  > Suppose Computer A is connected to an Ethernet cable that plugs into the switch's Port 1, Computer B is connected to Port 2, and Computer C to Port 3.
- Note: The everyday word for the physical connector is the lesson's own.

### units[0].learn.terms[2] ("term-frame") — ✅

Text: Frame: What a packet travels in across your own network, with the MAC address it's for and the one it's from at the front.

- `rfc-9542` §3
  > the EtherType of the protocol data in the
  > frame appears immediately after the destination and source MAC
  > addresses.
- `rfc-894` §Frame Format
  > IP datagrams are transmitted in standard Ethernet frames.
- `paloalto-layer-7` §Encapsulation Process (Data Flow Downwards)
  > The data link layer (Layer 2) encapsulates this packet in a frame, adding MAC addresses in its header
- Note: RFC 9542's figure also draws the two addresses as the first fields, with the destination before the source. The idea leaves out frames that carry something other than a packet.

### units[0].learn.terms[3] ("term-table") — ✅

Text: MAC table: The switch's list of which MAC address (a network card's hardware number) is on which port.

- `cisco-9300-mac-table` §MAC Address Table
  > The MAC address table contains address information that the device uses to forward traffic between ports. All MAC addresses in the address table are associated with one or more ports.
- `openbsd-man-bridge-4` §DESCRIPTION
  > A table is built containing the MAC address and segment to which the MAC address is attached.
- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > The firewall puts source address 0A-76-F2-60-EA-83 and associated Eth1/1 into its MAC table.
- `rfc-9724` §2.1
  > A universally administered address is uniquely assigned to a device
  > by its manufacturer.
- `cisco-arp-config` §Address Resolution Protocol
  > ARP finds the hardware address, also known as Media Access Control (MAC) address, of a host from its known IP address.
- Note: Leaves out the random MAC addresses that phones use on Wi-Fi; on the wired network the lesson shows, the card's own number is the ordinary case.

### units[0].learn.terms[4] ("term-learn") — ✅

Text: Learning: Noting each incoming frame's source MAC address beside the port it came in on.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > The device provides dynamic addressing by learning the source address of packets it receives on each port and adding the address and its associated port number to the address table.
- `openbsd-man-bridge-4` §DESCRIPTION
  > When a frame comes in, the origin segment and the source address are recorded.
- `openbsd-man-ifconfig-8` §learn
  > Mark interface so that the source address of packets received from the interface are entered into the address cache.
- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > The firewall puts source address 0A-76-F2-60-EA-83 and associated Eth1/1 into its MAC table.
- Note: Four statements from three publishers agree.

### units[0].learn.terms[5] ("term-flood") — ✅

Text: Flooding: Sending a copy of a frame out of every port except the one it came in on, when the switch doesn't know which port leads to its destination.

- `cisco-unicast-flooding` §Causes of Flooding
  > The very cause of flooding is that destination MAC address of the packet is not in the L2 forwarding table of the switch. In this case the packet will be flooded out of all forwarding ports in its VLAN (except the port it was received on).
- `cloudflare-network-switch` §How do network switches know the MAC addresses of the devices in their network?
  > It forwards Computer A's message to all other computers on the network (except Computer A); this is known as "flooding"
- `openbsd-man-bridge-4` §DESCRIPTION
  > If the bridge has no knowledge about where the destination is to be found, the bridge will forward the frame to all attached segments.
- `openbsd-man-ifconfig-8` §discover
  > If the bridge has no address cache entry for the destination of a packet
- `rfc-4762` §4.1
  > frames sent to
  > broadcast addresses and to unknown destination MAC addresses are
  > flooded to all ports.
- Note: The word is also used for sending a broadcast out of every other port, as the lesson does in a Go deeper line. The idea gives the main case and does not rule the other out.

### units[0].learn.terms[6] ("term-broadcast") — ✅

Text: Broadcast address: The address that means every device on the network: ff:ff:ff:ff:ff:ff.

- `rfc-894` §Address Mappings
  > should be mapped to the broadcast
  > Ethernet address (of all binary ones, FF-FF-FF-FF-FF-FF hex).
- `ieee-eui-guidelines` §Unassigned and NULL EUI values
  > The all-ones 48-bit value (FF-FF-FF-FF-FF-FF)
  > and 64-bit value (FF-FF-FF-FF-FF-FF-FF-FF) are IEEE 802 multicast (group)
  > MAC addresses indicating all stations on a network.
- Note: The sources write it with hyphens and capitals; the value is the same.

### units[0].learn.terms[7] ("term-age") — ✅

Text: Ageing out: Removing a table entry when no frame has come from its address for a while.

- `cisco-9300-mac-table` §MAC Address Table
  > A source MAC address that the device learns and then ages when it is not in use.
- `openbsd-man-ifconfig-8` §timeout
  > Set the timeout, in seconds, for addresses in the cache to time.
- `cisco-unicast-flooding` §Cause 1: Asymmetric Routing
  > Since the switch is not receiving traffic constantly, this forwarding entry will eventually age out and flooding will resume.
- `rfc-4762` §9.1
  > PEs that learn remote MAC addresses SHOULD have an aging mechanism to
  > remove unused entries associated with a PW label.
- Note: RFC 4762 also resets the timer on a frame from that address, which is the lesson's condition.

### units[0].learn.pattern ("pattern") — ✅

Text: Note the sender's port; Look up the destination; Found it: out of that one port; No match, or for everyone: out of every other port. What a switch does with each frame that comes in.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > The device provides dynamic addressing by learning the source address of packets it receives on each port and adding the address and its associated port number to the address table.
- `cisco-9300-mac-table` §MAC Address Table Creation
  > Using the MAC address table, the device forwards the packet only to the port associated with the destination address.
- `openbsd-man-bridge-4` §DESCRIPTION
  > When a frame comes in, the origin segment and the source address are recorded. If the bridge has no knowledge about where the destination is to be found, the bridge will forward the frame to all attached segments. If the destination is known to be on a different segment from its origin, the bridge will forward the packet only to the destination segment.
- `cisco-unicast-flooding` §Causes of Flooding
  > In this case the packet will be flooded out of all forwarding ports in its VLAN (except the port it was received on).
- `cloudflare-network-switch` §How do network switches know the MAC addresses of the devices in their network?
  > It records Computer A's MAC address and the port its message came in on
- `rfc-4762` §4.1
  > frames sent to
  > broadcast addresses and to unknown destination MAC addresses are
  > flooded to all ports.
- `cisco-unicast-flooding` §Cause 1: Asymmetric Routing
  > Switch A will flood this packet to VLAN 1
- `openbsd-man-ifconfig-8` §discover
  > the bridge will forward the packet to all member interfaces that have this flag set.
- Note: The order, sender first and then destination, is the order OpenBSD and Cloudflare give. It leaves out the frame whose destination is on the port it came from, which a Go deeper line covers.

### units[0].learn.why[0] ("why-1") — ✅

Text: A switch learns where each device is so that a frame for one device goes down that device's cable alone, not to everyone.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > Using the MAC address table, the device forwards the packet only to the port associated with the destination address.
- `openbsd-man-bridge-4` §DESCRIPTION
  > This allows a bridge to be more selective about what it forwards, which can be used to reduce traffic on a set of segments
- `rfc-5556` §3.2
  > port
  > autolearning reduces unnecessary broadcast of unicast traffic.
- Note: The purpose is stated by both OpenBSD and RFC 5556.

### units[0].learn.why[1] ("why-2") — ✅

Text: You don't have to fill the table in: plug the devices in, and the switch learns the rest from the frames they send.

- `cisco-network-switch-how` §Unmanaged switches
  > An unmanaged network switch is designed so that you can simply plug them in and they work, no configuration required.
- `cisco-9300-mac-table` §Default MAC Address Table Settings
  > Automatically learned
- `rfc-5556` §3.2
  > Both bridges and hubs are zero configuration devices; hubs having no
  > configuration at all, and bridges being automatically
  > self-configured.
- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > The firewall puts source address 0A-76-F2-60-EA-83 and associated Eth1/1 into its MAC table.
- Note: Leaves out the static entries someone may choose to add, which the lesson mentions in a Go deeper line.

### units[0].learn.deep[0] ("deep-hub", Learn's Go deeper) — ✅

Text: A hub, the box switches replaced, keeps no table and learns nothing.

- `cisco-arp-config` §Devices That Do Not Use ARP
  > They send messages out all ports to the devices and operate at Layer 1, but they do not maintain an address table.
- `openbsd-man-bridge-4` §DESCRIPTION
  > It differs from a hub in that it will "learn" which machines are on each of its attached segments by actively listening to incoming traffic and examining the headers of each frame.
- `rfc-5556` §2
  > Ethernet subnets have evolved from 'thicknet' to 'thinnet' to twisted
  > pair with hubs to twisted pair with switches
- `cisco-network-switch-how` §Network hubs and switches
  > A switch avoids these and other limitations of network hubs.
- Note: RFC 5556 gives the change from hubs to switches in order; Cisco gives the reason a switch is used in a hub's place. The small describing clause puts the two in a beginner's words.

### units[0].learn.deep[1] ("deep-many", Learn's Go deeper) — ⚠️

Text: One port can lead to another switch, so the table can list several addresses on one port.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > With multiple MAC addresses supported on all ports, you can connect any port on the device to other network devices.
- `openbsd-man-bridge-4` §DESCRIPTION
  > It differs from a hub in that it will "learn" which machines are on each of its attached segments
- `cisco-network-switch-how` §Network hubs and switches
  > A large network may include multiple switches, which connect different groups of computer systems together.

What is wrong: the second half, several addresses on one port, is confirmed by Cisco and OpenBSD. The first half, that a port can lead to another switch, is not confirmed by a second independent source. The two Cisco pages are one publisher, and even they only say it between them (a port takes other network devices; a large network has several switches). The cited OpenBSD section never mentions a second switch. The claim is not false. Another section already in this lesson's registry, Cloudflare's "What is a network switch?", which I read in this run, does say that the device a switch sends to may itself be a switch, but this part does not cite it.

### units[0].learn.deep[2] ("deep-age", Learn's Go deeper) — ✅

Text: How long is "a while"? It can be changed, and the default differs: 300 seconds on Cisco's Catalyst 9300 switches, 240 on OpenBSD's bridge.

- `cisco-9300-mac-table` §Changing the Address Aging Time
  > The range is 10 to 1000000 seconds. The default is 300.
- `openbsd-man-ifconfig-8` §timeout
  > Set the timeout, in seconds, for addresses in the cache to time. The default is 240 seconds.
- Note: Two independent publishers each state that the time can be changed and has a default, and together they show that the default differs. Each number is given as one named product's own setting, and it comes from that product's own current manual.

### units[0].learn.deep[3] ("deep-l3", Learn's Go deeper) — ✅

Text: Some switches, called layer 3 switches, can also route using IP addresses.

- `cisco-arp-config` §Devices That Do Not Use ARP
  > However, Layer 3 switches are routers that build an ARP cache (table).
- `cloudflare-network-switch` §What is a layer 2 switch? What is a layer 3 switch?
  > while layer 3 switches forward data based on the destination IP address. Some switches can do both.
- Note: Both describe current practice.

### units[0].learn.facts[0] ("fact-start") — ✅

Text: At the start: the MAC table is empty.

- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > The firewall begins with an empty MAC table.
- `cisco-9300-mac-table` §Default MAC Address Table Settings
  > None configured
- `cloudflare-network-switch` §How do network switches know the MAC addresses of the devices in their network?
  > Now, suppose the switch was just turned on and has not yet created its CAM table.
- Note: Palo Alto describes its firewall acting as a switch. Cisco's line is the default for static entries. A switch with static entries saved in its setup starts with those, which is the rarer case.

### units[0].learn.facts[1] ("fact-learn") — ✅

Text: Learns from: the source MAC address of each frame that comes in, beside the port it came in on.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > The device provides dynamic addressing by learning the source address of packets it receives on each port and adding the address and its associated port number to the address table.
- `openbsd-man-bridge-4` §DESCRIPTION
  > When a frame comes in, the origin segment and the source address are recorded.
- `openbsd-man-ifconfig-8` §learn
  > Mark interface so that the source address of packets received from the interface are entered into the address cache.
- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > The firewall puts source address 0A-76-F2-60-EA-83 and associated Eth1/1 into its MAC table.
- `cloudflare-network-switch` §How do network switches know the MAC addresses of the devices in their network?
  > It records Computer A's MAC address and the port its message came in on
- Note: Four publishers agree.

### units[0].learn.facts[2] ("fact-known") — ✅

Text: Address in the table: the frame goes out of that one port only.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > Using the MAC address table, the device forwards the packet only to the port associated with the destination address.
- `openbsd-man-bridge-4` §DESCRIPTION
  > If the destination is known to be on a different segment from its origin, the bridge will forward the packet only to the destination segment.
- Note: Leaves out the frame whose destination is on the port it came in on; a Go deeper line covers it.

### units[0].learn.facts[3] ("fact-unknown") — ✅

Text: Address not in the table: the switch floods the frame: a copy out of every port except the one it came in on.

- `cisco-unicast-flooding` §Causes of Flooding
  > In this case the packet will be flooded out of all forwarding ports in its VLAN (except the port it was received on).
- `cloudflare-network-switch` §How do network switches know the MAC addresses of the devices in their network?
  > It forwards Computer A's message to all other computers on the network (except Computer A); this is known as "flooding"
- `openbsd-man-bridge-4` §DESCRIPTION
  > If the bridge has no knowledge about where the destination is to be found, the bridge will forward the frame to all attached segments.
- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > it broadcasts the frame to all of its Layer 2 interfaces.
- `rfc-4762` §4.1
  > frames sent to
  > broadcast addresses and to unknown destination MAC addresses are
  > flooded to all ports.
- Note: Leaves out VLANs and the switches that can be set to block unknown frames on a port.

### units[0].learn.facts[4] ("fact-broadcast") — ✅

Text: Broadcast: ff:ff:ff:ff:ff:ff goes out of every port except the one it came in on, so every device gets a copy.

- `rfc-4762` §4.1
  > frames sent to
  > broadcast addresses and to unknown destination MAC addresses are
  > flooded to all ports.
- `cisco-unicast-flooding` §Cause 1: Asymmetric Routing
  > Switch A will flood this packet to VLAN 1
- `openbsd-man-ifconfig-8` §discover
  > the bridge will not send packets out of this interface unless the packet is a broadcast packet
- `ieee-eui-guidelines` §Unassigned and NULL EUI values
  > The all-ones 48-bit value (FF-FF-FF-FF-FF-FF)
  > and 64-bit value (FF-FF-FF-FF-FF-FF-FF-FF) are IEEE 802 multicast (group)
  > MAC addresses indicating all stations on a network.
- Note: RFC 4762 and Cisco each state that a broadcast is flooded. Leaving out the arrival port is what flooding means: Cisco says so in the section that Cause 1 sits under. RFC 4762 leaves that detail out and does not deny it.
- Note: In this part only the IEEE guide spells the address out. RFC 894 gives the same value where the lesson defines the broadcast address. Leaves out VLANs.

### units[0].learn.facts[5] ("fact-keep") — ✅

Text: Each device: keeps a frame for its own MAC address or for everyone, and ignores the rest.

- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > The host at 0C-71-D4-E6-13-44 receives the broadcast, but the destination MAC address is not its own MAC address, so it drops the frame.
- `microsoft-ndis-packet-filter` §Remarks
  > Directed packets contain a destination address equal to the station address of the NIC.
  > … Broadcast packets.
- `openbsd-man-bpf-4` §BIOCPROMISC
  > Forces the interface into promiscuous mode. All packets, not just those destined for the local host, are processed.
- Note: OpenBSD states the whole rule from its exception: outside that mode a card takes only what is meant for its host. Microsoft lists what that is, with broadcasts beside frames for the card's own address.
- Note: Leaves out multicast groups a device has joined, and the capture mode in which a card takes everything. Neither is what a beginner's device ordinarily shows.

### units[0].learn.facts[6] ("fact-age") — ✅

Text: Old entries: when no frame has come from an address for a while, its entry ages out; the device's next frame puts it back.

- `cisco-9300-mac-table` §MAC Address Table
  > A source MAC address that the device learns and then ages when it is not in use.
- `openbsd-man-ifconfig-8` §timeout
  > Set the timeout, in seconds, for addresses in the cache to time.
- `cisco-unicast-flooding` §Cause 1: Asymmetric Routing
  > Since the switch is not receiving traffic constantly, this forwarding entry will eventually age out and flooding will resume.
- `rfc-4762` §9.1
  > The aging timer for MAC address M SHOULD be reset when a packet with
  > source MAC address M is received.
- `openbsd-man-ifconfig-8` §learn
  > Mark interface so that the source address of packets received from the interface are entered into the address cache.
- Note: That the next frame puts the entry back is ordinary learning, which Cisco's flooding page also describes for a host that sends again. Leaves out static entries.

### units[0].learn.facts[7] ("fact-move") — ✅

Text: A device moves: the switch updates its entry from the first frame the device sends on its new port.

- `rfc-5556` §3.1
  > Bridge autolearning already is susceptible to moving
  > nodes between ports, because previously learned associations between
  > the port and link address change.
- `cisco-9300-mac-table` §Configuring MAC Address Move Notification Traps
  > whenever a MAC address moves from one port to another within the same VLAN.
- `cisco-9300-mac-table` §MAC Address Table Creation
  > The device provides dynamic addressing by learning the source address of packets it receives on each port and adding the address and its associated port number to the address table.
- Note: Both publishers say that the learned port changes when a device moves, and that learning is what does it. That the first frame is enough follows from learning on every packet received. Leaves out that a switch may already clear the old entry when the cable comes out.

### units[0].learn.facts[8] ("fact-router") — ✅

Text: Switch or router: a switch connects the devices of one network; a router joins networks.

- `cisco-network-switch-how` §What is a router and how does it work in a network?
  > While switches allow different devices on a network to communicate, routers allow different networks to communicate.
- `rfc-1812` §2.2.3
  > In the Internet model, constituent networks are connected together by
  > IP datagram forwarders which are called routers or IP routers.
- `cloudflare-network-switch` §What is the difference between a switch and a router?
  > Routers do this by connecting with different networks and forwarding data from network to network
- Note: RFC 2644 and RFC 6633 update RFC 1812 in other sections. Leaves out layer 3 switches, which a Go deeper line covers.

### units[0].learn.facts[9] ("fact-wifi") — ✅

Text: On Wi-Fi: every device in range hears each frame, and can read its MAC addresses.

- `rfc-9724` §2.1
  > Wi-Fi interfaces have an L2 address
  > (also referred to as a MAC address) that can be seen by anybody who
  > can receive the radio signal transmitted by the network interface.
- `rfc-9724` §2.2
  > MAC addresses can be easily observed by a third party, such as a
  > passive device listening to communications in the same L2 network.
- `microsoft-ndis-packet-filter` §Remarks
  > the protocol driver continues to receive packets even if the sending network node does not direct them to it.
  > … All 802.11 control packets received by the 802.11 station.
- Note: Microsoft states it from the card's side: a Wi-Fi card can hand over frames that were not sent to it, whole and in the form it received them. The lesson says a device can read the addresses, not that it ordinarily does. Very short range effects, such as aimed beams, are left out.

### units[0].learn.facts[10] ("fact-osi") — ✅

Text: OSI layer: 2, data link.

- `cisco-arp-config` §Devices That Do Not Use ARP
  > Layer 2 switches determine which port is connected to a device to which the message is addressed
- `cloudflare-network-switch` §What is a layer 2 switch? What is a layer 3 switch?
  > Network switches can operate at either OSI layer 2 (the data link layer) or layer 3 (the network layer).
  > … Most switches, however, are layer 2 switches.
- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > The hosts communicate with the firewall and each other at Layer 2 of the OSI model by exchanging frames.
- Note: Gives the ordinary switch and leaves layer 3 switches to the Go deeper line.

### units[0].learn.facts[11] ("fact-defined") — ✅

Text: Defined in: IEEE 802.1Q, which calls a switch a bridge.

- `ieee-802-1q-2022` §IEEE 802.1Q-2022
  > the operation of MAC Bridges and VLAN Bridges, including management, protocols, and algorithms.
- `rfc-4762` §4.2
  > Standard learning, filtering, and forwarding actions, as defined in
  > [802.1D-ORIG], [802.1D-REV], and [802.1Q], are required when a PW or
  > AC state changes.
- `rfc-5556` §2.5
  > 802.1D - added bridges (i.e., switches) and a spanning tree
  > protocol (STP)
- Note: IEEE lists 802.1Q-2022 as an active standard with six published amendments; none replaces it. RFC 5556 says that a bridge and a switch are the same thing, and names the older 802.1D, whose bridges the IEEE page now places in 802.1Q.

### units[0].practice[0].options[0] (question "unknown-tv") — ✅

Text (the answer): It floods it: a copy out of every port except the laptop's. Feedback: Right. The TV's address isn't in the table, so the switch can't tell which port leads to it. The TV keeps its copy; the others ignore theirs.

- `cisco-unicast-flooding` §Causes of Flooding
  > The very cause of flooding is that destination MAC address of the packet is not in the L2 forwarding table of the switch. In this case the packet will be flooded out of all forwarding ports in its VLAN (except the port it was received on).
- `cloudflare-network-switch` §How do network switches know the MAC addresses of the devices in their network?
  > It forwards Computer A's message to all other computers on the network (except Computer A); this is known as "flooding"
- `openbsd-man-bridge-4` §DESCRIPTION
  > If the bridge has no knowledge about where the destination is to be found, the bridge will forward the frame to all attached segments.
- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > the destination MAC address is not its own MAC address, so it drops the frame.
- `microsoft-ndis-packet-filter` §Remarks
  > Directed packets contain a destination address equal to the station address of the NIC.
- Note: The option is marked as the answer, and it is.

### units[0].practice[0].options[1] (question "unknown-tv") — ✅

Text (not the answer): It drops it, because the TV isn't in its table. Feedback: No. A switch doesn't drop a frame for an address it hasn't learned: it floods it, so the frame still reaches the TV.

- `cisco-unicast-flooding` §Causes of Flooding
  > In this case the packet will be flooded out of all forwarding ports in its VLAN (except the port it was received on).
- `openbsd-man-bridge-4` §DESCRIPTION
  > If the bridge has no knowledge about where the destination is to be found, the bridge will forward the frame to all attached segments.
- `openbsd-man-ifconfig-8` §discover
  > the bridge will forward the packet to all member interfaces that have this flag set. This is the default for interfaces added to the bridge.
- Note: Leaves out switches set by hand to block unknown frames on a port. The default is as the feedback says.

### units[0].practice[0].options[2] (question "unknown-tv") — ✅

Text (not the answer): It sends it out of the TV's port only. Feedback: It would if it knew which port that was. It learns a device's port from the frames that device sends, and the TV hasn't sent one.

- `cisco-9300-mac-table` §MAC Address Table Creation
  > The device provides dynamic addressing by learning the source address of packets it receives on each port and adding the address and its associated port number to the address table.
  > … Using the MAC address table, the device forwards the packet only to the port associated with the destination address.
- `openbsd-man-bridge-4` §DESCRIPTION
  > When a frame comes in, the origin segment and the source address are recorded.
  > … If the destination is known to be on a different segment from its origin, the bridge will forward the packet only to the destination segment.
- `paloalto-l2-interface` §Configure a Layer 2 Interface
  > The firewall puts source address 0A-76-F2-60-EA-83 and associated Eth1/1 into its MAC table.
- Note: That the TV has sent nothing is given by the prompt.

### units[0].practice[1].options[0] (question "broadcast-ports") — ✅

Text (the answer): Ports 2, 3, 4 and 5. Feedback: Right. A broadcast goes out of every port except the one it came in on, and every device keeps it.

- `rfc-4762` §4.1
  > frames sent to
  > broadcast addresses and to unknown destination MAC addresses are
  > flooded to all ports.
- `cisco-unicast-flooding` §Cause 1: Asymmetric Routing
  > Switch A will flood this packet to VLAN 1
- `openbsd-man-ifconfig-8` §discover
  > the bridge will not send packets out of this interface unless the packet is a broadcast packet
- `microsoft-ndis-packet-filter` §Remarks
  > Broadcast packets.
- `ieee-eui-guidelines` §Unassigned and NULL EUI values
  > MAC addresses indicating all stations on a network.
- Note: The arrival port is left out because that is what flooding means, as Cisco says in the section above Cause 1. The device keeps the frame because it is addressed to every station (IEEE) and its card takes broadcasts (Microsoft); it may then find nothing in it to act on.

### units[0].practice[1].options[1] (question "broadcast-ports") — ✅

Text (not the answer): Only the ports whose devices are in its table. Feedback: No. A broadcast goes out of every port except the one it came in on, whatever is in the table.

- `rfc-4762` §4.1
  > frames sent to
  > broadcast addresses and to unknown destination MAC addresses are
  > flooded to all ports.
- `openbsd-man-ifconfig-8` §discover
  > the bridge will not send packets out of this interface unless the packet is a broadcast packet, multicast packet, or a packet with a destination address found on the interface's segment.
- `cisco-9300-mac-table` §MAC Address Table Creation
  > Using the MAC address table, the device forwards the packet only to the port associated with the destination address.
- Note: OpenBSD's line is from the "off" form of the same setting, printed directly after it: a broadcast still goes out where a frame with an unlisted address would not, so the table does not decide it. The Cisco line is about a frame for one device and does not count towards this claim.

### units[0].practice[1].options[2] (question "broadcast-ports") — ✅

Text (not the answer): None: no device has that address. Feedback: No device has it, but it means everyone: the switch sends it out of every other port, and every device keeps it.

- `rfc-894` §Address Mappings
  > should be mapped to the broadcast
  > Ethernet address (of all binary ones, FF-FF-FF-FF-FF-FF hex).
- `ieee-eui-guidelines` §Unassigned and NULL EUI values
  > MAC addresses indicating all stations on a network. These all-ones values are
  > not valid EUIs.
- `rfc-4762` §4.1
  > frames sent to
  > broadcast addresses and to unknown destination MAC addresses are
  > flooded to all ports.
- `microsoft-ndis-packet-filter` §Remarks
  > Broadcast packets.
- `cisco-unicast-flooding` §Cause 1: Asymmetric Routing
  > Switch A will flood this packet to VLAN 1
- `openbsd-man-ifconfig-8` §discover
  > the bridge will not send packets out of this interface unless the packet is a broadcast packet
- Note: IEEE says that the value is never a device's own address; RFC 894 gives it as the broadcast address, so not one machine's.

## The traced and unbacked parts

There are no example or analogy parts on this sheet. Every MAC address used in Watch is in the documentation range, apart from the broadcast address.

- title — ✅
- units[0].name — ✅
- backing (the lesson's subtitle and summary) — ✅
- units[0].backing (the unit's full name and purpose) — ✅
- units[0].scene.backing (the scene) — ✅
- units[0].overview.hookBacking (the Overview hook) — ✅
- units[0].overview.backing (the Overview description) — ✅
- units[0].overview.facts[0] (Overview fact "Learns from") — ✅
- units[0].overview.facts[1] (Overview fact "Known address") — ✅
- units[0].overview.facts[2] (Overview fact "Unknown address") — ✅
- units[0].overview.facts[3] (Overview fact "OSI layer") — ✅
- units[0].overview.facts[4] (Overview fact "Defined in") — ✅
- units[0].steps[0] (step "no-match") — ✅
- units[0].steps[0].facts[0] (step "no-match", fact "Looking for") — ✅
- units[0].steps[0].facts[1] (step "no-match", fact "In the table") — ✅
- units[0].steps[0].facts[2] (step "no-match", fact "Sent out of") — ✅
- units[0].steps[0].facts[3] (step "no-match", fact "Kept by") — ✅
- units[0].steps[0].events[0] (event "s1-frame") — ✅
- units[0].steps[0].events[1] (event "s1-match") — ✅
- units[0].steps[1] (step "learns-the-sender") — ✅ This step shows the learning after the flood. It says what else the same frame told the switch, not that the learning comes later, so it does not go against the order in the pattern.
- units[0].steps[1].facts[0] (step "learns-the-sender", fact "Learned from") — ✅
- units[0].steps[1].facts[1] (step "learns-the-sender", fact "On port") — ✅
- units[0].steps[1].facts[2] (step "learns-the-sender", fact "Set up by") — ✅
- units[0].steps[1].events[0] (event "s2-add") — ✅
- units[0].steps[2] (step "straight-to-one-port") — ✅
- units[0].steps[2].facts[0] (step "straight-to-one-port", fact "Learned") — ✅
- units[0].steps[2].facts[1] (step "straight-to-one-port", fact "Found") — ✅
- units[0].steps[2].facts[2] (step "straight-to-one-port", fact "Sent out of") — ✅
- units[0].steps[2].events[0] (event "s3-frame") — ✅
- units[0].steps[2].events[1] (event "s3-add") — ✅
- units[0].steps[2].events[2] (event "s3-match") — ✅
- units[0].steps[3] (step "to-everyone") — ✅
- units[0].steps[3].facts[0] (step "to-everyone", fact "Sent to") — ✅
- units[0].steps[3].facts[1] (step "to-everyone", fact "Sent out of") — ✅
- units[0].steps[3].facts[2] (step "to-everyone", fact "Kept by") — ✅
- units[0].steps[3].facts[3] (step "to-everyone", fact "Learned") — ✅
- units[0].steps[3].events[0] (event "s4-frame") — ✅
- units[0].steps[3].events[1] (event "s4-add") — ✅
- units[0].steps[4] (step "moved") — ✅
- units[0].steps[4].facts[0] (step "moved", fact "Laptop now on") — ✅
- units[0].steps[4].facts[1] (step "moved", fact "Learned from") — ✅
- units[0].steps[4].facts[2] (step "moved", fact "Sent out of") — ✅
- units[0].steps[4].events[0] (event "s5-frame") — ✅
- units[0].steps[4].events[1] (event "s5-update") — ✅
- units[0].steps[4].events[2] (event "s5-match") — ✅
- units[0].practice[0].prompt (question "unknown-tv") — ✅
- units[0].practice[1].prompt (question "broadcast-ports") — ✅

## The sources

All checked on 2026-12-26.

- `cisco-9300-mac-table`: live on cisco.com; the guide for IOS XE 17.18.x on a current switch line.
- `cisco-arp-config`: live on cisco.com; the IOS XE 17.x guide.
- `cisco-network-switch-how`: live on cisco.com; an explainer of current practice.
- `cisco-unicast-flooding`: live on cisco.com, not marked archived or retired. It names some old switch models, but the behaviour it is cited for is the same in the current guides.
- `cloudflare-network-switch`: live. The site refused the command-line read, so I read the page in the browser and saved the article's text without its menus and adverts.
- `ieee-802-1q-2022`: IEEE's page lists it as an active standard, which supersedes the 2018 edition. A revision project is open but not published.
- `ieee-eui-guidelines`: live on standards.ieee.org, dated 2017-08-03. IEEE's support site carries the same tutorial with the same passage, and I found no later one.
- `microsoft-ndis-packet-filter`: live on Microsoft Learn, last updated 2023-02-18, not marked retired.
- `openbsd-man-bpf-4`: live; the manual of the current system, dated November 2025.
- `openbsd-man-bridge-4`: live; the manual of the current system, dated December 2026.
- `openbsd-man-ifconfig-8`: live; the manual of the current system, dated December 2026.
- `paloalto-l2-interface`: live on Palo Alto's documentation site; a current product.
- `paloalto-layer-7`: live on paloaltonetworks.com; an explainer of current practice.
- `rfc-1812`: Proposed Standard, not obsoleted. Updated by RFC 2644 and RFC 6633, neither of which touches section 2.2.3.
- `rfc-4762`: Proposed Standard, not obsoleted, no updates listed.
- `rfc-5556`: Informational, not obsoleted, no updates listed.
- `rfc-826`: Internet Standard, not obsoleted. Updated by RFC 5227 and RFC 5494; ARP requests are still broadcast.
- `rfc-894`: Internet Standard, not obsoleted, no updates listed.
- `rfc-9542`: published in 2024; it obsoletes RFC 7042 and is not itself obsoleted.
- `rfc-9724`: Informational, not obsoleted, no updates listed.

## The limit overrides

None.
