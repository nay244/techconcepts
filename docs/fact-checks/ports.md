```json fact-check
{
  "slug": "ports",
  "hash": "0f05a970e11b539aeb4ba1c2892772059712aca6352f70ce0d640872f8ffcb45",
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
    "units[0].steps[3].deep[0] (step \"port-3389\", Go deeper)": "⚠️",
    "units[0].steps[4].deep[0] (step \"open-port\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-port\")": "✅",
    "units[0].learn.terms[1] (\"term-listen\")": "✅",
    "units[0].learn.terms[2] (\"term-well-known\")": "✅",
    "units[0].learn.terms[3] (\"term-temporary\")": "⚠️",
    "units[0].learn.terms[4] (\"term-connection\")": "✅",
    "units[0].learn.terms[5] (\"term-open\")": "✅",
    "units[0].learn.terms[6] (\"term-closed\")": "✅",
    "units[0].learn.terms[7] (\"term-reset\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "⚠️",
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
    "units[0].practice[0].options[0] (question \"closed-port\")": "⚠️",
    "units[0].practice[0].options[1] (question \"closed-port\")": "⚠️",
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
    "count": 130,
    "digest": "6badfcb97633c3df4d76f485663934565ae7730c318e41363cee0589f90e15d5",
    "files": {
      "paloalto-layer-3-vs-7": "739355fca712a12cf4cd3268845f9291a4f30d966ea131f639df4df067cf0677",
      "microsoft-windows-firewall": "859dfbe63c98c04cc3012ecc93e38df34859b1f4c5400126a53749403aba3527",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-6335": "a78d74017b69a480034b81a8951f05ea35841ae4769ab4fe9787ecc689fb783a",
      "rfc-4253": "b471173305154f6c66facffcf7a4a25fc5c32765cb30542120be6c20a88f1ed3",
      "microsoft-rdp-port": "393dcb54e6390bddf83090823d79385284498c433b7a9bdf79d8dc0a40205a27",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "nist-sp800-41r1": "3e8d6457bc4c7af73b417e71003f13c1ce1a3b38be3ab1eea9c4ad143f0cdfc6",
      "iana-ports": "7bc8490f009edb82b7bc40610cadcc5ad655f68882d27cfc1b8905de479ac4a8",
      "microsoft-netstat": "29f3a371839fd8de3d633ab7ae9e4bc736e29ccd5eae9bfe03807a3062ca93b6",
      "paloalto-port-scan": "dbffdc2f88d2963e972e5e35035211e2b7233936f3b87532e6857ff2c2e7e47d",
      "rfc-6056": "2d899269f777944a49b7bcd5373a53284b4b6425a5e957bee90959e976ad26bb",
      "microsoft-dynamic-ports": "92e3b3511db6d9be6f16c4e7fee3a8abb978220624314cbd2e82bb9c46bbdd50",
      "microsoft-rdp-enable": "25b371dc23f6d6dbec1a7553fa0f1518c3297caca03e3a3114cede78fcc905e0",
      "microsoft-winsock-errors": "05ed3c409d63390165ee2b85ce929c4795780a99cbd7f32d183d767e09262d1a",
      "cisco-fmc-access-rules": "eeebea78481215fff2e3035d8c487397831c37570c17df172847e1beeece3654",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "rfc-792": "58714393ded142bacf188d7e8977eef98f4110c4c87ac94595f750df5664c2c6",
      "rfc-3022": "c57fe60c46eff630d4d82eece5bf624ba3ac80f16711e7acdb44a28e01331d86",
      "rfc-4787": "5db82ec5f0d6b9b0fc0a37ce7d5b40592e4e6f41562ba8fbc55f1daa52648405",
      "rfc-768": "7dc8880e1ecef9c3f9da0db4b876a16e96bfa4f0953cc9d977d414f8f680c2f0",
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
    "units[0].steps[3].deep[0] (step \"port-3389\", Go deeper)": "aadd62ac337ab19ce59504805e3d9e047a12682db282c71d854136cb6e41335e",
    "units[0].steps[4].deep[0] (step \"open-port\", Go deeper)": "8db1b650ec1fa6c3803cea83abd013ef53aa587577c2db793152eee9bb154bf8",
    "units[0].learn.lead[0] (\"lead-1\")": "c08a33bef512c39b1fe38b6cd299adf9fe49b6c72b5456380c005b3a29e2569c",
    "units[0].learn.terms[0] (\"term-port\")": "92e9940add29cb32ce418163fa2d80502c278a0a22f455590da9f827f90e996a",
    "units[0].learn.terms[1] (\"term-listen\")": "a48f3062d44a22f9f93c33f54eb501be0fba211217763efb4e7e686a31b42f8c",
    "units[0].learn.terms[2] (\"term-well-known\")": "e9908a5d5a866dd2a87a4597329e5d32ec2f45322b12284c3aecce0e1e8fcbac",
    "units[0].learn.terms[3] (\"term-temporary\")": "c930edc93c5ad96491bd53142f78fa1b398bc89ef2732e401602b2a2c7327f85",
    "units[0].learn.terms[4] (\"term-connection\")": "dc7b1a3d4f1e012be38a4a17a68ec5fd93208fecc11e9e117d4a35b3f2307f2e",
    "units[0].learn.terms[5] (\"term-open\")": "f3c55c727930ad0eb081698ecf1c6647f7da1a32fea73667ade1274cf28a13d0",
    "units[0].learn.terms[6] (\"term-closed\")": "2b08a57710b34e40a1519abee3cba883c25f9999abd51931f588a887fb20905f",
    "units[0].learn.terms[7] (\"term-reset\")": "ad85759ffc30d31d1871ce495977c9087ccdc364d301a16c34115a0ba828a71a",
    "units[0].learn.pattern (\"pattern\")": "0f8d423fbec7fae3a2077f5132ff0d3364d75bb11d15cb93f77ecf89797f9132",
    "units[0].learn.why[0] (\"why-1\")": "15a22abb88ab3c1bbb39988c95a02a52f954fb578ec8987abcbb0931274aeeda",
    "units[0].learn.why[1] (\"why-2\")": "a78a1dbd7eacbf59018e88074471bd9a04db9b89ed4f05edf1380e3bf9ea9963",
    "units[0].learn.deep[0] (\"deep-firewall\", Learn's Go deeper)": "a8778151d0b1bcf03da2e879fa5e56de3906ba744b06968ecd9b2cbf2d05ad73",
    "units[0].learn.deep[1] (\"deep-udp\", Learn's Go deeper)": "9675bb7c8e37c64bf9e618b9782661354ab4a44182ed4db01e9f612eb96050d6",
    "units[0].learn.deep[2] (\"deep-nat\", Learn's Go deeper)": "9062a7f79a66dd05a68c7808cdcab572369c3801869f9b93a292d090b51042db",
    "units[0].learn.facts[0] (\"fact-defined\")": "7ac852d249ed91c159841f88bf624470563a646ade7c18ebac0c91d552b695a8",
    "units[0].learn.facts[1] (\"fact-osi\")": "bbaea6c5506cc073736e2f20f65ed49bde6ab116a362e76d432519e5ee7d34f9",
    "units[0].learn.facts[2] (\"fact-numbers\")": "1463ced71b49efa8006a1234d0c42e0bedad2e9a102cde8276ed5876267e4a17",
    "units[0].learn.facts[3] (\"fact-two-ports\")": "50ce38a9a562889b410d493242be7005038fced16f86d576200bbc0143698b04",
    "units[0].learn.facts[4] (\"fact-common\")": "61748d3dd5c243e8f2b07299a6e302738b15870c16550250c4f5d9b9371788eb",
    "units[0].learn.facts[5] (\"fact-ranges\")": "72fb3a63eb217e132ba88353c4423b2fcc931eaf198e7ce832f3e9ca2864b2b7",
    "units[0].learn.facts[6] (\"fact-temporary\")": "9a3d6a5e8ab553b94dd935d73c48661a34469347a2736f7407cefa0264cd7e70",
    "units[0].learn.facts[7] (\"fact-handshake\")": "41a1f56e8257078c08dc681e5d8366680181016212b2758827954504edb04a9b",
    "units[0].learn.facts[8] (\"fact-closed\")": "126000cdf6ace7cbc7cd64ee26dc0c86509b695c5d5edca66a67a065aa016dc2",
    "units[0].learn.facts[9] (\"fact-see\")": "071c70bc08de31c96b1af59e64e60450a1120f45a2bfafddb4383f3d68eb3d6d",
    "units[0].practice[0].options[0] (question \"closed-port\")": "2fec40056be41219c12da30d735645636ff80d180a14adf613392a6658f9dd2c",
    "units[0].practice[0].options[1] (question \"closed-port\")": "45fa7a2d97736dfabda6125c01d671ffc8e5d9adc49a0f4ed47a5415f5d73046",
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

Currency of each source is under "Sources"; every one was fetched and checked on 2026-12-26.

## Claims

### units[0].osi — ✅

Layers: 4.

- `paloalto-layer-3-vs-7` §What is the difference between Layer 7 and Layer 4 firewall?
  > layer 4 firewalls filter traffic based on transport layer information like TCP/UDP ports
- `microsoft-windows-firewall` §Firewall rules
  > For transport layer protocols, TCP and UDP, you can specify ports or port ranges.
- Note: Palo Alto gives the number and the name; Microsoft gives the name only, and the transport layer is layer 4. Cisco's access-rules page, cited elsewhere in this lesson, also puts a TCP port at OSI layer 4.
- Note: the same Palo Alto page says that layer 3 firewalls filter on ports too. That is about what a product inspects, not about where ports sit, so it is no contradiction.
- Note: both pages are live vendor pages, checked 2026-12-26.

### units[0].steps[0].deep[0] (step "port-80", Go deeper) — ✅

"A port is not a plug on the back of a computer. It is only a number in the message."

- `rfc-9293` §3.1
  > Destination Port:  16 bits
  >
  > The destination port number.
- `rfc-6335` §3
  > They have relied on the concept of "ports" as logical
  > entities for Internet communication.
- Note: RFC 9293 is the current definition of the TCP header, including its two port fields. RFC 6335 calls ports logical and says they are 16-bit numbers.
- Note: this leaves out that a socket for a cable is also called a port. In a lesson on port numbers, the sentence plainly separates the two meanings.

### units[0].steps[1].deep[0] (step "port-443", Go deeper) — ✅

"One server port can carry many connections at once. Each is told apart by the other end’s address and port."

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `rfc-9293` §4
  > The portion of a connection identifier used for
  > demultiplexing connections at an endpoint.
- `rfc-6335` §3
  > the combination of source and destination port
  > numbers together with the IP addresses of the communicating end
  > systems uniquely identifies a session of a given transport protocol.
- Note: RFC 9293 is the current definition of a TCP connection and of how it is identified. With the server's own address and port fixed, the other end's address and port are what differ.

### units[0].steps[2].deep[0] (step "port-22", Go deeper) — ✅

"SSH’s port, 22, is registered with IANA and officially assigned for SSH."

- `rfc-4253` §4.1
  > This port number has been registered with the IANA, and has
  > been officially assigned for SSH.
- Note: RFC 4253 defines SSH's transport, including the port its server listens on. The live IANA registry, read in this run, lists TCP 22 for SSH. The RFCs that update 4253 change algorithms and extensions, not the port.

### units[0].steps[3].deep[0] (step "port-3389", Go deeper) — ⚠️

"TCP’s standard says a reset is sent whenever a segment arrives that apparently is not intended for the current connection. A SYN that does not match an existing connection is rejected this way."

- `rfc-9293` §3.5.2
  > As a general rule, reset (RST) is sent whenever a segment arrives
  > that apparently is not intended for the current connection.
- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent
  > in response to any incoming segment except another reset.  A SYN
  > segment that does not match an existing connection is rejected by
  > this means.
- Note: RFC 9293 is the current definition of TCP's reset rules.

What is wrong: the second sentence drops the condition its source puts on it. The standard says this only of the CLOSED state, where nothing is listening. Every SYN that opens a new connection matches no existing connection, and in this lesson's own steps such SYNs to ports 80, 443 and 22 are accepted. Read as written, a beginner would believe that a SYN for a new connection is rejected. It needs the condition "to a port with nothing listening". The first sentence also drops the source's "general rule" hedge, which alone would pass.

### units[0].steps[4].deep[0] (step "open-port", Go deeper) — ✅

"A port number is an agreement, not a rule. Remote Desktop can be moved off 3389, and then clients must name the new port when they connect."

- `microsoft-rdp-port` §Test the new Remote Desktop listening port
  > The next time you connect to this computer by using the Remote Desktop Connection or other client, enter the hostname along with the new port.
- `rfc-6335` §3
  > need to agree on which service
  > corresponds to a particular destination port.  Although this is
  > ultimately a local decision with meaning only between the endpoints
  > of a connection, it is common for many services to have a default
  > port upon which those servers usually listen
- `rfc-6335` §9
  > the fact that
  > network traffic is flowing to or from an assigned port number does
  > not mean that it is "good" traffic, or even that it is used by the
  > assigned service.
- Note: RFC 6335 states the rule for services in general (a usual default, a local choice, and both sides needing to agree); Microsoft states it for Remote Desktop. The Remote Desktop case is an instance of the RFC's rule.

### units[0].learn.lead[0] ("lead-1") — ✅

"An IP address gets a message to the right computer. A port number says which program on that computer the message is for."

- `rfc-791` §1.1
  > The internet protocol provides for
  > transmitting blocks of data called datagrams from sources to
  > destinations, where sources and destinations are hosts identified by
  > fixed length addresses.
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to
  > multiplex distinct flows between hosts.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- Note: RFC 791 defines the Internet Protocol and its addresses; RFC 9293 defines TCP and its use of ports. The RFCs that update 791 change other header fields.
- Note: "program" is a plainer word for the sources' "application service". NAT, which can put many computers behind one address, is left out here and taught in "deep-nat".

### units[0].learn.terms[0] ("term-port") — ✅

"Port: The number that says which program or service on a computer a message is for"

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to
  > multiplex distinct flows between hosts.
- `rfc-6335` §3
  > they may also identify the application protocol and associated
  > service to which processes connect.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `iana-ports` §Note
  > Service names and port numbers are used to distinguish between different services that run
  > over transport protocols such as TCP, UDP, DCCP, and SCTP.
- Note: RFC 9293 defines TCP's port numbers and what they identify.

### units[0].learn.terms[1] ("term-listen") — ✅

"Listening: A program waiting for connections on its port"

- `rfc-9293` §3.3.2
  > LISTEN -  represents waiting for a connection request from any remote
  > TCP peer and port.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `microsoft-netstat` §netstat
  > Displays active TCP connections, ports on which the computer is listening
- Note: RFC 9293 defines TCP's LISTEN state.
- Note: UDP programs also listen, with no connection to wait for. The definition keeps to the ordinary TCP case.

### units[0].learn.terms[2] ("term-well-known") — ✅

"Well-known ports: The standard ports, 0 to 1023, that IANA assigns to common services"

- `rfc-6335` §6
  > the System Ports, also known as the Well Known Ports, from 0-1023
  > (assigned by IANA)
- `iana-ports` §Note
  > System Ports (0-1023) are assigned using the
- `paloalto-port-scan` §What is a Port Scan?
  > Ports 0 to 1023 are identified as the “well-known ports” or standard ports and have been assigned services by the Internet Assigned Numbers Authority (IANA).
- Note: RFC 6335 defines the three port ranges and their names.
- Note: leaves out that some numbers in the range are unassigned or reserved.

### units[0].learn.terms[3] ("term-temporary") — ⚠️

"Temporary (ephemeral) port: The port your device picks for its own side of a connection, so answers can come back to it"

- `rfc-6056` §1
  > The IP address and
  > port number of the client are normally left unspecified by the client
  > application and thus are chosen automatically by the client
  > networking stack.  Ports chosen automatically by the networking stack
  > are known as ephemeral ports [Stevens].
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > Microsoft has increased the dynamic client port range for outgoing connections
- `rfc-6335` §8.1.2
  > Application software may simply use any
  > dynamic port that is available on the local host, without any sort
  > of assignment.
- `nist-sp800-41r1` §2
  > a source port
  > usually identifies the port number on the source host that the destination host should reply to

What is wrong: the claim is true, but its second half is not confirmed. That answers come back to this port is stated by NIST alone; RFC 6056 §1, RFC 6335 §8.1.2 and the Microsoft page speak only of how the port is picked, and none of the four is marked as defining it. It needs one more citation that says where answers go, such as RFC 768's Fields, which "fact-two-ports" already cites. The first half (the device picks the port for its own side) is confirmed.

### units[0].learn.terms[4] ("term-connection") — ✅

"Connection: An agreed two-way path for data, known by both addresses and both ports"

- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a
  > connection.
- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `rfc-6335` §3
  > the combination of source and destination port
  > numbers together with the IP addresses of the communicating end
  > systems uniquely identifies a session of a given transport protocol.
- `nist-sp800-41r1` §2
  > source IP address and port with destination IP address and port helps define the session.
- Note: RFC 9293 defines the TCP connection, its set-up and its identifier. "Agreed" is the beginner's word for the handshake.

### units[0].learn.terms[5] ("term-open") — ✅

"Open port: A port with a program listening on it"

- `rfc-9293` §3.9.1.1
  > If the active/passive flag is set to passive, then this is a call to
  > LISTEN for an incoming connection.
- `microsoft-rdp-enable` §Enable Remote Desktop on your PC
  > Enabling Remote Desktop opens a port on your PC, making it accessible to devices on your local network.
- `paloalto-port-scan` §What is a Port Scan?
  > Running a port scan on a network or server reveals which ports are open and listening (receiving information)
- Note: "open" can also mean allowed through a firewall. That second use is left out; "deep-firewall" covers a blocked port.

### units[0].learn.terms[6] ("term-closed") — ✅

"Closed port: A port with nothing listening on it: a connection to it is refused"

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent
  > in response to any incoming segment except another reset.
- `paloalto-port-scan` §Port Scanning Results
  > The target network/server has received the request, but no service is listening
- `microsoft-winsock-errors` §WSAECONNREFUSED
  > No connection could be made because the target computer actively refused it. This usually results from trying to connect to a service that is inactive on the foreign host
- Note: this is the TCP case. UDP has no connection to refuse, and "deep-udp" says what happens there.

### units[0].learn.terms[7] ("term-reset") — ✅

"Reset (RST): The TCP message a closed port sends back"

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent
  > in response to any incoming segment except another reset.
- `rfc-9293` §3.10.7.1
  > An incoming segment not
  > containing a RST causes a RST to be sent in response.
- `paloalto-port-scan` §Types of Port Scans
  > a closed port that receives an unsolicited FIN packet, will respond with an RST
- Note: RFC 9293 defines the RST control bit and when it is sent.
- Note: leaves out that a reset can also end a connection that is already open, and says "port" where the server's TCP is the sender.

### units[0].learn.pattern ("pattern") — ✅

"Read the destination port; Find the program listening; Listening: send SYN-ACK; Not listening: send RST. What a server’s TCP does with each new connection request, in outline."

- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `rfc-9293` §3.3.2
  > LISTEN -  represents waiting for a connection request from any remote
  > TCP peer and port.
- `rfc-9293` §3.10.7.2
  > ISS
  > should be selected and a SYN segment sent of the form:
  >
  > <SEQ=ISS><ACK=RCV.NXT><CTL=SYN,ACK>
- `rfc-9293` §3.10.7.1
  > An incoming segment not
  > containing a RST causes a RST to be sent in response.
- Note: RFC 9293 defines how a TCP endpoint processes an arriving segment in the LISTEN and CLOSED states. The first two names put in plain words how the listener is found, by the destination port.
- Note: leaves out security checks, full queues and firewalls. The note itself says "in outline".

### units[0].learn.why[0] ("why-1") — ✅

"One computer can run many services at the same address. Each listens on its own port, and the port number in a message says which one it is for."

- `iana-ports` §Note
  > Service names and port numbers are used to distinguish between different services that run
  > over transport protocols such as TCP, UDP, DCCP, and SCTP.
- `rfc-6335` §3
  > it is common for many services to have a default
  > port upon which those servers usually listen, when possible
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to
  > multiplex distinct flows between hosts.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- Note: RFC 9293 defines TCP's port numbers and what they identify.
- Note: "its own port" is loose for a service that listens on more than one, as the lesson's web server does. The point that ports tell services apart stands.

### units[0].learn.why[1] ("why-2") — ⚠️

"Services usually sit on fixed, well-known ports, so a client knows which port to connect to. The client’s side usually needs no fixed number: its system picks a free temporary port, and the answer comes back to it."

- `rfc-6056` §1
  > Services are usually located at fixed, "well-known" ports [IANA] at
  > the host supplying the service (the server).
- `rfc-6056` §1
  > The IP address and
  > port number of the client are normally left unspecified by the client
  > application and thus are chosen automatically by the client
  > networking stack.
- `rfc-6335` §8.1.2
  > Application software may simply use any
  > dynamic port that is available on the local host, without any sort
  > of assignment.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > This range is in addition to well-known ports that are used by services and applications.
- `nist-sp800-41r1` §2
  > a source port
  > usually identifies the port number on the source host that the destination host should reply to

What is wrong: everything here is true, but the last clause, that the answer comes back to the temporary port, is stated by NIST alone among the four cited passages, and none is marked as defining it. It needs one more citation that says where answers go, such as RFC 768's Fields or RFC 9293 §4. The other claims are confirmed.

### units[0].learn.deep[0] ("deep-firewall", Learn's Go deeper) — ✅

"A firewall can block a port even while a program listens on it. Then there is often no answer at all, not a reset."

- `microsoft-rdp-enable` §Prerequisites
  > Remote Desktop is enabled on the remote PC.
- `microsoft-rdp-enable` §Prerequisites
  > Remote Desktop connections are allowed through the remote PC’s firewall.
- `paloalto-port-scan` §Port Scanning Results
  > Typically, packets sent to filtered ports will not receive a response
- `paloalto-port-scan` §Port Scanning Results
  > blocking open ports with firewalls
- `cisco-fmc-access-rules` §Access control rule blocking actions
  > Block and Block with reset actions immediately stop traffic from entering the network. Block with reset rules reset the connection
- Note: Microsoft lists the firewall as a requirement separate from the service being on, and Palo Alto speaks of blocking open ports: both show a blocked port with a listener. Palo Alto states the silence, and Cisco keeps the reset for a separate kind of block rule.
- Note: "often" leaves room for firewalls that do send a reset or an error.

### units[0].learn.deep[1] ("deep-udp", Learn's Go deeper) — ✅

"UDP has ports too. A message to a UDP port that nothing is listening on may get an ICMP “port unreachable” message back."

- `rfc-1122` §4.1.3.1
  > If a datagram arrives addressed to a UDP port for which
  > there is no pending LISTEN call, UDP SHOULD send an ICMP
  > Port Unreachable message.
- `rfc-792` §Destination Unreachable Message, page 4
  > 3 = port unreachable;
- Note: RFC 1122 defines what a host's UDP must and should do; RFC 792 defines the ICMP message and its code 3. The RFCs that update them leave this rule and this code as they are.

### units[0].learn.deep[2] ("deep-nat", Learn's Go deeper) — ✅

"On the way out, your home router swaps your laptop’s address, and often its port, for its own, so the server sees the router’s address. The NAT lesson shows how."

- `rfc-3022` §2.2
  > NAPT translates the tuple of source
  > address 10.0.0.10 and source TCP port 3017 in the IP and TCP headers
  > into the globally unique 138.76.28.4 and a uniquely assigned TCP
  > port, say 1024, before the packet is forwarded.
- `rfc-4787` §3
  > NAPT is by far the most commonly deployed NAT device.  NAPT allows
  > multiple internal hosts to share a single public IP address
  > simultaneously.
- `rfc-4787` §3
  > to translate the (private IP address,
  > private port number) tuple to a (public IP address, public port
  > number) tuple, and vice versa
- Note: leaves out IPv6, which usually needs no such swap, and providers that translate the address a second time.
- Note: neither RFC is obsoleted; the two that update RFC 4787 keep the address and port translation.

### units[0].learn.facts[0] ("fact-defined") — ✅

"Defined in: RFC 9293 (TCP) and RFC 768 (UDP); IANA keeps the list of port numbers (RFC 6335)"

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to
  > multiplex distinct flows between hosts.
- `rfc-768` §Fields
  > Destination  Port has a meaning  within  the  context  of  a  particular
  > internet destination address.
- `rfc-6335` §Abstract
  > This document defines the procedures that the Internet Assigned
  > Numbers Authority (IANA) uses when handling assignment and other
  > requests related to the Service Name and Transport Protocol Port
  > Number registry.
- `iana-ports` §Note
  > The registration procedures for service names and port numbers are specified in
- Note: RFC 9293 defines TCP and its port fields, RFC 768 defines UDP and its port fields, and RFC 6335 defines how IANA runs the registry. RFC 9868 updates RFC 768 with options and leaves the ports alone.

### units[0].learn.facts[1] ("fact-osi") — ✅

"OSI layer: 4, transport"

- `paloalto-layer-3-vs-7` §What is the difference between Layer 7 and Layer 4 firewall?
  > layer 4 firewalls filter traffic based on transport layer information like TCP/UDP ports
- `microsoft-windows-firewall` §Firewall rules
  > For transport layer protocols, TCP and UDP, you can specify ports or port ranges.
- Note: Palo Alto gives both the number and the name; Microsoft gives the name.

### units[0].learn.facts[2] ("fact-numbers") — ✅

"Port numbers: 0 to 65535"

- `rfc-9293` §3.1
  > Source Port:  16 bits
- `rfc-6335` §3
  > Ports are
  > 16-bit numbers
- `paloalto-port-scan` §What is a Port Scan?
  > They are numbered from 0 to 65535
- Note: RFC 9293 defines the size of TCP's port fields, and 16 bits hold 0 to 65535.
- Note: leaves out that port 0 is reserved.

### units[0].learn.facts[3] ("fact-two-ports") — ✅

"Every TCP or UDP message: carries two port numbers: a destination port, which says which service it is for, and a source port, which says where answers should go"

- `rfc-9293` §3.1
  > Source Port:  16 bits
  >
  > The source port number.
  >
  > Destination Port:  16 bits
  >
  > The destination port number.
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port
  > of the sending  process,  and may be assumed  to be the port  to which a
  > reply should  be addressed  in the absence of any other information.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host, and a source port
  > usually identifies the port number on the source host that the destination host should reply to.
- Note: RFC 9293 and RFC 768 define the two port fields of the TCP and UDP headers.
- Note: leaves out that a UDP sender that wants no answer may leave its source port unused. The field is still there, holding zero.

### units[0].learn.facts[4] ("fact-common") — ✅

"Common ports: 22 SSH (secure remote login), 80 HTTP (the web), 443 HTTPS (the secure web), 3389 Remote Desktop (connecting to a Windows computer)"

- `rfc-4253` §4.1
  > When used over TCP/IP, the server normally listens for connections on
  > port 22.
- `rfc-4251` §1
  > Secure Shell (SSH) is a protocol for secure remote login and other
  > secure network services over an insecure network.
- `rfc-9110` §4.2.1
  > If the port
  > subcomponent is empty or not given, TCP port 80 (the reserved port
  > for WWW services) is the default.
- `rfc-9110` §4.2.2
  > If the port
  > subcomponent is empty or not given, TCP port 443 (the reserved port
  > for HTTP over TLS) is the default.
- `microsoft-rdp-port` §Change the Remote Desktop listening port on your computer
  > Remote Desktop allows remote connections to computers running Windows or Windows Server over the Remote Desktop Protocol (RDP), listening on port 3389 by default.
- `cloudflare-rdp-browser` §4. Create an Access application
  > It will likely be port 3389.
- `cloudflare-rdp-browser` §4. Create an Access application
  > The App Launcher allows users to view the Windows servers that they can access using browser-based RDP.
- `paloalto-port-scan` §What is a Port Scan?
  > Port 80 (TCP) — World Wide Web HTTP
- `cloudflare-network-ports` §Network ports compatible with Cloudflare’s proxy
  > By default, Cloudflare proxies traffic destined for the HTTP/HTTPS ports listed below.
- `cloudflare-network-ports` §How to enable Cloudflare’s proxy for additional ports
  > you have an SSH server that listens for incoming connections on port 22
- Note: RFC 4253 defines SSH's port, RFC 4251 defines what SSH is, and RFC 9110 defines the default ports of http and https.
- Note: these are defaults, and a service can be moved. The "open-port" step's Go deeper says so.

### units[0].learn.facts[5] ("fact-ranges") — ✅

"Number ranges: 0-1023 well-known, 1024-49151 registered, 49152-65535 dynamic (never assigned)"

- `rfc-6335` §6
  > the System Ports, also known as the Well Known Ports, from 0-1023
  > (assigned by IANA)
- `rfc-6335` §6
  > the User Ports, also known as the Registered Ports, from 1024-
  > 49151 (assigned by IANA)
- `rfc-6335` §6
  > the Dynamic Ports, also known as the Private or Ephemeral Ports,
  > from 49152-65535 (never assigned)
- `iana-ports` §Note
  > Dynamic and/or Private Ports (49152-65535) are not assigned.
- `paloalto-port-scan` §What is a Port Scan?
  > Ports 0 to 1023 are identified as the “well-known ports”
- Note: RFC 6335 defines the three ranges and their names.

### units[0].learn.facts[6] ("fact-temporary") — ✅

"Temporary ports: picked by your device for each new connection, often from 49152-65535; some systems use other ranges"

- `rfc-6056` §1
  > Ports chosen automatically by the networking stack
  > are known as ephemeral ports [Stevens].
- `rfc-6056` §2.1
  > The dynamic port range defined by IANA consists of the 49152-65535
  > range, and is meant for the selection of ephemeral ports.
- `rfc-6056` §3.2
  > ephemeral port selection algorithms should use
  > the whole range 1024-65535.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > The new default start port is 49152, and the new default end port is 65535.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > This is a change from the configuration of earlier versions of Windows that used a default port range of 1025 through 5000.
- Note: for other ranges, Microsoft gives systems that used one, and RFC 6056 advises a wider one. "Often" and "some systems" keep the claim within both.

### units[0].learn.facts[7] ("fact-handshake") — ✅

"Opening a TCP connection: SYN, SYN-ACK, ACK"

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a
  > connection.
- `rfc-9293` §3.5
  > 2.  SYN-SENT    --> <SEQ=100><CTL=SYN>               --> SYN-RECEIVED
  >
  > 3.  ESTABLISHED <-- <SEQ=300><ACK=101><CTL=SYN,ACK>  <-- SYN-RECEIVED
  >
  > 4.  ESTABLISHED --> <SEQ=101><ACK=301><CTL=ACK>       --> ESTABLISHED
- `paloalto-port-scan` §Types of Port Scans
  > This SYN, SYN-ACK, ACK exchange comprises a TCP handshake.
- Note: RFC 9293 defines the three-way handshake. The rare case of both sides opening at once is left out.

### units[0].learn.facts[8] ("fact-closed") — ✅

"Nothing listening (TCP): the server answers with a reset (RST), and your app reports the connection refused"

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent
  > in response to any incoming segment except another reset.
- `rfc-9293` §3.10.7.1
  > An incoming segment not
  > containing a RST causes a RST to be sent in response.
- `microsoft-winsock-errors` §WSAECONNREFUSED
  > No connection could be made because the target computer actively refused it.
- `openbsd-man-connect` §ERRORS
  > The attempt to connect was forcefully rejected.
- Note: RFC 9293 defines the reset. Microsoft and OpenBSD, two independent vendors, each give the error that the system hands to the app.
- Note: "reports" is loose. An app gets this error from the system, and some apps show it in other words.

### units[0].learn.facts[9] ("fact-see") — ✅

"See your own: the netstat command can list the ports your computer is listening on"

- `microsoft-netstat` §Parameters
  > Displays all active TCP connections and the TCP and UDP ports on which the computer is listening.
- `openbsd-man-netstat` §DESCRIPTION
  > With the default display, show only listening sockets.
- Note: leaves out the option each system needs, and that some Linux systems come with another tool instead.

### units[0].practice[0].options[0] (question "closed-port") — ⚠️

"A reset (RST): the connection is refused." Feedback: "Right. With nothing listening, the server’s TCP answers with a reset, and your app reports the connection refused." (right)

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent
  > in response to any incoming segment except another reset.
- `microsoft-winsock-errors` §WSAECONNREFUSED
  > No connection could be made because the target computer actively refused it.
- Note: RFC 9293 defines when a reset is sent, so the answer itself is confirmed, and marking it right is correct.

What is wrong: the feedback's last claim, that your app reports the connection refused, is true but rests here on Microsoft alone. RFC 9293 §3.5.2 says nothing of what the app is told. "fact-closed" has the second source for it, OpenBSD's connect page, which this option does not cite.

### units[0].practice[0].options[1] (question "closed-port") — ⚠️

"Nothing at all." Feedback: "Not quite. A closed port answers with a reset. Silence is what you often get when a firewall blocks the port." (not right)

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent
  > in response to any incoming segment except another reset.
- `paloalto-port-scan` §Port Scanning Results
  > Typically, packets sent to filtered ports will not receive a response
- Note: RFC 9293 defines when a reset is sent, so the first claim is confirmed, and marking the option wrong is correct.

What is wrong: the claim about a firewall's silence is true but rests here on Palo Alto alone; RFC 9293 §3.5.2 does not speak of firewalls. "deep-firewall" has the second source for it, Cisco's blocking actions, which this option does not cite.

### units[0].practice[0].options[2] (question "closed-port") — ✅

"The web server on port 80 answers instead." Feedback: "Not quite. The port says which program a message is for, and a message for 3389 is not for the program on port 80." (not right)

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to
  > multiplex distinct flows between hosts.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `rfc-9110` §4.2.1
  > TCP port 80 (the reserved port
  > for WWW services) is the default.
- Note: RFC 9293 defines TCP's ports; RFC 9110 defines the default port of http.

### units[0].practice[1].options[0] (question "reply-port") — ✅

"50423, the port it came from." Feedback: "Yes. The answer goes from the server’s port, 443, back to your temporary port, so your laptop knows it is for the browser." (right)

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `rfc-9293` §4
  > The portion of a connection identifier used for
  > demultiplexing connections at an endpoint.
- `nist-sp800-41r1` §2
  > a source port
  > usually identifies the port number on the source host that the destination host should reply to.
- Note: RFC 9293 defines the connection as a path between two address-and-port ends, and the port as what sorts connections at each end. NIST says outright that the reply goes to the source port.

### units[0].practice[1].options[1] (question "reply-port") — ✅

"443." Feedback: "Not quite. 443 is the server’s own port. The answer goes to the other end of the connection: your port, 50423." (not right)

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `nist-sp800-41r1` §2
  > a source port
  > usually identifies the port number on the source host that the destination host should reply to.
- Note: RFC 9293 defines the connection by its two ends, which is the point the feedback makes.

### units[0].practice[1].options[2] (question "reply-port") — ✅

"80, the web’s usual port." Feedback: "Not quite. This connection is to 443, and the answer goes back to the port it came from, 50423." (not right)

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `nist-sp800-41r1` §2
  > a source port
  > usually identifies the port number on the source host that the destination host should reply to.
- `rfc-9110` §4.2.1
  > TCP port 80 (the reserved port
  > for WWW services) is the default.
- Note: RFC 9293 defines the connection by its two ends; RFC 9110 defines port 80 as the default of http. "The web's usual port" is loose now that most pages use 443, but it stands only as a wrong answer, for the web's own reserved port.

### units[0].practice[2].options[0] (question "which-port") — ✅

"443" Feedback: "Right. 443 is the standard port for HTTPS." (right)

- `rfc-9110` §4.2.2
  > If the port
  > subcomponent is empty or not given, TCP port 443 (the reserved port
  > for HTTP over TLS) is the default.
- Note: RFC 9110 defines the https scheme and its default port. It is an Internet Standard and is not obsoleted.

### units[0].practice[2].options[1] (question "which-port") — ✅

"80" Feedback: "Not quite. 80 is for plain HTTP; HTTPS uses 443." (not right)

- `rfc-9110` §4.2.1
  > If the port
  > subcomponent is empty or not given, TCP port 80 (the reserved port
  > for WWW services) is the default.
- `rfc-9110` §4.2.2
  > TCP port 443 (the reserved port
  > for HTTP over TLS) is the default.
- Note: RFC 9110 defines both schemes and their default ports.

### units[0].practice[2].options[2] (question "which-port") — ✅

"22" Feedback: "Not quite. 22 is SSH’s port." (not right)

- `rfc-4253` §4.1
  > When used over TCP/IP, the server normally listens for connections on
  > port 22.
- Note: RFC 4253 defines SSH's transport and the port its server listens on.

### units[0].practice[2].options[3] (question "which-port") — ✅

"3389" Feedback: "Not quite. 3389 is Remote Desktop’s port." (not right)

- `microsoft-rdp-port` §Change the Remote Desktop listening port on your computer
  > listening on port 3389 by default.
- `cloudflare-rdp-browser` §4. Create an Access application
  > In Port, enter the RDP listening port
- `cloudflare-rdp-browser` §4. Create an Access application
  > It will likely be port 3389.
- Note: this is the default, which can be changed.

## Traced parts and unbacked items

Each traced item was read against the Learn parts that its `Traces:` line names.

- `title` — ✅
- `units[0].name` — ✅
- `backing (the lesson's subtitle and summary)` — ✅ "One address can run many services" is loose for one computer at one address, which "why-1" states.
- `units[0].backing (the unit's full name and purpose)` — ✅
- `units[0].scene.backing (the scene)` — ✅ The address is RFC 5737 example data and the three rows match "fact-common".
- `units[0].overview.hookBacking (the Overview hook)` — ✅
- `units[0].overview.backing (the Overview description)` — ✅
- `units[0].overview.facts[0] (Overview fact "Port numbers")` — ✅
- `units[0].overview.facts[1] (Overview fact "Common ports")` — ✅
- `units[0].overview.facts[2] (Overview fact "Nothing listening (TCP)")` — ✅
- `units[0].overview.facts[3] (Overview fact "OSI layer")` — ✅
- `units[0].overview.facts[4] (Overview fact "Defined in")` — ✅
- `units[0].steps[0] (step "port-80")` — ✅ Handing the answer to the browser puts "term-port" and "fact-two-ports" together: the answer is addressed to the port the browser's connection came from.
- `units[0].steps[0].facts[0] (step "port-80", fact "Laptop’s port")` — ✅
- `units[0].steps[0].facts[1] (step "port-80", fact "Server’s port")` — ✅
- `units[0].steps[0].facts[2] (step "port-80", fact "The answer goes to")` — ✅
- `units[0].steps[0].events[0] (event "s1-syn")` — ✅ The private source address is the laptop's own view; "deep-nat" says what the server sees.
- `units[0].steps[0].events[1] (event "s1-match")` — ✅
- `units[0].steps[0].events[2] (event "s1-synack")` — ✅ The laptop counts as connected once the SYN-ACK arrives, as the standard's handshake figure shows.
- `units[0].steps[1] (step "port-443")` — ✅
- `units[0].steps[1].facts[0] (step "port-443", fact "New connection")` — ✅
- `units[0].steps[1].facts[1] (step "port-443", fact "Two connections")` — ✅
- `units[0].steps[1].facts[2] (step "port-443", fact "Port 443")` — ✅
- `units[0].steps[1].events[0] (event "s2-syn")` — ✅
- `units[0].steps[1].events[1] (event "s2-match")` — ✅
- `units[0].steps[1].events[2] (event "s2-synack")` — ✅
- `units[0].steps[2] (step "port-22")` — ✅
- `units[0].steps[2].facts[0] (step "port-22", fact "Laptop’s port")` — ✅
- `units[0].steps[2].facts[1] (step "port-22", fact "Server’s port")` — ✅
- `units[0].steps[2].facts[2] (step "port-22", fact "Not the web server")` — ✅
- `units[0].steps[2].events[0] (event "s3-syn")` — ✅
- `units[0].steps[2].events[1] (event "s3-match")` — ✅
- `units[0].steps[2].events[2] (event "s3-synack")` — ✅
- `units[0].steps[3] (step "port-3389")` — ✅ "From another one" was read as "from another computer", which connecting to a computer implies. It does not say that the other computer must run Windows.
- `units[0].steps[3].facts[0] (step "port-3389", fact "Server’s port")` — ✅
- `units[0].steps[3].facts[1] (step "port-3389", fact "Listening on 3389")` — ✅
- `units[0].steps[3].facts[2] (step "port-3389", fact "The answer")` — ✅
- `units[0].steps[3].facts[3] (step "port-3389", fact "Your app reports")` — ✅
- `units[0].steps[3].events[0] (event "s4-syn")` — ✅
- `units[0].steps[3].events[1] (event "s4-nomatch")` — ✅
- `units[0].steps[3].events[2] (event "s4-rst")` — ✅
- `units[0].steps[4] (step "open-port")` — ✅
- `units[0].steps[4].facts[0] (step "open-port", fact "Remote Desktop")` — ✅
- `units[0].steps[4].facts[1] (step "open-port", fact "Port 3389")` — ✅
- `units[0].steps[4].facts[2] (step "open-port", fact "The answer")` — ✅
- `units[0].steps[4].events[0] (event "s5-add")` — ✅
- `units[0].steps[4].events[1] (event "s5-syn")` — ✅
- `units[0].steps[4].events[2] (event "s5-match")` — ✅
- `units[0].steps[4].events[3] (event "s5-synack")` — ✅
- `units[0].practice[0].prompt (question "closed-port")` — ✅
- `units[0].practice[1].prompt (question "reply-port")` — ✅
- `units[0].practice[2].prompt (question "which-port")` — ✅

## Sources

All checked on 2026-12-26.

- `cisco-fmc-access-rules`: live on Cisco's site, in the guide for release 7.7.
- `cloudflare-network-ports`: live in Cloudflare's documentation.
- `cloudflare-rdp-browser`: live in Cloudflare's documentation, for a current product.
- `iana-ports`: the live registry in its XML form, last updated 2026-12-24.
- `microsoft-dynamic-ports`: live, for supported versions of Windows Server; page data shows an update in February 2026.
- `microsoft-netstat`: live, for Windows 11 and Windows Server 2025 among others.
- `microsoft-rdp-enable`: live, for Windows 11 and Windows Server 2025 among others.
- `microsoft-rdp-port`: live, for Windows 11 and Windows Server 2025 among others.
- `microsoft-windows-firewall`: live, last updated 2026-11-17.
- `microsoft-winsock-errors`: live reference page.
- `nist-sp800-41r1`: NIST's publication page lists Revision 1 as published, with no withdrawal or successor shown.
- `openbsd-man-connect`: live, the manual of the current OpenBSD.
- `openbsd-man-netstat`: live, the manual of the current OpenBSD.
- `paloalto-layer-3-vs-7`: live explainer page.
- `paloalto-port-scan`: live explainer page.
- `rfc-1122`: Internet Standard, not obsoleted. Updated by nine RFCs, among them RFC 9293, which takes over its TCP part; the UDP rule cited here stands.
- `rfc-3022`: Informational, not obsoleted, no updates listed.
- `rfc-4251`: not obsoleted. Updated by RFC 8308 and RFC 9141, neither of which touches the claim.
- `rfc-4253`: not obsoleted. Updated by seven RFCs on algorithms and extensions; the port is unchanged.
- `rfc-4787`: Best Current Practice, not obsoleted. Updated by RFC 6888 and RFC 7857, which keep the address and port translation.
- `rfc-6056`: Best Current Practice, not obsoleted, no updates listed.
- `rfc-6335`: Best Current Practice, not obsoleted, no updates listed.
- `rfc-768`: Internet Standard, not obsoleted. Updated by RFC 9868, which adds options and leaves the ports alone.
- `rfc-791`: Internet Standard, not obsoleted. Updated by RFC 1349, RFC 2474 and RFC 6864, on other header fields.
- `rfc-792`: Internet Standard, not obsoleted. Updated by RFC 950, RFC 4884, RFC 6633 and RFC 6918; port unreachable stands.
- `rfc-9110`: Internet Standard, not obsoleted, no updates listed.
- `rfc-9293`: Internet Standard, not obsoleted, no updates listed.

## Limit overrides

None.
