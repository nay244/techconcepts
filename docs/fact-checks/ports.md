```json fact-check
{
  "slug": "ports",
  "hash": "f6109266c3d014721de4a255841575703f5258313a14b1d02636248038066928",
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
    "units[0].learn.pattern (\"pattern\")": "⚠️",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-firewall\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-udp\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-nat\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-defined\")": "✅",
    "units[0].learn.facts[1] (\"fact-osi\")": "✅",
    "units[0].learn.facts[2] (\"fact-numbers\")": "✅",
    "units[0].learn.facts[3] (\"fact-two-ports\")": "⚠️",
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
    "count": 125,
    "digest": "b6beeda7efda2b093918d878688ec166d192f5acffc41e5e5fc36d9a0ecbaacc",
    "files": {
      "paloalto-layer-3-vs-7": "198918a0693c2c8a2fef424ab957c524b526e85423dbb384463f86088e839613",
      "microsoft-windows-firewall": "859dfbe63c98c04cc3012ecc93e38df34859b1f4c5400126a53749403aba3527",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-6335": "a78d74017b69a480034b81a8951f05ea35841ae4769ab4fe9787ecc689fb783a",
      "rfc-4253": "b471173305154f6c66facffcf7a4a25fc5c32765cb30542120be6c20a88f1ed3",
      "microsoft-rdp-port": "393dcb54e6390bddf83090823d79385284498c433b7a9bdf79d8dc0a40205a27",
      "nist-sp800-41r1": "3e8d6457bc4c7af73b417e71003f13c1ce1a3b38be3ab1eea9c4ad143f0cdfc6",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "iana-ports": "7bc8490f009edb82b7bc40610cadcc5ad655f68882d27cfc1b8905de479ac4a8",
      "microsoft-netstat": "29f3a371839fd8de3d633ab7ae9e4bc736e29ccd5eae9bfe03807a3062ca93b6",
      "paloalto-port-scan": "8f9585b205e7afa766dd41c4c52b7f1220a3e38a3a2d2c1bc7af933266aff880",
      "rfc-6056": "2d899269f777944a49b7bcd5373a53284b4b6425a5e957bee90959e976ad26bb",
      "microsoft-dynamic-ports": "92e3b3511db6d9be6f16c4e7fee3a8abb978220624314cbd2e82bb9c46bbdd50",
      "rfc-768": "7dc8880e1ecef9c3f9da0db4b876a16e96bfa4f0953cc9d977d414f8f680c2f0",
      "microsoft-rdp-enable": "25b371dc23f6d6dbec1a7553fa0f1518c3297caca03e3a3114cede78fcc905e0",
      "microsoft-winsock-errors": "05ed3c409d63390165ee2b85ce929c4795780a99cbd7f32d183d767e09262d1a",
      "cisco-fmc-access-rules": "8e7e60d8ac3f260507010f2031749e2077b0db122ee48bf91f05371f713cf5b9",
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
    "units[0].learn.pattern (\"pattern\")": "0f8d423fbec7fae3a2077f5132ff0d3364d75bb11d15cb93f77ecf89797f9132",
    "units[0].learn.why[0] (\"why-1\")": "15a22abb88ab3c1bbb39988c95a02a52f954fb578ec8987abcbb0931274aeeda",
    "units[0].learn.why[1] (\"why-2\")": "e8442b8bc783fa8d1e96b057a74b768fcca0f23e11620b69e4b8a7a656a4f8b9",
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

91 of 93 items pass. Two are ⚠️, for the same reason: one of their statements is made by a single cited source.

## Claims

### units[0].osi — ✅

Claim: the topic sits at OSI layer 4.

- `paloalto-layer-3-vs-7` §What is the difference between Layer 7 and Layer 4 firewall?
  > whereas layer 4 firewalls filter traffic based on transport layer information like TCP/UDP ports without inspecting packet content.
- `microsoft-windows-firewall` §Firewall rules
  > For transport layer protocols, TCP and UDP, you can specify ports or port ranges.
- Note: two vendors' own pages. Palo Alto gives the layer's number and its name; Microsoft gives the name only, and ties ports to it. No standard among the sources places ports in the OSI model.
- Note: another answer on the Palo Alto page says a layer 3 firewall also looks at port numbers. That describes what such a product inspects, not where ports belong.
- Note: both pages are live and current on 2026-12-26.

### units[0].steps[0].deep[0] (step "port-80", Go deeper) — ✅

Claim: A port is not a plug on the back of a computer. It is only a number in the message.

- `rfc-9293` §3.1
  > Source Port: 16 bits
  > The source port number.
  > Destination Port: 16 bits
  > The destination port number.
- `rfc-6335` §3
  > They have relied on the concept of "ports" as logical entities for Internet communication.
  > …
  > Ports are 16-bit numbers
- Note: RFC 9293 defines the TCP header and its two port fields. It is an Internet Standard and is not obsoleted.
- Note: the other everyday meaning of the word, a socket on a device, is set aside here on purpose. The sentence is about the port this lesson teaches.

### units[0].steps[1].deep[0] (step "port-443", Go deeper) — ✅

Claim: One server port can carry many connections at once. Each is told apart by the other end's address and port.

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
  > …
  > The portion of a connection identifier used for demultiplexing connections at an endpoint.
  > …
  > An address that specifically includes a port identifier, that is, the concatenation of an Internet Address with a TCP port.
- `rfc-6335` §3
  > the combination of source and destination port numbers together with the IP addresses of the communicating end systems uniquely identifies a session of a given transport protocol.
- Note: RFC 9293 defines what identifies a TCP connection. With the server's own address and port fixed, only the other end's differ, which is what the claim says.
- Note: neither RFC is obsoleted.

### units[0].steps[2].deep[0] (step "port-22", Go deeper) — ✅

Claim: SSH's port, 22, is registered with IANA and officially assigned for SSH.

- `rfc-4253` §4.1
  > This port number has been registered with the IANA, and has been officially assigned for SSH.
- Note: RFC 4253 defines SSH's transport and its use over TCP, port included. It is updated by seven RFCs, on algorithms and extension negotiation; none changes the port.
- Note: the live IANA registry, last updated 2026-12-24, lists 22 for SSH.

### units[0].steps[3].deep[0] (step "port-3389", Go deeper) — ✅

Claim: TCP's standard says a reset is sent whenever a segment arrives that apparently is not intended for the current connection. That is how a SYN to a port with nothing listening on it is rejected.

- `rfc-9293` §3.5.2
  > As a general rule, reset (RST) is sent whenever a segment arrives that apparently is not intended for the current connection.
  > …
  > If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset. A SYN segment that does not match an existing connection is rejected by this means.
- Note: RFC 9293 defines when TCP generates a reset. It is current.
- Note: the claim leaves out that this is a general rule, and that a reset is never answered with a reset.

### units[0].steps[4].deep[0] (step "open-port", Go deeper) — ✅

Claim: A port number is an agreement, not a rule. Remote Desktop can be moved off 3389, and then clients must name the new port when they connect.

- `microsoft-rdp-port` §Test the new Remote Desktop listening port
  > The next time you connect to this computer by using the Remote Desktop Connection or other client, enter the hostname along with the new port. For example, if you changed the port to use 3390
- `rfc-6335` §3
  > need to agree on which service corresponds to a particular destination port. Although this is ultimately a local decision with meaning only between the endpoints of a connection, it is common for many services to have a default port upon which those servers usually listen, when possible
- `rfc-6335` §9
  > the fact that network traffic is flowing to or from an assigned port number does not mean that it is "good" traffic, or even that it is used by the assigned service.
- Note: Microsoft states it for Remote Desktop. RFC 6335 states the general case that covers it: the port is a default and a local decision, and both sides have to agree on it.
- Note: RFC 6335 is a Best Current Practice and is not obsoleted. Microsoft's page covers Windows 11 and Windows Server 2025.

### units[0].learn.lead[0] ("lead-1") — ✅

Claim: An IP address gets a message to the right computer. A port number says which program on that computer the message is for.

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `rfc-791` §1.1
  > The internet protocol provides for transmitting blocks of data called datagrams from sources to destinations, where sources and destinations are hosts identified by fixed length addresses.
- Note: RFC 791 defines the Internet Protocol and its addressing; RFC 9293 defines TCP and its use of ports. Both are Internet Standards and neither is obsoleted. RFC 791's three updates concern the service-type and identification fields.
- Note: the claim says program where the sources say service, which is the plainer word for the same thing.

### units[0].learn.terms[0] ("term-port") — ✅

Claim: Port: the number that says which program or service on a computer a message is for.

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `rfc-6335` §3
  > they may also identify the application protocol and associated service to which processes connect.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `iana-ports` §Note
  > Service names and port numbers are used to distinguish between different services that run over transport protocols such as TCP, UDP, DCCP, and SCTP.
- Note: RFC 9293 defines how TCP uses port numbers. All four sources are current.
- Note: the claim leaves out the second job of a port, telling apart several sessions between the same two computers. The lesson teaches that elsewhere.

### units[0].learn.terms[1] ("term-listen") — ✅

Claim: Listening: a program waiting for connections on its port.

- `rfc-9293` §3.3.2
  > LISTEN - represents waiting for a connection request from any remote TCP peer and port.
  > …
  > A passive OPEN request means that the process wants to accept incoming connection requests
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `microsoft-netstat` §netstat
  > Displays active TCP connections, ports on which the computer is listening
- Note: RFC 9293 defines the LISTEN state. It is current.
- Note: UDP programs listen too, without connections. The claim describes the TCP case that the lesson shows.

### units[0].learn.terms[2] ("term-well-known") — ✅

Claim: Well-known ports: the standard ports, 0 to 1023, that IANA assigns to common services.

- `rfc-6335` §6
  > the System Ports, also known as the Well Known Ports, from 0-1023 (assigned by IANA)
- `iana-ports` §Note
  > System Ports (0-1023) are assigned using the
- `paloalto-port-scan` §What is a Port Scan?
  > Ports 0 to 1023 are identified as the “well-known ports” or standard ports and have been assigned services by the Internet Assigned Numbers Authority (IANA).
- Note: RFC 6335 defines the three port ranges and their names. It is current.
- Note: common is a describing word. Some of the services in the range are rare, and some of its numbers are unassigned.

### units[0].learn.terms[3] ("term-temporary") — ✅

Claim: Temporary (ephemeral) port: the port your device picks for its own side of a connection, so answers can come back to it.

- `rfc-6056` §1
  > The IP address and port number of the client are normally left unspecified by the client application and thus are chosen automatically by the client networking stack. Ports chosen automatically by the networking stack are known as ephemeral ports
- `rfc-6335` §8.1.2
  > Application software may simply use any dynamic port that is available on the local host, without any sort of assignment.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > Microsoft has increased the dynamic client port range for outgoing connections
- `nist-sp800-41r1` §2
  > a source port usually identifies the port number on the source host that the destination host should reply to.
- `rfc-9293` §4
  > The portion of a connection identifier used for demultiplexing connections at an endpoint.
- `rfc-768` §Fields
  > it indicates the port of the sending process, and may be assumed to be the port to which a reply should be addressed in the absence of any other information.
- Note: RFC 9293 defines the port's part in identifying a connection, and RFC 768 defines the UDP source port. Both are Internet Standards and not obsoleted; RFC 9868 adds options to UDP and leaves its port fields as they were.
- Note: the claim leaves out that a program can also ask for a particular port of its own.

### units[0].learn.terms[4] ("term-connection") — ✅

Claim: Connection: an agreed two-way path for data, known by both addresses and both ports.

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
- Note: RFC 9293 defines the TCP connection, how it is opened and what identifies it. It is current.
- Note: agreed is the plain word for a path both ends set up by the handshake.

### units[0].learn.terms[5] ("term-open") — ✅

Claim: Open port: a port with a program listening on it.

- `rfc-9293` §3.9.1.1
  > If the active/passive flag is set to passive, then this is a call to LISTEN for an incoming connection.
- `microsoft-rdp-enable` §Enable Remote Desktop on your PC
  > Enabling Remote Desktop opens a port on your PC, making it accessible to devices on your local network.
- `paloalto-port-scan` §What is a Port Scan?
  > Running a port scan on a network or server reveals which ports are open and listening
- Note: Palo Alto ties the name to listening, and Microsoft shows a port opening when its service is turned on. All three sources are current.
- Note: people also call a port open when a firewall lets it through. The claim gives the sense the lesson uses.

### units[0].learn.terms[6] ("term-closed") — ✅

Claim: Closed port: a port with nothing listening on it: a connection to it is refused.

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset. A SYN segment that does not match an existing connection is rejected by this means.
- `paloalto-port-scan` §Port Scanning Results
  > The target network/server has received the request, but no service is listening
- `microsoft-winsock-errors` §WSAECONNREFUSED
  > No connection could be made because the target computer actively refused it. This usually results from trying to connect to a service that is inactive on the foreign host—that is, one with no server application running.
- Note: three independent sources, all current. The claim leaves out the case where a firewall drops the request first, which the lesson teaches in its own part.

### units[0].learn.terms[7] ("term-reset") — ✅

Claim: Reset (RST): the TCP message a closed port sends back.

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset.
- `rfc-9293` §3.10.7.1
  > An incoming segment not containing a RST causes a RST to be sent in response.
- `paloalto-port-scan` §Types of Port Scans
  > a closed port that receives an unsolicited FIN packet, will respond with an RST
- Note: RFC 9293 defines the reset and when it is sent. It is current.
- Note: the claim leaves out the reset's other uses, such as aborting a connection that is already open.

### units[0].learn.pattern ("pattern") — ⚠️

Claim: Read the destination port; Find the program listening; Listening: send SYN-ACK; Not listening: send RST. What a server's TCP does with each new connection request, in outline.

- `rfc-9293` §3.3.2
  > LISTEN - represents waiting for a connection request from any remote TCP peer and port.
- `rfc-9293` §3.10.7.1
  > An incoming segment not containing a RST causes a RST to be sent in response.
- `rfc-9293` §3.10.7.2
  > ISS should be selected and a SYN segment sent of the form: <SEQ=ISS><ACK=RCV.NXT><CTL=SYN,ACK>
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- Note: RFC 9293 defines how TCP handles an arriving segment, and it is current. Its cited sections fully support the last two steps, SYN-ACK when listening and RST when not.

What is wrong: not confirmed. The first two steps, that the destination port is what picks out the listening program, are stated only by NIST. None of the three cited RFC 9293 sections says so. Nothing in the item is false. RFC 9293 §2.2, already cited elsewhere in this lesson, states what port numbers are for and would be the second source.

### units[0].learn.why[0] ("why-1") — ✅

Claim: One computer can run many services at the same address. Each listens on its own port, and the port number in a message says which one it is for.

- `rfc-6335` §3
  > it is common for many services to have a default port upon which those servers usually listen
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `iana-ports` §Note
  > Service names and port numbers are used to distinguish between different services that run over transport protocols such as TCP, UDP, DCCP, and SCTP.
- Note: RFC 9293 defines TCP's use of port numbers. All four sources are current.
- Note: one program may listen on more than one port, as the lesson's web server does. The claim does not rule that out.

### units[0].learn.why[1] ("why-2") — ✅

Claim: Services usually sit on fixed, well-known ports, so a client knows which port to connect to. The client's side usually needs no fixed number: its system picks a free temporary port, and the answer comes back to it.

- `rfc-6056` §1
  > Services are usually located at fixed, "well-known" ports [IANA] at the host supplying the service (the server). Client applications connecting to any such service will contact the server by specifying the server IP address and service port number. The IP address and port number of the client are normally left unspecified by the client application and thus are chosen automatically by the client networking stack.
- `rfc-6335` §8.1.2
  > Application software may simply use any dynamic port that is available on the local host, without any sort of assignment.
  > …
  > a port number in that range hence MUST NOT be used as a service identifier.
  > …
  > are available for assignment through IANA, and MAY be used as service identifiers upon successful assignment.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host, and a source port usually identifies the port number on the source host that the destination host should reply to.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > Microsoft has increased the dynamic client port range for outgoing connections
- `rfc-9293` §4
  > The portion of a connection identifier used for demultiplexing connections at an endpoint.
- `rfc-768` §Fields
  > may be assumed to be the port to which a reply should be addressed in the absence of any other information.
- Note: RFC 6056 states the first sentence outright. RFC 6335 and NIST support it by treating assigned port numbers as what identifies a service.
- Note: RFC 9293 and RFC 768 define the port's part in a TCP connection and the UDP source port. No cited RFC is obsoleted.
- Note: well-known is used loosely, for any port a service is known by. A registered port such as 3389 counts too.

### units[0].learn.deep[0] ("deep-firewall", Learn's Go deeper) — ✅

Claim: A firewall can block a port even while a program listens on it. Then there is often no answer at all, not a reset.

- `microsoft-rdp-enable` §Prerequisites
  > Remote Desktop connections are allowed through the remote PC’s firewall.
- `paloalto-port-scan` §Port Scanning Results
  > Typically, packets sent to filtered ports will not receive a response
- `cisco-fmc-access-rules` §Access control rule blocking actions
  > Block and Block with reset actions immediately stop traffic from entering the network. Block with reset rules reset the connection except for web requests met with an HTTP response page.
- `paloalto-port-scan` §Port Scanning Results
  > blocking open ports with firewalls
- Note: Microsoft lists the firewall as a condition separate from Remote Desktop being on, and Palo Alto speaks of blocking ports that are open. Those are two sources for the first sentence.
- Note: Palo Alto states the silence. Cisco has a separate action for sending a reset, so its plain block stops the traffic without one. The word often leaves room for that second action.
- Note: all three pages are live. Cisco's guide is for release 7.7, updated in March 2025.

### units[0].learn.deep[1] ("deep-udp", Learn's Go deeper) — ✅

Claim: UDP has ports too. A message to a UDP port that nothing is listening on may get an ICMP "port unreachable" message back.

- `rfc-1122` §4.1.3.1
  > If a datagram arrives addressed to a UDP port for which there is no pending LISTEN call, UDP SHOULD send an ICMP Port Unreachable message.
- `rfc-792` §Destination Unreachable Message, page 4
  > 3 = port unreachable;
  > …
  > because the indicated protocol module or process port is not active, the destination host may send a destination unreachable message to the source host.
- Note: RFC 1122 sets the requirement on a host's UDP, and RFC 792 defines the ICMP message and its code. Both are Internet Standards and neither is obsoleted. Their updates do not touch this behaviour.

### units[0].learn.deep[2] ("deep-nat", Learn's Go deeper) — ✅

Claim: On the way out, your home router swaps your laptop's address, and often its port, for its own, so the server sees the router's address. The NAT lesson shows how.

- `rfc-3022` §2.2
  > NAPT would allow mapping of tuples of the type (local IP addresses, local TU port number) to tuples of the type (registered IP address, assigned TU port number). This model fits the requirements of most Small Office Home Office (SOHO) groups
- `rfc-4787` §3
  > NAPT is by far the most commonly deployed NAT device. NAPT allows multiple internal hosts to share a single public IP address simultaneously. When an internal host opens an outgoing TCP or UDP session through a NAPT, the NAPT assigns the session a public IP
  > …
  > address and port number, so that subsequent response packets from the external endpoint can be received by the NAPT, translated, and forwarded to the internal host.
- Note: neither RFC is obsoleted. RFC 6888 and RFC 7857 update RFC 4787 with requirements for provider NAT and clarifications, and the claim still holds.
- Note: this is the ordinary IPv4 home. The claim leaves out IPv6, where a home router usually does not translate, and a provider's second translation.

### units[0].learn.facts[0] ("fact-defined") — ✅

Claim: Defined in: RFC 9293 (TCP) and RFC 768 (UDP); IANA keeps the list of port numbers (RFC 6335).

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port of the sending process
  > …
  > Destination Port has a meaning within the context of a particular internet destination address.
- `rfc-6335` §Abstract
  > This document defines the procedures that the Internet Assigned Numbers Authority (IANA) uses when handling assignment and other requests related to the Service Name and Transport Protocol Port Number registry.
- `iana-ports` §Note
  > Port numbers are divided into three ranges, with their uses and assignment procedures specified in
- Note: RFC 9293 defines TCP and RFC 768 defines UDP, ports included. RFC 6335 defines how the registry is run. None is obsoleted.

### units[0].learn.facts[1] ("fact-osi") — ✅

Claim: OSI layer: 4, transport.

- `paloalto-layer-3-vs-7` §What is the difference between Layer 7 and Layer 4 firewall?
  > whereas layer 4 firewalls filter traffic based on transport layer information like TCP/UDP ports without inspecting packet content.
- `microsoft-windows-firewall` §Firewall rules
  > For transport layer protocols, TCP and UDP, you can specify ports or port ranges.
- Note: two vendors' own pages, both live. Palo Alto gives the number and the name, Microsoft the name.

### units[0].learn.facts[2] ("fact-numbers") — ✅

Claim: Port numbers: 0 to 65535.

- `rfc-9293` §3.1
  > Source Port: 16 bits
  > The source port number.
- `rfc-6335` §3
  > Ports are 16-bit numbers
- `paloalto-port-scan` §What is a Port Scan?
  > They are numbered from 0 to 65535, but certain ranges are more frequently used.
- Note: RFC 9293 defines the width of the port field, and 16 bits count from 0 to 65535. It is current.
- Note: the claim leaves out that port 0 is reserved.

### units[0].learn.facts[3] ("fact-two-ports") — ⚠️

Claim: Every TCP or UDP message carries two port numbers: a destination port, which says which service it is for, and a source port, which says where answers should go.

- `rfc-9293` §3.1
  > Source Port: 16 bits
  > The source port number.
  > Destination Port: 16 bits
  > The destination port number.
- `rfc-768` §Fields
  > Source Port is an optional field, when meaningful, it indicates the port of the sending process, and may be assumed to be the port to which a reply should be addressed in the absence of any other information. If not used, a value of zero is inserted.
  > …
  > Destination Port has a meaning within the context of a particular internet destination address.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host, and a source port usually identifies the port number on the source host that the destination host should reply to.
- Note: RFC 9293 and RFC 768 define the two header fields and are current. They confirm that both numbers are carried, and RFC 768 with NIST confirms what the source port is for.
- Note: in UDP the source port may be left unused, and the field then holds zero. The field is still there, so that part passes as a simplification.

What is wrong: not confirmed. That the destination port says which service the message is for is stated only by NIST. The two cited RFC sections name the field and do not say it identifies a service. RFC 9293 §2.2, already cited elsewhere in this lesson, does. The wording is also a little tight: the label speaks of every message, but in an answer the destination port is the asking program's temporary port, as this lesson's steps show, and not a service's. NIST says generally. The words program or service, as in the lesson's own definition of a port, would cover both directions.

### units[0].learn.facts[4] ("fact-common") — ✅

Claim: Common ports: 22 SSH (secure remote login), 80 HTTP (the web), 443 HTTPS (the secure web), 3389 Remote Desktop (connecting to a Windows computer).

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
  > …
  > of your server. It will likely be port 3389
- `paloalto-port-scan` §What is a Port Scan?
  > Port 80 (TCP) — World Wide Web HTTP
- `cloudflare-network-ports` §Network ports compatible with Cloudflare’s proxy
  > By default, Cloudflare proxies traffic destined for the HTTP/HTTPS ports listed below.
- `cloudflare-network-ports` §How to enable Cloudflare’s proxy for additional ports
  > you have an SSH server that listens for incoming connections on port 22
- Note: RFC 4253 defines SSH's port, RFC 4251 defines what SSH is, and RFC 9110 defines the default ports of http and https. None is obsoleted.
- Note: 3389 rests on Microsoft and Cloudflare, which are independent. The Cloudflare page also describes the far end as a Windows machine throughout.
- Note: these are default ports. The lesson says elsewhere that one can be changed.

### units[0].learn.facts[5] ("fact-ranges") — ✅

Claim: Number ranges: 0-1023 well-known, 1024-49151 registered, 49152-65535 dynamic (never assigned).

- `rfc-6335` §6
  > the System Ports, also known as the Well Known Ports, from 0-1023 (assigned by IANA)
  > …
  > the User Ports, also known as the Registered Ports, from 1024- 49151 (assigned by IANA)
  > …
  > the Dynamic Ports, also known as the Private or Ephemeral Ports, from 49152-65535 (never assigned)
- `iana-ports` §Note
  > Dynamic and/or Private Ports (49152-65535) are not assigned.
- `paloalto-port-scan` §What is a Port Scan?
  > Ports 0 to 1023 are identified as the “well-known ports” or standard ports
- Note: RFC 6335 defines the three ranges. It is current, and the live registry shows the same numbers.

### units[0].learn.facts[6] ("fact-temporary") — ✅

Claim: Temporary ports: picked by your device for each new connection, often from 49152-65535; some systems use other ranges.

- `rfc-6056` §1
  > The IP address and port number of the client are normally left unspecified by the client application and thus are chosen automatically by the client networking stack.
- `rfc-6056` §2.1
  > The dynamic port range defined by IANA consists of the 49152-65535 range, and is meant for the selection of ephemeral ports.
- `rfc-6056` §3.2
  > ephemeral port selection algorithms should use the whole range 1024-65535.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > Microsoft has increased the dynamic client port range for outgoing connections in Windows Vista and Windows Server 2008. The new default start port is 49152, and the new default end port is 65535.
- `microsoft-dynamic-ports` §The default dynamic port range for TCP/IP has changed since Windows Vista and in Windows Server 2008
  > This is a change from the configuration of earlier versions of Windows that used a default port range of 1025 through 5000.
- Note: the last clause rests on RFC 6056, which advises systems to use a wider range, and on Microsoft, which gives an older Windows range. The claim names no system, so it says no more than they do.
- Note: RFC 6056 is a Best Current Practice and is not updated or obsoleted. Microsoft's page was updated in February 2026.

### units[0].learn.facts[7] ("fact-handshake") — ✅

Claim: Opening a TCP connection: SYN, SYN-ACK, ACK.

- `rfc-9293` §3.5
  > In line 2 of Figure 6, TCP Peer A begins by sending a SYN segment
  > …
  > In line 3, TCP Peer B sends a SYN and acknowledges the SYN it received from TCP Peer A.
  > …
  > At line 4, TCP Peer A responds with an empty segment containing an ACK for TCP Peer B's SYN
- `paloalto-port-scan` §Types of Port Scans
  > This SYN, SYN-ACK, ACK exchange comprises a TCP handshake.
- Note: RFC 9293 defines the three-way handshake. It is current.
- Note: the claim leaves out the rare case where both ends open at the same moment.

### units[0].learn.facts[8] ("fact-closed") — ✅

Claim: Nothing listening (TCP): the server answers with a reset (RST), and your app reports the connection refused.

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset. A SYN segment that does not match an existing connection is rejected by this means.
- `rfc-9293` §3.10.7.1
  > An incoming segment not containing a RST causes a RST to be sent in response.
- `microsoft-winsock-errors` §WSAECONNREFUSED
  > Connection refused. No connection could be made because the target computer actively refused it. This usually results from trying to connect to a service that is inactive on the foreign host—that is, one with no server application running.
- `openbsd-man-connect` §ERRORS
  > The attempt to connect was forcefully rejected.
- Note: RFC 9293 defines the reset's cause. Microsoft and OpenBSD, which are independent, state the error the app is given.
- Note: how an app words the error varies. The claim gives the error's usual name.

### units[0].learn.facts[9] ("fact-see") — ✅

Claim: See your own: the netstat command can list the ports your computer is listening on.

- `microsoft-netstat` §Parameters
  > Displays all active TCP connections and the TCP and UDP ports on which the computer is listening.
- `openbsd-man-netstat` §DESCRIPTION
  > With the default display, show only listening sockets.
- Note: two independent system makers' own documentation, both live and for current releases.
- Note: the claim leaves out that an option is needed, and that some Linux systems ship another command instead.

### units[0].practice[0].options[0] (question "closed-port") — ✅

Claim: A reset (RST): the connection is refused. Right. With nothing listening, the server's TCP answers with a reset, and your app reports the connection refused.

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset. A SYN segment that does not match an existing connection is rejected by this means.
- `microsoft-winsock-errors` §WSAECONNREFUSED
  > No connection could be made because the target computer actively refused it.
- `openbsd-man-connect` §ERRORS
  > The attempt to connect was forcefully rejected.
- Note: RFC 9293 defines when a reset is sent. It is current. This is the right answer to the prompt.

### units[0].practice[0].options[1] (question "closed-port") — ✅

Claim: Nothing at all. Not quite. A closed port answers with a reset. Silence is what you often get when a firewall blocks the port.

- `rfc-9293` §3.5.2
  > If the connection does not exist (CLOSED), then a reset is sent in response to any incoming segment except another reset.
- `paloalto-port-scan` §Port Scanning Results
  > Typically, packets sent to filtered ports will not receive a response
- `cisco-fmc-access-rules` §Access control rule blocking actions
  > Block and Block with reset actions immediately stop traffic from entering the network. Block with reset rules reset the connection
- Note: RFC 9293 defines when a reset is sent. It is current.
- Note: Palo Alto states the silence, and Cisco keeps the reset for a separate action, so its plain block sends none. This is a wrong answer to the prompt, which mentions no firewall.

### units[0].practice[0].options[2] (question "closed-port") — ✅

Claim: The web server on port 80 answers instead. Not quite. The port says which program a message is for, and a message for 3389 is not for the program on port 80.

- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to multiplex distinct flows between hosts.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `rfc-9110` §4.2.1
  > TCP port 80 (the reserved port for WWW services) is the default.
- Note: RFC 9293 defines TCP's use of ports and RFC 9110 defines port 80 as http's default. Both are current. This is a wrong answer to the prompt.

### units[0].practice[1].options[0] (question "reply-port") — ✅

Claim: 50423, the port it came from. Yes. The answer goes from the server's port, 443, back to your temporary port, so your laptop knows it is for the browser.

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
  > …
  > The portion of a connection identifier used for demultiplexing connections at an endpoint.
- `nist-sp800-41r1` §2
  > a source port usually identifies the port number on the source host that the destination host should reply to.
- Note: RFC 9293 defines a connection by its two address-and-port pairs, and the port as what sorts connections at each end. It is current. This is the right answer to the prompt.

### units[0].practice[1].options[1] (question "reply-port") — ✅

Claim: 443. Not quite. 443 is the server's own port. The answer goes to the other end of the connection: your port, 50423.

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `nist-sp800-41r1` §2
  > a source port usually identifies the port number on the source host that the destination host should reply to.
- Note: RFC 9293 defines what identifies the two ends of a connection. It is current. The prompt itself gives 443 as the server's port, and this is a wrong answer to it.

### units[0].practice[1].options[2] (question "reply-port") — ✅

Claim: 80, the web's usual port. Not quite. This connection is to 443, and the answer goes back to the port it came from, 50423.

- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- `nist-sp800-41r1` §2
  > a source port usually identifies the port number on the source host that the destination host should reply to.
- `rfc-9110` §4.2.1
  > TCP port 80 (the reserved port for WWW services) is the default.
- Note: RFC 9293 defines the two ends of a connection and RFC 9110 defines http's default port. Both are current. This is a wrong answer to the prompt.

### units[0].practice[2].options[0] (question "which-port") — ✅

Claim: 443. Right. 443 is the standard port for HTTPS.

- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP over TLS) is the default.
- Note: RFC 9110 defines the https scheme and its default port. It is an Internet Standard and is not obsoleted. This is the right answer to the prompt.

### units[0].practice[2].options[1] (question "which-port") — ✅

Claim: 80. Not quite. 80 is for plain HTTP; HTTPS uses 443.

- `rfc-9110` §4.2.1
  > If the port subcomponent is empty or not given, TCP port 80 (the reserved port for WWW services) is the default.
- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP over TLS) is the default.
- Note: RFC 9110 defines both schemes and their default ports. It is current. This is a wrong answer to the prompt.

### units[0].practice[2].options[2] (question "which-port") — ✅

Claim: 22. Not quite. 22 is SSH's port.

- `rfc-4253` §4.1
  > This port number has been registered with the IANA, and has been officially assigned for SSH.
- Note: RFC 4253 defines SSH's use over TCP and its port. It is not obsoleted. This is a wrong answer to the prompt.

### units[0].practice[2].options[3] (question "which-port") — ✅

Claim: 3389. Not quite. 3389 is Remote Desktop's port.

- `microsoft-rdp-port` §Change the Remote Desktop listening port on your computer
  > Remote Desktop allows remote connections to computers running Windows or Windows Server over the Remote Desktop Protocol (RDP), listening on port 3389 by default.
- `cloudflare-rdp-browser` §4. Create an Access application
  > It will likely be port 3389
- Note: two independent vendors, both pages live. 3389 is the default and can be changed, which the lesson says elsewhere. This is a wrong answer to the prompt.

## Traced parts

Each was read against the Learn parts on its `Traces:` line.

- backing (the lesson's subtitle and summary) — ✅ Many services at one address, and three answers then a refusal, follow from the parts named.
- units[0].backing (the unit's full name and purpose) — ✅
- units[0].scene.backing (the scene) — ✅ The three rows match the common ports. The addresses and the name are example data.
- units[0].overview.hookBacking (the Overview hook) — ✅
- units[0].overview.backing (the Overview description) — ✅ It keeps the reset to TCP, as Learn does.
- units[0].overview.facts[0] (Overview fact "Port numbers") — ✅
- units[0].overview.facts[1] (Overview fact "Common ports") — ✅
- units[0].overview.facts[2] (Overview fact "Nothing listening (TCP)") — ✅
- units[0].overview.facts[3] (Overview fact "OSI layer") — ✅
- units[0].overview.facts[4] (Overview fact "Defined in") — ✅
- units[0].steps[0] (step "port-80") — ✅ The final ACK is left out of the story; Learn gives it.
- units[0].steps[0].facts[0] (step "port-80", fact "Laptop’s port") — ✅ 50422 is inside the range Learn gives.
- units[0].steps[0].facts[1] (step "port-80", fact "Server’s port") — ✅
- units[0].steps[0].facts[2] (step "port-80", fact "The answer goes to") — ✅
- units[0].steps[0].events[0] (event "s1-syn") — ✅ The log shows the laptop's private address, and Learn's NAT part says what the server sees instead.
- units[0].steps[0].events[1] (event "s1-match") — ✅
- units[0].steps[0].events[2] (event "s1-synack") — ✅ Addresses and ports are the SYN's, swapped.
- units[0].steps[1] (step "port-443") — ✅ The two connections differ in both ports, as the text says.
- units[0].steps[1].facts[0] (step "port-443", fact "New connection") — ✅
- units[0].steps[1].facts[1] (step "port-443", fact "Two connections") — ✅
- units[0].steps[1].facts[2] (step "port-443", fact "Port 443") — ✅
- units[0].steps[1].events[0] (event "s2-syn") — ✅
- units[0].steps[1].events[1] (event "s2-match") — ✅
- units[0].steps[1].events[2] (event "s2-synack") — ✅
- units[0].steps[2] (step "port-22") — ✅
- units[0].steps[2].facts[0] (step "port-22", fact "Laptop’s port") — ✅
- units[0].steps[2].facts[1] (step "port-22", fact "Server’s port") — ✅
- units[0].steps[2].facts[2] (step "port-22", fact "Not the web server") — ✅
- units[0].steps[2].events[0] (event "s3-syn") — ✅
- units[0].steps[2].events[1] (event "s3-match") — ✅
- units[0].steps[2].events[2] (event "s3-synack") — ✅
- units[0].steps[3] (step "port-3389") — ✅ The reset and the refusal are both in Learn.
- units[0].steps[3].facts[0] (step "port-3389", fact "Server’s port") — ✅
- units[0].steps[3].facts[1] (step "port-3389", fact "Listening on 3389") — ✅
- units[0].steps[3].facts[2] (step "port-3389", fact "The answer") — ✅
- units[0].steps[3].facts[3] (step "port-3389", fact "Your app reports") — ✅
- units[0].steps[3].events[0] (event "s4-syn") — ✅
- units[0].steps[3].events[1] (event "s4-nomatch") — ✅
- units[0].steps[3].events[2] (event "s4-rst") — ✅
- units[0].steps[4] (step "open-port") — ✅ Turning the service on, listening and open are Learn's own sense of an open port.
- units[0].steps[4].facts[0] (step "open-port", fact "Remote Desktop") — ✅
- units[0].steps[4].facts[1] (step "open-port", fact "Port 3389") — ✅
- units[0].steps[4].facts[2] (step "open-port", fact "The answer") — ✅
- units[0].steps[4].events[0] (event "s5-add") — ✅
- units[0].steps[4].events[1] (event "s5-syn") — ✅
- units[0].steps[4].events[2] (event "s5-match") — ✅
- units[0].steps[4].events[3] (event "s5-synack") — ✅

## Unbacked items

- title — ✅ It names the topic and claims nothing.
- units[0].name — ✅ It names the topic and claims nothing.
- units[0].practice[0].prompt (question "closed-port") — ✅ The premise, nothing listening on 3389, is one the lesson teaches, and one option is right.
- units[0].practice[1].prompt (question "reply-port") — ✅ The ports fit the lesson, and one option is right.
- units[0].practice[2].prompt (question "which-port") — ✅ It asks for the default, so a changed port does not spoil the answer.

The sheet has no example and no analogy parts.

## Sources

All were fetched and read on 2026-12-26. The RFCs' status was read from the RFC Editor's own record and info page for each.

- `cisco-fmc-access-rules`: live on Cisco's site, for release 7.7, updated 5 March 2025, with no retirement notice on the page. Current.
- `cloudflare-network-ports`: live, last updated 4 December 2026. Current.
- `cloudflare-rdp-browser`: live documentation of a current product. Current.
- `iana-ports`: the live registry, last updated 2026-12-24. Current.
- `microsoft-dynamic-ports`: live, updated in February 2026. The range it calls new is still the Windows default it documents. Current.
- `microsoft-netstat`: live, covering Windows 11 and Windows Server 2025. Current.
- `microsoft-rdp-enable`: live, updated in February 2026. Current.
- `microsoft-rdp-port`: live, covering Windows 11 and Windows Server 2025. Current.
- `microsoft-windows-firewall`: live, updated in November 2026. Current.
- `microsoft-winsock-errors`: live reference page with no retirement notice. Current.
- `nist-sp800-41r1`: NIST's publication page lists it as final, replacing the 2002 edition, with no withdrawal and no later revision. Current.
- `openbsd-man-connect`: live manual page, served for OpenBSD's current version. Current.
- `openbsd-man-netstat`: live manual page, served for OpenBSD's current version. Current.
- `paloalto-layer-3-vs-7`: live explainer on the vendor's own site. Current.
- `paloalto-port-scan`: live explainer on the vendor's own site. Current.
- `rfc-1122`: Internet Standard, not obsoleted. Its nine updates leave the UDP port rule as it is. Current.
- `rfc-3022`: Informational, no updates, not obsoleted. Current.
- `rfc-4251`: Proposed Standard, not obsoleted, updated by RFC 8308 and RFC 9141. Current.
- `rfc-4253`: Proposed Standard, not obsoleted, updated by seven RFCs that leave the port as it is. Current.
- `rfc-4787`: Best Current Practice, not obsoleted, updated by RFC 6888 and RFC 7857. Current.
- `rfc-6056`: Best Current Practice, no updates, not obsoleted. Current.
- `rfc-6335`: Best Current Practice, no updates, not obsoleted. Current.
- `rfc-768`: Internet Standard, not obsoleted, updated by RFC 9868, which adds options after the data and leaves the header alone. Current.
- `rfc-791`: Internet Standard, not obsoleted, updated by RFC 1349, RFC 2474 and RFC 6864. Current.
- `rfc-792`: Internet Standard, not obsoleted, updated by RFC 950, RFC 4884, RFC 6633 and RFC 6918. Current.
- `rfc-9110`: Internet Standard, no updates, not obsoleted. Current.
- `rfc-9293`: Internet Standard, no updates, not obsoleted. Current.

## Limit overrides

None.
