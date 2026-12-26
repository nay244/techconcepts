```json fact-check
{
  "slug": "what-is-pop3",
  "hash": "72be35745991dfc8410573d7d664e7c7c1014651d273813622130dd25174ca88",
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
    "units[0].overview.facts[2] (Overview fact \"Commands\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Mail stays on the server?\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"This example\")": "✅",
    "units[0].steps[0] (step \"tls-connection\")": "✅",
    "units[0].steps[0].facts[0] (step \"tls-connection\", fact \"To\")": "✅",
    "units[0].steps[0].facts[1] (step \"tls-connection\", fact \"Port\")": "✅",
    "units[0].steps[0].facts[2] (step \"tls-connection\", fact \"Plain version\")": "✅",
    "units[0].steps[0].facts[3] (step \"tls-connection\", fact \"Waiting\")": "✅",
    "units[0].steps[0].events[0] (event \"m1\")": "✅",
    "units[0].steps[0].events[1] (event \"m2\")": "✅",
    "units[0].steps[0].events[2] (event \"m3\")": "✅",
    "units[0].steps[0].events[3] (event \"m4\")": "✅",
    "units[0].steps[0].events[4] (event \"m5\")": "✅",
    "units[0].steps[1] (step \"authentication\")": "✅",
    "units[0].steps[1].facts[0] (step \"authentication\", fact \"Greeting\")": "✅",
    "units[0].steps[1].facts[1] (step \"authentication\", fact \"Log in\")": "✅",
    "units[0].steps[1].facts[2] (step \"authentication\", fact \"Replies\")": "✅",
    "units[0].steps[1].facts[3] (step \"authentication\", fact \"Mailbox\")": "✅",
    "units[0].steps[1].events[0] (event \"m6\")": "✅",
    "units[0].steps[1].events[1] (event \"m7\")": "✅",
    "units[0].steps[1].events[2] (event \"m8\")": "✅",
    "units[0].steps[1].events[3] (event \"m9\")": "✅",
    "units[0].steps[1].events[4] (event \"m10\")": "✅",
    "units[0].steps[2] (step \"mailbox-status\")": "✅",
    "units[0].steps[2].facts[0] (step \"mailbox-status\", fact \"STAT\")": "✅",
    "units[0].steps[2].facts[1] (step \"mailbox-status\", fact \"LIST\")": "✅",
    "units[0].steps[2].facts[2] (step \"mailbox-status\", fact \"Folders\")": "✅",
    "units[0].steps[2].facts[3] (step \"mailbox-status\", fact \"IDs\")": "✅",
    "units[0].steps[2].events[0] (event \"m11\")": "✅",
    "units[0].steps[2].events[1] (event \"m12\")": "✅",
    "units[0].steps[2].events[2] (event \"m13\")": "✅",
    "units[0].steps[2].events[3] (event \"m14\")": "✅",
    "units[0].steps[2].events[4] (event \"mailbox-1\")": "✅",
    "units[0].steps[2].events[5] (event \"mailbox-2\")": "✅",
    "units[0].steps[3] (step \"message-retrieval\")": "⚠️",
    "units[0].steps[3].facts[0] (step \"message-retrieval\", fact \"Command\")": "✅",
    "units[0].steps[3].facts[1] (step \"message-retrieval\", fact \"Comes back\")": "✅",
    "units[0].steps[3].facts[2] (step \"message-retrieval\", fact \"Saved\")": "✅",
    "units[0].steps[3].facts[3] (step \"message-retrieval\", fact \"Ends with\")": "✅",
    "units[0].steps[3].events[0] (event \"m15\")": "✅",
    "units[0].steps[3].events[1] (event \"m16\")": "✅",
    "units[0].steps[3].events[2] (event \"mailbox-3\")": "✅",
    "units[0].steps[3].events[3] (event \"m17\")": "✅",
    "units[0].steps[3].events[4] (event \"m18\")": "✅",
    "units[0].steps[3].events[5] (event \"mailbox-4\")": "✅",
    "units[0].steps[4] (step \"delete-and-quit\")": "✅",
    "units[0].steps[4].facts[0] (step \"delete-and-quit\", fact \"Mark\")": "✅",
    "units[0].steps[4].facts[1] (step \"delete-and-quit\", fact \"Then\")": "✅",
    "units[0].steps[4].facts[2] (step \"delete-and-quit\", fact \"Server now\")": "✅",
    "units[0].steps[4].facts[3] (step \"delete-and-quit\", fact \"Messages are\")": "✅",
    "units[0].steps[4].events[0] (event \"m19\")": "✅",
    "units[0].steps[4].events[1] (event \"m20\")": "✅",
    "units[0].steps[4].events[2] (event \"mailbox-5\")": "✅",
    "units[0].steps[4].events[3] (event \"m21\")": "✅",
    "units[0].steps[4].events[4] (event \"m22\")": "✅",
    "units[0].steps[4].events[5] (event \"mailbox-6\")": "✅",
    "units[0].steps[4].events[6] (event \"m23\")": "✅",
    "units[0].steps[4].events[7] (event \"m24\")": "✅",
    "units[0].steps[4].events[8] (event \"mailbox-7\")": "✅",
    "units[0].steps[4].events[9] (event \"mailbox-8\")": "✅",
    "units[0].steps[0].deep[0] (step \"tls-connection\", Go deeper)": "✅",
    "units[0].steps[0].deep[1] (step \"tls-connection\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"authentication\", Go deeper)": "✅",
    "units[0].steps[1].deep[1] (step \"authentication\", Go deeper)": "✅",
    "units[0].steps[1].deep[2] (step \"authentication\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"mailbox-status\", Go deeper)": "✅",
    "units[0].steps[2].deep[1] (step \"mailbox-status\", Go deeper)": "✅",
    "units[0].steps[2].deep[2] (step \"mailbox-status\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"message-retrieval\", Go deeper)": "✅",
    "units[0].steps[3].deep[1] (step \"message-retrieval\", Go deeper)": "⚠️",
    "units[0].steps[4].deep[0] (step \"delete-and-quit\", Go deeper)": "✅",
    "units[0].steps[4].deep[1] (step \"delete-and-quit\", Go deeper)": "✅",
    "units[0].steps[4].deep[2] (step \"delete-and-quit\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-pop3\")": "✅",
    "units[0].learn.terms[1] (\"term-status\")": "✅",
    "units[0].learn.terms[2] (\"term-login\")": "✅",
    "units[0].learn.terms[3] (\"term-stat\")": "✅",
    "units[0].learn.terms[4] (\"term-retr\")": "✅",
    "units[0].learn.terms[5] (\"term-dele\")": "✅",
    "units[0].learn.terms[6] (\"term-quit\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.why[2] (\"why-3\")": "✅",
    "units[0].learn.deep[0] (\"deep-states\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-ports\")": "✅",
    "units[0].learn.facts[1] (\"fact-commands\")": "✅",
    "units[0].learn.facts[2] (\"fact-device\")": "✅",
    "units[0].learn.facts[3] (\"fact-sending\")": "✅",
    "units[0].learn.facts[4] (\"fact-defined\")": "✅",
    "units[0].learn.facts[5] (\"fact-connection\")": "✅",
    "units[0].learn.facts[6] (\"fact-tls\")": "✅",
    "units[0].learn.facts[7] (\"fact-mailbox\")": "✅",
    "units[0].learn.facts[8] (\"fact-retr\")": "✅",
    "units[0].practice[0].options[0] (question \"phone-inbox\")": "✅",
    "units[0].practice[0].options[1] (question \"phone-inbox\")": "✅",
    "units[0].practice[0].options[2] (question \"phone-inbox\")": "✅",
    "units[0].practice[1].options[0] (question \"when-deleted\")": "✅",
    "units[0].practice[1].options[1] (question \"when-deleted\")": "✅",
    "units[0].practice[1].options[2] (question \"when-deleted\")": "✅",
    "units[0].practice[0].prompt (question \"phone-inbox\")": "✅",
    "units[0].practice[1].prompt (question \"when-deleted\")": "✅"
  },
  "sources": [
    {
      "id": "aws-osi-model",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisa-ddos-guide",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-app-passwords",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-gmail-pop",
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
      "id": "microsoft-imap-pop",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-outlook-com-settings",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1733",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1939",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2046",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2595",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5034",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5321",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5322",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6066",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6409",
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
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 132,
    "digest": "54b3955dad032d19fb30a3be5407822ac9a566cf16d0d97a477be3b35c6edd7a",
    "files": {
      "cisa-ddos-guide": "255213ef7812d5e71949a22bcc3e9ec25b53e21e087c0a9ddb7181322beffa47",
      "aws-osi-model": "25180a2cd470792b29f7f14d4e56590ae12a4b8674f666f8f6511ac41d8e6dba",
      "rfc-1939": "1c02e8a3208e33416807597629dfab693354359563d4ae1a9b242374e05886c9",
      "rfc-2595": "5d644cd1053214b5f2a75584efedb16acac07472b099496562fbfe574c2d775b",
      "rfc-8314": "d626efa01a2176206b81742b77ca8f0d61e4a669f9ae7798e7ae556afc65aae6",
      "rfc-5034": "63cfc08a552add75d9bf22b0d977d40d5a105f67b71ed4c67015fe4670d68d8f",
      "microsoft-outlook-com-settings": "bf4bb3dffb424127e5b604c7e1dfbae7aa9d3b03433c4b2c6f1df781d46b6f3a",
      "google-lsa-oauth": "50e20466476fdc59d28a62898a02195ac761e1765e7e454e217006b0da3a96c4",
      "google-app-passwords": "d3f471b59fc315cd42d1204040747ac8a18293d6d7d70e22bfbe780bca4c9c6b",
      "rfc-5321": "7d560eddff1b213c17d4e1e5f95005728b2f05bc2b3947f0fcc91717c6707634",
      "google-gmail-pop": "a748f30c7be2c34c335d17d5e4773a468368b3d8a34b3c8d108a6492e2d1df74",
      "microsoft-imap-pop": "42393511797f21f95c0a1393c33953979ee6d59408178f053d06a502bef1c00f",
      "rfc-1733": "eef9b2da51903e57720fed63c47ebc1cb194992f8d861f4b37250d22d8db088f",
      "rfc-5322": "cb459acca15a2aa895863eaeff6f1d5b9c4ca15578ae3e3706f757787a385969",
      "rfc-2046": "7ac4096b9263e11a704f06892638258ac1ddc0394dd75ffdc171e7b5ba0123e0",
      "rfc-9051": "acf52a50eb748ea21b5ffdcb31c761d3fbba6242d53d4f53c2555de039c5c3cf",
      "rfc-6409": "66ed4284fbd7bdc47aa1896f2898204111a09f83061cf02ebeb056961fb9cadf",
      "iana-ports": "7bc8490f009edb82b7bc40610cadcc5ad655f68882d27cfc1b8905de479ac4a8",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-9846": "b1bee06a814f92ca4677c85b97519be53869b2bf8edc79ade955fb51c0402b17",
      "rfc-6066": "6a33cceaa5e1b6518923d9d04ffaa738bad0417806b3c94a995484e140f5cbc0",
      "rfc-7817": "658ca5af0ef7fd952308032ce1d8d9fb10c50cd7c34f40fffff33f02279e603e"
    }
  },
  "items": {
    "title": "e8bcba3b2ad820ab796d0180c3c54a17c2118a30da98ba66c051784668a74af2",
    "units[0].name": "db889b892517fbacf7bf006b0f6cc74866be6e64f4f5369be880123ffc4fcc80",
    "units[0].osi": "b19f598e61d5fad265b428c63074013258c4d35ef9610ed71e5bafa7af834e9f",
    "backing (the lesson's subtitle and summary)": "49ed0053716baa55c58452c358ce553019d1639d9d3de57d753b510f58a1e476",
    "units[0].backing (the unit's full name and purpose)": "1b07be01c66e2ea0c75852432cd7df404c4c4832341006d99f5202307ef5618f",
    "units[0].scene.backing (the scene)": "8af023cd564160b6f4350077e5ad7d60daf6f391d97d7e60e381c9aa1e5f40d7",
    "units[0].overview.hookBacking (the Overview hook)": "c350df822d92b681670087cace628d61b3913592b2940440ee8e0ece7a04e2bc",
    "units[0].overview.backing (the Overview description)": "9292c274ce1d9c8f29dacbfa1877307d1ad783bc9c1039440804ec15a263caeb",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "64d9394634bd8b53d3fdb7ea50fd681ec764dd4b8e3947486f22e4f9b4da5c68",
    "units[0].overview.facts[1] (Overview fact \"Ports\")": "5d53c0b2ca69b2ca02a754d47250cb5c29c51f974e2472969c754ca71b452340",
    "units[0].overview.facts[2] (Overview fact \"Commands\")": "d7f2ce558f59ff8736c34460f81141c3ddec9cbf2649aba9a3ca9f187d590fa2",
    "units[0].overview.facts[3] (Overview fact \"Mail stays on the server?\")": "a4b50780585b4ca04e485eea790cf0f69a3682d57dc17326f88db2ff4a28310f",
    "units[0].overview.facts[4] (Overview fact \"This example\")": "58d39513e22750e411e089fa4b4e4964729df19cade4d88d25304db57d1fd2ab",
    "units[0].steps[0] (step \"tls-connection\")": "6e956982c882538d04840e2c3543efb15185781a892523ac18d5141ff0498683",
    "units[0].steps[0].facts[0] (step \"tls-connection\", fact \"To\")": "447ec04b1367c15947cf83c41fb510ef7fce3bd2a2796b993918aeb1750578bc",
    "units[0].steps[0].facts[1] (step \"tls-connection\", fact \"Port\")": "8eaa32eddbd4f8c33edd08bae7410e6e5450ef49bfb7ea246ee7767778ba4c69",
    "units[0].steps[0].facts[2] (step \"tls-connection\", fact \"Plain version\")": "ea9eabb67d66e633e332fe7e4e53609aea7deb16a03ec4b8905729695aac1e91",
    "units[0].steps[0].facts[3] (step \"tls-connection\", fact \"Waiting\")": "c83b52d3688960b06ef8cdd0cfb88291e235a9ec1b883cade006c773db49f6bb",
    "units[0].steps[0].events[0] (event \"m1\")": "b5bf4e6bf8455d5b1768f1c65c04c2c7f22d76105cd686d2d247c54c96a66531",
    "units[0].steps[0].events[1] (event \"m2\")": "ed5d44446be524695118239a2c5596588bbabbf8ab08457895f4744cd99c46c4",
    "units[0].steps[0].events[2] (event \"m3\")": "e99096dd5ce7bda76b6a1a8780a877eae08f6ebd9a76023649be88c396558817",
    "units[0].steps[0].events[3] (event \"m4\")": "588abc7f14b33c7085f22729ec6d8ea20d643a21c5a9d587ee4d604c268b7fa8",
    "units[0].steps[0].events[4] (event \"m5\")": "9115704566229c06dc3b10e1e025b8dd019895b0e1f95c5bdb37dde7afec413b",
    "units[0].steps[1] (step \"authentication\")": "fd1de566e4ae9fe0a5a2a768a48cea6d9d29ff15b2ba6215d5f4db6609ba04db",
    "units[0].steps[1].facts[0] (step \"authentication\", fact \"Greeting\")": "749efad6542993da6660ffdb36c52272db451e21824e589a3f357a1e2acc6858",
    "units[0].steps[1].facts[1] (step \"authentication\", fact \"Log in\")": "9e21645e2f9ba64831804ce332505e5ba2786efff97d6b4d1f5c81501a6c30e8",
    "units[0].steps[1].facts[2] (step \"authentication\", fact \"Replies\")": "470cec4c1bcb20d77a03512e97dec0d40b459759d001800aca1629b5411eb27b",
    "units[0].steps[1].facts[3] (step \"authentication\", fact \"Mailbox\")": "ba00f716731e106adffa52ea1e4909d9389355d09d5b5df369b83755eb3425ee",
    "units[0].steps[1].events[0] (event \"m6\")": "16a3287f114d12acb4c6aa1eaf714520b99ac406793aa347ac926f8ee377a6c9",
    "units[0].steps[1].events[1] (event \"m7\")": "f6b1f0a3a066e6cd3b0ea32b0e808c87675ee2f197f0cba00e3f5cd5df706db2",
    "units[0].steps[1].events[2] (event \"m8\")": "bb1dc6217613353c9d89716477001754a7611d2b51b6a01a8486f484906493bc",
    "units[0].steps[1].events[3] (event \"m9\")": "93befd9f19424d5c88b8ab470dad20ec1a15bac19aba940a2ec2fe65da877ee9",
    "units[0].steps[1].events[4] (event \"m10\")": "a9e47c806f9a6d72c174f0e7837efd12b4e84000394a8786c7ec3c68cda0ed1b",
    "units[0].steps[2] (step \"mailbox-status\")": "93642e23079ca544eaeabb818bd24b097a0a0ffa11f9fbb040601e4db2d965ff",
    "units[0].steps[2].facts[0] (step \"mailbox-status\", fact \"STAT\")": "ad52de49422328129446af3edefbb5712d6d73533aac7cd98e6f3df4ab49f17c",
    "units[0].steps[2].facts[1] (step \"mailbox-status\", fact \"LIST\")": "7eee0c41005b17cac403fade12c3855039af12b95d5228f26e39d6df8ce49b54",
    "units[0].steps[2].facts[2] (step \"mailbox-status\", fact \"Folders\")": "0e26a68ef4c8d9d669d5b52b035444f19671a302f8218f9e417422622a856ff4",
    "units[0].steps[2].facts[3] (step \"mailbox-status\", fact \"IDs\")": "e9e74fca9267828b344e9a9c3cbf11f8d1726702145699d99f43dc3673f8eca0",
    "units[0].steps[2].events[0] (event \"m11\")": "8564caed1fdff157cd536dc39c621466be3a18667984df1a260a3054df9407a0",
    "units[0].steps[2].events[1] (event \"m12\")": "451b764d78a2b1d7429ebe462f12117c93d66b9dbd92210ee9233952cea20440",
    "units[0].steps[2].events[2] (event \"m13\")": "f43f7d1a5cc34ad8832065cc2d956548356ea6bb1fbbfd6fb4924850e96a8440",
    "units[0].steps[2].events[3] (event \"m14\")": "a3fda51e7c5bca72df2736ded4d97595b8155b2a9516f75d46ab19525db1f0e4",
    "units[0].steps[2].events[4] (event \"mailbox-1\")": "db2e1eb20654adae8e082bdb4f76caedfede02abd559a966f390162cbe5a63f4",
    "units[0].steps[2].events[5] (event \"mailbox-2\")": "5b3e7d222782549d48ec74c0544cc3f848d623d5994eea4ed40c83d1be720dc1",
    "units[0].steps[3] (step \"message-retrieval\")": "75246eff51616bfa6c42e6ba7c27f2c45f54cddeb3787ed58afd3458511cec6c",
    "units[0].steps[3].facts[0] (step \"message-retrieval\", fact \"Command\")": "deb547c300d3787d913b5535bc352882b2ad0c9e0bafabc36a2b0b635fcff63c",
    "units[0].steps[3].facts[1] (step \"message-retrieval\", fact \"Comes back\")": "d89fb8d933df027623e708353a136e302ac8d52d24e374ed4f9b6cac163115bd",
    "units[0].steps[3].facts[2] (step \"message-retrieval\", fact \"Saved\")": "2c8b7f33b336cc133478f4d22cfb2f6368f84658ad275d5def48b59da72cec01",
    "units[0].steps[3].facts[3] (step \"message-retrieval\", fact \"Ends with\")": "431619c917bc8d16f59777b05f27de608af165b69fa968dbb0c628b41728312b",
    "units[0].steps[3].events[0] (event \"m15\")": "d3939f785f6c7d0fa18dca8c2197330c47760753f8e58f251216891d75ec8550",
    "units[0].steps[3].events[1] (event \"m16\")": "644c6aec38ceed3ca8521b5bc4c5790aa3a2d961266d3fe632c12bd5c3c44da7",
    "units[0].steps[3].events[2] (event \"mailbox-3\")": "e9d0becbea9c05a11a97e23de18862428005cc7ac9ef50584f44f915eac31654",
    "units[0].steps[3].events[3] (event \"m17\")": "f0c6c8c99310b332fad7530f8a551b57f368a681966afa0ce6a447643684e845",
    "units[0].steps[3].events[4] (event \"m18\")": "ee9454695f05414fc48c2d4acf6dce5ff4acd6600f244f7bb3afee198c59d36e",
    "units[0].steps[3].events[5] (event \"mailbox-4\")": "291c68dbcb6207530d94c8a8c1a46f35a17240372638a1a65ec64997326559a5",
    "units[0].steps[4] (step \"delete-and-quit\")": "ceb054b5949fedf182fd22cd38d35dd5b5d1d0ac827d353619a1eb25f19d3c35",
    "units[0].steps[4].facts[0] (step \"delete-and-quit\", fact \"Mark\")": "decea938682885091a628ee0b84c8beac509c43b570dae0c249d70c4a9a4f6ca",
    "units[0].steps[4].facts[1] (step \"delete-and-quit\", fact \"Then\")": "75d6e7458f60ff856481e9e3d9bca8a320d36a961c9737658380a95860b0517f",
    "units[0].steps[4].facts[2] (step \"delete-and-quit\", fact \"Server now\")": "1f206dc606904370fd01c236f45e2908273401ede8498e2f6d9036e523e4bf9b",
    "units[0].steps[4].facts[3] (step \"delete-and-quit\", fact \"Messages are\")": "062b57f11385cf49003797be27c785e4ca1ac64df746e92f1babe7f2b8776486",
    "units[0].steps[4].events[0] (event \"m19\")": "9ddd48fc3a996580fddcef66fda55c7f056a890e05ad3e7342944b01025f4bb5",
    "units[0].steps[4].events[1] (event \"m20\")": "40c959951e312e7db45798abecf86b5e0c0f945e29c45185c1ec8a8a038f1078",
    "units[0].steps[4].events[2] (event \"mailbox-5\")": "9045fb9a609d6e524bc8804cd87505dbb26e9b5d5c7d3c7ead36245635f6f0f0",
    "units[0].steps[4].events[3] (event \"m21\")": "1c111b01411cceeeb911d8538694da1f053a003d5c70934ef2942fb18438ab2a",
    "units[0].steps[4].events[4] (event \"m22\")": "b0d2ec663e964eeb886ae0d7afea5134eacfe53cb0eefc09af5afbd307179841",
    "units[0].steps[4].events[5] (event \"mailbox-6\")": "c1c860f02c3dfdc8049db54294977ced5d140af7051ad4896d499ba4c1cc4e12",
    "units[0].steps[4].events[6] (event \"m23\")": "b6ac35bf38c859170b22d8790f63ffbec71219749c67d3feed96507ed87f2b27",
    "units[0].steps[4].events[7] (event \"m24\")": "bb980fe2424842f2321310aa4feb3243ecfdf3bdbd00babb7a55669b1b3f6413",
    "units[0].steps[4].events[8] (event \"mailbox-7\")": "bfc683383b0123228aed8a200b518a5b2c95655c4aad0fdfc9fde79ecc68756a",
    "units[0].steps[4].events[9] (event \"mailbox-8\")": "648857bdea12c73049bd5f3dd66d6e3118d6d3a480ecc1fe0b98a06013425935",
    "units[0].steps[0].deep[0] (step \"tls-connection\", Go deeper)": "02d7e55474bab152a4bc883d8acb13c89f458a996a9efb54ffbfd60024044fea",
    "units[0].steps[0].deep[1] (step \"tls-connection\", Go deeper)": "28bdfa03d0b84b863636b859411b6823511a0dc3dc5c614c6f755a931f53e157",
    "units[0].steps[1].deep[0] (step \"authentication\", Go deeper)": "246dea8a5391fe6de95fd50b061a472df7e47a5d8d648cbc2c94e51b2e811dbf",
    "units[0].steps[1].deep[1] (step \"authentication\", Go deeper)": "e7b036d766d6c6772250715993629c7529bb900f7fc79802e455af1a611c5ebf",
    "units[0].steps[1].deep[2] (step \"authentication\", Go deeper)": "6ac7646d9a283bd2845eb66c9c321e46d8831f0fdac3f274217c3499a95a43f2",
    "units[0].steps[2].deep[0] (step \"mailbox-status\", Go deeper)": "790e135af230de06fc08e49f352f40559930641e425ad1ebc22f97e418b65cae",
    "units[0].steps[2].deep[1] (step \"mailbox-status\", Go deeper)": "c8a36047ad8930709629cedb2095d13bbdb3caeac84cf07a0ffe0c586c555c91",
    "units[0].steps[2].deep[2] (step \"mailbox-status\", Go deeper)": "72c4c2eff13b3ad61525fa63f8b1908f9778e2851c26b365866a49f656bf2880",
    "units[0].steps[3].deep[0] (step \"message-retrieval\", Go deeper)": "96165925e8725686552bac5a39aa44107cd2a3b481bbf2ffec65e4906f2a7d01",
    "units[0].steps[3].deep[1] (step \"message-retrieval\", Go deeper)": "b13142c9c32d6db331f3d3431b3e1e39691d22330edf0f55b48c40680062b596",
    "units[0].steps[4].deep[0] (step \"delete-and-quit\", Go deeper)": "8cb09a2b044fd3fa29e47a9ea4acf1f5c3df376e0d43785f630fa5abeae3b5f8",
    "units[0].steps[4].deep[1] (step \"delete-and-quit\", Go deeper)": "2cdad96a5497a61343e602bd379c595342568b7b7ec3441b828b445f05172d0d",
    "units[0].steps[4].deep[2] (step \"delete-and-quit\", Go deeper)": "e1c83733a3b7c232067a73684ce6d5986c5f54feb40960cd272a2b7c321819df",
    "units[0].learn.lead[0] (\"lead-1\")": "2c9655c7146588d121118eeeefd0ab123ab4c21e042b5643e7206394c737d75c",
    "units[0].learn.terms[0] (\"term-pop3\")": "8257dc9f18a04d043e234c55ceef6254643c9066e538dbe8bc801723039864e0",
    "units[0].learn.terms[1] (\"term-status\")": "2cc5ac66b3cedd4de12ab49e37d823e5d34b3e630517bcbc263578360d223264",
    "units[0].learn.terms[2] (\"term-login\")": "8947d372b8ba64e6eaa8d7c94289a0e1fa8f5b458a94dd82245c37daf6be2e66",
    "units[0].learn.terms[3] (\"term-stat\")": "5cc93262b3edc37bdb6fc9f2f9336baf8baf6085298029290d4f2432af586550",
    "units[0].learn.terms[4] (\"term-retr\")": "f07f98c1d4995de3288aafe93b6906554b582b9ce151d009ef0386306648e99d",
    "units[0].learn.terms[5] (\"term-dele\")": "6b1e3a51e5e6be02e5810dacace03a29f3e479e16cccc9709a27f069a006badc",
    "units[0].learn.terms[6] (\"term-quit\")": "5f3816e361ddec374c080dba657c4e3e3fe5eeb17382736d906385dd0ab3bf5a",
    "units[0].learn.pattern (\"pattern\")": "ab33509e37ae8bcb9e9bdf5f98d77bfb4bcd13d4d49d02838979984a060ea006",
    "units[0].learn.why[0] (\"why-1\")": "fc55500644b016028548e3c9344de900f4577c9a000ce6106ef8a0824488adfa",
    "units[0].learn.why[1] (\"why-2\")": "b816c284210b40ad2a651e65d914b2cc19c56881e247c6390de67847f797455c",
    "units[0].learn.why[2] (\"why-3\")": "9e062c7e1f7bee5c0918c1e2c62f6c6710dfec7c784c353c622999495dd4be32",
    "units[0].learn.deep[0] (\"deep-states\", Learn's Go deeper)": "34cae60fe0ef575fd4e5bd08aa49ebaf587d4bd2126e3fcc91193b611b8d2d70",
    "units[0].learn.facts[0] (\"fact-ports\")": "1303e0c19a1b43a6ab04dbb5f9cfa173c75a57bdea8783990170bc8a241318c5",
    "units[0].learn.facts[1] (\"fact-commands\")": "7e11e21a25208476ef250c17773e84673ea9aee4f8846318b18d3f8930015529",
    "units[0].learn.facts[2] (\"fact-device\")": "3e721ae8d7b8067da7237bf6c6abaa42891e40713fe538479314ba7658b9dbb9",
    "units[0].learn.facts[3] (\"fact-sending\")": "c0c311a920af3b05104426561bead60b4a704df6ac894533e728dfd3f778e147",
    "units[0].learn.facts[4] (\"fact-defined\")": "185d3ce80b49b544ca8cbfd2e988d9c92f7c2f8879407d4111b0425e79cd6714",
    "units[0].learn.facts[5] (\"fact-connection\")": "cae271a86f3e2d77b8e3b661f706df3b3d950f31351ace1b26f033a01851b011",
    "units[0].learn.facts[6] (\"fact-tls\")": "fe0c766eb44363f172d9f5bb607821b1c5f5341240a40bf53a633244590e0865",
    "units[0].learn.facts[7] (\"fact-mailbox\")": "7fef2076451033cb86b09ae5adb733ef244b3d59e84de472c8cab59757d80fee",
    "units[0].learn.facts[8] (\"fact-retr\")": "68a5e647d5dfddd3decea6023117bae4b2e164534b4fec6b9dd1444aee78b591",
    "units[0].practice[0].options[0] (question \"phone-inbox\")": "6ec18a89721f734efb6b4cccb7a1496f1c3bcd2e7b8cfd6409af3794f6e5e07a",
    "units[0].practice[0].options[1] (question \"phone-inbox\")": "b5c718de1f79aca1f3b1f43506ef8335fc44b5e95a0577a54a2e417e7c354c9d",
    "units[0].practice[0].options[2] (question \"phone-inbox\")": "59ff62f0aabeb71ea21970a6b4f72cdad96a7fe2026c371089619e8affb5d76e",
    "units[0].practice[1].options[0] (question \"when-deleted\")": "15c4adffdcf828e496a604f48dea367920ca751b2af5aa7e358bf5ce08eb05ab",
    "units[0].practice[1].options[1] (question \"when-deleted\")": "f6178473f794d79005271a03b15b9a1655fd10d14c0bcb3db0e3eafff6de73ca",
    "units[0].practice[1].options[2] (question \"when-deleted\")": "85cca7b885890693c9d15891e6bcb71ac4b546c9459d60b94572d65a4c018bf0",
    "units[0].practice[0].prompt (question \"phone-inbox\")": "6f1f32d070d2fe2690b2998dae160cb509a0e1dd1cbb3786bb6af104306895c0",
    "units[0].practice[1].prompt (question \"when-deleted\")": "cf96011addfa9977e7ed2af9150b0b5cd9364028dfef8a816e6b6c407753354a"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: what-is-pop3

## Claims

### units[0].osi — ✅

layers: 7

- `cisa-ddos-guide` §Attack Possibilities by OSI Layer
  > Application Layer (7) … Uses the Protocols FTP, HTTP, POP3, & SMTP
- `aws-osi-model` §What are the seven layers of the OSI model?
  > email clients can communicate using POP3 (Post Office Protocol version 3) and SMTP
  > (Simple Mail Transfer Protocol).
- Note: Two independent publishers, a US government agency and a vendor. Each lists POP3 in its description of the OSI application layer, layer 7. No source met in this run put it at another OSI layer.
- Note: Currency: both are live. The CISA guide is dated October 2020 and carries no archived or superseded mark.

### units[0].steps[0].deep[0] (step "tls-connection", Go deeper) — ✅

text: POP3 uses port 110 in plain text, which can be upgraded with the STLS command, or port 995 with TLS from the start (implicit TLS).

- `rfc-1939` §3
  > Initially, the server host starts the POP3 service by listening on TCP port 110.
- `rfc-2595` §4
  > The POP3 STARTTLS extension adds the STLS command to POP3 servers.
- `rfc-8314` §3
  > If the client issues a STARTTLS command, a TLS handshake follows that can upgrade the
  > connection.
- `rfc-8314` §2
  > The term "Implicit TLS" refers to the automatic negotiation of TLS whenever a TCP
  > connection is made on a particular TCP port that is used exclusively by that server for
  > TLS connections.
- `rfc-8314` §3.1
  > When a TCP connection is established for the "pop3s" service (default port 995), a TLS
  > handshake begins immediately.
- Note: Defining standards: RFC 1939 defines POP3 on port 110, RFC 2595 defines the STLS command, and RFC 8314 defines implicit TLS for POP on port 995.
- Note: Currency: none is obsoleted. RFC 8314 replaced only section 7 of RFC 2595, not the STLS command; RFC 8997 only raises the minimum TLS version.

### units[0].steps[0].deep[1] (step "tls-connection", Go deeper) — ✅

text: Plain port 110 sends your password readably, so the mail standards tell providers to phase it out.

- `rfc-1939` §13
  > Use of the PASS command sends passwords in the clear over the network.
- `rfc-8314` §4
  > MSPs SHOULD deprecate the use of cleartext Mail Access Servers and Mail Submission
  > Servers as soon as practicable.
- `rfc-8314` §4.1
  > Access to cleartext servers should eventually be either (a) disabled or (b) limited
  > strictly for use by legacy systems that cannot be upgraded.
- Note: Defining standards: RFC 1939 defines the PASS command, and RFC 8314 sets the rules for TLS on mail access servers.
- Note: Leaves out that port 110 stays usable when it is upgraded with STLS; the claim speaks only of the plain form.
- Note: Currency: RFC 8997 updates section 4.1 of RFC 8314 only in the TLS version it names.

### units[0].steps[1].deep[0] (step "authentication", Go deeper) — ✅

text: USER and PASS send the password as it is, so they’re only safe inside TLS.

- `rfc-1939` §13
  > Use of the PASS command sends passwords in the clear over the network.
- `rfc-8314` §3.1
  > Once the TLS session is established, POP3 [RFC1939] protocol messages are exchanged as
  > TLS application data for the remainder of the TCP connection.
- `rfc-8314` §1
  > (a) discourage the use of cleartext protocols for mail access and mail submission
- Note: Defining standards: RFC 1939 defines USER and PASS, and RFC 8314 defines POP over TLS.
- Note: Leaves out other protective layers, such as a VPN, which are the rarer case.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].steps[1].deep[1] (step "authentication", Go deeper) — ✅

text: APOP and AUTH (SASL) are alternatives, and big providers often want an app password or a sign-in token (OAuth) instead.

- `rfc-1939` §4
  > Two possible mechanisms for doing this are described in this document, the USER and PASS
  > command combination and the APOP command.
- `rfc-5034` §4
  > The AUTH command initiates a SASL authentication exchange between the client and the
  > server.
- `microsoft-outlook-com-settings` §POP, IMAP, and SMTP settings for Outlook.com
  > Outlook.com requires the use of Modern Auth / OAuth2. … you may need an app password.
- `google-lsa-oauth` §What you need to do
  > OAuth allows apps to access accounts with a digital key instead of requiring a user to
  > enter their username and password.
- `google-lsa-oauth` §Transition from less secure apps to OAuth
  > You will no longer use a password for access (with the exception of app passwords).
- `google-lsa-oauth` §Timeline for transition
  > CalDAV, CardDAV, IMAP, SMTP, and POP will no longer work with legacy passwords (basic
  > authentication).
- `google-app-passwords` §Sign in with app passwords
  > An app password is a 16-digit passcode that gives a less secure app or device permission
  > to access your Google Account.
- Note: Defining standards: RFC 1939 defines APOP and RFC 5034 defines the AUTH command with SASL.
- Note: The provider half rests on two independent vendors, Microsoft and Google, each of which describes both OAuth and app passwords.
- Note: Leaves out that a token travels inside AUTH, and that Google advises against app passwords where a better sign-in exists.
- Note: Currency: neither RFC is obsoleted; the vendor pages are live, and the Google Workspace page was last updated on 2026-12-17.

### units[0].steps[1].deep[2] (step "authentication", Go deeper) — ✅

text: While you’re logged in, the server locks the mailbox so another app can’t change it at the same time.

- `rfc-1939` §4
  > the POP3 server then acquires an exclusive-access lock on the maildrop, as necessary to
  > prevent messages from being modified or removed before the session enters the UPDATE
  > state.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its mailbox lock.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].steps[2].deep[0] (step "mailbox-status", Go deeper) — ✅

text: UIDL gives each message an ID that stays the same between visits, so an app that leaves mail on the server can skip messages it already has.

- `rfc-1939` §7
  > uniquely identifies a message within a maildrop and which persists across sessions.
- `rfc-1939` §8
  > the combination of using the UIDL command and not issuing the DELE command can provide a
  > weak version of the "maildrop as semi-permanent repository" functionality
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its UIDL command.
- Note: Leaves out that UIDL is an optional command, and that two identical copies of a message may share an ID.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].steps[2].deep[1] (step "mailbox-status", Go deeper) — ✅

text: TOP fetches a message’s headers and its first few lines.

- `rfc-1939` §7
  > the POP3 server sends the headers of the message, the blank line separating the headers
  > from the body, and then the number of lines of the indicated message's body
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its TOP command.
- Note: Leaves out that the app chooses how many lines, and that TOP is optional.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].steps[2].deep[2] (step "mailbox-status", Go deeper) — ✅

text: There are no folders: POP3 only sees the inbox.

- `rfc-1939` §8
  > supporting multiple folders on the server, are not present in POP3.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its limits compared with IMAP.
- Note: Says inbox where the source has a single maildrop. Leaves out that a provider may fill that maildrop with more than the inbox, as Gmail does.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].steps[3].deep[0] (step "message-retrieval", Go deeper) — ✅

text: RETR returns the whole message, ending with a line holding a single dot, like SMTP’s DATA.

- `rfc-1939` §5
  > After the initial +OK, the POP3 server sends the message corresponding to the given
  > message-number
- `rfc-1939` §3
  > When all lines of the response have been sent, a final line is sent, consisting of a
  > termination octet (decimal code 046, ".") and a CRLF pair.
- `rfc-5321` §4.1.1.4
  > The mail data are terminated by a line containing only a period
- Note: Defining standards: RFC 1939 defines RETR and its reply, and RFC 5321 defines the DATA command.
- Note: Currency: neither is obsoleted; RFC 7504 updates RFC 5321 only in its reply codes.

### units[0].steps[3].deep[1] (step "message-retrieval", Go deeper) — ⚠️

text: Apps set to “leave a copy on the server” stop here and never delete, using UIDL to remember what they already have.

- `rfc-1939` §8
  > users and vendors of POP3 clients have discovered that the combination of using the UIDL
  > command and not issuing the DELE command can provide a weak version of the "maildrop as
  > semi-permanent repository" functionality
- `rfc-1939` §7
  > uniquely identifies a message within a maildrop and which persists across sessions.
- `google-gmail-pop` §Step 2: Change your POP settings
  > Outlook: Go to your Accounts, click Advanced Leave a copy of messages on the server.
- Note: Defining standard: RFC 1939 defines UIDL and DELE, but not what mail apps do under this setting.
- Note: Two pages read as context, not cited: Microsoft’s support article on reading POP3 mail on several computers says this same setting can be joined by automatic deletion after a set number of days, or when the item is deleted locally; Slipstick Systems says Outlook 2010 and later keep mail on the server for 14 days by default.

What is wrong: "never delete" rules out a common case. In Outlook, whose option the claim names, an account that leaves a copy on the server can also remove it after a set number of days, and a community source gives 14 days as the default. A beginner would believe the server copy stays for good. The rest of the claim (no DELE in this visit, UIDL to remember) is supported. Fixed when "never" goes, for example: stop here and leave the messages where they are, using UIDL to remember what they already have.

### units[0].steps[4].deep[0] (step "delete-and-quit", Go deeper) — ✅

text: DELE only marks a message, and RSET unmarks everything.

- `rfc-1939` §5
  > The POP3 server does not actually delete the message until the POP3 session enters the
  > UPDATE state.
- `rfc-1939` §5
  > If any messages have been marked as deleted by the POP3 server, they are unmarked.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its DELE and RSET commands.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].steps[4].deep[1] (step "delete-and-quit", Go deeper) — ✅

text: The deleting happens in POP3’s update state, after QUIT.

- `rfc-1939` §6
  > When the client issues the QUIT command from the TRANSACTION state, the POP3 session
  > enters the UPDATE state.
- `rfc-1939` §6
  > The POP3 server removes all messages marked as deleted from the maildrop and replies as
  > to the status of this operation.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its UPDATE state.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].steps[4].deep[2] (step "delete-and-quit", Go deeper) — ✅

text: That’s why POP3 suits one device and IMAP suits several.

- `microsoft-imap-pop` §What are IMAP and POP?
  > IMAP is the recommended method when you need to check your emails from several different
  > devices, such as a phone, laptop, and tablet.
- `microsoft-imap-pop` §POP
  > If you try to access your email from a different device, the messages that have been
  > previously downloaded won't be available to you.
- `google-gmail-pop` §Step 1: Make sure POP is the best way to read your emails
  > IMAP can be used across multiple devices. Emails are synced in real time.
- `google-gmail-pop` §Step 1: Make sure POP is the best way to read your emails
  > POP can only be used for a single computer.
- Note: Two independent vendors state both halves. The Microsoft page also gives the cause the claim gives.
- Note: Currency: both pages are live and describe current products.

### units[0].learn.lead[0] ("lead-1") — ✅

text: With POP3, your mail app logs in to your mailbox, downloads every message that’s waiting from the mail server, usually deletes them there, and disconnects.

- `rfc-1939` §1
  > normally, mail is downloaded and then deleted.
- `rfc-1939` §3
  > the client must identify itself to the POP3 server.
- `rfc-1939` §4
  > The client must now identify and authenticate itself to the POP3 server.
- `rfc-1733` §Distributed Electronic Mail Models
  > a client application periodically connects to a server. It downloads all the pending
  > messages to the client machine and deletes these from the server.
- `rfc-1939` §3
  > The TCP connection is then closed.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its purpose, login and closing.
- Note: RFC 1733 is an informational second source for downloading every waiting message.
- Note: Leaves out the leave-a-copy setting, which the word usually allows for.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.terms[0] ("term-pop3") — ✅

idea: The protocol that downloads mail from your mailbox on a mail server; name: POP3

- `rfc-1939` §1
  > Usually, this means that the POP3 protocol is used to allow a workstation to retrieve
  > mail that the server is holding for it.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its purpose.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.terms[1] ("term-status") — ✅

idea: The two replies: success and failure; name: +OK, -ERR

- `rfc-1939` §3
  > There are currently two status indicators: positive ("+OK") and negative ("-ERR").
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its status indicators.
- Note: Currency: RFC 2449 adds optional codes after the indicators and keeps the two indicators.

### units[0].learn.terms[2] ("term-login") — ✅

idea: The commands that log you in; name: USER, PASS

- `rfc-1939` §7
  > To authenticate using the USER and PASS command combination, the client must first issue
  > the USER command.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its USER and PASS commands.
- Note: Leaves out the other ways to log in, which the lesson gives elsewhere.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.terms[3] ("term-stat") — ✅

idea: The commands that report how many messages there are and their sizes; name: STAT, LIST

- `rfc-1939` §5
  > The positive response consists of "+OK" followed by a single space, the number of
  > messages in the maildrop, a single space, and the size of the maildrop in octets.
- `rfc-1939` §5
  > A scan listing consists of the message-number of the message, followed by a single space
  > and the exact size of the message in octets.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its STAT and LIST commands.
- Note: Does not say which command gives the total size and which gives each message’s size.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.terms[4] ("term-retr") — ✅

idea: The command that downloads one whole message: headers, text and any pictures inside it; name: RETR

- `rfc-1939` §5
  > After the initial +OK, the POP3 server sends the message corresponding to the given
  > message-number
- `rfc-1939` §1
  > Usually, this means that the POP3 protocol is used to allow a workstation to retrieve
  > mail that the server is holding for it.
- `rfc-5322` §2.1
  > A message consists of header fields (collectively called "the header section of the
  > message") followed, optionally, by a body.
- `rfc-2046` §5.1
  > one or more different sets of data are combined in a single body
- `rfc-2046` §4.2
  > A media type of "image" indicates that the body contains an image.
- Note: Defining standards: RFC 1939 defines RETR, RFC 5322 the message format, and RFC 2046 the multipart and image media types.
- Note: Leaves out pictures that a message only links to, which are not inside it.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.terms[5] ("term-dele") — ✅

idea: The command that marks a message for deletion; name: DELE

- `rfc-1939` §5
  > The POP3 server marks the message as deleted.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its DELE command.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.terms[6] ("term-quit") — ✅

idea: The command that ends the session and deletes the marked messages; name: QUIT

- `rfc-1939` §6
  > The POP3 server removes all messages marked as deleted from the maildrop and replies as
  > to the status of this operation.
- `rfc-1939` §6
  > Whether the removal was successful or not, the server then releases any exclusive-access
  > lock on the maildrop and closes the TCP connection.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its QUIT command.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.pattern ("pattern") — ✅

names: USER, PASS, STAT, RETR, DELE, QUIT; note: A POP3 visit normally goes this way. The messages end up on one device.

- `rfc-1939` §1
  > normally, mail is downloaded and then deleted.
- `rfc-1939` §3
  > When the client has … issued the QUIT command, the session enters the UPDATE state.
- `rfc-1939` §9
  > USER name valid in the AUTHORIZATION state PASS string QUIT STAT valid in the
  > TRANSACTION state LIST [msg] RETR msg DELE msg
- `microsoft-imap-pop` §POP
  > POP works by contacting your email service and downloading all of your new messages from
  > it. Once they are downloaded onto your PC or Mac, they are deleted from the email
  > service.
- `microsoft-imap-pop` §POP
  > If you try to access your email from a different device, the messages that have been
  > previously downloaded won't be available to you.
- `google-gmail-pop` §Step 1: Make sure POP is the best way to read your emails
  > POP can only be used for a single computer.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its commands and the states they belong to.
- Note: Leaves out LIST and UIDL, sign-in by AUTH, and the leave-a-copy setting.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.why[0] ("why-1") — ✅

text: POP3 asks little of the server: once a message is downloaded and deleted there, your device is where it’s stored.

- `rfc-1939` §7
  > the philosophy of this memo is to put intelligence in the part of the POP3 client and
  > not the POP3 server.
- `rfc-1939` §1
  > normally, mail is downloaded and then deleted.
- `rfc-1733` §Distributed Electronic Mail Models
  > Minimum use of server resources YES NO NO
- `rfc-1733` §Distributed Electronic Mail Models
  > It downloads all the pending messages to the client machine and deletes these from the
  > server. Thereafter, all mail processing is local to the client.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its design aim. RFC 1733 is a second, independent document that says the same of the offline model POP3 uses.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.why[1] ("why-2") — ✅

text: It was designed for computers that can’t stay connected: connect, download the mail, then read it with no internet connection.

- `rfc-1939` §1
  > it may be expensive (or impossible) to keep a personal computer interconnected to an
  > IP-style network for long amounts of time
- `rfc-1939` §1
  > To solve this problem, a node which can support an MTS entity offers a maildrop service
  > to these less endowed nodes.
- `rfc-1733` §Distributed Electronic Mail Models
  > It downloads all the pending messages to the client machine and deletes these from the
  > server. Thereafter, all mail processing is local to the client.
- `rfc-1733` §Distributed Electronic Mail Models
  > Mail processing when not online YES NO YES
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its design aim.
- Note: Leaves out the second reason the source gives, small computers without the resources to run a mail server.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.why[2] ("why-3") — ✅

text: With a phone, a laptop and a tablet, you want the same mailbox everywhere, which is what IMAP does.

- `microsoft-imap-pop` §What are IMAP and POP?
  > IMAP is the recommended method when you need to check your emails from several different
  > devices, such as a phone, laptop, and tablet.
- `google-gmail-pop` §Step 1: Make sure POP is the best way to read your emails
  > IMAP can be used across multiple devices. Emails are synced in real time.
- `rfc-9051` §Abstract
  > allows a client to access and manipulate electronic mail messages on a server.
- Note: Two independent vendors confirm it. Defining standard: RFC 9051 defines IMAP4rev2, where the mail is kept on the server.
- Note: Currency: RFC 9051 is not obsoleted or updated; both pages are live.

### units[0].learn.deep[0] ("deep-states", Learn's Go deeper) — ✅

text: A POP3 session moves through three states: authorization (you prove who you are, with USER and PASS; once you’re in, the server locks the mailbox), transaction (STAT, LIST, RETR, DELE, RSET, NOOP) and update (after QUIT, when deletions happen and the server closes the connection; if the connection drops before QUIT, nothing is deleted). Sending mail isn’t POP3’s job at all; that’s SMTP.

- `rfc-1939` §3
  > Once the client has successfully done this, the server acquires resources associated
  > with the client's maildrop, and the session enters the TRANSACTION state.
- `rfc-1939` §4
  > the POP3 server then acquires an exclusive-access lock on the maildrop
- `rfc-1939` §6
  > The POP3 server removes all messages marked as deleted from the maildrop and replies as
  > to the status of this operation.
- `rfc-1939` §6
  > closes the TCP connection.
- `rfc-1939` §6
  > If a session terminates for some reason other than a client-issued QUIT command, the
  > POP3 session does NOT enter the UPDATE state and MUST not remove any messages from the
  > maildrop.
- `rfc-1939` §9
  > STAT valid in the TRANSACTION state LIST [msg] RETR msg DELE msg NOOP RSET QUIT
- `rfc-1939` §2
  > it establishes an SMTP connection to its relay host and sends all mail to it.
- `rfc-6409` §1
  > SMTP is now also widely used as a message *submission* protocol, that is, a means for
  > Message User Agents (MUAs) to introduce new messages into the MTA routing network.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its three states. RFC 6409 is the defining standard for message submission.
- Note: Leaves out APOP and AUTH as other ways through the first state, and the optional commands.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.facts[0] ("fact-ports") — ✅

label: Ports; value: 110, 995 with TLS; a port is the number that says which program a message is for

- `rfc-1939` §3
  > Initially, the server host starts the POP3 service by listening on TCP port 110.
- `rfc-8314` §3.1
  > When a TCP connection is established for the "pop3s" service (default port 995), a TLS
  > handshake begins immediately.
- `iana-ports` §Registry
  > POP3 over TLS protocol
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows
  > between hosts.
- Note: Defining standards: RFC 1939 for port 110, RFC 8314 and the IANA registry for port 995, and RFC 9293 for what a port number does.
- Note: Currency: the live IANA registry, updated 2026-12-24, lists pop3 on 110 and pop3s on 995.

### units[0].learn.facts[1] ("fact-commands") — ✅

label: Commands; value: USER, PASS, STAT, LIST, RETR, DELE, QUIT

- `rfc-1939` §9
  > USER name valid in the AUTHORIZATION state PASS string QUIT STAT valid in the
  > TRANSACTION state LIST [msg] RETR msg DELE msg
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its command set.
- Note: Leaves out NOOP, RSET and the optional commands.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.facts[2] ("fact-device") — ✅

label: Mail ends up; value: only on the device that collected it; another device won’t find it

- `rfc-1939` §1
  > normally, mail is downloaded and then deleted.
- `rfc-1939` §6
  > The POP3 server removes all messages marked as deleted from the maildrop and replies as
  > to the status of this operation.
- `rfc-1733` §Distributed Electronic Mail Models
  > it moves mail on demand from an intermediate server (maildrop) to a single destination
  > machine.
- `microsoft-imap-pop` §POP
  > If you try to access your email from a different device, the messages that have been
  > previously downloaded won't be available to you.
- `google-gmail-pop` §Step 1: Make sure POP is the best way to read your emails
  > POP can only be used for a single computer.
- Note: Confirmed by two independent vendors and by RFC 1733; RFC 1939 is the defining standard for the deletion.
- Note: Leaves out the leave-a-copy setting, which the lesson gives in Go deeper.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.facts[3] ("fact-sending") — ✅

label: Sending; value: not POP3: that’s SMTP

- `rfc-1939` §2
  > This memo does not specify how a client host enters mail into the transport system
- `rfc-1939` §2
  > it establishes an SMTP connection to its relay host and sends all mail to it.
- `rfc-6409` §1
  > SMTP is now also widely used as a message *submission* protocol
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its scope. RFC 6409 is the defining standard for message submission.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.facts[4] ("fact-defined") — ✅

label: Defined in; value: RFC 1939, Post Office Protocol, version 3

- `rfc-1939` §1
  > The Post Office Protocol - Version 3 (POP3) is intended to permit a workstation to
  > dynamically access a maildrop on a server host in a useful fashion.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its full name. It is an Internet Standard, STD 53.
- Note: Currency: not obsoleted; updated by RFCs 1957, 2449, 6186 and 8314, none of which replaces it.

### units[0].learn.facts[5] ("fact-connection") — ✅

label: Connection; value: first a TCP connection, an agreed two-way path for data between two computers, opened by three short messages, SYN, SYN-ACK and ACK, known as the TCP handshake, and carried by IP; on port 995 TLS encrypts the connection straight away, then the server greets with +OK

- `rfc-1939` §3
  > When a client host wishes to make use of the service, it establishes a TCP connection
  > with the server host. When the connection is established, the POP3 server sends a
  > greeting.
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §3.5
  > TCP Peer A begins by sending a SYN segment … In line 3, TCP Peer B sends a SYN and
  > acknowledges the SYN it received from TCP Peer A. … At line 4, TCP Peer A responds with
  > an empty segment containing an ACK
- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections
- `rfc-9293` §2.2
  > each TCP segment sent as an Internet Protocol (IP) datagram.
- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `rfc-8314` §3.1
  > When a TCP connection is established for the "pop3s" service (default port 995), a TLS
  > handshake begins immediately. … After the server sends an +OK greeting, the server and
  > client MUST enter the AUTHORIZATION state
- Note: Defining standards: RFC 9293 defines the TCP connection and its handshake, RFC 1939 the POP3 greeting, and RFC 8314 implicit TLS for POP.
- Note: Says two computers where the source has a pair of sockets.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.facts[6] ("fact-tls") — ✅

label: TLS on port 995; value: the app’s ClientHello offers the encryption methods it can use and names the server (SNI); the server picks one and answers with its ServerHello, its certificate, which proves who it is, and Finished; the app checks the certificate’s name; then every POP3 message travels inside TLS, on the TCP connection, encrypted: readable only by the two ends

- `rfc-8314` §3.1
  > Once the TLS session is established, POP3 [RFC1939] protocol messages are exchanged as
  > TLS application data for the remainder of the TCP connection.
- `rfc-9846` §1
  > Data sent over the channel after establishment is only visible to the endpoints.
- `rfc-9846` §1
  > The server side of the channel is always authenticated
- `rfc-9846` §2
  > a list of symmetric cipher/hash pairs
- `rfc-9846` §2
  > It then responds with its own ServerHello (Section 4.2.3), which indicates the
  > negotiated connection parameters.
- `rfc-9846` §2
  > The certificate of the endpoint and any per-certificate extensions.
- `rfc-9846` §2
  > A MAC (Message Authentication Code) over the entire handshake.
- `rfc-6066` §3
  > In order to provide any of the server names, clients MAY include an extension of type
  > "server_name" in the (extended) client hello.
- `rfc-7817` §3
  > MUST check its understanding of the server identity (client's reference identifiers)
  > against the server's identity as presented in the server Certificate message
- Note: Defining standards: RFC 9846 defines TLS 1.3, RFC 6066 the server name extension, RFC 7817 the identity check for mail, and RFC 8314 implicit TLS for POP.
- Note: Leaves out EncryptedExtensions, CertificateVerify (the signature that ties the certificate to the server) and the client’s own Finished. SNI is optional in the standard and ordinary in use.
- Note: Currency: RFC 9846 replaces RFC 8446 and is current. RFC 6066 is updated by it, in how certificate status is carried, not in the server name extension.

### units[0].learn.facts[7] ("fact-mailbox") — ✅

label: The mailbox; value: one inbox, a numbered list of messages with sizes: no folders; UIDL gives each message an ID that lasts between visits

- `rfc-1939` §4
  > it assigns a message-number to each message, and notes the size of each message in
  > octets.
- `rfc-1939` §8
  > supporting multiple folders on the server, are not present in POP3.
- `rfc-1939` §7
  > uniquely identifies a message within a maildrop and which persists across sessions.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its maildrop, numbering and UIDL.
- Note: Says inbox where the source has a single maildrop.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].learn.facts[8] ("fact-retr") — ✅

label: Each message comes back; value: after +OK and its size in octets, whole, headers then text, ending with a line holding just a dot

- `rfc-1939` §5
  > S: +OK 120 octets S: <the POP3 server sends the entire message here>
- `rfc-1939` §3
  > a final line is sent, consisting of a termination octet (decimal code 046, ".") and a
  > CRLF pair.
- `rfc-5322` §2.1
  > The body is simply a sequence of characters that follows the header section
- Note: Defining standards: RFC 1939 defines the RETR reply, and RFC 5322 the message format.
- Note: The size after +OK is how the standard’s own example goes; the standard does not require it.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].practice[0].options[0] (question "phone-inbox") — ✅

text: The same messages, marked as read.; feedback: Not quite. That’s IMAP. POP3 downloaded the messages and deleted them from the server.; right: false

- `rfc-9051` §2.3.2
  > \Seen Message has been read
- `rfc-9051` §Abstract
  > allows a client to access and manipulate electronic mail messages on a server.
- `rfc-1939` §1
  > normally, mail is downloaded and then deleted.
- `rfc-1939` §6
  > The POP3 server removes all messages marked as deleted from the maildrop and replies as
  > to the status of this operation.
- Note: Defining standards: RFC 9051 defines IMAP and its read flag, and RFC 1939 defines POP3’s deletion.
- Note: Rests on the usual case, where the app deletes the mail it has downloaded.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].practice[0].options[1] (question "phone-inbox") — ✅

text: Nothing: they were downloaded and deleted from the server.; feedback: Right. They exist only on the laptop now.; right: true

- `microsoft-imap-pop` §POP
  > If you try to access your email from a different device, the messages that have been
  > previously downloaded won't be available to you.
- `rfc-1939` §1
  > normally, mail is downloaded and then deleted.
- `rfc-1939` §6
  > The POP3 server removes all messages marked as deleted from the maildrop and replies as
  > to the status of this operation.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its deletion. Microsoft’s page confirms what a second device finds.
- Note: Rests on the usual case, as above.
- Note: Currency: RFC 1939 is not obsoleted; the page is live.

### units[0].practice[0].options[2] (question "phone-inbox") — ✅

text: A copy of every message you’ve ever had.; feedback: Not quite. The server deleted them at QUIT, so there’s nothing for the phone to fetch.; right: false

- `rfc-1939` §6
  > The POP3 server removes all messages marked as deleted from the maildrop and replies as
  > to the status of this operation.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its UPDATE state.
- Note: Rests on the usual case, as above.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].practice[1].options[0] (question "when-deleted") — ✅

text: When you QUIT.; feedback: Yes. If the connection drops before QUIT, nothing is deleted.; right: true

- `rfc-1939` §6
  > The POP3 server removes all messages marked as deleted from the maildrop and replies as
  > to the status of this operation.
- `rfc-1939` §6
  > If a session terminates for some reason other than a client-issued QUIT command, the
  > POP3 session does NOT enter the UPDATE state and MUST not remove any messages from the
  > maildrop.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its UPDATE state.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].practice[1].options[1] (question "when-deleted") — ✅

text: Straight away.; feedback: Not quite. DELE only marks it. The deleting happens at QUIT, so a dropped connection loses no mail.; right: false

- `rfc-1939` §5
  > The POP3 server does not actually delete the message until the POP3 session enters the
  > UPDATE state.
- `rfc-1939` §6
  > If a session terminates for some reason other than a client-issued QUIT command, the
  > POP3 session does NOT enter the UPDATE state and MUST not remove any messages from the
  > maildrop.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its DELE command and UPDATE state.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

### units[0].practice[1].options[2] (question "when-deleted") — ✅

text: After 30 days.; feedback: Not quite. POP3 deletes marked messages at QUIT, when the session ends.; right: false

- `rfc-1939` §6
  > When the client issues the QUIT command from the TRANSACTION state, the POP3 session
  > enters the UPDATE state.
- `rfc-1939` §6
  > The POP3 server removes all messages marked as deleted from the maildrop and replies as
  > to the status of this operation.
- Note: Defining standard: RFC 1939 is the current document that defines POP3, here its UPDATE state.
- Note: A server’s own clean-up policy can remove old mail after some days, but that is not what DELE does.
- Note: Currency: the RFCs cited are not obsoleted on the RFC Editor; the updates that touch them do not change this claim.

## Traced, example and unbacked items

- `title` (unbacked) — ✅
- `units[0].name` (unbacked) — ✅
- `backing (the lesson's subtitle and summary)` (traced) — ✅
- `units[0].backing (the unit's full name and purpose)` (traced) — ✅
- `units[0].scene.backing (the scene)` (traced) — ✅
- `units[0].overview.hookBacking (the Overview hook)` (traced) — ✅
- `units[0].overview.backing (the Overview description)` (traced) — ✅
- `units[0].overview.facts[0] (Overview fact "Used for")` (traced) — ✅
- `units[0].overview.facts[1] (Overview fact "Ports")` (traced) — ✅
- `units[0].overview.facts[2] (Overview fact "Commands")` (traced) — ✅
- `units[0].overview.facts[3] (Overview fact "Mail stays on the server?")` (traced) — ✅
- `units[0].overview.facts[4] (Overview fact "This example")` (example) — ✅
- `units[0].steps[0] (step "tls-connection")` (traced) — ✅
- `units[0].steps[0].facts[0] (step "tls-connection", fact "To")` (example) — ✅
- `units[0].steps[0].facts[1] (step "tls-connection", fact "Port")` (traced) — ✅
- `units[0].steps[0].facts[2] (step "tls-connection", fact "Plain version")` (traced) — ✅
- `units[0].steps[0].facts[3] (step "tls-connection", fact "Waiting")` (example) — ✅
- `units[0].steps[0].events[0] (event "m1")` (traced) — ✅
- `units[0].steps[0].events[1] (event "m2")` (traced) — ✅
- `units[0].steps[0].events[2] (event "m3")` (traced) — ✅
- `units[0].steps[0].events[3] (event "m4")` (traced) — ✅
- `units[0].steps[0].events[4] (event "m5")` (traced) — ✅
- `units[0].steps[1] (step "authentication")` (traced) — ✅
- `units[0].steps[1].facts[0] (step "authentication", fact "Greeting")` (traced) — ✅
- `units[0].steps[1].facts[1] (step "authentication", fact "Log in")` (traced) — ✅
- `units[0].steps[1].facts[2] (step "authentication", fact "Replies")` (traced) — ✅
- `units[0].steps[1].facts[3] (step "authentication", fact "Mailbox")` (traced) — ✅
- `units[0].steps[1].events[0] (event "m6")` (traced) — ✅
- `units[0].steps[1].events[1] (event "m7")` (traced) — ✅
- `units[0].steps[1].events[2] (event "m8")` (traced) — ✅
- `units[0].steps[1].events[3] (event "m9")` (traced) — ✅
- `units[0].steps[1].events[4] (event "m10")` (traced) — ✅
- `units[0].steps[2] (step "mailbox-status")` (traced) — ✅
- `units[0].steps[2].facts[0] (step "mailbox-status", fact "STAT")` (traced) — ✅
- `units[0].steps[2].facts[1] (step "mailbox-status", fact "LIST")` (traced) — ✅
- `units[0].steps[2].facts[2] (step "mailbox-status", fact "Folders")` (traced) — ✅
- `units[0].steps[2].facts[3] (step "mailbox-status", fact "IDs")` (traced) — ✅
- `units[0].steps[2].events[0] (event "m11")` (traced) — ✅
- `units[0].steps[2].events[1] (event "m12")` (traced) — ✅
- `units[0].steps[2].events[2] (event "m13")` (traced) — ✅
- `units[0].steps[2].events[3] (event "m14")` (traced) — ✅
- `units[0].steps[2].events[4] (event "mailbox-1")` (traced) — ✅
- `units[0].steps[2].events[5] (event "mailbox-2")` (traced) — ✅
- `units[0].steps[3] (step "message-retrieval")` (traced) — ⚠️ It says RETR is short for retrieve. None of the Learn parts it traces to (`term-retr`, `fact-retr`, `lead-1`, `fact-device`, `why-2`) says what the letters stand for, so Watch adds a claim. It is not false. Fixed when the words go, or when a cited Learn part states it.
- `units[0].steps[3].facts[0] (step "message-retrieval", fact "Command")` (traced) — ✅
- `units[0].steps[3].facts[1] (step "message-retrieval", fact "Comes back")` (traced) — ✅
- `units[0].steps[3].facts[2] (step "message-retrieval", fact "Saved")` (traced) — ✅
- `units[0].steps[3].facts[3] (step "message-retrieval", fact "Ends with")` (traced) — ✅
- `units[0].steps[3].events[0] (event "m15")` (traced) — ✅
- `units[0].steps[3].events[1] (event "m16")` (traced) — ✅
- `units[0].steps[3].events[2] (event "mailbox-3")` (traced) — ✅
- `units[0].steps[3].events[3] (event "m17")` (traced) — ✅
- `units[0].steps[3].events[4] (event "m18")` (traced) — ✅
- `units[0].steps[3].events[5] (event "mailbox-4")` (traced) — ✅
- `units[0].steps[4] (step "delete-and-quit")` (traced) — ✅
- `units[0].steps[4].facts[0] (step "delete-and-quit", fact "Mark")` (traced) — ✅
- `units[0].steps[4].facts[1] (step "delete-and-quit", fact "Then")` (traced) — ✅
- `units[0].steps[4].facts[2] (step "delete-and-quit", fact "Server now")` (traced) — ✅
- `units[0].steps[4].facts[3] (step "delete-and-quit", fact "Messages are")` (traced) — ✅
- `units[0].steps[4].events[0] (event "m19")` (traced) — ✅
- `units[0].steps[4].events[1] (event "m20")` (traced) — ✅
- `units[0].steps[4].events[2] (event "mailbox-5")` (traced) — ✅
- `units[0].steps[4].events[3] (event "m21")` (traced) — ✅
- `units[0].steps[4].events[4] (event "m22")` (traced) — ✅
- `units[0].steps[4].events[5] (event "mailbox-6")` (traced) — ✅
- `units[0].steps[4].events[6] (event "m23")` (traced) — ✅
- `units[0].steps[4].events[7] (event "m24")` (traced) — ✅
- `units[0].steps[4].events[8] (event "mailbox-7")` (traced) — ✅
- `units[0].steps[4].events[9] (event "mailbox-8")` (traced) — ✅
- `units[0].practice[0].prompt (question "phone-inbox")` (unbacked) — ✅
- `units[0].practice[1].prompt (question "when-deleted")` (unbacked) — ✅

The octet counts agree: 4203 and 18325 add up to 22528, which is 22 KB. Every address and name is example data.

## Sources

The status of each RFC was read from the RFC Editor.

- `aws-osi-model`: live, describes current practice. Checked 2026-12-25.
- `cisa-ddos-guide`: live on cisa.gov, dated October 2020, no archived or superseded mark. Checked 2026-12-25.
- `google-app-passwords`: live Google Account Help page. Checked 2026-12-25.
- `google-gmail-pop`: live Gmail Help page. Checked 2026-12-25.
- `google-lsa-oauth`: live, last updated 2026-12-17. Checked 2026-12-25.
- `iana-ports`: the live registry, updated 2026-12-24. Checked 2026-12-25.
- `microsoft-imap-pop`: live Microsoft Support page. Checked 2026-12-25.
- `microsoft-outlook-com-settings`: live Microsoft Support page. Checked 2026-12-25.
- `rfc-1733`: informational, not obsoleted or updated. Checked 2026-12-25.
- `rfc-1939`: Internet Standard, not obsoleted; updated by RFCs 1957, 2449, 6186 and 8314. Checked 2026-12-25.
- `rfc-2046`: not obsoleted; updated by RFCs 2646, 3798, 5147, 6657 and 8098, which concern other media types. Checked 2026-12-25.
- `rfc-2595`: not obsoleted; updated by RFCs 4616, 7817 and 8314. Checked 2026-12-25.
- `rfc-5034`: not obsoleted or updated. Checked 2026-12-25.
- `rfc-5321`: not obsoleted; updated by RFC 7504. Checked 2026-12-25.
- `rfc-5322`: not obsoleted; updated by RFC 6854. Checked 2026-12-25.
- `rfc-6066`: not obsoleted; updated by RFCs 8446, 8449, 9325 and 9846. Checked 2026-12-25.
- `rfc-6409`: Internet Standard, not obsoleted; updated by RFC 8314. Checked 2026-12-25.
- `rfc-7817`: not obsoleted or updated. Checked 2026-12-25.
- `rfc-8314`: not obsoleted; updated by RFC 8997. Checked 2026-12-25.
- `rfc-9051`: not obsoleted or updated. Checked 2026-12-25.
- `rfc-9293`: Internet Standard, not obsoleted or updated. Checked 2026-12-25.
- `rfc-9846`: not obsoleted or updated; it obsoletes RFC 8446. Checked 2026-12-25.

## Limit overrides

None.
