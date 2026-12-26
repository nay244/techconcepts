```json fact-check
{
  "slug": "vpn",
  "hash": "fcea34b2d6b46c7a5d2e29c7952569e648d2f800e8300b0f227f171d912b4108",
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
    "units[0].overview.facts[0] (Overview fact \"Does\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Protects\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"The network you’re on sees\")": "⚠️",
    "units[0].overview.facts[3] (Overview fact \"Kinds include\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"One way to build it\")": "✅",
    "units[0].steps[0] (step \"plain-cafe\")": "✅",
    "units[0].steps[0].facts[0] (step \"plain-cafe\", fact \"Your request\")": "✅",
    "units[0].steps[0].facts[1] (step \"plain-cafe\", fact \"Someone on the café’s Wi-Fi\")": "✅",
    "units[0].steps[0].facts[2] (step \"plain-cafe\", fact \"On Wi-Fi you don’t run\")": "✅",
    "units[0].steps[0].events[0] (event \"s1-get\")": "✅",
    "units[0].steps[0].events[1] (event \"s1-row\")": "✅",
    "units[0].steps[0].events[2] (event \"s1-page\")": "✅",
    "units[0].steps[1] (step \"ike\")": "✅",
    "units[0].steps[1].facts[0] (step \"ike\", fact \"IKE\")": "✅",
    "units[0].steps[1].facts[1] (step \"ike\", fact \"Someone listening\")": "✅",
    "units[0].steps[1].facts[2] (step \"ike\", fact \"Your address on the VPN’s side\")": "✅",
    "units[0].steps[1].facts[3] (step \"ike\", fact \"Ports\")": "✅",
    "units[0].steps[1].events[0] (event \"s2-init\")": "✅",
    "units[0].steps[1].events[1] (event \"s2-init-back\")": "⚠️",
    "units[0].steps[1].events[2] (event \"s2-auth\")": "⚠️",
    "units[0].steps[1].events[3] (event \"s2-auth-back\")": "✅",
    "units[0].steps[2] (step \"esp\")": "✅",
    "units[0].steps[2].facts[0] (step \"esp\", fact \"Outside\")": "✅",
    "units[0].steps[2].facts[1] (step \"esp\", fact \"Inside, encrypted\")": "✅",
    "units[0].steps[2].facts[2] (step \"esp\", fact \"Someone on the café’s Wi-Fi\")": "✅",
    "units[0].steps[2].facts[3] (step \"esp\", fact \"It travels\")": "✅",
    "units[0].steps[2].events[0] (event \"s3-esp\")": "✅",
    "units[0].steps[2].events[1] (event \"s3-row\")": "✅",
    "units[0].steps[3] (step \"out-of-the-tunnel\")": "✅",
    "units[0].steps[3].facts[0] (step \"out-of-the-tunnel\", fact \"The VPN server\")": "✅",
    "units[0].steps[3].facts[1] (step \"out-of-the-tunnel\", fact \"From there to the site\")": "✅",
    "units[0].steps[3].facts[2] (step \"out-of-the-tunnel\", fact \"The site sees you as\")": "✅",
    "units[0].steps[3].facts[3] (step \"out-of-the-tunnel\", fact \"The page\")": "✅",
    "units[0].steps[3].events[0] (event \"s4-server\")": "✅",
    "units[0].steps[3].events[1] (event \"s4-get\")": "✅",
    "units[0].steps[3].events[2] (event \"s4-after\")": "✅",
    "units[0].steps[3].events[3] (event \"s4-page\")": "✅",
    "units[0].steps[3].events[4] (event \"s4-esp\")": "✅",
    "units[0].steps[4] (step \"https-matters\")": "✅",
    "units[0].steps[4].facts[0] (step \"https-matters\", fact \"With HTTPS\")": "✅",
    "units[0].steps[4].facts[1] (step \"https-matters\", fact \"The VPN server sees\")": "✅",
    "units[0].steps[4].facts[2] (step \"https-matters\", fact \"The VPN protects\")": "✅",
    "units[0].steps[4].facts[3] (step \"https-matters\", fact \"HTTPS protects\")": "✅",
    "units[0].steps[4].events[0] (event \"s5-esp\")": "✅",
    "units[0].steps[4].events[1] (event \"s5-server\")": "✅",
    "units[0].steps[4].events[2] (event \"s5-https\")": "✅",
    "units[0].steps[4].events[3] (event \"s5-after\")": "✅",
    "units[0].steps[4].events[4] (event \"s5-https-back\")": "✅",
    "units[0].steps[4].events[5] (event \"s5-esp-back\")": "✅",
    "units[0].steps[0].deep[0] (step \"plain-cafe\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"ike\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"esp\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"out-of-the-tunnel\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"https-matters\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.lead[1] (\"lead-2\")": "✅",
    "units[0].learn.terms[0] (\"term-vpn\")": "✅",
    "units[0].learn.terms[1] (\"term-vpn-server\")": "✅",
    "units[0].learn.terms[2] (\"term-tunnel\")": "✅",
    "units[0].learn.terms[3] (\"term-ipsec\")": "✅",
    "units[0].learn.terms[4] (\"term-ike\")": "✅",
    "units[0].learn.terms[5] (\"term-esp\")": "✅",
    "units[0].learn.terms[6] (\"term-remote-access\")": "✅",
    "units[0].learn.terms[7] (\"term-site-to-site\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-protocols\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-admin\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-wifi\")": "✅",
    "units[0].learn.facts[1] (\"fact-https\")": "✅",
    "units[0].learn.facts[2] (\"fact-setup\")": "✅",
    "units[0].learn.facts[3] (\"fact-address\")": "✅",
    "units[0].learn.facts[4] (\"fact-ports\")": "✅",
    "units[0].learn.facts[5] (\"fact-nat\")": "✅",
    "units[0].learn.facts[6] (\"fact-outer\")": "✅",
    "units[0].learn.facts[7] (\"fact-inner\")": "✅",
    "units[0].learn.facts[8] (\"fact-ends\")": "✅",
    "units[0].learn.facts[9] (\"fact-server-reads\")": "✅",
    "units[0].learn.facts[10] (\"fact-reply\")": "✅",
    "units[0].learn.facts[11] (\"fact-whose\")": "✅",
    "units[0].learn.facts[12] (\"fact-here\")": "✅",
    "units[0].learn.facts[13] (\"fact-layers\")": "✅",
    "units[0].learn.facts[14] (\"fact-get\")": "✅",
    "units[0].learn.facts[15] (\"fact-name\")": "✅",
    "units[0].practice[0].options[0] (question \"past-the-server\")": "✅",
    "units[0].practice[0].options[1] (question \"past-the-server\")": "✅",
    "units[0].practice[0].options[2] (question \"past-the-server\")": "✅",
    "units[0].practice[1].options[0] (question \"what-the-cafe-sees\")": "✅",
    "units[0].practice[1].options[1] (question \"what-the-cafe-sees\")": "✅",
    "units[0].practice[1].options[2] (question \"what-the-cafe-sees\")": "✅",
    "units[0].practice[0].prompt (question \"past-the-server\")": "✅",
    "units[0].practice[1].prompt (question \"what-the-cafe-sees\")": "✅"
  },
  "sources": [
    {
      "id": "cisco-what-is-vpn",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisco-wifi-security",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-chrome-secure",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-cloud-vpn",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-network-best-practices",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-vpn-p2s",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-edge-https-first",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-ms-sstp",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-windows-vpn",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "nist-sp800-123",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "nist-sp800-77r1",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-ipsec",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-vpn-tunnel",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-what-is-vpn",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-3948",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4301",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4303",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7296",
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
      "id": "rfc-9846",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 175,
    "digest": "b2d4d5a908646fe5bcba1351a61b1c3fd9c2582e8bf2f03394fc81a4fbd96adb",
    "files": {
      "nist-sp800-77r1": "2343fd37c8cf23a8bfb594b481a867298f4177adf3146228bd365d2b9affe30e",
      "paloalto-what-is-vpn": "177efaab8a03583cfcd591393a2d660fa1ae1d457b5960e03baafeba6c7de090",
      "cisco-wifi-security": "39e2b992b70a5281af18d37af8c569590d2eec93c60159d20733f5b1aceadc19",
      "rfc-7296": "b6c1bf3921e85dd3674f427ffcaded0209e1f9718e8d601e2f918371f46329a1",
      "rfc-3948": "e37df55098e76e53dc15d681da342a077759f480f953370bff50cf2bba87123c",
      "rfc-4303": "d22f9d4120e5645525b63ac7bbf8ef78c334fe003a2c48bf1e25ac25f6e7dc58",
      "paloalto-vpn-tunnel": "493f0df9f74cc6bd80863ec180b5acb5110d7a200d52c38c6364fa391f4f61dc",
      "microsoft-windows-vpn": "bf05e79efc049017ecfa3a4731c3af2b240e559245dd863247d177150bf4e328",
      "rfc-9846": "b1bee06a814f92ca4677c85b97519be53869b2bf8edc79ade955fb51c0402b17",
      "cisco-what-is-vpn": "83be9392d315f44ee6ad84465c9d86012b4a886bdd0338350e68adc0d771fbc7",
      "rfc-4301": "a2411e90515f59665e1059b1bb66d8123bd9e384ccfc8b7ccca65db85d5d7736",
      "paloalto-ipsec": "13853caf769c10591019a4cebd454d531a0ee5a19fc1027fe747d70c4e1dbfc0",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "microsoft-azure-network-best-practices": "97aa0ce96f74c2d4863922cb0190a9cc9276e7b60d9c7d52745632a21734174e",
      "google-cloud-vpn": "5b8326d1470a0a6569c42e7e2e6d1707911252d6009d43f40a02cb7bdb4ec6f4",
      "microsoft-azure-vpn-p2s": "f03c2f353610609265ea46edd9809cbfb4b74e9cfc83063ff670c84b47f64b48",
      "microsoft-ms-sstp": "69a3d331dba16b0101260787fd203b359c542f634a3b2a506d8997c540d58fdc",
      "nist-sp800-123": "742981fb54b065581f1c70d39b44c06b997775234e7d29c9f41f829acdf6ef89",
      "microsoft-edge-https-first": "8de062ce94b0748ac92e66377af680e1d4aa455eb4072ed9be5fb4ca64804b3c",
      "google-chrome-secure": "3637a1dca9b36dfb1b67cd5d86dd155be0ecfd2f3c3e75187436bed449124b78",
      "rfc-9112": "e4f426bac6206b67fdf9e0da826154f70588db2133a0a86b15cde4ff725d8937"
    }
  },
  "items": {
    "title": "8390ddffb7c63d66780d88c08c5dd1637a3c43611b773381e47619617eddc501",
    "units[0].name": "adecff31c6138becef0074394305f71922ade5ad0f472367f7c2614c400d75bd",
    "units[0].osi": "17c8769f2b58beff9273753a44012a077e731b61b24948a7d59567552df0492d",
    "backing (the lesson's subtitle and summary)": "4ebb0e50034e9a9c162050592341114aac5d46d923c70390af70e5105a3ed6b9",
    "units[0].backing (the unit's full name and purpose)": "9caf1f5321d07faab33dc2cb802c4bcf5ced1351a417b803bf887a0ccaa5c073",
    "units[0].scene.backing (the scene)": "4e0fca707956fc5429b9a09d2d9c056eb9ef4ba48c0138f66af4c6028a53e0dc",
    "units[0].overview.hookBacking (the Overview hook)": "a9d024dd0bd6d7529fe00f3e64247286262ae00e03fe50534e744d95da75908c",
    "units[0].overview.backing (the Overview description)": "34ed3d391c1bc3cd4be1ed3af78061012d81b548f8c0b259e42e1870a1a1a29f",
    "units[0].overview.facts[0] (Overview fact \"Does\")": "fcccc9d2b89725d33da4f5dc1b1630ee5d11a3f5f223a602e56da74e3d9effd8",
    "units[0].overview.facts[1] (Overview fact \"Protects\")": "d0a9bb09b4be142df43dd9a7615e7cad1ceef8c1cc3193772ad0d7b3be390a4a",
    "units[0].overview.facts[2] (Overview fact \"The network you’re on sees\")": "b6345cb44dbaeffdebe8524dcfcb7768a354fd35526e408f1031310f23c4841b",
    "units[0].overview.facts[3] (Overview fact \"Kinds include\")": "54f400cae68683e2bd48c3eaa5806720f19bfddd288bab36f2cf3d88319f0f6f",
    "units[0].overview.facts[4] (Overview fact \"One way to build it\")": "cba2fca42d05645c3ae17a92458ca0503a76b2828eef859230ad7314e852e7b2",
    "units[0].steps[0] (step \"plain-cafe\")": "fe7da11b8565725bac1c80eafefa6bd0e6b931f118cfd6308e7bb175f7b0aa24",
    "units[0].steps[0].facts[0] (step \"plain-cafe\", fact \"Your request\")": "e1da1148f8581b95b0ab692c0dd9f055e204f852d43e0b48da0004b6412a5bdd",
    "units[0].steps[0].facts[1] (step \"plain-cafe\", fact \"Someone on the café’s Wi-Fi\")": "5f47b2fe0d0155e485c44a06b85990aaad4a3014ad069a15843d9718b8db6c38",
    "units[0].steps[0].facts[2] (step \"plain-cafe\", fact \"On Wi-Fi you don’t run\")": "b62b10ea3aeb309afce569c663cc6859352fc59638b2c5a0c050d5efcc930302",
    "units[0].steps[0].events[0] (event \"s1-get\")": "72e8b56e62e75365e209e2002c2e92267f9a56b1de3bffa1a0948e663453ebbc",
    "units[0].steps[0].events[1] (event \"s1-row\")": "0ab03eb17282aa0054bc37361a87821c6044039891616cd1a38e428312628d78",
    "units[0].steps[0].events[2] (event \"s1-page\")": "f489967d5d2e79a1058843b4e2e7192520b899ec38cea783fb2f9b661239b012",
    "units[0].steps[1] (step \"ike\")": "410b97803483a04b48ecc794f84330cc7b175645a750001b9294564740258df4",
    "units[0].steps[1].facts[0] (step \"ike\", fact \"IKE\")": "a0b9ad9e0c42a540704a5154429faf8a791f1ef1606a9814f1d4bad1a542122e",
    "units[0].steps[1].facts[1] (step \"ike\", fact \"Someone listening\")": "7a28b78af85f2130242d611be7383b6e2e1b4df99802f20a7b46f1ace7b4699b",
    "units[0].steps[1].facts[2] (step \"ike\", fact \"Your address on the VPN’s side\")": "01efc1e8edf352c8e4a278cc8858e8880b6b6abe69a08471b415e6c77e0104b1",
    "units[0].steps[1].facts[3] (step \"ike\", fact \"Ports\")": "f565f9362179f2aad019124ef5d28f18bfc3dae8bd2c13c065d6dc14f19ebc96",
    "units[0].steps[1].events[0] (event \"s2-init\")": "79a3d6a6a71afc6d3d8bcdf8c1b2caa4fccc800ac3a6f5298d6208ecf7a342a9",
    "units[0].steps[1].events[1] (event \"s2-init-back\")": "ea4d4baf43cbaa78ac4a95734c667bc713c1dffcdda04f0d82ad5f08c16ebeb9",
    "units[0].steps[1].events[2] (event \"s2-auth\")": "5f65c2b93b582b871eaac702ba92c32871e9db54af1ac07d9e152c6a91f9e576",
    "units[0].steps[1].events[3] (event \"s2-auth-back\")": "5f1f526ab8cf0f6da061098d1f5185cdac594c45a079e8a664c578452f86cc42",
    "units[0].steps[2] (step \"esp\")": "7e35b8498b080aa0d0377fa4aa8435d290162273c1fa5b786d34c150851c08e1",
    "units[0].steps[2].facts[0] (step \"esp\", fact \"Outside\")": "c06b55e3d672ca6792faba1cd6816e8b8940dc540f10ce7eb747e26c9092517f",
    "units[0].steps[2].facts[1] (step \"esp\", fact \"Inside, encrypted\")": "e61e61e05df92aa72411877df37d4b4f2845c3351e0816628d3be457090fa7d7",
    "units[0].steps[2].facts[2] (step \"esp\", fact \"Someone on the café’s Wi-Fi\")": "d197305de92f14e1da9fbbd893acddb3ebe40997a01267cd3c0079513def3d06",
    "units[0].steps[2].facts[3] (step \"esp\", fact \"It travels\")": "679e7a0e460ed6686005d1f7532254b582837fd8abf0f825573acb9f2b7f86ef",
    "units[0].steps[2].events[0] (event \"s3-esp\")": "5ae3c301c6f5b52e56192f6252debd5b8c123521f128c0eac3358d3d07b83c55",
    "units[0].steps[2].events[1] (event \"s3-row\")": "507552423cf3381b4aebdbbb59555235e366ada98b4c5dc9a169684fb546251b",
    "units[0].steps[3] (step \"out-of-the-tunnel\")": "1aea67b1bcc866aabba5cbbcf18dcccbd3308cb50303f76e0ac7f080a6029e38",
    "units[0].steps[3].facts[0] (step \"out-of-the-tunnel\", fact \"The VPN server\")": "0e353caab1eedeb44b7dceb5f1bc19a752a5b9c4abf585a87664ce1eb0206d43",
    "units[0].steps[3].facts[1] (step \"out-of-the-tunnel\", fact \"From there to the site\")": "0f25d63a5d624f1a4a976e8635c62fefaf8efec35bc46f13d01837ff3778f7aa",
    "units[0].steps[3].facts[2] (step \"out-of-the-tunnel\", fact \"The site sees you as\")": "c12effdf97fba88cecc28c43c2810a94e8a5015366d8db60e976f078fc46530e",
    "units[0].steps[3].facts[3] (step \"out-of-the-tunnel\", fact \"The page\")": "04059fa109301d3b9f26236e4948bdc4b1d65b3f5459a033b8aa9c6303d2befc",
    "units[0].steps[3].events[0] (event \"s4-server\")": "532b8d82a7d1e42b9bfed5ae059d0b216dc2cdbc66404f68fe7bc286663ec403",
    "units[0].steps[3].events[1] (event \"s4-get\")": "1235bec9838f12aa2b34c530b1729300477ce177f01b1571e0028c536898d166",
    "units[0].steps[3].events[2] (event \"s4-after\")": "0d5f7b47823fc7ce5be19043e48e7026560e5226643a6484aa371b3d0174f769",
    "units[0].steps[3].events[3] (event \"s4-page\")": "4df82eb8f8172caf408c6f7f07051e783865fc8d2308af19f42640548e1b5132",
    "units[0].steps[3].events[4] (event \"s4-esp\")": "2a8d604053fc1d5ec9eace78f33cf12bb23bd1299a4d8fadf6930bc42ff98aa7",
    "units[0].steps[4] (step \"https-matters\")": "df6c5f251dd5634611cf13f37ee35e843b7306d687e7936741c6ff0b2b570165",
    "units[0].steps[4].facts[0] (step \"https-matters\", fact \"With HTTPS\")": "2a5d6746d7657336be65c51e4d17b5b021da218b3272919c112467a110bf3606",
    "units[0].steps[4].facts[1] (step \"https-matters\", fact \"The VPN server sees\")": "2b9e409b95a9ad0a86439c4248e2b64f6ed9441ffac8d8af375a89ad59d2624b",
    "units[0].steps[4].facts[2] (step \"https-matters\", fact \"The VPN protects\")": "a38343defdb901907bc59aec46773b05063176b09e6bc0e1f02c8eee7e02d0d2",
    "units[0].steps[4].facts[3] (step \"https-matters\", fact \"HTTPS protects\")": "c7a01dc73c2dd7c06b604fb81d8932a6f54900e5e65a41f6b934acd16c5e0740",
    "units[0].steps[4].events[0] (event \"s5-esp\")": "b07dd7b74708e11ae2c2abd681c0982920f5bea6717b6835c87658c9ff1281bb",
    "units[0].steps[4].events[1] (event \"s5-server\")": "6eba9bac0e5d630148a3b6eda8db9e144a3df6bef662e120e8c39ad9a03acc9a",
    "units[0].steps[4].events[2] (event \"s5-https\")": "d74664f590129f8f8c597f839eff72a1155f291eb80fc6f3f8bf81eead31e21c",
    "units[0].steps[4].events[3] (event \"s5-after\")": "6963f4b54a05be058ad7cb0d13ff8966d3bb53fa709997348577e5bec9695e50",
    "units[0].steps[4].events[4] (event \"s5-https-back\")": "373aa1af5a71d95dd0b29fe020328f4aef2e4f5ea3878ec41eab2cec520bc060",
    "units[0].steps[4].events[5] (event \"s5-esp-back\")": "d04b5368983331b5d1d68d506d926f10faeb00c2f5a07bee23d188c41e7b214c",
    "units[0].steps[0].deep[0] (step \"plain-cafe\", Go deeper)": "337cbc8d3ac1864b3fdd57812f8059041566e67673d58bee4c7b5ff203d397ad",
    "units[0].steps[1].deep[0] (step \"ike\", Go deeper)": "c2aa1238427f802f4723cb7ce71515bd7ab7e67968fbc57e8ce42c4a6ede69db",
    "units[0].steps[2].deep[0] (step \"esp\", Go deeper)": "72031d40b37a6b0c85585c22e250f96a297a8ad2e63c375d8faeec549a6bf2fe",
    "units[0].steps[3].deep[0] (step \"out-of-the-tunnel\", Go deeper)": "4cb65335e337018f0f6ac2b9242f7b27082ded0f838a83256e77cb552eea0214",
    "units[0].steps[4].deep[0] (step \"https-matters\", Go deeper)": "553c37085e2cc24ad4226e47c25ff33431852c4bf95e4e178220ca88ea719ea6",
    "units[0].learn.lead[0] (\"lead-1\")": "9974bd5b5d308c223da737eb0da0375656819efced271a6860cda30da993e684",
    "units[0].learn.lead[1] (\"lead-2\")": "b955f1e032a16034e43cb5e162eb9e3032de238753c42e51616764af19a6f4d0",
    "units[0].learn.terms[0] (\"term-vpn\")": "b266ff0b7cb2ca5de095fcc15a278041fa30a3701df02ebf0a8b3e5ac0ddb482",
    "units[0].learn.terms[1] (\"term-vpn-server\")": "5d373adb6af2ce50d8f4ec19b7fee71a2d7871ef6392c0f053b4b17ad4619f67",
    "units[0].learn.terms[2] (\"term-tunnel\")": "bd57bae9c51c6bedd111417db187922cec79a706f3e9cf38ff10ba68580a6152",
    "units[0].learn.terms[3] (\"term-ipsec\")": "cd16d8d7dd8ea4eeaf68658b0836e55d57ba80c144db3428a944b796027b0840",
    "units[0].learn.terms[4] (\"term-ike\")": "00b823228726d8db28756373dabe2434e0c99b1c54725971e31d28bd0dbbdb30",
    "units[0].learn.terms[5] (\"term-esp\")": "5d284566a5dddf4d028dbd6a0796eab0d04b4ee7c7f3d083f90d321bbc680954",
    "units[0].learn.terms[6] (\"term-remote-access\")": "9fc0197d6dba316950f93f58c9a12620c2d72f87a4b6adf79c6b16121233b4ea",
    "units[0].learn.terms[7] (\"term-site-to-site\")": "7d741719b14112c031cb0b9a3cefe340593044877060ff629f788c2abfcf73a1",
    "units[0].learn.pattern (\"pattern\")": "643bda2973f33dc2b8d093d0d3b84e507bb53e1c245182f3d36042cf554c1b38",
    "units[0].learn.why[0] (\"why-1\")": "d1010a2d8e04833ef67320b0c8257819cd61dc50a9d5b230885696cae5cd54f1",
    "units[0].learn.why[1] (\"why-2\")": "b184e43b082b5a8ab0efd0cbda5ddd9251461f422c778c89781cec5d4edd791e",
    "units[0].learn.deep[0] (\"deep-protocols\", Learn's Go deeper)": "a905ff0420969fc2b712c5a0051ea0fdbf19479f24d9ce232a38a2ae477215dc",
    "units[0].learn.deep[1] (\"deep-admin\", Learn's Go deeper)": "396543f594a306d4d3ceebc924b39b863fa6bc8657c9c225777380d3d8709b43",
    "units[0].learn.facts[0] (\"fact-wifi\")": "5594bbe10721bfbb5fd075b0322b599914cb700a842dad7bea9afb7bb7898794",
    "units[0].learn.facts[1] (\"fact-https\")": "1301d4645a386fb6ac2f4f4173a4ee55070742c9286ed72e4a0805f6709608a9",
    "units[0].learn.facts[2] (\"fact-setup\")": "07a3a619e4417f80ea0c5d2a22135ee3389c93b42b47c7e34e8cf3bf4ef0485a",
    "units[0].learn.facts[3] (\"fact-address\")": "3bf396e5a696bf1ee89aa224b74e30a62aabaf87f32cdd885ae02437fd4340ca",
    "units[0].learn.facts[4] (\"fact-ports\")": "9ea6da5d3a777e5d545a081b0077ad58627ed883f634ef003f3f7dca8ca49522",
    "units[0].learn.facts[5] (\"fact-nat\")": "12993c7a442ed448b6b132ce1ddf7f92d8f65407b2fe48f0d896fa91f3ab48c2",
    "units[0].learn.facts[6] (\"fact-outer\")": "7b51713d23bb55ea1fe6e54e6cbd04b85c86dedbd9b46b3230034ffddd0df3fe",
    "units[0].learn.facts[7] (\"fact-inner\")": "9a6fcbb5164d966e2e3da61241e0da37de3870950707bf9c9de53b83ea4463e3",
    "units[0].learn.facts[8] (\"fact-ends\")": "eb414e41040a0631863375495eb74931f3003c67f41accbcf12e4454cc350315",
    "units[0].learn.facts[9] (\"fact-server-reads\")": "c0702c0e05378a1bcb9491c5f1ecef1b10ce893965a7659e6aec6d7bb495d3d1",
    "units[0].learn.facts[10] (\"fact-reply\")": "0170cc4cd984bce6c8446e5f43364f907fc577aeaec5c08bbe97b192fb6e6e81",
    "units[0].learn.facts[11] (\"fact-whose\")": "2c41301563b4b13f5bb29343963bcef58d1327e855ce6e0d102696457bb1ffbb",
    "units[0].learn.facts[12] (\"fact-here\")": "3e18279bace4123b5d2dc6f07b3aa6eb7ad009e080d0f17f25b868e63d706874",
    "units[0].learn.facts[13] (\"fact-layers\")": "28038e9485e7366bbd59db4ae786da102ecc3ae9894621ae3f0506d4a09d7547",
    "units[0].learn.facts[14] (\"fact-get\")": "a4fa13e28e500d349ba2437169f6de748cde400401a7afab773b297fc10709cb",
    "units[0].learn.facts[15] (\"fact-name\")": "586745bb60783928e0683e19f1575bfd091fc02a145e6495c3c797f4c7ddae2a",
    "units[0].practice[0].options[0] (question \"past-the-server\")": "d96c901fea791d8e56b0d70810f67aaedf00ec7de7759bb7b79c4a9f6f4ea175",
    "units[0].practice[0].options[1] (question \"past-the-server\")": "a14d028642eb4e2ff372959fe400d1ac8a7bab203d97dd3946f77a25cdebfa12",
    "units[0].practice[0].options[2] (question \"past-the-server\")": "af0715e7d5117e02c3d8cf541b78c73f64d5bc090ead230a8e77e0dfa6810a53",
    "units[0].practice[1].options[0] (question \"what-the-cafe-sees\")": "7e74fd48f97182e7600f91fa54e792dc6af0db11c319f94c4628aafb9937589a",
    "units[0].practice[1].options[1] (question \"what-the-cafe-sees\")": "027ba3cfea7a59ef818825388a4022e0f8766fd59af8ecbdd346b8126fb854c5",
    "units[0].practice[1].options[2] (question \"what-the-cafe-sees\")": "fcce25c876a29d24289901ae6c97f51945e22de05b4a5b4eb0d8901a6c8875f9",
    "units[0].practice[0].prompt (question \"past-the-server\")": "1d5d07b79e156a1d847cc3f16ba236fd3acc9dff691fc9330ef0decbfdbe2221",
    "units[0].practice[1].prompt (question \"what-the-cafe-sees\")": "e924c7e285c96760a82eac080a7e68e6ed28ee8859cd90e418b12100f31ec571"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: VPN

## Claims

### units[0].osi — ✅

Text: spans

- Note: The badge spans layers and cites nothing, so the test is whether two allowed publishers put VPNs as a whole at one OSI layer. None that I met do. NIST SP 800-77r1 sorts VPN protocols into data link, network and transport layer kinds. Palo Alto Networks puts IPsec VPNs at the network layer and TLS-based ones at the application layer. Publishers do agree that IPsec is at the network layer, but that is one kind of VPN, not the topic.

### units[0].steps[0].deep[0] (step "plain-cafe", Go deeper) — ✅

Text: text: On Wi-Fi you don’t run, such as a café’s or a hotel’s, security guides advise using a VPN. It encrypts what you send through it before it leaves your laptop, as far as the VPN server.

- `nist-sp800-77r1` §8.1.1
  > Devices on a WiFi network should use a remote access VPN like IPsec to communicate with
  > resources on the wired network. This is especially true for WiFi access points belonging to
  > third parties, such as restaurants and hotels.
- `paloalto-what-is-vpn` §Personal VPN benefits
  > Public networks are often unsecured. That makes it easier for attackers to intercept data. A VPN
  > helps reduce that risk by encrypting your traffic before it leaves the device.
- `cisco-wifi-security` §Virtual private networks (VPNs)
  > VPNs are another source of Wi-Fi network security. They allow users to create secure,
  > identity-protected tunnels between unprotected Wi-Fi networks and the internet.
- `nist-sp800-77r1` §2.4.2
  > The user can now use the organization’s computing resources, and the network traffic between the
  > user’s host (the remote device in Figure 3) and the VPN gateway will be protected by the IPsec
  > connection.
- Note: Passed as true for a beginner. NIST's advice names restaurants and hotels, which covers a café; the advice is about VPNs in general and leaves out that a site already on HTTPS is protected too.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].steps[1].deep[0] (step "ike", Go deeper) — ✅

Text: text: Here a NAT is in the way: it swaps your laptop’s address and port for its own. So IKE moves to UDP port 4500, and the encrypted packets that follow travel inside UDP there too, which a NAT can pass.

- `rfc-7296` §2.23
  > It is a common practice of NATs to translate TCP and UDP port numbers as well as addresses … if
  > a NAT is detected, both devices MUST use UDP encapsulation for ESP. … and if they do not match
  > the addresses in the outer packet, MUST tunnel all future IKE and ESP packets associated with
  > this IKE SA over UDP port 4500.
- `rfc-3948` §1
  > This protocol specification defines methods to encapsulate and decapsulate ESP packets inside
  > UDP packets for traversing Network Address Translators (NATs)
- `nist-sp800-77r1` §4.2.1
  > The NAT device can rewrite the IP address of the outer UDP packet and track multiple clients by
  > the UDP port number. … when IKE detects a NAT during the negotiation, it switches the IKE
  > negotiation from UDP port 500 to UDP port 4500.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Defining standard. RFC 3948 defines the UDP wrapping of ESP packets for crossing a NAT.
- Note: The passages cover all three parts: a NAT changes address and port, IKE moves to 4500, and ESP goes in UDP. It leaves out that UDP 4500 may be used without a NAT.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].steps[2].deep[0] (step "esp", Go deeper) — ✅

Text: text: This is IPsec’s tunnel mode. ESP encrypts the whole original packet, its header too, and the new header names only the tunnel’s two ends. ESP also adds a check, so the VPN server can tell if anything was changed.

- `rfc-4303` §3.1.2
  > In tunnel mode, the "inner" IP header carries the ultimate (IP) source and destination
  > addresses, while an "outer" IP header contains the addresses of the IPsec "peers", e.g.,
  > addresses of security gateways. … In tunnel mode, ESP protects the entire inner IP packet,
  > including the entire inner IP header.
- `rfc-4303` §1
  > ESP can be used to provide confidentiality, data origin authentication, connectionless integrity
- `nist-sp800-77r1` §4.1.1
  > The new IP header lists the endpoints of the ESP tunnel (such as two IPsec gateways) as the
  > source and destination of the packet and contains the entire, now-encrypted, original packet as
  > its payload. … The ICV is used to detect any changes to the data over which the ICV is computed.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: Leaves out that ESP can be set up without encryption or without the check; ordinary use has both.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].steps[3].deep[0] (step "out-of-the-tunnel", Go deeper) — ✅

Text: text: Some VPNs send all your traffic through the tunnel, as here. Others send only work traffic, and the rest goes straight to the internet from the café: that’s a split tunnel.

- `nist-sp800-77r1` §2.4.2
  > Only traffic for the organization itself will be sent over the VPN connection; a separate
  > internet connection would be required. This is called a split-tunnel VPN. … a remote host will
  > send all its traffic via the VPN connection to the VPN gateway; this allows IPsec protection to
  > be applied to all of the traffic.
- `paloalto-vpn-tunnel` §What Is VPN Split Tunneling?
  > VPN split tunneling is a feature that allows a user to route some internet traffic through a
  > secure VPN, while other traffic accesses the internet directly, bypassing the VPN.
- Note: NIST states both kinds. Palo Alto describes split tunnelling as an optional feature that not every provider supports, set against sending everything through. The lesson's work-traffic wording matches NIST's organisation traffic and Palo Alto's own office example.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].steps[4].deep[0] (step "https-matters", Go deeper) — ✅

Text: text: Whoever runs the VPN server, your work or a VPN service you pay for, can see what the café could have seen without it. Using a VPN moves who can watch; HTTPS still matters.

- `rfc-4303` §3.4.4.1
  > The receiver decrypts the ESP Payload Data, Padding, Pad Length, and Next Header … The receiver
  > reconstructs the original IP datagram from:
- `nist-sp800-77r1` §2.4.2
  > Traffic received and decrypted by the VPN gateway that is not meant for the local organization
  > can be sent to the organization’s firewall for inspection and then sent onwards through the
  > organization’s internet connection.
- `microsoft-windows-vpn` §Create a VPN profile
  > You can either create a VPN profile on your own or set up a work account to get a VPN profile
  > from your company. … If it’s for a VPN service you subscribe to for personal use, visit the
  > Microsoft Store to see if there’s an app for that service
- `paloalto-what-is-vpn` §How does a VPN work?
  > The VPN encrypts the user's internet traffic and routes it through a remote server operated by
  > the VPN provider.
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the
  > endpoints.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: Defining standard. RFC 9846 defines TLS 1.3, the channel that HTTPS uses, and what that channel guarantees.
- Note: The server has the original packets once it has decrypted them, so it can see what the first network could have seen. The wording leaves out free VPN services and VPNs you run yourself.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: text: A **VPN** gives your device an encrypted **tunnel** to a VPN server. What you send through it is encrypted whole and put inside a new packet addressed to the server, so the network you’re on sees only that you’re talking to the VPN server.

- `cisco-what-is-vpn` §What is a virtual private network (VPN)?
  > A virtual private network, or VPN, is an encrypted connection over the Internet from a device to
  > a network.
- `paloalto-vpn-tunnel` §What Is a VPN Tunnel?
  > A VPN tunnel is a secure, encrypted connection between a network device and a VPN server that
  > safeguards data transfer over the internet.
- `nist-sp800-77r1` §2.4.2
  > The user can now use the organization’s computing resources, and the network traffic between the
  > user’s host (the remote device in Figure 3) and the VPN gateway will be protected by the IPsec
  > connection.
- `rfc-4303` §3.1.2
  > In tunnel mode, ESP protects the entire inner IP packet, including the entire inner IP header.
- `rfc-4301` §4.1
  > For a tunnel mode SA, there is an "outer" IP header that specifies the IPsec processing source
  > and destination, plus an "inner" IP header that specifies the (apparently) ultimate source and
  > destination for the packet. … If ESP is employed, the protection is afforded only to the
  > tunneled packet, not to the outer header.
- `rfc-7296` §1.1.3
  > The outer destination address will always be that of the security gateway, while the inner
  > destination address will be the ultimate destination for the packet.
- `nist-sp800-77r1` §4.1.1
  > The new IP header lists the endpoints of the ESP tunnel (such as two IPsec gateways) as the
  > source and destination of the packet and contains the entire, now-encrypted, original packet as
  > its payload. … encrypting the original IP header conceals the nature of the communications, such
  > as the actual source or destination of the packet, protocol, and ports used that would indicate
  > which application is likely being used.
- `paloalto-ipsec` §IPsec Tunnel Mode
  > Tunnel Mode encapsulates the entire IP packet, including its header, within a new packet with a
  > new header.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: Defining standard. RFC 4301 defines IPsec itself: its architecture, and tunnel mode with its outer and inner headers.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Describes the ordinary full-packet tunnel. Leaves out timing and packet sizes, which an observer can also notice, and VPN protocols that build the tunnel differently.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 4301 is updated only by RFC 6040 (congestion marking) and RFC 7619 (an optional mode without authentication); neither changes this. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.lead[1] ("lead-2") — ✅

Text: text: The tunnel ends at the VPN server. The server decrypts and unwraps your packets and sends them on as they would have gone without a VPN, so from there on they’re as readable as before, unless HTTPS has encrypted them. HTTPS encrypts a request all the way from your browser to the site.

- `rfc-4303` §3.4.4.1
  > The receiver decrypts the ESP Payload Data, Padding, Pad Length, and Next Header … The receiver
  > reconstructs the original IP datagram from:
- `rfc-7296` §1.1.3
  > The outer destination address will always be that of the security gateway, while the inner
  > destination address will be the ultimate destination for the packet.
- `nist-sp800-77r1` §2.4.2
  > Traffic received and decrypted by the VPN gateway that is not meant for the local organization
  > can be sent to the organization’s firewall for inspection and then sent onwards through the
  > organization’s internet connection.
- `paloalto-vpn-tunnel` §4. Decryption at the VPN server
  > The VPN server receives the encrypted data and uses keys to decrypt it. Once decrypted, the data
  > can continue to its intended destination on the internet.
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the
  > endpoints.
- `rfc-9110` §4.2.2
  > all HTTP communication with that server has confidentiality and integrity protection that is
  > acceptable to both client and server.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Defining standard. RFC 9846 defines TLS 1.3, the channel that HTTPS uses, and what that channel guarantees.
- Note: Defining standard. RFC 9110 defines HTTP's semantics: the http and https schemes, their default ports and the GET method.
- Note: Said loosely: past the server the packets leave from the VPN's address, not the laptop's, as fact-address teaches. How readable they are is unchanged, which is the point made.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.terms[0] ("term-vpn") — ✅

Text: idea: An encrypted connection over the internet, from your device to a VPN server and the network behind it | name: VPN (virtual private network)

- `cisco-what-is-vpn` §What is a virtual private network (VPN)?
  > A virtual private network, or VPN, is an encrypted connection over the Internet from a device to
  > a network.
- `nist-sp800-77r1` §2.3
  > The most common use of IPsec implementations is providing VPN services. A Virtual Private
  > Network (VPN) is a virtual network built on top of existing physical networks that can provide a
  > secure communications mechanism for data and IP information transmitted between networks or
  > between different nodes on the same network.
- `paloalto-vpn-tunnel` §What Is a VPN Tunnel?
  > A VPN tunnel is a secure, encrypted connection between a network device and a VPN server that
  > safeguards data transfer over the internet.
- Note: Describes the remote access kind. The network-to-network kind is left out here and taught in its own term, and nothing here rules it out. Cisco and NIST both give the full name.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.terms[1] ("term-vpn-server") — ✅

Text: idea: The tunnel’s far end: it unwraps your packets and sends them on | name: VPN server (VPN gateway)

- `nist-sp800-77r1` §2.4.2
  > each remote access user then establishes a VPN connection between their remote device (host) and
  > the VPN gateway.
- `nist-sp800-77r1` §2.4.2
  > Traffic received and decrypted by the VPN gateway that is not meant for the local organization
  > can be sent to the organization’s firewall for inspection and then sent onwards through the
  > organization’s internet connection.
- `paloalto-vpn-tunnel` §4. Decryption at the VPN server
  > The VPN server receives the encrypted data and uses keys to decrypt it. Once decrypted, the data
  > can continue to its intended destination on the internet.
- `paloalto-what-is-vpn` §How does a VPN work?
  > That client establishes a secure connection to a VPN gateway managed by the organization.
- `rfc-7296` §1.1.3
  > The outer destination address will always be that of the security gateway, while the inner
  > destination address will be the ultimate destination for the packet.
- `rfc-4303` §3.4.4.1
  > The receiver decrypts the ESP Payload Data, Padding, Pad Length, and Next Header … The receiver
  > reconstructs the original IP datagram from:
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: NIST and the Palo Alto pages between them use both names, server and gateway, for this end of the tunnel.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.terms[2] ("term-tunnel") — ✅

Text: idea: Each packet encrypted whole and carried inside a new packet, addressed to the tunnel’s far end | name: Tunnel

- `rfc-4303` §3.1.2
  > In tunnel mode, ESP protects the entire inner IP packet, including the entire inner IP header.
- `rfc-4301` §4.1
  > For a tunnel mode SA, there is an "outer" IP header that specifies the IPsec processing source
  > and destination, plus an "inner" IP header that specifies the (apparently) ultimate source and
  > destination for the packet. … If ESP is employed, the protection is afforded only to the
  > tunneled packet, not to the outer header.
- `nist-sp800-77r1` §4.1.1
  > The new IP header lists the endpoints of the ESP tunnel (such as two IPsec gateways) as the
  > source and destination of the packet and contains the entire, now-encrypted, original packet as
  > its payload.
- `paloalto-ipsec` §IPsec Tunnel Mode
  > Tunnel Mode encapsulates the entire IP packet, including its header, within a new packet with a
  > new header.
- `cisco-what-is-vpn` §Is VPN traffic encrypted?
  > Yes, traffic on the virtual network is sent securely by establishing an encrypted connection
  > across the Internet known as a tunnel.
- `paloalto-vpn-tunnel` §How is tunneling accomplished in a VPN?
  > In a VPN, tunneling is accomplished by encapsulating a network protocol within packets carried
  > by the second network.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: Defining standard. RFC 4301 defines IPsec itself: its architecture, and tunnel mode with its outer and inner headers.
- Note: Leaves out tunnels that carry traffic without encrypting it; in a VPN the ordinary tunnel is encrypted.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 4301 is updated only by RFC 6040 (congestion marking) and RFC 7619 (an optional mode without authentication); neither changes this.

### units[0].learn.terms[3] ("term-ipsec") — ✅

Text: idea: Standard protocols that protect IP packets, used to build VPNs | name: IPsec

- `rfc-4301` §3.1
  > IPsec can be used to protect one or more "paths" (a) between a pair of hosts, (b) between a pair
  > of security gateways, or (c) between a security gateway and a host.
- `rfc-4301` §3.2
  > IPsec uses two protocols to provide traffic security services -- Authentication Header (AH) and
  > Encapsulating Security Payload (ESP).
- `nist-sp800-77r1` §2.3
  > The most common use of IPsec implementations is providing VPN services.
- `nist-sp800-77r1` §Executive Summary
  > IPsec is a network layer security protocol with two main components:
- Note: Defining standard. RFC 4301 defines IPsec itself: its architecture, and tunnel mode with its outer and inner headers.
- Note: Leaves out AH, which NIST no longer recommends.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 4301 is updated only by RFC 6040 (congestion marking) and RFC 7619 (an optional mode without authentication); neither changes this.

### units[0].learn.terms[4] ("term-ike") — ✅

Text: idea: The part of IPsec where the two ends agree on keys and prove who they are | name: IKE (Internet Key Exchange)

- `rfc-7296` §1
  > IKE performs mutual authentication between two parties and establishes an IKE Security
  > Association (SA) that includes shared secret information
- `rfc-7296` §1.2
  > The second pair of messages (IKE_AUTH) authenticate the previous messages, exchange identities
  > and certificates, and establish the first Child SA. Parts of these messages are encrypted and
  > integrity protected with keys established through the IKE_SA_INIT exchange
- `nist-sp800-77r1` §Executive Summary
  > Internet Key Exchange (IKE) is the protocol used by IPsec to negotiate IPsec connection
  > settings; authenticate endpoints to each other; define the security parameters of
  > IPsec-protected connections; negotiate session keys
- `paloalto-what-is-vpn` §Internet Protocol Security (IPsec)
  > It also uses Internet Key Exchange (IKE) to establish encryption keys between devices.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Leaves out the settings IKE also negotiates.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.terms[5] ("term-esp") — ✅

Text: idea: The part of IPsec that encrypts each packet, with a check that shows any change | name: ESP (Encapsulating Security Payload)

- `rfc-4303` §1
  > ESP can be used to provide confidentiality, data origin authentication, connectionless integrity
- `rfc-4303` §3.1.2
  > In tunnel mode, ESP protects the entire inner IP packet, including the entire inner IP header.
- `rfc-4301` §3.2
  > IPsec uses two protocols to provide traffic security services -- Authentication Header (AH) and
  > Encapsulating Security Payload (ESP).
- `nist-sp800-77r1` §Executive Summary
  > Encapsulating Security Payload (ESP) is the protocol that transports the encrypted and
  > integrity-protected network communications across the network.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: Defining standard. RFC 4301 defines IPsec itself: its architecture, and tunnel mode with its outer and inner headers.
- Note: Leaves out ESP's rarer uses without encryption or without the check.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 4301 is updated only by RFC 6040 (congestion marking) and RFC 7619 (an optional mode without authentication); neither changes this.

### units[0].learn.terms[6] ("term-remote-access") — ✅

Text: idea: One device to a network, like your laptop to your work’s network | name: Remote access VPN

- `nist-sp800-77r1` §2.4.2
  > each remote access user then establishes a VPN connection between their remote device (host) and
  > the VPN gateway.
- `cisco-what-is-vpn` §Remote access
  > A remote access VPN securely connects a device outside the corporate office. These devices are
  > known as endpoints and may be laptops, tablets, or smartphones.
- `microsoft-azure-network-best-practices` §Disable RDP and SSH access to virtual machines
  > Point-to-site VPN is another term for a remote access VPN client/server connection.
- Note: The three publishers agree.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.terms[7] ("term-site-to-site") — ✅

Text: idea: One network to another, like a branch office to its headquarters | name: Site-to-site VPN

- `nist-sp800-77r1` §2.4.1
  > IPsec-based VPNs are often used to provide secure network communications between two networks.
  > This is typically done by deploying a VPN gateway onto each network and establishing a VPN
  > connection between the two gateways.
- `cisco-what-is-vpn` §Site-to-site
  > A site-to-site VPN connects the corporate office to branch offices over the Internet.
- `paloalto-what-is-vpn` §Site-to-site VPN
  > A site-to-site VPN connects two or more networks over the internet.
- `microsoft-azure-network-best-practices` §Disable RDP and SSH access to virtual machines
  > A site-to-site VPN connects an entire network to another network over the internet.
- `google-cloud-vpn` §Cloud VPN overview
  > The VPN connection encrypts traffic traveling between the networks, with one VPN gateway
  > handling encryption and the other handling decryption.
- Note: NIST calls this kind gateway-to-gateway; Cisco and Palo Alto give the name and the branch office example.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.pattern ("pattern") — ✅

Text: names: Agree on keys, Prove who you are, Wrap and encrypt, Unwrap at the VPN server, Send it on | note: What an IPsec VPN does, in the order this lesson shows it. The VPN’s encryption ends at the VPN server; HTTPS, if used, goes on to the site.

- `rfc-7296` §1.2
  > The second pair of messages (IKE_AUTH) authenticate the previous messages, exchange identities
  > and certificates, and establish the first Child SA. Parts of these messages are encrypted and
  > integrity protected with keys established through the IKE_SA_INIT exchange
- `nist-sp800-77r1` §2.3.3
  > After performing the DH key exchange and calculating the shared key, the endpoints still need to
  > authenticate each other
- `nist-sp800-77r1` §Executive Summary
  > Internet Key Exchange (IKE) is the protocol used by IPsec to negotiate IPsec connection
  > settings; authenticate endpoints to each other; define the security parameters of
  > IPsec-protected connections; negotiate session keys
- `rfc-4303` §3.1.2
  > In tunnel mode, ESP protects the entire inner IP packet, including the entire inner IP header.
- `nist-sp800-77r1` §4.1.1
  > The new IP header lists the endpoints of the ESP tunnel (such as two IPsec gateways) as the
  > source and destination of the packet and contains the entire, now-encrypted, original packet as
  > its payload.
- `rfc-4303` §3.4.4.1
  > The receiver decrypts the ESP Payload Data, Padding, Pad Length, and Next Header … The receiver
  > reconstructs the original IP datagram from:
- `paloalto-vpn-tunnel` §4. Decryption at the VPN server
  > The VPN server receives the encrypted data and uses keys to decrypt it. Once decrypted, the data
  > can continue to its intended destination on the internet.
- `rfc-7296` §1.1.3
  > The outer destination address will always be that of the security gateway, while the inner
  > destination address will be the ultimate destination for the packet.
- `nist-sp800-77r1` §2.4.2
  > Traffic received and decrypted by the VPN gateway that is not meant for the local organization
  > can be sent to the organization’s firewall for inspection and then sent onwards through the
  > organization’s internet connection.
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the
  > endpoints.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: Defining standard. RFC 9846 defines TLS 1.3, the channel that HTTPS uses, and what that channel guarantees.
- Note: The order holds: keys first, then identities, then protected traffic. Strictly, some steps repeat when keys are renewed.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.why[0] ("why-1") — ✅

Text: text: On a network you don’t run, such as a café’s Wi-Fi, you can’t tell who is listening. A VPN keeps what you send through it encrypted until it reaches the VPN server.

- `nist-sp800-77r1` §8.1.1
  > Devices on a WiFi network should use a remote access VPN like IPsec to communicate with
  > resources on the wired network. This is especially true for WiFi access points belonging to
  > third parties, such as restaurants and hotels.
- `paloalto-what-is-vpn` §Personal VPN benefits
  > Public networks are often unsecured. That makes it easier for attackers to intercept data. A VPN
  > helps reduce that risk by encrypting your traffic before it leaves the device.
- `cisco-wifi-security` §Virtual private networks (VPNs)
  > VPNs are another source of Wi-Fi network security. They allow users to create secure,
  > identity-protected tunnels between unprotected Wi-Fi networks and the internet.
- `microsoft-windows-vpn` §Summary
  > A VPN connection can help provide a more secure connection and access to your company's network
  > and the internet, for example, when you’re working from a coffee shop or similar public place.
- `cisco-what-is-vpn` §What is a virtual private network (VPN)?
  > It prevents unauthorized people from eavesdropping on the traffic and allows the user to conduct
  > work remotely.
- `nist-sp800-77r1` §2.4.2
  > The user can now use the organization’s computing resources, and the network traffic between the
  > user’s host (the remote device in Figure 3) and the VPN gateway will be protected by the IPsec
  > connection.
- `paloalto-vpn-tunnel` §2. Establishment of an encrypted tunnel
  > This encryption shields the internet traffic from unauthorized access as it moves through the
  > user's internet connection to the VPN server.
- Note: Beginner's words for the sources' point that public Wi-Fi is unprotected, easy to intercept and not to be trusted.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.why[1] ("why-2") — ✅

Text: text: A remote access VPN also lets you use your work’s network from outside, as if you were there.

- `cisco-what-is-vpn` §How does a virtual private network (VPN) work?
  > A VPN extends a corporate network through encrypted connections made over the Internet. Because
  > the traffic is encrypted between the device and the network, traffic remains private as it
  > travels. An employee can work outside the office and still securely connect to the corporate
  > network.
- `paloalto-what-is-vpn` §Remote access VPN
  > This allows remote employees to access apps, files, and services as if they were on the
  > corporate network.
- `nist-sp800-77r1` §2.4.2
  > The user can now use the organization’s computing resources, and the network traffic between the
  > user’s host (the remote device in Figure 3) and the VPN gateway will be protected by the IPsec
  > connection.
- Note: What you can reach still depends on what the company allows; left out.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.deep[0] ("deep-protocols", Learn's Go deeper) — ✅

Text: text: IPsec is one way to build a VPN. Others use TLS, the protection behind HTTPS, often on port 443: OpenVPN and Microsoft’s SSTP are two. WireGuard is a newer one that runs over UDP.

- `nist-sp800-77r1` §8.2
  > Although these are still called SSL VPNs, they now use the TLS protocol rather than the older
  > SSL protocol. … Usually, it is run over port 443 (HTTPS)
- `microsoft-azure-vpn-p2s` §What protocol does P2S use?
  > OpenVPN® Protocol, an SSL/TLS based VPN protocol. A TLS VPN solution can penetrate firewalls,
  > since most firewalls open TCP port 443 outbound, which TLS uses.
- `paloalto-what-is-vpn` §SSL VPN
  > An SSL VPN uses the Secure Sockets Layer (SSL) or Transport Layer Security (TLS) protocol to
  > encrypt browser-based connections.
- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP over
  > TLS) is the default.
- `paloalto-what-is-vpn` §Secure Socket Tunneling Protocol (SSTP)
  > Because it relies on the same port used for HTTPS traffic, it can pass through most firewalls
  > without issue.
- `microsoft-ms-sstp` §1.3 Overview
  > This protocol provides an encrypted tunnel (an SSTP tunnel) by means of the SSL/TLS protocol.
  > When a client establishes an SSTP-based VPN connection, it first establishes a TCP connection to
  > the SSTP server over TCP port 443.
- `nist-sp800-77r1` §8.2.1
  > Secure Socket Tunneling Protocol (SSTP) is the Microsoft version of an SSL VPN. It uses SSL/TLS
  > over port 443
- `nist-sp800-77r1` §8.2.3
  > OpenVPN is a popular SSL VPN protocol/implementation that was originally written in 2001. It
  > uses SSL or TLS over any preconfigured port
- `paloalto-what-is-vpn` §OpenVPN
  > OpenVPN is a flexible open-source protocol that supports both site-to-site and remote access
  > VPNs.
- `nist-sp800-77r1` §8.3
  > is a fairly new VPN implementation originally written for the Linux kernel. … over a single,
  > preconfigured UDP port.
- `paloalto-what-is-vpn` §WireGuard
  > WireGuard is a modern, open-source VPN protocol known for its streamlined design and strong
  > cryptographic foundation.
- `paloalto-what-is-vpn` §WireGuard
  > It uses UDP for fast, low-latency communication
- Note: Defining standard. RFC 9110 defines HTTP's semantics: the http and https schemes, their default ports and the GET method.
- Note: NIST and the vendors agree on each point. OpenVPN can run on any port and over UDP; the lesson's word for how common 443 is allows for that. NIST and Palo Alto both present WireGuard as newer. Another Palo Alto page, not cited for this, still describes SSTP by its old SSL version; Microsoft's own specification and NIST put it on TLS and port 443.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.deep[1] ("deep-admin", Learn's Go deeper) — ✅

Text: text: A company can let staff reach its servers from outside only through its VPN, so logins aren’t open to the whole internet. Staff then sign in twice: once to the VPN, then to the server.

- `microsoft-azure-network-best-practices` §Disable RDP and SSH access to virtual machines
  > Point-to-site VPN is more secure than direct RDP or SSH connections because the user has to
  > authenticate twice before connecting to a VM. First, the user needs to authenticate (and be
  > authorized) to establish the point-to-site VPN connection. Second, the user needs to
  > authenticate (and be authorized) to establish the RDP or SSH session.
- `microsoft-azure-network-best-practices` §Disable RDP and SSH access to virtual machines
  > Disable direct RDP and SSH access to your Azure virtual machines from the internet.
- `nist-sp800-123` §6.5
  > Use a strong authentication mechanism (e.g., public/private key pair, two-factor
  > authentication). … Do not allow remote administration from the Internet through the firewall
  > unless accomplished via strong mechanisms, such as VPNs.
- `nist-sp800-77r1` §2.4.2
  > The user is typically asked by the VPN gateway to authenticate their identity before the
  > connection can be established.
- Note: Microsoft states the whole claim. NIST SP 800-123 confirms reaching servers from outside only through the VPN and signing in to the server, and SP 800-77r1 the sign-in at the VPN. A company with single sign-on may prompt only once; left out.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.facts[0] ("fact-wifi") — ✅

Text: label: On Wi-Fi you don’t run | value: you can’t tell who is listening; security guides advise a VPN

- `nist-sp800-77r1` §8.1.1
  > Devices on a WiFi network should use a remote access VPN like IPsec to communicate with
  > resources on the wired network. This is especially true for WiFi access points belonging to
  > third parties, such as restaurants and hotels.
- `paloalto-what-is-vpn` §Personal VPN benefits
  > Public networks are often unsecured. That makes it easier for attackers to intercept data. A VPN
  > helps reduce that risk by encrypting your traffic before it leaves the device.
- `cisco-wifi-security` §Virtual private networks (VPNs)
  > VPNs are another source of Wi-Fi network security. They allow users to create secure,
  > identity-protected tunnels between unprotected Wi-Fi networks and the internet.
- `microsoft-windows-vpn` §Summary
  > A VPN connection can help provide a more secure connection and access to your company's network
  > and the internet, for example, when you’re working from a coffee shop or similar public place.
- Note: Beginner's words for the sources' warnings about third-party and public Wi-Fi.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.facts[1] ("fact-https") — ✅

Text: label: Plain HTTP | value: not encrypted, so anyone on the way could read it; HTTPS encrypts it, readable only by your browser and the site

- `microsoft-edge-https-first` §What are HTTP and HTTPS?
  > HTTP sends data (like passwords or card numbers) in plain text, making it easier for hackers to
  > intercept.
- `google-chrome-secure` §What each security symbol means
  > The site doesn’t use a private connection. Someone may be able to view and change the
  > information you send and get through this site.
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the
  > endpoints.
- Note: Defining standard. RFC 9846 defines TLS 1.3, the channel that HTTPS uses, and what that channel guarantees.
- Note: TLS still shows an observer the addresses and roughly how much is sent; left out here.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.facts[2] ("fact-setup") — ✅

Text: label: Setting up (IKE) | value: IKE_SA_INIT: agree on keys someone listening can’t work out; then IKE_AUTH: each side proves who it is, encrypted with those keys

- `rfc-7296` §1.2
  > The first pair of messages (IKE_SA_INIT) negotiate cryptographic algorithms, exchange nonces,
  > and do a Diffie-Hellman exchange … The second pair of messages (IKE_AUTH) authenticate the
  > previous messages, exchange identities and certificates, and establish the first Child SA. Parts
  > of these messages are encrypted and integrity protected with keys established through the
  > IKE_SA_INIT exchange
- `nist-sp800-77r1` §2.3.3
  > VPNs typically use the DH key exchange algorithm to create a confidential communication channel
  > to calculate a shared key between the two endpoints that an eavesdropper cannot obtain or
  > compute. … the endpoints still need to authenticate each other
- `rfc-7296` §1
  > IKE performs mutual authentication between two parties and establishes an IKE Security
  > Association (SA) that includes shared secret information
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Leaves out that one early identity can be seen by an active attacker in the middle, and the optional mode without authentication.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.facts[3] ("fact-address") — ✅

Text: label: Your address on the VPN’s side | value: the VPN server gives you one during IKE’s setup, in IKE_AUTH; your packets inside the tunnel carry it as their source, and sites see your requests come from it

- `rfc-7296` §1.1.3
  > the inner IP header will contain the source IP address assigned by the security gateway (i.e.,
  > the address that will get traffic routed to the security gateway for forwarding to the
  > endpoint).
- `rfc-7296` §2.19
  > Note, however, it is usual to only assign one IP address during the IKE_AUTH exchange.
- `paloalto-what-is-vpn` §How does a VPN work?
  > That server assigns a new IP address to the user's device. Which helps obscure location and
  > identity.
- `cisco-wifi-security` §Virtual private networks (VPNs)
  > It also can conceal a user's IP address by using a virtual IP address it assigns to the user's
  > traffic as it passes through the VPN server.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: RFC 7296 sets out exactly this case, with an address that belongs to the gateway and is routed to it. Cisco and Palo Alto both say the assigned address is what hides your own. Left out: many VPNs hand out a private address and translate it once more to a public one of the VPN's, so what a site sees is still the VPN's address and not yours.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.facts[4] ("fact-ports") — ✅

Text: label: IPsec’s ports | value: normally UDP 500 to start; UDP 4500 once a NAT is found in the way

- `rfc-7296` §2
  > IKE normally listens and sends on UDP port 500
- `rfc-7296` §2.23
  > For that reason, IKEv2 will use UDP encapsulation of IKE and ESP packets. … An IPsec endpoint
  > that discovers a NAT between it and its correspondent (as described below) MUST send all
  > subsequent traffic from port 4500
- `nist-sp800-77r1` §4.2.1
  > when IKE detects a NAT during the negotiation, it switches the IKE negotiation from UDP port 500
  > to UDP port 4500.
- `paloalto-ipsec` §IPSec Ports
  > Internet Protocol Security primarily uses two ports: UDP port 500 for initiating connections and
  > negotiating keys, and UDP port 4500 for situations where Network Address Translation (NAT) is
  > involved.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Leaves out that IKE may start on 4500.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.facts[5] ("fact-nat") — ✅

Text: label: Behind a NAT | value: IKE and ESP travel inside UDP, so the NAT can swap their address and port

- `rfc-7296` §2.23
  > For that reason, IKEv2 will use UDP encapsulation of IKE and ESP packets. … An IPsec endpoint
  > that discovers a NAT between it and its correspondent (as described below) MUST send all
  > subsequent traffic from port 4500
- `rfc-3948` §1
  > This protocol specification defines methods to encapsulate and decapsulate ESP packets inside
  > UDP packets for traversing Network Address Translators (NATs)
- `rfc-7296` §1.1.3
  > packets will have to be UDP encapsulated in order to be routed properly.
- `nist-sp800-77r1` §4.2.1
  > To overcome the transport issues of the ESP protocol, ESP can be encapsulated in UDP (ESPinUDP).
  > The NAT device can rewrite the IP address of the outer UDP packet and track multiple clients by
  > the UDP port number.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Defining standard. RFC 3948 defines the UDP wrapping of ESP packets for crossing a NAT.
- Note: ESP has no ports of its own, which is why it needs the UDP wrapping behind a NAT.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.facts[6] ("fact-outer") — ✅

Text: label: Outside header | value: from your device to the VPN server; not encrypted

- `rfc-4301` §4.1
  > For a tunnel mode SA, there is an "outer" IP header that specifies the IPsec processing source
  > and destination, plus an "inner" IP header that specifies the (apparently) ultimate source and
  > destination for the packet. … If ESP is employed, the protection is afforded only to the
  > tunneled packet, not to the outer header.
- `rfc-7296` §1.1.3
  > The outer destination address will always be that of the security gateway, while the inner
  > destination address will be the ultimate destination for the packet.
- `rfc-4303` §3.1.2
  > In tunnel mode, ESP protects the entire inner IP packet, including the entire inner IP header.
- `nist-sp800-77r1` §4.1.1
  > The new IP header lists the endpoints of the ESP tunnel (such as two IPsec gateways) as the
  > source and destination of the packet and contains the entire, now-encrypted, original packet as
  > its payload.
- Note: Defining standard. RFC 4301 defines IPsec itself: its architecture, and tunnel mode with its outer and inner headers.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: The outer addresses change at a NAT on the way; the far end stays the VPN server.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 4301 is updated only by RFC 6040 (congestion marking) and RFC 7619 (an optional mode without authentication); neither changes this. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.facts[7] ("fact-inner") — ✅

Text: label: Inside, encrypted | value: your whole original packet: where it’s going and what it says

- `rfc-4303` §3.1.2
  > In tunnel mode, ESP protects the entire inner IP packet, including the entire inner IP header.
- `nist-sp800-77r1` §4.1.1
  > encrypting the original IP header conceals the nature of the communications, such as the actual
  > source or destination of the packet, protocol, and ports used that would indicate which
  > application is likely being used.
- `paloalto-ipsec` §IPsec Tunnel Mode
  > Tunnel Mode encapsulates the entire IP packet, including its header, within a new packet with a
  > new header.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: The sources state it directly.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.facts[8] ("fact-ends") — ✅

Text: label: The VPN protects | value: from your device to the VPN server, not beyond it

- `nist-sp800-77r1` §2.4.2
  > the remote access VPN does not provide full protection for data throughout transit. The dashed
  > lines indicate that communications between the gateway and the destination hosts (e.g., servers,
  > laptops, desktops) on the right side of the figure are not protected.
- `nist-sp800-77r1` §2.4.2
  > The user can now use the organization’s computing resources, and the network traffic between the
  > user’s host (the remote device in Figure 3) and the VPN gateway will be protected by the IPsec
  > connection.
- `rfc-7296` §1.1.3
  > The outer destination address will always be that of the security gateway, while the inner
  > destination address will be the ultimate destination for the packet.
- `paloalto-vpn-tunnel` §2. Establishment of an encrypted tunnel
  > This encryption shields the internet traffic from unauthorized access as it moves through the
  > user's internet connection to the VPN server.
- `paloalto-vpn-tunnel` §4. Decryption at the VPN server
  > The VPN server receives the encrypted data and uses keys to decrypt it. Once decrypted, the data
  > can continue to its intended destination on the internet.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: The part past the server may be protected by something else, such as HTTPS, which the lesson teaches.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.facts[9] ("fact-server-reads") — ✅

Text: label: Whoever runs the VPN server | value: can see what it decrypts: where you go, and what you send unless HTTPS encrypts it

- `rfc-4303` §3.4.4.1
  > The receiver decrypts the ESP Payload Data, Padding, Pad Length, and Next Header … The receiver
  > reconstructs the original IP datagram from:
- `rfc-4303` §3.1.2
  > In tunnel mode, the "inner" IP header carries the ultimate (IP) source and destination addresses
- `nist-sp800-77r1` §2.4.2
  > Traffic received and decrypted by the VPN gateway that is not meant for the local organization
  > can be sent to the organization’s firewall for inspection and then sent onwards through the
  > organization’s internet connection.
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the
  > endpoints.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: Defining standard. RFC 9846 defines TLS 1.3, the channel that HTTPS uses, and what that channel guarantees.
- Note: Beginner's words for the server holding the rebuilt original packet, with its destination and contents.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.facts[10] ("fact-reply") — ✅

Text: label: Replies | value: go to the VPN server, which sends them back through the tunnel

- `rfc-7296` §1.1.3
  > In either case, the protected endpoint will want an IP address associated with the security
  > gateway so that packets returned to it will go to the security gateway and be tunneled back.
- `nist-sp800-77r1` §2.4.2
  > response traffic from the internet flows back via the organization’s firewall to the VPN gateway
  > and is then sent via the VPN connection to the remote host.
- `paloalto-vpn-tunnel` §5. Return of data to the user's device
  > Data sent from the internet back to the user also passes through the encrypted tunnel, ensuring
  > privacy and security in both directions.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: The sources state it directly.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].learn.facts[11] ("fact-whose") — ✅

Text: label: Your VPN server | value: your work’s, or a VPN service’s you pay for

- `microsoft-windows-vpn` §Create a VPN profile
  > You can either create a VPN profile on your own or set up a work account to get a VPN profile
  > from your company. … If it’s for a VPN service you subscribe to for personal use, visit the
  > Microsoft Store to see if there’s an app for that service
- `paloalto-what-is-vpn` §How does a VPN work?
  > The VPN encrypts the user's internet traffic and routes it through a remote server operated by
  > the VPN provider.
- `paloalto-what-is-vpn` §How does a VPN work?
  > That client establishes a secure connection to a VPN gateway managed by the organization.
- Note: Leaves out free services and servers you run yourself; nothing here rules them out.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.facts[12] ("fact-here") — ✅

Text: label: The web requests here | value: HTTP to port 80; HTTPS to port 443

- `rfc-9110` §4.2.1
  > If the port subcomponent is empty or not given, TCP port 80 (the reserved port for WWW services)
  > is the default.
- `rfc-9110` §4.2.2
  > If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP over
  > TLS) is the default.
- Note: Defining standard. RFC 9110 defines HTTP's semantics: the http and https schemes, their default ports and the GET method.
- Note: These are the default ports. HTTPS over QUIC uses UDP 443, the same number.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.facts[13] ("fact-layers") — ✅

Text: label: Layer | value: depends on the VPN: IPsec works at the network layer; TLS-based VPNs higher up

- `nist-sp800-77r1` §Executive Summary
  > IPsec is a network layer security protocol with two main components:
- `nist-sp800-77r1` §8.2
  > Transport layer VPNs are what people usually think of when describing a VPN. … The most common
  > IPsec alternative is the SSL VPN. Although these are still called SSL VPNs, they now use the TLS
  > protocol rather than the older SSL protocol.
- `nist-sp800-77r1` §8.1
  > Data link layer VPN protocols function below the network layer in the TCP/IP model.
- `paloalto-ipsec` §IPsec vs. SSL VPN
  > IPsec VPNs encrypt at the network layer. … SSL VPNs work at the application layer
- Note: NIST puts TLS-based VPNs at the transport layer and Palo Alto at the application layer; both are above the network layer, as the lesson says.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].learn.facts[14] ("fact-get") — ✅

Text: label: A web request | value: GET asks the site for a page; the path after it, here /, says which

- `rfc-9110` §9.3.1
  > The GET method requests transfer of a current selected representation for the target resource.
- `rfc-9112` §3
  > A request-line begins with a method token, followed by a single space (SP), the request-target,
  > and another single space (SP), and ends with the protocol version.
- `rfc-9112` §3.2.1
  > If the target URI's path component is empty, the client MUST send "/" as the path within the
  > origin-form of request-target.
- Note: Defining standard. RFC 9110 defines HTTP's semantics: the http and https schemes, their default ports and the GET method.
- Note: Defining standard. RFC 9112 defines the HTTP/1.1 request line and the form of its target.
- Note: A page here stands for any resource.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 9112's one update, RFC 9931, concerns protocol upgrades and does not touch this.

### units[0].learn.facts[15] ("fact-name") — ✅

Text: label: Stands for | value: virtual private network

- `cisco-what-is-vpn` §What is a virtual private network (VPN)?
  > A virtual private network, or VPN, is an encrypted connection over the Internet from a device to
  > a network.
- `nist-sp800-77r1` §2.3
  > The most common use of IPsec implementations is providing VPN services. A Virtual Private
  > Network (VPN) is a virtual network built on top of existing physical networks that can provide a
  > secure communications mechanism for data and IP information transmitted between networks or
  > between different nodes on the same network.
- Note: Both publishers spell out the name.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].practice[0].options[0] (question "past-the-server") — ✅

Text: text: At the VPN server, and on the way from it to the site. | feedback: Right. The tunnel ends at the VPN server. From there the request goes on as plain HTTP, just as it would without a VPN. | right: True

- `nist-sp800-77r1` §2.4.2
  > the remote access VPN does not provide full protection for data throughout transit. The dashed
  > lines indicate that communications between the gateway and the destination hosts (e.g., servers,
  > laptops, desktops) on the right side of the figure are not protected.
- `rfc-7296` §1.1.3
  > The outer destination address will always be that of the security gateway, while the inner
  > destination address will be the ultimate destination for the packet.
- `rfc-4303` §3.4.4.1
  > The receiver decrypts the ESP Payload Data, Padding, Pad Length, and Next Header … The receiver
  > reconstructs the original IP datagram from:
- `paloalto-vpn-tunnel` §4. Decryption at the VPN server
  > The VPN server receives the encrypted data and uses keys to decrypt it. Once decrypted, the data
  > can continue to its intended destination on the internet.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: This is the answer. The site itself reads the request too, which is plain from the question.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].practice[0].options[1] (question "past-the-server") — ✅

Text: text: Nowhere: the VPN encrypts it all the way. | feedback: Not quite. The VPN encrypts it only as far as the VPN server. HTTPS would encrypt it all the way to the site. | right: False

- `nist-sp800-77r1` §2.4.2
  > the remote access VPN does not provide full protection for data throughout transit. The dashed
  > lines indicate that communications between the gateway and the destination hosts (e.g., servers,
  > laptops, desktops) on the right side of the figure are not protected.
- `paloalto-vpn-tunnel` §2. Establishment of an encrypted tunnel
  > This encryption shields the internet traffic from unauthorized access as it moves through the
  > user's internet connection to the VPN server.
- `rfc-9846` §1
  > Confidentiality: Data sent over the channel after establishment is only visible to the
  > endpoints.
- Note: Defining standard. RFC 9846 defines TLS 1.3, the channel that HTTPS uses, and what that channel guarantees.
- Note: Correctly marked as not the answer.
- Note: Currency: every source cited here was found current on 2026-12-25.

### units[0].practice[0].options[2] (question "past-the-server") — ✅

Text: text: On the café’s Wi-Fi. | feedback: Not quite. On the café’s Wi-Fi it’s inside the tunnel: someone listening sees only that you’re talking to the VPN server. | right: False

- `rfc-4301` §4.1
  > For a tunnel mode SA, there is an "outer" IP header that specifies the IPsec processing source
  > and destination, plus an "inner" IP header that specifies the (apparently) ultimate source and
  > destination for the packet. … If ESP is employed, the protection is afforded only to the
  > tunneled packet, not to the outer header.
- `rfc-7296` §1.1.3
  > The outer destination address will always be that of the security gateway, while the inner
  > destination address will be the ultimate destination for the packet.
- `nist-sp800-77r1` §4.1.1
  > The new IP header lists the endpoints of the ESP tunnel (such as two IPsec gateways) as the
  > source and destination of the packet and contains the entire, now-encrypted, original packet as
  > its payload.
- Note: Defining standard. RFC 4301 defines IPsec itself: its architecture, and tunnel mode with its outer and inner headers.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Correctly marked as not the answer.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 4301 is updated only by RFC 6040 (congestion marking) and RFC 7619 (an optional mode without authentication); neither changes this. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].practice[1].options[0] (question "what-the-cafe-sees") — ✅

Text: text: That you’re talking to the VPN server, but not which sites you reach or what you send. | feedback: Right. The outside header names only your laptop and the VPN server; the rest is encrypted inside. | right: True

- `rfc-7296` §1.1.3
  > The outer destination address will always be that of the security gateway, while the inner
  > destination address will be the ultimate destination for the packet.
- `rfc-4303` §3.1.2
  > In tunnel mode, ESP protects the entire inner IP packet, including the entire inner IP header.
- `nist-sp800-77r1` §4.1.1
  > The new IP header lists the endpoints of the ESP tunnel (such as two IPsec gateways) as the
  > source and destination of the packet and contains the entire, now-encrypted, original packet as
  > its payload.
- Note: Defining standard. RFC 7296 defines IKEv2: its exchanges, its ports, its NAT handling, and the device-to-gateway tunnel with an address the gateway hands out.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: This is the answer. It holds for traffic in the tunnel, and the prompt puts all traffic there.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 7296's six updates cover algorithms, key types, extra key exchanges, address-family notices and renamed fields; none changes this.

### units[0].practice[1].options[1] (question "what-the-cafe-sees") — ✅

Text: text: Nothing at all. | feedback: Not quite. The outside header isn’t encrypted, so they can see that you’re talking to the VPN server. | right: False

- `rfc-4301` §4.1
  > For a tunnel mode SA, there is an "outer" IP header that specifies the IPsec processing source
  > and destination, plus an "inner" IP header that specifies the (apparently) ultimate source and
  > destination for the packet. … If ESP is employed, the protection is afforded only to the
  > tunneled packet, not to the outer header.
- `nist-sp800-77r1` §4.1.1
  > The ICV computation does not include the new IP header. The new IP header lists the endpoints of
  > the ESP tunnel (such as two IPsec gateways) as the source and destination of the packet
- Note: Defining standard. RFC 4301 defines IPsec itself: its architecture, and tunnel mode with its outer and inner headers.
- Note: Correctly marked as not the answer.
- Note: Currency: every source cited here was found current on 2026-12-25. RFC 4301 is updated only by RFC 6040 (congestion marking) and RFC 7619 (an optional mode without authentication); neither changes this.

### units[0].practice[1].options[2] (question "what-the-cafe-sees") — ✅

Text: text: Everything, just as without a VPN. | feedback: Not quite. Inside the tunnel, where your packets go and what they say are encrypted. | right: False

- `rfc-4303` §3.1.2
  > In tunnel mode, ESP protects the entire inner IP packet, including the entire inner IP header.
- `nist-sp800-77r1` §4.1.1
  > encrypting the original IP header conceals the nature of the communications, such as the actual
  > source or destination of the packet, protocol, and ports used that would indicate which
  > application is likely being used.
- `paloalto-ipsec` §IPsec Tunnel Mode
  > Tunnel Mode encapsulates the entire IP packet, including its header, within a new packet with a
  > new header.
- Note: Defining standard. RFC 4303 defines ESP: its services, its packet layout in tunnel mode and how a receiver decrypts and rebuilds the packet.
- Note: Correctly marked as not the answer.
- Note: Currency: every source cited here was found current on 2026-12-25.

## Traced and unbacked items

- `title` — ✅
- `units[0].name` — ✅
- `backing (the lesson's subtitle and summary)` — ✅
- `units[0].backing (the unit's full name and purpose)` — ✅
- `units[0].scene.backing (the scene)` — ✅
- `units[0].overview.hookBacking (the Overview hook)` — ✅
- `units[0].overview.backing (the Overview description)` — ✅
- `units[0].overview.facts[0] (Overview fact "Does")` — ✅
- `units[0].overview.facts[1] (Overview fact "Protects")` — ✅
- `units[0].overview.facts[2] (Overview fact "The network you’re on sees")` — ⚠️ "only" is not in the one part it traces to. fact-outer says just what the outside header holds and that it is not encrypted; that the network sees nothing more is stated in lead-1, which the Traces line leaves out. The statement is true (lead-1 passes).
- `units[0].overview.facts[3] (Overview fact "Kinds include")` — ✅
- `units[0].overview.facts[4] (Overview fact "One way to build it")` — ✅
- `units[0].steps[0] (step "plain-cafe")` — ✅
- `units[0].steps[0].facts[0] (step "plain-cafe", fact "Your request")` — ✅
- `units[0].steps[0].facts[1] (step "plain-cafe", fact "Someone on the café’s Wi-Fi")` — ✅
- `units[0].steps[0].facts[2] (step "plain-cafe", fact "On Wi-Fi you don’t run")` — ✅
- `units[0].steps[0].events[0] (event "s1-get")` — ✅
- `units[0].steps[0].events[1] (event "s1-row")` — ✅
- `units[0].steps[0].events[2] (event "s1-page")` — ✅
- `units[0].steps[1] (step "ike")` — ✅
- `units[0].steps[1].facts[0] (step "ike", fact "IKE")` — ✅
- `units[0].steps[1].facts[1] (step "ike", fact "Someone listening")` — ✅
- `units[0].steps[1].facts[2] (step "ike", fact "Your address on the VPN’s side")` — ✅
- `units[0].steps[1].facts[3] (step "ike", fact "Ports")` — ✅
- `units[0].steps[1].events[0] (event "s2-init")` — ✅
- `units[0].steps[1].events[1] (event "s2-init-back")` — ⚠️ "Both find a NAT" says that each end detects the NAT. The Learn parts say only that a NAT is found, not by whom. The statement agrees with RFC 7296 §2.23, but no traced part says it.
- `units[0].steps[1].events[2] (event "s2-auth")` — ⚠️ The laptop "asks for an address", and its message holds "a request for an address". The Learn parts say only that the VPN server gives one in IKE_AUTH, not that the laptop asks. The statement agrees with RFC 7296 §2.19, but no traced part says it.
- `units[0].steps[1].events[3] (event "s2-auth-back")` — ✅
- `units[0].steps[2] (step "esp")` — ✅
- `units[0].steps[2].facts[0] (step "esp", fact "Outside")` — ✅
- `units[0].steps[2].facts[1] (step "esp", fact "Inside, encrypted")` — ✅
- `units[0].steps[2].facts[2] (step "esp", fact "Someone on the café’s Wi-Fi")` — ✅
- `units[0].steps[2].facts[3] (step "esp", fact "It travels")` — ✅
- `units[0].steps[2].events[0] (event "s3-esp")` — ✅
- `units[0].steps[2].events[1] (event "s3-row")` — ✅
- `units[0].steps[3] (step "out-of-the-tunnel")` — ✅
- `units[0].steps[3].facts[0] (step "out-of-the-tunnel", fact "The VPN server")` — ✅
- `units[0].steps[3].facts[1] (step "out-of-the-tunnel", fact "From there to the site")` — ✅
- `units[0].steps[3].facts[2] (step "out-of-the-tunnel", fact "The site sees you as")` — ✅
- `units[0].steps[3].facts[3] (step "out-of-the-tunnel", fact "The page")` — ✅
- `units[0].steps[3].events[0] (event "s4-server")` — ✅
- `units[0].steps[3].events[1] (event "s4-get")` — ✅
- `units[0].steps[3].events[2] (event "s4-after")` — ✅
- `units[0].steps[3].events[3] (event "s4-page")` — ✅
- `units[0].steps[3].events[4] (event "s4-esp")` — ✅
- `units[0].steps[4] (step "https-matters")` — ✅
- `units[0].steps[4].facts[0] (step "https-matters", fact "With HTTPS")` — ✅
- `units[0].steps[4].facts[1] (step "https-matters", fact "The VPN server sees")` — ✅
- `units[0].steps[4].facts[2] (step "https-matters", fact "The VPN protects")` — ✅
- `units[0].steps[4].facts[3] (step "https-matters", fact "HTTPS protects")` — ✅
- `units[0].steps[4].events[0] (event "s5-esp")` — ✅
- `units[0].steps[4].events[1] (event "s5-server")` — ✅
- `units[0].steps[4].events[2] (event "s5-https")` — ✅
- `units[0].steps[4].events[3] (event "s5-after")` — ✅
- `units[0].steps[4].events[4] (event "s5-https-back")` — ✅
- `units[0].steps[4].events[5] (event "s5-esp-back")` — ✅
- `units[0].practice[0].prompt (question "past-the-server")` — ✅
- `units[0].practice[1].prompt (question "what-the-cafe-sees")` — ✅

There are no example or analogy items on the sheet. The addresses in the events are RFC 5737 and RFC 1918 example addresses, and example.net is an example name.

## Sources

- `cisco-what-is-vpn`: Page live on the publisher's own site; describes a current product or practice. Checked 2026-12-25.
- `cisco-wifi-security`: Page live on the publisher's own site; describes a current product or practice. Checked 2026-12-25.
- `google-chrome-secure`: Page live on the publisher's own site; describes a current product or practice. Checked 2026-12-25.
- `google-cloud-vpn`: Page live, last updated 2026-12-10. Checked 2026-12-25.
- `microsoft-azure-network-best-practices`: Page live on the publisher's own site; describes a current product or practice. Checked 2026-12-25.
- `microsoft-azure-vpn-p2s`: Page live on the publisher's own site; describes a current product or practice. Checked 2026-12-25.
- `microsoft-edge-https-first`: Page live on the publisher's own site; describes a current product or practice. Checked 2026-12-25.
- `microsoft-ms-sstp`: Page live, last updated 2024-10-30; part of the current open specifications. Checked 2026-12-25.
- `microsoft-windows-vpn`: Page live on the publisher's own site; describes a current product or practice. Checked 2026-12-25.
- `nist-sp800-123`: NIST CSRC page: final, July 2008; no withdrawal or newer revision shown. Checked 2026-12-25.
- `nist-sp800-77r1`: NIST CSRC page: final, June 2020, replaces the 2005 edition; no withdrawal or newer revision shown. Checked 2026-12-25.
- `paloalto-ipsec`: Page live on the publisher's own site; describes a current product or practice. Checked 2026-12-25.
- `paloalto-vpn-tunnel`: Page live on the publisher's own site; describes a current product or practice. Checked 2026-12-25.
- `paloalto-what-is-vpn`: Page live on the publisher's own site; describes a current product or practice. Checked 2026-12-25.
- `rfc-3948`: RFC Editor record: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-4301`: RFC Editor record: not obsoleted; updated by RFC 6040 and RFC 7619, abstracts read, no effect on the claims. Checked 2026-12-25.
- `rfc-4303`: RFC Editor record: not obsoleted, not updated. Checked 2026-12-25.
- `rfc-7296`: RFC Editor record: Internet Standard, not obsoleted; updated by RFC 7427, 7670, 8247, 8983, 9370 and 9827, abstracts read, no effect on the claims. Checked 2026-12-25.
- `rfc-9110`: RFC Editor record: Internet Standard, not obsoleted, not updated. Checked 2026-12-25.
- `rfc-9112`: RFC Editor record: Internet Standard, not obsoleted; updated by RFC 9931, abstract read, no effect on the claims. Checked 2026-12-25.
- `rfc-9846`: RFC Editor record: July 2026, not obsoleted, not updated; it replaces RFC 8446. Checked 2026-12-25.

## Limit overrides

None.
