```json fact-check
{
  "slug": "subnetting",
  "hash": "00c22b84ffab18265a49bdfdeeb4fd1c6ca761ff2caa86094250d91e01d4d16d",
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
    "units[0].overview.facts[0] (Overview fact \"Written as\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Mask\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Usable addresses\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Addresses here\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"Defined in\")": "✅",
    "units[0].steps[0] (step \"portions\")": "✅",
    "units[0].steps[0].facts[0] (step \"portions\", fact \"Address\")": "✅",
    "units[0].steps[0].facts[1] (step \"portions\", fact \"Network portion\")": "✅",
    "units[0].steps[0].facts[2] (step \"portions\", fact \"Host portion\")": "✅",
    "units[0].steps[0].facts[3] (step \"portions\", fact \"Whole address\")": "✅",
    "units[0].steps[0].events[0] (event \"address\")": "✅",
    "units[0].steps[0].events[1] (event \"network-part\")": "✅",
    "units[0].steps[0].events[2] (event \"host-part\")": "✅",
    "units[0].steps[1] (step \"subnet-mask\")": "✅",
    "units[0].steps[1].facts[0] (step \"subnet-mask\", fact \"Mask\")": "✅",
    "units[0].steps[1].facts[1] (step \"subnet-mask\", fact \"In bits\")": "✅",
    "units[0].steps[1].facts[2] (step \"subnet-mask\", fact \"Prefix length\")": "✅",
    "units[0].steps[1].facts[3] (step \"subnet-mask\", fact \"Written\")": "✅",
    "units[0].steps[1].events[0] (event \"mask-24\")": "✅",
    "units[0].steps[1].events[1] (event \"prefix-24\")": "✅",
    "units[0].steps[2] (step \"network-broadcast\")": "✅",
    "units[0].steps[2].facts[0] (step \"network-broadcast\", fact \"Network address\")": "✅",
    "units[0].steps[2].facts[1] (step \"network-broadcast\", fact \"Broadcast address\")": "✅",
    "units[0].steps[2].facts[2] (step \"network-broadcast\", fact \"Usable addresses\")": "✅",
    "units[0].steps[2].facts[3] (step \"network-broadcast\", fact \"Usable range\")": "✅",
    "units[0].steps[2].events[0] (event \"network-24\")": "✅",
    "units[0].steps[2].events[1] (event \"broadcast-24\")": "✅",
    "units[0].steps[2].events[2] (event \"usable-24\")": "✅",
    "units[0].steps[3] (step \"borrowing-bits\")": "✅",
    "units[0].steps[3].facts[0] (step \"borrowing-bits\", fact \"Mask\")": "✅",
    "units[0].steps[3].facts[1] (step \"borrowing-bits\", fact \"Cut from one /24\")": "✅",
    "units[0].steps[3].facts[2] (step \"borrowing-bits\", fact \"Design’s subnet\")": "✅",
    "units[0].steps[3].facts[3] (step \"borrowing-bits\", fact \"Usable addresses\")": "✅",
    "units[0].steps[3].events[0] (event \"mask-26\")": "✅",
    "units[0].steps[3].events[1] (event \"subnets-26\")": "✅",
    "units[0].steps[3].events[2] (event \"network-26\")": "✅",
    "units[0].steps[3].events[3] (event \"broadcast-26\")": "✅",
    "units[0].steps[4] (step \"local-remote\")": "✅",
    "units[0].steps[4].facts[0] (step \"local-remote\", fact \"Laptop\")": "✅",
    "units[0].steps[4].facts[1] (step \"local-remote\", fact \"Printer\")": "✅",
    "units[0].steps[4].facts[2] (step \"local-remote\", fact \"Design PC\")": "✅",
    "units[0].steps[4].facts[3] (step \"local-remote\", fact \"Default gateway\")": "✅",
    "units[0].steps[4].events[0] (event \"same-subnet\")": "✅",
    "units[0].steps[4].events[1] (event \"different-subnet\")": "✅",
    "units[0].steps[5] (step \"point-to-point\")": "✅",
    "units[0].steps[5].facts[0] (step \"point-to-point\", fact \"Mask\")": "✅",
    "units[0].steps[5].facts[1] (step \"point-to-point\", fact \"This subnet\")": "✅",
    "units[0].steps[5].facts[2] (step \"point-to-point\", fact \"Usable addresses\")": "✅",
    "units[0].steps[5].facts[3] (step \"point-to-point\", fact \"Typical use\")": "✅",
    "units[0].steps[5].events[0] (event \"mask-30\")": "✅",
    "units[0].steps[5].events[1] (event \"network-30\")": "✅",
    "units[0].steps[5].events[2] (event \"usable-30\")": "✅",
    "units[0].steps[0].deep[0] (step \"portions\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"subnet-mask\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"network-broadcast\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"borrowing-bits\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"local-remote\", Go deeper)": "✅",
    "units[0].steps[5].deep[0] (step \"point-to-point\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.lead[1] (\"lead-2\")": "✅",
    "units[0].learn.terms[0] (\"term-network\")": "✅",
    "units[0].learn.terms[1] (\"term-host\")": "✅",
    "units[0].learn.terms[2] (\"term-mask\")": "✅",
    "units[0].learn.terms[3] (\"term-prefix\")": "✅",
    "units[0].learn.terms[4] (\"term-netaddr\")": "✅",
    "units[0].learn.terms[5] (\"term-broadcast\")": "✅",
    "units[0].learn.terms[6] (\"term-subnet\")": "✅",
    "units[0].learn.terms[7] (\"term-borrow\")": "✅",
    "units[0].learn.terms[8] (\"term-gateway\")": "✅",
    "units[0].learn.terms[9] (\"term-p2p\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-block\", Learn's Go deeper)": "⚠️",
    "units[0].learn.facts[0] (\"fact-25\")": "⚠️",
    "units[0].learn.facts[1] (\"fact-26\")": "⚠️",
    "units[0].learn.facts[2] (\"fact-27\")": "⚠️",
    "units[0].learn.facts[3] (\"fact-28\")": "⚠️",
    "units[0].learn.facts[4] (\"fact-29\")": "⚠️",
    "units[0].learn.facts[5] (\"fact-30\")": "⚠️",
    "units[0].learn.facts[6] (\"fact-defined\")": "✅",
    "units[0].learn.facts[7] (\"fact-bits\")": "✅",
    "units[0].learn.facts[8] (\"fact-usable\")": "✅",
    "units[0].learn.facts[9] (\"fact-borrow\")": "✅",
    "units[0].learn.facts[10] (\"fact-examples\")": "✅",
    "units[0].learn.facts[11] (\"fact-cidr\")": "✅",
    "units[0].learn.facts[12] (\"fact-osi\")": "✅",
    "units[0].practice[0].options[0] (question \"usable-26\")": "✅",
    "units[0].practice[0].options[1] (question \"usable-26\")": "✅",
    "units[0].practice[0].options[2] (question \"usable-26\")": "✅",
    "units[0].practice[1].options[0] (question \"via-router\")": "✅",
    "units[0].practice[1].options[1] (question \"via-router\")": "✅",
    "units[0].practice[1].options[2] (question \"via-router\")": "✅",
    "units[0].practice[2].options[0] (question \"why-30\")": "✅",
    "units[0].practice[2].options[1] (question \"why-30\")": "✅",
    "units[0].practice[2].options[2] (question \"why-30\")": "✅",
    "units[0].practice[0].prompt (question \"usable-26\")": "✅",
    "units[0].practice[1].prompt (question \"via-router\")": "✅",
    "units[0].practice[2].prompt (question \"why-30\")": "✅"
  },
  "sources": [
    { "id": "cisco-host-subnet-quantities", "current": true, "checked": "2026-12-26" },
    { "id": "cisco-ip-subnets", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-network-layers", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-osi", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-tcpip-subnetting", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1122", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1812", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1918", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-2131", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-2644", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-3021", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-4632", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-5737", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-791", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-826", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-919", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-950", "current": true, "checked": "2026-12-26" }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-26",
    "count": 160,
    "digest": "263c8ab256a0517d324c88b232523581c60ed4e64c85510528554cb2ce92b9bb",
    "files": {
      "cloudflare-network-layers": "048e93c675a2e21e33c7a1f514a1a4f53ad46c4f794873f523afac3f9bb123ee",
      "microsoft-osi": "c0b92f0ae90dae1a0ad2b52d38592e6150dcfd9692ac09091478aff5008c8ae6",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "rfc-950": "59294d6dbdfcb02589d00ba66386261f8c6e714d8b3f3d2e37b39424f5c9a795",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "cisco-ip-subnets": "4f0d16575820f2fe05370ef7747801304dbbe2fc83aed5f61839f2e178bc86e3",
      "microsoft-tcpip-subnetting": "5e1698ee44b04d507ec13a5926e35486aadf7c274d2273e8d7e6647169ba2f6e",
      "rfc-4632": "13694a39f586eb2054407780edccdf7c39332e57f067c8008bba4326bfc24fa9",
      "rfc-1812": "72c2c27fecd3eef085f978a8c0ee5f364877708bfc0251af1c8437b56ad2f56d",
      "cisco-host-subnet-quantities": "22b17eefa6715ded9e2e86bbbd85066964895fd7b90a471c055ad292e693e4c6",
      "rfc-3021": "e19bf6ce80f4d5c9f82c2b7c08802bf8a1b8f8f00fea348dffac1142646861e7",
      "rfc-2131": "a043b705785b81762505ded4cf71d61392b2b1da2b4ce1e32c13bc984de5f4a5",
      "rfc-826": "01bc62fe6a37e90f1246ac43e8e145f1322b4ed1474836145c3da93d2bd3c8a6",
      "rfc-2644": "aab4831f1d657eacbf81510d2e8c282db55549b72a1222ee8fc3871b390716cb",
      "rfc-5737": "9d16217614a74a9b064eff900e5cd07a525793cf8227dca1267100e880f0c410",
      "rfc-1918": "56c43465298772bc4d899923f1785b7b7bf8dd2c9f2f9a53422800ddc5cf9337",
      "rfc-919": "37d6bdb202cd4336e0922b862dbcff0516cd0d7cfa5219d0109e16545b1df64e"
    }
  },
  "items": {
    "title": "e7357447bad7fe3adf2a91c945ed203a98f6023806c5cea63ec8adc6ed6cf27d",
    "units[0].name": "dba6d5c4d235bfdc9ac2f17f0d10f1d874d013694b6a5a241f0f02c7c6b4ad5f",
    "units[0].osi": "f37ec550a1d3562e1cd1277485d5320927d5059f6c98e868b2518dcbbf74c99f",
    "backing (the lesson's subtitle and summary)": "d18dbab90d1392731fcd34094638eb4cf4451296b09b19b73180c7040b9fcc1c",
    "units[0].backing (the unit's full name and purpose)": "b9d37b5bc75938d8e84650e9175b6e2d5359bc927e593f607f759186c561e964",
    "units[0].scene.backing (the scene)": "4dc9410a8246ed0b2519334e1aaaf5db83ae44757387fb452f5f454ea6d37577",
    "units[0].overview.hookBacking (the Overview hook)": "adbf201c98f35008eb2097e63ac09425897ca7d59a75d2a1a3df0b660ee7b3d9",
    "units[0].overview.backing (the Overview description)": "4dc4bc7e52d75b3b0ddaedc3e844a5dece329b11feb6e71118e102e7a83507e3",
    "units[0].overview.facts[0] (Overview fact \"Written as\")": "ca61ce190edab7f589c9c32896cbffa5af90b79718a598df3ff1186cc78ae2e2",
    "units[0].overview.facts[1] (Overview fact \"Mask\")": "dce468bd3556a897289fb14de477d7e11ee8757e54d2d7b8b3e6fb8a6bdd1401",
    "units[0].overview.facts[2] (Overview fact \"Usable addresses\")": "031667f551cebbb751117b800e33a5128cc9ddd582c49b4e5626a8aa9c7f3e8e",
    "units[0].overview.facts[3] (Overview fact \"Addresses here\")": "a2b6bcde23aa3b0da2392b467ba548cdc648ef82d3ac9367285d66798cbaa717",
    "units[0].overview.facts[4] (Overview fact \"Defined in\")": "07102b7c3685baebfee6ad0489539f0345953b2f5276bd3fe74d6b075ac476a2",
    "units[0].steps[0] (step \"portions\")": "a8d07b99acda181cacab72659f3ede000434f97fd40fa133954f744dddd7a11f",
    "units[0].steps[0].facts[0] (step \"portions\", fact \"Address\")": "312e17888e55d9772b4420c70a0cc567d7cc60f72d31b7fec2291ce7a682c991",
    "units[0].steps[0].facts[1] (step \"portions\", fact \"Network portion\")": "cdcf341bda77b9521e65779c746cd386c3e86a4b44384a2e9dad0a790506c67c",
    "units[0].steps[0].facts[2] (step \"portions\", fact \"Host portion\")": "038da28cea587fc03e0f8eccfbdb851dcf0bfd36452b12de209a9baf6517d936",
    "units[0].steps[0].facts[3] (step \"portions\", fact \"Whole address\")": "f742cd6c14503e698f53cb6729e4dcdf03ba268a58a843f2c1189c5af464091f",
    "units[0].steps[0].events[0] (event \"address\")": "1f0fe72cfe5509ed7887270008a6a5d16bdbcb8e0322e670cb53dcab6e350df4",
    "units[0].steps[0].events[1] (event \"network-part\")": "2f8f73d72c25a2408f986f8eaa93e3b05eb700dede0232022eb0ca1932624c4b",
    "units[0].steps[0].events[2] (event \"host-part\")": "7aad52cc46ae1a55390df8bef5fc85503c3894ce633cea12391b8508d3b029af",
    "units[0].steps[1] (step \"subnet-mask\")": "c0165f9958f830316f82b46e8fcf19f6e48fd18f1f503f476ea9e2076c4ab44e",
    "units[0].steps[1].facts[0] (step \"subnet-mask\", fact \"Mask\")": "b17265cdec6db3d999f64fe5613e3f175979b3ffe7959b07ef7bf7274741071e",
    "units[0].steps[1].facts[1] (step \"subnet-mask\", fact \"In bits\")": "ccdc1d8b837fdd50e2e1f50634e6ff491b187d09f334e66793cfb030647039fd",
    "units[0].steps[1].facts[2] (step \"subnet-mask\", fact \"Prefix length\")": "2d494f02e82006fb1d28ef437326c68fbcef011e1663ee5660b684cce0b8fdf4",
    "units[0].steps[1].facts[3] (step \"subnet-mask\", fact \"Written\")": "2b59e7018198e16e1312df88364a81a3cf4fd2b67b41a68cb694918bbf21e3f5",
    "units[0].steps[1].events[0] (event \"mask-24\")": "eeefde3fd49c2748f759660e2f7f89270c64ab827be97226b7e707f425edd9f0",
    "units[0].steps[1].events[1] (event \"prefix-24\")": "e9803b57d28242239685524a7c2c15035e3a8eb4d2b488c06ff375e5fb78f4f9",
    "units[0].steps[2] (step \"network-broadcast\")": "be3c48acbc8f7510a49b623a8043aa5ad4fa7cee1e0126beedf7df02d72f7ec8",
    "units[0].steps[2].facts[0] (step \"network-broadcast\", fact \"Network address\")": "c345e55b7e51768573deb3755ab98876de67198f0c37d3cc8d91d7e676039a51",
    "units[0].steps[2].facts[1] (step \"network-broadcast\", fact \"Broadcast address\")": "851b1294b0f5ea82dbf02e3688cd596fecf8cb32e6ed0f981d6b672216fbdcfc",
    "units[0].steps[2].facts[2] (step \"network-broadcast\", fact \"Usable addresses\")": "87b65e34f3c74c9ce0344f56adb69656974b9e902b53d6c2db5f4cf78519f345",
    "units[0].steps[2].facts[3] (step \"network-broadcast\", fact \"Usable range\")": "790f6dfb617566b31b42e95a4e480cc7ea46f26a11857199e7a8a48cc660f0ba",
    "units[0].steps[2].events[0] (event \"network-24\")": "516e77349036cdeb4858b8c7468207125b7774544bd882d8ae567e477f961c9e",
    "units[0].steps[2].events[1] (event \"broadcast-24\")": "e074b0446f514bd568833afbc5206343caadfbb9acafc8e2e159558d226b6b06",
    "units[0].steps[2].events[2] (event \"usable-24\")": "578913aa5c6931c412ac9f1b7cfd7a8c12510a452acedb6623b8f20d4c32ca2e",
    "units[0].steps[3] (step \"borrowing-bits\")": "bee601de352dd4f5d5942f07081cb700636ae98127c01e72b60b70a6801353ae",
    "units[0].steps[3].facts[0] (step \"borrowing-bits\", fact \"Mask\")": "981d5d1c1a3e482dd8af7a26d3bfaf80f71d60f18ea4b514f401667486314f49",
    "units[0].steps[3].facts[1] (step \"borrowing-bits\", fact \"Cut from one /24\")": "682fe5a46fcfb3cd42b3279e81138b0994c5fae20606204e84fd9db61b055224",
    "units[0].steps[3].facts[2] (step \"borrowing-bits\", fact \"Design’s subnet\")": "ad087193988041a4794c89bd92053992731e3812ffdfd5e60533ba135eede0b4",
    "units[0].steps[3].facts[3] (step \"borrowing-bits\", fact \"Usable addresses\")": "498ba74c92e06010fc763252a61eb1026306dfc7d6d20d902ee1cc96062dde35",
    "units[0].steps[3].events[0] (event \"mask-26\")": "6de5575fca5d255bcd6865079816fb4f70a89371bfaef46eaa01036724657808",
    "units[0].steps[3].events[1] (event \"subnets-26\")": "820f5cd1ab77b9a220d7fbadac7d9840e25783a561e88e538716310ac32ec495",
    "units[0].steps[3].events[2] (event \"network-26\")": "e646c2ee56c218c7e2baee4ccbace8903417d82f28f66cf9fc8a10c6c89290a3",
    "units[0].steps[3].events[3] (event \"broadcast-26\")": "fefa8fa56f9abaff5ad377c2339dec5ec71a699f73866c83df90f95e96c3e434",
    "units[0].steps[4] (step \"local-remote\")": "be01cf0e7630f934d8a3403f8cfcd9070598838642326ad96696ecacf437f285",
    "units[0].steps[4].facts[0] (step \"local-remote\", fact \"Laptop\")": "1aea63567b55fa17fe73d3f5401508d6662a3784517f21238485fb5405bc4e79",
    "units[0].steps[4].facts[1] (step \"local-remote\", fact \"Printer\")": "8bf7fc242db92b78435e6ac2841974c1c0cfa8e655429d8045532bc8e89dd1c2",
    "units[0].steps[4].facts[2] (step \"local-remote\", fact \"Design PC\")": "88f9ad8ee991e7a32b54adc33847f9ef07e84c8f93eeb14972a689d6b41aa731",
    "units[0].steps[4].facts[3] (step \"local-remote\", fact \"Default gateway\")": "0da78ee698374c6d370f414e05a6c94d94d21cd684887a6cacf5088f27efef36",
    "units[0].steps[4].events[0] (event \"same-subnet\")": "fc226a2b41c52982c8860ec61b9e41e04df4a9f8573dd0feb9e620099af97c94",
    "units[0].steps[4].events[1] (event \"different-subnet\")": "487d42ff54a921689bbc969583356b1368bb745b6cf1f9648a4a544a3b4afb55",
    "units[0].steps[5] (step \"point-to-point\")": "d139fffebc593c2c60d10eb2511b41656cdf90a755562f3bfdc827607fbc7381",
    "units[0].steps[5].facts[0] (step \"point-to-point\", fact \"Mask\")": "fe7a0915c17557d6e235790ef9ca5505c27ab36c3f73d5ec54d73580bfafe19b",
    "units[0].steps[5].facts[1] (step \"point-to-point\", fact \"This subnet\")": "ed119a113bb642f588b4548b2a66e53ee7ac50529c02ff32f569204256bdeb15",
    "units[0].steps[5].facts[2] (step \"point-to-point\", fact \"Usable addresses\")": "11202ef8047d0e89eba8db828417a471afd3d4511c5b3c57980d6bc96dcd9e26",
    "units[0].steps[5].facts[3] (step \"point-to-point\", fact \"Typical use\")": "2aa2d40669b75aba3d362930556487d7c99dd60084eadba8c94d2536867048a0",
    "units[0].steps[5].events[0] (event \"mask-30\")": "1eaed9c8b47c6f8957803abebf987035c4e1c88d3f8b9f631f19c6a28e5b9acd",
    "units[0].steps[5].events[1] (event \"network-30\")": "e2cd46ddc18b7ae4213639812d4b99af9fdec06d885e4accf6d36674ee58fb0c",
    "units[0].steps[5].events[2] (event \"usable-30\")": "00fdd26b69e9c07e9f7fe4e33d36a18eb10a1b4752d6012797dfed992ba14109",
    "units[0].steps[0].deep[0] (step \"portions\", Go deeper)": "069402f9dd7296a86f51d5766f6e231243382faf620dad706ca6cb6869a4e227",
    "units[0].steps[1].deep[0] (step \"subnet-mask\", Go deeper)": "befc37792eeb7cb2c778c5121a36a6f21930d391d72e7679882009a0ae1bf675",
    "units[0].steps[2].deep[0] (step \"network-broadcast\", Go deeper)": "40c2a95e1cf891778e064b6efe93502117695fc5e874e9bc11100cd246adf35b",
    "units[0].steps[3].deep[0] (step \"borrowing-bits\", Go deeper)": "d5a03afbf28bb5ca670678281b57d2c0507a480001cd9afa3c615f3749605b4f",
    "units[0].steps[4].deep[0] (step \"local-remote\", Go deeper)": "7381a20546019417d5d26d8aeac1006433fd5af1bfd9bf6150f04bfd2d350afc",
    "units[0].steps[5].deep[0] (step \"point-to-point\", Go deeper)": "3bcea8d5da42df946eec23c90ddaf313494996cf8f8d12f2c901498ca19ce5bd",
    "units[0].learn.lead[0] (\"lead-1\")": "d8ba13a613bf982b5e985c7b2f8af76ad1f46c5d7d48e9111aa3283cbabdff9a",
    "units[0].learn.lead[1] (\"lead-2\")": "f961ee0e702249afed25a700d49b55b917b2cc59387e0e8858b53a8919352332",
    "units[0].learn.terms[0] (\"term-network\")": "d685fee845a8231cf0171c5703ae9514161b1b0d350b70139a2eb69419f69d37",
    "units[0].learn.terms[1] (\"term-host\")": "c3027113225a8bae08353480641da175b5028c3807eaca62965e5a3a66c3b763",
    "units[0].learn.terms[2] (\"term-mask\")": "a56c38cb8bce0ffecf58d261699d1198a17eb4a35008eb25d0848d59eaf1d474",
    "units[0].learn.terms[3] (\"term-prefix\")": "cf44b15754e28a7f1d9fafeb1c9927643b946dd685e2d52e4d8d4c60faa53777",
    "units[0].learn.terms[4] (\"term-netaddr\")": "744f1245a75e5e7a9f7a270cc5064b73a6696827089b778a3b50633f44c3bb56",
    "units[0].learn.terms[5] (\"term-broadcast\")": "1001df0b9f465d993433cb1691f55b481cd94424d86a702d316db37559f01f92",
    "units[0].learn.terms[6] (\"term-subnet\")": "c63364ed27859d76f6a41e7915bf1ac92918cc6d14373df3c1548acf759f195b",
    "units[0].learn.terms[7] (\"term-borrow\")": "0ec3a50f3fb527ec4160ae451f6b1f58719ffb1d5d58746726f3fb7dc998bc2d",
    "units[0].learn.terms[8] (\"term-gateway\")": "6ad18cd3dac67166697faf2e49fc43f70352fe3c4d23e86b4dfb9bb73a7520c8",
    "units[0].learn.terms[9] (\"term-p2p\")": "bd39db9fff87bd86eb7c5f2c6b1d170a56d2b6adb973578bc18048b30a63b030",
    "units[0].learn.pattern (\"pattern\")": "466d846433bba57739bd9ef54e3e1a8678a946d6ca0025185fdf4431994b5f7f",
    "units[0].learn.why[0] (\"why-1\")": "1ffe0171f06b05c052098bf233b5339a482896f6bde36a8bb731dac0b507c84c",
    "units[0].learn.why[1] (\"why-2\")": "80ac6a04db4673065dd9855058473fa77bf69d9b39173669bb073185be6d288f",
    "units[0].learn.deep[0] (\"deep-block\", Learn's Go deeper)": "18012059a25cbd095775faec836aefc7c0809b43fd6f5997817560d8ccd9f527",
    "units[0].learn.facts[0] (\"fact-25\")": "4f2cc98e927b36d32e4fb271a6c37d6673fdc3ac6d37db6b8c7eb8edee2fa4a8",
    "units[0].learn.facts[1] (\"fact-26\")": "650fd6159f804b8e9cb8d33188215aa9bbbdf5d12540698d5f2222eded2b850c",
    "units[0].learn.facts[2] (\"fact-27\")": "46c6a1a0232edb60b9b676bd99619b2ec2a1667e1c8fdc39bdc5f6970dd7f8ad",
    "units[0].learn.facts[3] (\"fact-28\")": "f621fc27b1bf7e5191af74563b00386c8c904e9b840a2bed342992a7cd2db14c",
    "units[0].learn.facts[4] (\"fact-29\")": "396a125c62f916b8b766036321b783b25595b1717ef31ed7971f63f3531e90c0",
    "units[0].learn.facts[5] (\"fact-30\")": "92ddd2571ba33f56e911a8ce1b07fc48359761176d2ac4649456ff0a3571b8cb",
    "units[0].learn.facts[6] (\"fact-defined\")": "5bbcb950c6120891a0a990e03ccc30791b06d84738a56ac2e984b0c8f3ea6e31",
    "units[0].learn.facts[7] (\"fact-bits\")": "2e09fd63006d3cec37e4a04493fe48c18204a9474708214f2bab4ea4d2475cb5",
    "units[0].learn.facts[8] (\"fact-usable\")": "c68ef68033a320465b4842f134eb288ad503d649c01ef42e4f21d3c94faddd0a",
    "units[0].learn.facts[9] (\"fact-borrow\")": "43d4fdaffe3ade39dad61f38b8e4ae51e110090527a000b3437ca527ced95171",
    "units[0].learn.facts[10] (\"fact-examples\")": "c1d403b371b965186c9e84e8a73c5e890032838057b8e2b4cd45b57587f8de41",
    "units[0].learn.facts[11] (\"fact-cidr\")": "b0041165a4f437e792acd1514dd6a4621ca45eef033784978ca5a55bcdbbeb09",
    "units[0].learn.facts[12] (\"fact-osi\")": "fa5c37f0e8bf44fbb1bca88831a4d430cd0a64b104c19a13f444199b6ffc6a17",
    "units[0].practice[0].options[0] (question \"usable-26\")": "c636f7ef0a2775d3d4b0d05d1c4ef1fc10598e2a71eaf7e5158eab5089855e33",
    "units[0].practice[0].options[1] (question \"usable-26\")": "8200fce91a8c1e22e155d6cca585c7a3f8c1812175bb7aa7b095a16f6867677c",
    "units[0].practice[0].options[2] (question \"usable-26\")": "ee334de89221f62db178715a586de2b8a3c4ad792e8f9da73e0b292ce55fd28b",
    "units[0].practice[1].options[0] (question \"via-router\")": "98e45cf1fc8bf692f6d7a0c861016cefd93d87bf77d303bf102e2d0d6de311ad",
    "units[0].practice[1].options[1] (question \"via-router\")": "ed986fdab477433bebdc67c9d591e896baacfe804483100b9719c2431b56b01c",
    "units[0].practice[1].options[2] (question \"via-router\")": "062df49b5f5170d69e2d4d91ee27953fb7227c1c3e83259049ed5abe9cb6b969",
    "units[0].practice[2].options[0] (question \"why-30\")": "0a42b4acc0d45912a8b9877bfe745e359dccaaeda5aa7213089774b68247cd58",
    "units[0].practice[2].options[1] (question \"why-30\")": "215988f8f0bc182c2ec6bbd1dc6dccf9ad3a3816c78fc64e7e63b4689346b3dd",
    "units[0].practice[2].options[2] (question \"why-30\")": "252aa2a323fdf51bf108e8480b5584b65113b9b4d15a83bc986a0ba1c7bfa3e1",
    "units[0].practice[0].prompt (question \"usable-26\")": "684c1f37c89c8e6d18ee943733b32a4dd902b46a4379781f8d58f04573e688a2",
    "units[0].practice[1].prompt (question \"via-router\")": "529bd1e1e284aaaa9b26920e60d5a800e5a61192c9dbe16fdc45bab26d1440d1",
    "units[0].practice[2].prompt (question \"why-30\")": "55550df8bd20e584fcefff067a776bbb9e224f20e5a353fd9cac33b2a8ed9fa9"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: subnetting

107 items: 100 ✅, 7 ⚠️, 0 ❌.

I found no false number, name or outcome in the lesson. The seven ⚠️ are all about confirmation: each states a network fact that only one of that item's own citations gives.

## Claims

### units[0].osi — ✅

Text: layer 3.

- `cloudflare-network-layers` §Network Layers
  > 3 Network layer … IP, GRE, any packet/protocol
- `microsoft-osi` §Transport layer
  > if the network layer is unreliable or supports datagrams (as with TCP/IP's IP layer or NWLink's IPX layer)
- `rfc-1122` §3.2.1.3
  > A host MUST support the subnet extensions to IP [IP:3].
- `rfc-950` §2.1
  > For example, the Internet address might be interpreted as: <network-number><subnet-number><host-number>
- Note: two vendors independently place IP at the network layer, and the two RFCs make subnetting part of IP addressing. Neither RFC names an OSI layer.
- Note: both vendor pages are live. Neither RFC is obsoleted.

### units[0].steps[0].deep[0] (step "portions", Go deeper) — ✅

Text: Each of the four numbers is one byte: 8 bits, so it runs from 0 to 255. 192 is 11000000 and 10 is 00001010. Nothing in the address itself says where the network part ends. That is the mask’s job, in the next step.

- `rfc-791` §2.3
  > Addresses are fixed length of four octets (32 bits).
- `cisco-ip-subnets` §Understand IP Addresses
  > The value in each octet ranges from 0 to 255 decimal, or 00000000 - 11111111 binary.
- `microsoft-tcpip-subnetting` §IP addresses, networks and hosts
  > These 8-bit sections are known as octets. The example IP address, then, becomes 11000000.10101000.01111011.10000100.
- `microsoft-tcpip-subnetting` §Subnet mask
  > Unless you have more information, the network and host addresses above can't be determined. This information is supplied in another 32-bit number called a subnet mask.
- `rfc-4632` §3.1
  > In the simplest sense, the change from Class A/B/C network numbers to classless prefixes is to make explicit which bits in a 32-bit IPv4 address are interpreted as the network number (or prefix)
- `microsoft-tcpip-subnetting` §Glossary
  > They have a range of 00000000-11111111 that correspond to the decimal values 0-255.
- Note: RFC 791 defines the IPv4 address format. RFC 4632 defines the classless prefix, which makes the network length something stated beside the address.
- Note: the two binary conversions are plain arithmetic. Microsoft's worked address shows the first, and Cisco's example address shows the second.
- Note: RFC 791 also describes address classes, where the first bits did give the network length. RFC 4632 replaced that scheme, so the claim describes current practice. RFC 791's updates concern other header fields.

### units[0].steps[1].deep[0] (step "subnet-mask", Go deeper) — ✅

Text: Writing /24 is called CIDR notation, from Classless Inter-Domain Routing. A mask’s ones always come first and never mix with its zeros, so the prefix length says everything the mask does. Common pairs: /8 is 255.0.0.0, /16 is 255.255.0.0 and /24 is 255.255.255.0.

- `rfc-4632` §3.1
  > In CIDR notation, a prefix is shown as a 4-octet quantity, just like a traditional IPv4 address or network number, followed by the "/" (slash) character, followed by a decimal value between 0 and 32 that describes the number of significant bits.
- `rfc-4632` §Abstract
  > This document obsoletes the original Classless Inter-domain Routing (CIDR) spec in RFC 1519
- `rfc-1812` §2.2.5.1
  > The length of the prefix equals the number of ones in the subnet mask. This document assumes that all subnet masks are expressible as prefix lengths.
- `rfc-1812` §2.2.5.2
  > Architecturally correct subnet masks are capable of being represented using the prefix length description.
- `microsoft-tcpip-subnetting` §Subnet mask
  > Almost all decimal subnet masks convert to binary numbers that are all ones on the left and all zeros on the right.
- `cisco-ip-subnets` §CIDR
  > Length means the number of left-most contiguous mask bits that are set to one.
- `cisco-ip-subnets` §Network Masks
  > Class A: 255.0.0.0 Class B: 255.255.0.0 Class C: 255.255.255.0
- Note: RFC 4632 defines CIDR and its slash notation, and is the current document for both.
- Note: the claim leaves out the old, rare masks with mixed bits, which Microsoft's wording allows for. The CIDR standard has no such masks, so the absolute holds in ordinary and current use.

### units[0].steps[2].deep[0] (step "network-broadcast", Go deeper) — ✅

Text: Up to a /30, the number of usable addresses is 2 to the power of the host bits, minus 2. A broadcast reaches every device on the network, which is how DHCP finds a server and ARP finds the hardware address of a device on the same network. Routers don’t pass broadcasts on, so a broadcast never leaves its network.

- `cisco-host-subnet-quantities` §Subnet Example
  > A host portion with all zeros is network number itself, and a host portion with all ones is reserved for broadcast on that subnet, this leaves the effective number of hosts to 4194302
- `rfc-3021` §2.1
  > In a point-to-point link with a 31-bit subnet mask, the two addresses above MUST be interpreted as host addresses.
- `microsoft-tcpip-subnetting` §Subnetting
  > The 255 address (in binary notation, a host address of all ones) is used to broadcast a message to every host on a network. Just remember that the first and last address in any network or subnet can't be assigned to any individual host.
- `rfc-1812` §4.2.2.11
  > A datagram with this destination address will be received by every host and router on the connected physical network, but will not be forwarded outside that network.
- `rfc-2131` §3.1
  > The client broadcasts a DHCPDISCOVER message on its local physical subnet.
- `rfc-826` §Packet Generation
  > It then causes this packet to be broadcast to all stations on the Ethernet cable originally determined by the routing mechanism.
- `rfc-1812` §5.3.5.1
  > Limited broadcasts MUST NOT be forwarded.
- `rfc-2644` §3
  > These options MUST default to blocking receipt and blocking forwarding of network-prefix-directed broadcasts.
- Note: RFC 3021 defines the /31 exception, RFC 2131 defines DHCP's discovery, RFC 826 defines ARP's request, RFC 1812 defines how routers treat local broadcasts, and RFC 2644 defines the current default for directed ones.
- Note: the claim leaves out two exceptions. A router can be configured to forward directed broadcasts, and a DHCP relay can pass a request on in a message of its own. The broadcast itself still stops at the router.

### units[0].steps[3].deep[0] (step "borrowing-bits", Go deeper) — ✅

Text: Each borrowed bit doubles the number of subnets and halves their size. At /26 the 6 host bits give 64 addresses, 62 of them usable. The mask’s last number, 192, is 256 minus 64, the block size, and every subnet starts at a multiple of it. The router now needs an address in each subnet: here .1, .65, .129 and .193.

- `cisco-ip-subnets` §Understand Subnetting
  > Any device, or gateway, that connects n networks/subnetworks has n distinct IP addresses, one for each network / subnetwork that it interconnects.
- `cisco-ip-subnets` §Understand Subnetting
  > The more host bits you use for a subnet mask, the more subnets you have available. However, the more subnets available, the less host addresses available per subnet.
- `rfc-1812` §2.2.7
  > Traditionally, each network interface on an IP host or router has its own IP address.
- `rfc-4632` §3.1
  > n.n.n.x/26              64       67108864
  > n.n.n.x/25             128       33554432
- `rfc-4632` §3.1
  > x is a 1- to 7-bit value, based on the prefix length, shifted into the most significant bits of the octet and converted into decimal form; the least significant bits of the octet are zero.
- `cisco-host-subnet-quantities` §Class C Host/Subnet Table
  > 2 255.255.255.192 4 62 /26
- `microsoft-tcpip-subnetting` §Subnetting
  > The subnet mask 255.255.255.192 gives you four networks of 62 hosts each.
- `microsoft-tcpip-subnetting` §Subnetting
  > the four networks 192.168.123.0, 192.168.123.64, 192.168.123.128 and 192.168.123.192.
- Note: RFC 4632 defines the prefix sizes and where each block starts. Its table shows the doubling and halving row by row.
- Note: the claim leaves out unnumbered point-to-point lines, where a router interface has no address. The four router addresses are examples.

### units[0].steps[4].deep[0] (step "local-remote", Go deeper) — ✅

Text: The comparison is a bitwise AND: each address with the laptop’s own mask. If the results match, the laptop finds the printer’s hardware address with ARP and sends to it directly. If not, it sends to its default gateway, 192.168.1.1, and the router passes it on. At /24 the same two addresses would be on one network and talk directly.

- `rfc-950` §2.2
  > IF bitwise_and(dg.ip_dest, my_ip_mask) = bitwise_and(my_ip_addr, my_ip_mask)
- `cisco-ip-subnets` §Sample Exercise 1
  > this is equivalent to when you perform a logical AND between the mask and address
- `rfc-1122` §3.3.1.1
  > If the IP destination address bits extracted by the address mask match the IP source address bits extracted by the same mask, then the destination is on the corresponding connected network, and the datagram is to be transmitted directly to the destination host.
- `rfc-826` §Packet Generation
  > to convert the <protocol type, target protocol address> pair to a 48.bit Ethernet address.
- `rfc-1122` §3.3.1.2
  > If the route cache contains no information for a particular destination, the host chooses a "default" gateway and sends the datagram to it.
- `microsoft-tcpip-subnetting` §Default gateways
  > If the result of the comparison determines the destination to be a remote host, then the computer will forward the packet to the default gateway defined in its TCP/IP properties. It's then the responsibility of the router to forward the packet to the correct subnet.
- `microsoft-tcpip-subnetting` §Subnetting
  > If you used the default Class C subnet mask of 255.255.255.0, both addresses are on the 192.168.123.0 network. However, if you use the subnet mask of 255.255.255.192, they are on different networks
- Note: RFC 950 defines the masked comparison, RFC 1122 defines the host's choice between direct sending and a gateway, and RFC 826 defines ARP.
- Note: the claim leaves out the ARP table, which can already hold the address. The gateway's address is an example.
- Note: none of the three RFCs is obsoleted, and their updates do not change these rules.

### units[0].steps[5].deep[0] (step "point-to-point", Go deeper) — ✅

Text: The link’s network address is 203.0.113.4 and its broadcast address is 203.0.113.7. Routers may instead use a /31 for links like this: RFC 3021 lets both of its 2 addresses be used, with no network or broadcast address. 203.0.113.0/24 is set aside for documentation, so these addresses are examples.

- `microsoft-tcpip-subnetting` §Glossary
  > Broadcast address--An IP address with a host portion that is all ones.
- `microsoft-tcpip-subnetting` §Glossary
  > Network address--An IP address with a host portion that is all zeros.
- `rfc-3021` §2.1
  > In a point-to-point link with a 31-bit subnet mask, the two addresses above MUST be interpreted as host addresses.
- `cisco-ip-subnets` §31-bit Subnets
  > A 30-bit subnet mask allows for four IPv4 addresses: two host addresses, one all-zeros network, and one all-ones broadcast address.
- `cisco-ip-subnets` §31-bit Subnets
  > A 31-bit subnet mask allows for exactly two host addresses, and eliminates the broadcast and all-zeros addresses
- `rfc-5737` §3
  > 203.0.113.0/24 (TEST-NET-3) are provided for use in documentation.
- Note: RFC 3021 defines /31 links and RFC 5737 defines the documentation blocks. Neither is obsoleted.
- Note: with a /30, the last two bits of 4 are 00 and of 7 are 11, so the two addresses are right.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: One office, one block of 256 addresses, cut into four smaller networks, one for each group of devices. Here is what each part was, and what it’s called.

- `rfc-4632` §3.1
  > n.n.n.0/24             256       16777216
- `microsoft-tcpip-subnetting` §Subnetting
  > In this case, you divide your network into four subnets by using a subnet mask that makes the network address larger and the possible range of host addresses smaller.
- Note: RFC 4632 defines the prefix sizes, and its table also shows four /26 blocks for each /24. The office and its groups are the lesson's example.

### units[0].learn.lead[1] ("lead-2") — ✅

Text: Before it sends, a device works out whether the other device is on its own network. It uses its mask to keep the network part of its own address and of the other one, an operation called a bitwise AND, and compares the two. If they match, the device finds the other’s hardware address with ARP and sends to it directly: that is local delivery. If not, it sends to its default gateway.

- `rfc-1122` §3.3.1.1
  > If the IP destination address bits extracted by the address mask match the IP source address bits extracted by the same mask, then the destination is on the corresponding connected network, and the datagram is to be transmitted directly to the destination host.
- `rfc-1122` §3.3.1.1
  > If not, then the destination is accessible only through a gateway.
- `rfc-950` §2.2
  > IF bitwise_and(dg.ip_dest, my_ip_mask) = bitwise_and(my_ip_addr, my_ip_mask) THEN send_dg_locally(dg, dg.ip_dest)
- `rfc-826` §Packet Generation
  > to convert the <protocol type, target protocol address> pair to a 48.bit Ethernet address.
- `microsoft-tcpip-subnetting` §Default gateways
  > If the result of this process determines the destination to be a local host, then the computer will send the packet on the local subnet. If the result of the comparison determines the destination to be a remote host, then the computer will forward the packet to the default gateway defined in its TCP/IP properties.
- Note: RFC 1122 defines the host's decision, RFC 950 defines the masked comparison and RFC 826 defines ARP.
- Note: the name for direct sending is a plain label for what these sources call sending locally. The claim leaves out static routes and a device that already has the hardware address.

### units[0].learn.terms[0] ("term-network") — ✅

Text: Network portion: The part of an address that says which network, the same for every device on it.

- `microsoft-tcpip-subnetting` §IP addresses, networks and hosts
  > The first part of an IP address is used as a network address, the last part as a host address.
- `cisco-host-subnet-quantities` §Background Information
  > The network address is used to identify the network and is common to all the devices attached to the network.
- `rfc-1122` §3.3.1.1
  > The address mask (particular to a local IP address for a multihomed host) is a 32-bit mask that selects the network number and subnet number fields of the corresponding IP address.
- Note: RFC 1122 defines how a host picks out the network fields and treats a match as the same network. That is the sense used here.

### units[0].learn.terms[1] ("term-host") — ✅

Text: Host portion: The part that says which device, or host: any device with an address.

- `microsoft-tcpip-subnetting` §IP addresses, networks and hosts
  > It uniquely identifies a host (computer or other device, such as a printer or router) on a TCP/IP network.
- `cisco-host-subnet-quantities` §Background Information
  > The host (or node) address is used to identify a particular device attached to the network.
- `microsoft-tcpip-subnetting` §Glossary
  > Host--A computer or other device on a TCP/IP network.
- Note: some standards keep the word host for end devices and leave routers out. Microsoft's use, which counts routers, is the one the claim follows.

### units[0].learn.terms[2] ("term-mask") — ✅

Text: Subnet mask: The number that marks the network part: a 1 for each network bit and a 0 for each host bit.

- `cisco-ip-subnets` §Network Masks
  > Any address bits which have corresponding mask bits set to 1 represent the network ID. Any address bits that have corresponding mask bits set to 0 represent the node ID.
- `rfc-950` §2.2
  > This is a bit-mask with bits set in the fields corresponding to the IP network number, and additional bits set corresponding to the subnet number field.
- Note: RFC 950 defines the subnet mask. Its one update deprecates some ICMP messages and does not touch the mask.

### units[0].learn.terms[3] ("term-prefix") — ✅

Text: Prefix length: The number of ones in the mask, written after a slash.

- `rfc-1812` §2.2.5.1
  > The length of the prefix equals the number of ones in the subnet mask.
- `rfc-4632` §3.1
  > followed by the "/" (slash) character, followed by a decimal value between 0 and 32 that describes the number of significant bits.
- Note: RFC 4632 defines the notation and is not obsoleted.

### units[0].learn.terms[4] ("term-netaddr") — ✅

Text: Network address: The address of the network itself: every host bit 0.

- `microsoft-tcpip-subnetting` §Glossary
  > Network address--An IP address with a host portion that is all zeros.
- `cisco-host-subnet-quantities` §Subnet Example
  > A host portion with all zeros is network number itself
- `microsoft-tcpip-subnetting` §Subnetting
  > The zero address is invalid because it's used to specify a network without specifying a host.
- Note: two vendors state it independently. Both pages are live.

### units[0].learn.terms[5] ("term-broadcast") — ✅

Text: Broadcast address: The address that reaches every device on the network: every host bit 1.

- `microsoft-tcpip-subnetting` §Glossary
  > Broadcast address--An IP address with a host portion that is all ones.
- `rfc-1812` §5.3.5
  > A network-prefix-directed broadcast is composed of the network prefix of the IP address with a local part of all-ones
- `microsoft-tcpip-subnetting` §Subnetting
  > The 255 address (in binary notation, a host address of all ones) is used to broadcast a message to every host on a network.
- Note: the claim leaves out the all-ones address for the local network alone, 255.255.255.255.

### units[0].learn.terms[6] ("term-subnet") — ✅

Text: Subnet: A smaller network cut out of a bigger one.

- `microsoft-tcpip-subnetting` §Glossary
  > Subnet or Subnetwork--A smaller network created by dividing a larger network into equal parts.
- `cisco-host-subnet-quantities` §Subnetting and Tables
  > As a concept, subnetting divides the network into smaller portions called subnets.
- Note: two vendors state it independently. Both pages are live.

### units[0].learn.terms[7] ("term-borrow") — ✅

Text: Borrowing bits: Turning host bits into network bits to make smaller networks.

- `cisco-host-subnet-quantities` §Subnetting and Tables
  > This is done with borrowed bits from the host portion of the IP address
- `microsoft-tcpip-subnetting` §Subnetting
  > In other words, you are 'borrowing' some of the bits used for the host address, and using them for the network portion of the address.
- Note: two vendors state it and use the same name for it. Both pages are live.

### units[0].learn.terms[8] ("term-gateway") — ✅

Text: Default gateway: The router a device sends to when the other address is on another subnet.

- `rfc-1122` §3.3.1.2
  > If the route cache contains no information for a particular destination, the host chooses a "default" gateway and sends the datagram to it.
- `microsoft-tcpip-subnetting` §Default gateways
  > In TCP/IP terms, a router that is specified on a host, which links the host's subnet to other networks, is called a default gateway.
- Note: RFC 1122 defines how a host selects its gateway. The claim leaves out static routes and hosts with several gateways.

### units[0].learn.terms[9] ("term-p2p") — ✅

Text: Point-to-point /30: A tiny subnet with exactly two usable addresses, one for each end of a link, such as between two routers.

- `rfc-3021` §1
  > a 30-bit subnet mask (in most cases), which requires four addresses per link - two host addresses, one all-zeros network, and one all-ones broadcast.
- `cisco-ip-subnets` §31-bit Subnets
  > A 30-bit subnet mask allows for four IPv4 addresses: two host addresses, one all-zeros network, and one all-ones broadcast address. A point-to-point link can only have two host addresses.
- Note: RFC 3021 is not obsoleted. The /31 alternative is taught in the step's Go deeper.

### units[0].learn.pattern ("pattern") — ✅

Text: Subnet Mask, Network Address, Broadcast Address, Usable Addresses. Any address, any prefix up to /30: work these four out in this order. Steps 2 and 3 did it for a /24, step 4 for a /26 and step 6 for a /30.

- `microsoft-tcpip-subnetting` §Subnet mask
  > Lining up the IP address and the subnet mask together, the network, and host portions of the address can be separated
- `microsoft-tcpip-subnetting` §Glossary
  > Network address--An IP address with a host portion that is all zeros.
- `microsoft-tcpip-subnetting` §Subnetting
  > Just remember that the first and last address in any network or subnet can't be assigned to any individual host.
- `cisco-host-subnet-quantities` §Subnet Example
  > A host portion with all zeros is network number itself, and a host portion with all ones is reserved for broadcast on that subnet, this leaves the effective number of hosts to 4194302
- Note: Cisco's passage runs in the same order after the mask. I checked the step numbers against the sheet: the /24 values are in the second and third steps, the /26 values in the fourth and the /30 values in the sixth. The /26 usable count is in that step's facts, not its events.

### units[0].learn.why[0] ("why-1") — ✅

Text: Subnets keep groups apart. On one network, devices send to each other directly. Traffic between subnets has to go through a router, which can block it, so a guest’s phone can’t reach the servers unless the router lets it. And one group’s broadcasts don’t disturb the others.

- `cisco-ip-subnets` §Understand Subnetting
  > Each data link on a network must have a unique network ID, and every node on that link is a member of the same network.
- `rfc-1122` §3.3.1.1
  > then the destination is on the corresponding connected network, and the datagram is to be transmitted directly to the destination host.
- `rfc-1122` §3.3.1.1
  > If not, then the destination is accessible only through a gateway.
- `rfc-1812` §5.3.9
  > As a means of providing security and/or limiting traffic through portions of a network a router SHOULD provide the ability to selectively forward (or filter) packets.
- `rfc-1812` §5.3.5.1
  > Limited broadcasts MUST NOT be forwarded.
- `rfc-2644` §3
  > These options MUST default to blocking receipt and blocking forwarding of network-prefix-directed broadcasts.
- Note: RFC 1122 defines the host's rule, RFC 1812 defines router filtering and local broadcasts, and RFC 2644 defines the default for directed broadcasts.
- Note: the claim leaves out that the groups also need links of their own, such as separate cables or VLANs, and that a router lets traffic through until it is told to block it.

### units[0].learn.why[1] ("why-2") — ✅

Text: They also stop addresses going to waste: a link between two routers needs 2 addresses, not 254.

- `cisco-ip-subnets` §VLSM
  > Variable Length Subnet Masks (VLSM) allow you to use different masks for each subnet, thereby they use address space efficiently.
- `rfc-3021` §1
  > This is unfortunate for point-to-point links, since they can only possibly have two identifying endpoints
- `rfc-4632` §2
  > 254 end systems (256 bit combinations minus the reserved all-zeros and all-ones patterns).
- `cisco-ip-subnets` §31-bit Subnets
  > A point-to-point link can only have two host addresses.
- `cisco-host-subnet-quantities` §Class B Host/Subnet Table
  > 8 255.255.255.0 256 254 /24
- Note: the claim leaves out the two further addresses a /30 keeps back. The lesson teaches them elsewhere.

### units[0].learn.deep[0] ("deep-block", Learn's Go deeper) — ⚠️

Text: From /24 on, each prefix has a block size: 256 minus the mask’s last number below 255. Subnets start at multiples of it. To find which subnet an address is in, round its last number down to a multiple of the block size: at /26, .70 rounds down to .64. The broadcast address is the next subnet’s start, minus 1.

- `rfc-4632` §3.1
  > x is a 1- to 7-bit value, based on the prefix length, shifted into the most significant bits of the octet and converted into decimal form; the least significant bits of the octet are zero.
- `microsoft-tcpip-subnetting` §Subnetting
  > the four networks 192.168.123.0, 192.168.123.64, 192.168.123.128 and 192.168.123.192.
- `microsoft-tcpip-subnetting` §Subnetting
  > The 255 address (in binary notation, a host address of all ones) is used to broadcast a message to every host on a network.
- Note: what is wrong: the last sentence, that a subnet's last address is its broadcast address, is stated by Microsoft alone among this item's citations. The cited RFC 4632 section covers block sizes and starts, and says nothing about broadcast. A second citation would confirm it: the lesson already uses RFC 1812 §5.3.5 and Cisco's Subnet Example for this fact.
- Note: the rest holds. RFC 4632 defines the prefix sizes and block starts, and the arithmetic is right for /24 to /31.
- Note: a smaller point, which is not the reason for the verdict: the opening covers every prefix from /24, but a /31 has no broadcast address, as the last step's Go deeper says. The pattern item already limits itself to /30.

### units[0].learn.facts[0] ("fact-25") — ⚠️

Text: /25: 255.255.255.128: 128 addresses, 126 usable.

- `rfc-4632` §3.1
  > n.n.n.x/25             128       33554432
- `cisco-host-subnet-quantities` §Class C Host/Subnet Table
  > 1 255.255.255.128 2 126 /25
- Note: what is wrong: the 126 usable is stated by Cisco alone. The cited RFC 4632 section gives block sizes and never mentions the two reserved addresses. The value is right, and citing RFC 1812 §4.2.2.11 as well, as the Practice options do, would confirm it.
- Note: RFC 4632 defines the prefix size, so the mask and the 128 are confirmed.

### units[0].learn.facts[1] ("fact-26") — ⚠️

Text: /26: 255.255.255.192: 64 addresses, 62 usable.

- `rfc-4632` §3.1
  > n.n.n.x/26              64       67108864
- `cisco-host-subnet-quantities` §Class C Host/Subnet Table
  > 2 255.255.255.192 4 62 /26
- Note: what is wrong: the 62 usable is stated by Cisco alone among this item's citations. The value is right. Microsoft's Subnetting section gives the same number, and RFC 1812 §4.2.2.11 gives the rule behind it; either would confirm it.
- Note: RFC 4632 defines the prefix size, so the mask and the 64 are confirmed.

### units[0].learn.facts[2] ("fact-27") — ⚠️

Text: /27: 255.255.255.224: 32 addresses, 30 usable.

- `rfc-4632` §3.1
  > n.n.n.x/27              32      134217728
- `cisco-host-subnet-quantities` §Class C Host/Subnet Table
  > 3 255.255.255.224 8 30 /27
- Note: what is wrong: the 30 usable is stated by Cisco alone among this item's citations. The value is right, and citing RFC 1812 §4.2.2.11 as well would confirm it.
- Note: RFC 4632 defines the prefix size, so the mask and the 32 are confirmed.

### units[0].learn.facts[3] ("fact-28") — ⚠️

Text: /28: 255.255.255.240: 16 addresses, 14 usable.

- `rfc-4632` §3.1
  > n.n.n.x/28              16      268435456
- `cisco-host-subnet-quantities` §Class C Host/Subnet Table
  > 4 255.255.255.240 16 14 /28
- Note: what is wrong: the 14 usable is stated by Cisco alone among this item's citations. The value is right, and citing RFC 1812 §4.2.2.11 as well would confirm it.
- Note: RFC 4632 defines the prefix size, so the mask and the 16 are confirmed.

### units[0].learn.facts[4] ("fact-29") — ⚠️

Text: /29: 255.255.255.248: 8 addresses, 6 usable.

- `rfc-4632` §3.1
  > n.n.n.x/29               8      536870912
- `cisco-host-subnet-quantities` §Class C Host/Subnet Table
  > 5 255.255.255.248 32 6 /29
- Note: what is wrong: the 6 usable is stated by Cisco alone among this item's citations. The value is right, and citing RFC 1812 §4.2.2.11 as well would confirm it.
- Note: RFC 4632 defines the prefix size, so the mask and the 8 are confirmed.

### units[0].learn.facts[5] ("fact-30") — ⚠️

Text: /30: 255.255.255.252: 4 addresses, 2 usable.

- `rfc-4632` §3.1
  > n.n.n.x/30               4     1073741824
- `cisco-host-subnet-quantities` §Class C Host/Subnet Table
  > 6 255.255.255.252 64 2 /30
- Note: what is wrong: the 2 usable is stated by Cisco alone among this item's citations. The value is right. RFC 3021 §1, which the lesson already cites, gives the same split of a /30 and would confirm it.
- Note: RFC 4632 defines the prefix size, so the mask and the 4 are confirmed.

### units[0].learn.facts[6] ("fact-defined") — ✅

Text: Defined in: RFC 950 (subnets), RFC 4632 (CIDR), RFC 3021 (/31 links).

- `rfc-950` §Overview
  > This memo specifies procedures for the use of subnets.
- `rfc-4632` §Abstract
  > This document obsoletes the original Classless Inter-domain Routing (CIDR) spec in RFC 1519
- `rfc-3021` §Abstract
  > by allowing the use of 31-bit subnet masks in a very limited way.
- Note: each document defines the thing named beside it, and the RFC Editor lists none of the three as obsoleted.

### units[0].learn.facts[7] ("fact-bits") — ✅

Text: An address: 32 bits: four numbers of 8 bits, each 0 to 255.

- `rfc-791` §2.3
  > Addresses are fixed length of four octets (32 bits).
- `cisco-ip-subnets` §Understand IP Addresses
  > The 32 binary bits are broken into four octets (1 octet = 8 bits).
- `microsoft-tcpip-subnetting` §Glossary
  > Octet--An 8-bit number, 4 of which comprise a 32-bit IP address. They have a range of 00000000-11111111 that correspond to the decimal values 0-255.
- Note: RFC 791 defines the IPv4 address. The claim leaves out IPv6, whose addresses are longer.

### units[0].learn.facts[8] ("fact-usable") — ✅

Text: Usable addresses: 2 to the power of the host bits, minus 2, up to a /30: the network and broadcast addresses are kept back.

- `cisco-host-subnet-quantities` §Subnet Example
  > A host portion with all zeros is network number itself, and a host portion with all ones is reserved for broadcast on that subnet, this leaves the effective number of hosts to 4194302
- `rfc-1812` §4.2.2.11
  > IP addresses are not permitted to have the value 0 or -1 for the <Host-number> or <Network-prefix> fields except in the special cases listed above. This implies that each of these fields will be at least two bits long.
- `rfc-4632` §2
  > 254 end systems (256 bit combinations minus the reserved all-zeros and all-ones patterns).
- Note: Cisco and the two RFCs agree on the two reserved values. The two-bit minimum in RFC 1812 is the /30 limit the claim gives.

### units[0].learn.facts[9] ("fact-borrow") — ✅

Text: Each borrowed bit: doubles the subnets and halves their size: 2 borrowed bits can be 00, 01, 10 or 11, which makes 4 subnets.

- `cisco-ip-subnets` §Understand Subnetting
  > The more host bits you use for a subnet mask, the more subnets you have available. However, the more subnets available, the less host addresses available per subnet.
- `cisco-host-subnet-quantities` §Subnet Example
  > combinations, 00, 01, 10, and 11. Each of these can represent a subnet.
- `rfc-4632` §3.1
  > n.n.n.x/26              64       67108864
  > n.n.n.x/25             128       33554432
  > n.n.n.0/24             256       16777216
- `microsoft-tcpip-subnetting` §Subnetting
  > The first two digits of the last octet become network addresses, so you get the additional networks 00000000 (0), 01000000 (64), 10000000 (128) and 11000000 (192).
- Note: RFC 4632 defines the prefix sizes, and its table shows the count doubling as the size halves.

### units[0].learn.facts[10] ("fact-examples") — ✅

Text: Example addresses: 192.168.x.x is private; 203.0.113.x is for documentation.

- `rfc-1918` §3
  > 192.168.0.0     -   192.168.255.255 (192.168/16 prefix)
- `rfc-5737` §3
  > 203.0.113.0/24 (TEST-NET-3) are provided for use in documentation.
- Note: RFC 1918 defines the private ranges and RFC 5737 defines the documentation blocks. Neither is obsoleted, and RFC 1918's one update is about domain names.

### units[0].learn.facts[11] ("fact-cidr") — ✅

Text: Written as: an address, a slash and the prefix length: 192.168.1.0/24 has the mask 255.255.255.0, 24 ones then 8 zeros.

- `rfc-4632` §3.1
  > the legacy "Class C" network number 192.168.99.0 is defined as the prefix 192.168.99.0/24; the most significant 24 bits are ones and the least significant 8 bits are zeros.
- `cisco-ip-subnets` §CIDR
  > Length means the number of left-most contiguous mask bits that are set to one.
- `microsoft-tcpip-subnetting` §Subnet mask
  > So, the subnet mask is 11111111.11111111.11111111.00000000.
- Note: RFC 4632 defines the notation and the mask it stands for.

### units[0].learn.facts[12] ("fact-osi") — ✅

Text: OSI layer: 3, network: subnetting is part of how IP addresses work.

- `cloudflare-network-layers` §Network Layers
  > 3 Network layer … IP, GRE, any packet/protocol
- `microsoft-osi` §Transport layer
  > if the network layer is unreliable or supports datagrams (as with TCP/IP's IP layer or NWLink's IPX layer)
- `rfc-1122` §3.2.1.3
  > A host MUST support the subnet extensions to IP [IP:3].
- `rfc-950` §2.1
  > For example, the Internet address might be interpreted as: <network-number><subnet-number><host-number>
- Note: two vendors place IP at the network layer, and two RFCs make subnetting part of IP addressing.

### units[0].practice[0].options[0] (question "usable-26") — ✅

Text: 64 (not the answer). Not quite. 64 is how many addresses a /26 has. Two of them are kept back, the network and broadcast addresses, so 62 are left for devices.

- `rfc-4632` §3.1
  > n.n.n.x/26              64       67108864
- `rfc-1812` §4.2.2.11
  > IP addresses are not permitted to have the value 0 or -1 for the <Host-number> or <Network-prefix> fields except in the special cases listed above.
- `cisco-host-subnet-quantities` §Class C Host/Subnet Table
  > 2 255.255.255.192 4 62 /26
- `cisco-host-subnet-quantities` §Subnet Example
  > A host portion with all zeros is network number itself, and a host portion with all ones is reserved for broadcast on that subnet
- Note: RFC 4632 defines the prefix size. RFC 1812 and Cisco each give the two reserved values.

### units[0].practice[0].options[1] (question "usable-26") — ✅

Text: 62 (the answer). Right. A /26 leaves 6 host bits: 64 addresses. Take away the network and broadcast addresses and 62 are left.

- `rfc-4632` §3.1
  > n.n.n.x/26              64       67108864
- `rfc-1812` §4.2.2.11
  > IP addresses are not permitted to have the value 0 or -1 for the <Host-number> or <Network-prefix> fields except in the special cases listed above.
- `cisco-host-subnet-quantities` §Class C Host/Subnet Table
  > 2 255.255.255.192 4 62 /26
- `cisco-host-subnet-quantities` §Subnet Example
  > A host portion with all zeros is network number itself, and a host portion with all ones is reserved for broadcast on that subnet
- Note: RFC 4632 defines the prefix size. The option is rightly marked as the answer.

### units[0].practice[0].options[2] (question "usable-26") — ✅

Text: 30 (not the answer). Not quite. 30 is a /27. A /26 has 6 host bits: 64 addresses, minus 2, is 62.

- `rfc-4632` §3.1
  > n.n.n.x/27              32      134217728
  > n.n.n.x/26              64       67108864
- `rfc-1812` §4.2.2.11
  > IP addresses are not permitted to have the value 0 or -1 for the <Host-number> or <Network-prefix> fields except in the special cases listed above.
- `cisco-host-subnet-quantities` §Class C Host/Subnet Table
  > 2 255.255.255.192 4 62 /26
  > 3 255.255.255.224 8 30 /27
- `cisco-host-subnet-quantities` §Subnet Example
  > A host portion with all zeros is network number itself, and a host portion with all ones is reserved for broadcast on that subnet
- Note: RFC 4632 defines the prefix sizes. The option is rightly marked as not the answer.

### units[0].practice[1].options[0] (question "via-router") — ✅

Text: To the router, because the network parts differ (the answer). Right. Under a /26 mask the borrowed bits differ, 00 against 01, so they’re on different subnets. The laptop hands the message to its default gateway.

- `rfc-1122` §3.3.1.1
  > If not, then the destination is accessible only through a gateway.
- `rfc-1122` §3.3.1.2
  > If the route cache contains no information for a particular destination, the host chooses a "default" gateway and sends the datagram to it.
- `microsoft-tcpip-subnetting` §Subnetting
  > However, if you use the subnet mask of 255.255.255.192, they are on different networks
- `microsoft-tcpip-subnetting` §Default gateways
  > If the result of the comparison determines the destination to be a remote host, then the computer will forward the packet to the default gateway defined in its TCP/IP properties.
- Note: RFC 1122 defines the host's decision and its choice of gateway. In binary, 10 begins 00 and 70 begins 01, so the borrowed bits are right.

### units[0].practice[1].options[1] (question "via-router") — ✅

Text: Straight to 192.168.1.70, because both start 192.168.1 (not the answer). Not quite. That would be true at /24. At /26 the network part takes 2 more bits, and those differ, so the message goes via the router.

- `microsoft-tcpip-subnetting` §Subnetting
  > If you used the default Class C subnet mask of 255.255.255.0, both addresses are on the 192.168.123.0 network.
- `microsoft-tcpip-subnetting` §Subnetting
  > The first two digits of the last octet become network addresses
- `rfc-1122` §3.3.1.1
  > If the IP destination address bits extracted by the address mask match the IP source address bits extracted by the same mask, then the destination is on the corresponding connected network
- `rfc-1122` §3.3.1.1
  > If not, then the destination is accessible only through a gateway.
- Note: RFC 1122 defines the rule that decides both cases.

### units[0].practice[1].options[2] (question "via-router") — ✅

Text: To every device, as a broadcast (not the answer). Not quite. A broadcast is for when you don’t know who to ask. The laptop knows the address. It only checks whether to send directly or via the router.

- `rfc-919` §3
  > Broadcasts are useful when a host needs to find information without knowing exactly what other host can supply it
- `rfc-1122` §3.3.1.1
  > To decide if the destination is on a connected network, the following algorithm MUST be used
- Note: RFC 919 defines IP broadcasting and is not obsoleted. RFC 1122 defines the host's decision.
- Note: the claim leaves out a broadcast's other use, telling many hosts something at once. It also leaves out that an ARP request may be broadcast to find the router's hardware address. The message itself is not broadcast.

### units[0].practice[2].options[0] (question "why-30") — ✅

Text: A smaller subnet makes the link faster (not the answer). Not quite. A subnet’s size only sets how many addresses it has. The link uses a /30 because it needs exactly 2 addresses.

- `rfc-4632` §3.1
  > prefixes may be defined to describe any power of two-sized block of between one and 2^32 end system addresses.
- `rfc-3021` §1
  > since they can only possibly have two identifying endpoints
- `cisco-ip-subnets` §31-bit Subnets
  > A 30-bit subnet mask allows for four IPv4 addresses: two host addresses, one all-zeros network, and one all-ones broadcast address. A point-to-point link can only have two host addresses.
- Note: RFC 4632 defines a prefix's size as a count of addresses, with nothing about speed. The claim leaves out that a crowded subnet carries more broadcasts, which does not bear on a link with two ends.

### units[0].practice[2].options[1] (question "why-30") — ✅

Text: It keeps the guest Wi-Fi off the link (not the answer). Not quite. Keeping guests out is the router’s job. The /30 is about size: the link has two ends, so it needs exactly 2 addresses.

- `rfc-1812` §5.3.9
  > As a means of providing security and/or limiting traffic through portions of a network a router SHOULD provide the ability to selectively forward (or filter) packets.
- `rfc-1122` §3.3.1.1
  > If not, then the destination is accessible only through a gateway.
- `rfc-3021` §1
  > since they can only possibly have two identifying endpoints
- `cisco-ip-subnets` §31-bit Subnets
  > A point-to-point link can only have two host addresses.
- Note: RFC 1812 defines router packet filtering and RFC 1122 defines why the traffic has to pass the router. The claim leaves out separate firewalls, which can do the same job.

### units[0].practice[2].options[2] (question "why-30") — ✅

Text: It has exactly 2 usable addresses, one for each end (the answer). Yes. A /30 has 4 addresses: the network, the broadcast, and 2 for devices. A link has two ends, so neither usable address goes to waste.

- `rfc-3021` §1
  > a 30-bit subnet mask (in most cases), which requires four addresses per link - two host addresses, one all-zeros network, and one all-ones broadcast.
- `cisco-ip-subnets` §31-bit Subnets
  > A 30-bit subnet mask allows for four IPv4 addresses: two host addresses, one all-zeros network, and one all-ones broadcast address. A point-to-point link can only have two host addresses.
- Note: an RFC and a vendor state it independently. The option is rightly marked as the answer.

## Traced, example and unbacked items

Every value below was worked out again in binary. The lesson has no analogy item; the street address in the first step is a passing comparison, and it does not mislead.

| Key | Verdict | What I checked |
|---|---|---|
| title | ✅ | Names the topic only. |
| units[0].name | ✅ | Names the topic only. |
| backing (the lesson's subtitle and summary) | ✅ | Repeats the subnet term, the usable count and the comparison. |
| units[0].backing (the unit's full name and purpose) | ✅ | Four networks, as the first lead says. |
| units[0].scene.backing (the scene) | ✅ | Labels and an example network only. |
| units[0].overview.hookBacking (the Overview hook) | ✅ | Direct sending on one network and a router that can block are both in why-1. The group names are the example's. |
| units[0].overview.backing (the Overview description) | ✅ | Two parts, the mask and borrowing, as the terms say. |
| units[0].overview.facts[0] (Overview fact "Written as") | ✅ | As fact-cidr. |
| units[0].overview.facts[1] (Overview fact "Mask") | ✅ | As fact-cidr. |
| units[0].overview.facts[2] (Overview fact "Usable addresses") | ✅ | Keeps the /30 limit from fact-usable. |
| units[0].overview.facts[3] (Overview fact "Addresses here") | ✅ | As fact-examples. |
| units[0].overview.facts[4] (Overview fact "Defined in") | ✅ | Two of the three documents in fact-defined. |
| units[0].steps[0] (step "portions") | ✅ | 24 network bits are the first three numbers. |
| units[0].steps[0].facts[0] (step "portions", fact "Address") | ✅ | A private example address. |
| units[0].steps[0].facts[1] (step "portions", fact "Network portion") | ✅ | First 24 bits at /24. |
| units[0].steps[0].facts[2] (step "portions", fact "Host portion") | ✅ | Last 8 bits at /24. |
| units[0].steps[0].facts[3] (step "portions", fact "Whole address") | ✅ | As fact-bits. |
| units[0].steps[0].events[0] (event "address") | ✅ | The example address, shown in bits. |
| units[0].steps[0].events[1] (event "network-part") | ✅ | As term-network. |
| units[0].steps[0].events[2] (event "host-part") | ✅ | As term-host. |
| units[0].steps[1] (step "subnet-mask") | ✅ | The mask, its ones and the slash form are all in the terms. Saying people usually write the count is a loose way to put fact-cidr. |
| units[0].steps[1].facts[0] (step "subnet-mask", fact "Mask") | ✅ | As fact-cidr. |
| units[0].steps[1].facts[1] (step "subnet-mask", fact "In bits") | ✅ | 24 ones, then 8 zeros. |
| units[0].steps[1].facts[2] (step "subnet-mask", fact "Prefix length") | ✅ | As term-prefix. |
| units[0].steps[1].facts[3] (step "subnet-mask", fact "Written") | ✅ | Address, slash, length. |
| units[0].steps[1].events[0] (event "mask-24") | ✅ | As fact-cidr. |
| units[0].steps[1].events[1] (event "prefix-24") | ✅ | As term-prefix. |
| units[0].steps[2] (step "network-broadcast") | ✅ | 256 minus 2 is 254; both kept-back addresses are right. |
| units[0].steps[2].facts[0] (step "network-broadcast", fact "Network address") | ✅ | Host bits all 0 gives .0. |
| units[0].steps[2].facts[1] (step "network-broadcast", fact "Broadcast address") | ✅ | Host bits all 1 gives .255. |
| units[0].steps[2].facts[2] (step "network-broadcast", fact "Usable addresses") | ✅ | 8 host bits give 254. |
| units[0].steps[2].facts[3] (step "network-broadcast", fact "Usable range") | ✅ | Everything between the two kept back. |
| units[0].steps[2].events[0] (event "network-24") | ✅ | As term-netaddr. |
| units[0].steps[2].events[1] (event "broadcast-24") | ✅ | As term-broadcast. |
| units[0].steps[2].events[2] (event "usable-24") | ✅ | 254, from .1 to .254. |
| units[0].steps[3] (step "borrowing-bits") | ✅ | Four starts are right, and 70 begins 01, in the second subnet. |
| units[0].steps[3].facts[0] (step "borrowing-bits", fact "Mask") | ✅ | As fact-26. |
| units[0].steps[3].facts[1] (step "borrowing-bits", fact "Cut from one /24") | ✅ | 4 times 64 is 256. |
| units[0].steps[3].facts[2] (step "borrowing-bits", fact "Design’s subnet") | ✅ | .64 up to one below .128. |
| units[0].steps[3].facts[3] (step "borrowing-bits", fact "Usable addresses") | ✅ | .65 to .126 is 62 addresses. |
| units[0].steps[3].events[0] (event "mask-26") | ✅ | Two bits more than /24. |
| units[0].steps[3].events[1] (event "subnets-26") | ✅ | As fact-borrow and the block starts. |
| units[0].steps[3].events[2] (event "network-26") | ✅ | 70 rounds down to 64. |
| units[0].steps[3].events[3] (event "broadcast-26") | ✅ | 64 with six host bits set is 127. |
| units[0].steps[4] (step "local-remote") | ✅ | 10 and 20 both begin 00, and 70 begins 01. The rest is lead-2. |
| units[0].steps[4].facts[0] (step "local-remote", fact "Laptop") | ✅ | 10 is in the first block of 64. |
| units[0].steps[4].facts[1] (step "local-remote", fact "Printer") | ✅ | 20 is in the same block. |
| units[0].steps[4].facts[2] (step "local-remote", fact "Design PC") | ✅ | 70 is in the .64 block, so via the router. |
| units[0].steps[4].facts[3] (step "local-remote", fact "Default gateway") | ✅ | A private example address in the laptop's subnet, for the term as defined. It matches the Go deeper text. |
| units[0].steps[4].events[0] (event "same-subnet") | ✅ | As lead-2's match case. |
| units[0].steps[4].events[1] (event "different-subnet") | ✅ | As lead-2's other case. |
| units[0].steps[5] (step "point-to-point") | ✅ | .4 to .7 is a valid /30 block, with .5 and .6 usable. |
| units[0].steps[5].facts[0] (step "point-to-point", fact "Mask") | ✅ | As fact-30. |
| units[0].steps[5].facts[1] (step "point-to-point", fact "This subnet") | ✅ | Four addresses from a multiple of 4. |
| units[0].steps[5].facts[2] (step "point-to-point", fact "Usable addresses") | ✅ | The middle two. |
| units[0].steps[5].facts[3] (step "point-to-point", fact "Typical use") | ✅ | As term-p2p. |
| units[0].steps[5].events[0] (event "mask-30") | ✅ | 30 and 2 make 32. |
| units[0].steps[5].events[1] (event "network-30") | ✅ | .4 and .7 kept back, two left. |
| units[0].steps[5].events[2] (event "usable-30") | ✅ | One address for each end. |
| units[0].practice[0].prompt (question "usable-26") | ✅ | No false premise; the answer is 62. |
| units[0].practice[1].prompt (question "via-router") | ✅ | No false premise; the two addresses are on different /26 subnets. |
| units[0].practice[2].prompt (question "why-30") | ✅ | The premise is the lesson's own example. |

The traced items rest on the words of the Learn parts, so the ⚠️ on some of those parts' citations does not carry over to them.

## Sources

All were fetched from the publisher's own site and checked on 2026-12-26. For each RFC I read its RFC Editor info page, and none lists a document that obsoletes it.

- cisco-host-subnet-quantities: live Cisco support document, last revised May 2023, not marked retired.
- cisco-ip-subnets: live Cisco support document, last revised July 2023, not marked retired. It points to an older CIDR document for further reading, which no claim here relies on.
- cloudflare-network-layers: live Cloudflare documentation page.
- microsoft-osi: live Microsoft Learn page, last updated January 2025.
- microsoft-tcpip-subnetting: live Microsoft Learn page, last updated February 2026.
- rfc-1122: not obsoleted. Its nine updates cover TCP, ICMP source quench, type of service, the ID field and MPLS, not addressing or the local decision.
- rfc-1812: not obsoleted. Updated by RFC 6633, on source quench, and by RFC 2644, which I read and which the lesson cites.
- rfc-1918: not obsoleted. Updated by RFC 6761, on domain names.
- rfc-2131: not obsoleted. Its four updates cover identifiers, options and number assignment, not the discovery broadcast.
- rfc-2644: not obsoleted or updated.
- rfc-3021: not obsoleted or updated.
- rfc-4632: not obsoleted or updated. It replaced RFC 1519.
- rfc-5737: not obsoleted or updated.
- rfc-791: not obsoleted. Its three updates cover other header fields.
- rfc-826: not obsoleted. Its two updates cover conflict detection and number assignment.
- rfc-919: not obsoleted or updated.
- rfc-950: not obsoleted. Updated by RFC 6918, which deprecates some ICMP messages.

## Limit overrides

None.
