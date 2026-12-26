```json fact-check
{
  "slug": "tcp-udp",
  "hash": "4490d1eb22177a4c1e1f88a419e44aed2790acfdf6a2c520decfb99729e5eb64",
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
    "units[0].overview.facts[1] (Overview fact \"Before any data\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"A lost piece\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"OSI layer\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"Defined in\")": "✅",
    "units[0].steps[0] (step \"handshake\")": "✅",
    "units[0].steps[0].facts[0] (step \"handshake\", fact \"Messages\")": "✅",
    "units[0].steps[0].facts[1] (step \"handshake\", fact \"Costs\")": "✅",
    "units[0].steps[0].facts[2] (step \"handshake\", fact \"To\")": "✅",
    "units[0].steps[0].facts[3] (step \"handshake\", fact \"From\")": "✅",
    "units[0].steps[0].events[0] (event \"s1-syn\")": "✅",
    "units[0].steps[0].events[1] (event \"s1-synack\")": "✅",
    "units[0].steps[0].events[2] (event \"s1-ack\")": "✅",
    "units[0].steps[1] (step \"tcp-loss\")": "✅",
    "units[0].steps[1].facts[0] (step \"tcp-loss\", fact \"Piece 2\")": "✅",
    "units[0].steps[1].facts[1] (step \"tcp-loss\", fact \"Piece 3\")": "✅",
    "units[0].steps[1].facts[2] (step \"tcp-loss\", fact \"The ACK covers\")": "⚠️",
    "units[0].steps[1].events[0] (event \"s2-req\")": "✅",
    "units[0].steps[1].events[1] (event \"s2-p1\")": "✅",
    "units[0].steps[1].events[2] (event \"s2-g1\")": "✅",
    "units[0].steps[1].events[3] (event \"s2-p2\")": "✅",
    "units[0].steps[1].events[4] (event \"s2-p3\")": "✅",
    "units[0].steps[1].events[5] (event \"s2-g2\")": "✅",
    "units[0].steps[1].events[6] (event \"s2-g3\")": "✅",
    "units[0].steps[1].events[7] (event \"s2-ack\")": "✅",
    "units[0].steps[2] (step \"retransmission\")": "✅",
    "units[0].steps[2].facts[0] (step \"retransmission\", fact \"Sent again\")": "✅",
    "units[0].steps[2].facts[1] (step \"retransmission\", fact \"Waited\")": "✅",
    "units[0].steps[2].facts[2] (step \"retransmission\", fact \"The browser got\")": "✅",
    "units[0].steps[2].events[0] (event \"s3-p2\")": "✅",
    "units[0].steps[2].events[1] (event \"s3-g2\")": "✅",
    "units[0].steps[2].events[2] (event \"s3-g3\")": "✅",
    "units[0].steps[2].events[3] (event \"s3-ack\")": "✅",
    "units[0].steps[3] (step \"udp-send\")": "✅",
    "units[0].steps[3].facts[0] (step \"udp-send\", fact \"Handshake\")": "✅",
    "units[0].steps[3].facts[1] (step \"udp-send\", fact \"Each packet\")": "✅",
    "units[0].steps[3].facts[2] (step \"udp-send\", fact \"Header\")": "✅",
    "units[0].steps[3].facts[3] (step \"udp-send\", fact \"To\")": "✅",
    "units[0].steps[3].events[0] (event \"s4-v1\")": "✅",
    "units[0].steps[3].events[1] (event \"s4-s1\")": "✅",
    "units[0].steps[3].events[2] (event \"s4-g1\")": "✅",
    "units[0].steps[4] (step \"udp-loss\")": "✅",
    "units[0].steps[4].facts[0] (step \"udp-loss\", fact \"Sam’s packet 2\")": "✅",
    "units[0].steps[4].facts[1] (step \"udp-loss\", fact \"Packet 3\")": "✅",
    "units[0].steps[4].facts[2] (step \"udp-loss\", fact \"Who copes\")": "✅",
    "units[0].steps[4].events[0] (event \"s5-s2\")": "✅",
    "units[0].steps[4].events[1] (event \"s5-g2\")": "✅",
    "units[0].steps[4].events[2] (event \"s5-s3\")": "✅",
    "units[0].steps[4].events[3] (event \"s5-g3\")": "✅",
    "units[0].steps[0].deep[0] (step \"handshake\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"tcp-loss\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"retransmission\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"udp-send\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"udp-loss\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-connection\")": "✅",
    "units[0].learn.terms[1] (\"term-handshake\")": "✅",
    "units[0].learn.terms[2] (\"term-ack\")": "✅",
    "units[0].learn.terms[3] (\"term-retransmission\")": "✅",
    "units[0].learn.terms[4] (\"term-flow-control\")": "✅",
    "units[0].learn.terms[5] (\"term-connectionless\")": "✅",
    "units[0].learn.terms[6] (\"term-datagram\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "⚠️",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-quic\", Learn's Go deeper)": "⚠️",
    "units[0].learn.deep[1] (\"deep-dns\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-messages\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-defined\")": "✅",
    "units[0].learn.facts[1] (\"fact-osi\")": "✅",
    "units[0].learn.facts[2] (\"fact-two\")": "✅",
    "units[0].learn.facts[3] (\"fact-tcp-gives\")": "✅",
    "units[0].learn.facts[4] (\"fact-udp-gives\")": "✅",
    "units[0].learn.facts[5] (\"fact-setup\")": "✅",
    "units[0].learn.facts[6] (\"fact-loss\")": "✅",
    "units[0].learn.facts[7] (\"fact-resend\")": "✅",
    "units[0].learn.facts[8] (\"fact-hold\")": "✅",
    "units[0].learn.facts[9] (\"fact-lost\")": "✅",
    "units[0].learn.facts[10] (\"fact-fail\")": "✅",
    "units[0].learn.facts[11] (\"fact-used\")": "⚠️",
    "units[0].learn.facts[12] (\"fact-headers\")": "✅",
    "units[0].learn.facts[13] (\"fact-ports\")": "✅",
    "units[0].learn.facts[14] (\"fact-stands-for\")": "✅",
    "units[0].practice[0].options[0] (question \"drop-both\")": "✅",
    "units[0].practice[0].options[1] (question \"drop-both\")": "✅",
    "units[0].practice[0].options[2] (question \"drop-both\")": "✅",
    "units[0].practice[1].options[0] (question \"which-call\")": "✅",
    "units[0].practice[1].options[1] (question \"which-call\")": "✅",
    "units[0].practice[2].options[0] (question \"promise\")": "✅",
    "units[0].practice[2].options[1] (question \"promise\")": "✅",
    "units[0].practice[0].prompt (question \"drop-both\")": "✅",
    "units[0].practice[1].prompt (question \"which-call\")": "✅",
    "units[0].practice[2].prompt (question \"promise\")": "✅"
  },
  "sources": [
    {
      "id": "cloudflare-network-layers",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "itu-g114",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-lb",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-teams-network",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-winsock-errors",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-winsock-socket",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "nist-sp800-41r1",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "nist-sp800-77r1",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "openbsd-man-socket",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1035",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1122",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2914",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-3550",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5321",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5681",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-6298",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7413",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7567",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-768",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7766",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8085",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8834",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8836",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8985",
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
      "id": "rfc-959",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 213,
    "digest": "2481afd51aa055d0c7265184626873207a3ed2be4a8ce3d5b80f392bf617846f",
    "files": {
      "cloudflare-network-layers": "048e93c675a2e21e33c7a1f514a1a4f53ad46c4f794873f523afac3f9bb123ee",
      "microsoft-azure-lb": "cd3485f274862fda476b437ee24e3e70b67b148ce5624b01d2da6ab148b4264a",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-5681": "a2d99a2421d5c57b248394f26ba44fc364aa546680fbf10ff0aa7034dad8b87d",
      "rfc-6298": "f3a6d937c0a7653bd431fdbbdcd7920f4e9d9cdb6134fa9db7a74b90d215edf6",
      "microsoft-winsock-socket": "708e33f57b1766b407739f43d420bc8c81dd61d18f17115e91c7dd6329f3073b",
      "rfc-768": "7dc8880e1ecef9c3f9da0db4b876a16e96bfa4f0953cc9d977d414f8f680c2f0",
      "rfc-8085": "9fc8fa172098ef296040c6e3708d56ff5941fdeda3faf4071c58c68059629f3c",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "openbsd-man-socket": "5f584eaddacb2b1a9d87335498944fc7cfa96f4fbe241c0ca1fdd17d23a25a6b",
      "nist-sp800-77r1": "2343fd37c8cf23a8bfb594b481a867298f4177adf3146228bd365d2b9affe30e",
      "rfc-7413": "ea094553d58f53df919071b597d3dd0ac1ab512e297271a89463101f8bf6eb16",
      "nist-sp800-41r1": "3e8d6457bc4c7af73b417e71003f13c1ce1a3b38be3ab1eea9c4ad143f0cdfc6",
      "rfc-9112": "e4f426bac6206b67fdf9e0da826154f70588db2133a0a86b15cde4ff725d8937",
      "rfc-5321": "7d560eddff1b213c17d4e1e5f95005728b2f05bc2b3947f0fcc91717c6707634",
      "rfc-959": "e2eb01566e64c12ed75a0c4bd02231e62f91eebb86f596abc40999d5e8bc5a91",
      "itu-g114": "f7d4ae1fa6cc519010cb24985c52de6684de079a0ee7b2e7e4d576ab960c9c62",
      "rfc-8836": "b124b69c5f067cabac4beac23c55dc1cae15be94b802a66f1649db64b01056a6",
      "rfc-3550": "4c210e9434b5b4c029e8536ad8991f3709bc3cbfa0999e951bcb4c2143c539e8",
      "microsoft-teams-network": "fc81220ca3ccd7982a796cb423c251e2a531875c8494dc3d42b7e915fa1c8084",
      "rfc-8834": "8bc95ea7e25f350adb265457b4c700357a47285b8d2931654b72db8cbc78b630",
      "rfc-9000": "f88aae47f8b18e102024916e975e919201d8dde689cba79b01079eaedd402e22",
      "rfc-9114": "6b84555c88eeebcf5d2b2e1d9d7b58630abc97ab877b2cf62dee4cd635db34e4",
      "rfc-1035": "d14ae809fc9b41bbcae26bb38c937c9515808b944f3252b00de9fe0e95f4fdfb",
      "rfc-7766": "9fbf70d43e5c423c2464eafd724ef164490b4d8e341e5d9b5fe1023402bb404f",
      "rfc-7567": "7bf81566611e1d8c8c917d9fa3c8771f50555514a1b9d8320df8428b70f6a621",
      "rfc-2914": "9fcf305067fd0075887028e8975bb8f6b1e451d1e9ba474d7e840c6dec2ddd38",
      "rfc-8985": "5b947b1dad18d60ed4550e36e0f474d1678412a413b4664feb5d1428e27d7c5f",
      "microsoft-winsock-errors": "05ed3c409d63390165ee2b85ce929c4795780a99cbd7f32d183d767e09262d1a",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a"
    }
  },
  "items": {
    "title": "0260e252347a6f0ab0e3b36c6e19f5ce10bb66ee57fce12c09b2c191106dd082",
    "units[0].name": "4f2517e84cffd0225f1cca9af2b0ab8b103e49d076c7d71377f504e3354414f6",
    "units[0].osi": "67a9474ff9c7da33e6e84ef272bb21c077c2e15f8beeac6d6a185202305c786f",
    "backing (the lesson's subtitle and summary)": "272e3b3f1b47654fe79e9b082248eabee3bed57339937a33d3691ec2f0b37429",
    "units[0].backing (the unit's full name and purpose)": "ee93906a44fc74f1fb06c01ac9e4965ae7aefdbaa2f4f93bdc95bfd3b56fec18",
    "units[0].scene.backing (the scene)": "f160a91fd2fcb8b1febac11f40dfc371d63b9f9c23b7f33be870e0bdfc732e23",
    "units[0].overview.hookBacking (the Overview hook)": "3c7b951340fe70990c67a6fbab5969edc052c3c0d0a3d3fdfdd34aa008c5e8f1",
    "units[0].overview.backing (the Overview description)": "594101e1691167fe0904d31df6fb4f5bd82dc7b75abc9898c80be707ca21df25",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "cccfb23a9b40ea292a3dfa05ffa5d6cd9436eb478b89d2184bc7ec81dfc98370",
    "units[0].overview.facts[1] (Overview fact \"Before any data\")": "f9663687bbf8a07f94b792cea7c08779e901c95fc7deb5498ede3fa594f598bb",
    "units[0].overview.facts[2] (Overview fact \"A lost piece\")": "a7812a87b1d2e2b364ced061c36e6853873b27006dbdb2d8979a03167e344d6a",
    "units[0].overview.facts[3] (Overview fact \"OSI layer\")": "3f861a6d8711476da134030d36d622d02514a6d182d7f8ea9887bb332775704e",
    "units[0].overview.facts[4] (Overview fact \"Defined in\")": "92c5a9996e29841d410a1e7d092d87e3c7ff46ed8a5c149dc0015fdf2db51760",
    "units[0].steps[0] (step \"handshake\")": "ff832f68b0a5b59f8d0bc64c92df18394c43790253c2f326bda02a62e545c2f8",
    "units[0].steps[0].facts[0] (step \"handshake\", fact \"Messages\")": "21f91cb4dbd93e8e98ea9db7e161309e50369fc6aa9c137dcf54dedf482139a9",
    "units[0].steps[0].facts[1] (step \"handshake\", fact \"Costs\")": "bb38fc5e2b8d8c9427cb22b0ad7ca59d4f303d4ced1cb94380ca874c3a008296",
    "units[0].steps[0].facts[2] (step \"handshake\", fact \"To\")": "eddc30e00674b085589b3c0b23b20af8b679e702914e4d4c69c97cce3a51724c",
    "units[0].steps[0].facts[3] (step \"handshake\", fact \"From\")": "6f1c1e6472f5da26085f44fd25eebdc0fdc5babe5bb8c959737222b21c1cf4af",
    "units[0].steps[0].events[0] (event \"s1-syn\")": "2f25faf984bfef127371271d7a61a22d127b9d5b09ab359742765a4fe67bb6c7",
    "units[0].steps[0].events[1] (event \"s1-synack\")": "6d0d0dad071167c3a3401c4914f2a49d3c1a3d3ffcb88149fbce0c5f2ae835cd",
    "units[0].steps[0].events[2] (event \"s1-ack\")": "733ae0286d52cc986044d8b6dd0f9d7c31ef5d77e3653866472145362c49092e",
    "units[0].steps[1] (step \"tcp-loss\")": "9786f9515d847cd0c8739b40dafefe73b1b66856809b45b9e8c9cbc36a23c6f0",
    "units[0].steps[1].facts[0] (step \"tcp-loss\", fact \"Piece 2\")": "155433623e1ed673f88c6e2b96c33c25ccfaff84efe7108d6e5aff42380f5b20",
    "units[0].steps[1].facts[1] (step \"tcp-loss\", fact \"Piece 3\")": "1a57ae50499d7144685c0203d44849ac64eb25b6917c1c11b575f62620b7511a",
    "units[0].steps[1].facts[2] (step \"tcp-loss\", fact \"The ACK covers\")": "2ef99c75122f364ae624c235fff8a8ed63a53a56550e6dcfb60b458b12a0b513",
    "units[0].steps[1].events[0] (event \"s2-req\")": "b52591515e853a934d748f15c2076b31ae3c8f5808c778653d3ce7949c86506c",
    "units[0].steps[1].events[1] (event \"s2-p1\")": "ce46d3eb164949ca67269db9e90d2663b43cc77fe4fb79bf8adf9a3fed66f392",
    "units[0].steps[1].events[2] (event \"s2-g1\")": "f99f16dd1230eb99405b39ec6d181ad4e6fa52b7b511986439cd09ff584f8a0e",
    "units[0].steps[1].events[3] (event \"s2-p2\")": "5ae89458fadd286688ef251c0fd35b72afc563b77015733ba4d03c88bab60113",
    "units[0].steps[1].events[4] (event \"s2-p3\")": "fe10b01cf0876331b59e9ebb06cafbc2a51a6a4bf7eb09de1ffece90e33b7d88",
    "units[0].steps[1].events[5] (event \"s2-g2\")": "fad040164f2c10f7c62cf251c6e6251cf0143e27542fc3901b4db97dcdcacc1d",
    "units[0].steps[1].events[6] (event \"s2-g3\")": "9d756e4196cbe40c4ae9427df584dc5d50a314e1a124715dab6f75bb125abcf1",
    "units[0].steps[1].events[7] (event \"s2-ack\")": "1778c7e411ae0bd50ba6498ea2898404b84af50c793f70d786c7f76c955f2195",
    "units[0].steps[2] (step \"retransmission\")": "ccf7893ae996c26fc8a6712d16cf3cea9574323573709799e7e8bb521a69f189",
    "units[0].steps[2].facts[0] (step \"retransmission\", fact \"Sent again\")": "614c76982d9be499482bcd25e2ba1133d4859cbb68ff9045c556daae88c4b208",
    "units[0].steps[2].facts[1] (step \"retransmission\", fact \"Waited\")": "1123948630b098ed26f1041ba25e232d1cfcf1e669ae4749c224539d80eece14",
    "units[0].steps[2].facts[2] (step \"retransmission\", fact \"The browser got\")": "7e27cfbb9ba0258d9e105444c1faf404d1554f77cfbb3d915ad918d323c91077",
    "units[0].steps[2].events[0] (event \"s3-p2\")": "ebe8dbfeea1aa5f71ed95d1e21cb3f188b28decda50308457349702342868b33",
    "units[0].steps[2].events[1] (event \"s3-g2\")": "587ec94d28601b6bfb6dedbc3b0f0db67c64e8d68dd7c951b9d08d869b3babc6",
    "units[0].steps[2].events[2] (event \"s3-g3\")": "6ae2b9644c6a7a95a1c143d08e609df3642d975a4522819e360a09c862043f07",
    "units[0].steps[2].events[3] (event \"s3-ack\")": "8b6476ee683cead3dd175447b7f68c34747f6b694494732c95ce96b080fbbed3",
    "units[0].steps[3] (step \"udp-send\")": "2eefb0b5db63f3b70906afb1148fada3e16dfe608bff3ff1fc4d16df6afa6667",
    "units[0].steps[3].facts[0] (step \"udp-send\", fact \"Handshake\")": "15a0cbefe8fb53b80235d6f6851aa9f80e99a6bcee980fa55aa22b4f186cd0e2",
    "units[0].steps[3].facts[1] (step \"udp-send\", fact \"Each packet\")": "82a29d6db711daaee9c904f647ad979d0fd2bb996f2b8de2b4f5bc42b7cd1a75",
    "units[0].steps[3].facts[2] (step \"udp-send\", fact \"Header\")": "5bd7ee68bf109c678547210ca3e04cfb28c6039ccfb9fabad4804100f0ffe14e",
    "units[0].steps[3].facts[3] (step \"udp-send\", fact \"To\")": "ef6d2d0147e34aa6dfd4d5a037e379e7f87115a2dfb1730ba8cecdde9e265d75",
    "units[0].steps[3].events[0] (event \"s4-v1\")": "4a18aa607626485a28c389ad02ab9654d26d94ffed5055cd11a0d94029849bd9",
    "units[0].steps[3].events[1] (event \"s4-s1\")": "174182c370a111c6addf3cc52839c3d627883dae16dfc8572a8ccb84db42da79",
    "units[0].steps[3].events[2] (event \"s4-g1\")": "0c3bb72f56718485cd529bbf2af335bd247241eebee3bd673efbb38d01760ace",
    "units[0].steps[4] (step \"udp-loss\")": "d21ef468d82d5d700f0ce6dbf7599e02aa5e96bfa91c2344c8dc7b100ac878b0",
    "units[0].steps[4].facts[0] (step \"udp-loss\", fact \"Sam’s packet 2\")": "8afc5dcf2c3cf4dfe76eb99da6e22bd2096c8a5153cb22e8082105bc10e1e503",
    "units[0].steps[4].facts[1] (step \"udp-loss\", fact \"Packet 3\")": "9c446b0f131337bb606beaedf12d222038ae0ea711da84b66cffcc9b1919ef53",
    "units[0].steps[4].facts[2] (step \"udp-loss\", fact \"Who copes\")": "c8cd472469362fe7957e39d8f88136785fcb6ceb5023c37565b8da1721be0e67",
    "units[0].steps[4].events[0] (event \"s5-s2\")": "e3ca742efa81ade8f628e62d41c19955213b2a49539dc4ad5085c838e77b9788",
    "units[0].steps[4].events[1] (event \"s5-g2\")": "77c773c90904f3f9437105d591f6e0d9f67e57b138736236ebe14ed2859722e3",
    "units[0].steps[4].events[2] (event \"s5-s3\")": "16f9f4c1e2359085a9048bd1b3fd8a2b3b589eebe0d16cec5e81d385c45ffae6",
    "units[0].steps[4].events[3] (event \"s5-g3\")": "b523d2fb4d422b37d67beca67a4e4cd110cc32948a7b3aa4af2ad18232c31587",
    "units[0].steps[0].deep[0] (step \"handshake\", Go deeper)": "e7fa4b79e776a1b831dd365564f560d3dae4e9efdb3c436832a2fcee7380ef22",
    "units[0].steps[1].deep[0] (step \"tcp-loss\", Go deeper)": "10f48f6e59f5f316dfb4566b4d0d86bf43ff1ba89803aa92feb71e9cd5e18b5c",
    "units[0].steps[2].deep[0] (step \"retransmission\", Go deeper)": "d495bc379c2f0896c7d0583aa4b9f795bb7879d476316b3863e3a6bac8de0340",
    "units[0].steps[3].deep[0] (step \"udp-send\", Go deeper)": "5c162253f0a911a3b1915abac7a70ddf064416c277a5574f3eb916633cb35d81",
    "units[0].steps[4].deep[0] (step \"udp-loss\", Go deeper)": "ba7d12238dfa1d29e116bc0bdf789e7e183e34539d43944a8e1b73c176f5365c",
    "units[0].learn.lead[0] (\"lead-1\")": "0b000e8928a63c60c77520b3514d4a32ee7bc81af1a0eee7fe0987481a33a07b",
    "units[0].learn.terms[0] (\"term-connection\")": "bf2202543fccc1aefda6f27f9e3a8295ad474aeb4be6c1e5ff8ec5ea29ba6057",
    "units[0].learn.terms[1] (\"term-handshake\")": "eec2b7f43a2b8d97f78dac3bbbddee1b3932eca82180bdc36adbf3f05f413043",
    "units[0].learn.terms[2] (\"term-ack\")": "c614e8623bf6b72d64daf743165e4af5f38bc5f9f3bb4d2b799c412a65091b38",
    "units[0].learn.terms[3] (\"term-retransmission\")": "245236c87a2dad850cb538ca16eef27dff2742c3ddb7ce5f0fc9ed254ba9a72f",
    "units[0].learn.terms[4] (\"term-flow-control\")": "2731f20bc34c9ac0e82e0d76e4176c4393e531a8524eaa8899fad8d3a1e09621",
    "units[0].learn.terms[5] (\"term-connectionless\")": "48b646c0564d3ffb20b047c84aed763843624d7a02961d3667941a6aec5a4bc1",
    "units[0].learn.terms[6] (\"term-datagram\")": "459ab2e052cc402cd6bf1bd0323414bfc20fb48d5ecad451fd2d159a6606306f",
    "units[0].learn.pattern (\"pattern\")": "216445d73030926d6d090a657dfa2f56693f0a4758a7f59804a69524cc08c56a",
    "units[0].learn.why[0] (\"why-1\")": "dc7a90a075a91f7478da2e28e3aa8db8042da2dc37c74560197bb6302e804ff1",
    "units[0].learn.why[1] (\"why-2\")": "d199a65f9a25442a9ee9760b97ff9b424b4dd43f345fb3b7eea4d05031e9241c",
    "units[0].learn.deep[0] (\"deep-quic\", Learn's Go deeper)": "02dea95e412e9636821c0738d21a9be44d7aaaab698556262cf4e67bd64b70e0",
    "units[0].learn.deep[1] (\"deep-dns\", Learn's Go deeper)": "38298cbb7715da36b42fb5fc5bd96ead317f2dab22419eb45aa1300521247127",
    "units[0].learn.deep[2] (\"deep-messages\", Learn's Go deeper)": "699c8279ec2dbb54edf6690e79449201c67727293c8bd2234ab90907575dced6",
    "units[0].learn.facts[0] (\"fact-defined\")": "1747bf649e7ff2094a66447b0a0cb9ce05f9a42ff618cf7d7aceb85b0f4bfe1f",
    "units[0].learn.facts[1] (\"fact-osi\")": "f9bb668d0b1b8b1f68c978d99d04efa06475bc014a81886d43dea17b2b41f1e8",
    "units[0].learn.facts[2] (\"fact-two\")": "e208de24190aa2bafdb842d685f4162c537d5ba9b149bfab1cf4a9e3b3fb99ae",
    "units[0].learn.facts[3] (\"fact-tcp-gives\")": "70b9510bf9130024f4f72559f9fce148d57f5c795c54696f8deb7c41bf64403d",
    "units[0].learn.facts[4] (\"fact-udp-gives\")": "5f48b74704aac3d31d4c6d7bf2164dac38aa47b9368d46739d0956a65b630537",
    "units[0].learn.facts[5] (\"fact-setup\")": "85da61af87e4f6c693aefd02b762f0d0781abfe6590a45f8ed0e833b3beeb3d5",
    "units[0].learn.facts[6] (\"fact-loss\")": "3df88e2c83d0b33b2f8d8833ded2bb4597c2725e5dc0ef61c400b0b622ab11a5",
    "units[0].learn.facts[7] (\"fact-resend\")": "55d0a5136c470c6ec4a61b48692398539419b6dea77b4da2c358233194bb6539",
    "units[0].learn.facts[8] (\"fact-hold\")": "e7f58b0b1509c9f3846c6b47e83c8b387f74c577432d52b344b2d8f54b66c078",
    "units[0].learn.facts[9] (\"fact-lost\")": "919f17944b018948e105eb1ff3418f4d8cfff150433e78f978dfe9a64b62a71c",
    "units[0].learn.facts[10] (\"fact-fail\")": "debea40dece72eae52c5ed8a57a68d55038688c1dc6c65b6e2d6eca00a531909",
    "units[0].learn.facts[11] (\"fact-used\")": "63784b95e8cf1addba1894675402409530b393838d11727b5727f514c3afbf83",
    "units[0].learn.facts[12] (\"fact-headers\")": "6cb51d4efcc2e74aadad4b20539a2def8d7598e8908c2424e96a10599d42fb15",
    "units[0].learn.facts[13] (\"fact-ports\")": "c0f07e0cc5b58a4de8b3953bec3b031cc88330a68fc83d59c77cc512ae60ef5b",
    "units[0].learn.facts[14] (\"fact-stands-for\")": "0db237e7c92bf1b7460b1afb1c98949305d7c3b9b87a89e44ef990c7d2ea25ec",
    "units[0].practice[0].options[0] (question \"drop-both\")": "895bcaa9c21de18b8d7e670996c14438d28f5885a493f0f1dd86a8739191f4b9",
    "units[0].practice[0].options[1] (question \"drop-both\")": "de813d13dc06c71204e4e4cd406c32ae75cb38742deaa794e590356a55a3cbf5",
    "units[0].practice[0].options[2] (question \"drop-both\")": "1b3e5a428997b0669e51d5a5ec49df7c0bc616ccceffdd21f2eb337d516d6a12",
    "units[0].practice[1].options[0] (question \"which-call\")": "79632172e15b55c828976a31fb6dd347dd12cec93aa314575d9a08771c371af2",
    "units[0].practice[1].options[1] (question \"which-call\")": "bbb5394ed2bad3d7f73dddc72c6584b48319a1ffaa9a8c05ab4bd39a505acf1f",
    "units[0].practice[2].options[0] (question \"promise\")": "6a47b00e2dbc5cd7baf103c7b7ac1bb16ad284c7fe805cd0efe3070ddc488414",
    "units[0].practice[2].options[1] (question \"promise\")": "be2bb40f086b2920cc9c6ba7995d89b0498ebd849be9493edd2ddf5ac4109183",
    "units[0].practice[0].prompt (question \"drop-both\")": "a88800b9ca3ef0de0de5d3498549cef95c66c3edd7474bdb0623a15d2ef1c5ac",
    "units[0].practice[1].prompt (question \"which-call\")": "1eaac6b15c96db6ec17b49a2ef340eda076325f570d44813555bc83687439243",
    "units[0].practice[2].prompt (question \"promise\")": "a445425ad320a564f4619e98278c34b90318b7c26a1b04f47a727376af6f799f"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: tcp-udp

## Claims

### units[0].osi — ✅

Text: layers: 4

- `cloudflare-network-layers` §Network Layers
  > 4 Transport layer TCP/UDP
- `microsoft-azure-lb` §Introduction
  > Use Azure Load Balancer when you need to distribute Layer 4 TCP or UDP traffic across VMs or
  > virtual machine scale sets.
- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > Azure Load Balancer operates at layer 4 of the Open Systems Interconnection (OSI) model.
- Note: Cloudflare's OSI table lists TCP and UDP in its layer 4 row, and Microsoft calls TCP and UDP traffic layer 4 of the OSI model. Two independent vendors, one same layer.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].steps[0].deep[0] (step "handshake", Go deeper) — ✅

Text: text: SYN means synchronize: each side tells the other the number its bytes start from, and the other acknowledges it.

- `rfc-9293` §3.4.1
  > This is done in an exchange of connection-establishing segments carrying a control bit
  > called "SYN" (for synchronize) and the initial sequence numbers.
- `rfc-9293` §3.4.1
  > The synchronization requires each side to send its own initial sequence number and to
  > receive a confirmation of it in acknowledgment from the remote TCP peer.
- `rfc-9293` §3.5
  > In line 2 of Figure 6, TCP Peer A begins by sending a SYN segment indicating that it will
  > use sequence numbers starting with sequence number 100. In line 3, TCP Peer B sends a SYN
  > and acknowledges the SYN it received from TCP Peer A.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Strictly the SYN takes the first number and the data starts one after it; the claim leaves that out.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].steps[1].deep[0] (step "tcp-loss", Go deeper) — ✅

Text: text: An ACK names the next byte the laptop expects. While piece 2 is missing, every ACK names the same byte, which tells the server a piece is missing.

- `rfc-9293` §3.4
  > The acknowledgment mechanism employed is cumulative so that an acknowledgment of sequence
  > number X indicates that all octets up to but not including X have been received.
- `rfc-5681` §3.2
  > The purpose of this ACK is to inform the sender that a segment was received out-of-order and
  > which sequence number is expected.
- `rfc-5681` §3.2
  > In this case, all segments after the dropped segment will trigger duplicate ACKs until the
  > loss is repaired.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: RFC 5681 defines the duplicate-ACK behaviour and fast retransmit. RFC 9438 (CUBIC) updates it on sending rate only.
- Note: The claim leaves out that reordering can also cause repeated ACKs, and that a sender usually waits for several of them.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].steps[2].deep[0] (step "retransmission", Go deeper) — ✅

Text: text: If no ACK came back at all, the server’s timer would run out and it would send the piece again anyway. And if the other end never answered, TCP would give up after a while and tell the app the connection failed.

- `rfc-6298` §5
  > When the retransmission timer expires, do the following: (5.4) Retransmit the earliest
  > segment that has not been acknowledged by the TCP receiver.
- `rfc-9293` §3.8.3
  > When the number of transmissions of the same segment reaches a threshold R2 greater than R1,
  > close the connection.
- `rfc-9293` §3.8.3
  > TCP implementations SHOULD inform the application of the delivery problem
- `microsoft-winsock-socket` §Remarks
  > If data for which the peer protocol has buffer space cannot be successfully transmitted
  > within a reasonable length of time, the connection is considered broken and subsequent calls
  > will fail with the error code set to
- Note: RFC 6298 defines TCP's retransmission timer; RFC 9293 defines how TCP handles a connection failure.
- Note: The Microsoft sentence ends by naming the time-out error code.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].steps[3].deep[0] (step "udp-send", Go deeper) — ✅

Text: text: UDP’s header is four 2-byte fields: source port, destination port, length and checksum. There’s no sequence number, no ACK and no window.

- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port of the sending
  > process, and may be assumed to be the port to which a reply should be addressed in the
  > absence of any other information.
- `rfc-768` §Fields
  > Destination Port has a meaning within the context of a particular internet destination
  > address.
- `rfc-768` §Fields
  > Length is the length in octets of this user datagram including this header and the data.
  > (This means the minimum value of the length is eight.)
- `rfc-768` §Fields
  > Checksum is the 16-bit one's complement of the one's complement sum of a pseudo header of
  > information from the IP header, the UDP header, and the data
- `rfc-9293` §3.1
  > The sequence number of the first data octet in this segment (except when the SYN flag is
  > set).
- `rfc-9293` §3.1
  > If the ACK control bit is set, this field contains the value of the next sequence number the
  > sender of the segment is expecting to receive.
- `rfc-9293` §3.1
  > The number of data octets beginning with the one indicated in the acknowledgment field that
  > the sender of this segment is willing to accept.
- Note: RFC 768 is the current defining document for UDP: its service and its header fields.
- Note: The header diagram just above the cited section shows the same four fields, 16 bits each. RFC 9868 adds options after the user data and leaves these four fields as they are.
- Note: RFC 9293 defines the sequence, acknowledgement and window fields that UDP's header lacks.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].steps[4].deep[0] (step "udp-loss", Go deeper) — ✅

Text: text: UDP also has no congestion control, so it is up to the app to keep from overloading the network.

- `rfc-8085` §1
  > Because UDP itself provides no congestion control mechanisms, it is up to the applications
  > that use UDP for Internet communication to employ suitable mechanisms to prevent congestion
  > collapse and establish a degree of fairness.
- `rfc-1122` §4.1.1
  > Therefore, an application program running over UDP must deal directly with end-to-end
  > communication problems that a connection-oriented protocol would have handled -- e.g.,
  > retransmission for reliable delivery, packetization and reassembly, flow control, congestion
  > avoidance, etc., when these are required.
- Note: Two independent RFCs state it. RFC 9293 replaces RFC 1122's TCP parts only, not its UDP section; RFC 8899 updates RFC 8085 on packet size only.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: text: TCP and UDP both carry an app’s data from port to port. TCP sets up a connection, numbers the bytes and sends again whatever is lost, so the app gets every byte in order, or is told that the connection failed. UDP just sends each message on its own: no setup, no resending.

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows
  > between hosts.
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port of the sending
  > process, and may be assumed to be the port to which a reply should be addressed in the
  > absence of any other information.
- `rfc-768` §Fields
  > Destination Port has a meaning within the context of a particular internet destination
  > address.
- `rfc-9293` §2.2
  > TCP is connection oriented, though it does not inherently include a liveness detection
  > capability.
- `rfc-9293` §3.4
  > A fundamental notion in the design is that every octet of data sent over a TCP connection
  > has a sequence number. Since every octet is sequenced, each of them can be acknowledged.
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion,
  > TCP uses retransmission to ensure delivery of every segment.
- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §3.8.3
  > When the number of transmissions of the same segment reaches a threshold R2 greater than R1,
  > close the connection.
- `rfc-9293` §3.8.3
  > TCP implementations SHOULD inform the application of the delivery problem
- `microsoft-winsock-socket` §Remarks
  > If data for which the peer protocol has buffer space cannot be successfully transmitted
  > within a reasonable length of time, the connection is considered broken and subsequent calls
  > will fail with the error code set to
- `openbsd-man-socket` §DESCRIPTION
  > If a piece of data for which the peer protocol has buffer space cannot be successfully
  > transmitted within a reasonable length of time, then the connection is considered broken and
  > calls will indicate an error
- `rfc-768` §Introduction
  > This protocol provides a procedure for application programs to send messages to other
  > programs with a minimum of protocol mechanism.
- `rfc-8085` §1
  > UDP communication consequently does not incur connection establishment and teardown
  > overheads, and there is minimal associated end-system state.
- `rfc-8085` §3.3
  > Application designers are generally aware that UDP does not provide any reliability, e.g.,
  > it does not retransmit any lost packets.
- `microsoft-winsock-socket` §Parameters
  > A socket type that provides sequenced, reliable, two-way, connection-based byte streams with
  > an OOB data transmission mechanism. This socket type uses the Transmission Control Protocol
  > (TCP)
- `microsoft-winsock-socket` §Parameters
  > A socket type that supports datagrams, which are connectionless, unreliable buffers of a
  > fixed (typically small) maximum length. This socket type uses the User Datagram Protocol
  > (UDP)
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: RFC 768 is the current defining document for UDP: its service and its header fields.
- Note: Speaks generally: an application can change or switch off the give-up report.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.terms[0] ("term-connection") — ✅

Text: idea: An agreed two-way path for data, set up before any data moves | name: Connection

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections
- `microsoft-winsock-socket` §Remarks
  > Connection-oriented sockets such as SOCK_STREAM provide full-duplex connections, and must be
  > in a connected state before any data can be sent or received on it.
- `openbsd-man-socket` §DESCRIPTION
  > A stream socket must be in a connected state before any data may be sent or received on it.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Leaves out that data may ride on the first segments as long as it is not handed over until the connection is up.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.terms[1] ("term-handshake") — ✅

Text: idea: Three short messages, SYN, SYN-ACK and ACK, that open a connection | name: Three-way handshake

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §3.5
  > In line 2 of Figure 6, TCP Peer A begins by sending a SYN segment indicating that it will
  > use sequence numbers starting with sequence number 100. In line 3, TCP Peer B sends a SYN
  > and acknowledges the SYN it received from TCP Peer A.
- `rfc-9293` §3.5
  > At line 4, TCP Peer A responds with an empty segment containing an ACK for TCP Peer B's SYN;
  > and in line 5, TCP Peer A sends some data.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Leaves out the rare case of both sides opening at once.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.terms[2] ("term-ack") — ✅

Text: idea: A message saying how much data has arrived so far | name: Acknowledgement (ACK)

- `rfc-9293` §3.4
  > The acknowledgment mechanism employed is cumulative so that an acknowledgment of sequence
  > number X indicates that all octets up to but not including X have been received.
- `rfc-9293` §3.1
  > If the ACK control bit is set, this field contains the value of the next sequence number the
  > sender of the segment is expecting to receive.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Plainer than the source: the count stops at the first gap.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.terms[3] ("term-retransmission") — ✅

Text: idea: Sending a lost piece again | name: Retransmission

- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion,
  > TCP uses retransmission to ensure delivery of every segment.
- `rfc-9293` §2.2
  > TCP reliability consists of detecting packet losses (via sequence numbers) and errors (via
  > per-segment checksums), as well as correction via retransmission.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.terms[4] ("term-flow-control") — ✅

Text: idea: The receiver saying how much more data it can take | name: Flow control

- `rfc-9293` §3.8.6
  > The window sent in each segment indicates the range of sequence numbers the sender of the
  > window (the data receiver) is currently prepared to accept.
- `rfc-1122` §1.1.3
  > TCP is a reliable connection-oriented transport service that provides end-to-end
  > reliability, resequencing, and flow control.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: RFC 1122 gives the name for it among TCP's services.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.terms[5] ("term-connectionless") — ✅

Text: idea: Sending with no setup first | name: Connectionless

- `rfc-8085` §1
  > are unique in that they do not establish end-to-end connections between communicating end
  > systems.
- `rfc-8085` §1
  > UDP communication consequently does not incur connection establishment and teardown
  > overheads, and there is minimal associated end-system state.
- `nist-sp800-77r1` §2.1
  > TCP, which provides reliable connection-oriented communications, and the User Datagram
  > Protocol (UDP), which provides unreliable connectionless communications, are commonly used
  > transport layer protocols.
- `rfc-1122` §1.1.3
  > UDP is a connectionless ("datagram") transport service.
- `microsoft-winsock-socket` §Parameters
  > A socket type that supports datagrams, which are connectionless, unreliable buffers of a
  > fixed (typically small) maximum length. This socket type uses the User Datagram Protocol
  > (UDP)
- Note: RFC 8085 describes UDP as having no connection to set up; NIST, RFC 1122 and Microsoft each give that service the name, set against a connection-oriented one.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.terms[6] ("term-datagram") — ✅

Text: idea: One message that travels on its own | name: Datagram

- `rfc-768` §Introduction
  > This protocol provides a procedure for application programs to send messages to other
  > programs with a minimum of protocol mechanism.
- `microsoft-winsock-socket` §Parameters
  > A socket type that supports datagrams, which are connectionless, unreliable buffers of a
  > fixed (typically small) maximum length. This socket type uses the User Datagram Protocol
  > (UDP)
- `openbsd-man-socket` §DESCRIPTION
  > SOCK_DGRAM socket supports datagrams (connectionless, unreliable messages of a fixed
  > (typically small) maximum length).
- Note: RFC 768 is the current defining document for UDP: its service and its header fields.
- Note: On its own is a plain way to say that no connection ties one datagram to the next.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.pattern ("pattern") — ✅

Text: names: TCP: set up a connection, TCP: acknowledge, TCP: resend what’s lost, UDP: just send, UDP: the app copes | note: What each does, in the order this lesson shows it. TCP resends only when a piece is lost.

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §3.4
  > The acknowledgment mechanism employed is cumulative so that an acknowledgment of sequence
  > number X indicates that all octets up to but not including X have been received.
- `rfc-9293` §3.8
  > When the receiver accepts a segment, it advances RCV.NXT and sends an acknowledgment.
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion,
  > TCP uses retransmission to ensure delivery of every segment.
- `rfc-768` §Introduction
  > This protocol provides a procedure for application programs to send messages to other
  > programs with a minimum of protocol mechanism.
- `rfc-8085` §3.3
  > Application designers are generally aware that UDP does not provide any reliability, e.g.,
  > it does not retransmit any lost packets.
- `rfc-8085` §3.3
  > Applications that do require reliable message delivery MUST implement an appropriate
  > mechanism themselves.
- `rfc-1122` §4.1.1
  > Therefore, an application program running over UDP must deal directly with end-to-end
  > communication problems that a connection-oriented protocol would have handled -- e.g.,
  > retransmission for reliable delivery, packetization and reassembly, flow control, congestion
  > avoidance, etc., when these are required.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: RFC 768 is the current defining document for UDP: its service and its header fields.
- Note: The word only is judged for the ordinary case: it tells the reader that the resend step happens when something is lost, not every time. It leaves out that TCP sometimes resends a piece it wrongly takes for lost.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.why[0] ("why-1") — ⚠️

Text: text: Apps that need every byte, in order, such as a web page, an email or a file, usually use TCP. They pay with a round trip to set up, and a wait whenever a piece is lost.

- `rfc-768` §Introduction
  > The protocol is transaction oriented, and delivery and duplicate protection are not
  > guaranteed. Applications requiring ordered reliable delivery of streams of data should use
  > the Transmission Control Protocol (TCP)
- `rfc-8085` §3.3
  > Applications that do require reliable message delivery MUST implement an appropriate
  > mechanism themselves.
- `rfc-7413` §1
  > Current TCP only permits data exchange after the three-way handshake (3WHS) [RFC793], which
  > adds one RTT to network latency.
- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §3.10.7.4
  > Segments with higher beginning sequence numbers SHOULD be held for later processing
  > (SHLD-31).
- `nist-sp800-41r1` §4.1.3
  > although SMTP uses TCP port 25 for sending mail, it uses TCP port 587 for mail submission.
  > Similarly, FTP uses at least two ports, one of which can be unpredictable, and while most
  > web servers use only TCP port 80
- `rfc-9112` §9
  > the "http" URI scheme (Section 4.2.1 of [HTTP]) indicates a default connection of TCP over
  > IP, with a default TCP port of 80
- `rfc-5321` §4.5.4.2
  > This requires the support of multiple incoming TCP connections for SMTP.
- `rfc-959` §8
  > The FTP control connection is established via TCP between the user process port U and the
  > server process port L.
- Note: What is wrong: the round trip to set up is not confirmed. Among this part's citations only RFC 7413 §1 states it, and that citation is not a defining standard. RFC 9293 §3.5, which shows the exchange and is cited elsewhere on the sheet, is not cited here.
- Note: Everything else in the part holds: RFC 768 sends apps that need ordered, reliable data to TCP; RFC 9112, RFC 5321 and RFC 959 define HTTP/1.1, SMTP and FTP and each rests on TCP; RFC 9293 defines the in-order delivery that causes the wait.
- Note: The claim is true as written; the fault is in its citations.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.why[1] ("why-2") — ✅

Text: text: Apps for which late is as bad as lost, such as a call, often use UDP. A resend would only help if it arrived in time to be played. UDP resends nothing and holds nothing back, and the app deals with whatever else it needs itself.

- `itu-g114` §Annex A.3
  > If the delivery time of a packet exceeds the length of the receive buffer, then this packet
  > "arrives too late" with respect to its intended play-out time, and will be discarded.
  > Consequently, the speech carried in this packet is lost for the decoding process.
- `rfc-8836` §1
  > since it's consumed in real time, data delivered late is commonly useless.
- `rfc-3550` §1
  > Applications typically run RTP on top of UDP to make use of its multiplexing and checksum
  > services
- `microsoft-teams-network` §Network optimization
  > Teams media prefers UDP ports 3478-3481.
- `rfc-8834` §6.1
  > Retransmission needs to be used with care in interactive real-time applications to ensure
  > that the retransmitted packet arrives in time to be useful
- `rfc-8085` §3.3
  > Application designers are generally aware that UDP does not provide any reliability, e.g.,
  > it does not retransmit any lost packets.
- `rfc-8085` §3.3
  > Applications that require ordered delivery MUST reestablish datagram ordering themselves.
- `rfc-1122` §4.1.1
  > Therefore, an application program running over UDP must deal directly with end-to-end
  > communication problems that a connection-oriented protocol would have handled -- e.g.,
  > retransmission for reliable delivery, packetization and reassembly, flow control, congestion
  > avoidance, etc., when these are required.
- `rfc-1122` §4.1.1
  > gives applications direct access to the datagram service of the IP layer.
- Note: G.114 (05/2003) is in force. A packet too late for the buffer is thrown away, so late and lost come to the same thing.
- Note: That a resend helps only in time is stated by RFC 8834 and follows from G.114's discard rule. The claim leaves out video, where a late resend can still repair the picture.
- Note: RFC 9293's two citations here back the contrast with TCP only.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.deep[0] ("deep-quic", Learn's Go deeper) — ⚠️

Text: text: QUIC, which carries HTTP/3, runs over UDP and does its own acknowledgements and resending, so a lost packet holds up only the streams whose data it carried.

- `rfc-9000` §1
  > QUIC packets are carried in UDP datagrams [UDP] to better facilitate deployment in existing
  > systems and networks.
- `rfc-9000` §13
  > Once the packet has been fully processed, a receiver acknowledges receipt by sending one or
  > more ACK frames containing the packet number of the received packet.
- `rfc-9000` §13
  > In general, information is sent again when a packet containing that information is
  > determined to be lost
- `rfc-9000` §13
  > When a packet loss occurs, only streams with data in that packet are blocked waiting for a
  > retransmission to be received, while other streams can continue making progress.
- `rfc-9114` §1.2
  > This document defines HTTP/3: a mapping of HTTP semantics over the QUIC transport protocol
- Note: What is wrong: that QUIC carries HTTP/3 is not confirmed. Only RFC 9114 §1.2 states it, and that citation is not marked as a defining standard; neither cited section of RFC 9000 mentions HTTP/3. RFC 9114 does define HTTP/3, so the marker would be right on it; RFC 9110 §1.2 would be a second source.
- Note: Everything else holds: RFC 9000 is the current defining document for QUIC version 1, and states that it runs in UDP, acknowledges, resends, and blocks only the streams in the lost packet.
- Note: The claim is true as written; the fault is in its citations.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.deep[1] ("deep-dns", Learn's Go deeper) — ✅

Text: text: DNS asks over UDP and asks again if no answer comes. It uses TCP too, for big answers and for copying whole zones.

- `rfc-1035` §4.2
  > While virtual circuits can be used for any DNS activity, datagrams are preferred for queries
  > due to their lower overhead and better performance. Zone refresh activities must use virtual
  > circuits because of the need for reliable transfer.
- `rfc-1035` §4.2.1
  > UDP is not acceptable for zone transfers, but is the recommended method for standard queries
  > in the Internet. Queries sent using UDP may be lost, and hence a retransmission strategy is
  > required.
- `rfc-1035` §4.2.1
  > Messages carried by UDP are restricted to 512 bytes (not counting the IP or UDP headers).
  > Longer messages are truncated
- `rfc-7766` §5
  > Authoritative server implementations MUST support TCP so that they do not limit the size of
  > responses to what fits in a single UDP packet.
- `nist-sp800-41r1` §4.1.3
  > DNS lookups can occur on UDP port 53 or TCP port 53.
- Note: RFC 1035 defines DNS messages and their transport. RFC 7766 updates it and lets a resolver use TCP first; UDP first is still the ordinary case.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.deep[2] ("deep-messages", Learn's Go deeper) — ✅

Text: text: UDP keeps each message whole. TCP is one stream of bytes, so it may split or join what the app wrote.

- `rfc-9293` §3.7
  > ingesting a stream of bytes from a sending application and packetizing that stream of bytes
  > into TCP segments.
- `rfc-9293` §3.7
  > TCP guarantees no correlation between the boundaries of TCP segments sent and received and
  > the boundaries of the read or write buffers of user application data.
- `rfc-768` §Introduction
  > This protocol provides a procedure for application programs to send messages to other
  > programs with a minimum of protocol mechanism.
- `rfc-8085` §1
  > provides a minimal, unreliable, best-effort, message-passing transport to applications
- `openbsd-man-socket` §DESCRIPTION
  > Datagrams are generally received with recvfrom(2), which returns the next datagram with its
  > return address.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: RFC 768 is the current defining document for UDP: its service and its header fields.
- Note: Leaves out that IP may split a big datagram on the way and rebuild it before the app sees it.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[0] ("fact-defined") — ✅

Text: label: Defined in | value: RFC 9293 (TCP) and RFC 768 (UDP)

- `rfc-9293` §Abstract
  > This document specifies the Transmission Control Protocol (TCP).
- `rfc-768` §Introduction
  > This User Datagram Protocol (UDP) is defined to make available a datagram mode of
  > packet-switched computer communication
- Note: RFC 9293 defines TCP and RFC 768 defines UDP. RFC 9293 is not updated or obsoleted; RFC 768 is updated by RFC 9868 (options) and not obsoleted.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[1] ("fact-osi") — ✅

Text: label: OSI layer | value: 4, transport

- `cloudflare-network-layers` §Network Layers
  > 4 Transport layer TCP/UDP
- `microsoft-azure-lb` §Introduction
  > Use Azure Load Balancer when you need to distribute Layer 4 TCP or UDP traffic across VMs or
  > virtual machine scale sets.
- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > Azure Load Balancer operates at layer 4 of the Open Systems Interconnection (OSI) model.
- Note: Two independent vendors put TCP and UDP at OSI layer 4, and both name the OSI model.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[2] ("fact-two") — ✅

Text: label: Both | value: carry an app’s data from a port on one computer to a port on another; they are the two common transport protocols

- `rfc-1122` §1.1.3
  > The transport layer provides end-to-end communication services for applications. There are
  > two primary transport layer protocols at present: o Transmission Control Protocol (TCP) o
  > User Datagram Protocol (UDP)
- `nist-sp800-41r1` §2
  > Transmission Control Protocol (TCP) and User Datagram Protocol (UDP) are commonly used
  > transport layer protocols.
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows
  > between hosts.
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port of the sending
  > process, and may be assumed to be the port to which a reply should be addressed in the
  > absence of any other information.
- `rfc-768` §Fields
  > Destination Port has a meaning within the context of a particular internet destination
  > address.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: RFC 768 is the current defining document for UDP: its service and its header fields.
- Note: The claim leaves out rarer transports.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[3] ("fact-tcp-gives") — ✅

Text: label: TCP gives | value: a connection, every byte in order, acknowledgements and resending, and flow control

- `rfc-9293` §2.2
  > TCP is connection oriented, though it does not inherently include a liveness detection
  > capability.
- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §3.4
  > The acknowledgment mechanism employed is cumulative so that an acknowledgment of sequence
  > number X indicates that all octets up to but not including X have been received.
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion,
  > TCP uses retransmission to ensure delivery of every segment.
- `rfc-9293` §3.8.6
  > The window sent in each segment indicates the range of sequence numbers the sender of the
  > window (the data receiver) is currently prepared to accept.
- `rfc-1122` §1.1.3
  > TCP is a reliable connection-oriented transport service that provides end-to-end
  > reliability, resequencing, and flow control.
- `microsoft-winsock-socket` §Parameters
  > A socket type that provides sequenced, reliable, two-way, connection-based byte streams with
  > an OOB data transmission mechanism. This socket type uses the Transmission Control Protocol
  > (TCP)
- `openbsd-man-socket` §DESCRIPTION
  > A SOCK_STREAM type provides sequenced, reliable, two-way connection based byte streams.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[4] ("fact-udp-gives") — ✅

Text: label: UDP gives | value: ports and a checksum: no setup, no resending and no promise of order; each message travels whole, on its own

- `rfc-768` §Introduction
  > This protocol provides a procedure for application programs to send messages to other
  > programs with a minimum of protocol mechanism.
- `rfc-768` §Introduction
  > The protocol is transaction oriented, and delivery and duplicate protection are not
  > guaranteed. Applications requiring ordered reliable delivery of streams of data should use
  > the Transmission Control Protocol (TCP)
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port of the sending
  > process, and may be assumed to be the port to which a reply should be addressed in the
  > absence of any other information.
- `rfc-768` §Fields
  > Checksum is the 16-bit one's complement of the one's complement sum of a pseudo header of
  > information from the IP header, the UDP header, and the data
- `rfc-1122` §4.1.1
  > UDP is almost a null protocol; the only services it provides over IP are checksumming of
  > data and multiplexing by port number.
- `rfc-8085` §3.3
  > Application designers are generally aware that UDP does not provide any reliability, e.g.,
  > it does not retransmit any lost packets.
- `rfc-8085` §3.3
  > Applications that require ordered delivery MUST reestablish datagram ordering themselves.
- `rfc-8085` §1
  > UDP communication consequently does not incur connection establishment and teardown
  > overheads, and there is minimal associated end-system state.
- `microsoft-winsock-socket` §Parameters
  > A socket type that supports datagrams, which are connectionless, unreliable buffers of a
  > fixed (typically small) maximum length. This socket type uses the User Datagram Protocol
  > (UDP)
- `openbsd-man-socket` §DESCRIPTION
  > SOCK_DGRAM socket supports datagrams (connectionless, unreliable messages of a fixed
  > (typically small) maximum length).
- Note: RFC 768 is the current defining document for UDP: its service and its header fields.
- Note: Leaves out that a sender may choose not to use the checksum.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[5] ("fact-setup") — ✅

Text: label: Before any data | value: TCP: a three-way handshake, one round trip. The computer that wants to connect sends SYN, the other accepts with SYN-ACK, and the first confirms with ACK. UDP: nothing

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §3.5
  > In line 2 of Figure 6, TCP Peer A begins by sending a SYN segment indicating that it will
  > use sequence numbers starting with sequence number 100. In line 3, TCP Peer B sends a SYN
  > and acknowledges the SYN it received from TCP Peer A.
- `rfc-9293` §3.5
  > At line 4, TCP Peer A responds with an empty segment containing an ACK for TCP Peer B's SYN;
  > and in line 5, TCP Peer A sends some data.
- `rfc-7413` §1
  > Current TCP only permits data exchange after the three-way handshake (3WHS) [RFC793], which
  > adds one RTT to network latency.
- `rfc-768` §Introduction
  > This protocol provides a procedure for application programs to send messages to other
  > programs with a minimum of protocol mechanism.
- `rfc-8085` §1
  > UDP communication consequently does not incur connection establishment and teardown
  > overheads, and there is minimal associated end-system state.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: RFC 768 is the current defining document for UDP: its service and its header fields. It has an app simply send messages, with nothing to do first; RFC 8085 says outright that there is no connection to set up.
- Note: Leaves out TCP Fast Open, an experimental option.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[6] ("fact-loss") — ✅

Text: label: Losing a packet | value: can happen on the way, perhaps because a busy router’s queue is full. That’s normal, not a fault

- `rfc-7567` §2
  > accept packets for the queue until the maximum length is reached, then reject (drop)
  > subsequent incoming packets until the queue decreases because a packet from the queue has
  > been transmitted.
- `rfc-7567` §2
  > This method has served the Internet well for years
- `rfc-2914` §6.1
  > when congestion is heavy, and a router's buffers overflow, the router has no choice but to
  > drop arriving packets.
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion,
  > TCP uses retransmission to ensure delivery of every segment.
- `rfc-5681` §3
  > the algorithms specified in this document work in terms of using loss as the signal of
  > congestion.
- Note: RFC 9293 defines how TCP deals with loss, and RFC 5681 defines congestion control that takes loss as its everyday signal; that is what the claim calls normal. RFC 7141 updates RFC 2914 on packet sizes only.
- Note: Leaves out other causes, such as damage on a link.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[7] ("fact-resend") — ✅

Text: label: How TCP knows a piece is lost | value: its ACKs keep naming the missing bytes, or its timer runs out with no ACK; then it sends the piece again

- `rfc-5681` §3.2
  > The purpose of this ACK is to inform the sender that a segment was received out-of-order and
  > which sequence number is expected.
- `rfc-5681` §3.2
  > In this case, all segments after the dropped segment will trigger duplicate ACKs until the
  > loss is repaired.
- `rfc-5681` §3.2
  > After receiving 3 duplicate ACKs, TCP performs a retransmission of what appears to be the
  > missing segment, without waiting for the retransmission timer to expire.
- `rfc-6298` §5
  > When the retransmission timer expires, do the following: (5.4) Retransmit the earliest
  > segment that has not been acknowledged by the TCP receiver.
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion,
  > TCP uses retransmission to ensure delivery of every segment.
- `rfc-8985` §1
  > Recent Acknowledgment (RACK) detects losses quickly using time-based inferences derived from
  > ACK feedback.
- Note: RFC 5681 defines fast retransmit, RFC 6298 the retransmission timer, RFC 8985 the newer RACK-TLP loss detection, and RFC 9293 TCP itself.
- Note: Leaves out the threshold of three repeats and the time-based rule of RFC 8985.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[8] ("fact-hold") — ✅

Text: label: Held pieces | value: TCP delivers bytes in order, so when one piece is lost, the data behind it waits until it is sent again.

- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §3.10.7.4
  > Segments with higher beginning sequence numbers SHOULD be held for later processing
  > (SHLD-31).
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[9] ("fact-lost") — ✅

Text: label: A lost piece | value: TCP sends it again, and the data behind it waits. UDP doesn’t, and the data behind it goes straight to the app

- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion,
  > TCP uses retransmission to ensure delivery of every segment.
- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §3.10.7.4
  > Segments with higher beginning sequence numbers SHOULD be held for later processing
  > (SHLD-31).
- `rfc-768` §Introduction
  > The protocol is transaction oriented, and delivery and duplicate protection are not
  > guaranteed. Applications requiring ordered reliable delivery of streams of data should use
  > the Transmission Control Protocol (TCP)
- `rfc-8085` §3.3
  > Application designers are generally aware that UDP does not provide any reliability, e.g.,
  > it does not retransmit any lost packets.
- `rfc-8085` §3.3
  > Applications that require ordered delivery MUST reestablish datagram ordering themselves.
- `rfc-9114` §1.1
  > because the parallel nature of HTTP/2's multiplexing is not visible to TCP's loss recovery
  > mechanisms, a lost or reordered packet causes all active transactions to experience a stall
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: RFC 768 is the current defining document for UDP: its service and its header fields.
- Note: RFC 8085 leaves any ordering to the app, so UDP itself holds nothing back.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[10] ("fact-fail") — ✅

Text: label: If the other end stops answering | value: TCP gives up after a while, closes the connection and tells the app it failed

- `rfc-9293` §3.8.3
  > When the number of transmissions of the same segment reaches a threshold R2 greater than R1,
  > close the connection.
- `rfc-9293` §3.8.3
  > TCP implementations SHOULD inform the application of the delivery problem
- `microsoft-winsock-socket` §Remarks
  > If data for which the peer protocol has buffer space cannot be successfully transmitted
  > within a reasonable length of time, the connection is considered broken and subsequent calls
  > will fail with the error code set to
- `openbsd-man-socket` §DESCRIPTION
  > If a piece of data for which the peer protocol has buffer space cannot be successfully
  > transmitted within a reasonable length of time, then the connection is considered broken and
  > calls will indicate an error
- `microsoft-winsock-errors` §WSAETIMEDOUT
  > A connection attempt failed because the connected party did not properly respond after a
  > period of time, or the established connection failed because the connected host has failed
  > to respond.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Leaves out that TCP notices only while it has something to send, or when keep-alives are on.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[11] ("fact-used") — ⚠️

Text: label: Used for | value: TCP: web pages (except over HTTP/3), email, files. UDP: typically a call’s sound and DNS lookups, and QUIC, which carries HTTP/3

- `rfc-9110` §4.3.2
  > the "http" scheme (Section 4.2.1) is specific to associating authority with whomever
  > controls the origin server listening for TCP connections on the indicated port
- `rfc-9112` §9
  > the "http" URI scheme (Section 4.2.1 of [HTTP]) indicates a default connection of TCP over
  > IP, with a default TCP port of 80
- `rfc-5321` §4.5.4.2
  > This requires the support of multiple incoming TCP connections for SMTP.
- `rfc-959` §8
  > The FTP control connection is established via TCP between the user process port U and the
  > server process port L.
- `nist-sp800-41r1` §4.1.3
  > although SMTP uses TCP port 25 for sending mail, it uses TCP port 587 for mail submission.
  > Similarly, FTP uses at least two ports, one of which can be unpredictable, and while most
  > web servers use only TCP port 80
- `rfc-9114` §1
  > HTTP/3 supports the same semantics over a new transport protocol: QUIC.
- `rfc-9000` §1
  > QUIC packets are carried in UDP datagrams [UDP] to better facilitate deployment in existing
  > systems and networks.
- `rfc-3550` §1
  > Applications typically run RTP on top of UDP to make use of its multiplexing and checksum
  > services
- `microsoft-teams-network` §Network optimization
  > Teams media prefers UDP ports 3478-3481.
- `rfc-1035` §4.2
  > datagrams are preferred for queries due to their lower overhead and better performance.
- `nist-sp800-41r1` §4.1.3
  > DNS lookups can occur on UDP port 53 or TCP port 53.
- Note: What is wrong: that UDP carries QUIC is not confirmed. Among this part's citations only RFC 9000 §1 states it, and here that citation is not marked as a defining standard; RFC 9114 §1 names QUIC but does not say it runs over UDP. RFC 9000 does define QUIC, so the marker would be right on it; RFC 9110 §1.2 would be a second source.
- Note: Everything else holds: RFC 9110, RFC 9112, RFC 5321 and RFC 959 define the web, email and file protocols and rest them on TCP, with NIST agreeing; RFC 9114 defines HTTP/3 over QUIC; RFC 3550 and Microsoft put a call's sound on UDP; RFC 1035 and NIST put DNS lookups there.
- Note: The claim is true as written; the fault is in its citations.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[12] ("fact-headers") — ✅

Text: label: Header | value: UDP: 8 bytes, holding the source port, destination port, length and checksum. TCP’s is bigger: it also has sequence and acknowledgement numbers and a window, which UDP’s doesn’t

- `rfc-768` §Fields
  > Length is the length in octets of this user datagram including this header and the data.
  > (This means the minimum value of the length is eight.)
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port of the sending
  > process, and may be assumed to be the port to which a reply should be addressed in the
  > absence of any other information.
- `rfc-768` §Fields
  > Destination Port has a meaning within the context of a particular internet destination
  > address.
- `rfc-768` §Fields
  > Checksum is the 16-bit one's complement of the one's complement sum of a pseudo header of
  > information from the IP header, the UDP header, and the data
- `rfc-9293` §3.1
  > The sequence number of the first data octet in this segment (except when the SYN flag is
  > set).
- `rfc-9293` §3.1
  > If the ACK control bit is set, this field contains the value of the next sequence number the
  > sender of the segment is expecting to receive.
- `rfc-9293` §3.1
  > The number of data octets beginning with the one indicated in the acknowledgment field that
  > the sender of this segment is willing to accept.
- Note: RFC 768 is the current defining document for UDP: its service and its header fields.
- Note: RFC 9293 defines TCP's header, whose fixed fields fill five 32-bit rows in its diagram.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[13] ("fact-ports") — ✅

Text: label: Ports here | value: a destination port names the service listening there, such as the web’s TCP port 80; a source port is usually the port on your own computer that replies go to

- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host,
  > and a source port usually identifies the port number on the source host that the destination
  > host should reply to.
- `nist-sp800-41r1` §4.1.3
  > An application server typically listens on one or more fixed TCP or UDP ports.
- `rfc-9110` §4.2.1
  > TCP port 80 (the reserved port for WWW services) is the default.
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port of the sending
  > process, and may be assumed to be the port to which a reply should be addressed in the
  > absence of any other information.
- Note: RFC 9110 defines the http scheme and its default port; RFC 768 defines UDP's source port.
- Note: Speaks from the reader's side: on the packets coming back, the source port is the server's.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].learn.facts[14] ("fact-stands-for") — ✅

Text: label: Stands for | value: Transmission Control Protocol and User Datagram Protocol

- `rfc-9293` §Abstract
  > This document specifies the Transmission Control Protocol (TCP).
- `rfc-768` §Introduction
  > This User Datagram Protocol (UDP) is defined to make available a datagram mode of
  > packet-switched computer communication
- Note: Each defining document gives its own protocol's full name.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].practice[0].options[0] (question "drop-both") — ✅

Text: text: TCP sends the page’s piece again; the call’s packet stays lost. | feedback: Right. TCP sends again whatever isn’t acknowledged. UDP doesn’t resend; the call app has to cope with the gap. | right: True

- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion,
  > TCP uses retransmission to ensure delivery of every segment.
- `rfc-8085` §3.3
  > Application designers are generally aware that UDP does not provide any reliability, e.g.,
  > it does not retransmit any lost packets.
- `rfc-8085` §3.3
  > Applications that do require reliable message delivery MUST implement an appropriate
  > mechanism themselves.
- `rfc-768` §Introduction
  > The protocol is transaction oriented, and delivery and duplicate protection are not
  > guaranteed. Applications requiring ordered reliable delivery of streams of data should use
  > the Transmission Control Protocol (TCP)
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: RFC 768 is the current defining document for UDP: its service and its header fields.
- Note: Leaves out that some call apps can ask for a resend themselves.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].practice[0].options[1] (question "drop-both") — ✅

Text: text: Both are sent again. | feedback: Not quite. UDP doesn’t send a lost packet again, and TCP does. | right: False

- `rfc-8085` §3.3
  > Application designers are generally aware that UDP does not provide any reliability, e.g.,
  > it does not retransmit any lost packets.
- `rfc-1122` §4.1.1
  > Therefore, an application program running over UDP must deal directly with end-to-end
  > communication problems that a connection-oriented protocol would have handled -- e.g.,
  > retransmission for reliable delivery, packetization and reassembly, flow control, congestion
  > avoidance, etc., when these are required.
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion,
  > TCP uses retransmission to ensure delivery of every segment.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].practice[0].options[2] (question "drop-both") — ✅

Text: text: Both stay lost. | feedback: Not quite. TCP’s ACKs show the gap, and the server sends the piece again. | right: False

- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion,
  > TCP uses retransmission to ensure delivery of every segment.
- `rfc-5681` §3.2
  > The purpose of this ACK is to inform the sender that a segment was received out-of-order and
  > which sequence number is expected.
- `rfc-5681` §3.2
  > After receiving 3 duplicate ACKs, TCP performs a retransmission of what appears to be the
  > missing segment, without waiting for the retransmission timer to expire.
- Note: RFC 9293 defines TCP's retransmission, and RFC 5681 how ACKs reveal the gap.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].practice[1].options[0] (question "which-call") — ✅

Text: text: UDP. | feedback: Right. With UDP nothing waits for a lost packet, and in a call, late is as bad as lost. | right: True

- `rfc-8085` §3.3
  > Application designers are generally aware that UDP does not provide any reliability, e.g.,
  > it does not retransmit any lost packets.
- `rfc-8085` §3.3
  > Applications that require ordered delivery MUST reestablish datagram ordering themselves.
- `rfc-3550` §1
  > Applications typically run RTP on top of UDP to make use of its multiplexing and checksum
  > services
- `rfc-3550` §1
  > It does not guarantee delivery or prevent out-of-order delivery, nor does it assume that the
  > underlying network is reliable and delivers packets in sequence.
- `microsoft-teams-network` §Network optimization
  > Teams media prefers UDP ports 3478-3481.
- `itu-g114` §Annex A.3
  > If the delivery time of a packet exceeds the length of the receive buffer, then this packet
  > "arrives too late" with respect to its intended play-out time, and will be discarded.
  > Consequently, the speech carried in this packet is lost for the decoding process.
- `rfc-8836` §1
  > since it's consumed in real time, data delivered late is commonly useless.
- `rfc-8834` §6.1
  > Retransmission needs to be used with care in interactive real-time applications to ensure
  > that the retransmitted packet arrives in time to be useful
- Note: RFC 8085 and RFC 3550 both have packets reach the app without being put in order or resent first, so nothing waits. G.114 and RFC 8836 both say late sound is no use.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].practice[1].options[1] (question "which-call") — ✅

Text: text: TCP. | feedback: Not quite. TCP would make everything behind a lost piece wait until it was sent again, and by then its moment to be played may have passed. | right: False

- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §3.10.7.4
  > Segments with higher beginning sequence numbers SHOULD be held for later processing
  > (SHLD-31).
- `itu-g114` §Annex A.3
  > If the delivery time of a packet exceeds the length of the receive buffer, then this packet
  > "arrives too late" with respect to its intended play-out time, and will be discarded.
  > Consequently, the speech carried in this packet is lost for the decoding process.
- `rfc-8836` §1
  > since it's consumed in real time, data delivered late is commonly useless.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].practice[2].options[0] (question "promise") — ✅

Text: text: No. It sends again whatever is lost, but if the other end stops answering, it gives up and tells the app. | feedback: Right. The app gets every byte in order, or is told that the connection failed. | right: True

- `rfc-9293` §3.8.3
  > When the number of transmissions of the same segment reaches a threshold R2 greater than R1,
  > close the connection.
- `rfc-9293` §3.8.3
  > TCP implementations SHOULD inform the application of the delivery problem
- `microsoft-winsock-socket` §Remarks
  > If data for which the peer protocol has buffer space cannot be successfully transmitted
  > within a reasonable length of time, the connection is considered broken and subsequent calls
  > will fail with the error code set to
- `openbsd-man-socket` §DESCRIPTION
  > If a piece of data for which the peer protocol has buffer space cannot be successfully
  > transmitted within a reasonable length of time, then the connection is considered broken and
  > calls will indicate an error
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

### units[0].practice[2].options[1] (question "promise") — ✅

Text: text: Yes, always. | feedback: Not quite. TCP can’t deliver to a computer that has stopped answering. After enough failed resends it closes the connection and tells the app. | right: False

- `rfc-9293` §3.8.3
  > When the number of transmissions of the same segment reaches a threshold R2 greater than R1,
  > close the connection.
- `rfc-9293` §3.8.3
  > TCP implementations SHOULD inform the application of the delivery problem
- `microsoft-winsock-socket` §Remarks
  > If data for which the peer protocol has buffer space cannot be successfully transmitted
  > within a reasonable length of time, the connection is considered broken and subsequent calls
  > will fail with the error code set to
- `microsoft-winsock-errors` §WSAETIMEDOUT
  > A connection attempt failed because the connected party did not properly respond after a
  > period of time, or the established connection failed because the connected host has failed
  > to respond.
- Note: RFC 9293 is the current defining document for TCP: its header, connection setup, sequence and acknowledgement numbers, retransmission, failure handling and window.
- Note: Every source quoted here is current as of 2026-12-25; the list of sources at the end says how each was checked.

## Traced

- `backing (the lesson's subtitle and summary)`: ✅
- `units[0].backing (the unit's full name and purpose)`: ✅
- `units[0].scene.backing (the scene)`: ✅
- `units[0].overview.hookBacking (the Overview hook)`: ✅
- `units[0].overview.backing (the Overview description)`: ✅
- `units[0].overview.facts[0] (Overview fact "Used for")`: ✅
- `units[0].overview.facts[1] (Overview fact "Before any data")`: ✅
- `units[0].overview.facts[2] (Overview fact "A lost piece")`: ✅
- `units[0].overview.facts[3] (Overview fact "OSI layer")`: ✅
- `units[0].overview.facts[4] (Overview fact "Defined in")`: ✅
- `units[0].steps[0] (step "handshake")`: ✅
- `units[0].steps[0].facts[0] (step "handshake", fact "Messages")`: ✅
- `units[0].steps[0].facts[1] (step "handshake", fact "Costs")`: ✅
- `units[0].steps[0].facts[2] (step "handshake", fact "To")`: ✅
- `units[0].steps[0].events[0] (event "s1-syn")`: ✅
- `units[0].steps[0].events[1] (event "s1-synack")`: ✅
- `units[0].steps[0].events[2] (event "s1-ack")`: ✅
- `units[0].steps[1] (step "tcp-loss")`: ✅
- `units[0].steps[1].facts[0] (step "tcp-loss", fact "Piece 2")`: ✅
- `units[0].steps[1].facts[1] (step "tcp-loss", fact "Piece 3")`: ✅
- `units[0].steps[1].facts[2] (step "tcp-loss", fact "The ACK covers")`: ⚠️ It says that the ACK stops at the end of piece 1, although piece 3 has arrived. The one part it traces to, term-ack, says only that an ACK tells how much data has arrived so far; it does not say that the count stops at a gap. The part that does is fact-resend (its ACKs keep naming the missing bytes), which the step's narrative and the event "s2-ack" trace to and this fact does not. The statement is true; its trace is short of one part.
- `units[0].steps[1].events[0] (event "s2-req")`: ✅
- `units[0].steps[1].events[1] (event "s2-p1")`: ✅
- `units[0].steps[1].events[2] (event "s2-g1")`: ✅
- `units[0].steps[1].events[3] (event "s2-p2")`: ✅
- `units[0].steps[1].events[4] (event "s2-p3")`: ✅
- `units[0].steps[1].events[5] (event "s2-g2")`: ✅
- `units[0].steps[1].events[6] (event "s2-g3")`: ✅
- `units[0].steps[1].events[7] (event "s2-ack")`: ✅
- `units[0].steps[2] (step "retransmission")`: ✅
- `units[0].steps[2].facts[0] (step "retransmission", fact "Sent again")`: ✅
- `units[0].steps[2].facts[1] (step "retransmission", fact "Waited")`: ✅
- `units[0].steps[2].facts[2] (step "retransmission", fact "The browser got")`: ✅
- `units[0].steps[2].events[0] (event "s3-p2")`: ✅
- `units[0].steps[2].events[1] (event "s3-g2")`: ✅
- `units[0].steps[2].events[2] (event "s3-g3")`: ✅
- `units[0].steps[2].events[3] (event "s3-ack")`: ✅
- `units[0].steps[3] (step "udp-send")`: ✅
- `units[0].steps[3].facts[0] (step "udp-send", fact "Handshake")`: ✅
- `units[0].steps[3].facts[1] (step "udp-send", fact "Each packet")`: ✅
- `units[0].steps[3].facts[2] (step "udp-send", fact "Header")`: ✅
- `units[0].steps[3].events[0] (event "s4-v1")`: ✅
- `units[0].steps[3].events[1] (event "s4-s1")`: ✅
- `units[0].steps[3].events[2] (event "s4-g1")`: ✅
- `units[0].steps[4] (step "udp-loss")`: ✅
- `units[0].steps[4].facts[0] (step "udp-loss", fact "Sam’s packet 2")`: ✅
- `units[0].steps[4].facts[1] (step "udp-loss", fact "Packet 3")`: ✅
- `units[0].steps[4].facts[2] (step "udp-loss", fact "Who copes")`: ✅
- `units[0].steps[4].events[0] (event "s5-s2")`: ✅
- `units[0].steps[4].events[1] (event "s5-g2")`: ✅
- `units[0].steps[4].events[2] (event "s5-s3")`: ✅
- `units[0].steps[4].events[3] (event "s5-g3")`: ✅

## Examples

- `units[0].steps[0].facts[3] (step "handshake", fact "From")`: ✅
- `units[0].steps[3].facts[3] (step "udp-send", fact "To")`: ✅

## Analogies

None on the sheet.

## Unbacked

- `title`: ✅
- `units[0].name`: ✅
- `units[0].practice[0].prompt (question "drop-both")`: ✅
- `units[0].practice[1].prompt (question "which-call")`: ✅
- `units[0].practice[2].prompt (question "promise")`: ✅

## Sources

All checked on 2026-12-25. RFC status is from the RFC Editor's info page for each.

- `cloudflare-network-layers`: live, last updated 12 October 2026; the vendor's own documentation.
- `itu-g114`: ITU-T's page lists G.114 (05/2003) as in force; earlier editions are superseded, and Amendment 2 (2009) is in force beside it.
- `microsoft-azure-lb`: live, last updated 21 August 2026. The page notes that the Basic tier is retired; the product and the passages quoted are current.
- `microsoft-teams-network`: live, last updated 28 October 2026.
- `microsoft-winsock-errors`: live; current Windows documentation.
- `microsoft-winsock-socket`: live; current Windows documentation.
- `nist-sp800-41r1`: NIST lists Revision 1 as final, with no withdrawal and no later revision.
- `nist-sp800-77r1`: NIST lists Revision 1 as final, with no withdrawal and no later revision.
- `openbsd-man-socket`: live; the manual page for the current system.
- `rfc-1035`: Internet Standard; updated by many RFCs, not obsoleted. RFC 7766, the update that bears on transport, was read.
- `rfc-1122`: Internet Standard; updated (its TCP parts by RFC 9293), not obsoleted.
- `rfc-2914`: Best Current Practice; updated by RFC 7141, not obsoleted.
- `rfc-3550`: Internet Standard; updated by ten RFCs, not obsoleted. The updates were looked at by title only; none is about which transport RTP runs on.
- `rfc-5321`: Draft Standard; updated by RFC 7504 (reply codes), not obsoleted.
- `rfc-5681`: Draft Standard; updated by RFC 9438 (CUBIC), not obsoleted.
- `rfc-6298`: Proposed Standard; not updated or obsoleted.
- `rfc-7413`: Experimental; not updated or obsoleted. Used only for what it says of ordinary TCP.
- `rfc-7567`: Best Current Practice; not updated or obsoleted.
- `rfc-768`: Internet Standard; updated by RFC 9868 (options after the data), not obsoleted.
- `rfc-7766`: Proposed Standard; updated by RFC 8490 and RFC 9103, not obsoleted.
- `rfc-8085`: Best Current Practice; updated by RFC 8899 (packet size), not obsoleted.
- `rfc-8834`: Proposed Standard; not updated or obsoleted.
- `rfc-8836`: Informational; not updated or obsoleted.
- `rfc-8985`: Proposed Standard; not updated or obsoleted.
- `rfc-9000`: Proposed Standard; not updated or obsoleted.
- `rfc-9110`: Internet Standard; not updated or obsoleted.
- `rfc-9112`: Internet Standard; updated by RFC 9931 (security of protocol switches), not obsoleted.
- `rfc-9114`: Proposed Standard; not updated or obsoleted.
- `rfc-9293`: Internet Standard; not updated or obsoleted.
- `rfc-959`: Internet Standard; updated, not obsoleted.

## Limit overrides

None.
