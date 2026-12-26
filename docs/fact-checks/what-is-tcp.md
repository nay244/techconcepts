```json fact-check
{
  "slug": "what-is-tcp",
  "hash": "633ef8912931ab701f2720fb6f85e3c81c093babb5acede944277fe09fc6bd9c",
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
    "units[0].overview.facts[1] (Overview fact \"Starts with\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Promises\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Pieces\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "✅",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "✅",
    "units[0].steps[0] (step \"three-way-handshake\")": "✅",
    "units[0].steps[0].facts[0] (step \"three-way-handshake\", fact \"From\")": "✅",
    "units[0].steps[0].facts[1] (step \"three-way-handshake\", fact \"To\")": "✅",
    "units[0].steps[0].facts[2] (step \"three-way-handshake\", fact \"Messages\")": "✅",
    "units[0].steps[0].facts[3] (step \"three-way-handshake\", fact \"Costs\")": "✅",
    "units[0].steps[0].events[0] (event \"m1\")": "✅",
    "units[0].steps[0].events[1] (event \"m2\")": "✅",
    "units[0].steps[0].events[2] (event \"m3\")": "✅",
    "units[0].steps[1] (step \"sequence-and-acknowledgement\")": "✅",
    "units[0].steps[1].facts[0] (step \"sequence-and-acknowledgement\", fact \"Request\")": "✅",
    "units[0].steps[1].facts[1] (step \"sequence-and-acknowledgement\", fact \"ACK\")": "✅",
    "units[0].steps[1].facts[2] (step \"sequence-and-acknowledgement\", fact \"Waits for an ACK\")": "✅",
    "units[0].steps[1].facts[3] (step \"sequence-and-acknowledgement\", fact \"No ACK in time\")": "✅",
    "units[0].steps[1].events[0] (event \"m4\")": "✅",
    "units[0].steps[1].events[1] (event \"m5\")": "✅",
    "units[0].steps[2] (step \"packet-loss\")": "✅",
    "units[0].steps[2].facts[0] (step \"packet-loss\", fact \"Piece 1\")": "✅",
    "units[0].steps[2].facts[1] (step \"packet-loss\", fact \"Piece 2\")": "✅",
    "units[0].steps[2].facts[2] (step \"packet-loss\", fact \"Piece 3\")": "✅",
    "units[0].steps[2].facts[3] (step \"packet-loss\", fact \"Segment size\")": "✅",
    "units[0].steps[2].events[0] (event \"m6\")": "✅",
    "units[0].steps[2].events[1] (event \"pieces-1\")": "✅",
    "units[0].steps[2].events[2] (event \"m7\")": "✅",
    "units[0].steps[2].events[3] (event \"m8\")": "✅",
    "units[0].steps[2].events[4] (event \"pieces-2\")": "✅",
    "units[0].steps[2].events[5] (event \"pieces-3\")": "✅",
    "units[0].steps[3] (step \"duplicate-ack-and-sack\")": "⚠️",
    "units[0].steps[3].facts[0] (step \"duplicate-ack-and-sack\", fact \"ACK\")": "✅",
    "units[0].steps[3].facts[1] (step \"duplicate-ack-and-sack\", fact \"SACK\")": "✅",
    "units[0].steps[3].facts[2] (step \"duplicate-ack-and-sack\", fact \"Means\")": "✅",
    "units[0].steps[3].facts[3] (step \"duplicate-ack-and-sack\", fact \"Also\")": "✅",
    "units[0].steps[3].events[0] (event \"m9\")": "✅",
    "units[0].steps[4] (step \"retransmission\")": "⚠️",
    "units[0].steps[4].facts[0] (step \"retransmission\", fact \"Resent\")": "✅",
    "units[0].steps[4].facts[1] (step \"retransmission\", fact \"ACK\")": "✅",
    "units[0].steps[4].facts[2] (step \"retransmission\", fact \"To the browser\")": "✅",
    "units[0].steps[4].facts[3] (step \"retransmission\", fact \"Extra time\")": "✅",
    "units[0].steps[4].events[0] (event \"m10\")": "✅",
    "units[0].steps[4].events[1] (event \"pieces-4\")": "✅",
    "units[0].steps[4].events[2] (event \"pieces-5\")": "✅",
    "units[0].steps[4].events[3] (event \"m11\")": "✅",
    "units[0].steps[5] (step \"connection-teardown\")": "✅",
    "units[0].steps[5].facts[0] (step \"connection-teardown\", fact \"Messages\")": "✅",
    "units[0].steps[5].facts[1] (step \"connection-teardown\", fact \"Each direction\")": "✅",
    "units[0].steps[5].facts[2] (step \"connection-teardown\", fact \"Abrupt end\")": "✅",
    "units[0].steps[5].facts[3] (step \"connection-teardown\", fact \"Afterwards\")": "✅",
    "units[0].steps[5].events[0] (event \"m12\")": "✅",
    "units[0].steps[5].events[1] (event \"m13\")": "✅",
    "units[0].steps[5].events[2] (event \"m14\")": "✅",
    "units[0].steps[0].deep[0] (step \"three-way-handshake\", Go deeper)": "✅",
    "units[0].steps[0].deep[1] (step \"three-way-handshake\", Go deeper)": "✅",
    "units[0].steps[0].deep[2] (step \"three-way-handshake\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"sequence-and-acknowledgement\", Go deeper)": "✅",
    "units[0].steps[1].deep[1] (step \"sequence-and-acknowledgement\", Go deeper)": "✅",
    "units[0].steps[1].deep[2] (step \"sequence-and-acknowledgement\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"packet-loss\", Go deeper)": "✅",
    "units[0].steps[2].deep[1] (step \"packet-loss\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"duplicate-ack-and-sack\", Go deeper)": "✅",
    "units[0].steps[3].deep[1] (step \"duplicate-ack-and-sack\", Go deeper)": "✅",
    "units[0].steps[3].deep[2] (step \"duplicate-ack-and-sack\", Go deeper)": "✅",
    "units[0].steps[3].deep[3] (step \"duplicate-ack-and-sack\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"retransmission\", Go deeper)": "✅",
    "units[0].steps[4].deep[1] (step \"retransmission\", Go deeper)": "✅",
    "units[0].steps[4].deep[2] (step \"retransmission\", Go deeper)": "✅",
    "units[0].steps[5].deep[0] (step \"connection-teardown\", Go deeper)": "✅",
    "units[0].steps[5].deep[1] (step \"connection-teardown\", Go deeper)": "✅",
    "units[0].steps[5].deep[2] (step \"connection-teardown\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-handshake\")": "✅",
    "units[0].learn.terms[1] (\"term-segment\")": "✅",
    "units[0].learn.terms[2] (\"term-seq\")": "✅",
    "units[0].learn.terms[3] (\"term-ack\")": "✅",
    "units[0].learn.terms[4] (\"term-dupack\")": "✅",
    "units[0].learn.terms[5] (\"term-sack\")": "✅",
    "units[0].learn.terms[6] (\"term-retransmission\")": "✅",
    "units[0].learn.terms[7] (\"term-fin\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.deep[0] (\"deep-speed\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-congestion\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-header\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-flags\")": "✅",
    "units[0].learn.facts[1] (\"fact-header\")": "✅",
    "units[0].learn.facts[2] (\"fact-ports\")": "✅",
    "units[0].learn.facts[3] (\"fact-vs-udp\")": "✅",
    "units[0].learn.facts[4] (\"fact-defined\")": "✅",
    "units[0].learn.facts[5] (\"fact-rides\")": "✅",
    "units[0].learn.facts[6] (\"fact-used\")": "✅",
    "units[0].learn.facts[7] (\"fact-promises\")": "✅",
    "units[0].learn.facts[8] (\"fact-segment\")": "✅",
    "units[0].learn.facts[9] (\"fact-osi\")": "✅",
    "units[0].learn.facts[10] (\"fact-network\")": "✅",
    "units[0].learn.facts[11] (\"fact-handshake\")": "✅",
    "units[0].learn.facts[12] (\"fact-numbers\")": "✅",
    "units[0].learn.facts[13] (\"fact-timer\")": "✅",
    "units[0].learn.facts[14] (\"fact-loss\")": "✅",
    "units[0].learn.facts[15] (\"fact-hold\")": "✅",
    "units[0].learn.facts[16] (\"fact-fast\")": "✅",
    "units[0].learn.facts[17] (\"fact-cost\")": "✅",
    "units[0].learn.facts[18] (\"fact-close\")": "✅",
    "units[0].learn.facts[19] (\"fact-timewait\")": "✅",
    "units[0].practice[0].options[0] (question \"what-is-resent\")": "✅",
    "units[0].practice[0].options[1] (question \"what-is-resent\")": "✅",
    "units[0].practice[0].options[2] (question \"what-is-resent\")": "✅",
    "units[0].practice[1].options[0] (question \"handshake-for\")": "✅",
    "units[0].practice[1].options[1] (question \"handshake-for\")": "✅",
    "units[0].practice[1].options[2] (question \"handshake-for\")": "✅",
    "units[0].practice[0].prompt (question \"what-is-resent\")": "✅",
    "units[0].practice[1].prompt (question \"handshake-for\")": "✅"
  },
  "sources": [
    {
      "id": "cloudflare-network-layers",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-ports",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-lb",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-tcpip-tuning",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1034",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2018",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-2914",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4987",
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
      "id": "rfc-791",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8085",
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
    "count": 187,
    "digest": "6d37820826edb01963ee22703edbf615e02e7bd79934af45e7ae8be3fa14df23",
    "files": {
      "cloudflare-network-layers": "048e93c675a2e21e33c7a1f514a1a4f53ad46c4f794873f523afac3f9bb123ee",
      "microsoft-azure-lb": "cd3485f274862fda476b437ee24e3e70b67b148ce5624b01d2da6ab148b4264a",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-4987": "cde4ce998a6c9e34580c27fa5cafdbc4f9b90017b07e0768217bab1b83273d61",
      "rfc-6298": "f3a6d937c0a7653bd431fdbbdcd7920f4e9d9cdb6134fa9db7a74b90d215edf6",
      "rfc-7567": "7bf81566611e1d8c8c917d9fa3c8771f50555514a1b9d8320df8428b70f6a621",
      "rfc-5681": "a2d99a2421d5c57b248394f26ba44fc364aa546680fbf10ff0aa7034dad8b87d",
      "rfc-2914": "9fcf305067fd0075887028e8975bb8f6b1e451d1e9ba474d7e840c6dec2ddd38",
      "rfc-2018": "0cc70b98e47b37c1b88f1f31237a580afa2283c7b79714fcf81da6e9772a9b97",
      "rfc-8985": "5b947b1dad18d60ed4550e36e0f474d1678412a413b4664feb5d1428e27d7c5f",
      "rfc-8085": "9fc8fa172098ef296040c6e3708d56ff5941fdeda3faf4071c58c68059629f3c",
      "iana-ports": "7ac5ab0c5c9d3aab285e7d50531e6140b13ef73a98c15de047afb40ef3475986",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "rfc-9112": "e4f426bac6206b67fdf9e0da826154f70588db2133a0a86b15cde4ff725d8937",
      "rfc-5321": "7d560eddff1b213c17d4e1e5f95005728b2f05bc2b3947f0fcc91717c6707634",
      "rfc-959": "e2eb01566e64c12ed75a0c4bd02231e62f91eebb86f596abc40999d5e8bc5a91",
      "rfc-9114": "6b84555c88eeebcf5d2b2e1d9d7b58630abc97ab877b2cf62dee4cd635db34e4",
      "rfc-9000": "f88aae47f8b18e102024916e975e919201d8dde689cba79b01079eaedd402e22",
      "microsoft-azure-tcpip-tuning": "d5595c814cbdb7f5a80e8df72c7c4618d748fe7c1f32df6a2f1174c2ce1c009c",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "rfc-7413": "ea094553d58f53df919071b597d3dd0ac1ab512e297271a89463101f8bf6eb16",
      "rfc-1034": "d6b10a71441df879cc2817d23f2dad120c8a5f87e74eba1e4ed4b743a76a891a"
    }
  },
  "items": {
    "title": "6804fd484a862d2324bf43208611a2c26b0d95f075294b1c0a4cda317b3b4a9c",
    "units[0].name": "7ad90372de7ed89242d8c2b96c2287939a73bd62c70d7f0b7aaa16aec0fdcbdf",
    "units[0].osi": "67a9474ff9c7da33e6e84ef272bb21c077c2e15f8beeac6d6a185202305c786f",
    "backing (the lesson's subtitle and summary)": "8bdc49d55f9b8c13aec360bf88f8bfd87939435c97ece010c773f6822168c589",
    "units[0].backing (the unit's full name and purpose)": "50ce22aa6bed5c99915afc7945b7aeab086637f876c2d627cc137ad38f3d24b5",
    "units[0].scene.backing (the scene)": "f7e999aca1bcc591c8f55fed75caee45535c24e88d155318302f63bca8ae0fcd",
    "units[0].overview.hookBacking (the Overview hook)": "8f67b184d783574e3196267a4cb48c518524c26ef5b5364c927f68ba62746428",
    "units[0].overview.backing (the Overview description)": "381a1c2638d56b4d3b4087d67f8bcb31568c2fbfaf88c43ab4eba39b73ac2c81",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "cd59e752c45e59e01bed22668829d146d75f336ac6de559e62d395ff8df43d5e",
    "units[0].overview.facts[1] (Overview fact \"Starts with\")": "0bd714526be2afc6c91637cb1f225fe9f1d61fbad44861a1dca4c2552d6c4923",
    "units[0].overview.facts[2] (Overview fact \"Promises\")": "30440618bed327964a86a9dc17052ca15d9eb7c43e1e0fa2d51eaf3bbbd2ca7f",
    "units[0].overview.facts[3] (Overview fact \"Pieces\")": "119d085ef4f21e1cda598ae7f20659124ac23e9e850ebb4ea0b8aaa522faaeca",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "3f861a6d8711476da134030d36d622d02514a6d182d7f8ea9887bb332775704e",
    "units[0].overview.facts[5] (Overview fact \"This example\")": "b7526ce4496bc4b9f8b2cebde365c2252dcfc8c48522c5d734d2fd104d40d62a",
    "units[0].steps[0] (step \"three-way-handshake\")": "80617923f6a051f7e725643c0d96932f4233efb6361e73a0f9cdc8560a1cdae1",
    "units[0].steps[0].facts[0] (step \"three-way-handshake\", fact \"From\")": "6f1c1e6472f5da26085f44fd25eebdc0fdc5babe5bb8c959737222b21c1cf4af",
    "units[0].steps[0].facts[1] (step \"three-way-handshake\", fact \"To\")": "eddc30e00674b085589b3c0b23b20af8b679e702914e4d4c69c97cce3a51724c",
    "units[0].steps[0].facts[2] (step \"three-way-handshake\", fact \"Messages\")": "76e09063ce721b9f018c39f66541281867eb1d4c171732bd6642b1eab3984c96",
    "units[0].steps[0].facts[3] (step \"three-way-handshake\", fact \"Costs\")": "4cffcd8cdd0d7834f7a1f81129a2cff5ec9e5cb0193063eaef4d8583612b1abf",
    "units[0].steps[0].events[0] (event \"m1\")": "bf5c7fd33deab005a3b49c710f3c193bd1d2904dba9254860034da1c7d34fce6",
    "units[0].steps[0].events[1] (event \"m2\")": "397628c5abb8c7a9d568639d39d507fe70fa897b33a5347f79d9d3c0e5084532",
    "units[0].steps[0].events[2] (event \"m3\")": "f9604d5bdf2e05989aefabd8c42053915921cb6a31c3b663622c0112a579aeeb",
    "units[0].steps[1] (step \"sequence-and-acknowledgement\")": "c4dec3f71edb2da3340ce92d2a09904fbe70c8c70a0ea2a07df1df8ecf1d567a",
    "units[0].steps[1].facts[0] (step \"sequence-and-acknowledgement\", fact \"Request\")": "f0b42b20db5da9a0e0bd76baf8b5d6fab5fede2a6ba3b755834bbd6ebe421107",
    "units[0].steps[1].facts[1] (step \"sequence-and-acknowledgement\", fact \"ACK\")": "3617ee52bdf292641e2cda040c1c7a60c425dc0d07988c5d06127656e22dc539",
    "units[0].steps[1].facts[2] (step \"sequence-and-acknowledgement\", fact \"Waits for an ACK\")": "94c38f5e408cfedc52ee4aaa0f9b56710dc8a888072d7fcb98d6dd5913c21005",
    "units[0].steps[1].facts[3] (step \"sequence-and-acknowledgement\", fact \"No ACK in time\")": "fdc1d0c64e7c1321b2318b50e4a1510eea3db17f2dc2615ca6b689972d134890",
    "units[0].steps[1].events[0] (event \"m4\")": "12d1c19b1be498338af614d3c94de47ddb879a1ed256f14f0c7e7d24cfbfc8b0",
    "units[0].steps[1].events[1] (event \"m5\")": "41a21dae5ee4424c6e72a443ac358f6e317c42336b1e5dbfd263039845c11559",
    "units[0].steps[2] (step \"packet-loss\")": "282755550456e00b741d015ea6a83397b54cbb807b646e6a12760b18d01ded3f",
    "units[0].steps[2].facts[0] (step \"packet-loss\", fact \"Piece 1\")": "81103ebe7e651556c25c6ec19fc8f22fd9fb89bf5347c88e0430d7b8965b72ae",
    "units[0].steps[2].facts[1] (step \"packet-loss\", fact \"Piece 2\")": "3b1d88b948e1899c4bed9f17e7cf152456e938bd177cda1424d8016f4bfa139f",
    "units[0].steps[2].facts[2] (step \"packet-loss\", fact \"Piece 3\")": "fc894ad0d84dcad281eeed1ae163e2a3261648135c0d7046a813a441f7118237",
    "units[0].steps[2].facts[3] (step \"packet-loss\", fact \"Segment size\")": "d65be3807ef67485c766919e2572d89896cd4dd4e3e9f4dfc544da3cf5e82c75",
    "units[0].steps[2].events[0] (event \"m6\")": "f6320de8b81362909f43718199384cd5f490b0f740f7b346f0c14f4b0dbb9462",
    "units[0].steps[2].events[1] (event \"pieces-1\")": "fd0d74b385c4a5f33fa65e0299814669a17afd7e574b50556abc4c734035bbe5",
    "units[0].steps[2].events[2] (event \"m7\")": "91f031a522bab5de34c45c089e063d9f89154831d319abbc1426857e84e81f97",
    "units[0].steps[2].events[3] (event \"m8\")": "be8699f110f8d70950822c740814d9ca5aaa38190524d560507a257c4cc4ee25",
    "units[0].steps[2].events[4] (event \"pieces-2\")": "995666330ab20bedc055cf8dac9a598fa2807250ee2373afaf4bf754328c6276",
    "units[0].steps[2].events[5] (event \"pieces-3\")": "5d928b88501f1579ce12cf030dd0add541e92f1d64a289375f8da2e5dea58204",
    "units[0].steps[3] (step \"duplicate-ack-and-sack\")": "96d3f3d3a081a1e3e522216c537231f1f70d829f4c2253438d5b0361a6e6711e",
    "units[0].steps[3].facts[0] (step \"duplicate-ack-and-sack\", fact \"ACK\")": "bd908ad0a8e803afc3ab692828c0719a2885b7dc479f0aab45b4cffa582d94fa",
    "units[0].steps[3].facts[1] (step \"duplicate-ack-and-sack\", fact \"SACK\")": "a5f50e5ad0826c1811e0d1d20d77b391ebccdad262fa4152932838c2eeabfdd4",
    "units[0].steps[3].facts[2] (step \"duplicate-ack-and-sack\", fact \"Means\")": "63cf60618aa43c6961631bf19d103de934d9716f73bd467cd3c709b962b11307",
    "units[0].steps[3].facts[3] (step \"duplicate-ack-and-sack\", fact \"Also\")": "64adb005ee60974057f1fac4a1a8d7221c67a07464ce7896ff66cf3819490b1f",
    "units[0].steps[3].events[0] (event \"m9\")": "1e5c0a1e3df5ed3b8689ef9382db7beb0c3fc00affe28fb4759bca1686b6c0da",
    "units[0].steps[4] (step \"retransmission\")": "20495576501fa74dd26a91a6d81c372b7f8108d68432b99a74c01eecd4c42af5",
    "units[0].steps[4].facts[0] (step \"retransmission\", fact \"Resent\")": "be8536cde08bef63c4aab5d33abf5dc2a959955e5613042f91ae7627662af7fd",
    "units[0].steps[4].facts[1] (step \"retransmission\", fact \"ACK\")": "06416552b118cff1b5c310ef725bbd3a381eb3b4b524019638878bb5a71f4826",
    "units[0].steps[4].facts[2] (step \"retransmission\", fact \"To the browser\")": "2cad56193975af08e6318bb0ec3b0ffe249a0a7dde956d684e18b7724ea828f3",
    "units[0].steps[4].facts[3] (step \"retransmission\", fact \"Extra time\")": "bcd4d8695f1b2ffbbb7985d546d7ff1bba34f616e19d1a505af63dc8a3846dee",
    "units[0].steps[4].events[0] (event \"m10\")": "ee22af557acfa25f4f1f43b5a04ca965d9f234f1de17c74d7ff709313355ebb7",
    "units[0].steps[4].events[1] (event \"pieces-4\")": "8b8d464664442b772940f0afa892d723584ade8a9da8384283c76839a360be77",
    "units[0].steps[4].events[2] (event \"pieces-5\")": "dea801725d11ff16a0dc5a07014497f201045627824b2711a3e4a68727812541",
    "units[0].steps[4].events[3] (event \"m11\")": "cd782126b8abdd464c350fd20d69edabe6abe2ecab2eee03b2495a6920e604ee",
    "units[0].steps[5] (step \"connection-teardown\")": "13831337ae239ff170235aeac69199774ed099d24b21753146eeaf2bb452717f",
    "units[0].steps[5].facts[0] (step \"connection-teardown\", fact \"Messages\")": "2f4b90fb89b69211a33f4a77cdf6e01ae7481ba9c95b6b91374b4f47cdfbab52",
    "units[0].steps[5].facts[1] (step \"connection-teardown\", fact \"Each direction\")": "1e95d4358817e5b87c69eeef09da77f1b3a32b2a2520163e259e6d76918eeb29",
    "units[0].steps[5].facts[2] (step \"connection-teardown\", fact \"Abrupt end\")": "b1786b7657287dcaa6bf3470e0bb86150b5cd538efebe9c4275bf3c618a14a9b",
    "units[0].steps[5].facts[3] (step \"connection-teardown\", fact \"Afterwards\")": "054acdc741537ab2ac713eefec6fca59f164933ebaf6cef0104f3f09410cc889",
    "units[0].steps[5].events[0] (event \"m12\")": "848a45a71727b2f923f77e79f0609a06b416cb2ccc99a1a9b5658e0fe4dfb7bc",
    "units[0].steps[5].events[1] (event \"m13\")": "bdbab5884b55fba97ee4dbfe570a4774b8933d24c62530fde083bc995b9ff0ef",
    "units[0].steps[5].events[2] (event \"m14\")": "1838635029052ea1aecff3f66d429c05659c7e903dab259e629ea8f7ffd23443",
    "units[0].steps[0].deep[0] (step \"three-way-handshake\", Go deeper)": "e82ffad769e39d93d37f4b34d0f0c9c7a64bf7c0d67eecdf99f1dab5ac9df362",
    "units[0].steps[0].deep[1] (step \"three-way-handshake\", Go deeper)": "1e85abe81071bf01edd24fa45be1b0a15a5068e5a5fe587bb56fd3099cc9baf7",
    "units[0].steps[0].deep[2] (step \"three-way-handshake\", Go deeper)": "831045570746b86c17cf08f6629c048e35aa1e54e7c7e1537125d9f6fc810ad5",
    "units[0].steps[1].deep[0] (step \"sequence-and-acknowledgement\", Go deeper)": "92d7bc1706dbe3173ca6962509dcbee343fa29a3c94e6f501c80af4fb308ec0d",
    "units[0].steps[1].deep[1] (step \"sequence-and-acknowledgement\", Go deeper)": "0008a8d04d41e77e50ef56e526087e897796540856f141258251b8c7d8641267",
    "units[0].steps[1].deep[2] (step \"sequence-and-acknowledgement\", Go deeper)": "7a6884a0ad1b22840af45217563ad789f7e9c41a71a3992b72b171b3007f4055",
    "units[0].steps[2].deep[0] (step \"packet-loss\", Go deeper)": "ef873d18e6c335d25c83381de9cf65ec79e88e6d8577786200e87573151bb6d6",
    "units[0].steps[2].deep[1] (step \"packet-loss\", Go deeper)": "c8cb106da64fd0821e54efdb21eea3879527699aac2d975441b01e9edb03dc21",
    "units[0].steps[3].deep[0] (step \"duplicate-ack-and-sack\", Go deeper)": "c41cf2bceb10ec1dbf45ae6995f5cb8464cb5d2077445a6cf3a028cb7a704c8d",
    "units[0].steps[3].deep[1] (step \"duplicate-ack-and-sack\", Go deeper)": "50f9be03654ab2b567986c3ba552f4b83e593902b760524509d92ab910d797d4",
    "units[0].steps[3].deep[2] (step \"duplicate-ack-and-sack\", Go deeper)": "4b592e85ec641211e162533dcf8d03bcc0a10ad297b0fadf6428820c57827618",
    "units[0].steps[3].deep[3] (step \"duplicate-ack-and-sack\", Go deeper)": "d52b6301da20529fd0380ec4e1ab330a4a72957358b1e1a4fd6a949846f07888",
    "units[0].steps[4].deep[0] (step \"retransmission\", Go deeper)": "5317dd7517a01af570de4e388e94e461517efa4d31064c8821a34a601d392971",
    "units[0].steps[4].deep[1] (step \"retransmission\", Go deeper)": "796b873f20a9ec0542bb077d6d50f69d4c0c4a543bca203702926c077ec67dc6",
    "units[0].steps[4].deep[2] (step \"retransmission\", Go deeper)": "92679754e7ef66a9affb183ec73e6faf624abc41e86f214d2563bcb43981d09b",
    "units[0].steps[5].deep[0] (step \"connection-teardown\", Go deeper)": "5e3960be11d71075e506a43ab5c1a7877a1f9fc04e918772a1ebfd81a719e900",
    "units[0].steps[5].deep[1] (step \"connection-teardown\", Go deeper)": "8a2b7dfb654da6b638ba921b9bf1ede9c46842708e45d25c4b87497b20850891",
    "units[0].steps[5].deep[2] (step \"connection-teardown\", Go deeper)": "1c0f59097829e1019d5181dc6f42c327409b1e7d9326f41bd90bd1425e602c8c",
    "units[0].learn.lead[0] (\"lead-1\")": "78f86050178a1105ea2424f6e4204b7dd8f452ff6372dc0f4ebf9dee03f26e54",
    "units[0].learn.terms[0] (\"term-handshake\")": "58e86e68dc5f2d549331ba801f8f4c35d3c03714d9967f1a06f21239fa69df0e",
    "units[0].learn.terms[1] (\"term-segment\")": "e6052d007d4815dbf0ccec5cd8b5457f0f60f0e6b39156822e680d2a1ec11ba2",
    "units[0].learn.terms[2] (\"term-seq\")": "b0f1be578412fcef7176f3df662f9ac71a2e106adcb61a9b787d63bee9ac696d",
    "units[0].learn.terms[3] (\"term-ack\")": "86979895ac9081fc6b30604574f667ba6d88aea34f55aafb36c784091b468b95",
    "units[0].learn.terms[4] (\"term-dupack\")": "01143657de5a364005d97b9d96642f7a54406f04fc44ee63a6adb2f4df9c4424",
    "units[0].learn.terms[5] (\"term-sack\")": "0978909085a95dbb0068f2bc2e60f3c697236c7bf0dd77114382714aaa431f48",
    "units[0].learn.terms[6] (\"term-retransmission\")": "245236c87a2dad850cb538ca16eef27dff2742c3ddb7ce5f0fc9ed254ba9a72f",
    "units[0].learn.terms[7] (\"term-fin\")": "918ea99c5653ce23eccb6160299bcfa8e995f8df2f67a0bd1796158ae803bb54",
    "units[0].learn.pattern (\"pattern\")": "51b5422cd2661b52776d4edc741cdd9b78a54bcaade5a2345faf5374a0a9c7c3",
    "units[0].learn.why[0] (\"why-1\")": "c74e4e235ca55102934f898e31f3b8c2491dba7d4732145d61250d4a8a4b6ecc",
    "units[0].learn.deep[0] (\"deep-speed\", Learn's Go deeper)": "e1f61ea8dc23ad1c6b8d076ca37c51cb64ca5ead99073f3b2b0b256822c92b4e",
    "units[0].learn.deep[1] (\"deep-congestion\", Learn's Go deeper)": "f12fca647ed4ce3f7ca56573b3355289308a490de6454b4af7a354aecd61a113",
    "units[0].learn.deep[2] (\"deep-header\", Learn's Go deeper)": "6049e056705408e31ff1f86a3e2eea1af2061d71ab1bd2ee43d8e9acae5f28a6",
    "units[0].learn.facts[0] (\"fact-flags\")": "55174389bab98664b2750a7080c724d947f59b30c5b028c1f0424b701a3cb4c9",
    "units[0].learn.facts[1] (\"fact-header\")": "0e8ef5cc26cea87b4e265757c33b94eefe01d80134a15e30b486f2a3d76b7679",
    "units[0].learn.facts[2] (\"fact-ports\")": "8cc3db5e01d7f69d7f518afe7046962b624c82231f4495a5d89795a5b226b9d3",
    "units[0].learn.facts[3] (\"fact-vs-udp\")": "14419ac489d55dcd36d470628c2b157d008f5d8abff43a301d2ea9bedfb01735",
    "units[0].learn.facts[4] (\"fact-defined\")": "7af08a882d2d64a77efa63da8c6424455231a8ad81a4463f8eb2ee86417078c3",
    "units[0].learn.facts[5] (\"fact-rides\")": "6ef2d4c71dbe0bf6d334a13c40c9d50e8a6b50a0161d6c2f47697348062ae87f",
    "units[0].learn.facts[6] (\"fact-used\")": "bd80a94801c1f1479be539f364d61af29e907b28b35c1b83611c6716031295b7",
    "units[0].learn.facts[7] (\"fact-promises\")": "91d9a0afa85abe159ca8f8647fac14514e688d33d9113fca5caa33b76335f190",
    "units[0].learn.facts[8] (\"fact-segment\")": "35592dcc4f36c1d69bf9dc4fc9db94e2fe009eab86c773015fc7c126ceb5733b",
    "units[0].learn.facts[9] (\"fact-osi\")": "f9bb668d0b1b8b1f68c978d99d04efa06475bc014a81886d43dea17b2b41f1e8",
    "units[0].learn.facts[10] (\"fact-network\")": "34a47959888a500d81b82ceccab188f8436dc6b281363f2bbbc4d79b0354e2fa",
    "units[0].learn.facts[11] (\"fact-handshake\")": "24dc524771b035113f038500d9efa7d7451a79ca5d89fae1936911eeae9ad655",
    "units[0].learn.facts[12] (\"fact-numbers\")": "848e0b3d246724632feee1799eb016883416829b94ef2b96503e8097a8f0d727",
    "units[0].learn.facts[13] (\"fact-timer\")": "12c8f3389bd161447153e6a1eaf7538e7809cdac0f21d62c5e615a8f961c39fc",
    "units[0].learn.facts[14] (\"fact-loss\")": "8d77a05ead4c4aeee17d9c93dff5d94ebe1e4f7398c4f45dc3cf9944efc3a488",
    "units[0].learn.facts[15] (\"fact-hold\")": "e7f58b0b1509c9f3846c6b47e83c8b387f74c577432d52b344b2d8f54b66c078",
    "units[0].learn.facts[16] (\"fact-fast\")": "5f3714a0486dc8e711c81ed86e40d25431ed77e6adf12f70fe6ecf62da455d43",
    "units[0].learn.facts[17] (\"fact-cost\")": "033a23d770adf3231b3b316e4cd928062c8bb12b639f8dd144a1f6c661769b84",
    "units[0].learn.facts[18] (\"fact-close\")": "7494dc2163feabcba0ed0102f5595a719b2fc2e126d1b45bb6392898514f9d00",
    "units[0].learn.facts[19] (\"fact-timewait\")": "0d7e90b1c30aa35894fd278a0f625e99a760e21402eb414dd85b1d77f73e54be",
    "units[0].practice[0].options[0] (question \"what-is-resent\")": "0d59fbfd144e6201a5715a5634631a6399b9c3c91b65f08773e22a07ae7ff713",
    "units[0].practice[0].options[1] (question \"what-is-resent\")": "c22eb6e4f1e46fbe7762166373e8757f83e7acfda7cb73009794479e91582f41",
    "units[0].practice[0].options[2] (question \"what-is-resent\")": "033e579a9a91fd472a6e561e8fa877537387da1e2f06138246f277d8fe0053cd",
    "units[0].practice[1].options[0] (question \"handshake-for\")": "d9e20377c8cf62e6d8a1f99b3e41bdddaa454f8cef4b68038f13fe9195b05e32",
    "units[0].practice[1].options[1] (question \"handshake-for\")": "f6eea26575c395cf818456f779a31424279df0a4f0c61e3fcc4babc2510cfcc2",
    "units[0].practice[1].options[2] (question \"handshake-for\")": "88b2b6520e958886a7301906c54fa0b7b56d8e82eb876e2a9ab311a2bcb44c17",
    "units[0].practice[0].prompt (question \"what-is-resent\")": "cee1260f5e797b6514cdd4d8cfd5f3df65218c4bfb42b006a2051d9388dffda9",
    "units[0].practice[1].prompt (question \"handshake-for\")": "1a453cf7635558505230f96df8333af9c77106cee5d2ade80f98e40e1d5e91e0"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: what-is-tcp

## Claims

### units[0].osi — ✅

Lesson: layers: 4

- `cloudflare-network-layers` §Network Layers
  > 4 Transport layer TCP/UDP
- `microsoft-azure-lb` §Introduction
  > Use Azure Load Balancer when you need to distribute Layer 4 TCP or UDP traffic across VMs or
  > virtual machine scale sets.
- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > Azure Load Balancer operates at layer 4 of the Open Systems Interconnection (OSI) model.
- Note: Two vendors, Cloudflare and Microsoft, each place this protocol at layer 4 of the OSI model. The two Microsoft citations are one source. RFC 9293 also calls it a transport-layer protocol.
- Note: Currency, checked 2026-12-25: cloudflare-network-layers is live; microsoft-azure-lb is live.

### units[0].steps[0].deep[0] (step "three-way-handshake", Go deeper) — ✅

Lesson: text: SYN means synchronize: each side picks a random starting sequence number, so stray or forged pieces don’t fit.

- `rfc-9293` §3.1
  > Synchronize sequence numbers.
- `rfc-9293` §3.4.1
  > where M is the 4 microsecond timer, and F() is a pseudorandom function (PRF) of the connection's
  > identifying parameters
- `rfc-9293` §3.4.1
  > the initial sequence number selection described below further protects against ambiguity about
  > which incarnation of a connection an incoming packet corresponds to.
- `rfc-9293` §3.4.1
  > F() MUST NOT be computable from the outside (MUST-9), or an attacker could still guess at
  > sequence numbers from the ISN used for some other connection.
- Note: RFC 9293 defines the SYN bit and how the initial sequence number is picked.
- Note: "Random" is looser than the source: the recommended number is a running clock plus a pseudorandom value, chosen so that outsiders cannot guess it. "Don't fit" leaves out that a lucky guess is still possible.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].steps[0].deep[1] (step "three-way-handshake", Go deeper) — ✅

Lesson: text: SYN-ACK carries the server’s number and acknowledges the laptop’s; the final ACK completes it.

- `rfc-9293` §3.5
  > In line 3, TCP Peer B sends a SYN and acknowledges the SYN it received from TCP Peer A.
- `rfc-9293` §3.5
  > At line 4, TCP Peer A responds with an empty segment containing an ACK for TCP Peer B's SYN; and
  > in line 5, TCP Peer A sends some data.
- Note: RFC 9293 defines the opening handshake and its messages.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].steps[0].deep[2] (step "three-way-handshake", Go deeper) — ✅

Lesson: text: Sending floods of SYNs and never finishing is an attack called a SYN flood.

- `rfc-4987` §1
  > The SYN flooding attack is a denial-of-service method affecting hosts that run TCP server
  > processes. …
  > The basic idea is to exploit this behavior by causing a host to retain enough state for bogus
  > half-connections that there are no resources left to establish new legitimate connections.
- `rfc-9293` §7
  > Other attacks are focused on exhausting the resources of a TCP server. Examples include SYN
  > flooding [32]
- Note: Both documents say that flooding a server with SYNs is an attack on its resources and give it this name. The detail that the handshakes are never finished is spelled out in RFC 4987.
- Note: Currency, checked 2026-12-25: RFC 4987 is Informational, not obsoleted; RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].steps[1].deep[0] (step "sequence-and-acknowledgement", Go deeper) — ✅

Lesson: text: Sequence numbers count bytes, not pieces, and really start from the random number chosen in the handshake; here they start at 1 to stay readable.

- `rfc-9293` §3.1
  > The sequence number of the first data octet in this segment (except when the SYN flag is set).
  > If SYN is set, the sequence number is the initial sequence number (ISN) and the first data octet
  > is ISN+1.
- `rfc-9293` §3.4
  > every octet of data sent over a TCP connection has a sequence number. Since every octet is
  > sequenced, each of them can be acknowledged.
- `rfc-9293` §3.4.1
  > where M is the 4 microsecond timer, and F() is a pseudorandom function (PRF) of the connection's
  > identifying parameters
- `rfc-9293` §3.4.1
  > The initial send sequence number (ISS) is chosen by the data sending TCP peer, and the initial
  > receive sequence number (IRS) is learned during the connection-establishing procedure.
- Note: RFC 9293 defines sequence numbers and the initial one.
- Note: "Random" is looser than the source, as in the handshake step. The first data byte is one more than the number chosen, which the lesson says in "fact-numbers".
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].steps[1].deep[1] (step "sequence-and-acknowledgement", Go deeper) — ✅

Lesson: text: The ACK number is the next byte expected, so ACK 121 means bytes 1 to 120 arrived.

- `rfc-9293` §3.1
  > If the ACK control bit is set, this field contains the value of the next sequence number the
  > sender of the segment is expecting to receive.
- Note: RFC 9293 defines the acknowledgment number.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].steps[1].deep[2] (step "sequence-and-acknowledgement", Go deeper) — ✅

Lesson: text: If no ACK comes back in time, the sender assumes the piece was lost and sends it again.

- `rfc-9293` §3.10.8
  > For any state if the retransmission timeout expires on a segment in the retransmission queue,
  > send the segment at the front of the retransmission queue again, reinitialize the retransmission
  > timer, and return.
- `rfc-6298` §2
  > RTO <- SRTT + max (G, K*RTTVAR)
- `rfc-6298` §2
  > Whenever RTO is computed, if it is less than 1 second, then the RTO SHOULD be rounded up to 1
  > second.
- Note: RFC 9293 defines what happens when the timer expires, and RFC 6298 defines the timer.
- Note: Leaves out that a late ACK can make the sender resend a piece that did arrive.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted; RFC 6298 is a Proposed Standard, not obsoleted.

### units[0].steps[2].deep[0] (step "packet-loss", Go deeper) — ✅

Lesson: text: Routers drop packets when their queues are full. That’s normal, not a fault.

- `rfc-7567` §2
  > accept packets for the queue until the maximum length is reached, then reject (drop) subsequent
  > incoming packets until the queue decreases because a packet from the queue has been transmitted.
- `rfc-7567` §2
  > This method has served the Internet well for years
- `rfc-5681` §3
  > the algorithms specified in this document work in terms of using loss as the signal of
  > congestion.
- `rfc-2914` §6.1
  > when congestion is heavy, and a router's buffers overflow, the router has no choice but to drop
  > arriving packets.
- Note: RFC 7567 and RFC 2914 each state the drop on a full queue. Both, with RFC 5681, treat it as the ordinary sign of congestion, not as a failure. Leaves out devices that drop or mark packets before the queue is full.
- Note: Currency, checked 2026-12-25: RFC 7567 is a Best Current Practice, not obsoleted; RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted; RFC 2914 is a Best Current Practice, updated by RFC 7141, not obsoleted.

### units[0].steps[2].deep[1] (step "packet-loss", Go deeper) — ✅

Lesson: text: The receiver keeps out-of-order segments in a buffer, and its window tells the sender how much more it can take, so a fast sender can’t swamp a slow receiver. That’s flow control.

- `rfc-9293` §3.10.7.4
  > Segments with higher beginning sequence numbers SHOULD be held for later processing (SHLD-31).
- `rfc-9293` §3.8.6
  > The window sent in each segment indicates the range of sequence numbers the sender of the window
  > (the data receiver) is currently prepared to accept. There is an assumption that this is related
  > to the data buffer space currently available for this connection.
- `rfc-9293` §3.9.1.4
  > Closing connections is intended to be a graceful operation in the sense that outstanding SENDs
  > will be transmitted (and retransmitted), as flow control permits, until all have been serviced.
- `rfc-2018` §3
  > The SACK option is to be sent by a data receiver to inform the data sender of non-contiguous
  > blocks of data that have been received and queued.
- `rfc-5681` §3.1
  > the receiver's advertised window (rwnd) is a receiver-side limit on the amount of outstanding
  > data.
- Note: RFC 9293 defines the window field and the handling of segments that arrive early. Its Close section uses the name flow control for the limit on what may be sent.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted; RFC 2018 is a Proposed Standard, not obsoleted; RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted.

### units[0].steps[3].deep[0] (step "duplicate-ack-and-sack", Go deeper) — ✅

Lesson: text: After piece 1 the laptop had already sent ACK 1461.

- `rfc-9293` §3.8
  > When the receiver accepts a segment, it advances RCV.NXT and sends an acknowledgment.
- `rfc-9293` §3.8.6.3
  > An ACK SHOULD be generated for at least every second full-sized segment
- Note: RFC 9293 defines when a receiver acknowledges. By the numbering in the example, the byte after piece 1 is 1461.
- Note: Leaves out delayed ACKs: a receiver may hold the ACK for a single segment for a moment. Sending it at once, as this example does, is allowed.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].steps[3].deep[1] (step "duplicate-ack-and-sack", Go deeper) — ✅

Lesson: text: Three duplicate ACKs make the sender resend at once instead of waiting for its timer (fast retransmit). Today’s TCPs also use time (RACK): a piece still missing a short while after a later one arrived counts as lost, so here one duplicate ACK is enough.

- `rfc-5681` §3.2
  > After receiving 3 duplicate ACKs, TCP performs a retransmission of what appears to be the
  > missing segment, without waiting for the retransmission timer to expire.
- `rfc-8985` §1
  > it is RECOMMENDED as an alternative to that earlier approach. …
  > Recent Acknowledgment (RACK) detects losses quickly using time-based inferences derived from ACK
  > feedback.
- `rfc-8985` §3.3.1
  > the sender considers a data segment S lost if both of these conditions are met: 1. Another data
  > segment sent later than S has been delivered. 2. S has not been delivered after the estimated
  > round-trip time plus the reordering window.
- `rfc-8985` §Acknowledgments
  > contributed to this document or the implementations in Linux, FreeBSD, Windows, and QUIC.
- Note: RFC 5681 defines fast retransmit and RFC 8985 defines RACK.
- Note: "Today's TCPs" is general: RFC 8985 names implementations in Linux, FreeBSD and Windows. "A short while" stands for the reordering window.
- Note: Currency, checked 2026-12-25: RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted; RFC 8985 is a Proposed Standard, not obsoleted.

### units[0].steps[3].deep[2] (step "duplicate-ack-and-sack", Go deeper) — ✅

Lesson: text: SACK lists the ranges received, so only the gap is resent.

- `rfc-2018` §1
  > With selective acknowledgments, the data receiver can inform the sender about all segments that
  > have arrived successfully, so the sender need retransmit only the segments that have actually
  > been lost.
- `rfc-2018` §3
  > This option contains a list of some of the blocks of contiguous sequence space occupied by data
  > that has been received and queued within the window.
- Note: RFC 2018 defines the SACK option.
- Note: Leaves out that one option has room for only a few ranges.
- Note: Currency, checked 2026-12-25: RFC 2018 is a Proposed Standard, not obsoleted.

### units[0].steps[3].deep[3] (step "duplicate-ack-and-sack", Go deeper) — ✅

Lesson: text: Loss is also a sign of a crowded network, so TCP slows down for a while, then speeds up again: congestion control.

- `rfc-5681` §3.2
  > transmission must continue using a reduced cwnd, since loss is an indication of congestion
- `rfc-5681` §3.1
  > During congestion avoidance, cwnd is incremented by roughly 1 full-sized segment per round-trip
  > time (RTT). Congestion avoidance continues until congestion is detected.
- `rfc-5681` §3
  > the algorithms specified in this document work in terms of using loss as the signal of
  > congestion.
- `rfc-2914` §3.2
  > Because TCP "backs off" during congestion, a large number of TCP connections can share a single,
  > congested link in such a way that bandwidth is shared reasonably equitably among similarly
  > situated flows.
- Note: RFC 5681 defines TCP congestion control. RFC 9438 (CUBIC) updates how fast the window grows and keeps the slow-down on loss and the growth after it.
- Note: Currency, checked 2026-12-25: RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted; RFC 2914 is a Best Current Practice, updated by RFC 7141, not obsoleted.

### units[0].steps[4].deep[0] (step "retransmission", Go deeper) — ✅

Lesson: text: Only the missing segment was resent, not the whole page.

- `rfc-2018` §1
  > With selective acknowledgments, the data receiver can inform the sender about all segments that
  > have arrived successfully, so the sender need retransmit only the segments that have actually
  > been lost.
- `rfc-2018` §3
  > The SACK option is to be sent by a data receiver to inform the data sender of non-contiguous
  > blocks of data that have been received and queued.
- Note: RFC 2018 defines the SACK option and what it lets the sender skip.
- Note: Currency, checked 2026-12-25: RFC 2018 is a Proposed Standard, not obsoleted.

### units[0].steps[4].deep[1] (step "retransmission", Go deeper) — ✅

Lesson: text: Without SACK, the sender might resend everything after the gap.

- `rfc-2018` §1
  > This forces the sender to either wait a roundtrip time to find out about each lost packet, or to
  > unnecessarily retransmit segments which have been correctly received
- Note: RFC 2018 defines SACK and states what it corrects. "Might" is right: the other outcome the RFC gives is a slower, one-at-a-time recovery.
- Note: Currency, checked 2026-12-25: RFC 2018 is a Proposed Standard, not obsoleted.

### units[0].steps[4].deep[2] (step "retransmission", Go deeper) — ✅

Lesson: text: Retransmission costs about one extra round trip, and loss also makes TCP slow down, which is why lossy networks are slow even when nothing is lost for good.

- `rfc-8985` §1.1
  > The time elapsed in fast recovery can be just one round trip, e.g., if the sender uses
  > SACK-based recovery [RFC6675] and the number of lost segments is small.
- `rfc-8985` §1.1
  > The sender also halves the congestion window during the recovery.
- `rfc-2018` §1
  > This forces the sender to either wait a roundtrip time to find out about each lost packet, or to
  > unnecessarily retransmit segments which have been correctly received
- `rfc-2018` §1
  > Multiple packet losses from a window of data can have a catastrophic effect on TCP throughput.
- `rfc-5681` §3.2
  > This ACK should be the acknowledgment elicited by the retransmission from step 3, one RTT after
  > the retransmission
- `rfc-5681` §3.2
  > transmission must continue using a reduced cwnd, since loss is an indication of congestion
- Note: The round trip is in RFC 8985 and RFC 5681, the slow-down in both, and the lost throughput in RFC 2018. Leaves out a loss that is found only by the timer, which costs more.
- Note: Currency, checked 2026-12-25: RFC 8985 is a Proposed Standard, not obsoleted; RFC 2018 is a Proposed Standard, not obsoleted; RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted.

### units[0].steps[5].deep[0] (step "connection-teardown", Go deeper) — ✅

Lesson: text: Each direction closes on its own, so a close is often four messages (FIN, ACK, FIN, ACK); here the server combines its ACK and its FIN.

- `rfc-9293` §3.6.1
  > Since the two directions of a TCP connection are closed independently, it is possible for a
  > connection to be "half closed"
- `rfc-9293` §3.6
  > When the other TCP peer has both acknowledged the FIN and sent a FIN of its own, the first TCP
  > peer can ACK this FIN.
- `rfc-9293` §3.10.7.4
  > If our FIN has been ACKed (perhaps in this segment), then enter TIME-WAIT, start the time-wait
  > timer, turn off the other timers
- Note: RFC 9293 defines the close. Its Figure 12 shows the four-message form, and the FIN-WAIT-1 rule covers a FIN that also carries the ACK.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].steps[5].deep[1] (step "connection-teardown", Go deeper) — ✅

Lesson: text: The side that closes first waits a short while (TIME-WAIT) in case its last ACK got lost.

- `rfc-9293` §3.10.7.4
  > The only thing that can arrive in this state is a retransmission of the remote FIN. Acknowledge
  > it, and restart the 2 MSL timeout.
- `rfc-9293` §3.6.1
  > When a connection is closed actively, it MUST linger in the TIME-WAIT state for a time 2xMSL
  > (Maximum Segment Lifetime) (MUST-13).
- Note: RFC 9293 defines TIME-WAIT. A FIN sent again means that the last ACK did not arrive. Leaves out the other reason for the wait, keeping old segments out of a new connection.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].steps[5].deep[2] (step "connection-teardown", Go deeper) — ✅

Lesson: text: An RST message ends a connection abruptly instead.

- `rfc-9293` §3.6
  > A TCP connection may terminate in two ways: (1) the normal TCP close sequence using a FIN
  > handshake (Figure 12), and (2) an "abort" in which one or more RST segments are sent and the
  > connection state is immediately discarded.
- Note: RFC 9293 defines the reset.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.lead[0] ("lead-1") — ✅

Lesson: text: TCP gives reliable, in-order delivery over a network that can lose data: every byte is numbered, every arrival is confirmed, and a lost piece is sent again.

- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §2.2
  > TCP reliability consists of detecting packet losses (via sequence numbers) and errors (via
  > per-segment checksums), as well as correction via retransmission.
- `rfc-9293` §3.4
  > every octet of data sent over a TCP connection has a sequence number. Since every octet is
  > sequenced, each of them can be acknowledged.
- Note: RFC 9293 defines the service and its sequence and acknowledgment numbers. One ACK often confirms several arrivals, which the claim leaves out.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.terms[0] ("term-handshake") — ✅

Lesson: idea: Three messages that open a connection; name: Three-way handshake

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §3.4.1
  > Because steps 2 and 3 can be combined in a single message this is called the three-way (or three
  > message) handshake (3WHS).
- Note: RFC 9293 defines the handshake.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.terms[1] ("term-segment") — ✅

Lesson: idea: One piece of the data; name: Segment

- `rfc-9293` §4
  > In particular, a TCP segment is the unit of data transferred between a pair of TCP modules.
- Note: RFC 9293 defines the segment. Leaves out that a segment can carry no data.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.terms[2] ("term-seq") — ✅

Lesson: idea: The number on every byte; name: Sequence number

- `rfc-9293` §3.4
  > every octet of data sent over a TCP connection has a sequence number. Since every octet is
  > sequenced, each of them can be acknowledged.
- Note: RFC 9293 defines sequence numbers.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.terms[3] ("term-ack") — ✅

Lesson: idea: Confirms that everything before a given byte arrived; name: ACK

- `rfc-9293` §4
  > which indicates that the acknowledgment field of this segment specifies the next sequence number
  > the sender of this segment is expecting to receive, hence acknowledging receipt of all previous
  > sequence numbers.
- `rfc-9293` §3.4
  > The acknowledgment mechanism employed is cumulative so that an acknowledgment of sequence number
  > X indicates that all octets up to but not including X have been received.
- Note: RFC 9293 defines the acknowledgment.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.terms[4] ("term-dupack") — ✅

Lesson: idea: The same ACK again: something’s missing; name: Duplicate ACK

- `rfc-5681` §2
  > the acknowledgment number is equal to the greatest acknowledgment received on the given
  > connection …
  > a TCP that utilizes selective acknowledgments (SACKs) [RFC2018, RFC2883] can leverage the SACK
  > information to determine when an incoming ACK is a "duplicate"
- `rfc-5681` §3.2
  > The purpose of this ACK is to inform the sender that a segment was received out-of-order and
  > which sequence number is expected. …
  > First, they can be caused by dropped segments.
- `rfc-5681` §3.2
  > duplicate ACKs can be caused by the re-ordering of data segments by the network
- Note: RFC 5681 defines the duplicate acknowledgment. "Missing" leaves out that the piece may only be late.
- Note: Currency, checked 2026-12-25: RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted.

### units[0].learn.terms[5] ("term-sack") — ✅

Lesson: idea: A list of the later data that did arrive; name: SACK

- `rfc-2018` §1
  > With selective acknowledgments, the data receiver can inform the sender about all segments that
  > have arrived successfully, so the sender need retransmit only the segments that have actually
  > been lost.
- `rfc-2018` §3
  > This option contains a list of some of the blocks of contiguous sequence space occupied by data
  > that has been received and queued within the window.
- Note: RFC 2018 defines the SACK option.
- Note: Currency, checked 2026-12-25: RFC 2018 is a Proposed Standard, not obsoleted.

### units[0].learn.terms[6] ("term-retransmission") — ✅

Lesson: idea: Sending a lost piece again; name: Retransmission

- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion, TCP
  > uses retransmission to ensure delivery of every segment.
- `rfc-9293` §2.2
  > TCP reliability consists of detecting packet losses (via sequence numbers) and errors (via
  > per-segment checksums), as well as correction via retransmission.
- Note: RFC 9293 defines retransmission as the way TCP repairs loss.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.terms[7] ("term-fin") — ✅

Lesson: idea: Closing the connection on purpose; name: FIN

- `rfc-9293` §3.1
  > No more data from sender.
- `rfc-9293` §4
  > A control bit (finis) occupying one sequence number, which indicates that the sender will send
  > no more data or control occupying sequence space.
- `rfc-9293` §3.6
  > A TCP connection may terminate in two ways: (1) the normal TCP close sequence using a FIN
  > handshake (Figure 12), and (2) an "abort" in which one or more RST segments are sent and the
  > connection state is immediately discarded.
- Note: RFC 9293 defines the FIN bit and the normal close it starts.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.pattern ("pattern") — ✅

Lesson: names: Handshake, Sequence, Acknowledge, Retransmit, Teardown; note: A TCP connection goes this way, though Retransmit comes only when a piece is lost, and an RST can end it abruptly instead. The middle three repeat for as long as data flows.

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §3.4
  > every octet of data sent over a TCP connection has a sequence number. Since every octet is
  > sequenced, each of them can be acknowledged.
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion, TCP
  > uses retransmission to ensure delivery of every segment.
- `rfc-9293` §3.8
  > When the receiver accepts a segment, it advances RCV.NXT and sends an acknowledgment.
- `rfc-9293` §3.6
  > A TCP connection may terminate in two ways: (1) the normal TCP close sequence using a FIN
  > handshake (Figure 12), and (2) an "abort" in which one or more RST segments are sent and the
  > connection state is immediately discarded.
- Note: RFC 9293 defines each of these stages. "Only when a piece is lost" leaves out the rarer case of a piece resent because it, or its ACK, was late.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.why[0] ("why-1") — ✅

Lesson: text: Without TCP, every app would have to notice lost data and fix the gaps itself. With it, a browser asks for a page and gets all of it, in order, even when the network drops part of it.

- `rfc-8085` §3.3
  > Application designers are generally aware that UDP does not provide any reliability, e.g., it
  > does not retransmit any lost packets. …
  > Applications that do require reliable message delivery MUST implement an appropriate mechanism
  > themselves.
- `rfc-8085` §3.3
  > an application that requires reliable and ordered message delivery SHOULD whenever possible
  > choose an IETF standard transport protocol that provides these features.
- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §2.2
  > TCP reliability consists of detecting packet losses (via sequence numbers) and errors (via
  > per-segment checksums), as well as correction via retransmission.
- Note: RFC 9293 defines the service. "Every app" is general: it leaves out apps that can live with gaps, and other transports that do the same job, such as QUIC.
- Note: Currency, checked 2026-12-25: RFC 8085 is a Best Current Practice, updated by RFC 8899, not obsoleted; RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.deep[0] ("deep-speed", Learn's Go deeper) — ✅

Lesson: text: TCP also manages speed. Flow control stops a fast sender swamping a slow receiver (the window).

- `rfc-9293` §3.8.6
  > The window sent in each segment indicates the range of sequence numbers the sender of the window
  > (the data receiver) is currently prepared to accept. There is an assumption that this is related
  > to the data buffer space currently available for this connection.
- `rfc-9293` §3.9.1.4
  > Closing connections is intended to be a graceful operation in the sense that outstanding SENDs
  > will be transmitted (and retransmitted), as flow control permits, until all have been serviced.
- `rfc-5681` §3.1
  > the receiver's advertised window (rwnd) is a receiver-side limit on the amount of outstanding
  > data.
- Note: RFC 9293 defines the window.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted; RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted.

### units[0].learn.deep[1] ("deep-congestion", Learn's Go deeper) — ✅

Lesson: text: Congestion control backs off when packets are lost and speeds up when they aren’t, so everyone shares the network fairly.

- `rfc-5681` §3.2
  > transmission must continue using a reduced cwnd, since loss is an indication of congestion
- `rfc-5681` §3.1
  > During congestion avoidance, cwnd is incremented by roughly 1 full-sized segment per round-trip
  > time (RTT). Congestion avoidance continues until congestion is detected.
- `rfc-2914` §3.2
  > Because TCP "backs off" during congestion, a large number of TCP connections can share a single,
  > congested link in such a way that bandwidth is shared reasonably equitably among similarly
  > situated flows.
- `rfc-8085` §1
  > The establishment of a degree of fairness, i.e., allowing multiple flows to share the capacity
  > of a path reasonably equitably.
- Note: RFC 5681 defines TCP congestion control. "Everyone" and "fairly" are looser than the sources, which speak of rough fairness between similar flows.
- Note: Currency, checked 2026-12-25: RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted; RFC 2914 is a Best Current Practice, updated by RFC 7141, not obsoleted; RFC 8085 is a Best Current Practice, updated by RFC 8899, not obsoleted.

### units[0].learn.deep[2] ("deep-header", Learn's Go deeper) — ✅

Lesson: text: The header is 20 to 60 bytes: ports, sequence and ACK numbers, flags (such as SYN, ACK, FIN and RST), window and checksum.

- `rfc-9293` §3.1
  > Data Offset (DOffset): 4 bits
- `rfc-9293` §3.1
  > The number of 32-bit words in the TCP header. This indicates where the data begins.
- `rfc-9293` §3.1
  > The source port number. …
  > The checksum field is the 16-bit ones' complement of the ones' complement sum of all 16-bit
  > words in the header and text.
- `rfc-9293` §3.1
  > The number of data octets beginning with the one indicated in the acknowledgment field that the
  > sender of this segment is willing to accept.
- `rfc-9293` §3.1
  > The control bits are also known as "flags". …
  > The currently assigned control bits are CWR, ECE, URG, ACK, PSH, RST, SYN, and FIN.
- `rfc-9293` §3.7.1
  > TCPhdrsize is the size of the fixed TCP header and any options. This is 20 in the (rare) case
  > that no options are present but may be larger if TCP Options are to be sent.
- `rfc-2018` §3
  > the 40 bytes available for TCP options can specify a maximum of 4 blocks.
- Note: RFC 9293 defines the header. A 4-bit count of 32-bit words allows at most 60 bytes, the fixed 20 plus 40 of options. Leaves out the urgent pointer and the options.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted; RFC 2018 is a Proposed Standard, not obsoleted.

### units[0].learn.facts[0] ("fact-flags") — ✅

Lesson: label: Some flags; value: SYN, ACK, FIN, RST, PSH, URG

- `rfc-9293` §3.1
  > The control bits are also known as "flags". …
  > The currently assigned control bits are CWR, ECE, URG, ACK, PSH, RST, SYN, and FIN.
- Note: RFC 9293 defines the flags. "Some" is right: CWR and ECE are left out.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.facts[1] ("fact-header") — ✅

Lesson: label: Header; value: 20–60 bytes

- `rfc-9293` §3.1
  > Data Offset (DOffset): 4 bits
- `rfc-9293` §3.1
  > The number of 32-bit words in the TCP header. This indicates where the data begins.
- `rfc-9293` §3.7.1
  > TCPhdrsize is the size of the fixed TCP header and any options. This is 20 in the (rare) case
  > that no options are present but may be larger if TCP Options are to be sent.
- `rfc-2018` §3
  > the 40 bytes available for TCP options can specify a maximum of 4 blocks.
- Note: RFC 9293 defines the header length. A 4-bit count of 32-bit words allows at most 60 bytes.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted; RFC 2018 is a Proposed Standard, not obsoleted.

### units[0].learn.facts[2] ("fact-ports") — ✅

Lesson: label: Common ports; value: 80 HTTP, 443 HTTPS, 22 SSH, 25 SMTP

- `iana-ports` §Registry
  > ssh 22 tcp The Secure Shell (SSH) …
  > smtp 25 tcp Simple Mail Transfer …
  > http 80 tcp World Wide Web HTTP …
  > https 443 tcp http protocol over TLS/SSL
- Note: The IANA registry is what assigns these port numbers.
- Note: Currency, checked 2026-12-25: iana-ports is live.

### units[0].learn.facts[3] ("fact-vs-udp") — ✅

Lesson: label: Versus UDP; value: slower to start, but nothing goes missing

- `rfc-8085` §1
  > UDP communication consequently does not incur connection establishment and teardown overheads
- `rfc-8085` §3
  > efficient data transmission that quickly compensates for the initial connection setup delay
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion, TCP
  > uses retransmission to ensure delivery of every segment.
- Note: RFC 9293 defines TCP's delivery. Leaves out a connection that breaks before everything has arrived.
- Note: Currency, checked 2026-12-25: RFC 8085 is a Best Current Practice, updated by RFC 8899, not obsoleted; RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.facts[4] ("fact-defined") — ✅

Lesson: label: Defined in; value: RFC 9293, Transmission Control Protocol

- `rfc-9293` §Abstract
  > This document specifies the Transmission Control Protocol (TCP). …
  > This document obsoletes RFC 793
- Note: RFC 9293 is Internet Standard 7, the current document that defines TCP.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.facts[5] ("fact-rides") — ✅

Lesson: label: Rides on; value: IP; each segment is sent inside an IP datagram

- `rfc-9293` §2.2
  > The application byte-stream is conveyed over the network via TCP segments, with each TCP segment
  > sent as an Internet Protocol (IP) datagram.
- Note: RFC 9293 defines how segments are carried.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.facts[6] ("fact-used") — ✅

Lesson: label: Used for; value: things that must arrive whole: web pages (except over HTTP/3), email, files

- `rfc-9110` §4.3.2
  > a client MAY attempt access by resolving the host identifier to an IP address, establishing a
  > TCP connection to that address on the indicated port, and sending over that connection an HTTP
  > request message
- `rfc-9112` §9
  > indicates a default connection of TCP over IP, with a default TCP port of 80
- `rfc-5321` §4.5.4.2
  > This requires the support of multiple incoming TCP connections for SMTP.
- `rfc-959` §8
  > The FTP control connection is established via TCP between the user process port U and the server
  > process port L.
- `rfc-8085` §3.3
  > an application that requires reliable and ordered message delivery SHOULD whenever possible
  > choose an IETF standard transport protocol that provides these features.
- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9114` §1
  > HTTP/3 supports the same semantics over a new transport protocol: QUIC.
- `rfc-9000` §1
  > QUIC packets are carried in UDP datagrams [UDP] to better facilitate deployment in existing
  > systems and networks.
- Note: RFC 9110 and RFC 9112 define HTTP over TCP, RFC 5321 SMTP, RFC 959 FTP, RFC 9114 HTTP/3 and RFC 9293 TCP's service. "Email" and "files" are general names for what those protocols carry.
- Note: Currency, checked 2026-12-25: RFC 9110 is an Internet Standard, not obsoleted; RFC 9112 is an Internet Standard, updated by RFC 9931, not obsoleted; RFC 5321 is a Draft Standard, updated by RFC 7504, not obsoleted; RFC 959 is an Internet Standard, updated by later RFCs, not obsoleted; RFC 8085 is a Best Current Practice, updated by RFC 8899, not obsoleted; RFC 9293 is an Internet Standard (STD 7), not obsoleted; RFC 9114 is a Proposed Standard, not obsoleted; RFC 9000 is a Proposed Standard, not obsoleted.

### units[0].learn.facts[7] ("fact-promises") — ✅

Lesson: label: Promises; value: every byte, in order, once

- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §3.4
  > every octet of data sent over a TCP connection has a sequence number. Since every octet is
  > sequenced, each of them can be acknowledged.
- `rfc-9293` §3.4
  > This mechanism allows for straightforward duplicate detection in the presence of retransmission.
- Note: RFC 9293 defines the service. Leaves out a connection that breaks partway.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.facts[8] ("fact-segment") — ✅

Lesson: label: Pieces; value: segments, usually up to 1460 bytes of data

- `rfc-9293` §3.7.1
  > The MSS value to be sent in an MSS Option should be equal to the effective MTU minus the fixed
  > IP and TCP headers.
- `microsoft-azure-tcpip-tuning` §TCP MSS window scaling and PMTUD
  > The IP header and the TCP header are 20 bytes each, or 40 bytes total. An interface with an MTU
  > of 1,500 has an MSS of 1,460.
- Note: RFC 9293 defines the maximum segment size as the network's packet limit less the 20-byte IP and TCP headers. Microsoft's page works that out as 1460 for the common 1500-byte limit. TCP options in a segment make it a little smaller, which "up to" allows.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted; microsoft-azure-tcpip-tuning is live.

### units[0].learn.facts[9] ("fact-osi") — ✅

Lesson: label: OSI layer; value: 4, transport

- `cloudflare-network-layers` §Network Layers
  > 4 Transport layer TCP/UDP
- `microsoft-azure-lb` §Introduction
  > Use Azure Load Balancer when you need to distribute Layer 4 TCP or UDP traffic across VMs or
  > virtual machine scale sets.
- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > Azure Load Balancer operates at layer 4 of the Open Systems Interconnection (OSI) model.
- Note: Two vendors, Cloudflare and Microsoft, each place this protocol at layer 4 of the OSI model. The two Microsoft citations are one source. RFC 9293 also calls it a transport-layer protocol.
- Note: Currency, checked 2026-12-25: cloudflare-network-layers is live; microsoft-azure-lb is live.

### units[0].learn.facts[10] ("fact-network") — ✅

Lesson: label: The network; value: carries pieces and makes no promises: a piece can be lost, arrive twice or come out of order

- `rfc-791` §1.4
  > The internet protocol does not provide a reliable communication facility. There are no
  > acknowledgments either end-to-end or hop-by-hop. …
  > There are no retransmissions.
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion, TCP
  > uses retransmission to ensure delivery of every segment.
- `rfc-9293` §3.8
  > Duplicate segments may arrive due to network or TCP retransmission.
- `rfc-8085` §3.3
  > an application may receive multiple copies of the same UDP datagram …
  > This can cause reordering, where UDP datagrams arrive at the receiver in an order different from
  > the transmission order.
- `rfc-5681` §3.2
  > duplicate ACKs can be caused by the re-ordering of data segments by the network
- Note: RFC 791 defines IP's service, which gives no guarantee of delivery. RFC 9293 defines how TCP deals with loss and duplicates.
- Note: Currency, checked 2026-12-25: RFC 791 is an Internet Standard, updated by later RFCs, not obsoleted; RFC 9293 is an Internet Standard (STD 7), not obsoleted; RFC 8085 is a Best Current Practice, updated by RFC 8899, not obsoleted; RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted.

### units[0].learn.facts[11] ("fact-handshake") — ✅

Lesson: label: Opens with; value: a three-way handshake (SYN, SYN-ACK, ACK), which sets up a connection, an agreed two-way path for data between two computers; setting it up takes one round trip, before any data moves

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §3.5
  > In line 3, TCP Peer B sends a SYN and acknowledges the SYN it received from TCP Peer A.
- `rfc-9293` §3.5
  > At line 4, TCP Peer A responds with an empty segment containing an ACK for TCP Peer B's SYN; and
  > in line 5, TCP Peer A sends some data.
- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections
- `rfc-7413` §1
  > Current TCP only permits data exchange after the three-way handshake (3WHS) [RFC793], which adds
  > one RTT to network latency.
- Note: RFC 9293 defines the connection and the handshake. Leaves out TCP Fast Open and data carried in a SYN, which are rare.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted; RFC 7413 is Experimental, not obsoleted.

### units[0].learn.facts[12] ("fact-numbers") — ✅

Lesson: label: Starting numbers; value: Each side’s starting sequence number, the number it counts its bytes from, is chosen and shared in the handshake and is hard to guess; the example shows it as 0. The SYN uses that number up, so the first byte of data is number 1, and an ACK names the next byte expected.

- `rfc-9293` §3.1
  > The sequence number of the first data octet in this segment (except when the SYN flag is set).
  > If SYN is set, the sequence number is the initial sequence number (ISN) and the first data octet
  > is ISN+1.
- `rfc-9293` §3.1
  > If the ACK control bit is set, this field contains the value of the next sequence number the
  > sender of the segment is expecting to receive.
- `rfc-9293` §3.4
  > For sequence number purposes, the SYN is considered to occur before the first actual data octet
  > of the segment in which it occurs
- `rfc-9293` §3.4.1
  > The initial send sequence number (ISS) is chosen by the data sending TCP peer, and the initial
  > receive sequence number (IRS) is learned during the connection-establishing procedure.
- `rfc-9293` §3.4.1
  > F() MUST NOT be computable from the outside (MUST-9), or an attacker could still guess at
  > sequence numbers from the ISN used for some other connection.
- Note: RFC 9293 defines the initial sequence number and the numbering that follows it.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.facts[13] ("fact-timer") — ✅

Lesson: label: No ACK in time; value: when the sender’s timer runs out it sends the piece again; the timer is longer than a round trip, by the standard at least 1 second

- `rfc-6298` §2
  > RTO <- SRTT + max (G, K*RTTVAR)
- `rfc-6298` §2
  > Whenever RTO is computed, if it is less than 1 second, then the RTO SHOULD be rounded up to 1
  > second.
- `rfc-8985` §1.1
  > The RTO timer interval is conservatively the smoothed RTT (SRTT) plus four times the RTT
  > variation, and is lower bounded to 1 second [RFC6298].
- `rfc-9293` §3.10.8
  > For any state if the retransmission timeout expires on a segment in the retransmission queue,
  > send the segment at the front of the retransmission queue again, reinitialize the retransmission
  > timer, and return.
- Note: RFC 6298 defines the timer and RFC 9293 what happens when it expires. "By the standard" is right: some systems use a shorter minimum.
- Note: Currency, checked 2026-12-25: RFC 6298 is a Proposed Standard, not obsoleted; RFC 8985 is a Proposed Standard, not obsoleted; RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.facts[14] ("fact-loss") — ✅

Lesson: label: A lost piece; value: can be lost on the way, perhaps dropped by a busy router whose queue is full. That’s normal, not a fault: TCP takes it as a sign of a crowded network.

- `rfc-7567` §2
  > accept packets for the queue until the maximum length is reached, then reject (drop) subsequent
  > incoming packets until the queue decreases because a packet from the queue has been transmitted.
- `rfc-7567` §2
  > This method has served the Internet well for years
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion, TCP
  > uses retransmission to ensure delivery of every segment.
- `rfc-5681` §3
  > the algorithms specified in this document work in terms of using loss as the signal of
  > congestion.
- `rfc-2914` §6.1
  > when congestion is heavy, and a router's buffers overflow, the router has no choice but to drop
  > arriving packets.
- Note: RFC 5681 defines loss as TCP's signal of congestion, and RFC 9293 names loss as something TCP must repair.
- Note: Currency, checked 2026-12-25: RFC 7567 is a Best Current Practice, not obsoleted; RFC 9293 is an Internet Standard (STD 7), not obsoleted; RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted; RFC 2914 is a Best Current Practice, updated by RFC 7141, not obsoleted.

### units[0].learn.facts[15] ("fact-hold") — ✅

Lesson: label: Held pieces; value: TCP delivers bytes in order, so when one piece is lost, the data behind it waits until it is sent again.

- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §3.10.7.4
  > Segments are processed in sequence.
- `rfc-9293` §3.10.7.4
  > Segments with higher beginning sequence numbers SHOULD be held for later processing (SHLD-31).
- Note: RFC 9293 defines in-order delivery and the holding of early segments.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.facts[16] ("fact-fast") — ✅

Lesson: label: Fast resend; value: Three duplicate ACKs make the sender resend at once instead of waiting for its timer (fast retransmit). Today’s TCPs also use time: once a piece sent later has arrived, an earlier piece still missing a short while after is treated as lost and sent again (RACK). So here one duplicate ACK with its SACK is enough.

- `rfc-5681` §3.2
  > After receiving 3 duplicate ACKs, TCP performs a retransmission of what appears to be the
  > missing segment, without waiting for the retransmission timer to expire.
- `rfc-8985` §1
  > it is RECOMMENDED as an alternative to that earlier approach. …
  > Recent Acknowledgment (RACK) detects losses quickly using time-based inferences derived from ACK
  > feedback.
- `rfc-8985` §3.3.1
  > the sender considers a data segment S lost if both of these conditions are met: 1. Another data
  > segment sent later than S has been delivered. 2. S has not been delivered after the estimated
  > round-trip time plus the reordering window.
- `rfc-8985` §3.1
  > RACK's key innovation is using per-segment transmission timestamps and widely deployed SACK
  > [RFC2018] options to conduct time-based inferences instead of inferring losses by counting ACKs
  > or SACKed sequences.
- `rfc-8985` §Acknowledgments
  > contributed to this document or the implementations in Linux, FreeBSD, Windows, and QUIC.
- Note: RFC 5681 defines fast retransmit and RFC 8985 defines RACK. RFC 8985's own example repairs losses after one ACK with a SACK.
- Note: Currency, checked 2026-12-25: RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted; RFC 8985 is a Proposed Standard, not obsoleted.

### units[0].learn.facts[17] ("fact-cost") — ✅

Lesson: label: Retransmission; value: costs about one extra round trip, and loss also makes TCP slow down, which is why a network that loses packets is slow even when nothing is lost for good.

- `rfc-8985` §1.1
  > The time elapsed in fast recovery can be just one round trip, e.g., if the sender uses
  > SACK-based recovery [RFC6675] and the number of lost segments is small.
- `rfc-8985` §1.1
  > The sender also halves the congestion window during the recovery.
- `rfc-2018` §1
  > This forces the sender to either wait a roundtrip time to find out about each lost packet, or to
  > unnecessarily retransmit segments which have been correctly received
- `rfc-2018` §1
  > Multiple packet losses from a window of data can have a catastrophic effect on TCP throughput.
- `rfc-5681` §3.2
  > This ACK should be the acknowledgment elicited by the retransmission from step 3, one RTT after
  > the retransmission
- `rfc-5681` §3.2
  > transmission must continue using a reduced cwnd, since loss is an indication of congestion
- Note: The round trip is in RFC 8985 and RFC 5681, the slow-down in both, and the lost throughput in RFC 2018. Leaves out a loss that is found only by the timer, which costs more.
- Note: Currency, checked 2026-12-25: RFC 8985 is a Proposed Standard, not obsoleted; RFC 2018 is a Proposed Standard, not obsoleted; RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted.

### units[0].learn.facts[18] ("fact-close") — ✅

Lesson: label: Closing; value: each direction closes on its own: each side sends a FIN, which means it has no more data to send, and the other ACKs it, often four messages; a side can send its ACK with its own FIN (FIN-ACK), making three. An RST ends a connection at once.

- `rfc-9293` §3.6.1
  > Since the two directions of a TCP connection are closed independently, it is possible for a
  > connection to be "half closed"
- `rfc-9293` §3.6
  > When the other TCP peer has both acknowledged the FIN and sent a FIN of its own, the first TCP
  > peer can ACK this FIN.
- `rfc-9293` §3.6
  > A TCP connection may terminate in two ways: (1) the normal TCP close sequence using a FIN
  > handshake (Figure 12), and (2) an "abort" in which one or more RST segments are sent and the
  > connection state is immediately discarded.
- `rfc-9293` §3.10.7.4
  > If our FIN has been ACKed (perhaps in this segment), then enter TIME-WAIT, start the time-wait
  > timer, turn off the other timers
- `rfc-9293` §3.1
  > No more data from sender.
- `rfc-9293` §3.8
  > once in the ESTABLISHED state, all segments must carry current acknowledgment information.
- Note: RFC 9293 defines the close, the FIN and the reset.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].learn.facts[19] ("fact-timewait") — ✅

Lesson: label: TIME-WAIT; value: twice the 2-minute segment lifetime (4 minutes by the standard)

- `rfc-9293` §3.4.2
  > For this specification the MSL is taken to be 2 minutes.
- `rfc-9293` §3.10.7.4
  > The only thing that can arrive in this state is a retransmission of the remote FIN. Acknowledge
  > it, and restart the 2 MSL timeout.
- Note: RFC 9293 defines TIME-WAIT and the segment lifetime. Many systems wait for less, which "by the standard" allows for.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].practice[0].options[0] (question "what-is-resent") — ✅

Lesson: text: All three pieces.; feedback: Not quite. The laptop said exactly what it had, so the server only resends the gap.; right: False

- `rfc-2018` §1
  > With selective acknowledgments, the data receiver can inform the sender about all segments that
  > have arrived successfully, so the sender need retransmit only the segments that have actually
  > been lost.
- `rfc-2018` §3
  > The SACK option is to be sent by a data receiver to inform the data sender of non-contiguous
  > blocks of data that have been received and queued.
- Note: RFC 2018 defines the SACK option. The option is wrong and the feedback says why.
- Note: Currency, checked 2026-12-25: RFC 2018 is a Proposed Standard, not obsoleted.

### units[0].practice[0].options[1] (question "what-is-resent") — ✅

Lesson: text: Only piece 2.; feedback: Right. The duplicate ACK and the SACK told it piece 2 was the only gap.; right: True

- `rfc-2018` §1
  > With selective acknowledgments, the data receiver can inform the sender about all segments that
  > have arrived successfully, so the sender need retransmit only the segments that have actually
  > been lost.
- `rfc-5681` §3.2
  > The purpose of this ACK is to inform the sender that a segment was received out-of-order and
  > which sequence number is expected. …
  > First, they can be caused by dropped segments.
- Note: RFC 2018 defines the SACK option. This is the right answer.
- Note: Currency, checked 2026-12-25: RFC 2018 is a Proposed Standard, not obsoleted; RFC 5681 is a Draft Standard, updated by RFC 9438, not obsoleted.

### units[0].practice[0].options[2] (question "what-is-resent") — ✅

Lesson: text: Nothing. The page just has a gap.; feedback: Not quite. TCP never hands over data with a gap in it. It resends the missing piece.; right: False

- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to applications.
- `rfc-9293` §3.10.7.4
  > Segments are processed in sequence.
- `rfc-9293` §3.10.7.4
  > Segments with higher beginning sequence numbers SHOULD be held for later processing (SHLD-31).
- `rfc-9293` §3.8
  > Because segments may be lost due to errors (checksum test failure) or network congestion, TCP
  > uses retransmission to ensure delivery of every segment.
- Note: RFC 9293 defines in-order delivery. The option is wrong and the feedback says why.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].practice[1].options[0] (question "handshake-for") — ✅

Lesson: text: It opens the connection, and each side confirms the other’s starting number.; feedback: Yes. After it, each side knows where the other’s numbering starts.; right: True

- `rfc-9293` §3.4.1
  > The synchronization requires each side to send its own initial sequence number and to receive a
  > confirmation of it in acknowledgment from the remote TCP peer.
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- Note: RFC 9293 defines the handshake. This is the right answer.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted.

### units[0].practice[1].options[1] (question "handshake-for") — ✅

Lesson: text: It encrypts the connection.; feedback: Not quite. Encryption is TLS’s job, after the handshake. TCP’s handshake only opens the connection.; right: False

- `rfc-9293` §7
  > there are no built-in cryptographic capabilities to support any form of confidentiality,
  > authentication, or other typical security functions. …
  > Applications typically utilize lower-layer (e.g., IPsec) and upper-layer (e.g., TLS) protocols
  > to provide security and privacy for TCP connections and application data carried in TCP.
- `rfc-9110` §4.3.3
  > establishing a TCP connection to that address on the indicated port, securing the connection
  > end-to-end by successfully initiating TLS over TCP with confidentiality and integrity protection
- Note: Both documents give the encryption to TLS, and RFC 9110 puts it after the TCP connection. The option is wrong and the feedback says why.
- Note: Currency, checked 2026-12-25: RFC 9293 is an Internet Standard (STD 7), not obsoleted; RFC 9110 is an Internet Standard, not obsoleted.

### units[0].practice[1].options[2] (question "handshake-for") — ✅

Lesson: text: It finds the server’s address.; feedback: Not quite. That’s DNS, before TCP starts. The handshake then opens a connection to that address.; right: False

- `rfc-1034` §5.2.1
  > Given a character string, the caller wants one or more 32 bit IP addresses. Under the DNS, it
  > translates into a request for type A RRs.
- `rfc-9110` §4.3.2
  > the registered name is an indirect identifier for use with a name resolution service, such as
  > DNS, to find an address for an appropriate origin server.
- `rfc-9110` §4.3.2
  > a client MAY attempt access by resolving the host identifier to an IP address, establishing a
  > TCP connection to that address on the indicated port, and sending over that connection an HTTP
  > request message
- `rfc-9293` §3.4.1
  > The synchronization requires each side to send its own initial sequence number and to receive a
  > confirmation of it in acknowledgment from the remote TCP peer.
- Note: RFC 1034 defines the lookup, RFC 9110 the order of lookup and connection for a web address, and RFC 9293 the handshake. The updates to RFC 1034 leave the name-to-address lookup in place. IPv6 addresses, which it predates, are left out.
- Note: Currency, checked 2026-12-25: RFC 1034 is an Internet Standard, updated by later RFCs, not obsoleted; RFC 9110 is an Internet Standard, not obsoleted; RFC 9293 is an Internet Standard (STD 7), not obsoleted.

## Traced, example and unbacked parts

- title (unbacked): ✅
- units[0].name (unbacked): ✅
- backing (the lesson's subtitle and summary) (traced): ✅
- units[0].backing (the unit's full name and purpose) (traced): ✅
- units[0].scene.backing (the scene) (traced): ✅
- units[0].overview.hookBacking (the Overview hook) (traced): ✅
- units[0].overview.backing (the Overview description) (traced): ✅
- units[0].overview.facts[0] (Overview fact "Used for") (traced): ✅
- units[0].overview.facts[1] (Overview fact "Starts with") (traced): ✅
- units[0].overview.facts[2] (Overview fact "Promises") (traced): ✅
- units[0].overview.facts[3] (Overview fact "Pieces") (traced): ✅
- units[0].overview.facts[4] (Overview fact "OSI layer") (traced): ✅
- units[0].overview.facts[5] (Overview fact "This example") (traced): ✅
- units[0].steps[0] (step "three-way-handshake") (traced): ✅
- units[0].steps[0].facts[0] (step "three-way-handshake", fact "From") (example): ✅
- units[0].steps[0].facts[1] (step "three-way-handshake", fact "To") (traced): ✅
- units[0].steps[0].facts[2] (step "three-way-handshake", fact "Messages") (traced): ✅
- units[0].steps[0].facts[3] (step "three-way-handshake", fact "Costs") (traced): ✅
- units[0].steps[0].events[0] (event "m1") (traced): ✅
- units[0].steps[0].events[1] (event "m2") (traced): ✅
- units[0].steps[0].events[2] (event "m3") (traced): ✅
- units[0].steps[1] (step "sequence-and-acknowledgement") (traced): ✅
- units[0].steps[1].facts[0] (step "sequence-and-acknowledgement", fact "Request") (traced): ✅
- units[0].steps[1].facts[1] (step "sequence-and-acknowledgement", fact "ACK") (traced): ✅
- units[0].steps[1].facts[2] (step "sequence-and-acknowledgement", fact "Waits for an ACK") (traced): ✅
- units[0].steps[1].facts[3] (step "sequence-and-acknowledgement", fact "No ACK in time") (traced): ✅
- units[0].steps[1].events[0] (event "m4") (traced): ✅
- units[0].steps[1].events[1] (event "m5") (traced): ✅
- units[0].steps[2] (step "packet-loss") (traced): ✅
- units[0].steps[2].facts[0] (step "packet-loss", fact "Piece 1") (traced): ✅
- units[0].steps[2].facts[1] (step "packet-loss", fact "Piece 2") (traced): ✅
- units[0].steps[2].facts[2] (step "packet-loss", fact "Piece 3") (traced): ✅
- units[0].steps[2].facts[3] (step "packet-loss", fact "Segment size") (traced): ✅
- units[0].steps[2].events[0] (event "m6") (traced): ✅
- units[0].steps[2].events[1] (event "pieces-1") (traced): ✅
- units[0].steps[2].events[2] (event "m7") (traced): ✅
- units[0].steps[2].events[3] (event "m8") (traced): ✅
- units[0].steps[2].events[4] (event "pieces-2") (traced): ✅
- units[0].steps[2].events[5] (event "pieces-3") (traced): ✅
- units[0].steps[3] (step "duplicate-ack-and-sack") (traced): ⚠️ What is wrong: the narrative gives the full name "selective acknowledgement" for SACK, and none of the Learn parts it traces to states that name ("term-sack" says only "SACK: A list of the later data that did arrive"). The name itself is true: RFC 2018 §1, cited by "term-sack", gives it. It passes once "term-sack" states the full name, or once the narrative uses only "SACK".
- units[0].steps[3].facts[0] (step "duplicate-ack-and-sack", fact "ACK") (traced): ✅
- units[0].steps[3].facts[1] (step "duplicate-ack-and-sack", fact "SACK") (traced): ✅
- units[0].steps[3].facts[2] (step "duplicate-ack-and-sack", fact "Means") (traced): ✅
- units[0].steps[3].facts[3] (step "duplicate-ack-and-sack", fact "Also") (traced): ✅
- units[0].steps[3].events[0] (event "m9") (traced): ✅
- units[0].steps[4] (step "retransmission") (traced): ⚠️ What is wrong: the narrative says that, once the gap is filled, the laptop passes all 4380 bytes to the browser. That gives piece 1 the wrong moment. Piece 1 arrived in order, with nothing missing before it, so it did not have to wait, and "fact-hold" says only that the data behind the lost piece waits. A beginner would believe that TCP gives the browser nothing until the whole page is in. It passes once the sentence says that the laptop passes pieces 2 and 3, the ones that had to wait (for example, "the gap is filled, and the laptop passes pieces 2 and 3 to the browser, in order").
- units[0].steps[4].facts[0] (step "retransmission", fact "Resent") (traced): ✅
- units[0].steps[4].facts[1] (step "retransmission", fact "ACK") (traced): ✅
- units[0].steps[4].facts[2] (step "retransmission", fact "To the browser") (traced): ✅
- units[0].steps[4].facts[3] (step "retransmission", fact "Extra time") (traced): ✅
- units[0].steps[4].events[0] (event "m10") (traced): ✅
- units[0].steps[4].events[1] (event "pieces-4") (traced): ✅
- units[0].steps[4].events[2] (event "pieces-5") (traced): ✅
- units[0].steps[4].events[3] (event "m11") (traced): ✅
- units[0].steps[5] (step "connection-teardown") (traced): ✅
- units[0].steps[5].facts[0] (step "connection-teardown", fact "Messages") (traced): ✅
- units[0].steps[5].facts[1] (step "connection-teardown", fact "Each direction") (traced): ✅
- units[0].steps[5].facts[2] (step "connection-teardown", fact "Abrupt end") (traced): ✅
- units[0].steps[5].facts[3] (step "connection-teardown", fact "Afterwards") (traced): ✅
- units[0].steps[5].events[0] (event "m12") (traced): ✅
- units[0].steps[5].events[1] (event "m13") (traced): ✅
- units[0].steps[5].events[2] (event "m14") (traced): ✅
- units[0].practice[0].prompt (question "what-is-resent") (unbacked): ✅
- units[0].practice[1].prompt (question "handshake-for") (unbacked): ✅

## Sources

- `cloudflare-network-layers`: current, checked 2026-12-25: the page is live, last updated 2026-10-12.
- `iana-ports`: current, checked 2026-12-25: the live registry, last updated 2026-12-24.
- `microsoft-azure-lb`: current, checked 2026-12-25: the page is live, last updated 2026-08-21, and describes the current product.
- `microsoft-azure-tcpip-tuning`: current, checked 2026-12-25: the page is live, updated 2026-11-18.
- `rfc-1034`: current, checked 2026-12-25: the RFC Editor lists it as an Internet Standard, updated by later RFCs, with nothing that obsoletes it. The updates I read concern caching, wildcards, zone transfer, security and server behaviour, not what an address lookup is for.
- `rfc-2018`: current, checked 2026-12-25: the RFC Editor lists it as a Proposed Standard, with nothing that obsoletes it.
- `rfc-2914`: current, checked 2026-12-25: the RFC Editor lists it as a Best Current Practice, updated by RFC 7141, with nothing that obsoletes it. RFC 7141 concerns packet size and congestion signals only.
- `rfc-4987`: current, checked 2026-12-25: the RFC Editor lists it as Informational, with nothing that obsoletes it.
- `rfc-5321`: current, checked 2026-12-25: the RFC Editor lists it as a Draft Standard, updated by RFC 7504, with nothing that obsoletes it. Its successor is approved and in the RFC Editor's queue (the IANA registry already points to it), but it is not published, so RFC 5321 is still the current one.
- `rfc-5681`: current, checked 2026-12-25: the RFC Editor lists it as a Draft Standard, updated by RFC 9438, with nothing that obsoletes it. RFC 9438 changes how the window grows and keeps the back-off on loss.
- `rfc-6298`: current, checked 2026-12-25: the RFC Editor lists it as a Proposed Standard, with nothing that obsoletes it.
- `rfc-7413`: current, checked 2026-12-25: the RFC Editor lists it as Experimental, with nothing that obsoletes it. It is cited only for what ordinary TCP does.
- `rfc-7567`: current, checked 2026-12-25: the RFC Editor lists it as a Best Current Practice, with nothing that obsoletes it.
- `rfc-791`: current, checked 2026-12-25: the RFC Editor lists it as an Internet Standard, updated by later RFCs, with nothing that obsoletes it. The updates (RFC 1349, 2474, 6864) concern the service-type and identification fields only.
- `rfc-8085`: current, checked 2026-12-25: the RFC Editor lists it as a Best Current Practice, updated by RFC 8899, with nothing that obsoletes it. RFC 8899 concerns finding the packet size limit only.
- `rfc-8985`: current, checked 2026-12-25: the RFC Editor lists it as a Proposed Standard, with nothing that obsoletes it.
- `rfc-9000`: current, checked 2026-12-25: the RFC Editor lists it as a Proposed Standard, with nothing that obsoletes it.
- `rfc-9110`: current, checked 2026-12-25: the RFC Editor lists it as an Internet Standard, with nothing that obsoletes it.
- `rfc-9112`: current, checked 2026-12-25: the RFC Editor lists it as an Internet Standard, updated by RFC 9931, with nothing that obsoletes it. RFC 9931 adds security rules for switching protocols on a connection and leaves the TCP default in place.
- `rfc-9114`: current, checked 2026-12-25: the RFC Editor lists it as a Proposed Standard, with nothing that obsoletes it.
- `rfc-9293`: current, checked 2026-12-25: the RFC Editor lists it as an Internet Standard (STD 7), with nothing that obsoletes it.
- `rfc-959`: current, checked 2026-12-25: the RFC Editor lists it as an Internet Standard, updated by later RFCs, with nothing that obsoletes it. The updates add commands, security and character sets, and do not move FTP off TCP.

## Limit overrides

None.
