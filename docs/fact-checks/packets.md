```json fact-check
{
  "slug": "packets",
  "hash": "bce4c8cff1bd68f7e3ba28b9617c88bfd0d3fbe7b8fce7d18adc903d7a48be65",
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
    "units[0].overview.facts[0] (Overview fact \"Each piece\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Each packet carries\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Travels\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Put back in order by\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "✅",
    "units[0].steps[0] (step \"segmentation\")": "✅",
    "units[0].steps[0].facts[0] (step \"segmentation\", fact \"File\")": "✅",
    "units[0].steps[0].facts[1] (step \"segmentation\", fact \"Largest packet\")": "✅",
    "units[0].steps[0].facts[2] (step \"segmentation\", fact \"Each piece\")": "✅",
    "units[0].steps[0].facts[3] (step \"segmentation\", fact \"Pieces\")": "✅",
    "units[0].steps[0].events[0] (event \"s1-req\")": "✅",
    "units[0].steps[0].events[1] (event \"s1-cut\")": "✅",
    "units[0].steps[1] (step \"packet-headers\")": "✅",
    "units[0].steps[1].facts[0] (step \"packet-headers\", fact \"From\")": "✅",
    "units[0].steps[1].facts[1] (step \"packet-headers\", fact \"To\")": "✅",
    "units[0].steps[1].facts[2] (step \"packet-headers\", fact \"Piece 1\")": "✅",
    "units[0].steps[1].facts[3] (step \"packet-headers\", fact \"A packet\")": "✅",
    "units[0].steps[1].events[0] (event \"s2-p1\")": "✅",
    "units[0].steps[1].events[1] (event \"s2-t1\")": "✅",
    "units[0].steps[2] (step \"forwarding\")": "✅",
    "units[0].steps[2].facts[0] (step \"forwarding\", fact \"Each packet\")": "✅",
    "units[0].steps[2].facts[1] (step \"forwarding\", fact \"Every router\")": "✅",
    "units[0].steps[2].facts[2] (step \"forwarding\", fact \"One download\")": "✅",
    "units[0].steps[2].events[0] (event \"s3-p2\")": "✅",
    "units[0].steps[3] (step \"route-change\")": "✅",
    "units[0].steps[3].facts[0] (step \"route-change\", fact \"Arrived\")": "✅",
    "units[0].steps[3].facts[1] (step \"route-change\", fact \"Why\")": "✅",
    "units[0].steps[3].facts[2] (step \"route-change\", fact \"Pieces 3 and 4\")": "✅",
    "units[0].steps[3].facts[3] (step \"route-change\", fact \"The new way\")": "✅",
    "units[0].steps[3].events[0] (event \"s4-p3\")": "✅",
    "units[0].steps[3].events[1] (event \"s4-t3\")": "✅",
    "units[0].steps[3].events[2] (event \"s4-p4\")": "✅",
    "units[0].steps[3].events[3] (event \"s4-t4\")": "✅",
    "units[0].steps[3].events[4] (event \"s4-p2\")": "✅",
    "units[0].steps[3].events[5] (event \"s4-t2\")": "✅",
    "units[0].steps[4] (step \"in-order-delivery\")": "✅",
    "units[0].steps[4].facts[0] (step \"in-order-delivery\", fact \"The browser got\")": "✅",
    "units[0].steps[4].facts[1] (step \"in-order-delivery\", fact \"Who put them in order\")": "✅",
    "units[0].steps[4].facts[2] (step \"in-order-delivery\", fact \"IP itself\")": "✅",
    "units[0].steps[4].events[0] (event \"s5-order\")": "✅",
    "units[0].steps[4].events[1] (event \"s5-done\")": "✅",
    "units[0].steps[0].deep[0] (step \"segmentation\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"packet-headers\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"forwarding\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"route-change\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"in-order-delivery\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-packet\")": "✅",
    "units[0].learn.terms[1] (\"term-header\")": "✅",
    "units[0].learn.terms[2] (\"term-segment\")": "✅",
    "units[0].learn.terms[3] (\"term-mtu\")": "✅",
    "units[0].learn.terms[4] (\"term-sequence\")": "✅",
    "units[0].learn.terms[5] (\"term-datagram\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "⚠️",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-fragments\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-mtu\")": "⚠️",
    "units[0].learn.facts[1] (\"fact-piece-size\")": "✅",
    "units[0].learn.facts[2] (\"fact-who-cuts\")": "✅",
    "units[0].learn.facts[3] (\"fact-ip-header\")": "✅",
    "units[0].learn.facts[4] (\"fact-tcp-header\")": "✅",
    "units[0].learn.facts[5] (\"fact-on-its-own\")": "✅",
    "units[0].learn.facts[6] (\"fact-same-way\")": "✅",
    "units[0].learn.facts[7] (\"fact-routes-change\")": "✅",
    "units[0].learn.facts[8] (\"fact-out-of-order\")": "✅",
    "units[0].learn.facts[9] (\"fact-ip-promises\")": "✅",
    "units[0].learn.facts[10] (\"fact-back-in-order\")": "✅",
    "units[0].learn.facts[11] (\"fact-ports\")": "✅",
    "units[0].learn.facts[12] (\"fact-defined\")": "✅",
    "units[0].learn.facts[13] (\"fact-osi\")": "✅",
    "units[0].practice[0].options[0] (question \"who-cuts\")": "✅",
    "units[0].practice[0].options[1] (question \"who-cuts\")": "✅",
    "units[0].practice[0].options[2] (question \"who-cuts\")": "✅",
    "units[0].practice[1].options[0] (question \"early-pieces\")": "✅",
    "units[0].practice[1].options[1] (question \"early-pieces\")": "✅",
    "units[0].practice[1].options[2] (question \"early-pieces\")": "✅",
    "units[0].practice[0].prompt (question \"who-cuts\")": "✅",
    "units[0].practice[1].prompt (question \"early-pieces\")": "✅"
  },
  "sources": [
    { "id": "cisco-cef-load-balancing", "current": true, "checked": "2026-12-26" },
    { "id": "cisco-what-is-routing", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-network-layers", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-azure-tcpip-tuning", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-osi", "current": true, "checked": "2026-12-26" },
    { "id": "nist-sp800-41r1", "current": true, "checked": "2026-12-26" },
    { "id": "nist-sp800-77r1", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1122", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1191", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-1812", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-2991", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-6298", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-791", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-8085", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-8200", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-8900", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-894", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9110", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9293", "current": true, "checked": "2026-12-26" }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-26",
    "count": 137,
    "digest": "a8301fa5dc489144c818e7233daaf62e163282ea1f5860870326f906d4c7652f",
    "files": {
      "cloudflare-network-layers": "048e93c675a2e21e33c7a1f514a1a4f53ad46c4f794873f523afac3f9bb123ee",
      "microsoft-osi": "c0b92f0ae90dae1a0ad2b52d38592e6150dcfd9692ac09091478aff5008c8ae6",
      "nist-sp800-41r1": "3e8d6457bc4c7af73b417e71003f13c1ce1a3b38be3ab1eea9c4ad143f0cdfc6",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "microsoft-azure-tcpip-tuning": "d5595c814cbdb7f5a80e8df72c7c4618d748fe7c1f32df6a2f1174c2ce1c009c",
      "rfc-791": "6cfb387fcecfc1b72f2f69343c5b6951b5d263d708162e2b5c66ab8f394f6265",
      "rfc-8900": "92bb51d4cb7532468b6ae203df0f74d3f1ebb1fa5a416d3963c050c5a0b67856",
      "rfc-2991": "7ed2e5951b4a31294333563c2829d7ba04b2e2d9e56362653bbd9d9311ad1e7f",
      "cisco-cef-load-balancing": "7da43a22d65613aa9d89ea93126cfee79925e8c014c4b56554d49f91e437b519",
      "rfc-1812": "72c2c27fecd3eef085f978a8c0ee5f364877708bfc0251af1c8437b56ad2f56d",
      "cisco-what-is-routing": "77007b9ac904b30ae6b5bcfb223231c84d3834a274f577f176c02e788c46b8a8",
      "rfc-8085": "9fc8fa172098ef296040c6e3708d56ff5941fdeda3faf4071c58c68059629f3c",
      "rfc-6298": "f3a6d937c0a7653bd431fdbbdcd7920f4e9d9cdb6134fa9db7a74b90d215edf6",
      "rfc-1191": "3de7c2cb99832c6d1929f9f918172865831848f77e8ab585488125581afa6b68",
      "rfc-1122": "9f526e6bebc868324fedb90aebbcf6e5b15c53fd373ca5d5ce1c2cdcd264e04f",
      "nist-sp800-77r1": "2343fd37c8cf23a8bfb594b481a867298f4177adf3146228bd365d2b9affe30e",
      "rfc-8200": "371ae3f133d562db5d6385e6def4ca9914c4f831be228ea7779fd28799c2f490",
      "rfc-894": "be88b9301e53f986aca3a0e55e488d1d79bae3f88fe3f257640397bc089e7035",
      "rfc-9110": "21c1cdce6ab0e5509b04d84a28000836c7a087cf786efe6f04877ebfff47232a"
    }
  },
  "items": {
    "title": "d98820854a6616f1ea95a19cebfe0a3d1e1b0aca0db0c566ad199bc037dd88eb",
    "units[0].name": "a60455962fc4abf10761364ba5c0e7411337060009da3356619cd301331d8788",
    "units[0].osi": "5092bce2f09673c6676a7aac5d3db123ee15d94a5a9f15ccee7e2ee02a6a68d9",
    "backing (the lesson's subtitle and summary)": "0b7fd4090a2bfbb84f1fd7258be1139b008d2ba2d1389ec6e05b6e47555d6f79",
    "units[0].backing (the unit's full name and purpose)": "afdd6ac2e2281e936d2a8b62837315a267c6b468956cd60dea070225fc6ea655",
    "units[0].scene.backing (the scene)": "bdf068b0c954bc090e16aea2c840ab4176f83adf3e44afa871107fff6d6a8253",
    "units[0].overview.hookBacking (the Overview hook)": "7b868af6013c0b66ed8ce10c1103bfb96ad57598cd88fba015b994ef69c845d2",
    "units[0].overview.backing (the Overview description)": "98d0dcfd216d0d1eb91e1a9c498cdf9cb20bd1cb61232241afd3c13a6a955ad5",
    "units[0].overview.facts[0] (Overview fact \"Each piece\")": "4587b421962e74507f53f604c14f2c76413e761e56d7e544247c9a679726e19b",
    "units[0].overview.facts[1] (Overview fact \"Each packet carries\")": "b9e8f9ca7a1a26d20974d217983a248cc9d7ca72ad91f3c7299f5eb14b763b9c",
    "units[0].overview.facts[2] (Overview fact \"Travels\")": "fecbe6b5d4e8650f2a88ac8e7501874e9fd7a929e607123557a1d8c26fa1adb0",
    "units[0].overview.facts[3] (Overview fact \"Put back in order by\")": "8ee442ff47c21e8847344a05e3d21b2d8878fcd53e433485c2a2de9a223585fe",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "1c8a653b23fac582bf31a0e983668e4dbcfddbe9615bf52e8f38c1effa70ac4c",
    "units[0].steps[0] (step \"segmentation\")": "261a1c91ad246a885ae723d8870da13add9f14d4f08b96f3a7499b8c222a72f3",
    "units[0].steps[0].facts[0] (step \"segmentation\", fact \"File\")": "0bcbbb09d3c9ce667f0341ce6e0768a11f183f62466d52826c6bb8ab1b65b1db",
    "units[0].steps[0].facts[1] (step \"segmentation\", fact \"Largest packet\")": "9eb5c86c63ff0730130804acb0bfdc03868183826aa5db1f2bf5e1fcc63c6bf9",
    "units[0].steps[0].facts[2] (step \"segmentation\", fact \"Each piece\")": "4587b421962e74507f53f604c14f2c76413e761e56d7e544247c9a679726e19b",
    "units[0].steps[0].facts[3] (step \"segmentation\", fact \"Pieces\")": "156b50e9f6dbb2f94f78ac2334d812c1ee2717916bcd4fbdcb520b4db1aca01f",
    "units[0].steps[0].events[0] (event \"s1-req\")": "9f64691812c2a3110c7616c62580a4500da44ba98dc07293a4b7d2da6d3e3094",
    "units[0].steps[0].events[1] (event \"s1-cut\")": "33cb15c4d84598ab918d553d71f324fe32d3e514f4a6d6512e8e1ed379cc0387",
    "units[0].steps[1] (step \"packet-headers\")": "7308315e9f89aa409a74a57ed010c0250d1f9155e6615ab11437827ab797f79a",
    "units[0].steps[1].facts[0] (step \"packet-headers\", fact \"From\")": "bbb5245dbdac77cebe5674f387579ab49cbeb8a470a8c226441d97854aade223",
    "units[0].steps[1].facts[1] (step \"packet-headers\", fact \"To\")": "afbd8c098f2831cda3c66a7ce2c6bdaa9bcff9ebec2529a3e9f07205a05b4654",
    "units[0].steps[1].facts[2] (step \"packet-headers\", fact \"Piece 1\")": "b19e2681b4cd7ac1e96d85128a0efe965d64f02b91136c7dd9cd2cb0f2066221",
    "units[0].steps[1].facts[3] (step \"packet-headers\", fact \"A packet\")": "e2799254f1bdd16b27bedc61c67b260573bb7a48b713794ac116d11e024ec02d",
    "units[0].steps[1].events[0] (event \"s2-p1\")": "168a8e6395ca127a67d565554f963f941fcc9826367838aac9b33f5d2d1232b6",
    "units[0].steps[1].events[1] (event \"s2-t1\")": "6affe82ce1b27e906ff7b6af911435aebc8b5e4f79b1ca90f2825eb8d8bdfdb1",
    "units[0].steps[2] (step \"forwarding\")": "0eeb92c802ac2018a6f4296c8b6b224eec27fc21a1ba6bf976aff074e57a8bfb",
    "units[0].steps[2].facts[0] (step \"forwarding\", fact \"Each packet\")": "3604de5f995eda6ddc832968396f9ac2711f13d2ac88502b6441c930d6cd8bd1",
    "units[0].steps[2].facts[1] (step \"forwarding\", fact \"Every router\")": "e053b7256633cc963428386294231d93a03f690e4a3a3c37532ed8956ded0620",
    "units[0].steps[2].facts[2] (step \"forwarding\", fact \"One download\")": "4b364e11c9ad33b5608aacc58470c00760685abc8b18b8a94d8ae5e22ab3c26f",
    "units[0].steps[2].events[0] (event \"s3-p2\")": "84e0f524877fd17439a1168bf407b97c39a80340917d644860dba85478353994",
    "units[0].steps[3] (step \"route-change\")": "ff9148ffa89a1b717a7738ae03265e0e506dddc06ff58bdcfadecc2bb040574b",
    "units[0].steps[3].facts[0] (step \"route-change\", fact \"Arrived\")": "1b90d4ea2c8fc520f506a873a8eca3505867bafa76b8c12bb7e1f07920ee35be",
    "units[0].steps[3].facts[1] (step \"route-change\", fact \"Why\")": "253413f3aa07b06981c16477246322e0c5178cae9189c280aaf224c5f541b8ba",
    "units[0].steps[3].facts[2] (step \"route-change\", fact \"Pieces 3 and 4\")": "609ad1ee77e0a868f99aad421a9636ddbd8927765aea8f11451fec72727d2aad",
    "units[0].steps[3].facts[3] (step \"route-change\", fact \"The new way\")": "a98b897a085089d27d1da9744a624b4f5924cded565268a031e587cfffcb4e49",
    "units[0].steps[3].events[0] (event \"s4-p3\")": "f12e981dc44749cf28aa6c576783ee122bd43e285bb9d205a91932eb8ced29e3",
    "units[0].steps[3].events[1] (event \"s4-t3\")": "a60c493d69644680f303ab83d72d99471b30f8c9f50e94b5ca0d505bb8bd16dd",
    "units[0].steps[3].events[2] (event \"s4-p4\")": "aea8d5e4943d3c8b52af8a1a5379a3044ff72eaf9512bc4f0997f4f1e3178ca5",
    "units[0].steps[3].events[3] (event \"s4-t4\")": "407bc42326f093d6a36f24a6ee18bc2ac6b6325b427dce1a74ff07102567b346",
    "units[0].steps[3].events[4] (event \"s4-p2\")": "cc870df71fdfaf51b0050d445ac26a4fa3134aa473ec9735d5c749d8722467fb",
    "units[0].steps[3].events[5] (event \"s4-t2\")": "3069dbc57612bb44552d0441700bec9e66545a99cbff3e0d8b31965ab2056c55",
    "units[0].steps[4] (step \"in-order-delivery\")": "e45d90ceb75f0d3f5663025289f51eec2581f04a475e11ffdc2cbc2547bd3ae9",
    "units[0].steps[4].facts[0] (step \"in-order-delivery\", fact \"The browser got\")": "05f7e8d1b49b687877dd196142baebade5a15e7521d1d6c4380d47e9ffd1de4c",
    "units[0].steps[4].facts[1] (step \"in-order-delivery\", fact \"Who put them in order\")": "5dcbf4d2cd87c4b3b1b3e02c4fda081eb27010d3d853510eedd910c4ebe9ed60",
    "units[0].steps[4].facts[2] (step \"in-order-delivery\", fact \"IP itself\")": "cf85bd22a5959d4f833a816c9551c82393c2b407186641aedd8c7dc38440609a",
    "units[0].steps[4].events[0] (event \"s5-order\")": "2d3b184bac4017022ff6a0638292763712bc5837d6ca4647c86ceda6286b3bce",
    "units[0].steps[4].events[1] (event \"s5-done\")": "c20c8c93c152809882a12fd98495eb6755b96acb93b9598e3e047f15ab1bce12",
    "units[0].steps[0].deep[0] (step \"segmentation\", Go deeper)": "8fb19ad1b183d184364602a5c1b5158479532a1f8750584d593d5077bb726463",
    "units[0].steps[1].deep[0] (step \"packet-headers\", Go deeper)": "90f981ba56a5e13e1353e8ec347c42b90fd487d39e9eeddbc309210b9d991352",
    "units[0].steps[2].deep[0] (step \"forwarding\", Go deeper)": "4e46093937266245101dd3b68c456187beadf1e50a644e8da30df4cefa74c049",
    "units[0].steps[3].deep[0] (step \"route-change\", Go deeper)": "9d0f043e99c6dae78b387f2f3e27ce567d94e8a8c4e839dbfe7c4fdff9b2837e",
    "units[0].steps[4].deep[0] (step \"in-order-delivery\", Go deeper)": "992f1ec221bbd07577aa055d50c127690c50ba613cc4bf2fd31ad39032b22737",
    "units[0].learn.lead[0] (\"lead-1\")": "6d020696cc997d9c7a12bff640a8fe601b6b3e2c695a15f5a505334477011875",
    "units[0].learn.terms[0] (\"term-packet\")": "d4092a0263338083d0b34f7497e96edc4412b04f5df3531082e1977ae81714bb",
    "units[0].learn.terms[1] (\"term-header\")": "ee007f9e66eb9b83fb02c795b5fd3844a0c264f58115b5e4821cf87e4bbcac42",
    "units[0].learn.terms[2] (\"term-segment\")": "5eef721c11ce245d576588fdeb2a854d48edd8fcde03f12cbed85af00c309099",
    "units[0].learn.terms[3] (\"term-mtu\")": "9b844cddd7c609204f0673c4c62aaeea68ef1f556cc72c69b0e5426d2de5ad59",
    "units[0].learn.terms[4] (\"term-sequence\")": "5b9a769d88619b3e99232fc933634702eb5838c973cf1b3b679d97589bf675cb",
    "units[0].learn.terms[5] (\"term-datagram\")": "0b1e10bdcda7cc3b89b7b05ab29ae5b2b4b2b3149125eca15a1525f9962a38be",
    "units[0].learn.pattern (\"pattern\")": "2631428ee4ff607e06d094284932a84c2bac1bd1f2e1a42aea9b3a0b0241bfe9",
    "units[0].learn.why[0] (\"why-1\")": "b4841614735b63263b0b1dce972079a31cecdc19703349bc4bff7140f2ea6e4f",
    "units[0].learn.why[1] (\"why-2\")": "bc88b64501476aa3c0b9a566ed328b3680cf96a9e4c466334e5e727583414d89",
    "units[0].learn.deep[0] (\"deep-fragments\", Learn's Go deeper)": "0514a71ff42e9104a0291997dec1e849362069e94887ad9639cc39650220fae8",
    "units[0].learn.facts[0] (\"fact-mtu\")": "8200315721c704f3defd18b9ea01a02551380f0062b649b7800f43222566e7dd",
    "units[0].learn.facts[1] (\"fact-piece-size\")": "b5e53999df77e5b4df1c287b3f6bd7323586bfe5af21608c10d5a8f3b39697bc",
    "units[0].learn.facts[2] (\"fact-who-cuts\")": "b08e9823609d0147994a1e0862d1babc7eeeec19a295ce5d44f186ede5167839",
    "units[0].learn.facts[3] (\"fact-ip-header\")": "9dd248df7c4ca2e7fa93bae88cfeb5d79c173000a74f238d6e0930a26edd2f0e",
    "units[0].learn.facts[4] (\"fact-tcp-header\")": "0683b79abd5212072a420557fd827b476ea53d19a06b34f47f66a69735d9dbbc",
    "units[0].learn.facts[5] (\"fact-on-its-own\")": "f368d45dbc3f418aab9ad9e75e7945499fb96f58f7c407fadc5176e0eacca92e",
    "units[0].learn.facts[6] (\"fact-same-way\")": "86b85471551a6f8a8cb48728e32fd84be9391d398dbd0ac78721abdaa22a481e",
    "units[0].learn.facts[7] (\"fact-routes-change\")": "9a866b06cbe9d082bec5a4023e2df87dd1ea328d01bc7f8ded4aa568973d5bde",
    "units[0].learn.facts[8] (\"fact-out-of-order\")": "c6fc82cb5414d729eeb9e5cd32b458ed1e5f919af4f394ab4f31ee563c3a5738",
    "units[0].learn.facts[9] (\"fact-ip-promises\")": "47b5456b8abf3b1f22e39f97dd25fd35930762a322229761ab7092d67f7693eb",
    "units[0].learn.facts[10] (\"fact-back-in-order\")": "d6f5cb4800fa5aff9334b0c1a0c4ccc53881414847fde38293d7c845ad2cf70a",
    "units[0].learn.facts[11] (\"fact-ports\")": "61582689e558805f3fbc00baad784e7d56268259c5db139f12668af231c39960",
    "units[0].learn.facts[12] (\"fact-defined\")": "e88a69c9ec3c9e9e903dd2fced215f5162d3347e14b3805bce2f9f3671646840",
    "units[0].learn.facts[13] (\"fact-osi\")": "2946dc8a66b9e9cc2a821b6cecbc04c06b436ad4fd31d2f82b931af372198954",
    "units[0].practice[0].options[0] (question \"who-cuts\")": "654a8314e36aca4e9f1f36d535845b9cb87bdaef40477517463d96c2ad7bebed",
    "units[0].practice[0].options[1] (question \"who-cuts\")": "c357ea10c5079ece18f0d03961b435a8a08d2e6335b45e3289adc62652a0163d",
    "units[0].practice[0].options[2] (question \"who-cuts\")": "bad051d7c76192530407485f816dd541cca0abb04960ed682dedf12bb1160417",
    "units[0].practice[1].options[0] (question \"early-pieces\")": "49a168573a35a82f02aefd681e367d00cd7898d9bbd76a8d76e44d6ddef706a9",
    "units[0].practice[1].options[1] (question \"early-pieces\")": "859bef779e76cea14f6a448d975c84f927f25d5518224df2e6c1f2f4485a1912",
    "units[0].practice[1].options[2] (question \"early-pieces\")": "9f95235a8fcc3b4c0eaa7a087d552baaf6dc4711f7afe079a795d806cad3fbca",
    "units[0].practice[0].prompt (question \"who-cuts\")": "b2800e411234e08357b0d14d30c57f070d899fbad38e925a8b35d8b6975f36ce",
    "units[0].practice[1].prompt (question \"early-pieces\")": "62bfe76a12a4eadc068324966ae5bd5a52ab71d10e0b8ba581c5a1d126379c18"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: packets

87 items: 85 ✅, 2 ⚠️, 0 ❌. Checked on 2026-12-26. Every source was fetched from its publisher in this run.

The two ⚠️ share one cause: that 1,500 bytes is the limit on most networks rests on one cited source.

## Claims

### units[0].osi — ✅

Text: layer 3.

- `cloudflare-network-layers` §Network Layers
  > 3 Network layer IP, GRE, any packet/protocol
- `microsoft-osi` §Transport layer
  > if the network layer is unreliable or supports datagrams (as with TCP/IP's IP layer or NWLink's IPX layer)
- `nist-sp800-41r1` §2
  > IP Layer (also known as the Network Layer). This layer routes packets across networks.
- Note: Cloudflare numbers the OSI layers and puts IP and packets at 3. Microsoft, writing about the OSI model, puts IP at its network layer. Two independent vendors agree. NIST uses the four-layer TCP/IP model, and its name for the layer agrees.
- Note: all three are current.

### units[0].steps[0].deep[0] (step "segmentation", Go deeper) — ✅

Text: The 1,460 is the link’s 1,500 bytes minus a 20-byte IP header and a 20-byte TCP header. Options in the TCP header make it longer, and the data a little shorter.

- `rfc-9293` §3.7.1
  > This is 20 in the (rare) case that no options are present but may
  > be larger if TCP Options are to be sent.
  > … The MSS value to be sent in an MSS Option should be equal to the
  > effective MTU minus the fixed IP and TCP headers. … if
  > there are any IP or TCP Options to be sent in a packet, then the
  > sender must decrease the size of the TCP data accordingly.
- `microsoft-azure-tcpip-tuning` §TCP MSS window scaling and PMTUD
  > The IP header and the TCP header are 20 bytes each, or 40 bytes total. An interface with an MTU of 1,500 has an MSS of 1,460.
- `rfc-791` §3.1
  > a typical internet header is 20 octets
- Note: RFC 9293 defines TCP and its maximum segment size; RFC 791 defines the IPv4 header. Both are the current documents for these.
- Note: it leaves out that most real segments do carry options. The second sentence tells the reader what options do.

### units[0].steps[1].deep[0] (step "packet-headers", Go deeper) — ✅

Text: An IPv4 header is at least 20 bytes. Besides the two addresses, it says how long the packet is and which protocol is inside it, here TCP.

- `rfc-791` §3.1
  > Internet Header Length is the length of the internet header in 32
  > bit words, and thus points to the beginning of the data. Note that
  > the minimum value for a correct header is 5.
  > … Total Length is the length of the datagram, measured in octets,
  > including internet header and data.
  > … This field indicates the next level protocol used in the data
  > portion of the internet datagram.
- `rfc-9293` §2.2
  > The application byte-stream is conveyed over the network via TCP
  > segments, with each TCP segment sent as an Internet Protocol (IP)
  > datagram.
- Note: RFC 791 defines the IPv4 header and its fields. Five 32-bit words are 20 bytes. RFC 9293 defines TCP segments and that each is sent in an IP datagram.
- Note: the later RFCs that update RFC 791 change the type of service and identification fields, not the ones named here.

### units[0].steps[2].deep[0] (step "forwarding", Go deeper) — ✅

Text: Where a router has two equally good ways, it picks one for each connection, using the packets’ addresses, and keeps to it, so its pieces stay in order.

- `rfc-8900` §3.5
  > The following paragraphs describe a commonly deployed
  > hash algorithm. … If the packet or packet fragment contains a transport-layer header,
  > the algorithm accepts the following 5-tuple as input: … Therefore, non-fragmented packets belonging to a flow can be assigned
  > to one link
- `rfc-2991` §3
  > The natural solution is therefore to ensure that
  > packets for the same flow always use the same path.
- `cisco-cef-load-balancing` §Per-Destination Load Balancing
  > Packets for a given source-destination host pair are guaranteed to take the same path, even if multiple paths are available. … You can use per-destination load balancing to ensure that packets for a given host pair arrive in order.
- Note: it leaves out that the ports often count too, that some routers choose by address pair rather than by connection, and that sharing packet by packet exists. Cisco says the per-destination way is on by default and suits most situations.
- Note: neither RFC is obsoleted. The Cisco page is live, and the practice it describes is the current one.

### units[0].steps[3].deep[0] (step "route-change", Go deeper) — ✅

Text: Routes change when a link or a router fails, and routers keep their routes up to date by themselves. While a route changes, the internet can hold up some packets more than others.

- `rfc-8900` §2.1
  > Internet paths are dynamic. … If a link or a router
  > fails, the path can also change so that it includes a different set
  > of links and routers.
- `rfc-1812` §2.4
  > As a result, redundant paths can be exploited
  > to provide robust service in spite of failures of intervening
  > routers and networks.
- `cisco-what-is-routing` §Large intra-domain networks
  > Dynamic routing, which is based on protocols that incorporate updated network information and pathway metrics, keeps itself up-to-date automatically.
- `rfc-8085` §3.3
  > The Internet can significantly delay some
  > packets with respect to others, e.g., due to routing transients,
  > intermittent connectivity, or mobility.
- `rfc-1812` §2.2.3
  > The routing database should be maintained dynamically to reflect the
  > current topology of the Internet system. A router normally
  > accomplishes this by participating in distributed routing and
  > reachability algorithms with other routers.
- `rfc-2991` §3
  > the potential for packet reordering and packet loss due to
  > route flaps can be much greater than when not using multipath.
- Note: RFC 1812 defines what an IPv4 router must do, including how it keeps its routes and that it works around failures.
- Note: it leaves out that routes also change for other reasons, and that small networks can have routes set by hand.
- Note: RFC 8085 is updated by RFC 8899 and RFC 1812 by RFC 2644 and RFC 6633. None touches these points.

### units[0].steps[4].deep[0] (step "in-order-delivery", Go deeper) — ✅

Text: Along the way, your laptop’s TCP also tells the server what has arrived. If a piece never came, the server would send that one piece again, not the whole file.

- `rfc-9293` §3.4
  > The acknowledgment
  > mechanism employed is cumulative so that an acknowledgment of
  > sequence number X indicates that all octets up to but not including X
  > have been received.
- `rfc-9293` §3.8
  > Because segments may be lost due to errors
  > (checksum test failure) or network congestion, TCP uses
  > retransmission to ensure delivery of every segment.
- `rfc-6298` §5
  > Retransmit the earliest segment that has not been acknowledged
  > by the TCP receiver.
- Note: RFC 9293 defines TCP's acknowledgments and retransmission; RFC 6298 defines the retransmission timer and what is sent again when it runs out.
- Note: it leaves out that a sender sometimes sends more than the lost segment again.

### units[0].learn.lead[0] ("lead-1") — ✅

Text: Data crosses a network in small pieces. TCP cuts an app’s bytes into segments, and each one travels in a packet whose header says where it’s from and where it’s going. Every packet travels on its own, and at the far end TCP puts the pieces back in order.

- `rfc-9293` §2.2
  > The application byte-stream is conveyed over the network via TCP
  > segments, with each TCP segment sent as an Internet Protocol (IP)
  > datagram.
- `rfc-9293` §3.7
  > The term "segmentation" refers to the activity TCP performs when
  > ingesting a stream of bytes from a sending application and
  > packetizing that stream of bytes into TCP segments.
- `rfc-9293` §3.10
  > they are generally queued
  > and processed in sequence number order.
- `rfc-791` §1.4
  > The internet protocol treats each internet datagram as an independent
  > entity unrelated to any other internet datagram.
- `rfc-791` §3.1
  > Source Address: 32 bits
  > The source address. See section 3.2.
  > Destination Address: 32 bits
  > The destination address. See section 3.2.
- `rfc-8900` §4.1
  > TCP divides that stream
  > of data into segments … The underlying IP module
  > prepends an IP header and forwards the resulting packet.
- `rfc-1191` §1
  > When one IP host has a large amount of data to send to another host,
  > the data is transmitted as a series of IP datagrams.
- `nist-sp800-41r1` §2
  > This layer routes packets across networks.
- `nist-sp800-41r1` §2.1.1
  > The packet’s source IP address—the address of the host from which the packet originated
- `microsoft-osi` §Transport layer
  > The transport layer ensures that messages are delivered error free, in sequence, and with no loss or duplication.
- Note: RFC 9293 defines how TCP cuts, sends and reorders data; RFC 791 defines the IPv4 header and how datagrams are treated.
- Note: it speaks of TCP as the ordinary case and leaves out apps that use other transports.

### units[0].learn.terms[0] ("term-packet") — ✅

Text: Packet: An IP header followed by data.

- `rfc-1122` §1.3.3
  > A packet is the unit of data passed across the interface
  > between the internet layer and the link layer. It
  > includes an IP header and data.
- `rfc-791` §3.1
  > Internet Header Length is the length of the internet header in 32
  > bit words, and thus points to the beginning of the data.
- `nist-sp800-77r1` §2.1, footnote 6
  > At each layer, the logical units are typically composed of a header and a payload.
- Note: RFC 791 defines the IPv4 packet format: the header, then the data.
- Note: none of the RFCs that update RFC 1122 changes this term.

### units[0].learn.terms[1] ("term-header") — ✅

Text: Header: The part at the front that says where it’s from, where it’s going, and more.

- `rfc-791` §3.1
  > Internet Header Length is the length of the internet header in 32
  > bit words, and thus points to the beginning of the data. … The source address. See section 3.2.
  > Destination Address: 32 bits
- `rfc-8200` §3
  > Length of the IPv6
  > payload, i.e., the rest of the packet
  > following this IPv6 header, in octets. … 128-bit address of the originator of the
  > packet. … 128-bit address of the intended recipient of
  > the packet
- `nist-sp800-41r1` §2.1.1
  > The packet’s destination address—the address of the host the packet is trying to reach
- `nist-sp800-77r1` §2.1, footnote 6
  > while the header contains layer-specific information such as addresses.
- Note: RFC 791 defines the IPv4 header and RFC 8200 the IPv6 header.

### units[0].learn.terms[2] ("term-segment") — ✅

Text: Segment: One piece of the data, with TCP’s header.

- `rfc-9293` §4
  > Control information at the beginning of a message, segment,
  > fragment, packet, or block of data. … In particular, a TCP segment is the
  > unit of data transferred between a pair of TCP modules.
- `rfc-9293` §3.7
  > packetizing that stream of bytes into TCP segments.
- `rfc-8900` §4.1
  > TCP divides that stream
  > of data into segments, with no segment exceeding the TCP Maximum
  > Segment Size (MSS). Each segment is encapsulated in a TCP header
- Note: RFC 9293 defines the TCP segment.
- Note: it leaves out segments that carry no data, such as bare acknowledgments.

### units[0].learn.terms[3] ("term-mtu") — ✅

Text: MTU (maximum transmission unit): The biggest packet a link can carry.

- `rfc-1122` §1.3.3
  > The maximum transmission unit, i.e., the size of the
  > largest packet that can be transmitted.
- `rfc-8900` §2.1
  > Each link is constrained by the number of octets that it can convey
  > in a single IP packet. This constraint is called the link Maximum
  > Transmission Unit (MTU).
- `microsoft-azure-tcpip-tuning` §MTU
  > The maximum transmission unit (MTU) is the largest size frame (packet plus network access headers) specified in bytes that can be sent over a network interface.
- Note: the claim rests on the two RFCs, which both state it. Microsoft's one-line definition counts the frame, which is looser than the standards; the same page then measures the packet alone against the MTU, both when it splits a 2,000-byte packet and when it works out 1,460. That is the vendor's loose wording, not a fault in the claim. Dropping this citation would lose nothing.

### units[0].learn.terms[4] ("term-sequence") — ✅

Text: Sequence number: The number of a piece’s first byte.

- `rfc-9293` §3.1
  > The sequence number of the first data octet in this segment (except
  > when the SYN flag is set).
- `rfc-9293` §3.4
  > A fundamental notion in the design is that every octet of data sent
  > over a TCP connection has a sequence number.
- Note: RFC 9293 defines this header field.
- Note: it leaves out the opening segment, and that real numbering starts from an arbitrary value, not from 1.

### units[0].learn.terms[5] ("term-datagram") — ✅

Text: Datagram: A packet that travels on its own, with no connection set up.

- `rfc-791` §1.4
  > The internet protocol treats each internet datagram as an independent
  > entity unrelated to any other internet datagram. There are no
  > connections or logical circuits (virtual or otherwise).
- `rfc-1812` §2.4
  > routers are
  > designed to be stateless, forwarding each IP packet independently
  > of other packets.
- `rfc-1122` §1.1.2
  > gateways are designed to be stateless, forwarding each IP
  > datagram independently of other datagrams.
- Note: RFC 791 defines the internet datagram; RFC 1812 defines how routers forward it.

### units[0].learn.pattern ("pattern") — ✅

Text: Cut into segments; Add the headers; Send each on its own; Put back in order. What happens to a file on its way. TCP cuts and puts back, at the two ends; IP carries each packet, and every router on the way passes it on.

- `rfc-8900` §4.1
  > Each segment is encapsulated in a TCP header and
  > submitted to the underlying IP module. The underlying IP module
  > prepends an IP header and forwards the resulting packet.
- `rfc-9293` §3.7
  > ingesting a stream of bytes from a sending application and
  > packetizing that stream of bytes into TCP segments.
- `rfc-9293` §3.10
  > they are generally queued
  > and processed in sequence number order.
- `rfc-791` §1.4
  > The internet modules use the addresses carried in the internet header
  > to transmit internet datagrams toward their destinations.
- `rfc-1812` §2.4
  > routers are
  > designed to be stateless, forwarding each IP packet independently
  > of other packets.
- Note: RFC 9293 defines the cutting and the reordering, RFC 791 the carrying, and RFC 1812 what routers do with each packet.

### units[0].learn.why[0] ("why-1") — ⚠️

Text: A link carries packets only up to its MTU, 1,500 bytes on Ethernet and on most networks, so anything bigger goes in pieces. TCP sizes its pieces to fit.

- `rfc-8900` §2.1
  > Each link is constrained by the number of octets that it can convey
  > in a single IP packet.
- `rfc-894` §Frame Format
  > the maximum length of an IP datagram
  > sent over an Ethernet is 1500 octets.
- `microsoft-azure-tcpip-tuning` §MTU
  > The default MTU used on Azure VMs, and the default setting on most network devices globally, is 1,500 bytes.
- `rfc-9293` §3.7
  > Avoiding sending a TCP segment that would result in an IP datagram
  > larger than the smallest MTU along an IP network path
- `rfc-1191` §1
  > It is usually
  > preferable that these datagrams be of the largest size that does not
  > require fragmentation anywhere along the path from the source to the
  > destination.
- Note: What is wrong: the words "and on most networks" are stated by only one of the part's citations, Microsoft's. RFC 894 speaks for Ethernet alone, and the other three give no figure. The claim is true, but it is not confirmed by a second independent source.
- Note: What would fix it: cite a second source for that half. NIST SP 800-77r1, already on this lesson's sheet, says on PDF page 114, just before §9.1.3, that the internet in general uses this figure. The other way is to say only Ethernet.
- Note: everything else in the part holds. RFC 9293 defines how TCP sizes segments.

### units[0].learn.why[1] ("why-2") — ✅

Text: If one piece goes missing, TCP sends just that piece again, not the whole file.

- `rfc-9293` §3.8
  > Because segments may be lost due to errors
  > (checksum test failure) or network congestion, TCP uses
  > retransmission to ensure delivery of every segment.
- `rfc-6298` §5
  > Retransmit the earliest segment that has not been acknowledged
  > by the TCP receiver.
- Note: RFC 9293 defines TCP's retransmission and RFC 6298 its timer and what is sent again.
- Note: it leaves out that a sender sometimes sends a little more than the lost segment.

### units[0].learn.deep[0] ("deep-fragments", Learn's Go deeper) — ✅

Text: IP can also split a packet that’s too big for the next link into fragments, which the destination puts back together. That’s fragile, so TCP picks piece sizes that avoid it. In IPv6, routers never split packets; only the sender can.

- `rfc-791` §2.3
  > datagrams may need to traverse a network whose maximum packet size is
  > smaller than the size of the datagram. To overcome this difficulty, a
  > fragmentation mechanism is provided in the internet protocol. … To assemble the fragments of an internet datagram, an internet
  > protocol module (for example at a destination host) combines
  > internet datagrams
- `rfc-791` §3.2
  > Every internet destination must be able to receive a datagram of 576
  > octets either in one piece or in fragments to be reassembled.
- `rfc-8200` §4.5
  > unlike
  > IPv4, fragmentation in IPv6 is performed only by source nodes, not by
  > routers along a packet's delivery path
- `rfc-8900` §1
  > IP
  > fragmentation introduces fragility to Internet communication.
- `rfc-9293` §3.7.2
  > Both
  > PMTUD and PLPMTUD help TCP choose segment sizes that avoid both
  > on-path (for IPv4) and source fragmentation (IPv4 and IPv6).
- `microsoft-azure-tcpip-tuning` §Azure and fragmentation
  > For this reason, we recommend avoiding fragmentation if possible. … Azure, by default, drops fragmented packets that arrive at the VM out of order
- Note: RFC 791 defines IPv4 fragmentation, RFC 8200 IPv6 fragmentation, and RFC 9293 how TCP chooses segment sizes. RFC 8200's one update, RFC 9673, is about hop-by-hop options.
- Note: the first sentence leaves out the flag that forbids splitting an IPv4 packet.

### units[0].learn.facts[0] ("fact-mtu") — ⚠️

Text: Largest packet (MTU): 1,500 bytes on Ethernet and on most networks.

- `rfc-894` §Frame Format
  > the maximum length of an IP datagram
  > sent over an Ethernet is 1500 octets.
- `microsoft-azure-tcpip-tuning` §MTU
  > The default MTU used on Azure VMs, and the default setting on most network devices globally, is 1,500 bytes.
- `rfc-1122` §1.3.3
  > The maximum transmission unit, i.e., the size of the
  > largest packet that can be transmitted.
- Note: What is wrong: as in "why-1", only Microsoft states the figure for most networks. RFC 894 covers Ethernet alone and RFC 1122 §1.3.3 gives no figure. True, but not confirmed by a second independent source.
- Note: What would fix it: cite NIST SP 800-77r1 at PDF page 114 for that half as well, or say only Ethernet.
- Note: RFC 894 is an Internet Standard, not obsoleted.

### units[0].learn.facts[1] ("fact-piece-size") — ✅

Text: Each piece: up to 1,460 bytes of data on a 1,500-byte link: the MTU minus a 20-byte IP header and a 20-byte TCP header.

- `rfc-9293` §3.7.1
  > The MSS value to be sent in an MSS Option should be equal to the
  > effective MTU minus the fixed IP and TCP headers.
- `microsoft-azure-tcpip-tuning` §TCP MSS window scaling and PMTUD
  > MSS = MTU - (IP header size + TCP header size) The IP header and the TCP header are 20 bytes each, or 40 bytes total. An interface with an MTU of 1,500 has an MSS of 1,460.
- `rfc-791` §3.1
  > a typical internet header is 20 octets
- Note: RFC 9293 defines the maximum segment size; RFC 791 defines the IPv4 header.
- Note: it leaves out IPv6, whose longer header makes the pieces smaller, which still fits "up to".

### units[0].learn.facts[2] ("fact-who-cuts") — ✅

Text: Who cuts the data: TCP, into segments; IP puts each segment in a packet.

- `rfc-9293` §2.2
  > with each TCP segment sent as an Internet Protocol (IP)
  > datagram.
- `rfc-9293` §3.7
  > The term "segmentation" refers to the activity TCP performs when
  > ingesting a stream of bytes from a sending application and
  > packetizing that stream of bytes into TCP segments.
- `rfc-8900` §4.1
  > TCP divides that stream
  > of data into segments … The underlying IP module
  > prepends an IP header and forwards the resulting packet.
- `microsoft-azure-tcpip-tuning` §TCP MSS window scaling and PMTUD
  > TCP maximum segment size (MSS) is a setting that limits the size of TCP segments, which avoids fragmentation of TCP packets.
- Note: RFC 9293 defines TCP segmentation.
- Note: it leaves out that a network card may do the cutting on TCP's behalf.

### units[0].learn.facts[3] ("fact-ip-header") — ✅

Text: IP header: the address it’s from and the address it’s going to, among other fields.

- `rfc-791` §3.1
  > Source Address: 32 bits
  > The source address. See section 3.2.
  > Destination Address: 32 bits
  > The destination address. See section 3.2.
- `rfc-8200` §3
  > 128-bit address of the originator of the
  > packet. … 128-bit address of the intended recipient of
  > the packet
- `nist-sp800-41r1` §2.1.1
  > The packet’s source IP address—the address of the host from which the packet originated … The packet’s destination address—the address of the host the packet is trying to reach
- Note: RFC 791 defines the IPv4 header and RFC 8200 the IPv6 header.

### units[0].learn.facts[4] ("fact-tcp-header") — ✅

Text: TCP header: the two ports, and the number of the piece’s first byte, which tells the receiver where the piece fits.

- `rfc-9293` §3.1
  > The source port number.
  > Destination Port: 16 bits
  > The destination port number.
  > Sequence Number: 32 bits
  > The sequence number of the first data octet in this segment
- `rfc-9293` §3.4
  > the first data octet
  > immediately following the header is the lowest numbered, and the
  > following octets are numbered consecutively.
- `rfc-9293` §3.10
  > they are generally queued
  > and processed in sequence number order.
- Note: RFC 9293 defines the TCP header and how the sequence number is used.
- Note: it leaves out the header's other fields.

### units[0].learn.facts[5] ("fact-on-its-own") — ✅

Text: Each packet: travels on its own: every router reads its destination and sends it on, deciding for each packet.

- `rfc-791` §1.4
  > The internet modules use the addresses carried in the internet header
  > to transmit internet datagrams toward their destinations. … The internet protocol treats each internet datagram as an independent
  > entity unrelated to any other internet datagram.
- `rfc-1812` §2.4
  > routers are
  > designed to be stateless, forwarding each IP packet independently
  > of other packets.
- `rfc-1122` §1.1.2
  > gateways are designed to be stateless, forwarding each IP
  > datagram independently of other datagrams.
- `nist-sp800-41r1` §2
  > This layer routes packets across networks.
- Note: RFC 791 defines the handling of datagrams and RFC 1812 that of routers.

### units[0].learn.facts[6] ("fact-same-way") — ✅

Text: One download’s packets: usually all take the same way.

- `rfc-1122` §1.3.3
  > At a given moment, all the IP datagrams from a particular
  > source host to a particular destination host will
  > typically traverse the same sequence of gateways.
- `rfc-2991` §3
  > The natural solution is therefore to ensure that
  > packets for the same flow always use the same path.
- `cisco-cef-load-balancing` §Per-Destination Load Balancing
  > Packets for a given source-destination host pair are guaranteed to take the same path, even if multiple paths are available.
- Note: still the practice today: RFC 8900, read in this run, describes the same per-flow choice as commonly deployed.

### units[0].learn.facts[7] ("fact-routes-change") — ✅

Text: Routes: can change while packets travel, for example when a link or a router fails.

- `rfc-8900` §2.1
  > Internet paths are dynamic. … If a link or a router
  > fails, the path can also change so that it includes a different set
  > of links and routers.
- `rfc-1812` §2.4
  > redundant paths can be exploited
  > to provide robust service in spite of failures of intervening
  > routers and networks.
- `cisco-what-is-routing` §Large intra-domain networks
  > Dynamic routing, which is based on protocols that incorporate updated network information and pathway metrics, keeps itself up-to-date automatically.
- Note: RFC 1812 defines the router's part: forwarding without connection state, so that another path can take over.

### units[0].learn.facts[8] ("fact-out-of-order") — ✅

Text: Out of order: when packets of one download take different ways, as when a route changes, some can be held up and a later one can arrive first.

- `rfc-8085` §3.3
  > The Internet can significantly delay some
  > packets with respect to others, e.g., due to routing transients,
  > intermittent connectivity, or mobility. This can cause reordering
- `rfc-2991` §2
  > Since each of the redundant paths may have a different latency
  > involved, having packets take separate paths can cause packets
  > to always arrive out of order
- `rfc-2991` §3
  > the potential for packet reordering and packet loss due to
  > route flaps can be much greater than when not using multipath.
- `cisco-cef-load-balancing` §Per-Packet Load Balancing
  > packets for a given source-destination host pair might take different paths. Per-packet load balancing can therefore introduce reordering of packets.
- Note: neither RFC is obsoleted.

### units[0].learn.facts[9] ("fact-ip-promises") — ✅

Text: IP itself: promises no order and no delivery: packets may arrive out of order, or not at all.

- `rfc-1122` §1.1.3
  > IP is a connectionless or datagram internetwork service,
  > providing no end-to-end delivery guarantees. Thus, IP
  > datagrams may arrive at the destination host damaged,
  > duplicated, out of order, or not at all.
- `rfc-791` §1.2
  > There are no mechanisms to augment end-to-end data
  > reliability, flow control, sequencing, or other services commonly
  > found in host-to-host protocols.
- `rfc-1812` §2.2.1
  > IP datagrams may arrive at the
  > destination host damaged, duplicated, out of order, or not at all.
- `microsoft-osi` §Transport layer
  > if the network layer is unreliable or supports datagrams (as with TCP/IP's IP layer or NWLink's IPX layer), the transport layer should include frame sequencing and acknowledgment
- Note: RFC 791 defines IP's service and its limits.

### units[0].learn.facts[10] ("fact-back-in-order") — ✅

Text: Put back in order by: TCP at the receiver: it holds pieces that come early and hands the bytes on in order, so the app just gets the bytes.

- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to
  > applications.
- `rfc-9293` §3.10
  > they are generally queued
  > and processed in sequence number order.
- `rfc-9293` §3.10.7.4
  > Segments with higher
  > beginning sequence numbers SHOULD be held for later
  > processing (SHLD-31).
- `rfc-9293` §3.7
  > TCP guarantees no correlation between the boundaries of TCP
  > segments sent and received and the boundaries of the read or write
  > buffers of user application data.
- `microsoft-osi` §Transport layer
  > The transport layer ensures that messages are delivered error free, in sequence, and with no loss or duplication.
- Note: RFC 9293 defines how the receiving TCP handles segments. Holding early ones is a strong recommendation there, not a must, and is the ordinary case.

### units[0].learn.facts[11] ("fact-ports") — ✅

Text: Ports here: the web server’s TCP port 80; your laptop’s side uses a port of its own.

- `rfc-9110` §4.2.1
  > If the port
  > subcomponent is empty or not given, TCP port 80 (the reserved port
  > for WWW services) is the default.
- `nist-sp800-41r1` §2
  > a destination port number generally identifies a service listening on the destination host, and a source port
  > usually identifies the port number on the source host that the destination host should reply to.
- `rfc-9293` §2.2
  > TCP uses port numbers to identify application services and to
  > multiplex distinct flows between hosts.
- Note: RFC 9110 defines port 80 as the default for plain HTTP; RFC 9293 defines TCP's ports and what they are for.
- Note: it speaks of this example only, and leaves out that most sites today are reached over HTTPS, on another port.

### units[0].learn.facts[12] ("fact-defined") — ✅

Text: Defined in: RFC 791 (IPv4) and RFC 8200 (IPv6); TCP’s segments in RFC 9293.

- `rfc-791` §1.1
  > The internet protocol provides for
  > transmitting blocks of data called datagrams from sources to
  > destinations
- `rfc-8200` §1
  > IP version 6 (IPv6) is a new version of the Internet Protocol (IP),
  > designed as the successor to IP version 4 (IPv4) [RFC791].
  > … This document specifies the basic IPv6 header
- `rfc-9293` §4
  > In particular, a TCP segment is the
  > unit of data transferred between a pair of TCP modules.
- Note: each is the current defining document: RFC 791 for IPv4, RFC 8200 for IPv6, RFC 9293 for TCP. The RFC Editor lists none of the three as obsoleted.

### units[0].learn.facts[13] ("fact-osi") — ✅

Text: OSI layer: 3, network.

- `cloudflare-network-layers` §Network Layers
  > 3 Network layer IP, GRE, any packet/protocol
- `microsoft-osi` §Transport layer
  > if the network layer is unreliable or supports datagrams (as with TCP/IP's IP layer or NWLink's IPX layer)
- `nist-sp800-41r1` §2
  > IP Layer (also known as the Network Layer). This layer routes packets across networks.
- Note: two independent vendors put IP and its packets at the OSI network layer, and Cloudflare gives the number.

### units[0].practice[0].options[0] (question "who-cuts") — ✅

Text (the answer): TCP on the server, into segments of up to 1,460 bytes. Right. TCP cuts the stream of bytes into segments sized to fit the link, and IP puts each one in a packet.

- `rfc-9293` §3.7
  > ingesting a stream of bytes from a sending application and
  > packetizing that stream of bytes into TCP segments. … Avoiding sending a TCP segment that would result in an IP datagram
  > larger than the smallest MTU along an IP network path
- `rfc-9293` §3.7.1
  > The MSS value to be sent in an MSS Option should be equal to the
  > effective MTU minus the fixed IP and TCP headers.
- `rfc-8900` §4.1
  > TCP divides that stream
  > of data into segments … The underlying IP module
  > prepends an IP header and forwards the resulting packet.
- `microsoft-azure-tcpip-tuning` §TCP MSS window scaling and PMTUD
  > An interface with an MTU of 1,500 has an MSS of 1,460.
- Note: RFC 9293 defines TCP segmentation and segment size.

### units[0].practice[0].options[1] (question "who-cuts") — ✅

Text (not the answer): IP, which cuts the file into packets. Not quite. IP carries each segment in a packet. IP can split a packet that’s too big for a link, but TCP sizes its pieces so that isn’t needed.

- `rfc-9293` §2.2
  > with each TCP segment sent as an Internet Protocol (IP)
  > datagram.
- `rfc-791` §2.3
  > To overcome this difficulty, a
  > fragmentation mechanism is provided in the internet protocol.
- `rfc-9293` §3.7.2
  > Both
  > PMTUD and PLPMTUD help TCP choose segment sizes that avoid both
  > on-path (for IPv4) and source fragmentation (IPv4 and IPv6).
- `rfc-8900` §4.1
  > If the TCP MSS is sufficiently small, then the underlying IP module
  > never produces a packet whose length is greater than the actual PMTU.
  > Therefore, IP fragmentation is not required.
- Note: RFC 791 defines IPv4 fragmentation and RFC 9293 how TCP avoids it. The option is rightly marked wrong.

### units[0].practice[0].options[2] (question "who-cuts") — ✅

Text (not the answer): Each router on the way, to fit its next link. Not quite. The server’s TCP cuts the data before it leaves, sized for the way ahead, and routers just pass each packet on.

- `rfc-9293` §3.7
  > Avoiding sending a TCP segment that would result in an IP datagram
  > larger than the smallest MTU along an IP network path
- `rfc-9293` §3.7.2
  > help TCP choose segment sizes that avoid both
  > on-path (for IPv4) and source fragmentation (IPv4 and IPv6).
- `rfc-8200` §4.5
  > fragmentation in IPv6 is performed only by source nodes, not by
  > routers along a packet's delivery path
- `rfc-1812` §2.4
  > routers are
  > designed to be stateless, forwarding each IP packet independently
  > of other packets.
- Note: RFC 9293 defines TCP's sizing, RFC 8200 the IPv6 rule, and RFC 1812 what IPv4 routers do.
- Note: it leaves out that an IPv4 router may split a packet that is too big. The feedback is about this download, whose pieces fit, and Learn's Go deeper gives the exception.

### units[0].practice[1].options[0] (question "early-pieces") — ✅

Text (the answer): Your laptop’s TCP holds 3 and 4, and when 2 arrives, hands the bytes on in order. Right. TCP numbers every byte, holds pieces that come early, and hands the bytes to the browser in order.

- `rfc-9293` §3.4
  > every octet of data sent
  > over a TCP connection has a sequence number.
- `rfc-9293` §3.10
  > they are generally queued
  > and processed in sequence number order.
- `rfc-9293` §3.10.7.4
  > Segments with higher
  > beginning sequence numbers SHOULD be held for later
  > processing (SHLD-31).
- `microsoft-osi` §Transport layer
  > The transport layer ensures that messages are delivered error free, in sequence, and with no loss or duplication.
- Note: RFC 9293 defines the numbering, the holding and the order.

### units[0].practice[1].options[1] (question "early-pieces") — ✅

Text (not the answer): The browser gets them as they come, and the page is jumbled. Not quite. TCP hands the browser the bytes in order, so it never sees them out of order.

- `rfc-9293` §2.2
  > TCP provides a reliable, in-order, byte-stream service to
  > applications.
- `rfc-9293` §3.10
  > they are generally queued
  > and processed in sequence number order.
- `microsoft-osi` §Transport layer
  > The transport layer ensures that messages are delivered error free, in sequence, and with no loss or duplication.
- Note: RFC 9293 defines the service TCP gives an application. The option is rightly marked wrong.

### units[0].practice[1].options[2] (question "early-pieces") — ✅

Text (not the answer): IP puts them back in order on the way. Not quite. IP promises no order: each packet travels on its own. Putting the pieces back in order is TCP’s job, at your end.

- `rfc-1122` §1.1.3
  > TCP is a reliable connection-oriented transport service
  > that provides end-to-end reliability, resequencing, and
  > flow control. … Thus, IP
  > datagrams may arrive at the destination host damaged,
  > duplicated, out of order, or not at all.
- `rfc-791` §1.2
  > There are no mechanisms to augment end-to-end data
  > reliability, flow control, sequencing, or other services commonly
  > found in host-to-host protocols.
- `rfc-791` §1.4
  > The internet protocol treats each internet datagram as an independent
  > entity unrelated to any other internet datagram.
- `rfc-9293` §3.10
  > they are generally queued
  > and processed in sequence number order.
- Note: RFC 791 defines IP's service and RFC 9293 TCP's reordering. The option is rightly marked wrong.

## Traced, example and unbacked items

Lesson level:

- title: ✅
- units[0].name: ✅
- backing (the lesson's subtitle and summary): ✅ The opening words only pick out a file that needs more than one packet. Cutting, addresses and reordering are all in Learn.
- units[0].backing (the unit's full name and purpose): ✅
- units[0].scene.backing (the scene): ✅ Labels and an empty table. The table stands for what the laptop's TCP is holding.

Overview:

- units[0].overview.hookBacking (the Overview hook): ✅
- units[0].overview.backing (the Overview description): ✅
- units[0].overview.facts[0] (Overview fact "Each piece"): ✅ It leaves out the 1,500-byte link that Learn names, and says "up to".
- units[0].overview.facts[1] (Overview fact "Each packet carries"): ✅
- units[0].overview.facts[2] (Overview fact "Travels"): ✅
- units[0].overview.facts[3] (Overview fact "Put back in order by"): ✅
- units[0].overview.facts[4] (Overview fact "OSI layer"): ✅

Step "segmentation":

- units[0].steps[0] (step "segmentation"): ✅ 5,840 is four times 1,460. "On most links" repeats what fact-mtu says; the ⚠️ is on that Learn part, not on this repeat of it.
- units[0].steps[0].facts[0] (step "segmentation", fact "File"): ✅ Example data: a file name and a made-up size.
- units[0].steps[0].facts[1] (step "segmentation", fact "Largest packet"): ✅ The same words as fact-mtu; see above.
- units[0].steps[0].facts[2] (step "segmentation", fact "Each piece"): ✅
- units[0].steps[0].facts[3] (step "segmentation", fact "Pieces"): ✅ 1,460,000 divided by 1,460 is 1,000.
- units[0].steps[0].events[0] (event "s1-req"): ✅ The addresses are from the private and documentation ranges.
- units[0].steps[0].events[1] (event "s1-cut"): ✅

Step "packet-headers":

- units[0].steps[1] (step "packet-headers"): ✅ It leaves out address translation: a home laptop's private address would be swapped at its router. The example keeps to the laptop's own address, and nothing in the lesson says otherwise.
- units[0].steps[1].facts[0] (step "packet-headers", fact "From"): ✅
- units[0].steps[1].facts[1] (step "packet-headers", fact "To"): ✅
- units[0].steps[1].facts[2] (step "packet-headers", fact "Piece 1"): ✅ Counting from 1 leaves out the arbitrary starting number that a real connection uses.
- units[0].steps[1].facts[3] (step "packet-headers", fact "A packet"): ✅
- units[0].steps[1].events[0] (event "s2-p1"): ✅
- units[0].steps[1].events[1] (event "s2-t1"): ✅

Step "forwarding":

- units[0].steps[2] (step "forwarding"): ✅ Deciding for every packet and usually going the same way are both in Learn, and they agree.
- units[0].steps[2].facts[0] (step "forwarding", fact "Each packet"): ✅
- units[0].steps[2].facts[1] (step "forwarding", fact "Every router"): ✅
- units[0].steps[2].facts[2] (step "forwarding", fact "One download"): ✅
- units[0].steps[2].events[0] (event "s3-p2"): ✅ Bytes 1,461 to 2,920 are the second 1,460.

Step "route-change":

- units[0].steps[3] (step "route-change"): ✅ The routers' letters are the scene's own. The cause, the delay and the holding are in Learn.
- units[0].steps[3].facts[0] (step "route-change", fact "Arrived"): ✅
- units[0].steps[3].facts[1] (step "route-change", fact "Why"): ✅
- units[0].steps[3].facts[2] (step "route-change", fact "Pieces 3 and 4"): ✅
- units[0].steps[3].facts[3] (step "route-change", fact "The new way"): ✅
- units[0].steps[3].events[0] (event "s4-p3"): ✅ Bytes 2,921 to 4,380 are the third 1,460.
- units[0].steps[3].events[1] (event "s4-t3"): ✅
- units[0].steps[3].events[2] (event "s4-p4"): ✅ Bytes 4,381 to 5,840 are the fourth 1,460.
- units[0].steps[3].events[3] (event "s4-t4"): ✅
- units[0].steps[3].events[4] (event "s4-p2"): ✅
- units[0].steps[3].events[5] (event "s4-t2"): ✅

Step "in-order-delivery":

- units[0].steps[4] (step "in-order-delivery"): ✅ It shows the handing over as one moment at the end. TCP may also hand over piece 1 as soon as it comes. What the browser gets, and in what order, is right either way.
- units[0].steps[4].facts[0] (step "in-order-delivery", fact "The browser got"): ✅
- units[0].steps[4].facts[1] (step "in-order-delivery", fact "Who put them in order"): ✅
- units[0].steps[4].facts[2] (step "in-order-delivery", fact "IP itself"): ✅
- units[0].steps[4].events[0] (event "s5-order"): ✅
- units[0].steps[4].events[1] (event "s5-done"): ✅ The same simplification as the step.

Practice prompts:

- units[0].practice[0].prompt (question "who-cuts"): ✅ No false premise: 5,840 bytes do not fit in one packet here.
- units[0].practice[1].prompt (question "early-pieces"): ✅ No false premise.

## Sources

All checked on 2026-12-26. For each RFC, its page at the RFC Editor was read for its obsoleted-by and updated-by lines.

- `cisco-cef-load-balancing`: live on cisco.com, last updated in 2012 for an older software release. Used for how a router shares traffic between paths, which RFC 8900 (2020) describes as still commonly deployed.
- `cisco-what-is-routing`: live, a current explainer page.
- `cloudflare-network-layers`: live, last updated October 2026.
- `microsoft-azure-tcpip-tuning`: live, documentation of a current product.
- `microsoft-osi`: live, last updated January 2025.
- `nist-sp800-41r1`: listed as final by NIST, with no withdrawal and no newer revision shown.
- `nist-sp800-77r1`: listed as final by NIST, with no withdrawal and no newer revision shown.
- `rfc-1122`: not obsoleted. Updated by nine RFCs, among them 9293, 6298 and 6864. None changes the terms or the IP service cited here.
- `rfc-1191`: not obsoleted, and not updated. Its remark on the practice of its day is old, and no claim rests on it.
- `rfc-1812`: not obsoleted. Updated by RFC 2644 (directed broadcasts) and RFC 6633 (source quench), which do not touch the cited sections.
- `rfc-2991`: not obsoleted, and not updated. Informational.
- `rfc-6298`: not obsoleted, and not updated.
- `rfc-791`: not obsoleted. Updated by RFC 1349, RFC 2474 and RFC 6864, on fields the lesson does not name.
- `rfc-8085`: not obsoleted. Updated by RFC 8899, on path MTU discovery.
- `rfc-8200`: not obsoleted. Updated by RFC 9673, on hop-by-hop options.
- `rfc-8900`: not obsoleted, and not updated.
- `rfc-894`: not obsoleted, and not updated.
- `rfc-9110`: not obsoleted, and not updated.
- `rfc-9293`: not obsoleted, and not updated.

## Limit overrides

None.
