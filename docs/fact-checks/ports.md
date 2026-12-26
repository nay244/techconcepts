```json fact-check
{
  "slug": "ports",
  "hash": "b4f914b61b6de7476e7a739c77f1194e1f2e8c0ff5eb5e3f0029ef5c737a8198",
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
    "units[0].overview.facts[0] (Overview fact \"Port numbers\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Common ports\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Nothing listening (TCP)\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"OSI layer\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"Defined in\")": "✅",
    "units[0].steps[0] (step \"port-80\")": "✅",
    "units[0].steps[0].facts[0] (step \"port-80\", fact \"Laptop’s port\")": "✅",
    "units[0].steps[0].facts[1] (step \"port-80\", fact \"Server’s port\")": "✅",
    "units[0].steps[0].facts[2] (step \"port-80\", fact \"The answer goes to\")": "✅",
    "units[0].steps[0].events[0] (event \"s1-syn\")": "✅",
    "units[0].steps[0].events[1] (event \"s1-match\")": "✅",
    "units[0].steps[0].events[2] (event \"s1-synack\")": "✅",
    "units[0].steps[1] (step \"port-443\")": "✅",
    "units[0].steps[1].facts[0] (step \"port-443\", fact \"New connection\")": "✅",
    "units[0].steps[1].facts[1] (step \"port-443\", fact \"Two connections\")": "✅",
    "units[0].steps[1].facts[2] (step \"port-443\", fact \"Port 443\")": "✅",
    "units[0].steps[1].events[0] (event \"s2-syn\")": "✅",
    "units[0].steps[1].events[1] (event \"s2-match\")": "✅",
    "units[0].steps[1].events[2] (event \"s2-synack\")": "✅",
    "units[0].steps[2] (step \"port-22\")": "✅",
    "units[0].steps[2].facts[0] (step \"port-22\", fact \"Laptop’s port\")": "✅",
    "units[0].steps[2].facts[1] (step \"port-22\", fact \"Server’s port\")": "✅",
    "units[0].steps[2].facts[2] (step \"port-22\", fact \"Not the web server\")": "✅",
    "units[0].steps[2].events[0] (event \"s3-syn\")": "✅",
    "units[0].steps[2].events[1] (event \"s3-match\")": "✅",
    "units[0].steps[2].events[2] (event \"s3-synack\")": "✅",
    "units[0].steps[3] (step \"port-3389\")": "✅",
    "units[0].steps[3].facts[0] (step \"port-3389\", fact \"Server’s port\")": "✅",
    "units[0].steps[3].facts[1] (step \"port-3389\", fact \"Listening on 3389\")": "✅",
    "units[0].steps[3].facts[2] (step \"port-3389\", fact \"The answer\")": "✅",
    "units[0].steps[3].facts[3] (step \"port-3389\", fact \"Your app reports\")": "✅",
    "units[0].steps[3].events[0] (event \"s4-syn\")": "✅",
    "units[0].steps[3].events[1] (event \"s4-nomatch\")": "✅",
    "units[0].steps[3].events[2] (event \"s4-rst\")": "✅",
    "units[0].steps[4] (step \"open-port\")": "✅",
    "units[0].steps[4].facts[0] (step \"open-port\", fact \"Remote Desktop\")": "✅",
    "units[0].steps[4].facts[1] (step \"open-port\", fact \"Port 3389\")": "✅",
    "units[0].steps[4].facts[2] (step \"open-port\", fact \"The answer\")": "✅",
    "units[0].steps[4].events[0] (event \"s5-add\")": "✅",
    "units[0].steps[4].events[1] (event \"s5-syn\")": "✅",
    "units[0].steps[4].events[2] (event \"s5-match\")": "✅",
    "units[0].steps[4].events[3] (event \"s5-synack\")": "✅",
    "units[0].steps[0].deep[0] (step \"port-80\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"port-443\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"port-22\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"port-3389\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"open-port\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-port\")": "✅",
    "units[0].learn.terms[1] (\"term-listen\")": "✅",
    "units[0].learn.terms[2] (\"term-well-known\")": "✅",
    "units[0].learn.terms[3] (\"term-temporary\")": "✅",
    "units[0].learn.terms[4] (\"term-connection\")": "✅",
    "units[0].learn.terms[5] (\"term-open\")": "✅",
    "units[0].learn.terms[6] (\"term-closed\")": "✅",
    "units[0].learn.terms[7] (\"term-reset\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-firewall\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-udp\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-nat\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-defined\")": "✅",
    "units[0].learn.facts[1] (\"fact-osi\")": "✅",
    "units[0].learn.facts[2] (\"fact-numbers\")": "✅",
    "units[0].learn.facts[3] (\"fact-two-ports\")": "✅",
    "units[0].learn.facts[4] (\"fact-common\")": "✅",
    "units[0].learn.facts[5] (\"fact-ranges\")": "✅",
    "units[0].learn.facts[6] (\"fact-temporary\")": "✅",
    "units[0].learn.facts[7] (\"fact-handshake\")": "✅",
    "units[0].learn.facts[8] (\"fact-closed\")": "✅",
    "units[0].learn.facts[9] (\"fact-see\")": "✅",
    "units[0].practice[0].options[0] (question \"closed-port\")": "✅",
    "units[0].practice[0].options[1] (question \"closed-port\")": "✅",
    "units[0].practice[0].options[2] (question \"closed-port\")": "✅",
    "units[0].practice[1].options[0] (question \"reply-port\")": "✅",
    "units[0].practice[1].options[1] (question \"reply-port\")": "✅",
    "units[0].practice[1].options[2] (question \"reply-port\")": "✅",
    "units[0].practice[2].options[0] (question \"which-port\")": "✅",
    "units[0].practice[2].options[1] (question \"which-port\")": "✅",
    "units[0].practice[2].options[2] (question \"which-port\")": "✅",
    "units[0].practice[2].options[3] (question \"which-port\")": "✅",
    "units[0].practice[0].prompt (question \"closed-port\")": "✅",
    "units[0].practice[1].prompt (question \"reply-port\")": "✅",
    "units[0].practice[2].prompt (question \"which-port\")": "✅"
  },
  "sources": [
    { "id": "cisco-fmc-access-rules", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-network-ports", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-rdp-browser", "current": true, "checked": "2026-12-26" },
    { "id": "iana-ports", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-dynamic-ports", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-netstat", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-rdp-enable", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-rdp-port", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-windows-firewall", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-winsock-errors", "current": true, "checked": "2026-12-26" },
    { "id": "nist-sp800-41r1", "current": true, "checked": "2026-12-26" },
    { "id": "openbsd-man-connect", "current": true, "checked": "2026-12-26" },
    { "id": "openbsd-man-netstat", "current": true, "checked": "2026-12-26" },
    { "id": "paloalto-layer-3-vs-7", "current": true, "checked": "2026-12-26" },
    { "id": "paloalto-port-scan", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1122", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-3022", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-4251", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-4253", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-4787", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-6056", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-6335", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-768", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-791", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-792", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9110", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9293", "current": true, "checked": "2026-12-26" }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-26",
    "count": 127,
    "digest": "3f2f396ad1e6751f6fdd6c36a58b921f368de0da238028eeb86b6542d2668095",
    "files": {
      "paloalto-layer-3-vs-7": "1cccec03aa924f30228a415f5d635acd25da217a4c3a40c84cd101146f2a5bc2",
      "microsoft-windows-firewall": "859dfbe63c98c04cc3012ecc93e38df34859b1f4c5400126a53749403aba3527",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-6335": "a78d74017b69a480034b81a8951f05ea35841ae4769ab4fe9787ecc689fb783a",
      "rfc-4253": "b471173305154f6c66facffcf7a4a25fc5c32765cb30542120be6c20a88f1ed3",
      "microsoft-rdp-port": "393dcb54e6390bddf83090823d79385284498c433b7a9bdf79d8dc0a40205a27",
      "nist-sp800-41r1": "3e8d6457bc4c7af73b417e71003f13c1ce1a3b38be3ab1eea9c4ad143f0cdfc6",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "iana-ports": "7bc8490f009edb82b7bc40610cadcc5ad655f68882d27cfc1b8905de479ac4a8",
      "microsoft-netstat": "29f3a371839fd8de3d633ab7ae9e4bc736e29ccd5eae9bfe03807a3062ca93b6",
      "paloalto-port-scan": "cdb292a75512a1891dafe46d8e815c7ae8342ea0cb2b310cb7eddcb46cec91a2",
      "rfc-6056": "2d899269f777944a49b7bcd5373a53284b4b6425a5e957bee90959e976ad26bb",
      "microsoft-dynamic-ports": "92e3b3511db6d9be6f16c4e7fee3a8abb978220624314cbd2e82bb9c46bbdd50",
      "rfc-768": "7dc8880e1ecef9c3f9da0db4b876a16e96bfa4f0953cc9d977d414f8f680c2f0",
      "microsoft-rdp-enable": "25b371dc23f6d6dbec1a7553fa0f1518c3297caca03e3a3114cede78fcc905e0",
      "microsoft-winsock-errors": "05ed3c409d63390165ee2b85ce929c4795780a99cbd7f32d183d767e09262d1a",
      "cisco-fmc-access-rules": "74bfc1af6e5b09900f5395d23b3e38032bff85bf450cd04b3eceb064b1ba7c19",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "rfc-792": "58714393ded142bacf188d7e8977eef98f4110c4c87ac94595f750df5664c2c6",
      "rfc-3022": "c57fe60c46eff630d4d82eece5bf624ba3ac80f16711e7acdb44a28e01331d86",
      "rfc-4787": "5db82ec5f0d6b9b0fc0a37ce7d5b40592e4e6f41562ba8fbc55f1daa52648405",
      "rfc-4251": "23a5052796d29edc2f0ff4f5be557df244544d129cfc26ed51971a6485eff4ef",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "cloudflare-rdp-browser": "3a22f404ff20fc600fe9b1e9efdcf59b5176b2eea6bd851ccc62ceb406de27e0",
      "cloudflare-network-ports": "e676798d66d972aa62753b5b5783239f1c52d4bf9b4efd2634b64cfde0050f13",
      "openbsd-man-connect": "bf917a354c86387926139a390b6cf11e515d9198149553385e23f1ac8ef4a1ed",
      "openbsd-man-netstat": "6a811a412e4a5d7bb3177f83acef74badbd282d284e8a63c76492d9a2a4900e2"
    }
  },
  "items": {
    "title": "fa9b57da8e03eb66cf9a393de0af202248ba5c3f6a7f80e4d110542b64e855b6",
    "units[0].name": "4e519e05eb6a635d66af223ce3c50ec6b02d0d46f81f8a6f44d9b0bc14f7be86",
    "units[0].osi": "621a0715ff438e2dc0215e38f7adb6ecebe61c8e163d7dbbcf53e6943fa96534",
    "backing (the lesson's subtitle and summary)": "11f40bab65f33d1165ba3f62d81f64f91fef512f39e482ce5a0429d32c3cc480",
    "units[0].backing (the unit's full name and purpose)": "abb8a5c75983f24876aa8ec766bf74d0dde08a288628ed3a84b1747b7c10296e",
    "units[0].scene.backing (the scene)": "09bbc45be7aa921e9816d77c412434fe50f743e205bfc348798be2dd1ee4b22c",
    "units[0].overview.hookBacking (the Overview hook)": "69ca91df72ac4a238afe6e9e0655169e9ddbf11c6df00eb0a8cf279e37ee1b32",
    "units[0].overview.backing (the Overview description)": "749c3d649aecfe07cf2a840272bd226aca6c21ea9e748091ad93f59913cf520e",
    "units[0].overview.facts[0] (Overview fact \"Port numbers\")": "c408af9ca82e330a02acec956cb61c8a9e35095cd4cbe75b387f516d94aad437",
    "units[0].overview.facts[1] (Overview fact \"Common ports\")": "ec2d0f9dcd759a497a16b4ab6050d2a203213f95753a9d52e769c625fa6b208d",
    "units[0].overview.facts[2] (Overview fact \"Nothing listening (TCP)\")": "d746642224e5e66d40ede48ca0dfe5da32903ad4adf1f821be97ff5b5e6baa53",
    "units[0].overview.facts[3] (Overview fact \"OSI layer\")": "3f861a6d8711476da134030d36d622d02514a6d182d7f8ea9887bb332775704e",
    "units[0].overview.facts[4] (Overview fact \"Defined in\")": "207e4ff6801df41e1dee8bc938a5a132e2d08b73bc5ce3a99c94e019865605a4",
    "units[0].steps[0] (step \"port-80\")": "dd73eaa016ac75f3ae8e2c80926b352c7ec48dd1cc12c058ea79b4ee124d5e27",
    "units[0].steps[0].facts[0] (step \"port-80\", fact \"Laptop’s port\")": "a4c84f108aff70c4bd7cee48020ab5ca72024e9807df717662b77cbcdbb3d737",
    "units[0].steps[0].facts[1] (step \"port-80\", fact \"Server’s port\")": "e987582457c676ea51dcd2efd3dd567e6e8638be4b4e09a28b834bcb80dfc91b",
    "units[0].steps[0].facts[2] (step \"port-80\", fact \"The answer goes to\")": "8115ca5aaf89a075fdb993e1131403946590bdfad78c8132b0faca5de20fc134",
    "units[0].steps[0].events[0] (event \"s1-syn\")": "7227f9f7bb6ff2a01c23aa95239cea0407f0fc5f0774fcac98a53db44648dcb9",
    "units[0].steps[0].events[1] (event \"s1-match\")": "2f4c7fb1822534b78b6ad804c7d2ed76a05310ad7b8b7feda6dcd78632b986ce",
    "units[0].steps[0].events[2] (event \"s1-synack\")": "822ac35eeadb5ec33dc64702ab2d858c1cc9175757ab98abc9d52d09f00466ac",
    "units[0].steps[1] (step \"port-443\")": "ce04590cb1f3c94c0da9e0706ba7452f9a31972fb5d0e799f8a760e7f47bb1be",
    "units[0].steps[1].facts[0] (step \"port-443\", fact \"New connection\")": "a4ab325c488a33f5133b545175165932772902b6ce731880fc0c5f5bb0a8efc1",
    "units[0].steps[1].facts[1] (step \"port-443\", fact \"Two connections\")": "badc0a7dc052395bcddf348fe2c5d850e4bab8f6e88c684d29d008a21f59b1cd",
    "units[0].steps[1].facts[2] (step \"port-443\", fact \"Port 443\")": "a0cdbc02711915f22133d0c136d668473ee3ec5cd47c22f380a6475f0f4de42f",
    "units[0].steps[1].events[0] (event \"s2-syn\")": "a83bd5f4cc1a3ec05e266948a72e4ace81a10808751bab5c0e07b8c7555ed5bc",
    "units[0].steps[1].events[1] (event \"s2-match\")": "48e75c7612e0565fa91664e4230d041052d5cbe26019ac9c05dd9610351592a8",
    "units[0].steps[1].events[2] (event \"s2-synack\")": "fba604b56cce8de5859851ea2ebe0f5b9848f527910fa030de7063e8c9f23ccf",
    "units[0].steps[2] (step \"port-22\")": "610d2253b8e23777bc4afa5b62d125c10ec675d186e509a6dc5d78d4c551fefb",
    "units[0].steps[2].facts[0] (step \"port-22\", fact \"Laptop’s port\")": "e0114e25ddc5a02d16a9bdadd58956ceda1c803385526328ecdce2bf3a6c1447",
    "units[0].steps[2].facts[1] (step \"port-22\", fact \"Server’s port\")": "9f8608a7f3ab7609dd0c83b29f922747cfc8d3f64b4450ec629d43c8c3902ff0",
    "units[0].steps[2].facts[2] (step \"port-22\", fact \"Not the web server\")": "04653ae76d02887ff7722fc569865b272fe13a557e4d7ffc5e8f0cdd906611f1",
    "units[0].steps[2].events[0] (event \"s3-syn\")": "e192b3a711d856ddacb8166678deeff252f7cf8c68185fcb17753f4bb53c6d56",
    "units[0].steps[2].events[1] (event \"s3-match\")": "5865cdb8159dc220cd35df3f2667348778183efc0276fe286f0e4ec297daaf0c",
    "units[0].steps[2].events[2] (event \"s3-synack\")": "5b1ca2ee335f73e4c4c5a17dbd2f0752411434c923d6516a3b585463d8dec134",
    "units[0].steps[3] (step \"port-3389\")": "967a11b9c0612442097842c21ef4e7ced922495997ee8c987f5405876d717302",
    "units[0].steps[3].facts[0] (step \"port-3389\", fact \"Server’s port\")": "f5f2fb28e8279a4f5844748f9b16d175b7785b76cc595b282ad15f796660feb5",
    "units[0].steps[3].facts[1] (step \"port-3389\", fact \"Listening on 3389\")": "e268b6727aeb61ad619b20a7f765edf620d5dc4ae240cf2fefbf012e7b3c341e",
    "units[0].steps[3].facts[2] (step \"port-3389\", fact \"The answer\")": "c8ed8373cdaebd5398a4860669cb83ce3ae977d9089a3dd4166743d851b22990",
    "units[0].steps[3].facts[3] (step \"port-3389\", fact \"Your app reports\")": "5df8b468d130130238a792d55233ade79fedfae0fa5c5ba3afd129e26779949c",
    "units[0].steps[3].events[0] (event \"s4-syn\")": "a30498d99ee86ea932b1f66d4bb4bc003cdfe6d148028bbf9a7ab6fb7972f642",
    "units[0].steps[3].events[1] (event \"s4-nomatch\")": "285c9a3554324ff264975a55137e44d1baff205fd92798ece30acf96b4bf996c",
    "units[0].steps[3].events[2] (event \"s4-rst\")": "fe62a868ae4bc36ebabcef768d2df2a6e2cc3a652552ddbb74e72ac6121d4f6d",
    "units[0].steps[4] (step \"open-port\")": "00d0206b39e996065c8841f31013cadd1ba0d7b645a0395d2e49f0f1e6816ed9",
    "units[0].steps[4].facts[0] (step \"open-port\", fact \"Remote Desktop\")": "754620b4eb74e02049f72501befb9fb92eaf14b7c7bcbfdb5bbe6397d4472d84",
    "units[0].steps[4].facts[1] (step \"open-port\", fact \"Port 3389\")": "3b853c02b49eecc8006d62c61b8f9bb0aa6f56a5f6520de7b2e1bc404e983072",
    "units[0].steps[4].facts[2] (step \"open-port\", fact \"The answer\")": "5a47cbdbafa11e9dbc0f691432627f601045c8ea80c3cfd1e9806612fd72ab02",
    "units[0].steps[4].events[0] (event \"s5-add\")": "7972a802c30e52d1931df0ef6e82d2abf6b42deddd285f8939e1c83403095252",
    "units[0].steps[4].events[1] (event \"s5-syn\")": "f1fce80fabd0e82aef1bace5494a65400c54be38fff93a3006a0fee54afcda03",
    "units[0].steps[4].events[2] (event \"s5-match\")": "8ec4fcac8fd3b5389a75818e918dc6e1bb07bf15771ebd8ed16f6f6d21af1a83",
    "units[0].steps[4].events[3] (event \"s5-synack\")": "af56cefe35ea98317ae8e80cddf9db89ee9a895f993fc5ef6688b4cd8ec4995f",
    "units[0].steps[0].deep[0] (step \"port-80\", Go deeper)": "e7e2f68fc28908d328a163271505d9b5d37caf039aed0efdcb69ce7a3c77593a",
    "units[0].steps[1].deep[0] (step \"port-443\", Go deeper)": "b804ecd63ceb08b55bf4bc6b925d1ba7e6b2a0a24fec4144cc8ae359120b8c07",
    "units[0].steps[2].deep[0] (step \"port-22\", Go deeper)": "4f2c47034f7b18f3d133e6db9354a6ac2ea750a5fc75825e3809bc6974b35492",
    "units[0].steps[3].deep[0] (step \"port-3389\", Go deeper)": "af542ddb3c590c3ae6d9e42d92a620849c173e078afdcfa1afac698495052cb5",
    "units[0].steps[4].deep[0] (step \"open-port\", Go deeper)": "8db1b650ec1fa6c3803cea83abd013ef53aa587577c2db793152eee9bb154bf8",
    "units[0].learn.lead[0] (\"lead-1\")": "c08a33bef512c39b1fe38b6cd299adf9fe49b6c72b5456380c005b3a29e2569c",
    "units[0].learn.terms[0] (\"term-port\")": "92e9940add29cb32ce418163fa2d80502c278a0a22f455590da9f827f90e996a",
    "units[0].learn.terms[1] (\"term-listen\")": "a48f3062d44a22f9f93c33f54eb501be0fba211217763efb4e7e686a31b42f8c",
    "units[0].learn.terms[2] (\"term-well-known\")": "e9908a5d5a866dd2a87a4597329e5d32ec2f45322b12284c3aecce0e1e8fcbac",
    "units[0].learn.terms[3] (\"term-temporary\")": "66ec0dd473f8f247c8ffc087e2dce785bad9c4e2735c5851fd3df3beca8ef412",
    "units[0].learn.terms[4] (\"term-connection\")": "dc7b1a3d4f1e012be38a4a17a68ec5fd93208fecc11e9e117d4a35b3f2307f2e",
    "units[0].learn.terms[5] (\"term-open\")": "f3c55c727930ad0eb081698ecf1c6647f7da1a32fea73667ade1274cf28a13d0",
    "units[0].learn.terms[6] (\"term-closed\")": "2b08a57710b34e40a1519abee3cba883c25f9999abd51931f588a887fb20905f",
    "units[0].learn.terms[7] (\"term-reset\")": "ad85759ffc30d31d1871ce495977c9087ccdc364d301a16c34115a0ba828a71a",
    "units[0].learn.pattern (\"pattern\")": "b034274b6af27b3b172c971936f6ceaf478db53ab2b60aeb2a2ee0aeafcc27a9",
    "units[0].learn.why[0] (\"why-1\")": "15a22abb88ab3c1bbb39988c95a02a52f954fb578ec8987abcbb0931274aeeda",
    "units[0].learn.why[1] (\"why-2\")": "e8442b8bc783fa8d1e96b057a74b768fcca0f23e11620b69e4b8a7a656a4f8b9",
    "units[0].learn.deep[0] (\"deep-firewall\", Learn's Go deeper)": "a8778151d0b1bcf03da2e879fa5e56de3906ba744b06968ecd9b2cbf2d05ad73",
    "units[0].learn.deep[1] (\"deep-udp\", Learn's Go deeper)": "9675bb7c8e37c64bf9e618b9782661354ab4a44182ed4db01e9f612eb96050d6",
    "units[0].learn.deep[2] (\"deep-nat\", Learn's Go deeper)": "9062a7f79a66dd05a68c7808cdcab572369c3801869f9b93a292d090b51042db",
    "units[0].learn.facts[0] (\"fact-defined\")": "7ac852d249ed91c159841f88bf624470563a646ade7c18ebac0c91d552b695a8",
    "units[0].learn.facts[1] (\"fact-osi\")": "bbaea6c5506cc073736e2f20f65ed49bde6ab116a362e76d432519e5ee7d34f9",
    "units[0].learn.facts[2] (\"fact-numbers\")": "1463ced71b49efa8006a1234d0c42e0bedad2e9a102cde8276ed5876267e4a17",
    "units[0].learn.facts[3] (\"fact-two-ports\")": "05a3d255dc06e6f2b863c9dfaf09af5adcf9bdfbf4ed5a3305959c05c0371d57",
    "units[0].learn.facts[4] (\"fact-common\")": "61748d3dd5c243e8f2b07299a6e302738b15870c16550250c4f5d9b9371788eb",
    "units[0].learn.facts[5] (\"fact-ranges\")": "72fb3a63eb217e132ba88353c4423b2fcc931eaf198e7ce832f3e9ca2864b2b7",
    "units[0].learn.facts[6] (\"fact-temporary\")": "9a3d6a5e8ab553b94dd935d73c48661a34469347a2736f7407cefa0264cd7e70",
    "units[0].learn.facts[7] (\"fact-handshake\")": "41a1f56e8257078c08dc681e5d8366680181016212b2758827954504edb04a9b",
    "units[0].learn.facts[8] (\"fact-closed\")": "126000cdf6ace7cbc7cd64ee26dc0c86509b695c5d5edca66a67a065aa016dc2",
    "units[0].learn.facts[9] (\"fact-see\")": "071c70bc08de31c96b1af59e64e60450a1120f45a2bfafddb4383f3d68eb3d6d",
    "units[0].practice[0].options[0] (question \"closed-port\")": "463b2ff75acd577bbec3adcc5cbeb5529874956647593d3bf5af2a32cc5c8192",
    "units[0].practice[0].options[1] (question \"closed-port\")": "90fa95e7cb22488bc8985889922ccd33ed00567659b4be82c886514bb672639a",
    "units[0].practice[0].options[2] (question \"closed-port\")": "3e800b5e6cdcde671ed9dca33db7dd279ea0038b80ec1886a05305b6b0557bdb",
    "units[0].practice[1].options[0] (question \"reply-port\")": "d117e99ee7578b8a7d98ad2818ef8befbb49d494b4777da0c95466f7723f99a6",
    "units[0].practice[1].options[1] (question \"reply-port\")": "a5c69a7be89a7c8b8d9224e6dacc6f3fcac70f00abab379b6184a22ab0414a17",
    "units[0].practice[1].options[2] (question \"reply-port\")": "f3e52780e6e1e12df173fd355e4d4692c9881d51c8508821e44b1565edd1eed2",
    "units[0].practice[2].options[0] (question \"which-port\")": "e010826e148ca21e830f4a6f7c2139f2540fb997d6b9857858dce7b72d39bf04",
    "units[0].practice[2].options[1] (question \"which-port\")": "404a571f7fe0d3a803ca24390aa90d23d7a91fb82c212d375e75ddecae02348c",
    "units[0].practice[2].options[2] (question \"which-port\")": "8e193d96251e648a7a6d01c8739d4d68d8a79a70b6f62c8ff16bbd67b13e1b21",
    "units[0].practice[2].options[3] (question \"which-port\")": "9034c670e02c350a26f55c26e7441ffe0066d48d3849529b7a24639c9299ad05",
    "units[0].practice[0].prompt (question \"closed-port\")": "d51aff66eee526d75b22c70ccce9b343d1166e40241ee861ab50801e65b4f084",
    "units[0].practice[1].prompt (question \"reply-port\")": "628a8e471f900584d9faa869e9ab159810e010b9373a06adc7711b386f18a9bb",
    "units[0].practice[2].prompt (question \"which-port\")": "c2ee345ee55a8325782b34744577a8a168cdd408c3370d03bdfb66527c081934"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: ports

93 items: 93 ✅, 0 ⚠️, 0 ❌.

## Claims

### units[0].osi — ✅

Claim: the topic sits at OSI layer 4.

- `paloalto-layer-3-vs-7` §What is the difference between Layer 7 and Layer 4 firewall?
  > whereas layer 4 firewalls filter traffic based on transport layer information like TCP/UDP ports without inspecting packet content.
- `microsoft-windows-firewall` §Firewall rules
  > For transport layer protocols, TCP and UDP, you can specify ports or port ranges.
- Note: Palo Alto gives both the number and the layer's name. Microsoft gives the name only, and ties ports to it. The name and the number are the same layer, so I count both.
- Note: the Palo Alto page also says that a layer 3 firewall can filter on ports. That is about what the product inspects; the page still calls ports transport layer information.
- Note: both pages are live; Microsoft's was updated in November 2026.

### units[0].steps[0].deep[0] (step "port-80", Go deeper) — ✅

Claim: a port is not a plug on the back of a computer; it is only a number in the message.

- `rfc-9293` §3.1
  > Source Port: 16 bits
  > The source port number.
  > Destination Port: 16 bits
  > The destination port number.
- `rfc-6335` §3
  > They have relied on the concept of "ports" as logical entities for Internet communication.
  > … Ports are 16-bit numbers
- Note: RFC 9293 is the current document that defines the TCP header and its two port fields.
- Note: the claim leaves out that the word is also used for a physical socket. In this lesson's sense it is true.
- Note: neither RFC is obsoleted.

### units[0].steps[1].deep[0] (step "port-443", Go deeper) — ✅

Claim: one server port can carry many connections at once, each told apart by the other end's address and port.

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
  > … The portion of a connection identifier used for demultiplexing connections at an endpoint.
  > … An address that specifically includes a port identifier, that is, the concatenation of an Internet Address with a TCP port.
- `rfc-6335` §3
  > the combination of source and destination port numbers together with the IP addresses of the communicating end systems uniquely identifies a session of a given transport protocol.
- Note: RFC 9293 is the current document that defines a TCP connection and what identifies it. On one server port the server's half is the same, so the other end's half tells connections apart.
- Note: neither RFC is obsoleted.

### units[0].steps[2].deep[0] (step "port-22", Go deeper) — ✅

Claim: SSH's port, 22, is registered with IANA and officially assigned for SSH.

- `rfc-4253` §4.1
  > When used over TCP/IP, the server normally listens for connections on port 22. This port number has been registered with the IANA, and has been officially assigned for SSH.
- Note: RFC 4253 defines SSH's transport protocol, including the port it uses over TCP.
- Note: not obsoleted. I searched the seven RFCs that update it, and none changes the port. The live IANA registry still lists 22 for SSH.

### units[0].steps[3].deep[0] (step "port-3389", Go deeper) — ✅

Claim: TCP's standard says a reset is sent whenever a segment arrives that apparently is not intended for the current connection, and that is how a SYN to a port with nothing listening is rejected.

- `rfc-9293` §3.5.2
  > As a general rule, reset (RST) is sent whenever a segment arrives that apparently is not intended for the current connection.
  > … If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset. A SYN segment that does not match an existing connection is rejected by this means.
- Note: RFC 9293 is the current document that defines when TCP generates a reset.
- Note: the claim leaves out that this is a general rule with an exception for an incoming reset.

### units[0].steps[4].deep[0] (step "open-port", Go deeper) — ✅

Claim: a port number is an agreement, not a rule; Remote Desktop can be moved off 3389, and then clients must name the new port when they connect.

- `microsoft-rdp-port` §Test the new Remote Desktop listening port
  > The next time you connect to this computer by using the Remote Desktop Connection or other client, enter the hostname along with the new port.
- `rfc-6335` §3
  > need to agree on which service corresponds to a particular destination port. Although this is ultimately a local decision with meaning only between the endpoints of a connection, it is common for many services to have a default port
- `rfc-6335` §9
  > the fact that network traffic is flowing to or from an assigned port number does not mean that it is "good" traffic, or even that it is used by the assigned service.
- Note: RFC 6335 states the point for every service: both ends must agree on the port, and the choice is a local one. Microsoft states the same point for Remote Desktop by name. The details about Remote Desktop come from its own maker's page alone; I count the RFC's general statement as covering this case.
- Note: the claim leaves out that the firewall must be told about the new port as well.
- Note: the Microsoft page is live and applies to Windows 11 and Windows Server 2025. RFC 6335 is not obsoleted.

### units[0].learn.lead[0] ("lead-1") — ✅

Claim: an IP address gets a message to the right computer; a port number says which program on that computer it is for.

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `rfc-791` §1.1
  > The internet protocol provides for transmitting blocks of data called datagrams from sources to destinations, where sources and destinations are hosts identified by fixed length addresses.
- Note: RFC 9293 defines TCP's use of port numbers; RFC 791 defines the Internet Protocol and its addresses.
- Note: the sources say service where the lesson says program. For a beginner that is the same thing.
- Note: RFC 791 has updates (service bits and the identification field); none touches addressing. No cited RFC here is obsoleted.

### units[0].learn.terms[0] ("term-port") — ✅

Claim: a port is the number that says which program or service on a computer a message is for.

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `rfc-6335` §3
  > they may also identify the application protocol and associated service to which processes connect.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `iana-ports` §Note
  > Service names and port numbers are used to distinguish between different services that run over transport protocols such as TCP, UDP, DCCP, and SCTP.
- Note: RFC 9293 is the current document that defines what TCP uses port numbers for.
- Note: the idea describes the destination port; the source port's job is taught in its own fact.

### units[0].learn.terms[1] ("term-listen") — ✅

Claim: listening is a program waiting for connections on its port.

- `rfc-9293` §3.3.2
  > LISTEN - represents waiting for a connection request from any remote TCP peer and port.
  > … A passive OPEN request means that the process wants to accept incoming connection requests
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `microsoft-netstat` §netstat
  > Displays active TCP connections, ports on which the computer is listening
- Note: RFC 9293 defines TCP's LISTEN state.
- Note: the idea speaks of connections, so it leaves out UDP, where a program waits for messages instead.

### units[0].learn.terms[2] ("term-well-known") — ✅

Claim: well-known ports are the standard ports, 0 to 1023, that IANA assigns to common services.

- `rfc-6335` §6
  > the System Ports, also known as the Well Known Ports, from 0-1023 (assigned by IANA)
- `iana-ports` §Note
  > System Ports (0-1023) are assigned using the IETF Review or IESG Approval procedures.
- `paloalto-port-scan` §What is a Port Scan?
  > Ports 0 to 1023 are identified as the “well-known ports” or standard ports and have been assigned services by the Internet Assigned Numbers Authority (IANA).
- Note: RFC 6335 defines the three ranges and their names.
- Note: the claim leaves out that some numbers in the range are unassigned or reserved, and the word common is the lesson's own.

### units[0].learn.terms[3] ("term-temporary") — ✅

Claim: a temporary (ephemeral) port is the port your device picks for its own side of a connection, so answers can come back to it.

- `rfc-6056` §1
  > The IP address and port number of the client are normally left unspecified by the client application and thus are chosen automatically by the client networking stack. Ports chosen automatically by the networking stack are known as ephemeral ports
- `rfc-6335` §8.1.2
  > Application software may simply use any dynamic port that is available on the local host, without any sort of assignment.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > Microsoft has increased the dynamic client port range for outgoing connections
- `nist-sp800-41r1` §2
  > a source port usually identifies the port number on the source host that the destination host should reply to.
- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `rfc-768` §Fields
  > it indicates the port of the sending process, and may be assumed to be the port to which a reply should be addressed in the absence of any other information.
- Note: RFC 9293 defines a TCP connection as a pair of address-and-port ends; RFC 768 defines UDP's source port field and its use for replies.
- Note: temporary is the lesson's everyday word for the standard term, which it also gives.
- Note: RFC 768 is updated by RFC 9868, which adds options after the data and leaves the ports alone.

### units[0].learn.terms[4] ("term-connection") — ✅

Claim: a connection is an agreed two-way path for data, known by both addresses and both ports.

- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `rfc-6335` §3
  > the combination of source and destination port numbers together with the IP addresses of the communicating end systems uniquely identifies a session of a given transport protocol.
- `nist-sp800-41r1` §2
  > source IP address and port with destination IP address and port helps define the session.
- Note: RFC 9293 is the current document that defines a TCP connection, how it is set up and what identifies it.

### units[0].learn.terms[5] ("term-open") — ✅

Claim: an open port is a port with a program listening on it.

- `rfc-9293` §3.9.1.1
  > MUST provide an OPEN call that will functionally allow an application to LISTEN on a port
- `microsoft-rdp-enable` §Enable Remote Desktop on your PC
  > Enabling Remote Desktop opens a port on your PC, making it accessible to devices on your local network.
- `paloalto-port-scan` §What is a Port Scan?
  > Running a port scan on a network or server reveals which ports are open and listening (receiving information)
- Note: Palo Alto uses open and listening together, and Microsoft calls it opening a port when a program is turned on to accept connections. RFC 9293 gives the listening itself.
- Note: the idea leaves out a port blocked by a firewall, which Learn's firewall paragraph covers.

### units[0].learn.terms[6] ("term-closed") — ✅

Claim: a closed port has nothing listening on it, and a connection to it is refused.

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset. A SYN segment that does not match an existing connection is rejected by this means.
- `paloalto-port-scan` §Port Scanning Results
  > The target network/server has received the request, but no service is listening
- `microsoft-winsock-errors` §WSAECONNREFUSED
  > No connection could be made because the target computer actively refused it. This usually results from trying to connect to a service that is inactive on the foreign host—that is, one with no server application running.
- Note: Palo Alto gives the name with its meaning; the other two give the refusal.
- Note: all three are current. The Winsock page is live and describes today's Windows errors.

### units[0].learn.terms[7] ("term-reset") — ✅

Claim: a reset (RST) is the TCP message a closed port sends back.

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset.
- `rfc-9293` §3.10.7.1
  > An incoming segment not containing a RST causes a RST to be sent in response.
- `paloalto-port-scan` §Types of Port Scans
  > a closed port that receives an unsolicited FIN packet, will respond with an RST (an instantaneous abort) packet
- Note: RFC 9293 defines the reset and when it is sent.
- Note: the idea leaves out a reset's other uses, such as ending a connection abruptly.

### units[0].learn.pattern ("pattern") — ✅

Claim: for each new connection request, a server's TCP reads the destination port, finds the program listening, and sends a SYN-ACK if there is one or an RST if there is not.

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `rfc-9293` §3.3.2
  > LISTEN - represents waiting for a connection request from any remote TCP peer and port.
- `rfc-9293` §3.10.7.1
  > An incoming segment not containing a RST causes a RST to be sent in response.
- `rfc-9293` §3.10.7.2
  > ISS should be selected and a SYN segment sent of the form:
  > <SEQ=ISS><ACK=RCV.NXT><CTL=SYN,ACK>
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- Note: RFC 9293 defines how TCP processes an arriving segment in the closed and listening states.
- Note: the note says it is an outline. It leaves out a full queue, a firewall and the security checks.

### units[0].learn.why[0] ("why-1") — ✅

Claim: one computer can run many services at the same address; each listens on its own port, and the port number in a message says which one it is for.

- `rfc-6335` §3
  > it is common for many services to have a default port upon which those servers usually listen
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `iana-ports` §Note
  > Service names and port numbers are used to distinguish between different services that run over transport protocols such as TCP, UDP, DCCP, and SCTP.
- Note: RFC 9293 defines TCP's use of port numbers.
- Note: the claim leaves out that one program may listen on more than one port, which the lesson's web server shows.

### units[0].learn.why[1] ("why-2") — ✅

Claim: services usually sit on fixed, well-known ports, so a client knows where to connect; the client's system picks a free temporary port, and the answer comes back to it.

- `rfc-6056` §1
  > Services are usually located at fixed, "well-known" ports [IANA] at the host supplying the service (the server). Client applications connecting to any such service will contact the server by specifying the server IP address and service port number. The IP address and port number of the client are normally left unspecified by the client application and thus are chosen automatically by the client networking stack.
- `rfc-6335` §8.1.2
  > Application software may simply use any dynamic port that is available on the local host, without any sort of assignment.
- `nist-sp800-41r1` §2
  > a source port usually identifies the port number on the source host that the destination host should reply to.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > This range is in addition to well-known ports that are used by services and applications.
- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `rfc-768` §Fields
  > may be assumed to be the port to which a reply should be addressed in the absence of any other information.
- Note: RFC 9293 defines a TCP connection by its two address-and-port ends; RFC 768 defines UDP's source port field.
- Note: well-known is used here in its everyday sense, as RFC 6056 does. Some services sit above 1023, Remote Desktop among them.

### units[0].learn.deep[0] ("deep-firewall", Learn's Go deeper) — ✅

Claim: a firewall can block a port even while a program listens on it, and then there is often no answer at all, not a reset.

- `microsoft-rdp-enable` §Prerequisites
  > Remote Desktop is enabled on the remote PC.
  > … Remote Desktop connections are allowed through the remote PC’s firewall.
- `paloalto-port-scan` §Port Scanning Results
  > Typically, packets sent to filtered ports will not receive a response
- `cisco-fmc-access-rules` §Access control rule blocking actions
  > Block and Block with reset actions immediately stop traffic from entering the network. Block with reset rules reset the connection
- `paloalto-port-scan` §Port Scanning Results
  > blocking open ports with firewalls
- Note: Microsoft lists the program being on and the firewall letting it through as two separate needs. Cisco has a plain block apart from a block that resets, which is why the lesson's often is right.
- Note: all three pages are live. The Cisco guide is for release 7.7 of a product still documented.

### units[0].learn.deep[1] ("deep-udp", Learn's Go deeper) — ✅

Claim: UDP has ports too, and a message to a UDP port with nothing listening may get an ICMP "port unreachable" message back.

- `rfc-1122` §4.1.3.1
  > If a datagram arrives addressed to a UDP port for which there is no pending LISTEN call, UDP SHOULD send an ICMP Port Unreachable message.
- `rfc-792` §Destination Unreachable Message, page 4
  > 3 = port unreachable;
- Note: RFC 1122 defines what a host's UDP does in this case; RFC 792 defines the ICMP message and its code.
- Note: neither is obsoleted. Of the RFCs that update them, none removes this message or this rule.

### units[0].learn.deep[2] ("deep-nat", Learn's Go deeper) — ✅

Claim: on the way out, your home router swaps your laptop's address, and often its port, for its own, so the server sees the router's address.

- `rfc-3022` §2.2
  > NAPT would allow mapping of tuples of the type (local IP addresses, local TU port number) to tuples of the type (registered IP address, assigned TU port number).
  > This model fits the requirements of most Small Office Home Office (SOHO) groups
- `rfc-4787` §3
  > NAPT is by far the most commonly deployed NAT device. NAPT allows multiple internal hosts to share a single public IP address simultaneously.
  > … The effect is that the NAPT establishes a NAT session to translate the (private IP address, private port number) tuple to a (public IP address, public port number) tuple
- Note: the claim leaves out IPv6, where this swap is not usual, and a second swap inside some providers' networks. The lesson's own addresses are IPv4 and private, so it is the ordinary case.
- Note: neither RFC is obsoleted. RFC 6888 and RFC 7857 update RFC 4787 for carrier networks and operating details, and do not change this.

### units[0].learn.facts[0] ("fact-defined") — ✅

Claim: ports are defined in RFC 9293 (TCP) and RFC 768 (UDP); IANA keeps the list of port numbers (RFC 6335).

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port of the sending process
- `rfc-6335` §Abstract
  > This document defines the procedures that the Internet Assigned Numbers Authority (IANA) uses when handling assignment and other requests related to the Service Name and Transport Protocol Port Number registry.
- `iana-ports` §Note
  > Assigned ports both System and User ports SHOULD NOT be used without or prior to IANA registration.
- Note: RFC 9293 defines TCP, RFC 768 defines UDP, and RFC 6335 defines how IANA runs the port registry. All three are current.

### units[0].learn.facts[1] ("fact-osi") — ✅

Claim: OSI layer 4, transport.

- `paloalto-layer-3-vs-7` §What is the difference between Layer 7 and Layer 4 firewall?
  > whereas layer 4 firewalls filter traffic based on transport layer information like TCP/UDP ports without inspecting packet content.
- `microsoft-windows-firewall` §Firewall rules
  > For transport layer protocols, TCP and UDP, you can specify ports or port ranges.
- Note: as for the badge, Palo Alto gives the number and the name, and Microsoft gives the name.

### units[0].learn.facts[2] ("fact-numbers") — ✅

Claim: port numbers run from 0 to 65535.

- `rfc-9293` §3.1
  > Destination Port: 16 bits
- `rfc-6335` §3
  > Ports are 16-bit numbers
- `paloalto-port-scan` §What is a Port Scan?
  > They are numbered from 0 to 65535
- Note: RFC 9293 defines the size of TCP's port fields; 16 bits give exactly this range.
- Note: the fact leaves out that 0 is reserved.

### units[0].learn.facts[3] ("fact-two-ports") — ✅

Claim: every TCP or UDP message carries two port numbers: a destination port, which says which program or service it is for, and a source port, which says where answers should go.

- `rfc-9293` §3.1
  > Source Port: 16 bits
  > The source port number.
  > Destination Port: 16 bits
  > The destination port number.
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port of the sending process, and may be assumed to be the port to which a reply should be addressed in the absence of any other information. If not used, a value of zero is inserted.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host, and a source port usually identifies the port number on the source host that the destination host should reply to.
- Note: RFC 9293 defines the TCP header and RFC 768 the UDP header; both hold the two fields.
- Note: the fact leaves out that a UDP sender that wants no reply may put zero in the source port. The field is there all the same, and it is rare.

### units[0].learn.facts[4] ("fact-common") — ✅

Claim: 22 is SSH (secure remote login), 80 HTTP (the web), 443 HTTPS (the secure web) and 3389 Remote Desktop (connecting to a Windows computer).

- `rfc-4253` §4.1
  > When used over TCP/IP, the server normally listens for connections on port 22.
- `rfc-4251` §1
  > Secure Shell (SSH) is a protocol for secure remote login and other secure network services over an insecure network.
- `rfc-9110` §4.2.1
  > If the port subcomponent is empty or not given, TCP port 80 (the reserved port for WWW services) is the default.
- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP over TLS) is the default.
- `microsoft-rdp-port` §Change the Remote Desktop listening port on your computer
  > Remote Desktop allows remote connections to computers running Windows or Windows Server over the Remote Desktop Protocol (RDP), listening on port 3389 by default.
- `cloudflare-rdp-browser` §4. Create an Access application
  > enter the RDP listening port
  > … of your server. It will likely be port 3389.
- `paloalto-port-scan` §What is a Port Scan?
  > Port 80 (TCP) — World Wide Web HTTP
- `cloudflare-network-ports` §Network ports compatible with Cloudflare’s proxy
  > HTTPS ports supported by Cloudflare
  > 443
- `cloudflare-network-ports` §How to enable Cloudflare’s proxy for additional ports
  > you have an SSH server that listens for incoming connections on port 22
- Note: RFC 4251 and RFC 4253 define SSH and its port; RFC 9110 defines the http and https schemes and their default ports. Remote Desktop rests on Microsoft and Cloudflare, two publishers; Cloudflare's page is likewise about reaching Windows machines.
- Note: the fact leaves out that these are defaults and can be changed, which the lesson says elsewhere.
- Note: no RFC here is obsoleted, and the web pages were updated in 2025 and 2026.

### units[0].learn.facts[5] ("fact-ranges") — ✅

Claim: 0-1023 well-known, 1024-49151 registered, 49152-65535 dynamic (never assigned).

- `rfc-6335` §6
  > the System Ports, also known as the Well Known Ports, from 0-1023 (assigned by IANA)
  > … the User Ports, also known as the Registered Ports, from 1024- 49151 (assigned by IANA)
  > … the Dynamic Ports, also known as the Private or Ephemeral Ports, from 49152-65535 (never assigned)
- `iana-ports` §Note
  > Dynamic and/or Private Ports (49152-65535) are not assigned.
- `paloalto-port-scan` §What is a Port Scan?
  > Ports 0 to 1023 are identified as the “well-known ports” or standard ports
- Note: RFC 6335 defines the three ranges. The live registry gives the same numbers.

### units[0].learn.facts[6] ("fact-temporary") — ✅

Claim: temporary ports are picked by your device for each new connection, often from 49152-65535; some systems use other ranges.

- `rfc-6056` §1
  > thus are chosen automatically by the client networking stack. Ports chosen automatically by the networking stack are known as ephemeral ports
- `rfc-6056` §2.1
  > The dynamic port range defined by IANA consists of the 49152-65535 range, and is meant for the selection of ephemeral ports.
- `rfc-6056` §3.2
  > However, ephemeral port selection algorithms should use the whole range 1024-65535.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > The new default start port is 49152, and the new default end port is 65535.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > This is a change from the configuration of earlier versions of Windows that used a default port range of 1025 through 5000.
- Note: for other ranges, Microsoft gives an older default and shows how to set a different one today, and RFC 6056 advises a wider range. Neither names a present-day system by name; the statement is general and holds.
- Note: RFC 6056 is not obsoleted, and the Microsoft page was updated in February 2026.

### units[0].learn.facts[7] ("fact-handshake") — ✅

Claim: opening a TCP connection takes SYN, SYN-ACK, ACK.

- `rfc-9293` §3.5
  > In line 2 of Figure 6, TCP Peer A begins by sending a SYN segment
  > … In line 3, TCP Peer B sends a SYN and acknowledges the SYN it received from TCP Peer A.
  > … At line 4, TCP Peer A responds with an empty segment containing an ACK for TCP Peer B's SYN
- `paloalto-port-scan` §Types of Port Scans
  > This SYN, SYN-ACK, ACK exchange comprises a TCP handshake.
- Note: RFC 9293 defines the three-way handshake.

### units[0].learn.facts[8] ("fact-closed") — ✅

Claim: with nothing listening (TCP), the server answers with a reset (RST), and your app reports the connection refused.

- `rfc-9293` §3.5.2
  > A SYN segment that does not match an existing connection is rejected by this means.
- `rfc-9293` §3.10.7.1
  > An incoming segment not containing a RST causes a RST to be sent in response.
- `microsoft-winsock-errors` §WSAECONNREFUSED
  > Connection refused.
  > No connection could be made because the target computer actively refused it. This usually results from trying to connect to a service that is inactive on the foreign host
- `openbsd-man-connect` §ERRORS
  > The attempt to connect was forcefully rejected.
- Note: RFC 9293 defines when a reset is sent. The refused error is what two operating systems hand to an app.
- Note: the fact leaves out that some apps show wording of their own in place of the system's error, and that a firewall may keep the SYN from arriving.

### units[0].learn.facts[9] ("fact-see") — ✅

Claim: the netstat command can list the ports your computer is listening on.

- `microsoft-netstat` §Parameters
  > Displays all active TCP connections and the TCP and UDP ports on which the computer is listening.
- `openbsd-man-netstat` §DESCRIPTION
  > With the default display, show only listening sockets.
- Note: two makers' manuals for two systems. The fact leaves out that an option is needed and that some Linux systems come with another tool.
- Note: both pages are live, dated 2026.

### units[0].practice[0].options[0] (question "closed-port") — ✅

Claim: a reset (RST) comes back and the connection is refused; the server's TCP answers with a reset, and your app reports the connection refused. Marked right.

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset. A SYN segment that does not match an existing connection is rejected by this means.
- `microsoft-winsock-errors` §WSAECONNREFUSED
  > No connection could be made because the target computer actively refused it.
- `openbsd-man-connect` §ERRORS
  > The attempt to connect was forcefully rejected.
- Note: RFC 9293 defines when a reset is sent. It is the right answer to the prompt.

### units[0].practice[0].options[1] (question "closed-port") — ✅

Claim: "Nothing at all" is wrong; a closed port answers with a reset, and silence is what you often get when a firewall blocks the port.

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset.
- `paloalto-port-scan` §Port Scanning Results
  > Typically, packets sent to filtered ports will not receive a response
- `cisco-fmc-access-rules` §Access control rule blocking actions
  > Block and Block with reset actions immediately stop traffic from entering the network. Block with reset rules reset the connection
- Note: RFC 9293 defines when a reset is sent. Cisco's plain block, the one without a reset, agrees with Palo Alto on the silence.

### units[0].practice[0].options[2] (question "closed-port") — ✅

Claim: the web server on port 80 does not answer instead; the port says which program a message is for, and a message for 3389 is not for the program on port 80.

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `rfc-9110` §4.2.1
  > TCP port 80 (the reserved port for WWW services) is the default.
- Note: RFC 9293 defines TCP's use of port numbers; RFC 9110 defines HTTP's default port.

### units[0].practice[1].options[0] (question "reply-port") — ✅

Claim: the answer goes to 50423, the port it came from; it goes from the server's port, 443, back to your temporary port, so your laptop knows it is for the browser. Marked right.

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
  > … The portion of a connection identifier used for demultiplexing connections at an endpoint.
- `nist-sp800-41r1` §2
  > a source port usually identifies the port number on the source host that the destination host should reply to.
- Note: RFC 9293 defines a TCP connection by its two address-and-port ends.
- Note: the feedback leaves out that a home router may swap the port on the way and swap it back, which Learn's NAT paragraph covers.

### units[0].practice[1].options[1] (question "reply-port") — ✅

Claim: 443 is the server's own port; the answer goes to the other end of the connection, your port, 50423.

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `nist-sp800-41r1` §2
  > a source port usually identifies the port number on the source host that the destination host should reply to.
- Note: RFC 9293 defines a TCP connection by its two address-and-port ends.

### units[0].practice[1].options[2] (question "reply-port") — ✅

Claim: 80, the web's usual port, is wrong here; this connection is to 443, and the answer goes back to the port it came from, 50423.

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `nist-sp800-41r1` §2
  > a source port usually identifies the port number on the source host that the destination host should reply to.
- `rfc-9110` §4.2.1
  > TCP port 80 (the reserved port for WWW services) is the default.
- Note: RFC 9293 defines a TCP connection by its two ends; RFC 9110 defines HTTP's default port.
- Note: calling 80 the web's usual port is loose, since most sites today use 443. It is the wording of a wrong option, and the lesson gives 443 as the secure web's port.

### units[0].practice[2].options[0] (question "which-port") — ✅

Claim: 443 is the standard port for HTTPS. Marked right.

- `rfc-9110` §4.2.2
  > TCP port 443 (the reserved port for HTTP over TLS) is the default.
- Note: RFC 9110 is the current document that defines the https scheme and its default port.

### units[0].practice[2].options[1] (question "which-port") — ✅

Claim: 80 is for plain HTTP; HTTPS uses 443.

- `rfc-9110` §4.2.1
  > TCP port 80 (the reserved port for WWW services) is the default.
- `rfc-9110` §4.2.2
  > TCP port 443 (the reserved port for HTTP over TLS) is the default.
- Note: RFC 9110 is the current document that defines both schemes and their default ports.

### units[0].practice[2].options[2] (question "which-port") — ✅

Claim: 22 is SSH's port.

- `rfc-4253` §4.1
  > the server normally listens for connections on port 22. This port number has been registered with the IANA, and has been officially assigned for SSH.
- Note: RFC 4253 defines SSH's transport protocol and the port it uses over TCP. Not obsoleted.

### units[0].practice[2].options[3] (question "which-port") — ✅

Claim: 3389 is Remote Desktop's port.

- `microsoft-rdp-port` §Change the Remote Desktop listening port on your computer
  > Remote Desktop allows remote connections to computers running Windows or Windows Server over the Remote Desktop Protocol (RDP), listening on port 3389 by default.
- `cloudflare-rdp-browser` §4. Create an Access application
  > of your server. It will likely be port 3389.
- Note: two publishers, both pages live. The feedback leaves out that it is a default.

## Traced parts

Each was read against the Learn parts its Traces line names.

- backing (the lesson's subtitle and summary): ✅
- units[0].backing (the unit's full name and purpose): ✅
- units[0].scene.backing (the scene): ✅ The addresses and the name are example data (RFC 5737, RFC 1918 and example.net).
- units[0].overview.hookBacking (the Overview hook): ✅
- units[0].overview.backing (the Overview description): ✅
- units[0].overview.facts[0] (Overview fact "Port numbers"): ✅
- units[0].overview.facts[1] (Overview fact "Common ports"): ✅
- units[0].overview.facts[2] (Overview fact "Nothing listening (TCP)"): ✅
- units[0].overview.facts[3] (Overview fact "OSI layer"): ✅
- units[0].overview.facts[4] (Overview fact "Defined in"): ✅
- units[0].steps[0] (step "port-80"): ✅
- units[0].steps[0].facts[0] (step "port-80", fact "Laptop’s port"): ✅
- units[0].steps[0].facts[1] (step "port-80", fact "Server’s port"): ✅
- units[0].steps[0].facts[2] (step "port-80", fact "The answer goes to"): ✅
- units[0].steps[0].events[0] (event "s1-syn"): ✅
- units[0].steps[0].events[1] (event "s1-match"): ✅
- units[0].steps[0].events[2] (event "s1-synack"): ✅ The log shows the laptop's own view of the addresses; Learn's NAT paragraph says what the router changes on the way.
- units[0].steps[1] (step "port-443"): ✅
- units[0].steps[1].facts[0] (step "port-443", fact "New connection"): ✅
- units[0].steps[1].facts[1] (step "port-443", fact "Two connections"): ✅
- units[0].steps[1].facts[2] (step "port-443", fact "Port 443"): ✅
- units[0].steps[1].events[0] (event "s2-syn"): ✅
- units[0].steps[1].events[1] (event "s2-match"): ✅
- units[0].steps[1].events[2] (event "s2-synack"): ✅
- units[0].steps[2] (step "port-22"): ✅
- units[0].steps[2].facts[0] (step "port-22", fact "Laptop’s port"): ✅
- units[0].steps[2].facts[1] (step "port-22", fact "Server’s port"): ✅
- units[0].steps[2].facts[2] (step "port-22", fact "Not the web server"): ✅
- units[0].steps[2].events[0] (event "s3-syn"): ✅
- units[0].steps[2].events[1] (event "s3-match"): ✅
- units[0].steps[2].events[2] (event "s3-synack"): ✅
- units[0].steps[3] (step "port-3389"): ✅
- units[0].steps[3].facts[0] (step "port-3389", fact "Server’s port"): ✅
- units[0].steps[3].facts[1] (step "port-3389", fact "Listening on 3389"): ✅
- units[0].steps[3].facts[2] (step "port-3389", fact "The answer"): ✅
- units[0].steps[3].facts[3] (step "port-3389", fact "Your app reports"): ✅
- units[0].steps[3].events[0] (event "s4-syn"): ✅
- units[0].steps[3].events[1] (event "s4-nomatch"): ✅
- units[0].steps[3].events[2] (event "s4-rst"): ✅
- units[0].steps[4] (step "open-port"): ✅
- units[0].steps[4].facts[0] (step "open-port", fact "Remote Desktop"): ✅
- units[0].steps[4].facts[1] (step "open-port", fact "Port 3389"): ✅
- units[0].steps[4].facts[2] (step "open-port", fact "The answer"): ✅
- units[0].steps[4].events[0] (event "s5-add"): ✅
- units[0].steps[4].events[1] (event "s5-syn"): ✅
- units[0].steps[4].events[2] (event "s5-match"): ✅
- units[0].steps[4].events[3] (event "s5-synack"): ✅

## Example and analogy parts

None on the sheet.

## Unbacked items

- title: ✅
- units[0].name: ✅
- units[0].practice[0].prompt (question "closed-port"): ✅ No false premise.
- units[0].practice[1].prompt (question "reply-port"): ✅ No false premise.
- units[0].practice[2].prompt (question "which-port"): ✅ It says by default, so 443 is the one right answer.

## Sources

All fetched from the publisher's own site and checked on 2026-12-26.

- cisco-fmc-access-rules: live; Cisco's own guide for release 7.7, updated March 2025, with no retirement notice on the page.
- cloudflare-network-ports: live; updated December 2026.
- cloudflare-rdp-browser: live; updated December 2026.
- iana-ports: the live registry (its XML form), updated 24 December 2026.
- microsoft-dynamic-ports: live; applies to supported versions of Windows Server; updated February 2026.
- microsoft-netstat: live; applies to Windows 11 and Windows Server 2025; updated September 2026.
- microsoft-rdp-enable: live; applies to Windows 11 and Windows Server 2025; updated June 2025.
- microsoft-rdp-port: live; applies to Windows 11 and Windows Server 2025; updated June 2025.
- microsoft-windows-firewall: live; updated November 2026.
- microsoft-winsock-errors: live; updated August 2021; still the reference for Windows socket errors.
- nist-sp800-41r1: NIST's publication page lists Revision 1 as final, with no withdrawal and no later revision.
- openbsd-man-connect: live manual page for OpenBSD-current, dated September 2026.
- openbsd-man-netstat: live manual page for OpenBSD-current, dated July 2026.
- paloalto-layer-3-vs-7: live explainer page by the publisher.
- paloalto-port-scan: live explainer page by the publisher.
- rfc-1122: Internet Standard, not obsoleted; updated by nine RFCs, none of which changes the UDP rule used here.
- rfc-3022: Informational, not obsoleted, no updates.
- rfc-4251: Proposed Standard, not obsoleted; its updates do not touch what is cited.
- rfc-4253: Proposed Standard, not obsoleted; its updates do not touch the port.
- rfc-4787: Best Current Practice, not obsoleted; updated by RFC 6888 and RFC 7857, which do not change what is cited.
- rfc-6056: Best Current Practice, not obsoleted, no updates.
- rfc-6335: Best Current Practice, not obsoleted, no updates.
- rfc-768: Internet Standard, not obsoleted; updated by RFC 9868, which adds options and leaves the ports alone.
- rfc-791: Internet Standard, not obsoleted; its updates do not touch addressing.
- rfc-792: Internet Standard, not obsoleted; its updates keep the port unreachable code.
- rfc-9110: Internet Standard, not obsoleted, no updates.
- rfc-9293: Internet Standard, not obsoleted, no updates.

## Limit overrides

None.
