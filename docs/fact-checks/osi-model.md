```json fact-check
{
  "slug": "osi-model",
  "hash": "b8363a0172f8b69b7eba760a3d8210d2286affed208981aeb136d05266a52a02",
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
    "units[0].overview.facts[0] (Overview fact \"Layers\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Example\")": "✅",
    "units[0].steps[0] (step \"application\")": "✅",
    "units[0].steps[0].facts[0] (step \"application\", fact \"Layer\")": "✅",
    "units[0].steps[0].facts[1] (step \"application\", fact \"Adds\")": "✅",
    "units[0].steps[0].events[0] (event \"laptop-7\")": "✅",
    "units[0].steps[1] (step \"presentation\")": "✅",
    "units[0].steps[1].facts[0] (step \"presentation\", fact \"Layer\")": "✅",
    "units[0].steps[1].facts[1] (step \"presentation\", fact \"Gives both ends\")": "✅",
    "units[0].steps[1].events[0] (event \"laptop-6\")": "✅",
    "units[0].steps[2] (step \"session\")": "✅",
    "units[0].steps[2].facts[0] (step \"session\", fact \"Layer\")": "✅",
    "units[0].steps[2].facts[1] (step \"session\", fact \"Sets up\")": "✅",
    "units[0].steps[2].facts[2] (step \"session\", fact \"Can set\")": "✅",
    "units[0].steps[2].events[0] (event \"laptop-5\")": "✅",
    "units[0].steps[3] (step \"transport\")": "✅",
    "units[0].steps[3].facts[0] (step \"transport\", fact \"Layer\")": "✅",
    "units[0].steps[3].facts[1] (step \"transport\", fact \"Works\")": "✅",
    "units[0].steps[3].facts[2] (step \"transport\", fact \"Can\")": "✅",
    "units[0].steps[3].events[0] (event \"laptop-4\")": "✅",
    "units[0].steps[4] (step \"network\")": "✅",
    "units[0].steps[4].facts[0] (step \"network\", fact \"Layer\")": "✅",
    "units[0].steps[4].facts[1] (step \"network\", fact \"Finds\")": "✅",
    "units[0].steps[4].facts[2] (step \"network\", fact \"Uses\")": "✅",
    "units[0].steps[4].events[0] (event \"laptop-3\")": "✅",
    "units[0].steps[5] (step \"data-link\")": "✅",
    "units[0].steps[5].facts[0] (step \"data-link\", fact \"Layer\")": "✅",
    "units[0].steps[5].facts[1] (step \"data-link\", fact \"Carries it\")": "✅",
    "units[0].steps[5].facts[2] (step \"data-link\", fact \"Detects\")": "✅",
    "units[0].steps[5].facts[3] (step \"data-link\", fact \"Called\")": "✅",
    "units[0].steps[5].events[0] (event \"laptop-2\")": "✅",
    "units[0].steps[6] (step \"physical\")": "✅",
    "units[0].steps[6].facts[0] (step \"physical\", fact \"Layer\")": "✅",
    "units[0].steps[6].facts[1] (step \"physical\", fact \"Sends\")": "✅",
    "units[0].steps[6].events[0] (event \"laptop-1\")": "✅",
    "units[0].steps[6].events[1] (event \"bits-to-router\")": "✅",
    "units[0].steps[7] (step \"relay\")": "⚠️",
    "units[0].steps[7].facts[0] (step \"relay\", fact \"Uses\")": "✅",
    "units[0].steps[7].facts[1] (step \"relay\", fact \"Reads\")": "✅",
    "units[0].steps[7].events[0] (event \"router-1\")": "✅",
    "units[0].steps[7].events[1] (event \"router-2\")": "✅",
    "units[0].steps[7].events[2] (event \"router-3\")": "✅",
    "units[0].steps[7].events[3] (event \"router-2-down\")": "✅",
    "units[0].steps[7].events[4] (event \"router-1-down\")": "✅",
    "units[0].steps[7].events[5] (event \"bits-to-server\")": "✅",
    "units[0].steps[8] (step \"decapsulation\")": "✅",
    "units[0].steps[8].facts[0] (step \"decapsulation\", fact \"Order\")": "✅",
    "units[0].steps[8].facts[1] (step \"decapsulation\", fact \"Each header\")": "✅",
    "units[0].steps[8].events[0] (event \"server-1\")": "✅",
    "units[0].steps[8].events[1] (event \"server-2\")": "✅",
    "units[0].steps[8].events[2] (event \"server-3\")": "✅",
    "units[0].steps[8].events[3] (event \"server-4\")": "✅",
    "units[0].steps[8].events[4] (event \"server-5\")": "✅",
    "units[0].steps[8].events[5] (event \"server-6\")": "✅",
    "units[0].steps[8].events[6] (event \"server-7\")": "✅",
    "units[0].steps[9] (step \"peer-layers\")": "✅",
    "units[0].steps[9].facts[0] (step \"peer-layers\", fact \"Layers 4 to 7\")": "✅",
    "units[0].steps[9].facts[1] (step \"peer-layers\", fact \"Layers 1 to 3\")": "✅",
    "units[0].steps[9].events[0] (event \"peer-7\")": "✅",
    "units[0].steps[9].events[1] (event \"peer-6\")": "✅",
    "units[0].steps[9].events[2] (event \"peer-5\")": "✅",
    "units[0].steps[9].events[3] (event \"peer-4\")": "✅",
    "units[0].steps[9].events[4] (event \"peer-3\")": "✅",
    "units[0].steps[9].events[5] (event \"peer-2\")": "✅",
    "units[0].steps[9].events[6] (event \"peer-1\")": "✅",
    "units[0].steps[0].deep[0] (step \"application\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"presentation\", Go deeper)": "✅",
    "units[0].steps[1].deep[1] (step \"presentation\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"session\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"transport\", Go deeper)": "✅",
    "units[0].steps[3].deep[1] (step \"transport\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"network\", Go deeper)": "✅",
    "units[0].steps[4].deep[1] (step \"network\", Go deeper)": "✅",
    "units[0].steps[5].deep[0] (step \"data-link\", Go deeper)": "✅",
    "units[0].steps[6].deep[0] (step \"physical\", Go deeper)": "✅",
    "units[0].steps[7].deep[0] (step \"relay\", Go deeper)": "✅",
    "units[0].steps[8].deep[0] (step \"decapsulation\", Go deeper)": "✅",
    "units[0].steps[9].deep[0] (step \"peer-layers\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.lead[1] (\"lead-2\")": "✅",
    "units[0].learn.lead[2] (\"job-6\")": "✅",
    "units[0].learn.lead[3] (\"job-5\")": "✅",
    "units[0].learn.lead[4] (\"job-4\")": "✅",
    "units[0].learn.lead[5] (\"job-3\")": "✅",
    "units[0].learn.lead[6] (\"job-2\")": "✅",
    "units[0].learn.lead[7] (\"lead-3\")": "✅",
    "units[0].learn.lead[8] (\"lead-4\")": "✅",
    "units[0].learn.lead[9] (\"lead-5\")": "✅",
    "units[0].learn.lead[10] (\"lead-6\")": "✅",
    "units[0].learn.terms[0] (\"term-layer\")": "✅",
    "units[0].learn.terms[1] (\"term-header\")": "✅",
    "units[0].learn.terms[2] (\"term-encap\")": "✅",
    "units[0].learn.terms[3] (\"term-decap\")": "✅",
    "units[0].learn.terms[4] (\"term-peer\")": "✅",
    "units[0].learn.terms[5] (\"term-relay\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "⚠️",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-1\")": "✅",
    "units[0].learn.facts[1] (\"fact-2-top\")": "✅",
    "units[0].learn.facts[2] (\"fact-2-bottom\")": "✅",
    "units[0].learn.facts[3] (\"fact-3\")": "✅",
    "units[0].practice[0].options[0] (question \"going-down\")": "✅",
    "units[0].practice[0].options[1] (question \"going-down\")": "✅",
    "units[0].practice[0].options[2] (question \"going-down\")": "✅",
    "units[0].practice[1].options[0] (question \"router-layers\")": "✅",
    "units[0].practice[1].options[1] (question \"router-layers\")": "✅",
    "units[0].practice[1].options[2] (question \"router-layers\")": "✅",
    "units[0].practice[2].options[0] (question \"layer-4\")": "✅",
    "units[0].practice[2].options[1] (question \"layer-4\")": "✅",
    "units[0].practice[2].options[2] (question \"layer-4\")": "✅",
    "units[0].practice[2].options[3] (question \"layer-4\")": "✅",
    "units[0].practice[0].prompt (question \"going-down\")": "✅",
    "units[0].practice[1].prompt (question \"router-layers\")": "✅",
    "units[0].practice[2].prompt (question \"layer-4\")": "✅"
  },
  "sources": [
    { "id": "cisco-ipip-decap", "current": true, "checked": "2026-12-26" },
    { "id": "itu-x200", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-osi", "current": true, "checked": "2026-12-26" },
    { "id": "nist-fips-197", "current": true, "checked": "2026-12-26" },
    { "id": "nist-sp800-77r1", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1122", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-2003", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-4949", "current": true, "checked": "2026-12-26" }
  ],
  "overrides": [
    { "limit": "steps", "reason": "One Watch step for each layer on the way down, so a beginner sees each layer’s own job; then the router, the way up and the peer layers." }
  ],
  "quotes": {
    "checked": "2026-12-26",
    "count": 139,
    "digest": "9afa8b9484802e8ca3a1ba2bdf65186236f84cc8f1f4eeb2ad88375c74fdd73e",
    "files": {
      "itu-x200": "12f95d7e80f10fcc51355316e172d2f3fe93e6c606c00493ceafc227cfcde759",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "nist-sp800-77r1": "2343fd37c8cf23a8bfb594b481a867298f4177adf3146228bd365d2b9affe30e",
      "microsoft-osi": "c0b92f0ae90dae1a0ad2b52d38592e6150dcfd9692ac09091478aff5008c8ae6",
      "rfc-4949": "32d1e3837ae5a7d2e99a63f43c6fea3dd350ffc6ac55b3aaadad250546ad7f87",
      "nist-fips-197": "51bf588ce610230ddc451bf5938995bd97ee8238d76b1f8ce9c9ea11c1f69569",
      "cisco-ipip-decap": "49cdf1abc52afd27d453ebaaf04aa3b896aa801108ad4a74a82023e62652d203",
      "rfc-2003": "f7d1e7c3bd69741088f21596adf4b77330342deb4e47f5f0bf1840d829e199c5"
    }
  },
  "items": {
    "title": "7a198ebeb8d6d5302c8e261fc57c2b0d4504fd179776c91faa0b2bfcf9e774cf",
    "units[0].name": "70e4a8f0a660ae9808d85bfa18a12bc5a6d44d9d6e09f001dc3c057520ddc384",
    "units[0].osi": "17c8769f2b58beff9273753a44012a077e731b61b24948a7d59567552df0492d",
    "backing (the lesson's subtitle and summary)": "d790a522bdf66e3b77323360328b15a6459c1c78ffab21dd4db35bf80ad9794e",
    "units[0].backing (the unit's full name and purpose)": "928d6ac47188e7552397dfd550593f601dbe0f3ec5e43df38974477fafab0ce1",
    "units[0].scene.backing (the scene)": "34e48af566dbc1b8f0d4c7b22c82a68d25e6a966770d06a534177783c8ed855d",
    "units[0].overview.hookBacking (the Overview hook)": "c29ba65a2be4c0a4933deafeaed4b42936feb44051d5d8db7ee62c3ae68dffb7",
    "units[0].overview.backing (the Overview description)": "bc1316ad710f6b45ce23a22d15bf50908ee30c5c9b49d98d0fcc17e9a760a832",
    "units[0].overview.facts[0] (Overview fact \"Layers\")": "97c6f9a8b749a87abae89cc537169540cf60d3d62074a1f04eaf0df4ff62f6d5",
    "units[0].overview.facts[1] (Overview fact \"Example\")": "30067eca34e245b38bbecf1bdf2728ea5ef827aab060627624b2fc35b90a009a",
    "units[0].steps[0] (step \"application\")": "00ca67088648d5cd055e8d249f7b5a118002ed4ff93c0c0200b71360c98098f1",
    "units[0].steps[0].facts[0] (step \"application\", fact \"Layer\")": "7f132399a3fecd0aee802b00a574aed2f50f56cb09f61e02551a5abb4592d552",
    "units[0].steps[0].facts[1] (step \"application\", fact \"Adds\")": "9e150a29f864a852a3c6a6e6feed056d9111c43f53721c26ee2fd8f968b55f06",
    "units[0].steps[0].events[0] (event \"laptop-7\")": "c4c5e5aeae0279e6bded266bfc023aa62de2289f7267c251d810a13c8b46d87d",
    "units[0].steps[1] (step \"presentation\")": "2fccf57301645d6b3274a3238130e07837a62639cd720b01f133a05812a45112",
    "units[0].steps[1].facts[0] (step \"presentation\", fact \"Layer\")": "d5ebc93feb1614f35a1bc70f8aa037372c1654f12f505e7afa8abac57135e787",
    "units[0].steps[1].facts[1] (step \"presentation\", fact \"Gives both ends\")": "70aff4055a83f07d720258ea3f856f06f30bb18d34ccdca6b96c5cc07558e0c3",
    "units[0].steps[1].events[0] (event \"laptop-6\")": "d98a7a8aaa24c688a7356db18b2fe9edf2fdb775d746c6e30696a16be5bf90bb",
    "units[0].steps[2] (step \"session\")": "dabc75245ae3c3fa118416592275027cf2c19239fe128de5d24a3c5d12c84446",
    "units[0].steps[2].facts[0] (step \"session\", fact \"Layer\")": "2e8454d80fddc32f86c0df1802b5257f3b627ca3bc55d583b472fd95dd738a8a",
    "units[0].steps[2].facts[1] (step \"session\", fact \"Sets up\")": "51b47659b30ed5e548b3c27ac8e6df445ace52e609a2b0efeadcc2ccbfd5e946",
    "units[0].steps[2].facts[2] (step \"session\", fact \"Can set\")": "8e64b2a0da358ab865dad130571a6d1877d547f4799d029a506366e9022fec03",
    "units[0].steps[2].events[0] (event \"laptop-5\")": "7a65ed080037aa660bba4becd636c6d348445a8a60e9c6bb764e5b40f971c4bf",
    "units[0].steps[3] (step \"transport\")": "60e392ebbb7bb5a865c10e6703912c000a1205cccd5782e21387e2ed6ef728da",
    "units[0].steps[3].facts[0] (step \"transport\", fact \"Layer\")": "10e42cea8a0253d49890e6a9806be9c26c7280f8deaa5de5976b8d5e8c42cdd9",
    "units[0].steps[3].facts[1] (step \"transport\", fact \"Works\")": "aadc3f3374c4809d2725070a2a61f2750b728753cee61052d9e36651b1818c24",
    "units[0].steps[3].facts[2] (step \"transport\", fact \"Can\")": "781104279785372a21df8936cc1a3c9e52ab2920123702812e495f2d7774f9b6",
    "units[0].steps[3].events[0] (event \"laptop-4\")": "7db2918b8f01f2d29f937d2c9c91c47760f1cb518d52698f1bfd10319b64e56a",
    "units[0].steps[4] (step \"network\")": "ca62a1cf148bfe637910c7c06fd87b2699d0ab53ce2ade70228ed80924c47fc7",
    "units[0].steps[4].facts[0] (step \"network\", fact \"Layer\")": "3b283cdce364ba9581d024b96ba9967c9d720387929cd8e4a33480d99e36cad3",
    "units[0].steps[4].facts[1] (step \"network\", fact \"Finds\")": "b9a7f683c7da8e536bcd2d1c849fdca11b568373b8d3cd8f6195308c4ce8677c",
    "units[0].steps[4].facts[2] (step \"network\", fact \"Uses\")": "5cf6fb953dbe1425215e9c42d4a6e67735f065a30edcd032a4e95e735383d9aa",
    "units[0].steps[4].events[0] (event \"laptop-3\")": "bfb0f26113c7666c750056afa57776dc12c4bfadf8b9c4491fe3982fe3fd5be0",
    "units[0].steps[5] (step \"data-link\")": "5855eae0ca945620ff681afccca02b72fc560cbe6d31ec09b013843129c66f87",
    "units[0].steps[5].facts[0] (step \"data-link\", fact \"Layer\")": "85e30c82a3fb7e1507255c66df6cf8c22559079f7d9011157119233336e33a87",
    "units[0].steps[5].facts[1] (step \"data-link\", fact \"Carries it\")": "f70de7d843fd55f75c640d18c6cdba4e720338b855e2cb207583e69dc8a0c52c",
    "units[0].steps[5].facts[2] (step \"data-link\", fact \"Detects\")": "2359c878fce9e377ff1015e391c422e97a6c06b0396cb28f1d5e523ad92fc2c7",
    "units[0].steps[5].facts[3] (step \"data-link\", fact \"Called\")": "c59dfd27f16ac118bad9f82ca2adfe2ef3ef37bca3f15f65bad78c206ab2d919",
    "units[0].steps[5].events[0] (event \"laptop-2\")": "b56174327a50314301d02ab0f1588b475d85826b3562fa05d47e5d42e583e1f6",
    "units[0].steps[6] (step \"physical\")": "fd3a417cdd84b04d8223915dd5f0db6d34cd1da42a3990522ec8679bd8b106cc",
    "units[0].steps[6].facts[0] (step \"physical\", fact \"Layer\")": "97578b89649aba97eed394a099d19cf3fd92adf56b70cf266e73ac8d18a566ec",
    "units[0].steps[6].facts[1] (step \"physical\", fact \"Sends\")": "54f2757e848fc0a38ec74a0ad90d2c9262c9128e6459fc2132c68e17fd964fc8",
    "units[0].steps[6].events[0] (event \"laptop-1\")": "63781a508996d096df1ae424cf740fa51e44488574dcf57900dfff442cc71c3f",
    "units[0].steps[6].events[1] (event \"bits-to-router\")": "265a774ff266d5d8cf370ab234003a6b94eade9fde1884c9e633f6492b63d5d2",
    "units[0].steps[7] (step \"relay\")": "47c68f99d70ea7c03a4bfee1f43d2ade946e480423736cc0d9b9a489bcec3aa1",
    "units[0].steps[7].facts[0] (step \"relay\", fact \"Uses\")": "65e772af5d65a16653233688a24b5eae23132b5bdee7c490f8580f799c8e6613",
    "units[0].steps[7].facts[1] (step \"relay\", fact \"Reads\")": "0fcc42195696b35a0716a569d2f8f954ace7688e63c6e11ed38f5f95b427ebd9",
    "units[0].steps[7].events[0] (event \"router-1\")": "fa26e1284d1e47c0b32ced26efcd1e989310756d9de748d0b9ca2224bc10a719",
    "units[0].steps[7].events[1] (event \"router-2\")": "33c8ce629575c9a93004842be3451849d0b06da8fd24c2f07fbe5ac497fadc9e",
    "units[0].steps[7].events[2] (event \"router-3\")": "c0f48f690d218bae4714b908f215e0f888d4fd3244ab068e55ea0776e0a2457d",
    "units[0].steps[7].events[3] (event \"router-2-down\")": "fb9085187f79791bf618c519450f615fd3b21a2ad4bdcb16ddbf0fcf2c8e626f",
    "units[0].steps[7].events[4] (event \"router-1-down\")": "59d267bd5082c7ebde9444dc7c7a524ff997090c2ae7dedfdbc772ce1271b760",
    "units[0].steps[7].events[5] (event \"bits-to-server\")": "63328f08937196456f039cbc0311b917b7d7d80425b097a65c159f492344892d",
    "units[0].steps[8] (step \"decapsulation\")": "01aefa8f2e18da1b5958bbb8100ef3d0b586393fe02c7595809a6d686e492f27",
    "units[0].steps[8].facts[0] (step \"decapsulation\", fact \"Order\")": "fe537e2f54c9d8f0a20afb13e3bf2e1438b92d799b29a657550ad486cdd2ad1d",
    "units[0].steps[8].facts[1] (step \"decapsulation\", fact \"Each header\")": "2805063d123cf6b6e134059c9ec56df5aab73110be896da197d9d5880cc344f0",
    "units[0].steps[8].events[0] (event \"server-1\")": "5016182a494ab4ecd81777d4b1fb6182bfdc52b271e1e859974abff5c5447677",
    "units[0].steps[8].events[1] (event \"server-2\")": "1b5c06bb69d6a57b363cd34b50e169798ac023a18c29987dc33eb9985a64ee21",
    "units[0].steps[8].events[2] (event \"server-3\")": "186c7d62019c39765c18410f71701d534caf2de279abe0d5f78550c5eeb08b61",
    "units[0].steps[8].events[3] (event \"server-4\")": "0ea0da460aa713a4517b385a683bcce58e2c0e560cad03c6e16cf7f12b6b9aac",
    "units[0].steps[8].events[4] (event \"server-5\")": "9d25398625aa60a96a14159815d66c3f75c9cb1da344a3889fc9e78a9156a6b0",
    "units[0].steps[8].events[5] (event \"server-6\")": "1650329b11cb797521f3688c89ce36e606c07e214438b14c13bac5c7df5b5ed0",
    "units[0].steps[8].events[6] (event \"server-7\")": "7178505e02fe37da73ce3d5e2a19f4e56fbaa44cf46cea8515f6a3362a4239bd",
    "units[0].steps[9] (step \"peer-layers\")": "d6b099f8b2e9ecfb0ac0f3bb0d8693e90604853e82ef9c500324b791e3245647",
    "units[0].steps[9].facts[0] (step \"peer-layers\", fact \"Layers 4 to 7\")": "95bc49dcd9590cdcecc3a0c8fa23ae69e80e77e24b0c265ada04489abcc0d47e",
    "units[0].steps[9].facts[1] (step \"peer-layers\", fact \"Layers 1 to 3\")": "6574215207f898b569997b55730ff827f08598640c5358742b299b580082d967",
    "units[0].steps[9].events[0] (event \"peer-7\")": "a6b055ea86843cb092aae86b5f8803cfe7cd77c7cd60404bbbafca003f181262",
    "units[0].steps[9].events[1] (event \"peer-6\")": "11231a53a0af53629b23671475bcf1d7dbf46ea86502a7e2b2214501fb800176",
    "units[0].steps[9].events[2] (event \"peer-5\")": "37518a6ed67a9c8aec5f196f6c1d137d2df9d05196d78e7c46271fef26ab90a9",
    "units[0].steps[9].events[3] (event \"peer-4\")": "6d088240c88a2d1c0814950de6d3080f812c0a0aad9331ff43517a02ccfb8f50",
    "units[0].steps[9].events[4] (event \"peer-3\")": "e6ccfda055eb652b0ef0aaca0d9bb116bb82f42544138c27ff8de445b20ce1c0",
    "units[0].steps[9].events[5] (event \"peer-2\")": "eae8fa60a02fc84d4b171cd579e7cd9f375fb9c4ed4d474b4844cda55fbade41",
    "units[0].steps[9].events[6] (event \"peer-1\")": "c5b8bd17cc0c2586b8da84695f85351d2b5f36b894197cde07b1b64ae6dc1863",
    "units[0].steps[0].deep[0] (step \"application\", Go deeper)": "2e0809690f145be453febaf9eb9db45deb524b9c250e8bd7d3caf329a23578c7",
    "units[0].steps[1].deep[0] (step \"presentation\", Go deeper)": "90c09688ba666c0ad02cc62a413ac836db0020c2644e8df82d044a037f407dc8",
    "units[0].steps[1].deep[1] (step \"presentation\", Go deeper)": "26b8e9c1f09ce6fb4e613703da283f1c68bfb1d3f7187ae2689f3b97bfe1de7f",
    "units[0].steps[2].deep[0] (step \"session\", Go deeper)": "8ba0aad2b0cc3d0dd9d9855b3b326837e36f133d13adc21033cb18e42df2dbfe",
    "units[0].steps[3].deep[0] (step \"transport\", Go deeper)": "58e1fd2227026dbc9d762f1fb383b5b4109b21e838c4ef6e0c9f006a5204a9c3",
    "units[0].steps[3].deep[1] (step \"transport\", Go deeper)": "06a886b12cda60ed9d49a9a682c80fe5e498fb55313f55bde7224dc944975d3a",
    "units[0].steps[4].deep[0] (step \"network\", Go deeper)": "7c40f7f2bb54f8b4bd6d07581f7a909e4fb1420c9491a2ff2c547d90d1978c4f",
    "units[0].steps[4].deep[1] (step \"network\", Go deeper)": "2230911afe221f0cf99a41011cad0568381d30d5efe6dfb355768a1854395628",
    "units[0].steps[5].deep[0] (step \"data-link\", Go deeper)": "bca03a20b2b1562932dfe0769782dd30bee38674667e3645f945835cc8cd835e",
    "units[0].steps[6].deep[0] (step \"physical\", Go deeper)": "eb11fceae14e44ba2e4aa6c3cb2da2e45127aaaf1ea600e99a074239d7792010",
    "units[0].steps[7].deep[0] (step \"relay\", Go deeper)": "e744ac1d8b22b536bf10da9cf0fd09bbd613b509af28ddf831c33f54e111bdb6",
    "units[0].steps[8].deep[0] (step \"decapsulation\", Go deeper)": "d13551537030c3a22da97587709d488c2c6d8fadefe5f8fb3821bbe143c74a6c",
    "units[0].steps[9].deep[0] (step \"peer-layers\", Go deeper)": "afa2c3d905a1d242edac03f0b99e2ad21ec52ecce4108f5a795d774283675ae5",
    "units[0].learn.lead[0] (\"lead-1\")": "37e1efd606b03d6d708102ecea377abf9432dc0aa6119104a8710a0f99eb7d8e",
    "units[0].learn.lead[1] (\"lead-2\")": "6927cbde433acda929113874ef46839a76157521f0077ed63d010ac26ddbf025",
    "units[0].learn.lead[2] (\"job-6\")": "860b5199caf82b1e9178992f71241f47936a689d1c8bdbc8d771fa6df8b542a4",
    "units[0].learn.lead[3] (\"job-5\")": "ef6f6425140eddb58f543c92f765f690f4fe77396527e34fe093982d44724908",
    "units[0].learn.lead[4] (\"job-4\")": "8179a1f5bc29991c46db16680f0259b087243fdb3cb31d404f097dc86657dbe1",
    "units[0].learn.lead[5] (\"job-3\")": "c7782920a51be92d1c2b501c0201f7071cf9889b77a90e8e918423b4adba497c",
    "units[0].learn.lead[6] (\"job-2\")": "64a8104743ab477c27cadc490ad60241b9a46700ae1559699e4c4290a043c1b0",
    "units[0].learn.lead[7] (\"lead-3\")": "9dd3b0786bfcefd788aa37e533a5f1c1fe4a98a9b83aadb44a7af8d49cc2ab09",
    "units[0].learn.lead[8] (\"lead-4\")": "cb8e1d5b2e9071bac02a216790acaede4fd15c593f3c8d3784e42dc1074f0502",
    "units[0].learn.lead[9] (\"lead-5\")": "e5c8ea4a16f9478b4dcd9ca8eca8319eb6da975208ca78a48bde9351255b758f",
    "units[0].learn.lead[10] (\"lead-6\")": "6adfd284a64e0b7ff7a42b6a92addb1994c29b5de378367e0bccf5f72bbb5aea",
    "units[0].learn.terms[0] (\"term-layer\")": "af58cacab6563cd2f4a16ae30627985e8b8ff07f402ea21950e3792207705e18",
    "units[0].learn.terms[1] (\"term-header\")": "68d770b0744649f55e667966c0b30046828893f6f9f81c1f3f08455ca195d9b6",
    "units[0].learn.terms[2] (\"term-encap\")": "9f8998d9ec7f0219d596caa893373ff5d088b5b01b560f3624bedc9ecc52feaa",
    "units[0].learn.terms[3] (\"term-decap\")": "dc0ea4da56317234d956b880391dcb6cff4308c158ed98d3669dcd3ad60ef6f8",
    "units[0].learn.terms[4] (\"term-peer\")": "ef1cf2b591ad2c2639057e3cfc55a3ba2a6442481c78f7feec4cf6f9c77bff1c",
    "units[0].learn.terms[5] (\"term-relay\")": "473c6ec75116d94bfb07b3157190e0f9f6f1c1f40923796495e42a790ed0ef83",
    "units[0].learn.pattern (\"pattern\")": "355dc01b5c6fb88d5147f13a4917d7f706b7e93133bb0f2608215137d8fa7427",
    "units[0].learn.why[0] (\"why-1\")": "980d1709bc18d3488939e1b2f4b08c50c22fea7ed0d2f7996f018852b5e716eb",
    "units[0].learn.why[1] (\"why-2\")": "4c6b645e3497d1c671e134fc5f2e70c2d06fdd2c67a2557b595ab5ef44a2608f",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "1c43540e983e0d831d15aa928e3ca8f9c725a489e3f3eb4f97a57dcbe9274c12",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "0d0fea9c7cc8c2ab492764c83c907ab97b6b4f4db1488eb90e1cbc40e3355664",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "cf8bdbc4c7ec334c4cfd2b157e4ec465a2fd938d1406f6477b80e83b0a3698dc",
    "units[0].learn.facts[0] (\"fact-1\")": "c4112a820b98ccda7a0f9e0fc5b1d0ffd91e6f421e1182ee97301ed14e1cbd6e",
    "units[0].learn.facts[1] (\"fact-2-top\")": "8ead09db11abaafad5f73e7eaf1ff2f0ffc8fb2c18958ef77377c16ab03d3b22",
    "units[0].learn.facts[2] (\"fact-2-bottom\")": "5ec2cf54334d04ccc11bd0dc73cc8b26d4710db84990b6e849ae23c78eba7d64",
    "units[0].learn.facts[3] (\"fact-3\")": "d51f912f76904c344bc30280cf04f74077fc593cb7a10901c5f64b96ceb62348",
    "units[0].practice[0].options[0] (question \"going-down\")": "26ff29f6d4cf746871f054b439164cf06574390ef09d73283b463563a95fe1b8",
    "units[0].practice[0].options[1] (question \"going-down\")": "4454c8271b6b05b33f6dfe48f323574bffcb77e1aa50ec191e0cd91bb47dc785",
    "units[0].practice[0].options[2] (question \"going-down\")": "531092ef52e589178733d43d7acfbeee32c0987fcebf158b36d874e9e70d42ae",
    "units[0].practice[1].options[0] (question \"router-layers\")": "a285f8dbf083c5112b2c5ad529256ec8e08a3aa5ad2fd5bc666963dd038a3a9a",
    "units[0].practice[1].options[1] (question \"router-layers\")": "474d6b53d08b65b62bec89dd8b5ff8e228194290f74bf06126573a9c8f241601",
    "units[0].practice[1].options[2] (question \"router-layers\")": "77c92b1ca6b81e4666daedb9c94e29bd9755712dda7495af62099d282a3ee5b1",
    "units[0].practice[2].options[0] (question \"layer-4\")": "cae38693bd2280047967d402674b8b9b8ebec5fe60854aa03dcc94efa6559d64",
    "units[0].practice[2].options[1] (question \"layer-4\")": "f99396c3cbebd279a6191221b10ea883ad3424a1388c931546f8a808a297cf4e",
    "units[0].practice[2].options[2] (question \"layer-4\")": "6e24b1ddb54ecd612f76f7fbe2ee463000c3466aef198946c038e2a67be08e7b",
    "units[0].practice[2].options[3] (question \"layer-4\")": "05e81e1a2be2d1d496e69d20d629a3a81a45d534c00c8f89539bbe05d0349170",
    "units[0].practice[0].prompt (question \"going-down\")": "275f2dae545ecbe802f0a364766a73d475ef6b4fe6529561c473a93390fcdce7",
    "units[0].practice[1].prompt (question \"router-layers\")": "e5ec6aa90502f49b3940db945620977bfc24cd055f98cc294d4adf7b35384644",
    "units[0].practice[2].prompt (question \"layer-4\")": "c2488cdc32e99426ca521df6a39c248b841e36b24c16f72b7c3870bb3949ad94"
  },
  "limits": "c16fc122e162b321c10d0ac4998212ab13988380d37aaac832ed3bbf67afd305"
}
```

# Fact-check: osi-model

124 items pass and 2 do not. Both failures are one idea: that a router never needs to read, or never reads, headers 4 to 7.

## Claims

Currency for every claim below: X.200 (07/94) is the component ITU-T lists as in force, and it is the document that defines the OSI model and its layers. The other sources' status is in "The sources".

### units[0].osi — ✅

Claim: the lesson's topic spans the layers.

- Note: the topic is the seven-layer model itself, so no single layer fits. None of the publishers read in this run (ITU-T, Microsoft, NIST, Cisco, the RFC Editor) places the model at one OSI layer.

### units[0].steps[0].deep[0] (step "application", Go deeper) — ✅

Claim: in X.200 the Application Layer is an application's only way into the OSI environment, and has no boundary with a layer above.

- `itu-x200` §7.1.2.1
  > As the highest layer in the Reference Model of Open Systems Interconnection, the Application Layer provides
  > the sole means for the application process to access the OSIE. Hence the Application Layer has no boundary with a
  > higher layer.
- Note: X.200 defines the Application Layer and its purpose.

### units[0].steps[1].deep[0] (step "presentation", Go deeper) — ✅

Claim: transfer syntax is how data is written while it travels; layer 6 selects transfer syntaxes both ends accept, and keeps the data's meaning.

- `itu-x200` §6.1.2
  > b) the Presentation Layer (layer 6);
- `itu-x200` §7.2.1.2
  > transfer syntax: The abstract and concrete syntax used in the transfer of data between open systems.
- `itu-x200` §7.2.2.3
  > The Presentation Layer ensures that the information content of the Application Layer data is preserved during
  > transfer.
  > …
  > the Presentation Layer is responsible for selecting mutually
  > acceptable transfer syntaxes.
- Note: X.200 defines the term and the layer's purpose. The claim leaves out the split into abstract and concrete syntax.

### units[0].steps[1].deep[1] (step "presentation", Go deeper) — ✅

Claim: the internet's own protocols have no separate presentation layer; their application layer combines OSI's top two.

- `rfc-1122` §1.1.3
  > The Internet suite does not further
  > subdivide the application layer, although some of the
  > Internet application layer protocols do contain some
  > internal sub-layering.  The application layer of the
  > Internet suite essentially combines the functions of the
  > top two layers -- Presentation and Application -- of the
  > OSI reference model.
- Note: RFC 1122 is the standard that sets out the layers of the Internet protocol suite. It is updated, not obsoleted, and no update changes this passage.

### units[0].steps[2].deep[0] (step "session", Go deeper) — ✅

Claim: the Session Layer's services include setting up and releasing a session-connection, sending data, and synchronization, which lets the ends mark points and go back to an agreed one.

- `itu-x200` §7.3.1.4
  > session-connection synchronization: A facility of the session-service which allows presentation-entities to
  > define and to identify synchronization points and to reset a session-connection to a predefined state and to agree on a
  > resynchronization point.
- `itu-x200` §7.3.3.1.1
  > a) session-connection establishment;
  > b) session-connection release;
  > c) normal data transfer;
  > …
  > f) session-connection synchronization;
- Note: X.200 defines the layer's services. The claim leaves out that this list is for connection mode, which the word session-connection already implies.

### units[0].steps[3].deep[0] (step "transport", Go deeper) — ✅

Claim: Transport Layer functions can include sequence control, error detection and recovery, segmenting and flow control; which are used depends on the network service.

- `itu-x200` §7.4.2.5
  > The transport functions invoked in the Transport Layer to provide a requested service quality depend on the
  > quality of the network-service.
- `itu-x200` §7.4.4.1.1
  > In connection-mode, the Transport Layer functions may include:
  > …
  > d) end-to-end sequence control on individual connections;
  > …
  > e) end-to-end error detection and any necessary monitoring of the quality of service;
  > f) end-to-end error recovery;
  > g) end-to-end segmenting, blocking, and concatenation;
  > h) end-to-end flow control on individual connections;
- Note: X.200 defines the layer's functions. The claim says "can include" without saying that the full list is for connection mode.

### units[0].steps[3].deep[1] (step "transport", Go deeper) — ✅

Claim: the internet's two main transport protocols are TCP (reliable, reorders, controls flow) and UDP (connectionless).

- `rfc-1122` §1.1.3
  > There are two primary
  > transport layer protocols at present:
  > …
  > TCP is a reliable connection-oriented transport service
  > that provides end-to-end reliability, resequencing, and
  > flow control.  UDP is a connectionless ("datagram")
  > transport service.
- `nist-sp800-77r1` §2.1
  > TCP, which provides
  > reliable connection-oriented communications, and the User Datagram Protocol
  > (UDP), which provides unreliable connectionless communications, are commonly
  > used transport layer protocols.
- Note: RFC 1122 defines the Internet suite's transport layer and names its primary protocols, so the marker holds for that. NIST independently confirms the two protocols, TCP's reliability and UDP's connectionless service. Reordering and flow control rest on RFC 1122.
- Note: RFC 9293 updates RFC 1122 and replaces its TCP requirements. I read its description of TCP, and it still gives a reliable service that delivers in order.

### units[0].steps[4].deep[0] (step "network", Go deeper) — ✅

Claim: relaying between the end systems happens in the Network Layer or below, so the Transport Layer is relieved of routing and relaying.

- `itu-x200` §7.4.2.4
  > The Transport Layer is relieved of any concern with routing and relaying since the network-service provides
  > data transfer from any transport-entity to any other
- `itu-x200` §7.5.2.4
  > Any relay functions and hop-by-hop service enhancement protocols used to support the network-service
  > between the OSI end systems are operating below the Transport Layer, i.e. within the Network Layer or below.
- Note: X.200 defines which layer does the relaying.

### units[0].steps[4].deep[1] (step "network", Go deeper) — ✅

Claim: IP is the internet's main network layer protocol; it guarantees no delivery, data may arrive out of order or not at all, and the layers above add reliability when needed.

- `rfc-1122` §1.1.3
  > IP is a connectionless or datagram internetwork service,
  > providing no end-to-end delivery guarantees. Thus, IP
  > datagrams may arrive at the destination host damaged,
  > duplicated, out of order, or not at all.  The layers above
  > IP are responsible for reliable delivery service when it
  > is required.
- `nist-sp800-77r1` §2.1
  > IP is the fundamental
  > network layer protocol for TCP/IP.
- Note: RFC 1122 defines the Internet layer of the suite and the service IP gives there. The claim leaves out damaged and duplicated data. The updates to RFC 1122 do not change this passage.

### units[0].steps[5].deep[0] (step "data-link", Go deeper) — ✅

Claim: a data link is built on one or more physical connections; layer 2 detects and possibly corrects Physical Layer errors; in connection mode it recognizes a run of bits as its own unit, sometimes called framing.

- `itu-x200` §7.6.2.1
  > A data-link-connection is built upon one or several
  > physical-connections.
- `itu-x200` §7.6.2.2
  > The Data Link Layer detects and possibly corrects errors which may occur in the Physical Layer.
- `itu-x200` §7.6.4
  > In connection-mode, the following functions are also performed by the Data Link Layer:
  > …
  > e) delimiting and synchronization;
- `itu-x200` §7.6.4.5
  > These functions provide recognition of a sequence of physical-service-data-units (i.e. bits, see 7.7.3.2) transmitted over
  > the physical-connection, as a data-link-protocol-data-unit.
  > NOTE – These functions are sometimes referred to as framing.
- Note: X.200 defines the layer's purpose and functions.

### units[0].steps[6].deep[0] (step "physical", Go deeper) — ✅

Claim: the Physical Layer provides the means to transmit bits over a physical medium.

- `itu-x200` §7.7.2
  > The Physical Layer provides the mechanical, electrical, functional and procedural means to activate, maintain, and
  > de-activate physical-connections for bit transmission between data-link-entities.
  > …
  > Physical Layer entities are
  > interconnected by means of a physical medium.
- `microsoft-osi` §Physical layer
  > This layer manages the reception and transmission of the unstructured raw bit stream over a physical medium.
- Note: X.200 defines the layer's purpose, and Microsoft states the same.

### units[0].steps[7].deep[0] (step "relay", Go deeper) — ✅

Claim: a system that only passes data on is a relay open system, and its forwarding functions are in the lower layers.

- `itu-x200` §6.1.6
  > some open systems act only as relay open systems, passing data to other open
  > systems. The functions and protocols which support the forwarding of data are then provided in the lower layers.
- Note: X.200 defines the relay open system.

### units[0].steps[8].deep[0] (step "decapsulation", Go deeper) — ✅

Claim: what a layer carries for the layer above is a service-data-unit; it keeps its identity between the peers above, and the carrying layer does not interpret it.

- `itu-x200` §5.6.1.4
  > (N)-service-data-unit: An amount of information whose identity is preserved when transferred between
  > peer-(N+1)-entities and which is not interpreted by the supporting (N)-entities.
- Note: X.200 defines the service-data-unit.

### units[0].steps[9].deep[0] (step "peer-layers", Go deeper) — ✅

Claim: a layer's protocol governs how its peers work together; transport protocols, at layer 4, run only between the end systems.

- `itu-x200` §5.2.2.7
  > Cooperation between (N)-entities is governed by one or more (N)-protocols.
- `itu-x200` §6.1.2
  > d) the Transport Layer (layer 4);
- `itu-x200` §7.4.2.3
  > the Transport Layer is OSI end open system oriented and
  > transport-protocols operate only between OSI end open systems.
- Note: X.200 defines both. The claim speaks of one protocol where X.200 allows several in a layer.

### units[0].learn.lead[0] ("lead-1") — ✅

Claim: the OSI model splits networking into seven layers, 1 at the bottom to 7 at the top, with their names.

- `itu-x200` §6.1.2
  > The Reference Model contains seven layers:
  > a) the Application Layer (layer 7);
  > b) the Presentation Layer (layer 6);
  > c) the Session Layer (layer 5);
  > d) the Transport Layer (layer 4);
  > e) the Network Layer (layer 3);
  > f) the Data Link Layer (layer 2); and
  > g) the Physical Layer (layer 1).
- Note: X.200 defines the layers, their names and their numbers.

### units[0].learn.lead[1] ("lead-2") — ✅

Claim: OSI is short for Open Systems Interconnection, also called the OSI Reference Model; each layer has its own job, and each except the top serves the layer above.

- `itu-x200` §1.1
  > The purpose of this Reference Model of Open Systems Interconnection is to provide a common basis for the
  > coordination of standards development for the purpose of systems interconnection
- `itu-x200` §1.2
  > The term Open Systems Interconnection (OSI) qualifies standards for the exchange of information among
  > systems
- `itu-x200` §5.2.2.3
  > Except for the highest layer, each (N)-layer provides (N+1)-entities in the (N+1)-layer with an (N)-service at
  > (N)-SAP(s).
- `itu-x200` §5.2.2.5
  > The services of an (N)-layer are provided to the (N+1)-layer using the (N)-functions performed within the
  > (N)-layer and as necessary the services available from the (N–1)-layer.
- `itu-x200` §6.2.1
  > c) Create separate layers to handle functions that are manifestly different in the process performed or the
  > technology involved.
  > d) Collect similar functions into the same layer.
- `microsoft-osi` §Introduction
  > The ISO Open Systems Interconnection (OSI) Reference model describes networking as "a series of protocol layers with a specific set of functions allocated to each layer.
- Note: X.200 defines the model, its name and the layer service. "Job" is an everyday word for a layer's set of functions.

### units[0].learn.lead[2] ("job-6") — ✅

Claim: layer 6 gives the apps a common way to represent data, so they need not sort it out; the ends agree how data is written in transit, and its meaning is kept.

- `itu-x200` §6.1.2
  > b) the Presentation Layer (layer 6);
- `itu-x200` §7.2.1.2
  > transfer syntax: The abstract and concrete syntax used in the transfer of data between open systems.
- `itu-x200` §7.2.2.2
  > The Presentation Layer provides for common representation of the data transferred between
  > application-entities. This relieves application-entities of any concern with the problem of “common” representation of information,
- `itu-x200` §7.2.2.3
  > The Presentation Layer ensures that the information content of the Application Layer data is preserved during
  > transfer.
  > …
  > the Presentation Layer is responsible for selecting mutually
  > acceptable transfer syntaxes.
- Note: X.200 defines the layer's purpose. The claim leaves out that the apps still choose which kinds of data they exchange.

### units[0].learn.lead[3] ("job-5") — ✅

Claim: layer 5 organizes the dialogue: sets up a session, keeps the exchange orderly, ends it in an orderly way, and can set synchronization points to reset to.

- `itu-x200` §6.1.2
  > c) the Session Layer (layer 5);
- `itu-x200` §7.3.1.4
  > define and to identify synchronization points and to reset a session-connection to a predefined state and to agree on a
  > resynchronization point.
- `itu-x200` §7.3.2.1
  > organize and to synchronize their dialogue and to manage their data exchange. To do this, the Session Layer provides
  > services to establish a session-connection between two presentation-entities, to support orderly data exchange
  > interactions, and to release the connection in an orderly manner.
- Note: X.200 defines the layer's purpose. The claim leaves out connectionless mode, where the layer does very little.

### units[0].learn.lead[4] ("job-4") — ✅

Claim: layer 4 works end to end, carries data for the layers above so they need not worry how, and depending on the protocol can split, order, recover and control flow.

- `itu-x200` §6.1.2
  > d) the Transport Layer (layer 4);
- `itu-x200` §7.4.2.1
  > The transport-service provides transparent transfer of data between session-entities and relieves them from any
  > concern with the detailed way in which reliable and cost effective transfer of data is achieved.
- `itu-x200` §7.4.2.3
  > All protocols defined in the Transport Layer have end-to-end significance
  > …
  > transport-protocols operate only between OSI end open systems.
- `itu-x200` §7.4.4.1.1
  > In connection-mode, the Transport Layer functions may include:
  > …
  > d) end-to-end sequence control on individual connections;
  > …
  > f) end-to-end error recovery;
  > g) end-to-end segmenting, blocking, and concatenation;
  > h) end-to-end flow control on individual connections;
- `itu-x200` §5.2.1.9
  > (N)-protocol: A set of rules and formats (semantic and syntactic) which determines the communication
  > behavior of (N)-entities in the performance of (N)-functions.
- `nist-sp800-77r1` §2.1
  > The transport
  > layer can optionally assure the reliability of communications.
- `microsoft-osi` §Transport layer
  > This layer relieves the higher-layer protocols from being concerned about data transfer with their peers.
- Note: X.200 defines the layer's purpose and functions, and the protocol. "Pieces" is an everyday word for the result of segmenting.

### units[0].learn.lead[5] ("job-3") — ✅

Claim: layer 3 finds a route between network addresses across several networks; the layers above need not know how.

- `itu-x200` §6.1.2
  > e) the Network Layer (layer 3);
- `itu-x200` §7.5.2.3
  > It provides to the transport-entities independence from routing and relay consideration associated with the
  > establishment and operation of a given network-connection. This includes the case where several subnetworks are used
  > in tandem
- `itu-x200` §7.5.4.2.1
  > Routing functions determine an appropriate route between network-addresses.
- `nist-sp800-77r1` §2.1
  > This layer routes packets across networks.
- `microsoft-osi` §Network layer
  > This layer determines the physical path that the data should take
- Note: X.200 defines the layer's purpose and its routing function.

### units[0].learn.lead[6] ("job-2") — ✅

Claim: layer 2 carries data across one link at a time, from one machine to the next, and detects and may correct Physical Layer errors.

- `itu-x200` §6.1.2
  > f) the Data Link Layer (layer 2); and
- `itu-x200` §7.5.2.4
  > Any relay functions and hop-by-hop service enhancement protocols used to support the network-service
  > between the OSI end systems are operating below the Transport Layer, i.e. within the Network Layer or below.
- `itu-x200` §7.6.2.1
  > for connection-mode for the establishment, maintenance, and release data-link-connections among
  > network-entities and for the transfer of data-link-service-data-units.
- `itu-x200` §7.6.2.2
  > The Data Link Layer detects and possibly corrects errors which may occur in the Physical Layer.
- `nist-sp800-77r1` §2.1
  > This layer handles communications between the physical network
  > components.
- `microsoft-osi` §Data link layer
  > The data link layer sends frames between physical addresses and is responsible for error detection and recovery occurring in the physical layer.
  > …
  > The LLC sublayer provides error-free transfer of data frames from one node to another.
- Note: X.200 defines the layer's purpose. Microsoft states the node-to-node delivery over the link. The claim leaves out switches, which join several stretches into one link.

### units[0].learn.lead[7] ("lead-3") — ✅

Claim: going down, a layer adds its own control information to what the layer above handed it, usually as a header in front.

- `itu-x200` §5.6.1.1
  > (N)-protocol-control information: Information exchanged between (N)-entities to co-ordinate their joint
  > operation.
- `itu-x200` §5.6.1.3
  > (N)-protocol-data-unit: A unit of data specified in an (N)-protocol and consisting of (N)-protocol-control-information
  > and possibly (N)-user-data.
- `nist-sp800-77r1` §2.1, footnote 6
  > At each layer, the logical units are typically composed of a header and a payload. The payload consists of the information
  > passed down from the previous layer, while the header contains layer-specific information such as addresses.
- `rfc-1122` §1.3.3
  > A segment consists of a TCP header followed
  > by application data.
- Note: X.200 defines the control information and the unit it goes into, but not where in the unit it sits. NIST and RFC 1122 give the header, and "usually" leaves room for trailers.

### units[0].learn.lead[8] ("lead-4") — ✅

Claim: the lowest layer sends the message with all its headers as bits, 0 or 1, over a physical medium such as a cable; at the other end it is passed back up layer by layer.

- `itu-x200` §5.2.2.4
  > (N)-entities in any layer, other than those in the lowest layer, communicate by means of the set of services
  > provided by the (N–1)-layer (see Figure 4). The entities in the lowest layer are assumed to communicate directly via the
  > physical media which connect them.
- `itu-x200` §7.7.2
  > de-activate physical-connections for bit transmission between data-link-entities.
- `itu-x200` §7.7.4.6.1
  > Metallic cable Optical fibre
- `nist-sp800-77r1` §2.1
  > The lowest layer sends the accumulated data through the physical network; the data is then
  > passed up through the layers to its destination.
- `rfc-4949` §4
  > The
  > values usually are represented by the symbols "0" (zero) and "1"
  > (one).
- `nist-fips-197` §2.1
  > Bit A binary digit: 0 or 1.
- Note: X.200 defines the lowest layer's role and its use of the medium; cable is an example in its Figure 19. RFC 4949 and FIPS 197 confirm the bit's two values. The claim leaves out radio.

### units[0].learn.lead[9] ("lead-5") — ✅

Claim: a router passes the message on using only layers 1 to 3, one hop at a time; it needs layer 3 because that layer routes across networks.

- `itu-x200` §6.1.2
  > e) the Network Layer (layer 3);
- `itu-x200` §6.1.6
  > some open systems act only as relay open systems, passing data to other open
  > systems. The functions and protocols which support the forwarding of data are then provided in the lower layers.
- `itu-x200` §7.5.2.1
  > provides to the transport-entities independence of routing and
  > relay considerations.
- `itu-x200` §7.5.2.4
  > Any relay functions and hop-by-hop service enhancement protocols used to support the network-service
  > between the OSI end systems are operating below the Transport Layer, i.e. within the Network Layer or below.
- `nist-sp800-77r1` §2.1
  > This layer routes packets across networks.
- `rfc-1122` §1.1.1
  > The networks are interconnected
  > using packet-switching computers called "gateways" or "IP
  > routers" by the Internet community, and "Intermediate Systems"
  > by the OSI world
- `microsoft-osi` §Network layer
  > This layer determines the physical path that the data should take
- Note: X.200 defines relaying, and its Figure 12, viewed in this run, draws the relay with exactly the lowest three layers. The sentence is about the act of passing a message on, and for that it is true. It leaves out the extra jobs many routers also do, such as address and port translation.

### units[0].learn.lead[10] ("lead-6") — ✅

Claim: going up, a layer reads the control information its peer added, then passes the rest up without reading it.

- `itu-x200` §5.6.1.1
  > (N)-protocol-control information: Information exchanged between (N)-entities to co-ordinate their joint
  > operation.
- `itu-x200` §5.6.1.4
  > which is not interpreted by the supporting (N)-entities.
- `nist-sp800-77r1` §2.1, footnote 6
  > At each layer, the logical units are typically composed of a header and a payload.
- `rfc-1122` §1.3.3
  > An IP datagram consists of an IP header
  > followed by transport layer data
- Note: X.200 defines both the control information and what the layer leaves alone. "Reading" stands in for interpreting: a layer may still run an error check over what it carries.

### units[0].learn.terms[0] ("term-layer") — ✅

Claim: Layer: one of the model's seven jobs, with its own place in the order.

- `itu-x200` §5.2.2.1
  > each open system is viewed as logically composed of an ordered set of (N)-subsystems,
  > represented for convenience in the vertical sequence shown in Figure 3.
- `itu-x200` §5.2.2.5
  > The services of an (N)-layer are provided to the (N+1)-layer using the (N)-functions performed within the
  > (N)-layer
- `itu-x200` §6.1.2
  > The Reference Model contains seven layers:
- `itu-x200` §6.2.1
  > d) Collect similar functions into the same layer.
- Note: X.200 defines the layers and their order. "Job" is an everyday word for a group of similar functions.

### units[0].learn.terms[1] ("term-header") — ✅

Claim: Header: the information a layer puts in front of what it carries.

- `nist-sp800-77r1` §2.1, footnote 6
  > the header contains layer-specific information such as addresses.
- `rfc-1122` §1.3.3
  > A frame is the unit of transmission in a link layer
  > protocol, and consists of a link-layer header followed by
  > a packet.
- Note: two independent sources, NIST and the IETF. RFC 1122 gives the order outright, and NIST names the header before the payload.

### units[0].learn.terms[2] ("term-encap") — ✅

Claim: Encapsulation: each layer's data carried inside the data of the layer below.

- `nist-sp800-77r1` §2.1
  > the data produced by a layer is
  > encapsulated in a larger container by the layer below it.
- `rfc-1122` §1.3.3
  > A segment is transmitted by
  > encapsulation inside an IP datagram.
- Note: two independent sources, NIST and the IETF.

### units[0].learn.terms[3] ("term-decap") — ✅

Claim: Decapsulation: removing an outer header to reach what's inside.

- `cisco-ipip-decap` §IP-in-IP Decapsulation
  > removes the outer IP header of an encapsulated packet
- `rfc-2003` §1
  > it is decapsulated, yielding the original IP datagram, which is then
  > delivered to the destination
- `rfc-2003` §3
  > an outer
  > IP header [10] is inserted before the datagram's existing IP header,
- Note: two independent sources, Cisco and the IETF. Both show the word in a tunnel, one IP packet inside another; the lesson uses the same action for every layer's header, which is the same idea.

### units[0].learn.terms[4] ("term-peer") — ✅

Claim: Peer layer: the same layer on another machine, working with it by that layer's own rules.

- `itu-x200` §5.2.1.3
  > peer-(N)-entities: Entities within the same (N)-layer.
- `itu-x200` §5.2.2.7
  > Cooperation between (N)-entities is governed by one or more (N)-protocols.
- `itu-x200` §6.1.3
  > Peer protocol
- Note: X.200 defines peers. Its own term is for the active parts within a layer, and "peer layer" is a plainer name for the same relation, as its Figure 11 draws it.

### units[0].learn.terms[5] ("term-relay") — ✅

Claim: Relay: a machine in the middle that only passes data on to other machines.

- `itu-x200` §6.1.6
  > some open systems act only as relay open systems, passing data to other open
  > systems.
- Note: X.200 defines the relay open system.

### units[0].learn.pattern ("pattern") — ✅

Claim: Encapsulation, Relay, Decapsulation: down the layers at the sender, across each link, up the layers at the receiver.

- `itu-x200` §5.2.2.4
  > The entities in the lowest layer are assumed to communicate directly via the
  > physical media which connect them.
- `itu-x200` §6.1.6
  > some open systems act only as relay open systems, passing data to other open
  > systems.
- `nist-sp800-77r1` §2.1
  > the data is passed from the highest layer
  > through intermediate layers to the lowest layer, with each layer adding additional information.
  > …
  > the data is then
  > passed up through the layers to its destination.
- `cisco-ipip-decap` §IP-in-IP Decapsulation
  > removes the outer IP header of an encapsulated packet
- `rfc-2003` §1
  > it is decapsulated, yielding the original IP datagram, which is then
  > delivered to the destination
- Note: X.200 defines the layered path and the relay; NIST gives the trip down and up; Cisco and RFC 2003 both give decapsulation.

### units[0].learn.why[0] ("why-1") — ✅

Claim: each layer can use the service of the layer below without knowing the details of how it is done.

- `itu-x200` §5.2.2.3
  > Except for the highest layer, each (N)-layer provides (N+1)-entities in the (N+1)-layer with an (N)-service at
  > (N)-SAP(s).
- `itu-x200` §6.2.1
  > changed in a major way to take advantage of new advances in architectural, hardware or software
  > technology without changing the services expected from and provided to the adjacent layers.
- `itu-x200` §7.4.2.1
  > relieves them from any
  > concern with the detailed way in which reliable and cost effective transfer of data is achieved.
- `itu-x200` §7.5.2.3
  > It makes invisible to transport-entities how underlying resources such as
  > data-link-connections are used to provide network-connections.
- `microsoft-osi` §Introduction
  > Each layer offers specific services to higher layers while shielding these layers from the details of how the services are implemented.
- Note: X.200 defines the layering principles, and Microsoft states the same reason. The claim gives one reason of several.

### units[0].learn.why[1] ("why-2") — ⚠️

Claim: layers 4 to 7 work only between the two end machines, so a router never needs to read those headers.

- `itu-x200` §5.2.2.3
  > Such open systems need not contain the
  > higher layers of the architecture
- `itu-x200` §6.1.2
  > d) the Transport Layer (layer 4);
- `itu-x200` §6.1.6
  > The functions and protocols which support the forwarding of data are then provided in the lower layers.
- `itu-x200` §7.4.2.3
  > transport-protocols operate only between OSI end open systems.
- `itu-x200` §7.5.2.4
  > Any relay functions and hop-by-hop service enhancement protocols used to support the network-service
  > between the OSI end systems are operating below the Transport Layer, i.e. within the Network Layer or below.
- Note: the first sentence is supported. X.200 defines the end-to-end scope of the transport protocols, and draws layers 4 to 7 between the end systems only.
- Note: for the last sentence I also read RFC 3022, which is not cited here. It describes a small office or home router that shares one address among several machines by translating the TCP or UDP port, which is in the layer 4 header, before it forwards the packet.

What is wrong: "a router never needs to read those headers" is an absolute about every router, and it rules out something common. A home router that shares one address reads and rewrites the layer 4 ports. The cited sections say only that a system acting purely as a relay needs no higher layers. Limiting the sentence to that would fix it: to pass a message on, a router doesn't need to read those headers.

### units[0].learn.deep[0] ("deep-1", Learn's Go deeper) — ✅

Claim: X.200 calls a layer's control information protocol-control-information, exchanged by peers to coordinate; with, possibly, data from above it makes the protocol-data-unit.

- `itu-x200` §5.6.1.1
  > (N)-protocol-control information: Information exchanged between (N)-entities to co-ordinate their joint
  > operation.
- `itu-x200` §5.6.1.3
  > (N)-protocol-data-unit: A unit of data specified in an (N)-protocol and consisting of (N)-protocol-control-information
  > and possibly (N)-user-data.
- Note: X.200 defines both terms.

### units[0].learn.deep[1] ("deep-2", Learn's Go deeper) — ✅

Claim: the internet's own protocols use four layers, Application, Transport, Internet and Link; NIST calls the lower two Network and Data Link.

- `rfc-1122` §1.1.3
  > The protocol layers used in the Internet architecture are as
  > follows [INTRO:4]:
  > …
  > o  Application Layer
  > …
  > o  Transport Layer
  > …
  > o  Internet Layer
  > …
  > o  Link Layer
- `nist-sp800-77r1` §2.1
  > IP communications are roughly composed of four layers that work together.
  > …
  > Network Layer. This layer routes packets across networks.
  > …
  > Data Link Layer. This layer handles communications between the physical network
  > components.
- Note: RFC 1122 defines the Internet suite's layers. The NIST names are NIST's own usage, quoted from NIST.

### units[0].learn.deep[2] ("deep-3", Learn's Go deeper) — ✅

Claim: a segment is a TCP header then application data; an IP datagram is an IP header then transport data, travelling as one packet or several; a frame is a link-layer header then a packet.

- `rfc-1122` §1.3.3
  > A segment consists of a TCP header followed
  > by application data.
  > …
  > An IP datagram consists of an IP header
  > followed by transport layer data
  > …
  > A packet may be a
  > complete IP datagram or a fragment of an IP datagram.
  > …
  > A frame is the unit of transmission in a link layer
  > protocol, and consists of a link-layer header followed by
  > a packet.
- `nist-sp800-77r1` §2.1, footnote 6
  > At each layer, the logical units are typically composed of a header and a payload.
- Note: RFC 1122's terminology section defines these terms for the Internet suite. The claim leaves out segments that carry no data and frame trailers.

### units[0].learn.facts[0] ("fact-1") — ✅

Claim: Layers: 7.

- `itu-x200` §6.1.2
  > The Reference Model contains seven layers:
- Note: X.200 defines the number of layers.

### units[0].learn.facts[1] ("fact-2-top") — ✅

Claim: Top: 7 Application.

- `itu-x200` §6.1.2
  > a) the Application Layer (layer 7);
- Note: X.200 defines the layer and its number, and its Figure 11 puts it at the top.

### units[0].learn.facts[2] ("fact-2-bottom") — ✅

Claim: Bottom: 1 Physical.

- `itu-x200` §6.1.2
  > g) the Physical Layer (layer 1).
- Note: X.200 defines the layer and its number, and its Figure 11 puts it at the bottom.

### units[0].learn.facts[3] ("fact-3") — ✅

Claim: Defined in ITU-T X.200, the same text as ISO/IEC 7498-1.

- `itu-x200` §Foreword
  > The text of ITU-T Recommendation X.200 was approved on 1st of July 1994. The
  > identical text is also published as ISO/IEC International Standard 7498-1.
- Note: X.200 is the defining document itself, and states its own twin.

### units[0].practice[0].options[0] (question "going-down") — ✅

Claim (the right answer): going down, a layer adds its own control information, usually a header in front.

- `itu-x200` §5.6.1.3
  > (N)-protocol-data-unit: A unit of data specified in an (N)-protocol and consisting of (N)-protocol-control-information
  > and possibly (N)-user-data.
- `nist-sp800-77r1` §2.1
  > the data is passed from the highest layer
  > through intermediate layers to the lowest layer, with each layer adding additional information.
- `nist-sp800-77r1` §2.1, footnote 6
  > At each layer, the logical units are typically composed of a header and a payload.
- `rfc-1122` §1.3.3
  > A segment consists of a TCP header followed
  > by application data.
- Note: X.200 defines the unit a layer makes. The option speaks generally; the lesson's own layer 1 sends bits and is shown adding no header, which "usually" leaves room for.

### units[0].practice[0].options[1] (question "going-down") — ✅

Claim (a wrong answer): going down, a layer does not read what the layer above handed it.

- `itu-x200` §5.6.1.4
  > which is not interpreted by the supporting (N)-entities.
- Note: X.200 defines this. "Read" stands in for interpret.

### units[0].practice[0].options[2] (question "going-down") — ✅

Claim (a wrong answer): each layer above the lowest gets its service from the layer just below, so the message goes down one layer at a time.

- `itu-x200` §5.2.2.3
  > Except for the highest layer, each (N)-layer provides (N+1)-entities in the (N+1)-layer with an (N)-service at
  > (N)-SAP(s).
- `itu-x200` §5.2.2.4
  > (N)-entities in any layer, other than those in the lowest layer, communicate by means of the set of services
  > provided by the (N–1)-layer
- Note: X.200 defines the layer service.

### units[0].practice[1].options[0] (question "router-layers") — ✅

Claim (the right answer): a machine that only passes data on needs just the lower layers, up to the Network Layer, which routes across networks.

- `itu-x200` §6.1.2
  > e) the Network Layer (layer 3);
- `itu-x200` §6.1.6
  > The functions and protocols which support the forwarding of data are then provided in the lower layers.
- `itu-x200` §7.5.2.1
  > provides to the transport-entities independence of routing and
  > relay considerations.
- `nist-sp800-77r1` §2.1
  > This layer routes packets across networks.
- Note: X.200 defines relaying. The feedback is limited to a machine that only passes data on, so it stays true beside routers that do more.

### units[0].practice[1].options[1] (question "router-layers") — ✅

Claim (a wrong answer): transport protocols, at layer 4, run only between the end machines, so the router has no part in them.

- `itu-x200` §6.1.2
  > d) the Transport Layer (layer 4);
- `itu-x200` §7.4.2.3
  > transport-protocols operate only between OSI end open systems.
- Note: X.200 defines the scope of transport protocols. The feedback says the router is not one of the parties to them, not that it can never look at a port, so it holds.

### units[0].practice[1].options[2] (question "router-layers") — ✅

Claim (a wrong answer): to send the message toward the right network, the router needs layer 3, which routes across networks.

- `itu-x200` §6.1.2
  > e) the Network Layer (layer 3);
- `itu-x200` §7.5.2.1
  > provides to the transport-entities independence of routing and
  > relay considerations.
- `nist-sp800-77r1` §2.1
  > This layer routes packets across networks.
- Note: X.200 defines the layer, and NIST states its routing job.

### units[0].practice[2].options[0] (question "layer-4") — ✅

Claim (the right answer): layer 4 is the Transport Layer.

- `itu-x200` §6.1.2
  > d) the Transport Layer (layer 4);
- Note: X.200 defines the layer's number.

### units[0].practice[2].options[1] (question "layer-4") — ✅

Claim (a wrong answer): the Network Layer is layer 3; layer 4 is Transport.

- `itu-x200` §6.1.2
  > d) the Transport Layer (layer 4);
  > e) the Network Layer (layer 3);
- Note: X.200 defines both numbers.

### units[0].practice[2].options[2] (question "layer-4") — ✅

Claim (a wrong answer): the Session Layer is layer 5; layer 4 is Transport.

- `itu-x200` §6.1.2
  > c) the Session Layer (layer 5);
  > d) the Transport Layer (layer 4);
- Note: X.200 defines both numbers.

### units[0].practice[2].options[3] (question "layer-4") — ✅

Claim (a wrong answer): the Data Link Layer is layer 2; layer 4 is Transport.

- `itu-x200` §6.1.2
  > d) the Transport Layer (layer 4);
  > e) the Network Layer (layer 3);
  > f) the Data Link Layer (layer 2); and
- Note: X.200 defines both numbers.

## Traced, example and unbacked items

Unbacked:

- `title` — ✅ The model's name, given in lead-1.
- `units[0].name` — ✅ The same name.
- `units[0].practice[0].prompt (question "going-down")` — ✅ It asks what a layer does on the way down, the subject of lead-3. NIST says each layer adds information, so the premise holds.
- `units[0].practice[1].prompt (question "router-layers")` — ✅ It asks about passing a message on, the subject of lead-5.
- `units[0].practice[2].prompt (question "layer-4")` — ✅ Layer 4 exists and is named in lead-1.

Example:

- `units[0].overview.facts[1] (Overview fact "Example")` — ✅ Only the lesson's two example machines.

The frame of the lesson:

- `backing (the lesson's subtitle and summary)` — ✅ Seven layers, the trip down, the router and the trip up are lead-1, lead-3, lead-4 and lead-5.
- `units[0].backing (the unit's full name and purpose)` — ✅ lead-1 and lead-2.
- `units[0].scene.backing (the scene)` — ✅ The layer names and the model's name are lead-1 and lead-2; bits on the cable is lead-4; the router is lead-5.
- `units[0].overview.hookBacking (the Overview hook)` — ✅ The three jobs are job-6, job-3 and lead-4; the reason is why-1.
- `units[0].overview.backing (the Overview description)` — ✅ lead-3 to lead-6. "At the other end" is loose for layer 2, whose other end is the next machine.
- `units[0].overview.facts[0] (Overview fact "Layers")` — ✅ lead-1.

Step "application":

- `units[0].steps[0] (step "application")` — ✅ The layers, the header in front and the peer that reads it are lead-1, lead-3 and lead-6. The app starting the message is the scene.
- `units[0].steps[0].facts[0] (step "application", fact "Layer")` — ✅ lead-1.
- `units[0].steps[0].facts[1] (step "application", fact "Adds")` — ✅ lead-3.
- `units[0].steps[0].events[0] (event "laptop-7")` — ✅ lead-3.

Step "presentation":

- `units[0].steps[1] (step "presentation")` — ✅ It repeats job-6 and lead-3.
- `units[0].steps[1].facts[0] (step "presentation", fact "Layer")` — ✅ lead-1.
- `units[0].steps[1].facts[1] (step "presentation", fact "Gives both ends")` — ✅ job-6.
- `units[0].steps[1].events[0] (event "laptop-6")` — ✅ job-6 and lead-3.

Step "session":

- `units[0].steps[2] (step "session")` — ✅ It repeats job-5, and keeps the synchronization points optional as job-5 does.
- `units[0].steps[2].facts[0] (step "session", fact "Layer")` — ✅ lead-1.
- `units[0].steps[2].facts[1] (step "session", fact "Sets up")` — ✅ job-5.
- `units[0].steps[2].facts[2] (step "session", fact "Can set")` — ✅ job-5.
- `units[0].steps[2].events[0] (event "laptop-5")` — ✅ job-5 and lead-3.

Step "transport":

- `units[0].steps[3] (step "transport")` — ✅ It repeats job-4. "Take part" keeps to who the parties of the protocol are.
- `units[0].steps[3].facts[0] (step "transport", fact "Layer")` — ✅ lead-1.
- `units[0].steps[3].facts[1] (step "transport", fact "Works")` — ✅ job-4.
- `units[0].steps[3].facts[2] (step "transport", fact "Can")` — ✅ job-4.
- `units[0].steps[3].events[0] (event "laptop-4")` — ✅ job-4 and lead-3.

Step "network":

- `units[0].steps[4] (step "network")` — ✅ The route, the addresses and the several networks are job-3; the routers are lead-5.
- `units[0].steps[4].facts[0] (step "network", fact "Layer")` — ✅ lead-1.
- `units[0].steps[4].facts[1] (step "network", fact "Finds")` — ✅ job-3.
- `units[0].steps[4].facts[2] (step "network", fact "Uses")` — ✅ job-3.
- `units[0].steps[4].events[0] (event "laptop-3")` — ✅ job-3 and lead-3.

Step "data-link":

- `units[0].steps[5] (step "data-link")` — ✅ The link and the errors are job-2; six headers is a count of the scene, layers 2 to 7; the last sentence is term-encap.
- `units[0].steps[5].facts[0] (step "data-link", fact "Layer")` — ✅ lead-1.
- `units[0].steps[5].facts[1] (step "data-link", fact "Carries it")` — ✅ job-2.
- `units[0].steps[5].facts[2] (step "data-link", fact "Detects")` — ✅ job-2, with the Physical Layer's number from lead-1.
- `units[0].steps[5].facts[3] (step "data-link", fact "Called")` — ✅ term-encap.
- `units[0].steps[5].events[0] (event "laptop-2")` — ✅ job-2, lead-3 and lead-5.

Step "physical":

- `units[0].steps[6] (step "physical")` — ✅ lead-4, with the router from lead-5.
- `units[0].steps[6].facts[0] (step "physical", fact "Layer")` — ✅ lead-1.
- `units[0].steps[6].facts[1] (step "physical", fact "Sends")` — ✅ lead-4.
- `units[0].steps[6].events[0] (event "laptop-1")` — ✅ lead-4.
- `units[0].steps[6].events[1] (event "bits-to-router")` — ✅ Bits over the cable is lead-4. The router is the scene's next machine, which the step traces to lead-5.

Step "relay":

- `units[0].steps[7] (step "relay")` — ⚠️ One sentence fails: "The router never reads headers 4 to 7". It says more than the part it traces to, since why-2 says a router never needs to read them, not that it never does. It also carries why-2's fault: a home router that shares one address reads layer 4 ports, so a beginner would take away something false. "To pass the message on, the router doesn't need headers 4 to 7" would hold. The rest of the step is supported by lead-3 to lead-6 and term-relay.
- `units[0].steps[7].facts[0] (step "relay", fact "Uses")` — ✅ lead-5.
- `units[0].steps[7].facts[1] (step "relay", fact "Reads")` — ✅ lead-5 and lead-6.
- `units[0].steps[7].events[0] (event "router-1")` — ✅ lead-4 and lead-5.
- `units[0].steps[7].events[1] (event "router-2")` — ✅ lead-6.
- `units[0].steps[7].events[2] (event "router-3")` — ✅ lead-6 for the header, lead-5 for the next stop.
- `units[0].steps[7].events[3] (event "router-2-down")` — ✅ lead-3 on the router's way down, one hop at a time as in lead-5.
- `units[0].steps[7].events[4] (event "router-1-down")` — ✅ lead-4.
- `units[0].steps[7].events[5] (event "bits-to-server")` — ✅ lead-4 and lead-5.

Step "decapsulation":

- `units[0].steps[8] (step "decapsulation")` — ✅ The way up is lead-4 and lead-6; the removal and its name are term-decap; the same layer elsewhere is term-peer.
- `units[0].steps[8].facts[0] (step "decapsulation", fact "Order")` — ✅ lead-4.
- `units[0].steps[8].facts[1] (step "decapsulation", fact "Each header")` — ✅ lead-6 and term-decap.
- `units[0].steps[8].events[0] (event "server-1")` — ✅ lead-4.
- `units[0].steps[8].events[1] (event "server-2")` — ✅ lead-6 and term-decap. The header here is the router's new one, as the step before shows.
- `units[0].steps[8].events[2] (event "server-3")` — ✅ lead-6 and term-decap.
- `units[0].steps[8].events[3] (event "server-4")` — ✅ lead-6 and term-decap.
- `units[0].steps[8].events[4] (event "server-5")` — ✅ lead-6 and term-decap.
- `units[0].steps[8].events[5] (event "server-6")` — ✅ lead-6 and term-decap.
- `units[0].steps[8].events[6] (event "server-7")` — ✅ lead-6 and term-decap.

Step "peer-layers":

- `units[0].steps[9] (step "peer-layers")` — ✅ It rests on why-2's first sentence, which is supported, and on lead-5, lead-6 and term-peer. It does not repeat the sentence that fails.
- `units[0].steps[9].facts[0] (step "peer-layers", fact "Layers 4 to 7")` — ✅ why-2's first sentence.
- `units[0].steps[9].facts[1] (step "peer-layers", fact "Layers 1 to 3")` — ✅ lead-5.
- `units[0].steps[9].events[0] (event "peer-7")` — ✅ term-peer and why-2's first sentence.
- `units[0].steps[9].events[1] (event "peer-6")` — ✅ term-peer and why-2's first sentence.
- `units[0].steps[9].events[2] (event "peer-5")` — ✅ term-peer and why-2's first sentence.
- `units[0].steps[9].events[3] (event "peer-4")` — ✅ term-peer and why-2's first sentence.
- `units[0].steps[9].events[4] (event "peer-3")` — ✅ term-peer and lead-5.
- `units[0].steps[9].events[5] (event "peer-2")` — ✅ term-peer and lead-5.
- `units[0].steps[9].events[6] (event "peer-1")` — ✅ term-peer and lead-5.

## The sources

All checked on 2026-12-26, each from its publisher's own site.

- `cisco-ipip-decap`: current. A live page of Cisco's configuration guide for the Cisco 8000 Series, marked as updated this month.
- `itu-x200`: current. ITU-T's page for X.200 lists the 07/94 edition as in force and the 11/88 edition as superseded.
- `microsoft-osi`: current. A live Microsoft Learn documentation page, with no archive notice.
- `nist-fips-197`: current. NIST lists this edition, updated May 9, 2023, as final, and shows no withdrawal.
- `nist-sp800-77r1`: current. NIST lists Revision 1, June 2020, as final; it replaced the 2005 edition, and shows no withdrawal.
- `rfc-1122`: current. An Internet Standard, updated by nine RFCs and obsoleted by none. The updates concern type of service, MPLS and BFD, TCP details, source quench and the IPv4 ID field. None changes the passages quoted here.
- `rfc-2003`: current. Updated by RFC 3168 and RFC 6864, obsoleted by none. The updates concern congestion marking and the IPv4 ID field, not what decapsulation is.
- `rfc-4949`: current. It replaced RFC 2828, and nothing obsoletes or updates it.

## The limit overrides

- steps: One Watch step for each layer on the way down, so a beginner sees each layer’s own job; then the router, the way up and the peer layers.
