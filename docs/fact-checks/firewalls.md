```json fact-check
{
  "slug": "firewalls",
  "hash": "d5fe58432ebc760cdd034c44c90c53ef36b9e0caa92b6e19d24393b793009d86",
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
    "units[0].overview.facts[0] (Overview fact \"Works with\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Reads rules\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Recommended default\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Remembers\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"Common types\")": "✅",
    "units[0].steps[0] (step \"rule-evaluation\")": "✅",
    "units[0].steps[0].facts[0] (step \"rule-evaluation\", fact \"Connection\")": "✅",
    "units[0].steps[0].facts[1] (step \"rule-evaluation\", fact \"Rule 1\")": "✅",
    "units[0].steps[0].facts[2] (step \"rule-evaluation\", fact \"Result\")": "✅",
    "units[0].steps[0].facts[3] (step \"rule-evaluation\", fact \"Rules read\")": "✅",
    "units[0].steps[0].events[0] (event \"visit-website\")": "✅",
    "units[0].steps[0].events[1] (event \"visit-website-conn\")": "✅",
    "units[0].steps[1] (step \"first-match\")": "✅",
    "units[0].steps[1].facts[0] (step \"first-match\", fact \"Connection\")": "✅",
    "units[0].steps[1].facts[1] (step \"first-match\", fact \"Rule 1\")": "✅",
    "units[0].steps[1].facts[2] (step \"first-match\", fact \"Rule 2\")": "✅",
    "units[0].steps[1].facts[3] (step \"first-match\", fact \"Result\")": "✅",
    "units[0].steps[1].events[0] (event \"visit-login\")": "✅",
    "units[0].steps[2] (step \"source-filtering\")": "✅",
    "units[0].steps[2].facts[0] (step \"source-filtering\", fact \"Connection\")": "✅",
    "units[0].steps[2].facts[1] (step \"source-filtering\", fact \"Rule 2\")": "✅",
    "units[0].steps[2].facts[2] (step \"source-filtering\", fact \"Result\")": "✅",
    "units[0].steps[2].events[0] (event \"admin-login\")": "✅",
    "units[0].steps[2].events[1] (event \"admin-login-conn\")": "✅",
    "units[0].steps[3] (step \"default-deny\")": "✅",
    "units[0].steps[3].facts[0] (step \"default-deny\", fact \"Connection\")": "✅",
    "units[0].steps[3].facts[1] (step \"default-deny\", fact \"Rules that fit\")": "✅",
    "units[0].steps[3].facts[2] (step \"default-deny\", fact \"Result\")": "✅",
    "units[0].steps[3].events[0] (event \"visit-telnet\")": "✅",
    "units[0].steps[4] (step \"stateful\")": "✅",
    "units[0].steps[4].facts[0] (step \"stateful\", fact \"Reply\")": "✅",
    "units[0].steps[4].facts[1] (step \"stateful\", fact \"Why it passes\")": "✅",
    "units[0].steps[4].facts[2] (step \"stateful\", fact \"Rules read\")": "✅",
    "units[0].steps[4].events[0] (event \"reply-website\")": "✅",
    "units[0].steps[5] (step \"shadowing\")": "✅",
    "units[0].steps[5].facts[0] (step \"shadowing\", fact \"Change\")": "✅",
    "units[0].steps[5].facts[1] (step \"shadowing\", fact \"Connection\")": "✅",
    "units[0].steps[5].facts[2] (step \"shadowing\", fact \"Result\")": "✅",
    "units[0].steps[5].facts[3] (step \"shadowing\", fact \"Never read\")": "✅",
    "units[0].steps[5].events[0] (event \"move-catch-all-rules\")": "✅",
    "units[0].steps[5].events[1] (event \"move-catch-all-conns\")": "✅",
    "units[0].steps[5].events[2] (event \"move-catch-all\")": "✅",
    "units[0].steps[5].events[3] (event \"visit-website-again\")": "✅",
    "units[0].steps[0].deep[0] (step \"rule-evaluation\", Go deeper)": "✅",
    "units[0].steps[0].deep[1] (step \"rule-evaluation\", Go deeper)": "⚠️",
    "units[0].steps[0].deep[2] (step \"rule-evaluation\", Go deeper)": "✅",
    "units[0].steps[0].deep[3] (step \"rule-evaluation\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"first-match\", Go deeper)": "✅",
    "units[0].steps[1].deep[1] (step \"first-match\", Go deeper)": "✅",
    "units[0].steps[1].deep[2] (step \"first-match\", Go deeper)": "✅",
    "units[0].steps[1].deep[3] (step \"first-match\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"source-filtering\", Go deeper)": "✅",
    "units[0].steps[2].deep[1] (step \"source-filtering\", Go deeper)": "✅",
    "units[0].steps[2].deep[2] (step \"source-filtering\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"default-deny\", Go deeper)": "✅",
    "units[0].steps[3].deep[1] (step \"default-deny\", Go deeper)": "✅",
    "units[0].steps[3].deep[2] (step \"default-deny\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"stateful\", Go deeper)": "✅",
    "units[0].steps[4].deep[1] (step \"stateful\", Go deeper)": "✅",
    "units[0].steps[4].deep[2] (step \"stateful\", Go deeper)": "✅",
    "units[0].steps[5].deep[0] (step \"shadowing\", Go deeper)": "✅",
    "units[0].steps[5].deep[1] (step \"shadowing\", Go deeper)": "✅",
    "units[0].steps[5].deep[2] (step \"shadowing\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-firewall\")": "✅",
    "units[0].learn.terms[1] (\"term-rule\")": "✅",
    "units[0].learn.terms[2] (\"term-port\")": "✅",
    "units[0].learn.terms[3] (\"term-source\")": "✅",
    "units[0].learn.terms[4] (\"term-first-match\")": "✅",
    "units[0].learn.terms[5] (\"term-default-deny\")": "✅",
    "units[0].learn.terms[6] (\"term-stateful\")": "✅",
    "units[0].learn.terms[7] (\"term-shadowed\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-acl\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-types\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-where\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-reads\")": "✅",
    "units[0].learn.facts[1] (\"fact-order\")": "✅",
    "units[0].learn.facts[2] (\"fact-default\")": "✅",
    "units[0].learn.facts[3] (\"fact-stateful\")": "✅",
    "units[0].learn.facts[4] (\"fact-acl\")": "✅",
    "units[0].learn.facts[5] (\"fact-ports\")": "✅",
    "units[0].learn.facts[6] (\"fact-logins\")": "✅",
    "units[0].learn.facts[7] (\"fact-catch-all\")": "✅",
    "units[0].practice[0].options[0] (question \"port-8080\")": "✅",
    "units[0].practice[0].options[1] (question \"port-8080\")": "✅",
    "units[0].practice[0].options[2] (question \"port-8080\")": "✅",
    "units[0].practice[1].options[0] (question \"two-rules\")": "✅",
    "units[0].practice[1].options[1] (question \"two-rules\")": "✅",
    "units[0].practice[1].options[2] (question \"two-rules\")": "✅",
    "units[0].practice[2].options[0] (question \"why-reply\")": "✅",
    "units[0].practice[2].options[1] (question \"why-reply\")": "✅",
    "units[0].practice[2].options[2] (question \"why-reply\")": "✅",
    "units[0].practice[0].prompt (question \"port-8080\")": "✅",
    "units[0].practice[1].prompt (question \"two-rules\")": "✅",
    "units[0].practice[2].prompt (question \"why-reply\")": "✅"
  },
  "sources": [
    {
      "id": "cisco-asa-access-rules",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisco-asa-connections",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisco-firewall",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisco-fmc-access-rules",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisco-ngfw",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-firewall",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-ssh",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "google-cloud-firewall-insights",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-ports",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-firewall-rule-sets",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-network-best-practices",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-nsg",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-windows-firewall",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-windows-firewall-rules",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "nist-ir-7966",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "nist-sp800-123",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "nist-sp800-41r1",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-firewall",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-firewall-rules",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-firewall-types",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-ngfw",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-rulebase-best-practices",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-security-rules",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "paloalto-stateful-firewall",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-1918",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-3022",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4251",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4632",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-791",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9110",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9293",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 191,
    "digest": "9b04939ebb7bf50e826fc1d0b9a69c7c3cac79b9432f0518a364ae54632cefcf",
    "files": {
      "paloalto-firewall-types": "9360392176c519e0855a877e49a206440044cc8b72d952ed1da5e76cf1600ff3",
      "microsoft-azure-firewall-rule-sets": "3be31c4ba6acf2e362fcfb1eb00338f6e8f66bf9799fce63e27c9193b120a32a",
      "cloudflare-firewall": "4612c1b4ee259fd72654d22a0c3fe4345e77c71722c7413ea7f5c649815bb1e5",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "nist-sp800-41r1": "3e8d6457bc4c7af73b417e71003f13c1ce1a3b38be3ab1eea9c4ad143f0cdfc6",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a",
      "iana-ports": "7bc8490f009edb82b7bc40610cadcc5ad655f68882d27cfc1b8905de479ac4a8",
      "rfc-1918": "56c43465298772bc4d899923f1785b7b7bf8dd2c9f2f9a53422800ddc5cf9337",
      "rfc-3022": "c57fe60c46eff630d4d82eece5bf624ba3ac80f16711e7acdb44a28e01331d86",
      "rfc-4251": "23a5052796d29edc2f0ff4f5be557df244544d129cfc26ed51971a6485eff4ef",
      "paloalto-firewall-rules": "51554e0f71bd9e71c851ca538d28b321d3b80b56e1aaa1269775be860cd73a8f",
      "cisco-asa-access-rules": "8b36914d110dacb43e23b9f5b76eccc1001a10b8de812416dc36af25c4b242fd",
      "cisco-fmc-access-rules": "86b21a423ab2f4d67124b3ec7472ea4374e696572964eead4a116760567ca77d",
      "microsoft-azure-nsg": "cab6bb119270f73fde920b1c7271b20ad190bb1855b4df3a2694f05c2255f52c",
      "microsoft-windows-firewall-rules": "c9009d1abb73bc872ac1ccb6e414032691f599e15842a37b5896a5289d332a95",
      "paloalto-security-rules": "4ccc3ed59d127ec4758a934b3882c87bf304cb7cf5bb81e9603036e63f723f9f",
      "rfc-4632": "13694a39f586eb2054407780edccdf7c39332e57f067c8008bba4326bfc24fa9",
      "microsoft-windows-firewall": "859dfbe63c98c04cc3012ecc93e38df34859b1f4c5400126a53749403aba3527",
      "microsoft-azure-network-best-practices": "97aa0ce96f74c2d4863922cb0190a9cc9276e7b60d9c7d52745632a21734174e",
      "nist-sp800-123": "742981fb54b065581f1c70d39b44c06b997775234e7d29c9f41f829acdf6ef89",
      "paloalto-rulebase-best-practices": "0c43ac3e1fe8e0c90aa16bae508f38027f471f54fae67da3c1be4b5201c32224",
      "cisco-asa-connections": "4c0be3ad5b8343ae9a277e65525112b9d2410b7d47aa840e426d661e6a7ca5eb",
      "paloalto-stateful-firewall": "d017d95de3d792ce15656193c13b31381aace7fe080c255962c5778a7601dc04",
      "cisco-firewall": "d60e347369be69004880663fc935fbf804da8b4cbc1562ccd5f7bfc2bcd7205a",
      "cisco-ngfw": "8b2d1dbe7a79f6c2955fa80bcc7ed28b6a8f9adc44cee3ea5e87d0e0e3073f92",
      "google-cloud-firewall-insights": "10eba19757d71c9c494374f892de49947805beb5ef4253690dead2dae84fc456",
      "paloalto-firewall": "163f2135d65b29be421c88fb23c1e2a9835c840bc82adf76cb29293e801c81e6",
      "paloalto-ngfw": "0552f0ecafde2da1cd44ed575fd53bc7cc5272a451f508ec783a6f425ad16c7f",
      "nist-ir-7966": "f6e53e3eb033f995488ec71ee0c025044e03d5ce3c8dbee36e69e186174e8e64",
      "cloudflare-ssh": "bf56ea9423466926c56c33fdde8fd8f9d4f7c8a570d2f1742cea113ac28a21d5"
    }
  },
  "items": {
    "title": "2d80989401f06fa65fb75057b6fdee1c0de22e0304a20d677be2ffdf67cab506",
    "units[0].name": "82cba0c9ef0554e1d88c23d2c285048f9441e970e5a18566a739ebae82e7ea0c",
    "units[0].osi": "46e9048a065ca2f40891fc7473c994a0425aa4a0cd58c0bb51dac2ef4d84ba71",
    "backing (the lesson's subtitle and summary)": "2bee0bd0efd20dac894770651ab102fe22c984c76a807c6898775f0892dc6e45",
    "units[0].backing (the unit's full name and purpose)": "60c5023a83933270ce137c0ca3b16160a5732463f79f17da4f071bbc7ed09463",
    "units[0].scene.backing (the scene)": "b272a1c2ba1154ee6ea750a97110603a4d6a2600a3d71bdf08071680fd5dc95d",
    "units[0].overview.hookBacking (the Overview hook)": "e2d2a31ea7706258cff3b72b96fc8cfc1eab7e47c601e64323735443b33470ca",
    "units[0].overview.backing (the Overview description)": "d7fd4200ced34596c4e54ad6d285ae810b7d574e9f43cfa008d8a25917961a21",
    "units[0].overview.facts[0] (Overview fact \"Works with\")": "36b9e447f3deba3d1ddb07fb234ace99ca24182a3a90802c92778bafd99635ab",
    "units[0].overview.facts[1] (Overview fact \"Reads rules\")": "37d47acf08ff5f69294b4f27d23465f8caf62f481cc01cafe332b38e62353717",
    "units[0].overview.facts[2] (Overview fact \"Recommended default\")": "43b1e6579aeff204577e3fdaa7636900c470ac8de7e0dde9be68d9b3ad2a26eb",
    "units[0].overview.facts[3] (Overview fact \"Remembers\")": "727f05511df461f8ebc3ec21bc7f999ef4361ff5eb20346dd6eabf999e06940e",
    "units[0].overview.facts[4] (Overview fact \"Common types\")": "75330c326015cd2e1238930901e65e7762ad7dd00195279b747852de84dec44a",
    "units[0].steps[0] (step \"rule-evaluation\")": "a4295fb87fa5de0dd520babab52af15399747f730debb8670b4d458c7e4f9c8b",
    "units[0].steps[0].facts[0] (step \"rule-evaluation\", fact \"Connection\")": "21ccb098368f583efe5ac62b315e0f6e562f2333b8293db9b483166dc009df76",
    "units[0].steps[0].facts[1] (step \"rule-evaluation\", fact \"Rule 1\")": "f80b17bbdb4caa5d1ac75ea426bdf41cdf82b641aa83bfc62c57b22a3656685f",
    "units[0].steps[0].facts[2] (step \"rule-evaluation\", fact \"Result\")": "aeb5280500386976a1b39b309a22af6837581dab2869190def93dc74538dc485",
    "units[0].steps[0].facts[3] (step \"rule-evaluation\", fact \"Rules read\")": "d2e3c0995f28b8a56fddef12c719071e1e38c9b79964743abc385b89d65766ca",
    "units[0].steps[0].events[0] (event \"visit-website\")": "4b48a06e898e1d837689f1e7b3e0a14f07775c48e501386c29e1f6201a1e5ff6",
    "units[0].steps[0].events[1] (event \"visit-website-conn\")": "d21d03466eb770d74d4bd9f79ff86e1aedf0d08f1da900606d803986256a7e96",
    "units[0].steps[1] (step \"first-match\")": "07ecb7d2d1959dd4646942a00dba345df0b385f30f5c9489fe019726b4ed4ca8",
    "units[0].steps[1].facts[0] (step \"first-match\", fact \"Connection\")": "f0ffaf33758ae8b225b52bf0c2bfcd3342025a43fca85fecfafe9f8744af723e",
    "units[0].steps[1].facts[1] (step \"first-match\", fact \"Rule 1\")": "13bd4f8012e2a25afa71057bb67c838101ed31cba7e129892ba3f8a0b4364757",
    "units[0].steps[1].facts[2] (step \"first-match\", fact \"Rule 2\")": "d36041ecb76eec5cc6940a39aebdd2b087181573165fcfc5a3212c8a43421743",
    "units[0].steps[1].facts[3] (step \"first-match\", fact \"Result\")": "23e5459437f35502cabcfdb298533e37d6d4b1878547e59fa0ae330272d82d15",
    "units[0].steps[1].events[0] (event \"visit-login\")": "b7eb08e23adb9ec482620b2a8298f73df9c5159510a34432222b71ef41bf9ab8",
    "units[0].steps[2] (step \"source-filtering\")": "c16396b5ae577dab8ead29332c197b8b1bd24d5a8aa6c421025783d890817a3d",
    "units[0].steps[2].facts[0] (step \"source-filtering\", fact \"Connection\")": "8f5133a19df545b3b8fd10af61e4cadccbe1cc2ac042c8cd111e087463b05ade",
    "units[0].steps[2].facts[1] (step \"source-filtering\", fact \"Rule 2\")": "327ae18eb4ee7975f6778c860530222b3de39d483ac0b5d4eacda01d8e9bd46f",
    "units[0].steps[2].facts[2] (step \"source-filtering\", fact \"Result\")": "8347ac4142e4d5c0a2a30e2d796b36a47309a1a3b62bc9e6f018cdaa38b66ee5",
    "units[0].steps[2].events[0] (event \"admin-login\")": "debeea664eeab79fd2a2dd79d0f75f429c6fd1b3f46562edccd390ba10b39ab4",
    "units[0].steps[2].events[1] (event \"admin-login-conn\")": "2764541388f2713904b6e84bd6aa53fb305f79bb06488bbddb1b6b44b682e3c4",
    "units[0].steps[3] (step \"default-deny\")": "5f18db25b3738b4f25d3677366bb1847a592daead96ebdcdf41d966ac544011e",
    "units[0].steps[3].facts[0] (step \"default-deny\", fact \"Connection\")": "f967dfd44ff5bbe622866f9bf3e44314be200984c7771063efb1d9db404f86a6",
    "units[0].steps[3].facts[1] (step \"default-deny\", fact \"Rules that fit\")": "ad84272b3baf4a226d61ddc6b2ed11488b80ea3833b2e69e42077382aec2d6c3",
    "units[0].steps[3].facts[2] (step \"default-deny\", fact \"Result\")": "23e5459437f35502cabcfdb298533e37d6d4b1878547e59fa0ae330272d82d15",
    "units[0].steps[3].events[0] (event \"visit-telnet\")": "e99feff77b99faaa791b75a47d24f574143b1f52cfbb6a9198e2326a285cc1f1",
    "units[0].steps[4] (step \"stateful\")": "725e013c1fec92d4cf1f6775603fe803a12dd323f89dcb935e26ff842c787714",
    "units[0].steps[4].facts[0] (step \"stateful\", fact \"Reply\")": "91e710c67456efa632f203254cb7e72d1322df3bccaffd76499b26520796f1cd",
    "units[0].steps[4].facts[1] (step \"stateful\", fact \"Why it passes\")": "d2fa051e65ab5e9b88f122e387dbc93750bd107c2c8725556e755cb8fa6e608c",
    "units[0].steps[4].facts[2] (step \"stateful\", fact \"Rules read\")": "ef183bef9f9864c132a742b56505f07ac8fa9eb19d0a1b751a8524b6c144d67e",
    "units[0].steps[4].events[0] (event \"reply-website\")": "aa2b3d49b5aac522830e45eccd9e447f5f638f863fb4cdf604bc58c82a54bc95",
    "units[0].steps[5] (step \"shadowing\")": "78d94ba827c656774734f6be5d87421aeb608a5a56afed183eb33208d6e0b55e",
    "units[0].steps[5].facts[0] (step \"shadowing\", fact \"Change\")": "e6b3207e097cda0323e68ecf45474e73facf8809aba4da628b6a5ba83202ad7b",
    "units[0].steps[5].facts[1] (step \"shadowing\", fact \"Connection\")": "21ccb098368f583efe5ac62b315e0f6e562f2333b8293db9b483166dc009df76",
    "units[0].steps[5].facts[2] (step \"shadowing\", fact \"Result\")": "6eec74c5d85e1465eb8d8c64484d01a1f6164dbac1c887adc9dcec9a534a4dd5",
    "units[0].steps[5].facts[3] (step \"shadowing\", fact \"Never read\")": "9dd41bfce7008ab90be8eac929fbed895a26469dbee0373081cce902738dc8d6",
    "units[0].steps[5].events[0] (event \"move-catch-all-rules\")": "111ac2b567676997b422846ff90c0cb7e9f2a6a30fdd98a9f836d46deecb04fa",
    "units[0].steps[5].events[1] (event \"move-catch-all-conns\")": "a3ae09079605af81086f40df08e5fc5ee67ba52f71dcaed2d4910effd1e98e8f",
    "units[0].steps[5].events[2] (event \"move-catch-all\")": "333bdaa67c18885a59a37b49698144386fa1aa1c269243d931854b55fe01f54a",
    "units[0].steps[5].events[3] (event \"visit-website-again\")": "5bbff37463561078ad8fc27df38beb1cbbc5cf7edb374d6d562373f58ef9f258",
    "units[0].steps[0].deep[0] (step \"rule-evaluation\", Go deeper)": "6f6089cf95eb7b8afb55d82fc340af0bac9da9f2da3e86d11bb5b23eeef2167a",
    "units[0].steps[0].deep[1] (step \"rule-evaluation\", Go deeper)": "d60f082f1352609d8526ecef61019d8e65ad55b527a8eb8169799c094192ec9a",
    "units[0].steps[0].deep[2] (step \"rule-evaluation\", Go deeper)": "ba573b1f007385c834fee00c91e6f4b1d7636da4d4df08113d0a2596d95608d6",
    "units[0].steps[0].deep[3] (step \"rule-evaluation\", Go deeper)": "6e7e2a30812178596efacefe112459d01484561b52cfda7221888e4e4a5e267d",
    "units[0].steps[1].deep[0] (step \"first-match\", Go deeper)": "c552b3c12a623567c292e1018f4f6a53270dcf9cd278660245fbceccd01f6b79",
    "units[0].steps[1].deep[1] (step \"first-match\", Go deeper)": "bbf026863acc9ba025daa48dabc7b7a87541382ca40d8cad6ea64bb963814a1b",
    "units[0].steps[1].deep[2] (step \"first-match\", Go deeper)": "e63cf1a107c303c939ec51218d37e7321bbdb063171eee04ce1b253ea3e35325",
    "units[0].steps[1].deep[3] (step \"first-match\", Go deeper)": "b34f208785edc28900b3eadd67638a9062264538c92da5cff745b64f540e0a03",
    "units[0].steps[2].deep[0] (step \"source-filtering\", Go deeper)": "05c2a9021057a47a23178396eb84d3971058184afd61a062348d1e218409dc1b",
    "units[0].steps[2].deep[1] (step \"source-filtering\", Go deeper)": "cb4b170d595df7787b6c84b8b030fdef2b6a68fd92e0dfea99e7d3b4d5353d45",
    "units[0].steps[2].deep[2] (step \"source-filtering\", Go deeper)": "619777badb7efdb1fea56d4f9723d24d19dad179ecf7c1a5d4a34ad54e279b58",
    "units[0].steps[3].deep[0] (step \"default-deny\", Go deeper)": "6af81ef9735d2aba0f9d132a119583bfbfe90e9975910b8e5a7097a566555601",
    "units[0].steps[3].deep[1] (step \"default-deny\", Go deeper)": "fdc705d506fe4d3ffbdd316aac913e25f0217f014b0739e024cf8589dc39dfce",
    "units[0].steps[3].deep[2] (step \"default-deny\", Go deeper)": "42f2620f1ebb89d5e065a329d3fc1ee7e1788ea32ad5ae9fce03d17ca58f101e",
    "units[0].steps[4].deep[0] (step \"stateful\", Go deeper)": "fc5fbb08c10d7497578daae37f784fab348f8ff5a60e223e91220bfcfab6aa46",
    "units[0].steps[4].deep[1] (step \"stateful\", Go deeper)": "d924d2ea910a4b04ee833e17be75fddfeee74dbf86dc1d671e3192874c0fc0d7",
    "units[0].steps[4].deep[2] (step \"stateful\", Go deeper)": "3094a2aeaf123467519b38518789750010e44d482cd21cc9b379079b5ff284c6",
    "units[0].steps[5].deep[0] (step \"shadowing\", Go deeper)": "fea86ab1fd39dad3bfadf1acaf3bc0a8574ad604c2703ea22bf92790c9b10224",
    "units[0].steps[5].deep[1] (step \"shadowing\", Go deeper)": "bba56f70ce17a46e2dc3d3634202c0b2ba40ed017a26743592d2a3431f1d6292",
    "units[0].steps[5].deep[2] (step \"shadowing\", Go deeper)": "eca4c62427a0e3eab99dcb593755d5b2db6487305d331efc189f4677351ada34",
    "units[0].learn.lead[0] (\"lead-1\")": "f1db8dd08caefb626d84ed481b84b704cd4f0123db985dbf423eb6528bf7aab2",
    "units[0].learn.terms[0] (\"term-firewall\")": "7ac46f99d6a082741eec7f9207a5c85242881f0684a77b308b2c36bd24a9f9ed",
    "units[0].learn.terms[1] (\"term-rule\")": "e30bc2fe83d751fd209c65ce6784c30fa572af6730ae05e36ff0f9f099bc243b",
    "units[0].learn.terms[2] (\"term-port\")": "159452340bd0094090c8ae1487ac21e0e5f72cf8b0b90d06b80bab45fbbda87e",
    "units[0].learn.terms[3] (\"term-source\")": "c5de12cb377d439a8f052787434da897df006419eb4a5086eb7d7f1a181c1662",
    "units[0].learn.terms[4] (\"term-first-match\")": "aa989fe88ff653017c09cd3db772035fbf88bd39a0c638e98cf4152fece58529",
    "units[0].learn.terms[5] (\"term-default-deny\")": "6165f7bba0a0452bb3feb60170e74f8d043d078fc773f9fe61409ad5f938650e",
    "units[0].learn.terms[6] (\"term-stateful\")": "3f56a07d5e397dc792e8bb899518d573e3ebe710759835682a3d8c3c749dd910",
    "units[0].learn.terms[7] (\"term-shadowed\")": "08052e576bd7d85c06f3b28becd6dcb2710118773662b49be26e78f019034d2c",
    "units[0].learn.pattern (\"pattern\")": "7f85935a43bc2526cd775b3ee84a28f22fab72b42011cd137eea585acde3a41b",
    "units[0].learn.why[0] (\"why-1\")": "3b5f914304825c77ba1c7dca37e17b906642f60077b589c1fbdfcff53768a434",
    "units[0].learn.why[1] (\"why-2\")": "2b0155430c4027c4081bb31776f7de8c15c9839a9e6cafb3820f47258fcc23a5",
    "units[0].learn.deep[0] (\"deep-acl\", Learn's Go deeper)": "75960320c7c9656fac09c16dc003d827929332db3816e3e377e79e165a7d68d7",
    "units[0].learn.deep[1] (\"deep-types\", Learn's Go deeper)": "c2064e114e9c9768c913d279445d4d7b1f8658fe179e06eadd99f02c2a95e3ed",
    "units[0].learn.deep[2] (\"deep-where\", Learn's Go deeper)": "c8c5c66ceacf71a4fe99919c985a60720b2d9d2b53c70a1553261495194880f1",
    "units[0].learn.facts[0] (\"fact-reads\")": "7d572c83f2ba5359ca145bb5ef1c5cebc31b86562ae0fe7f072e11e3f68b7ba0",
    "units[0].learn.facts[1] (\"fact-order\")": "2ae570801ba2195a612292b1185287aed7b172a86436c87f57dfdae2b82b96c8",
    "units[0].learn.facts[2] (\"fact-default\")": "27eefd2339d6b4d3bb549213aba6db8f955a12b308818d753521fe232483f5db",
    "units[0].learn.facts[3] (\"fact-stateful\")": "51947ea8d9b303ddca1a56a6729e46fc567272e86f9d8c6a1fac35134b6c01fc",
    "units[0].learn.facts[4] (\"fact-acl\")": "d60efeac42b13f21ff04e5f1185e2c6beea6c47e54257131218eb8698eb52448",
    "units[0].learn.facts[5] (\"fact-ports\")": "730806e6de3b426e06a53c6c91cd58b31005d1802f104fa5785e546aaef0ed2b",
    "units[0].learn.facts[6] (\"fact-logins\")": "6aa30a73b42bc24d58931a3623863c1f86363f22db42265736310de3e746de12",
    "units[0].learn.facts[7] (\"fact-catch-all\")": "7458bb12c085d219d2f835511fe8b3eede6208cf8858a4256a16a43f66f6bdc8",
    "units[0].practice[0].options[0] (question \"port-8080\")": "054d141f4f0b585bae2ac32f35bead80d96a6e7d49dc1f6c9adcad83ce0dc4c1",
    "units[0].practice[0].options[1] (question \"port-8080\")": "deecc0b7a8427d4707917eaab3939455a6f1ccbc8b03aa550d02ef7f395a7416",
    "units[0].practice[0].options[2] (question \"port-8080\")": "e68e7bdf4fbcddfd9c786fbaac7cd8cc9861c907e6bf577d29ce9d28bfff76f7",
    "units[0].practice[1].options[0] (question \"two-rules\")": "93685604ccba598c2475e7844c8d3b64309202e9054892c4090a53477430e602",
    "units[0].practice[1].options[1] (question \"two-rules\")": "4b20ee94b31ed66e4da338df33730df3f974e4d0f6ef96d1b8f5f8ef78363ad7",
    "units[0].practice[1].options[2] (question \"two-rules\")": "4c27b492086ef647e74c72617dd22338d6479ace2466c8ede129957de0be0725",
    "units[0].practice[2].options[0] (question \"why-reply\")": "f9acd19c7568c97426e6b76a89ebeb084fd0e5f1689815b78dbb4fd2be5ca8a7",
    "units[0].practice[2].options[1] (question \"why-reply\")": "fbc30be4835ace060eace888e8257021a1e9451b5ccb91fc6016940cdbcea07c",
    "units[0].practice[2].options[2] (question \"why-reply\")": "4b4688952ec4afbc7dfc71777b28b9e42ce29faf862efadec5f89df884e9d624",
    "units[0].practice[0].prompt (question \"port-8080\")": "5374d028fd39aa96bfd5b3278c7d7096ef25bdd4529fa140e84890b2dcd59b18",
    "units[0].practice[1].prompt (question \"two-rules\")": "9c9300ae411d4173c929bc9ca7e37aee8628f1999b0f319e0b2e9be8bbb9d67f",
    "units[0].practice[2].prompt (question \"why-reply\")": "6dac566ac9940e8e9f6ba2e58dcb09c8bcef059f56556d56289c4217574c70b8"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: firewalls

## Claims

### units[0].osi — ✅

Text: OSI layers 3 and 4.

- `paloalto-firewall-types` §Stateful Inspection Firewall
  > Located at Layers 3 and 4 of the Open Systems Interconnection (OSI) model, their primary function is to filter
  > traffic based on its state and context.
- `microsoft-azure-firewall-rule-sets` §Network rules
  > Network rules control inbound, outbound, and east-west traffic based on the network layer (L3) and transport
  > layer (L4).
- `cloudflare-firewall` §What is the history of firewalls?
  > They decided which packets to allow and which to block by inspecting their network layer and transport layer
  > headers to see their source and destination IP address and port
- Note: Palo Alto Networks and Microsoft, two separate publishers, each name layers 3 and 4; Cloudflare names the same two layers by name. Next-generation firewalls reach higher layers, which the lesson says elsewhere.
- Note: Currency, checked 2026-12-25: the vendor pages are live and describe current products or practice.

### units[0].steps[0].deep[0] (step "rule-evaluation", Go deeper) — ✅

Text: This connection attempt starts with a SYN, the first packet of a TCP connection.

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection. … TCP Peer A begins by sending a
  > SYN segment indicating that it will use sequence numbers starting with sequence number 100.
- `rfc-9293` §3.1
  > SYN: 1 bit … Synchronize sequence numbers.
- Note: RFC 9293 is the current TCP standard; it defines the TCP header, the SYN flag and how a connection opens.
- Note: Leaves out the rare case in which both ends open at once.
- Note: Currency, checked 2026-12-25: the RFCs are not obsoleted.

### units[0].steps[0].deep[1] (step "rule-evaluation", Go deeper) — ⚠️

Text: The firewall reads the source and destination addresses in its IP header and the destination port in its TCP header.

- `rfc-791` §3.1
  > Source Address: 32 bits … Destination Address: 32 bits
- `rfc-9293` §3.1
  > The Internet Protocol (IP) header carries several information fields, including the source and destination
  > host addresses … The destination port number.
- `nist-sp800-41r1` §2.1.1
  > This provides network access control based on several pieces of information contained in a packet, including:
  > … source IP address—the address of the host from which the packet originated … destination address—the address
  > of the host the packet is trying to reach … The network or transport protocol being used to communicate
  > between source and destination hosts, such as TCP, UDP, or ICMP … Possibly some characteristics of the
  > transport layer communications sessions, such as session source and destination ports
- Note: RFC 791 defines the IP header’s address fields and RFC 9293 defines the TCP header’s port field, so where each value sits is confirmed by its defining standard.
- Note: What is wrong: that a firewall reads these three values is stated by only one of this part’s citations, NIST SP 800-41r1. RFC 791 and RFC 9293 define the header fields and, in the cited sections, say nothing of firewalls, so this half of the sentence has no second independent source and no defining standard. The claim is true, and nothing in it misleads. A second source that says a firewall filters on addresses and ports would close it; the packet-filtering section of Cisco’s firewall page, cited elsewhere on this sheet, says so.
- Note: Currency, checked 2026-12-25: the RFCs are not obsoleted; the NIST documents are not withdrawn or superseded.

### units[0].steps[0].deep[2] (step "rule-evaluation", Go deeper) — ✅

Text: Port 443 is HTTPS.

- `rfc-9110` §4.2.2
  > TCP port 443 (the reserved port for HTTP over TLS) is the default.
- `iana-ports` §Registry
  > https tcp http protocol over TLS/SSL 443
- Note: RFC 9110 defines the https scheme and its default port.
- Note: The IANA registry is the live record that assigns each service its port number, so it defines these values.
- Note: Currency, checked 2026-12-25: the RFCs are not obsoleted; the registry is live.

### units[0].steps[0].deep[3] (step "rule-evaluation", Go deeper) — ✅

Text: The web server’s address, 10.0.0.10, is private, so in real life the connection reaches it through NAT.

- `rfc-1918` §3
  > The Internet Assigned Numbers Authority (IANA) has reserved the following three blocks of the IP address space
  > for private internets: 10.0.0.0 - 10.255.255.255 (10/8 prefix)
- `nist-sp800-41r1` §3.2
  > Typically, a NAT acts as a router that has a network with private addresses on the inside and a single public
  > address on the outside. … the NAT can be configured to map a particular destination port on the NAT to a
  > particular host on the inside of the NAT
- `rfc-3022` §2.2
  > This model could be extended to allow inbound access by statically mapping a local node per each service TU
  > port of the registered IP address.
- Note: RFC 1918 defines the private address blocks, and 10.0.0.10 is in the first. RFC 3022 defines traditional NAT, port mapping for inbound access included.
- Note: Leaves out other ways in, such as a proxy or a VPN; for a public website behind a firewall that uses a private address, NAT is the ordinary case.
- Note: Currency, checked 2026-12-25: the RFCs are not obsoleted; the NIST documents are not withdrawn or superseded.

### units[0].steps[1].deep[0] (step "first-match", Go deeper) — ✅

Text: Port 22 is SSH, a secure way to log in to a computer over the network.

- `rfc-4251` §1
  > Secure Shell (SSH) is a protocol for secure remote login and other secure network services over an insecure
  > network.
- `iana-ports` §Registry
  > ssh tcp The Secure Shell (SSH) Protocol 22
- Note: RFC 4251 defines the SSH architecture and its purpose.
- Note: The IANA registry is the live record that assigns each service its port number, so it defines these values.
- Note: Currency, checked 2026-12-25: the RFCs are not obsoleted; the registry is live.

### units[0].steps[1].deep[1] (step "first-match", Go deeper) — ✅

Text: Most firewalls stop at the first rule that matches.

- `nist-sp800-41r1` §5.2.2
  > many firewalls check traffic against rules in a sequential manner until a match is found.
- `paloalto-firewall-rules` §Firewall Rules Order
  > firewalls process rules sequentially, typically from the top down. This ordered structure is imperative
  > because once a rule matches a packet, the firewall does not evaluate subsequent rules.
- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- `cisco-fmc-access-rules` §Access control rule order
  > The system matches traffic to rules in top-down order by ascending rule number. With the exception of Monitor
  > rules, the first rule that traffic matches is the rule that handles that traffic.
- `microsoft-azure-nsg` §Security rules
  > Rules are processed in priority order, with lower numbers processed before higher numbers because lower
  > numbers have higher priority. Once traffic matches a rule, processing stops.
- Note: NIST says many rather than most; Palo Alto Networks states it as how firewalls typically work, and three further products do the same. The looser word misleads no one, and the next sentence gives the exception.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].steps[1].deep[2] (step "first-match", Go deeper) — ✅

Text: Some products sort their rules in other ways, so check yours.

- `nist-sp800-41r1` §5.2.2
  > Other firewalls have more complex ways of processing rulesets, such as first checking “deny” rules and then
  > checking “allow” rules.
- `microsoft-windows-firewall-rules` §Rule precedence for inbound and outbound rules
  > Explicit block rules take precedence over any conflicting allow rules. … More specific rules take precedence
  > over less specific rules
- Note: Both describe products where position in a list does not decide.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].steps[1].deep[3] (step "first-match", Go deeper) — ✅

Text: A blocked connection attempt can be dropped with no answer, or refused with a reply.

- `paloalto-security-rules` §Action
  > When you configure your environment to deny traffic, it either resets the connection or silently drops
  > packets.
- `cisco-fmc-access-rules` §Access control rule blocking actions
  > Block and Block with reset actions immediately stop traffic from entering the network. Block with reset rules
  > reset the connection
- Note: Cisco’s plain block stops the traffic and only the reset variant answers; Palo Alto Networks states both outcomes outright.
- Note: Currency, checked 2026-12-25: the vendor pages are live and describe current products or practice.

### units[0].steps[2].deep[0] (step "source-filtering", Go deeper) — ✅

Text: 198.51.100.7/32 means exactly one address: all 32 bits must match (the Subnetting lesson covers the slash).

- `rfc-4632` §3.1
  > followed by the "/" (slash) character, followed by a decimal value between 0 and 32 that describes the number
  > of significant bits. … n.n.n.n/32 1 4294967296 "host route"
- Note: RFC 4632 defines the slash notation and gives a block of one address for a length of 32.
- Note: The pointer to the Subnetting lesson is a site reference, not a claim about networks.
- Note: Currency, checked 2026-12-25: the RFCs are not obsoleted.

### units[0].steps[2].deep[1] (step "source-filtering", Go deeper) — ✅

Text: A rule that names an address only works while that address stays the same.

- `nist-sp800-41r1` §2.1.1
  > The packet’s source IP address—the address of the host from which the packet originated (such as 192.168.1.1)
- `microsoft-windows-firewall` §Windows Firewall overview
  > This traffic can be filtered based on several criteria, including source and destination IP address, IP
  > protocol, or source and destination port number.
- `microsoft-azure-network-best-practices` §Logically segment subnets
  > Define an application security group for lists of IP addresses that you think might change in the future or be
  > used across many network security groups.
- Note: NIST and Microsoft each state that a rule compares the packet’s source address; that a changed address no longer fits is the plain consequence, and it is why the Azure page gives changing addresses a group of their own. Leaves out rules that name a range or a group.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].steps[2].deep[2] (step "source-filtering", Go deeper) — ✅

Text: Admin logins from outside are safer through a VPN.

- `nist-sp800-123` §6.5
  > Do not allow remote administration from the Internet through the firewall unless accomplished via strong
  > mechanisms, such as VPNs.
- `microsoft-azure-network-best-practices` §Disable RDP and SSH access to virtual machines
  > Point-to-site VPN is more secure than direct RDP or SSH connections because the user has to authenticate twice
  > before connecting to a VM.
- Note: NIST and Microsoft both rank a VPN above direct logins from the internet.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].steps[3].deep[0] (step "default-deny", Go deeper) — ✅

Text: Port 23 is Telnet.

- `iana-ports` §Registry
  > telnet tcp Telnet 23
- Note: The IANA registry is the live record that assigns each service its port number, so it defines these values.
- Note: Currency, checked 2026-12-25: the registry is live.

### units[0].steps[3].deep[1] (step "default-deny", Go deeper) — ✅

Text: NIST’s firewall guidance (SP 800-41) recommends default deny.

- `nist-sp800-41r1` §4
  > Generally, firewalls should block all inbound and outbound traffic that has not been expressly permitted by
  > the firewall policy—traffic that is not needed by the organization. This practice, known as deny by default,
  > decreases the risk of attack
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > If no rule matches the traffic, the firewall drops the traffic (implicit deny).
- Note: SP 800-41r1 is NIST’s current firewall guideline, so it is the document that defines what NIST recommends.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].steps[3].deep[2] (step "default-deny", Go deeper) — ✅

Text: Many firewalls end every list with an invisible deny, often called the implicit deny, but not all do, so when you inherit a rule list, read its last rule.

- `cisco-asa-access-rules` §Implicit Deny
  > ACLs have an implicit deny at the end of the list, so unless you explicitly permit it, traffic cannot pass.
- `cisco-asa-access-rules` §Implicit Deny
  > For management (control plane) ACLs, which control to-the-box traffic, there is no implicit deny at the end of
  > a set of management rules for an interface.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > If no rule matches the traffic, the firewall drops the traffic (implicit deny).
- `paloalto-security-rules` §Action
  > predefined to allow all intrazone traffic (within a zone) and deny all interzone traffic (between zones).
- `microsoft-windows-firewall` §Concepts
  > block all incoming traffic, unless solicited or matching a rule … allow all outgoing traffic, unless matching
  > a rule
- Note: Two vendors use the name and describe the unlisted final deny. For the ones that do not end this way: Cisco’s management lists, Palo Alto Networks’ default rule within a zone, and Windows’ outgoing traffic.
- Note: Said loosely: a firewall may have the final deny on some lists and not others. The sentence itself says it is not universal and tells the reader to check.
- Note: Currency, checked 2026-12-25: the vendor pages are live and describe current products or practice.

### units[0].steps[4].deep[0] (step "stateful", Go deeper) — ✅

Text: The connection table records each allowed connection’s addresses and ports, here 203.0.113.50:50432 to 10.0.0.10:443, and drops the entry when the connection closes or goes quiet.

- `nist-sp800-41r1` §2.1.2
  > stateful inspection keeps track of each connection in a state table. While the details of state table entries
  > vary by firewall product, they typically include source IP address, destination IP address, port numbers, and
  > connection state information.
- `nist-sp800-41r1` §2.1.2
  > termination (which refers to both an endpoint requesting that a connection be closed and a connection with a
  > long period of inactivity.)
- `nist-sp800-41r1` §2.1.2
  > session has ended, the entry is removed from the state table after a preconfigured timeout value is reached.
- `cisco-asa-connections` §Configure Global Timeouts
  > You can set the global idle timeout durations for the connection and translation slots of various protocols.
  > If the slot has not been used for the idle time specified, the resource is returned to the free pool.
- `cisco-asa-connections` §Configure Global Timeouts
  > The idle time after which a connection closes, between 0:5:0 and 1193:0:0. … The idle time until a TCP
  > half-closed connection closes. A connection is considered half-closed if both the FIN and FIN-ACK have been
  > seen.
- `paloalto-stateful-firewall` §How Does Stateful Inspection Work?
  > monitor and track the characteristics of network connections, such as source and destination IP addresses or
  > port numbers. It records the state of each connection
- Note: The addresses and ports are example values. NIST gives the timeout removal for traffic such as UDP and treats a requested close and long silence as the end of a TCP connection; Cisco frees the slot after the idle time and shortens it once both ends have finished. Leaves out the short wait before a closed connection’s entry goes.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].steps[4].deep[1] (step "stateful", Go deeper) — ✅

Text: A packet filter without state judges each packet alone, so it would need a rule for the replies too.

- `nist-sp800-41r1` §2.1.1
  > These devices, also known as stateless inspection firewalls, do not keep track of the state of each flow of
  > traffic that passes though the firewall; this means, for example, that they cannot associate multiple requests
  > within a single session to each other.
- `paloalto-stateful-firewall` §Stateful vs. Stateless Firewalls
  > Stateless firewalls inspect each data packet independently against a set of predefined rules known as access
  > control lists (ACLs).
- `cisco-asa-access-rules` §Extended Access Rules for Returning Traffic
  > For connectionless protocols such as ICMP, however, the ASA establishes unidirectional sessions, so you either
  > need access rules to allow ICMP in both directions
- `microsoft-azure-nsg` §Security rules
  > The flow record allows a network security group to be stateful. … If inbound traffic is allowed over a port,
  > it's not necessary to specify an outbound security rule to respond to traffic over the port.
- Note: Cisco shows the consequence: where it keeps no two-way session, both directions need a rule.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].steps[4].deep[2] (step "stateful", Go deeper) — ✅

Text: Almost every modern firewall is stateful.

- `nist-sp800-41r1` §2.1.1
  > Packet filtering is at the core of most modern firewalls, but there are few firewalls sold today that only do
  > stateless packet filtering. … most firewalls that use packet filters also maintain some state information for
  > the packets that traverse the firewall.
- `cisco-firewall` §Stateful inspection firewall
  > Now considered a traditional firewall, a stateful inspection firewall allows or blocks traffic based on state,
  > port, and protocol. It monitors all activity from the opening of a connection until it is closed.
- `cisco-ngfw` §What is a next-generation firewall (NGFW)?
  > Like a traditional firewall, an NGFW tracks connection state and filters traffic on the 5-tuple
- Note: NIST says few are sold without state; Cisco calls the stateful kind traditional and says the next generation still tracks state.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].steps[5].deep[0] (step "shadowing", Go deeper) — ✅

Text: Rule audits look for shadowed rules: rules hidden by a broader one above them.

- `google-cloud-firewall-insights` §Shadowed rules
  > Shadowed rules share attributes, such as IP addresses, with other rules with higher or equal priority, called
  > shadowing rules. Firewall Insights analyzes your VPC firewall rules and firewall policies to detect these
  > shadowed rules.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Shadowing is when you place a broad rule that includes the same match criteria as a more specific rule higher
  > in the rulebase than the specific rule, so traffic intended to match the specific rule instead matches the
  > general rule first and is never compared to the specific rule.
- `nist-sp800-41r1` §5.5
  > Some firewalls have tools that can do automated reviews of policies, looking for such things as redundant
  > rules or missing rules that are widely recommended.
- Note: Google’s tool looks for shadowed rules, Palo Alto Networks defines the broader-rule-above case, and NIST describes automated reviews that look for redundant rules.
- Note: Currency, checked 2026-12-25: the vendor pages are live and describe current products or practice; the NIST documents are not withdrawn or superseded.

### units[0].steps[5].deep[1] (step "shadowing", Go deeper) — ✅

Text: Put the most specific rules first and the broadest last.

- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > The logic for all other rules is to place the most specific rules near the top of the rulebase and the most
  > general rules closer to the bottom of the rulebase.
- `paloalto-firewall-rules` §Firewall Rules Order
  > More specific rules must precede more general ones to ensure proper traffic filtering
- `cisco-fmc-access-rules` §Access control rule order
  > Access control rules that use specific conditions (such as networks and IP addresses) should be ordered before
  > rules that use general conditions (such as applications).
- Note: Palo Alto Networks and Cisco are the two independent publishers. Leaves out ordering for speed.
- Note: Currency, checked 2026-12-25: the vendor pages are live and describe current products or practice.

### units[0].steps[5].deep[2] (step "shadowing", Go deeper) — ✅

Text: Yesterday’s connections have closed, so today’s connection is a new one and the rules are read again.

- `nist-sp800-41r1` §2.1.2
  > the connection attempt is first checked to see if it is permitted by the firewall ruleset. If it is permitted,
  > an entry is added to the state table that indicates a new session is being initiated
- `nist-sp800-41r1` §2.1.2
  > termination (which refers to both an endpoint requesting that a connection be closed and a connection with a
  > long period of inactivity.)
- `paloalto-stateful-firewall` §How Does Stateful Inspection Work?
  > If a packet does not match an existing connection in the state table, it is evaluated against the set of
  > defined firewall rules to decide whether to allow it to pass.
- Note: The first half is the lesson’s story; a connection with no entry is checked against the rules in both sources.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: Five connection attempts and one reply reached the firewall. A connection is an agreed two-way path for data between two computers. For each attempt, the firewall read its list from the top and stopped at the first rule that fit. Here is what each part was, and what it’s called.

- `nist-sp800-41r1` §5.2.2
  > many firewalls check traffic against rules in a sequential manner until a match is found.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Firewalls compare traffic to Security policy rules, starting with the first rule at the top of the Security
  > policy rulebase. When traffic matches a rule’s criteria, the firewall executes the rule’s action on the
  > traffic and doesn't compare the traffic to any other rules.
- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections
- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- Note: Counted on the sheet: five attempts (visitor 443, visitor 22, admin 22, visitor 23, visitor 443 again) and one reply.
- Note: RFC 9293 defines a TCP connection, how both ends set it up, and that data can flow both ways.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice; the RFCs are not obsoleted.

### units[0].learn.terms[0] ("term-firewall") — ✅

Text: Firewall: A device or program that decides which traffic may pass between a network and the outside

- `nist-sp800-41r1` §2
  > Firewalls are devices or programs that control the flow of network traffic between networks or hosts that
  > employ differing security postures.
- `cisco-firewall` §What is a firewall?
  > A firewall is a network security device that separates a trusted internal network from an external network
  > deemed untrustworthy, such as the internet. … can exist as hardware, software
- `cisco-firewall` §What is a firewall?
  > A firewall is the first line of defense that monitors incoming and outgoing traffic and decides to allow or
  > block specific traffic based on a defined set of security rules.
- `paloalto-firewall` §What Is a Firewall?
  > Firewalls act as barriers between private and external networks, checking and filtering data based on set
  > security rules.
- `microsoft-windows-firewall` §Windows Firewall overview
  > Windows Firewall is a host-based firewall that is included with the operating system and enabled by default on
  > all Windows editions.
- Note: Leaves out firewalls between two inside networks, and speaks of a network where a host firewall guards one computer, which the lesson says in its Go deeper.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.terms[1] ("term-rule") — ✅

Text: Rule: One entry in the list: allow or block one kind of traffic

- `nist-sp800-41r1` §5.2.2
  > The end result is a set of rules called a ruleset that describes how the firewall acts.
- `cisco-firewall` §What is a firewall?
  > A firewall is the first line of defense that monitors incoming and outgoing traffic and decides to allow or
  > block specific traffic based on a defined set of security rules.
- `paloalto-firewall-rules` §How Do Firewall Rules Work?
  > access control lists (ACLs) specify firewall rules, providing detailed lists of permissions that instruct the
  > firewall on which traffic to allow or block. Each ACL contains numerous rules, each with conditions traffic
  > must meet to either proceed or halt.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.terms[2] ("term-port") — ✅

Text: Port: The number that says which service a connection is for, like 443 for websites

- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `rfc-9110` §4.2.2
  > TCP port 443 (the reserved port for HTTP over TLS) is the default.
- `iana-ports` §Registry
  > https tcp http protocol over TLS/SSL 443
- `iana-ports` §Registry
  > Service names and port numbers are used to distinguish between different services that run over transport
  > protocols such as TCP, UDP, DCCP, and SCTP.
- Note: RFC 9110 and the IANA registry define 443 for HTTPS; NIST and IANA both give a port’s role of telling services apart. Leaves out the source port.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the RFCs are not obsoleted; the registry is live.

### units[0].learn.terms[3] ("term-source") — ✅

Text: Source: The address a connection comes from (a rule can name one exact address, written /32)

- `nist-sp800-41r1` §2.1.1
  > The packet’s source IP address—the address of the host from which the packet originated (such as 192.168.1.1)
- `microsoft-windows-firewall` §Windows Firewall overview
  > This traffic can be filtered based on several criteria, including source and destination IP address, IP
  > protocol, or source and destination port number.
- `rfc-791` §3.1
  > Source Address: 32 bits … Destination Address: 32 bits
- `rfc-4632` §3.1
  > followed by the "/" (slash) character, followed by a decimal value between 0 and 32 that describes the number
  > of significant bits. … n.n.n.n/32 1 4294967296 "host route"
- Note: RFC 791 defines the source address field and RFC 4632 defines the slash notation, in which 32 leaves one address. Some products write a single address without the slash.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice; the RFCs are not obsoleted.

### units[0].learn.terms[4] ("term-first-match") — ✅

Text: First match: Reading from the top and stopping at the first rule that fits

- `nist-sp800-41r1` §5.2.2
  > many firewalls check traffic against rules in a sequential manner until a match is found.
- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Firewalls compare traffic to Security policy rules, starting with the first rule at the top of the Security
  > policy rulebase. When traffic matches a rule’s criteria, the firewall executes the rule’s action on the
  > traffic and doesn't compare the traffic to any other rules.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.terms[5] ("term-default-deny") — ✅

Text: Default deny: Blocking whatever no rule allows, also called deny by default

- `nist-sp800-41r1` §4
  > Generally, firewalls should block all inbound and outbound traffic that has not been expressly permitted by
  > the firewall policy—traffic that is not needed by the organization. This practice, known as deny by default,
  > decreases the risk of attack
- `nist-sp800-41r1` §Appendix A
  > Deny by Default: To block all inbound and outbound traffic that has not been expressly permitted by firewall
  > policy.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > If no rule matches the traffic, the firewall drops the traffic (implicit deny).
- `cisco-asa-access-rules` §Implicit Deny
  > ACLs have an implicit deny at the end of the list, so unless you explicitly permit it, traffic cannot pass.
- Note: NIST gives the other name; Palo Alto Networks and Cisco describe the same behavior under the name of the final deny.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.terms[6] ("term-stateful") — ✅

Text: Stateful: Remembering the connections it allowed, so their replies get back out

- `nist-sp800-41r1` §2.1.2
  > the connection state will change to “established” and all subsequent traffic matching the entry will be
  > allowed to pass through the firewall.
- `cisco-asa-access-rules` §Extended Access Rules for Returning Traffic
  > you do not need an access rule to allow returning traffic because the ASA allows all returning traffic for
  > established, bidirectional connections.
- `microsoft-azure-nsg` §Security rules
  > The flow record allows a network security group to be stateful. … If inbound traffic is allowed over a port,
  > it's not necessary to specify an outbound security rule to respond to traffic over the port.
- Note: Leaves out the state checks beyond matching a known connection.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.terms[7] ("term-shadowed") — ✅

Text: Shadowed rule: A rule that never takes effect, because one above it matches all its traffic first

- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Shadowing is when you place a broad rule that includes the same match criteria as a more specific rule higher
  > in the rulebase than the specific rule, so traffic intended to match the specific rule instead matches the
  > general rule first and is never compared to the specific rule.
- `google-cloud-firewall-insights` §Shadowed rules
  > Shadowed rules share attributes, such as IP addresses, with other rules with higher or equal priority, called
  > shadowing rules. Firewall Insights analyzes your VPC firewall rules and firewall policies to detect these
  > shadowed rules.
- `cisco-fmc-access-rules` §Rule preemption
  > Rule preemption is a policy evaluation condition that occurs when a rule will never match traffic because a
  > rule earlier in the evaluation order matches the traffic first.
- Note: Google and Palo Alto Networks also count partial overlaps; the full overlap is the ordinary meaning.
- Note: Currency, checked 2026-12-25: the vendor pages are live and describe current products or practice.

### units[0].learn.pattern ("pattern") — ✅

Text: Rule Evaluation, First-Match Rule, Default Deny, Stateful Inspection. Every new connection: read the rules from the top, stop at the first rule that fits, block whatever no rule allows, and let replies to allowed connections back out.

- `nist-sp800-41r1` §5.2.2
  > many firewalls check traffic against rules in a sequential manner until a match is found.
- `nist-sp800-41r1` §4
  > Generally, firewalls should block all inbound and outbound traffic that has not been expressly permitted by
  > the firewall policy—traffic that is not needed by the organization. This practice, known as deny by default,
  > decreases the risk of attack
- `nist-sp800-41r1` §Appendix A
  > Deny by Default: To block all inbound and outbound traffic that has not been expressly permitted by firewall
  > policy.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Firewalls compare traffic to Security policy rules, starting with the first rule at the top of the Security
  > policy rulebase. When traffic matches a rule’s criteria, the firewall executes the rule’s action on the
  > traffic and doesn't compare the traffic to any other rules.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > If no rule matches the traffic, the firewall drops the traffic (implicit deny).
- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- `cisco-asa-access-rules` §Extended Access Rules for Returning Traffic
  > you do not need an access rule to allow returning traffic because the ASA allows all returning traffic for
  > established, bidirectional connections.
- Note: Speaks generally: products that rank rules another way are named in a Go deeper.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.why[0] ("why-1") — ✅

Text: Without a firewall, every service on a computer the internet can reach would be open to anyone, including ones nobody meant to share.

- `nist-sp800-41r1` §2
  > By employing firewalls to control connectivity to these areas, an organization can prevent unauthorized access
  > to its systems and resources.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host
- `microsoft-windows-firewall-rules` §Applications rules
  > When first installed, network applications and services issue a listen call specifying the protocol/port
  > information required for them to function properly. Since there's a default block action in Windows Firewall,
  > you must create inbound exception rules to allow the traffic.
- `microsoft-windows-firewall-rules` §Applications rules
  > The firewall's default settings are designed for security. Allowing all inbound connections by default
  > introduces the network to various threats.
- Note: Neither page uses these words. Microsoft says services listen on their ports, that the default block is what stops traffic to them, and that letting all of it in exposes the network; NIST says a firewall is what prevents access nobody authorized. The sentence puts that in plain words.
- Note: Open here means reachable: a service may still ask for a password, and another device such as a NAT router may hide the computer, which the words about the internet reaching it allow for.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.why[1] ("why-2") — ✅

Text: A short list, read from the top, opens only the ports you need.

- `nist-sp800-41r1` §4
  > Generally, firewalls should block all inbound and outbound traffic that has not been expressly permitted by
  > the firewall policy—traffic that is not needed by the organization. This practice, known as deny by default,
  > decreases the risk of attack
- `nist-sp800-41r1` §5.2.2
  > many firewalls check traffic against rules in a sequential manner until a match is found.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Firewalls compare traffic to Security policy rules, starting with the first rule at the top of the Security
  > policy rulebase. When traffic matches a rule’s criteria, the firewall executes the rule’s action on the
  > traffic and doesn't compare the traffic to any other rules.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > If no rule matches the traffic, the firewall drops the traffic (implicit deny).
- Note: Short is a describing word; real lists can grow long.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.deep[0] ("deep-acl", Learn's Go deeper) — ✅

Text: Rule lists are also called access control lists (ACLs).

- `nist-sp800-41r1` §2.1.1
  > Their access control functionality is governed by a set of directives referred to as a ruleset. … the most
  > common example of a pure packet filtering device is a network router that employs access control lists.
- `paloalto-stateful-firewall` §Stateful vs. Stateless Firewalls
  > Stateless firewalls inspect each data packet independently against a set of predefined rules known as access
  > control lists (ACLs).
- `paloalto-firewall-rules` §How Do Firewall Rules Work?
  > access control lists (ACLs) specify firewall rules, providing detailed lists of permissions that instruct the
  > firewall on which traffic to allow or block. Each ACL contains numerous rules, each with conditions traffic
  > must meet to either proceed or halt.
- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- Note: Leaves out that some products keep the name for one kind of list.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.deep[1] ("deep-types", Learn's Go deeper) — ✅

Text: A packet filter reads addresses and ports (layers 3 and 4), a stateful firewall adds a connection table, and a next-generation firewall also looks inside the traffic at the application.

- `nist-sp800-41r1` §2.1.1
  > In their most basic form, firewalls with packet filters operate at the network layer. … Possibly some
  > characteristics of the transport layer communications sessions, such as session source and destination ports
- `nist-sp800-41r1` §2.1.2
  > stateful inspection keeps track of each connection in a state table. While the details of state table entries
  > vary by firewall product, they typically include source IP address, destination IP address, port numbers, and
  > connection state information.
- `nist-sp800-41r1` §2.1.3
  > This allows a firewall to allow or deny access based on how an application is running over the network.
- `cisco-firewall` §Packet filtering firewall
  > These firewalls scrutinize each packet of data that passes through them, and then filters them based on
  > parameters like source and destination IP addresses, port numbers, and protocol types.
- `cisco-firewall` §Stateful inspection firewall
  > Now considered a traditional firewall, a stateful inspection firewall allows or blocks traffic based on state,
  > port, and protocol. It monitors all activity from the opening of a connection until it is closed.
- `cisco-firewall` §Next-generation firewall (NGFW)
  > a next-generation firewall includes additional features like application awareness and control
- `cisco-ngfw` §What is a next-generation firewall (NGFW)?
  > What sets it apart is inspection at the application layer: an NGFW identifies the specific applications and
  > users behind the traffic
- `paloalto-firewall-types` §Stateful Inspection Firewall
  > Located at Layers 3 and 4 of the Open Systems Interconnection (OSI) model, their primary function is to filter
  > traffic based on its state and context.
- `paloalto-ngfw` §How does an NGFW work?
  > By inspecting traffic at Layer 7, an NGFW can recognize specific applications and detect evasive behavior.
- `microsoft-azure-firewall-rule-sets` §Network rules
  > Network rules control inbound, outbound, and east-west traffic based on the network layer (L3) and transport
  > layer (L4).
- Note: Leaves out the other things a next-generation firewall adds, such as intrusion prevention.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.deep[2] ("deep-where", Learn's Go deeper) — ✅

Text: Network firewalls guard the edge of a network; host firewalls, like the one built into Windows, guard one computer.

- `nist-sp800-41r1` §2.1
  > Firewalls are often placed at the perimeter of a network.
- `nist-sp800-41r1` §2.2.1
  > These firewalls are software-based, residing on the hosts they are protecting—each monitors and controls the
  > incoming and outgoing network traffic for a single host.
- `microsoft-windows-firewall` §Windows Firewall overview
  > Windows Firewall is a host-based firewall that is included with the operating system and enabled by default on
  > all Windows editions.
- `paloalto-firewall` §Host-based firewall
  > Installed on a specific device to monitor traffic to and from that host.
- `paloalto-firewall` §Perimeter firewall
  > Placed at the edge of a network to manage traffic entering or leaving.
- Note: Leaves out network firewalls placed between inside networks.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.facts[0] ("fact-reads") — ✅

Text: Reads: Source, destination, protocol, port

- `nist-sp800-41r1` §2.1.1
  > This provides network access control based on several pieces of information contained in a packet, including:
  > … source IP address—the address of the host from which the packet originated … destination address—the address
  > of the host the packet is trying to reach … The network or transport protocol being used to communicate
  > between source and destination hosts, such as TCP, UDP, or ICMP … Possibly some characteristics of the
  > transport layer communications sessions, such as session source and destination ports
- `cisco-firewall` §Packet filtering firewall
  > These firewalls scrutinize each packet of data that passes through them, and then filters them based on
  > parameters like source and destination IP addresses, port numbers, and protocol types.
- Note: Leaves out the interface and direction.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.facts[1] ("fact-order") — ✅

Text: Order: Top to bottom, first match wins

- `nist-sp800-41r1` §5.2.2
  > many firewalls check traffic against rules in a sequential manner until a match is found.
- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- `cisco-fmc-access-rules` §Access control rule order
  > The system matches traffic to rules in top-down order by ascending rule number. With the exception of Monitor
  > rules, the first rule that traffic matches is the rule that handles that traffic.
- `paloalto-firewall-rules` §Firewall Rules Order
  > firewalls process rules sequentially, typically from the top down. This ordered structure is imperative
  > because once a rule matches a packet, the firewall does not evaluate subsequent rules.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Firewalls compare traffic to Security policy rules, starting with the first rule at the top of the Security
  > policy rulebase. When traffic matches a rule’s criteria, the firewall executes the rule’s action on the
  > traffic and doesn't compare the traffic to any other rules.
- Note: The ordinary case; the lesson’s Go deeper names the exceptions.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.facts[2] ("fact-default") — ✅

Text: Recommended default: Deny anything not allowed

- `nist-sp800-41r1` §4
  > Generally, firewalls should block all inbound and outbound traffic that has not been expressly permitted by
  > the firewall policy—traffic that is not needed by the organization. This practice, known as deny by default,
  > decreases the risk of attack
- `microsoft-windows-firewall-rules` §Applications rules
  > The firewall's default settings are designed for security. Allowing all inbound connections by default
  > introduces the network to various threats.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > If no rule matches the traffic, the firewall drops the traffic (implicit deny).
- `cisco-asa-access-rules` §Implicit Deny
  > ACLs have an implicit deny at the end of the list, so unless you explicitly permit it, traffic cannot pass.
- Note: NIST recommends it; Microsoft gives the same advice for inbound traffic. Palo Alto Networks and Cisco build it in.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.facts[3] ("fact-stateful") — ✅

Text: Stateful: Tracks the connections it allowed, until they close or go quiet

- `nist-sp800-41r1` §2.1.2
  > stateful inspection keeps track of each connection in a state table. While the details of state table entries
  > vary by firewall product, they typically include source IP address, destination IP address, port numbers, and
  > connection state information.
- `nist-sp800-41r1` §2.1.2
  > termination (which refers to both an endpoint requesting that a connection be closed and a connection with a
  > long period of inactivity.)
- `nist-sp800-41r1` §2.1.2
  > session has ended, the entry is removed from the state table after a preconfigured timeout value is reached.
- `cisco-asa-connections` §Configure Global Timeouts
  > You can set the global idle timeout durations for the connection and translation slots of various protocols.
  > If the slot has not been used for the idle time specified, the resource is returned to the free pool.
- `cisco-asa-connections` §Configure Global Timeouts
  > The idle time after which a connection closes, between 0:5:0 and 1193:0:0. … The idle time until a TCP
  > half-closed connection closes. A connection is considered half-closed if both the FIN and FIN-ACK have been
  > seen.
- Note: Leaves out the short wait before a closed connection’s entry goes.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.facts[4] ("fact-acl") — ✅

Text: Also called: Access control list (ACL)

- `nist-sp800-41r1` §2.1.1
  > Their access control functionality is governed by a set of directives referred to as a ruleset. … the most
  > common example of a pure packet filtering device is a network router that employs access control lists.
- `paloalto-stateful-firewall` §Stateful vs. Stateless Firewalls
  > Stateless firewalls inspect each data packet independently against a set of predefined rules known as access
  > control lists (ACLs).
- `paloalto-firewall-rules` §How Do Firewall Rules Work?
  > access control lists (ACLs) specify firewall rules, providing detailed lists of permissions that instruct the
  > firewall on which traffic to allow or block. Each ACL contains numerous rules, each with conditions traffic
  > must meet to either proceed or halt.
- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.facts[5] ("fact-ports") — ✅

Text: Ports here: TCP 443 HTTPS, TCP 22 SSH, TCP 23 Telnet

- `iana-ports` §Registry
  > https tcp http protocol over TLS/SSL 443
- `iana-ports` §Registry
  > ssh tcp The Secure Shell (SSH) Protocol 22
- `iana-ports` §Registry
  > telnet tcp Telnet 23
- `rfc-9110` §4.2.2
  > TCP port 443 (the reserved port for HTTP over TLS) is the default.
- Note: The IANA registry is the live record that assigns each service its port number, so it defines these values.
- Note: RFC 9110 defines the https default port. Leaves out the same numbers’ UDP and SCTP entries.
- Note: Currency, checked 2026-12-25: the registry is live; the RFCs are not obsoleted.

### units[0].learn.facts[6] ("fact-logins") — ✅

Text: Remote logins: SSH is for logging in to and managing a computer from far away, and it is encrypted; Telnet, older and far less safe, sends plain text

- `rfc-4251` §1
  > Secure Shell (SSH) is a protocol for secure remote login and other secure network services over an insecure
  > network.
- `nist-ir-7966` §3
  > What distinguishes the SSH protocol from earlier remote administration protocols, such as telnet, remote shell
  > (rsh), remote login (rlogin), and remote copy (rcp), is its built-in support for robust security features such
  > as secure user and device authentication and transmission encryption.
- `nist-sp800-123` §6.5
  > do not use less secure protocols (e.g., telnet, FTP, NFS, HTTP) unless absolutely required
- `nist-sp800-123` §4.2.1
  > Remote control and remote access programs, particularly those that do not strongly encrypt their
  > communications (e.g., Telnet)
- `cloudflare-ssh` §What is the Secure Shell (SSH) protocol?
  > SSH allows administrators to manage servers and devices from afar. Older remote management protocols like
  > Telnet transported administrators' commands in a form that anyone could see.
- Note: RFC 4251 defines SSH and its purpose. Its §4.1, also cited, covers host keys and was not needed.
- Note: NIST IR 7966 and Cloudflare each call Telnet the earlier protocol, without SSH’s encryption, and Cloudflare says what it carries can be read by anyone. Leaves out rare Telnet variants with encryption added.
- Note: Currency, checked 2026-12-25: the RFCs are not obsoleted; the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].learn.facts[7] ("fact-catch-all") — ✅

Text: Catch-all rule: Last, below the more specific rules

- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > The logic for all other rules is to place the most specific rules near the top of the rulebase and the most
  > general rules closer to the bottom of the rulebase.
- `paloalto-firewall-rules` §Firewall Rules Order
  > More specific rules must precede more general ones to ensure proper traffic filtering
- `cisco-fmc-access-rules` §Access control rule order
  > Access control rules that use specific conditions (such as networks and IP addresses) should be ordered before
  > rules that use general conditions (such as applications).
- Note: A rule that fits everything is the most general rule, so it goes to the bottom.
- Note: Currency, checked 2026-12-25: the vendor pages are live and describe current products or practice.

### units[0].practice[0].options[0] (question "port-8080") — ✅

Text: It’s blocked by Block everything else, because nothing above it allows the connection. Feedback: Right. It doesn’t fit Website or Admin login, so it falls through to Block everything else. That’s default deny. (the answer)

- `nist-sp800-41r1` §4
  > Generally, firewalls should block all inbound and outbound traffic that has not been expressly permitted by
  > the firewall policy—traffic that is not needed by the organization. This practice, known as deny by default,
  > decreases the risk of attack
- `nist-sp800-41r1` §5.2.2
  > many firewalls check traffic against rules in a sequential manner until a match is found.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Firewalls compare traffic to Security policy rules, starting with the first rule at the top of the Security
  > policy rulebase. When traffic matches a rule’s criteria, the firewall executes the rule’s action on the
  > traffic and doesn't compare the traffic to any other rules.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > If no rule matches the traffic, the firewall drops the traffic (implicit deny).
- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- Note: On the lesson’s list, port 8080 fits neither allow rule and does fit rule 3.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].practice[0].options[1] (question "port-8080") — ✅

Text: It gets through, because no rule mentions port 8080. Feedback: Not quite. With default deny, a port that no rule allows is blocked. Block everything else stops it. (not the answer)

- `nist-sp800-41r1` §4
  > Generally, firewalls should block all inbound and outbound traffic that has not been expressly permitted by
  > the firewall policy—traffic that is not needed by the organization. This practice, known as deny by default,
  > decreases the risk of attack
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > If no rule matches the traffic, the firewall drops the traffic (implicit deny).
- `cisco-asa-access-rules` §Implicit Deny
  > ACLs have an implicit deny at the end of the list, so unless you explicitly permit it, traffic cannot pass.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].practice[0].options[2] (question "port-8080") — ✅

Text: The firewall asks the admin what to do. Feedback: Not quite. The firewall decides on its own, from its list. Block everything else stops it. (not the answer)

- `nist-sp800-41r1` §5.2.2
  > The end result is a set of rules called a ruleset that describes how the firewall acts.
- `cisco-firewall` §What is a firewall?
  > A firewall is the first line of defense that monitors incoming and outgoing traffic and decides to allow or
  > block specific traffic based on a defined set of security rules.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Firewalls compare traffic to Security policy rules, starting with the first rule at the top of the Security
  > policy rulebase. When traffic matches a rule’s criteria, the firewall executes the rule’s action on the
  > traffic and doesn't compare the traffic to any other rules.
- Note: Leaves out desktop firewalls that prompt the user when a program first runs, which is not this office firewall.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].practice[1].options[0] (question "two-rules") — ✅

Text: Yes. Rule 1 fits first, so rule 2 is never read. Feedback: Right. The first rule that fits decides. Swap the two rules and the login would be blocked. (the answer)

- `nist-sp800-41r1` §5.2.2
  > many firewalls check traffic against rules in a sequential manner until a match is found.
- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Firewalls compare traffic to Security policy rules, starting with the first rule at the top of the Security
  > policy rulebase. When traffic matches a rule’s criteria, the firewall executes the rule’s action on the
  > traffic and doesn't compare the traffic to any other rules.
- Note: With the rules swapped, the deny for that address is met first, so the login is blocked.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].practice[1].options[1] (question "two-rules") — ✅

Text: No. Rule 2 names its exact address, so it wins. Feedback: Not quite. Being more exact doesn’t win; being higher up does. Rule 1 fits first. (not the answer)

- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- `paloalto-firewall-rules` §Firewall Rules Order
  > firewalls process rules sequentially, typically from the top down. This ordered structure is imperative
  > because once a rule matches a packet, the firewall does not evaluate subsequent rules.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Firewalls compare traffic to Security policy rules, starting with the first rule at the top of the Security
  > policy rulebase. When traffic matches a rule’s criteria, the firewall executes the rule’s action on the
  > traffic and doesn't compare the traffic to any other rules.
- Note: True of a list read from the top, which the prompt states; the lesson’s Go deeper says some products differ.
- Note: Currency, checked 2026-12-25: the vendor pages are live and describe current products or practice.

### units[0].practice[1].options[2] (question "two-rules") — ✅

Text: No. Deny always beats allow. Feedback: Not quite. Neither word beats the other. The first rule that fits decides, and that’s rule 1. (not the answer)

- `cisco-asa-access-rules` §Rule Order
  > When the ASA decides whether to forward or drop a packet, the ASA tests the packet against each rule in the
  > order in which the rules are listed in the applied ACL. After a match is found, no more rules are checked.
- `paloalto-firewall-rules` §Firewall Rules Order
  > firewalls process rules sequentially, typically from the top down. This ordered structure is imperative
  > because once a rule matches a packet, the firewall does not evaluate subsequent rules.
- `paloalto-rulebase-best-practices` §Security Policy Rulebase Best Practices
  > Firewalls compare traffic to Security policy rules, starting with the first rule at the top of the Security
  > policy rulebase. When traffic matches a rule’s criteria, the firewall executes the rule’s action on the
  > traffic and doesn't compare the traffic to any other rules.
- Note: True of a list read from the top, which the prompt states.
- Note: Currency, checked 2026-12-25: the vendor pages are live and describe current products or practice.

### units[0].practice[2].options[0] (question "why-reply") — ✅

Text: Replies are never checked. Feedback: Not quite. Replies cross the firewall too. This one passed because the firewall remembered the connection. (not the answer)

- `nist-sp800-41r1` §2.1.2
  > Each new packet is compared by the firewall to the firewall’s state table to determine if the packet’s state
  > contradicts its expected state.
- `nist-sp800-41r1` §2.1.2
  > the connection state will change to “established” and all subsequent traffic matching the entry will be
  > allowed to pass through the firewall.
- `paloalto-stateful-firewall` §How Does Stateful Inspection Work?
  > If a packet does not match an existing connection in the state table, it is evaluated against the set of
  > defined firewall rules to decide whether to allow it to pass.
- `cisco-asa-access-rules` §Extended Access Rules for Returning Traffic
  > you do not need an access rule to allow returning traffic because the ASA allows all returning traffic for
  > established, bidirectional connections.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].practice[2].options[1] (question "why-reply") — ✅

Text: It belonged to a connection the firewall had already let in. Feedback: Yes. A stateful firewall remembers the connections it allowed and lets their replies through. (the answer)

- `nist-sp800-41r1` §2.1.2
  > the connection state will change to “established” and all subsequent traffic matching the entry will be
  > allowed to pass through the firewall.
- `cisco-asa-access-rules` §Extended Access Rules for Returning Traffic
  > you do not need an access rule to allow returning traffic because the ASA allows all returning traffic for
  > established, bidirectional connections.
- `microsoft-azure-nsg` §Security rules
  > The flow record allows a network security group to be stateful. … If inbound traffic is allowed over a port,
  > it's not necessary to specify an outbound security rule to respond to traffic over the port.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

### units[0].practice[2].options[2] (question "why-reply") — ✅

Text: The Website rule allows everything to and from port 443. Feedback: Not quite. The Website rule is for connections coming in. The reply passed because it belonged to a connection the firewall remembered. (not the answer)

- `nist-sp800-41r1` §2.1.2
  > the connection state will change to “established” and all subsequent traffic matching the entry will be
  > allowed to pass through the firewall.
- `cisco-asa-access-rules` §Extended Access Rules for Returning Traffic
  > you do not need an access rule to allow returning traffic because the ASA allows all returning traffic for
  > established, bidirectional connections.
- `microsoft-azure-nsg` §Security rules
  > The flow record allows a network security group to be stateful. … If inbound traffic is allowed over a port,
  > it's not necessary to specify an outbound security rule to respond to traffic over the port.
- Note: The reply leaves for the visitor’s own port, so the Website rule, for connections to port 443, does not fit it.
- Note: Currency, checked 2026-12-25: the NIST documents are not withdrawn or superseded; the vendor pages are live and describe current products or practice.

## Traced, example and analogy parts, and unbacked items

Each traced item was read against the Learn parts it names. All addresses are RFC 5737 or RFC 1918 example values.

- `title` (unbacked): ✅
- `units[0].name` (unbacked): ✅
- `backing (the lesson's subtitle and summary)` (traced): ✅
- `units[0].backing (the unit's full name and purpose)` (traced): ✅
- `units[0].scene.backing (the scene)` (traced): ✅
- `units[0].overview.hookBacking (the Overview hook)` (traced): ✅
- `units[0].overview.backing (the Overview description)` (traced): ✅
- `units[0].overview.facts[0] (Overview fact "Works with")` (traced): ✅
- `units[0].overview.facts[1] (Overview fact "Reads rules")` (traced): ✅
- `units[0].overview.facts[2] (Overview fact "Recommended default")` (traced): ✅
- `units[0].overview.facts[3] (Overview fact "Remembers")` (traced): ✅
- `units[0].overview.facts[4] (Overview fact "Common types")` (traced): ✅
- `units[0].steps[0] (step "rule-evaluation")` (traced): ✅
- `units[0].steps[0].facts[0] (step "rule-evaluation", fact "Connection")` (traced): ✅
- `units[0].steps[0].facts[1] (step "rule-evaluation", fact "Rule 1")` (traced): ✅
- `units[0].steps[0].facts[2] (step "rule-evaluation", fact "Result")` (traced): ✅
- `units[0].steps[0].facts[3] (step "rule-evaluation", fact "Rules read")` (traced): ✅
- `units[0].steps[0].events[0] (event "visit-website")` (traced): ✅
- `units[0].steps[0].events[1] (event "visit-website-conn")` (traced): ✅
- `units[0].steps[1] (step "first-match")` (traced): ✅
- `units[0].steps[1].facts[0] (step "first-match", fact "Connection")` (traced): ✅
- `units[0].steps[1].facts[1] (step "first-match", fact "Rule 1")` (traced): ✅
- `units[0].steps[1].facts[2] (step "first-match", fact "Rule 2")` (traced): ✅
- `units[0].steps[1].facts[3] (step "first-match", fact "Result")` (traced): ✅
- `units[0].steps[1].events[0] (event "visit-login")` (traced): ✅
- `units[0].steps[2] (step "source-filtering")` (traced): ✅
- `units[0].steps[2].facts[0] (step "source-filtering", fact "Connection")` (traced): ✅
- `units[0].steps[2].facts[1] (step "source-filtering", fact "Rule 2")` (traced): ✅
- `units[0].steps[2].facts[2] (step "source-filtering", fact "Result")` (traced): ✅
- `units[0].steps[2].events[0] (event "admin-login")` (traced): ✅
- `units[0].steps[2].events[1] (event "admin-login-conn")` (traced): ✅
- `units[0].steps[3] (step "default-deny")` (traced): ✅
- `units[0].steps[3].facts[0] (step "default-deny", fact "Connection")` (traced): ✅
- `units[0].steps[3].facts[1] (step "default-deny", fact "Rules that fit")` (traced): ✅
- `units[0].steps[3].facts[2] (step "default-deny", fact "Result")` (traced): ✅
- `units[0].steps[3].events[0] (event "visit-telnet")` (traced): ✅
- `units[0].steps[4] (step "stateful")` (traced): ✅
- `units[0].steps[4].facts[0] (step "stateful", fact "Reply")` (traced): ✅
- `units[0].steps[4].facts[1] (step "stateful", fact "Why it passes")` (traced): ✅
- `units[0].steps[4].facts[2] (step "stateful", fact "Rules read")` (traced): ✅
- `units[0].steps[4].events[0] (event "reply-website")` (traced): ✅
- `units[0].steps[5] (step "shadowing")` (traced): ✅
- `units[0].steps[5].facts[0] (step "shadowing", fact "Change")` (traced): ✅
- `units[0].steps[5].facts[1] (step "shadowing", fact "Connection")` (traced): ✅
- `units[0].steps[5].facts[2] (step "shadowing", fact "Result")` (traced): ✅
- `units[0].steps[5].facts[3] (step "shadowing", fact "Never read")` (traced): ✅
- `units[0].steps[5].events[0] (event "move-catch-all-rules")` (traced): ✅
- `units[0].steps[5].events[1] (event "move-catch-all-conns")` (traced): ✅
- `units[0].steps[5].events[2] (event "move-catch-all")` (traced): ✅
- `units[0].steps[5].events[3] (event "visit-website-again")` (traced): ✅
- `units[0].practice[0].prompt (question "port-8080")` (unbacked): ✅
- `units[0].practice[1].prompt (question "two-rules")` (unbacked): ✅
- `units[0].practice[2].prompt (question "why-reply")` (unbacked): ✅

## Sources

All checked on 2026-12-25.

- `cisco-asa-access-rules`: current. live guide for a named release, updated 2026-11-30.
- `cisco-asa-connections`: current. live guide for a named release, updated 2026-11-30.
- `cisco-firewall`: current. live page on the publisher’s own site, with no retirement notice.
- `cisco-fmc-access-rules`: current. live guide for release 7.7, updated 2025-03-05.
- `cisco-ngfw`: current. live page on the publisher’s own site, with no retirement notice.
- `cloudflare-firewall`: current. live page; the command-line read was refused, so it was read in the browser.
- `cloudflare-ssh`: current. live page; the command-line read was refused, so it was read in the browser.
- `google-cloud-firewall-insights`: current. live page, last updated 2026-12-10.
- `iana-ports`: current. the live registry, last updated 2026-12-24.
- `microsoft-azure-firewall-rule-sets`: current. live page on the publisher’s own site, with no retirement notice.
- `microsoft-azure-network-best-practices`: current. live page on the publisher’s own site, with no retirement notice.
- `microsoft-azure-nsg`: current. live page on the publisher’s own site, with no retirement notice.
- `microsoft-windows-firewall`: current. live page on the publisher’s own site, with no retirement notice.
- `microsoft-windows-firewall-rules`: current. live page on the publisher’s own site, with no retirement notice.
- `nist-ir-7966`: current. final on the NIST publication site, with no withdrawal or superseding notice.
- `nist-sp800-123`: current. final on the NIST publication site, with no withdrawal or superseding notice.
- `nist-sp800-41r1`: current. final on the NIST publication site, with no withdrawal or superseding notice.
- `paloalto-firewall`: current. live page on the publisher’s own site, with no retirement notice.
- `paloalto-firewall-rules`: current. live page on the publisher’s own site, with no retirement notice.
- `paloalto-firewall-types`: current. live page on the publisher’s own site, with no retirement notice.
- `paloalto-ngfw`: current. live page on the publisher’s own site, with no retirement notice.
- `paloalto-rulebase-best-practices`: current. live page on the publisher’s own site, with no retirement notice.
- `paloalto-security-rules`: current. live page on the publisher’s own site, with no retirement notice.
- `paloalto-stateful-firewall`: current. live page on the publisher’s own site, with no retirement notice.
- `rfc-1918`: current. RFC Editor record: Best Current Practice, not obsoleted. Updated by RFC 6761, which concerns special-use domain names and leaves the address blocks alone.
- `rfc-3022`: current. RFC Editor record: Informational, not obsoleted, no updates.
- `rfc-4251`: current. RFC Editor record: Proposed Standard, not obsoleted. Updated by RFC 8308 (extension negotiation) and RFC 9141 (reference links); neither touches the claims.
- `rfc-4632`: current. RFC Editor record: Best Current Practice, not obsoleted, no updates.
- `rfc-791`: current. RFC Editor record: Internet Standard, not obsoleted. Updated by RFC 1349, RFC 2474 and RFC 6864 (type of service and identification fields); the address fields are unchanged.
- `rfc-9110`: current. RFC Editor record: Internet Standard, not obsoleted, no updates.
- `rfc-9293`: current. RFC Editor record: Internet Standard, not obsoleted, no updates.

## Limit overrides

None.
