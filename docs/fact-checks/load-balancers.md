```json fact-check
{
  "slug": "load-balancers",
  "hash": "44f2d9628338e6aed0cc4ce7519cb9782e94fb26e11dc802f505490e624f5c70",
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
    "units[0].overview.facts[0] (Overview fact \"Does\")": "✅",
    "units[0].overview.facts[1] (Overview fact \"Readers use\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Checks\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"A failing server\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "✅",
    "units[0].steps[0] (step \"one-address\")": "⚠️",
    "units[0].steps[0].facts[0] (step \"one-address\", fact \"Readers use\")": "✅",
    "units[0].steps[0].facts[1] (step \"one-address\", fact \"Behind it\")": "✅",
    "units[0].steps[0].facts[2] (step \"one-address\", fact \"The servers’ addresses\")": "✅",
    "units[0].steps[0].facts[3] (step \"one-address\", fact \"Your request went to\")": "✅",
    "units[0].steps[0].events[0] (event \"s1-req\")": "✅",
    "units[0].steps[0].events[1] (event \"s1-a\")": "✅",
    "units[0].steps[1] (step \"spread\")": "✅",
    "units[0].steps[1].facts[0] (step \"spread\", fact \"This balancer picks\")": "✅",
    "units[0].steps[1].facts[1] (step \"spread\", fact \"Other ways\")": "✅",
    "units[0].steps[1].facts[2] (step \"spread\", fact \"Each server has\")": "✅",
    "units[0].steps[1].events[0] (event \"s2-req-b\")": "✅",
    "units[0].steps[1].events[1] (event \"s2-b\")": "✅",
    "units[0].steps[1].events[2] (event \"s2-req-c\")": "✅",
    "units[0].steps[1].events[3] (event \"s2-c\")": "✅",
    "units[0].steps[2] (step \"health-check-fails\")": "✅",
    "units[0].steps[2].facts[0] (step \"health-check-fails\", fact \"Checks\")": "✅",
    "units[0].steps[2].facts[1] (step \"health-check-fails\", fact \"A check fails when\")": "✅",
    "units[0].steps[2].facts[2] (step \"health-check-fails\", fact \"This balancer acts after\")": "✅",
    "units[0].steps[2].facts[3] (step \"health-check-fails\", fact \"Server B\")": "✅",
    "units[0].steps[2].events[0] (event \"s3-chk-a\")": "✅",
    "units[0].steps[2].events[1] (event \"s3-ok-a\")": "✅",
    "units[0].steps[2].events[2] (event \"s3-chk-b\")": "✅",
    "units[0].steps[2].events[3] (event \"s3-quiet-1\")": "✅",
    "units[0].steps[2].events[4] (event \"s3-b1\")": "✅",
    "units[0].steps[2].events[5] (event \"s3-chk-b2\")": "✅",
    "units[0].steps[2].events[6] (event \"s3-quiet-2\")": "✅",
    "units[0].steps[2].events[7] (event \"s3-b2\")": "✅",
    "units[0].steps[3] (step \"skipped\")": "✅",
    "units[0].steps[3].facts[0] (step \"skipped\", fact \"Server B\")": "✅",
    "units[0].steps[3].facts[1] (step \"skipped\", fact \"B’s turn\")": "✅",
    "units[0].steps[3].facts[2] (step \"skipped\", fact \"Readers\")": "✅",
    "units[0].steps[3].facts[3] (step \"skipped\", fact \"Checks to B\")": "✅",
    "units[0].steps[3].events[0] (event \"s4-req-a\")": "✅",
    "units[0].steps[3].events[1] (event \"s4-a2\")": "✅",
    "units[0].steps[3].events[2] (event \"s4-req-c\")": "✅",
    "units[0].steps[3].events[3] (event \"s4-c2\")": "✅",
    "units[0].steps[3].events[4] (event \"s4-req-a3\")": "✅",
    "units[0].steps[3].events[5] (event \"s4-a3\")": "✅",
    "units[0].steps[3].events[6] (event \"s4-chk-b\")": "✅",
    "units[0].steps[3].events[7] (event \"s4-quiet\")": "✅",
    "units[0].steps[4] (step \"healthy-again\")": "✅",
    "units[0].steps[4].facts[0] (step \"healthy-again\", fact \"B is healthy after\")": "✅",
    "units[0].steps[4].facts[1] (step \"healthy-again\", fact \"The next request\")": "✅",
    "units[0].steps[4].facts[2] (step \"healthy-again\", fact \"The pool\")": "✅",
    "units[0].steps[4].events[0] (event \"s5-chk-1\")": "✅",
    "units[0].steps[4].events[1] (event \"s5-ok-1\")": "✅",
    "units[0].steps[4].events[2] (event \"s5-b1\")": "✅",
    "units[0].steps[4].events[3] (event \"s5-chk-2\")": "✅",
    "units[0].steps[4].events[4] (event \"s5-ok-2\")": "✅",
    "units[0].steps[4].events[5] (event \"s5-b2\")": "✅",
    "units[0].steps[4].events[6] (event \"s5-req-b\")": "✅",
    "units[0].steps[4].events[7] (event \"s5-b3\")": "✅",
    "units[0].steps[0].deep[0] (step \"one-address\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"spread\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"health-check-fails\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"skipped\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"healthy-again\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.lead[1] (\"lead-2\")": "✅",
    "units[0].learn.terms[0] (\"term-load-balancer\")": "✅",
    "units[0].learn.terms[1] (\"term-pool\")": "✅",
    "units[0].learn.terms[2] (\"term-health-check\")": "✅",
    "units[0].learn.terms[3] (\"term-unhealthy\")": "✅",
    "units[0].learn.terms[4] (\"term-round-robin\")": "✅",
    "units[0].learn.terms[5] (\"term-least-requests\")": "✅",
    "units[0].learn.terms[6] (\"term-hash\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.deep[0] (\"deep-layers\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-firewall\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-open\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-what\")": "✅",
    "units[0].learn.facts[1] (\"fact-address\")": "✅",
    "units[0].learn.facts[2] (\"fact-private\")": "✅",
    "units[0].learn.facts[3] (\"fact-methods\")": "✅",
    "units[0].learn.facts[4] (\"fact-checks\")": "✅",
    "units[0].learn.facts[5] (\"fact-threshold\")": "✅",
    "units[0].learn.facts[6] (\"fact-unhealthy\")": "✅",
    "units[0].learn.facts[7] (\"fact-back\")": "✅",
    "units[0].learn.facts[8] (\"fact-here\")": "✅",
    "units[0].learn.facts[9] (\"fact-osi\")": "✅",
    "units[0].practice[0].options[0] (question \"skipped\")": "✅",
    "units[0].practice[0].options[1] (question \"skipped\")": "✅",
    "units[0].practice[0].options[2] (question \"skipped\")": "✅",
    "units[0].practice[1].options[0] (question \"in-turn\")": "✅",
    "units[0].practice[1].options[1] (question \"in-turn\")": "✅",
    "units[0].practice[0].prompt (question \"skipped\")": "✅",
    "units[0].practice[1].prompt (question \"in-turn\")": "✅"
  },
  "sources": [
    { "id": "cloudflare-lb-components", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-lb-health", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-lb-lor", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-lb-maintenance", "current": true, "checked": "2026-12-26" },
    { "id": "cloudflare-lb-proxy-modes", "current": true, "checked": "2026-12-26" },
    { "id": "google-backend-service", "current": true, "checked": "2026-12-26" },
    { "id": "google-health-checks", "current": true, "checked": "2026-12-26" },
    { "id": "google-lb-overview", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-app-gateway", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-app-gateway-how", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-azure-lb", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-azure-lb-components", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-azure-lb-distribution", "current": true, "checked": "2026-12-26" },
    { "id": "microsoft-azure-lb-probes", "current": true, "checked": "2026-12-26" },
    { "id": "rfc-9110", "current": true, "checked": "2026-12-26" }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-26",
    "count": 147,
    "digest": "218dc7dde700ca6c2c595d6830d629b8b7596999249e8f1cb9845fd2758c93cf",
    "files": {
      "microsoft-azure-lb": "cd3485f274862fda476b437ee24e3e70b67b148ce5624b01d2da6ab148b4264a",
      "microsoft-app-gateway": "4530c1b3270e7ccc7e10085f63be23791ee71d428cc3decac1a513c2c9bf4e6f",
      "cloudflare-lb-proxy-modes": "8dbc896bb7afb77b2556e0cd1251eec750fc156f9002781e34d0920f6d32618f",
      "google-lb-overview": "b4e643559448eb33b3341ed9e54e4729550834c741ee7dbd119baca3073ee920",
      "microsoft-azure-lb-components": "5b310ae12ff2f1e651a924ca1d4bd5cfda642dcee215e6a7b72afb8085a6b49e",
      "microsoft-azure-lb-distribution": "08591536e2055f4f471c82b56cfc9c861ef5b25c66977e590a908c7a03239ceb",
      "google-backend-service": "bd657d10525f315c16970a2c638c9b302ae7b0c583d071e65740a6d1e8ca521c",
      "microsoft-azure-lb-probes": "fd0db69671f02d9cc28e1bd9c2bd5df539c8fe415c97cf1e12bc82200350cec4",
      "google-health-checks": "8cd988272cdf10bead0bb681920b7cb60a9891a11133a864eddb62bd4df503fa",
      "cloudflare-lb-maintenance": "257f201714b7bff5afd6879f69e37b3aa1562398dcfe99f2893491514aff0bf3",
      "cloudflare-lb-components": "6bcc5e706f1b3a2d35e72f16ba0b9784e1d6c697625e8b52d8f48ba6c2850059",
      "microsoft-app-gateway-how": "507f551323ba25d016797f6dfecfd514faee553e93069f113ca8c3dd8e585165",
      "cloudflare-lb-health": "8e36eb3fea8d533df90bcf13f35f2dd39cc3a9be01ab84edf51d25bf663ac6f7",
      "cloudflare-lb-lor": "21dcba956bc7e921cbdf2d2ebe3fb277d51ec88e5b2fa2371c4eb8bca34196ad",
      "rfc-9110": "d431760660ea44e130f6e919dab216df2d0b3a490567a98089267523368fe1e5"
    }
  },
  "items": {
    "title": "ae1e8f1d622709e08b756f4c90ae7b835445f98b98777ae0ac3c470e47ee8906",
    "units[0].name": "b342bc404e5fde2e3d995a4b05c61458f6806531cd5093d71bcd4337256b3403",
    "units[0].osi": "a15ac249c71e72020abbb1ef08e3f66cf0e0530e4ed1860034502d9de64ea2e8",
    "backing (the lesson's subtitle and summary)": "059fcb43990f3d604692660e0743a09076d626fd2780081e414683b94f2bea45",
    "units[0].backing (the unit's full name and purpose)": "07d01860a7ecdeb7367752ab060d9981424d01051376a1f60740cb9c9f59e45a",
    "units[0].scene.backing (the scene)": "de69704a7bd931a76d706efc98324c6e9cea2cec261a29b3cdfa8228fc3c732a",
    "units[0].overview.hookBacking (the Overview hook)": "afb3d45fc460f2065f505b75ac415e0472a99e18977b2cb12f57eea02e704f48",
    "units[0].overview.backing (the Overview description)": "d3cdbd3357bdd3389e818b9b6c532ce5d1c64c70f0341024aba66a5219224427",
    "units[0].overview.facts[0] (Overview fact \"Does\")": "bbb3d85205edc3a529d3d6d47de4fd60a2d7f78fa40db631a45c22c7756b8b11",
    "units[0].overview.facts[1] (Overview fact \"Readers use\")": "42aee186a38a062f01e1213854ab9781bee5a447125359d807fc37add7b4f61b",
    "units[0].overview.facts[2] (Overview fact \"Checks\")": "a72710fb0f8d78fd18ea9698f8e5be739c76c1f6c7d8a163a096b0c46c6ebab1",
    "units[0].overview.facts[3] (Overview fact \"A failing server\")": "fdfe138b4e799e74ad13224b192e3e75b528f31da79bc4145570b577f432d1a1",
    "units[0].overview.facts[4] (Overview fact \"OSI layer\")": "7e59326740f941b57162e02b8376e08b2199df9464e5dfa8e41cfff211b5490f",
    "units[0].steps[0] (step \"one-address\")": "0bff0a3191fd8853c21074beebbfb7117485bfccde2a3f6bb82ad3fea3095313",
    "units[0].steps[0].facts[0] (step \"one-address\", fact \"Readers use\")": "f172f095cff280d6c82fb039f96285ab5416a85fcb4948b8b420c9033c22f81a",
    "units[0].steps[0].facts[1] (step \"one-address\", fact \"Behind it\")": "2bf292126e795bb96c2bd390c66f7b29c90bbfcc72267a2f3899edfac11229f8",
    "units[0].steps[0].facts[2] (step \"one-address\", fact \"The servers’ addresses\")": "5298a8a5750595be78ddca2e40db636234abd155761a364ceb84d88b0b95774c",
    "units[0].steps[0].facts[3] (step \"one-address\", fact \"Your request went to\")": "7bca103f073a61d42936f019bc0028db42b051bc5cb083c0f33fb89135ed9039",
    "units[0].steps[0].events[0] (event \"s1-req\")": "4a0c579e30f761821117fabb46bcd63060657af92e436adef3e5d522755cda33",
    "units[0].steps[0].events[1] (event \"s1-a\")": "412efa58867952f16e1abe4dd9ca25bd4bdf7e2dfb50520256085cac0907351f",
    "units[0].steps[1] (step \"spread\")": "33eb6111c1a703bfde034c124447a3807f86087707affe9a73ce9078a9e60f4f",
    "units[0].steps[1].facts[0] (step \"spread\", fact \"This balancer picks\")": "5ae99319b2a08aa54dfb14e085c9a8e6a75c447dca16640725b6685717e4f031",
    "units[0].steps[1].facts[1] (step \"spread\", fact \"Other ways\")": "c556933f2a9def7bd0b100d29c4532bc92d71c0b0b53bc600a76f815cc9f49a4",
    "units[0].steps[1].facts[2] (step \"spread\", fact \"Each server has\")": "f933f6b6f0e97ad81f60bffe4b6dc6aae037f3bf858f5113ee12018fab12ad1c",
    "units[0].steps[1].events[0] (event \"s2-req-b\")": "8750d0efe2ac1e8c4d9141fc406e04fdef150a05a8714e1cbf495316fa6dd81a",
    "units[0].steps[1].events[1] (event \"s2-b\")": "215454a4f6e5ee7b80cd12a079acd2f48f071d3c8b9a082c60396b8b96f5b5b2",
    "units[0].steps[1].events[2] (event \"s2-req-c\")": "bf6091c0aba372d527805229dc12cf1d6c3083840a60498d0a5a9fddf519af75",
    "units[0].steps[1].events[3] (event \"s2-c\")": "d00b9889b19fbbd23029f1a15cb080dbec71b4af4728de7601bb84e8d5dc103e",
    "units[0].steps[2] (step \"health-check-fails\")": "846c3d83087f7c5b4b0655a74554f7b1ae10f179fc9d218a707f5cf9ef05d095",
    "units[0].steps[2].facts[0] (step \"health-check-fails\", fact \"Checks\")": "9529c905ffeeb707113f90bd97277db2a085a968b21c3177018798024d66400f",
    "units[0].steps[2].facts[1] (step \"health-check-fails\", fact \"A check fails when\")": "fea33466643c5f5cd8ce31b5cd5ca5e08c82fe35f9971d945ba4af3617114c80",
    "units[0].steps[2].facts[2] (step \"health-check-fails\", fact \"This balancer acts after\")": "cf15ae23d63ae89ed3094f150609dcfb69ecebb43682367374baa3d8dfd1d5e4",
    "units[0].steps[2].facts[3] (step \"health-check-fails\", fact \"Server B\")": "8038471754f0b545f8f14d32d86a8f68486f199d97a9e6efe2360e2f874fce12",
    "units[0].steps[2].events[0] (event \"s3-chk-a\")": "12faa30f47e1ac42d84bf5bed253b0eb357aed1016a28fd6eb52e40ced51952e",
    "units[0].steps[2].events[1] (event \"s3-ok-a\")": "b64ea195dd38c88c0fbdfbad6c1f43fb7be6a8acb7908dd4ebcbab6f6b9d957b",
    "units[0].steps[2].events[2] (event \"s3-chk-b\")": "c79fbaf2a2f3b624ce9778768379b39f74765859defe34e28e434cf631b8a7d2",
    "units[0].steps[2].events[3] (event \"s3-quiet-1\")": "6bcd5de6fd3cac327f29e182c6e7c18995afff3de04f1f8e53e82bed8528b2f5",
    "units[0].steps[2].events[4] (event \"s3-b1\")": "3c2fcac30d0e7918952904484766ddba0d3deb698693278a0cf98d31ac65a9c4",
    "units[0].steps[2].events[5] (event \"s3-chk-b2\")": "c79fbaf2a2f3b624ce9778768379b39f74765859defe34e28e434cf631b8a7d2",
    "units[0].steps[2].events[6] (event \"s3-quiet-2\")": "62b2aa03c1ac517f11b522dda093166d21c225d172216be5fb7dfa6a51c49a1d",
    "units[0].steps[2].events[7] (event \"s3-b2\")": "f666967df146bc03335fe595ba8d3cec21cdbf1298855a9c6a4bd666d4251319",
    "units[0].steps[3] (step \"skipped\")": "49cecb95f52bd9dd332329a3e8295d6143e9c049d67c7ad9043c52cc04ddf751",
    "units[0].steps[3].facts[0] (step \"skipped\", fact \"Server B\")": "b72e61ba03acb4c9f72850998bb8eec30c109017314cae9068e5a6b01de33c98",
    "units[0].steps[3].facts[1] (step \"skipped\", fact \"B’s turn\")": "19e40e492eb726b9749bce389d99286fa5c2435351906fbbf63e9e299b87270c",
    "units[0].steps[3].facts[2] (step \"skipped\", fact \"Readers\")": "286c98ce917868d98963d276a6f5eb42b7b11a8e5319b2cbe54eab342f233bfa",
    "units[0].steps[3].facts[3] (step \"skipped\", fact \"Checks to B\")": "6da70f673a322273e661f0043a0e14e26a46cc7bcaa56be66003015b97a7ee76",
    "units[0].steps[3].events[0] (event \"s4-req-a\")": "37633d2c8b0c1fac16aa77ba182b35e4a6f4ae9ea0dd08e22251314a407b5804",
    "units[0].steps[3].events[1] (event \"s4-a2\")": "dd8ff07c3fded45fe883f2a10cce4d202bcac5151789b30026806a7be239b740",
    "units[0].steps[3].events[2] (event \"s4-req-c\")": "b76b30395ef79715bd90892d9e89ab6655a8af70080ca5fd2e3325508270fec5",
    "units[0].steps[3].events[3] (event \"s4-c2\")": "d74d3e9bde143976dddb063a0bab45f3f8869c33418c83ebfea5012284df3f4f",
    "units[0].steps[3].events[4] (event \"s4-req-a3\")": "82d834c7db11ff22d517cca5c6c7b0bed38cf303a1ca2cdc1a5a59361ae88d08",
    "units[0].steps[3].events[5] (event \"s4-a3\")": "99efb3f60497aba268ece322c9dfba62c247977af502d3d5e3e1f1a1ca2ea703",
    "units[0].steps[3].events[6] (event \"s4-chk-b\")": "c79fbaf2a2f3b624ce9778768379b39f74765859defe34e28e434cf631b8a7d2",
    "units[0].steps[3].events[7] (event \"s4-quiet\")": "8a4b9dbf047f7fbf3a4255856ef60af87cacfad188d8854207f8f44229e28856",
    "units[0].steps[4] (step \"healthy-again\")": "acac6d89ceb5949f7053066005f5dca5a36fa42920dfc4ef8d5d0ea1f349b995",
    "units[0].steps[4].facts[0] (step \"healthy-again\", fact \"B is healthy after\")": "d2622469bea1a3ce4f49c3431bc1fec3f46b4406e6a709a8f9ffb689a41dd829",
    "units[0].steps[4].facts[1] (step \"healthy-again\", fact \"The next request\")": "6cce7901858cd29ff881918d2367ec7136746bea04fbb118e36d9799a8e9207d",
    "units[0].steps[4].facts[2] (step \"healthy-again\", fact \"The pool\")": "2bbc001d0a1895463edee99fda487c9c6f8888ad1cf660444cbc02e6ac74aa7c",
    "units[0].steps[4].events[0] (event \"s5-chk-1\")": "c79fbaf2a2f3b624ce9778768379b39f74765859defe34e28e434cf631b8a7d2",
    "units[0].steps[4].events[1] (event \"s5-ok-1\")": "4f4c1510472e70d09e6e3bd4b6aa9b59ec2e092f5a89dc82e1706221766f8f35",
    "units[0].steps[4].events[2] (event \"s5-b1\")": "b9be5786953a1f1f01fa0980f361a9e59e9244f5c46f172cd1785d53972742e4",
    "units[0].steps[4].events[3] (event \"s5-chk-2\")": "c79fbaf2a2f3b624ce9778768379b39f74765859defe34e28e434cf631b8a7d2",
    "units[0].steps[4].events[4] (event \"s5-ok-2\")": "4f4c1510472e70d09e6e3bd4b6aa9b59ec2e092f5a89dc82e1706221766f8f35",
    "units[0].steps[4].events[5] (event \"s5-b2\")": "439fbaeff3ea099b7119d35cee38199f27f67886dd4fd4c974f0a25946a4de1a",
    "units[0].steps[4].events[6] (event \"s5-req-b\")": "a90a976b344ba5a49d19f71e894327497e7ee7e81bb285f24f6403cf87717bff",
    "units[0].steps[4].events[7] (event \"s5-b3\")": "3af2ec96bb7c17e6baa4921b87c27571395d6e9ce35b3598fbc2931b3f8bdb8c",
    "units[0].steps[0].deep[0] (step \"one-address\", Go deeper)": "9f25202f9051229118083fef45a3dc7faa5479d9246ab0b5609ba2f434cdeb43",
    "units[0].steps[1].deep[0] (step \"spread\", Go deeper)": "d399cca8ac4fcb33d6df64eef8812ee20957d59efd22960c55c1fbfa3deee7e3",
    "units[0].steps[2].deep[0] (step \"health-check-fails\", Go deeper)": "1ea08146df9b3f5bcb2a29aa388ccd1c5a1bdb2478990c79b3662e08c5d4e5e7",
    "units[0].steps[3].deep[0] (step \"skipped\", Go deeper)": "df5be2d7625b2f45313e5c8942bcf946c2319b5c9e4d159820ba54ec0d30d9a7",
    "units[0].steps[4].deep[0] (step \"healthy-again\", Go deeper)": "98b4d68dc18d3f190d509bf4f92c5ce294ee5dca14333e49db291d3fb473fd46",
    "units[0].learn.lead[0] (\"lead-1\")": "54651d552ef5dc14067216103b1d94c241a96ce9a7ef8b42b4c67e97a7cf2816",
    "units[0].learn.lead[1] (\"lead-2\")": "d652d4db72efe4291e12bbaae0136bd938dbca4e56c2075086b9ebf4bc994bd0",
    "units[0].learn.terms[0] (\"term-load-balancer\")": "7d955b59d24fb1be578ad84767b54198a0d2f8e82c277d2a2056c7b9b8d77ab5",
    "units[0].learn.terms[1] (\"term-pool\")": "e63428539ae12fae1efd92621530bff74d58042bda8605987aafe8246f8a6fbe",
    "units[0].learn.terms[2] (\"term-health-check\")": "a39fe2effc75325a6720f813942eca38079d5f339c3250df734f3dfe406ebd9d",
    "units[0].learn.terms[3] (\"term-unhealthy\")": "f47eed2efb90daa54bd71aaa7e1c87aa555897de3f0327ebfb282afd1fb186e3",
    "units[0].learn.terms[4] (\"term-round-robin\")": "74958835177e2e603e5c6f40ea63f2f1574f4a24da10b7187a20f5068e331c31",
    "units[0].learn.terms[5] (\"term-least-requests\")": "c5243741af1f6e7122c200c3e3bd9431e5cf0970eb114fcccc68688e0589fcc6",
    "units[0].learn.terms[6] (\"term-hash\")": "667d2a48977d4aafe50dc88f0e1bb4c8adb9f1babca78c7f512d1392ea28ce7c",
    "units[0].learn.pattern (\"pattern\")": "0ea5fd1fa9910f5bb6005fd3744a72d25e9b09f78638681a57a790582d43ca68",
    "units[0].learn.why[0] (\"why-1\")": "e1692454773f8b8c4c3afa40bb89081b7cb9a59fbdd87cfdd6403bd9f5055080",
    "units[0].learn.why[1] (\"why-2\")": "8e6122cd51cafc807ecb04bb7dfff9e1adcb6527f7b35b07bbc26d5c7ac0f8ea",
    "units[0].learn.deep[0] (\"deep-layers\", Learn's Go deeper)": "4640043f8e8891b86684b06a321d53e8be472aebb5667cb653278a5102f01fb3",
    "units[0].learn.deep[1] (\"deep-firewall\", Learn's Go deeper)": "632b8773a9f80df6579b1c886a8783ade71e2d568fa2bee26d3385d2d1ab4e51",
    "units[0].learn.deep[2] (\"deep-open\", Learn's Go deeper)": "d1aafc85a78ee3a542467b64e78903a50a33b38e545ae23cef153810f9eb3b7b",
    "units[0].learn.facts[0] (\"fact-what\")": "4b5d82478593f412a4f4f9a68b5e5325bc58c181a86afc538e12df2916e6fd24",
    "units[0].learn.facts[1] (\"fact-address\")": "ac62a85604a0c7df786736a147442a8eed817186d1fa77c04dfd3c96fdfb9aba",
    "units[0].learn.facts[2] (\"fact-private\")": "866ce9b6cea3311e0057066837ed09185d568208094bb0290aa1800c4a29e657",
    "units[0].learn.facts[3] (\"fact-methods\")": "3bceb3bc9173f807eedbc0d45a8540067ee7c42346a360549d05e667ff96662a",
    "units[0].learn.facts[4] (\"fact-checks\")": "52486d3219e35e65f23064292d56b55ae061ee293dca6d962c331d157557d185",
    "units[0].learn.facts[5] (\"fact-threshold\")": "0bb25d5dd9905a265d0dc260c1869ed6136f03f5981334988380a29b96e9b667",
    "units[0].learn.facts[6] (\"fact-unhealthy\")": "fda8072c999dbe12177e7fed5bece2bc4cd250c6091997c786e8b7d7de2a5420",
    "units[0].learn.facts[7] (\"fact-back\")": "5ed141a18a063e4620da4f4684e2fe6c539d59b3756aefaa579f3a8ffda69f3b",
    "units[0].learn.facts[8] (\"fact-here\")": "9c2591fa016150f6a885da9b0a37393c85c50d1f8afbcef8b75492cfb7e91d0a",
    "units[0].learn.facts[9] (\"fact-osi\")": "d5377669619b0e2c59f2d966bc427fd26bd27206eeb58ca4968defa07f6604b4",
    "units[0].practice[0].options[0] (question \"skipped\")": "f1d04e98ab074d8c60c03efeef8ff36a3547f47c557e29ea3299e4396ca38ab9",
    "units[0].practice[0].options[1] (question \"skipped\")": "27bb3ddbedf783c188adad11e901cee6c1673444c0039b53778c5a62c7310d2f",
    "units[0].practice[0].options[2] (question \"skipped\")": "3a8681d57a692f1d405687aa0299adac6579e968eee988f94cdebafd6b60cb6e",
    "units[0].practice[1].options[0] (question \"in-turn\")": "f17a4ceebc1e0411959f6b40a031871dc88de21d5f9c58719b9eaaa0dc2d5853",
    "units[0].practice[1].options[1] (question \"in-turn\")": "594e0a810605459ee753451b1cf4eb621dd43a92c80612b0fccf85f05f839c01",
    "units[0].practice[0].prompt (question \"skipped\")": "7698f2ba1855568c09408e1f31dc5ab9366af6b136f0be36992dabe13c1d3917",
    "units[0].practice[1].prompt (question \"in-turn\")": "94004de0c5e316886666503e6d463315c093d38c201b373c7f84ee2915668f5b"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: load-balancers

Checked 2026-12-26. 103 items: 102 ✅, 1 ⚠️, 0 ❌.

## Claims

### units[0].osi — ✅

The topic sits at OSI layers 4 and 7.

- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > Azure Load Balancer operates at layer 4 of the Open Systems Interconnection (OSI) model.
- `microsoft-app-gateway` §What is Azure Application Gateway?
  > Application Gateway operates at the application layer (OSI layer 7)
- `cloudflare-lb-proxy-modes` §Layer 4 load balancing
  > Layer 4 load balancers route traffic by forwarding traffic to certain ports or IP addresses.
- `cloudflare-lb-proxy-modes` §Layer 7 load balancing
  > Layer 7 load balancers direct traffic to specific endpoints based on information present in each HTTP/HTTPS request
- `google-lb-overview` §Network Load Balancers
  > Network Load Balancers are Layer 4 load balancers that can handle TCP, UDP, or other IP protocol traffic.
- `google-lb-overview` §Application Load Balancers
  > Application Load Balancers are proxy-based Layer 7 load balancers
- Note: three publishers each place load balancers at both layers. The badge leaves out Cloudflare's DNS-only mode, a rarer kind that has no layer number on that page.
- Note: all four pages are live and describe current products, checked 2026-12-26.

### units[0].steps[0].deep[0] (step "one-address", Go deeper) — ✅

The balancer's address is called its frontend. The servers behind it don't need public addresses of their own, because readers use the frontend's.

- `microsoft-azure-lb-components` §Frontend IP configuration
  > The frontend IP configuration is the IP address of your Azure Load Balancer and the point of contact for clients.
- `microsoft-azure-lb-components` §Backend pool
  > VMs don't need a public IP address to attach to the backend pool of a public load balancer.
- `google-lb-overview` §Key features of Cloud Load Balancing
  > With Cloud Load Balancing, a single anycast IP address is the frontend for all of your backend instances in regions around the world.
- `cloudflare-lb-proxy-modes` §Benefits
  > Supports private IP addresses with Private Network Load Balancing.
- Note: Microsoft and Google both give the name; Microsoft and Cloudflare both say the servers can do without public addresses. It leaves out that one balancer can have several frontend addresses.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].steps[1].deep[0] (step "spread", Go deeper) — ✅

With a hash, the balancer mixes a connection's five values (both addresses, both ports and the protocol) into a number that picks the server. The same five values give the same server, so the whole connection stays there.

- `microsoft-azure-lb-distribution` §Hash based
  > The hash is used to route traffic to healthy backend instances within the backend pool. The algorithm provides stickiness only within a transport session.
- `google-backend-service` §Session affinity
  > Session affinity lets you control how the load balancer selects backends for new connections in a predictable way as long as the number of healthy backends remains constant.
  > … By default, all Google Cloud load balancers select backends by using a five-tuple hash (--session-affinity=NONE), as follows:
- Note: both pages list the same five values. The claim leaves out that a change in the pool or in a server's health can change where a hash points.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].steps[2].deep[0] (step "health-check-fails", Go deeper) — ✅

How often to check, and how many missed checks in a row count, are settings chosen by whoever runs the balancer. A check can also be just opening a connection, with no request for a page.

- `microsoft-azure-lb-probes` §Probe properties
  > The amount of time (in seconds) between different probes on two consecutive health check attempts to the virtual machine
  > … The number of times the health probe needs to succeed or fail in order to allow or deny traffic from being delivered to the virtual machine
- `google-health-checks` §Health checks overview
  > Based on a configurable number of sequential successful or failed probes, an overall health state is computed for each backend.
- `google-health-checks` §Probes
  > When you create a health check or a legacy health check, you specify the following flags or accept their default values.
  > … These flags control how frequently each probe evaluates instances in instance groups or endpoints in zonal NEGs.
- `microsoft-azure-lb-probes` §Probe protocol
  > TCP probes initiate a connection by performing a three-way open TCP handshake with the defined port.
- `google-health-checks` §Success criteria for SSL and TCP
  > For TCP health checks, a health check prober must successfully open a TCP connection to the backend before the health check timeout.
- Note: it leaves out that both settings have defaults if nobody chooses.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].steps[3].deep[0] (step "skipped", Go deeper) — ✅

Marking B unhealthy stops new requests to it. Connections already open to B usually aren't cut at once by the balancer: they carry on until they close.

- `microsoft-azure-lb-probes` §Probe down behavior
  > New TCP connections succeed to remaining healthy backend endpoint. Established TCP connections to this backend endpoint continue.
- `google-health-checks` §Health state
  > Unhealthy backends are not eligible to receive new connections; however, existing connections are *not* immediately terminated. Instead, the connection remains open until a timeout occurs or until traffic is dropped.
- `cloudflare-lb-maintenance` §Perform planned maintenance
  > When an endpoint becomes unhealthy, Cloudflare Load Balancing stops routing new requests to it. However, existing connections (including long-lived WebSocket connections) are not terminated — they remain open until they close naturally.
- Note: it leaves out that Azure moves UDP flows to another server; "usually" covers that.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].steps[4].deep[0] (step "healthy-again", Go deeper) — ✅

Some balancers can also be set to keep sending one reader's requests to the same server. It's called session affinity.

- `microsoft-azure-lb-distribution` §Session persistence
  > Session persistence is also known session affinity, source IP affinity, or client IP affinity.
  > … When using session persistence, connections from the same client go to the same backend instance within the backend pool.
- `google-backend-service` §Session affinity
  > This is useful for applications that need multiple requests from a given user to be directed to the same backend or endpoint.
- Note: it leaves out that Google promises this only as a best effort, and that a change in the pool can break it.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.lead[0] ("lead-1") — ✅

A load balancer stands in front of a group of servers, its pool, and gives readers one address to use. It passes each new request on to one of the servers, so no one server has to carry all the traffic.

- `microsoft-azure-lb` §Introduction
  > Load balancing refers to efficiently distributing incoming network traffic across a group of backend virtual machines (VMs) or virtual machine scale sets (VMSS).
- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > It's the single point of contact for clients. The service distributes inbound flows that arrive at the load balancer's frontend to backend pool instances.
- `microsoft-azure-lb-components` §Backend pool
  > The backend pool is the group of virtual machines or instances in a virtual machine scale set that serves the incoming request.
- `google-lb-overview` §Cloud Load Balancing overview
  > A load balancer distributes user traffic across multiple instances of your applications.
- `google-lb-overview` §Key features of Cloud Load Balancing
  > a single anycast IP address is the frontend for all of your backend instances
- `cloudflare-lb-components` §Pools
  > As such, a pool can be a group of several endpoints, or you could also have only one endpoint per pool
- `microsoft-app-gateway-how` §How an application gateway routes a request
  > When the application gateway selects the backend pool, it sends the request to one of the healthy backend servers in the pool
- Note: "each new request" is looser than the sources for a layer 4 balancer, which places whole connections. It also leaves out several addresses or pools on one balancer.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.lead[1] ("lead-2") — ✅

It also checks every server again and again. A server that fails its checks gets no new requests until it passes them again.

- `microsoft-azure-lb-probes` §Azure Load Balancer health probes
  > When a health probe fails, the load balancer stops sending new connections to the respective unhealthy instance.
- `microsoft-azure-lb-probes` §Probe interval & timeout
  > The interval value determines how frequently the health probe checks for a response from your backend pool instances.
  > … If the health probe succeeds on the next check, Azure Load Balancer marks your backend pool instances as healthy.
- `google-health-checks` §Health state
  > Previously unhealthy backends can become healthy if they are able to meet the healthy threshold again.
  > … Unhealthy backends are not eligible to receive new connections
- `cloudflare-lb-components` §Monitors
  > When you configure a monitor and attach it to endpoints, the monitor will issue health monitor requests to your endpoints at regular intervals.
- `cloudflare-lb-maintenance` §Perform planned maintenance
  > When an endpoint becomes unhealthy, Cloudflare Load Balancing stops routing new requests to it.
- Note: it leaves out that some balancers send traffic to unhealthy servers as a last resort when every server is unhealthy, and that checks must be set up.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.terms[0] ("term-load-balancer") — ✅

Load balancer: one address in front of several servers, passing each new request to one of them.

- `microsoft-azure-lb` §Introduction
  > Azure Load Balancer is a cloud service that distributes incoming network traffic across backend virtual machines (VMs) or virtual machine scale sets (VMSS).
- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > It's the single point of contact for clients.
- `google-lb-overview` §Cloud Load Balancing overview
  > A load balancer distributes user traffic across multiple instances of your applications.
- `google-lb-overview` §Key features of Cloud Load Balancing
  > a single anycast IP address is the frontend for all of your backend instances
- Note: "each new request" speaks generally; a layer 4 balancer places each new connection.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.terms[1] ("term-pool") — ✅

Pool (backend pool): the group of servers that share the work.

- `microsoft-azure-lb-components` §Backend pool
  > The backend pool is the group of virtual machines or instances in a virtual machine scale set that serves the incoming request.
- `cloudflare-lb-components` §Pools
  > Within Cloudflare, pools represent your endpoints and how they are organized. As such, a pool can be a group of several endpoints
- Note: it leaves out that a pool may hold a single server.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.terms[2] ("term-health-check") — ✅

Health check (probe): a small test sent to each server again and again: does it answer, in time?

- `microsoft-azure-lb-probes` §Azure Load Balancer health probes
  > It sends a request to the instances to check if they're available and responding to requests.
- `microsoft-azure-lb-probes` §Probe protocol
  > The health probe is marked up when the instance responds with an HTTP status 200 within the timeout period.
- `google-health-checks` §Health checks overview
  > Each connection attempt is called a probe. Google Cloud records the success or failure of each probe.
- `cloudflare-lb-health` §How an endpoint becomes unhealthy
  > Does the endpoint respond to the health monitor request at all? If so, does it respond quickly enough (as specified in the monitor's Timeout field)?
- `cloudflare-lb-components` §Monitors
  > the monitor will issue health monitor requests to your endpoints at regular intervals
- Note: it leaves out that a check may also look at what the answer says; the lesson's fact on health checks covers the OK.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.terms[3] ("term-unhealthy") — ✅

Unhealthy: failed its checks, so it gets no new requests.

- `microsoft-azure-lb-probes` §Probe threshold
  > 2 consecutive failures or timeouts are required for the instance to be considered unhealthy and stop receiving new traffic.
- `microsoft-azure-lb-probes` §Azure Load Balancer health probes
  > When a health probe fails, the load balancer stops sending new connections to the respective unhealthy instance.
- `google-health-checks` §Health state
  > Google Cloud considers backends to be unhealthy when the unhealthy threshold has been met. Unhealthy backends are not eligible to receive new connections
- `cloudflare-lb-maintenance` §Perform planned maintenance
  > When an endpoint becomes unhealthy, Cloudflare Load Balancing stops routing new requests to it.
- Note: it leaves out the last-resort case, when every server is unhealthy.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.terms[4] ("term-round-robin") — ✅

Round robin: each new request to the next healthy server, in turn.

- `microsoft-app-gateway-how` §How an application gateway routes a request
  > If the backend pool contains multiple servers, the application gateway uses a round-robin algorithm to route the requests between healthy servers.
- `google-backend-service` §Load balancing locality policy
  > This is the default load balancing locality policy setting in which the load balancer selects a healthy backend in round robin order.
- Note: it leaves out weighted round robin.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.terms[5] ("term-least-requests") — ✅

Least outstanding requests: favouring the servers with fewer requests in progress.

- `cloudflare-lb-lor` §Least Outstanding Requests
  > Least Outstanding Requests steering allows you to route traffic to endpoints that currently have the lowest number of outstanding requests.
  > … Endpoints with more pending requests are weighted proportionately less in relation to others.
- `google-backend-service` §Load balancing locality policy
  > An O(1) algorithm in which the load balancer selects two random healthy hosts and picks the host which has fewer active requests.
- Note: the full name is Cloudflare's; Google's name for the same idea is shorter. It leaves out how each one works it out, by weights or by comparing two servers.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.terms[6] ("term-hash") — ✅

Five-tuple hash: picking the server from a hash, a number worked out from the connection's addresses, ports and protocol, so the whole connection goes to one server.

- `microsoft-azure-lb-distribution` §Hash based
  > Azure Load Balancer uses a five-tuple hash based distribution mode by default.
  > … The hash is used to route traffic to healthy backend instances within the backend pool. The algorithm provides stickiness only within a transport session.
- `google-backend-service` §Session affinity
  > By default, all Google Cloud load balancers select backends by using a five-tuple hash (--session-affinity=NONE), as follows:
- Note: both pages list the source and destination addresses, the source and destination ports, and the protocol. It leaves out what happens when the pool changes.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.pattern ("pattern") — ✅

Arrive at one address; pass to a healthy server; check every server; skip a failing one; use it again once it passes. What a load balancer does, in the order this lesson shows it. The checks keep going, alongside the requests.

- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > It's the single point of contact for clients.
- `google-lb-overview` §Key features of Cloud Load Balancing
  > a single anycast IP address is the frontend for all of your backend instances
- `microsoft-app-gateway-how` §How an application gateway routes a request
  > it sends the request to one of the healthy backend servers in the pool
- `google-backend-service` §Load balancing locality policy
  > the load balancer selects a healthy backend in round robin order
- `microsoft-azure-lb-probes` §Azure Load Balancer health probes
  > When a health probe fails, the load balancer stops sending new connections to the respective unhealthy instance.
- `microsoft-azure-lb-probes` §Probe threshold
  > The probe threshold value is the number of times a health probe will need to succeed or fail consecutively in order for the probe to mark a backend instance as healthy or unhealthy, respectively.
- `google-health-checks` §Health state
  > Google Cloud considers backends to be healthy after this healthy threshold has been met. Healthy backends are eligible to receive new connections.
- `cloudflare-lb-health` §How an endpoint becomes unhealthy
  > Health checks are requests issued by a monitor at regular interval
- Note: the note says plainly that the order is the lesson's own and that the checks run all the time, so the list does not read as a fixed sequence.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.why[0] ("why-1") — ✅

One server can be overwhelmed by too many readers at once. With a balancer in front, a site serves more readers by adding servers to the pool.

- `microsoft-azure-lb-components` §Backend pool
  > To scale cost-effectively and meet high volumes of incoming traffic, add more instances to the backend pool.
- `microsoft-azure-lb` §Why use Azure Load Balancer?
  > By using Azure Load Balancer, you can scale your applications and create highly available services.
- `google-lb-overview` §Cloud Load Balancing overview
  > A load balancer distributes user traffic across multiple instances of your applications. By spreading the load, load balancing reduces the risk that your applications experience performance issues.
- `cloudflare-lb-lor` §Least Outstanding Requests
  > Least Outstanding Requests steering is best to use if your endpoints are easily overwhelmed by a spike in concurrent requests.
- `google-lb-overview` §Application Load Balancers
  > enable you to run and scale your services behind an anycast IP address
- Note: Google states the second sentence more generally than Microsoft: traffic is spread over several copies, and services scale behind one address. The claim leaves out other limits on a site's growth, such as its database.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.why[1] ("why-2") — ✅

If one server fails, the others keep serving, so readers still reach the site.

- `microsoft-azure-lb` §Why use Azure Load Balancer?
  > you can scale your applications and create highly available services
- `microsoft-azure-lb` §Core capabilities
  > Use health probes to ensure traffic is only sent to healthy instances.
- `google-lb-overview` §Key features of Cloud Load Balancing
  > automatic multi-region failover, which moves traffic to failover backends if your primary backends become unhealthy
- `google-health-checks` §Health state
  > Unhealthy backends are not eligible to receive new connections
- `cloudflare-lb-maintenance` §Perform planned maintenance
  > When an endpoint becomes unhealthy, Cloudflare Load Balancing stops routing new requests to it.
- Note: it leaves out the short time before the failure is noticed, when some requests can still go to the failed server.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.deep[0] ("deep-layers", Learn's Go deeper) — ✅

Some balancers work at layer 4 and spread TCP or UDP traffic. Others work at layer 7 and read each web request, so they can send requests for /images to some servers and /video to others.

- `microsoft-azure-lb` §Introduction
  > Use Azure Load Balancer when you need to distribute Layer 4 TCP or UDP traffic across VMs or virtual machine scale sets.
- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > Azure Load Balancer operates at layer 4 of the Open Systems Interconnection (OSI) model.
- `microsoft-app-gateway` §What is Azure Application Gateway?
  > For example, you can route requests with /images in the URL to servers optimized for images, while routing /video requests to servers optimized for video content.
  > … Application Gateway operates at the application layer (OSI layer 7)
- `cloudflare-lb-proxy-modes` §Layer 4 load balancing
  > Layer 4 load balancers route traffic by forwarding traffic to certain ports or IP addresses.
- `cloudflare-lb-proxy-modes` §Layer 7 load balancing
  > Layer 7 load balancers direct traffic to specific endpoints based on information present in each HTTP/HTTPS request (HTTP headers, URI, cookies, type of data, etc.).
- `google-lb-overview` §Network Load Balancers
  > Network Load Balancers are Layer 4 load balancers that can handle TCP, UDP, or other IP protocol traffic.
- `google-lb-overview` §Application Load Balancers
  > The Application Load Balancer distributes HTTP and HTTPS traffic to backends
- Note: the two paths are Microsoft's example; Cloudflare confirms the point behind it, that a layer 7 balancer chooses by the address asked for. It leaves out other protocols some layer 4 balancers carry.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.deep[1] ("deep-firewall", Learn's Go deeper) — ✅

The checks have to get through any firewall in front of the servers. If a firewall blocks them, a server that works is still marked unhealthy.

- `microsoft-azure-lb-probes` §Probe source IP address
  > If you don't allow the source IP of the probe in your firewall policies, the health probe fails as it is unable to reach your instance.
- `google-health-checks` §Importance of firewall rules
  > If you don't have ingress allow firewall rules that permit the health check, the implied deny ingress rule blocks inbound traffic. When probers can't contact your backends, the load balancer considers your backends to be unhealthy.
- Note: Microsoft goes on to say the instance is then marked down.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.deep[2] ("deep-open", Learn's Go deeper) — ✅

Marking a server unhealthy stops new requests to it. Connections already open to it usually carry on until they close.

- `microsoft-azure-lb-probes` §Probe down behavior
  > New TCP connections succeed to remaining healthy backend endpoint. Established TCP connections to this backend endpoint continue.
- `google-health-checks` §Health state
  > Unhealthy backends are not eligible to receive new connections; however, existing connections are *not* immediately terminated.
- `cloudflare-lb-maintenance` §Perform planned maintenance
  > However, existing connections (including long-lived WebSocket connections) are not terminated — they remain open until they close naturally.
- Note: it leaves out UDP flows, which Azure moves; "usually" covers that.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.facts[0] ("fact-what") — ✅

What it does: passes each new request to one server in its pool.

- `microsoft-azure-lb` §Introduction
  > Azure Load Balancer is a cloud service that distributes incoming network traffic across backend virtual machines (VMs) or virtual machine scale sets (VMSS).
- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > The service distributes inbound flows that arrive at the load balancer's frontend to backend pool instances.
- `microsoft-app-gateway-how` §How an application gateway routes a request
  > it sends the request to one of the healthy backend servers in the pool
- `google-lb-overview` §Cloud Load Balancing overview
  > A load balancer distributes user traffic across multiple instances of your applications.
- Note: "each new request" speaks generally; a layer 4 balancer places each new connection.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.facts[1] ("fact-address") — ✅

Readers use: one address, the balancer's, called its frontend.

- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > It's the single point of contact for clients.
- `microsoft-azure-lb-components` §Frontend IP configuration
  > The frontend IP configuration is the IP address of your Azure Load Balancer and the point of contact for clients.
- `google-lb-overview` §Key features of Cloud Load Balancing
  > a single anycast IP address is the frontend for all of your backend instances
- `cloudflare-lb-proxy-modes` §Benefits
  > Protects endpoints from DDoS attacks by hiding their IP addresses.
- Note: it leaves out that a balancer can have more than one frontend address.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.facts[2] ("fact-private") — ✅

The servers: can have private addresses, since readers use the balancer's.

- `microsoft-azure-lb-components` §Backend pool
  > VMs don't need a public IP address to attach to the backend pool of a public load balancer.
- `microsoft-azure-lb-components` §Frontend IP configuration
  > A public load balancer maps the public IP and port of incoming traffic to the private IP and port of the VM.
- `cloudflare-lb-proxy-modes` §Benefits
  > Supports private IP addresses with Private Network Load Balancing.
- `cloudflare-lb-components` §Endpoints
  > Examples of endpoints include origins, hostnames, private or public IP addresses, virtual IP addresses (VIPs), servers, and other dedicated hardware boxes.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.facts[3] ("fact-methods") — ✅

How it picks a server: depends on the balancer; for example, in turn (round robin), favouring fewer requests in progress, or by a hash of the connection.

- `microsoft-app-gateway-how` §How an application gateway routes a request
  > the application gateway uses a round-robin algorithm to route the requests between healthy servers
- `google-backend-service` §Load balancing locality policy
  > the load balancer selects a healthy backend in round robin order
  > … the load balancer selects two random healthy hosts and picks the host which has fewer active requests
- `cloudflare-lb-lor` §Least Outstanding Requests
  > Least Outstanding Requests steering allows you to route traffic to endpoints that currently have the lowest number of outstanding requests.
- `microsoft-azure-lb-distribution` §Hash based
  > Azure Load Balancer uses a five-tuple hash based distribution mode by default.
- `google-backend-service` §Session affinity
  > By default, all Google Cloud load balancers select backends by using a five-tuple hash
- Note: each of the three ways has two publishers behind it. It leaves out others, such as random choice and weights.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.facts[4] ("fact-checks") — ✅

A health check: a new connection, or a request for a page that must come back OK; either way, in time.

- `microsoft-azure-lb-probes` §Probe protocol
  > TCP probes initiate a connection by performing a three-way open TCP handshake with the defined port.
  > … HTTP and HTTPS issue an HTTP GET with the specified path.
  > … The health probe is marked up when the instance responds with an HTTP status 200 within the timeout period.
- `google-health-checks` §Success criteria for HTTP, HTTPS, and HTTP/2
  > HTTP, HTTPS, and HTTP/2 health checks always require an HTTP 200 (OK) response code to be received before the health check timeout.
- `google-health-checks` §Success criteria for SSL and TCP
  > For TCP health checks, a health check prober must successfully open a TCP connection to the backend before the health check timeout.
- `cloudflare-lb-health` §How an endpoint becomes unhealthy
  > Does the endpoint respond with the expected HTTP response codes?
- Note: it leaves out other kinds of check, such as gRPC, and that some balancers can be told to expect another answer than OK.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.facts[5] ("fact-threshold") — ✅

Marked unhealthy: usually after a set number of checks in a row fail; the number is a setting.

- `microsoft-azure-lb-probes` §Probe properties
  > The number of times the health probe needs to succeed or fail in order to allow or deny traffic from being delivered to the virtual machine
- `microsoft-azure-lb-probes` §Probe threshold
  > The probe threshold value is the number of times a health probe will need to succeed or fail consecutively in order for the probe to mark a backend instance as healthy or unhealthy, respectively.
- `google-health-checks` §Health checks overview
  > Backends that fail to respond successfully for a separately configurable number of times are unhealthy.
- `google-health-checks` §Health state
  > The unhealthy threshold specifies the number of sequential failed probe results for a previously healthy backend
- `cloudflare-lb-health` §How an endpoint becomes unhealthy
  > you can also set the consecutive_up and consecutive_down parameters via the Create Monitor API endpoint
- Note: "usually" covers Azure's web checks, where a wrong answer marks the server down at once and the number counts only for checks that get no answer.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.facts[6] ("fact-unhealthy") — ✅

An unhealthy server: gets no new requests; the healthy servers take them.

- `microsoft-azure-lb-probes` §Azure Load Balancer health probes
  > When a health probe fails, the load balancer stops sending new connections to the respective unhealthy instance.
- `microsoft-azure-lb` §Core capabilities
  > Use health probes to ensure traffic is only sent to healthy instances.
- `google-health-checks` §Health state
  > Healthy backends are eligible to receive new connections.
  > … Unhealthy backends are not eligible to receive new connections
- `cloudflare-lb-maintenance` §Perform planned maintenance
  > When an endpoint becomes unhealthy, Cloudflare Load Balancing stops routing new requests to it.
- `microsoft-app-gateway-how` §How an application gateway routes a request
  > it sends the request to one of the healthy backend servers in the pool
- Note: it leaves out the last-resort case, when no server is healthy.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.facts[7] ("fact-back") — ✅

Getting back: the checks go on; usually after a set number pass in a row, it is healthy and gets new requests again.

- `microsoft-azure-lb-probes` §Probe interval & timeout
  > If the health probe succeeds on the next check, Azure Load Balancer marks your backend pool instances as healthy.
- `microsoft-azure-lb-probes` §Probe threshold
  > For TCP probes, if the probe threshold is configured to 2, the probe will need to receive 2 consecutive responses before a backend instance begins to receive traffic.
- `google-health-checks` §Health state
  > The healthy threshold specifies the number of sequential successful probe results for a previously unhealthy backend
  > … Healthy backends are eligible to receive new connections.
- `cloudflare-lb-health` §How an endpoint becomes unhealthy
  > The same applies — from unhealthy to healthy — for consecutive_up.
- Note: "usually" covers Azure's web checks, where one OK is enough.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].learn.facts[8] ("fact-here") — ✅

The requests here: web pages over HTTP, to port 80.

- `rfc-9110` §4.2.1
  > If the port subcomponent is empty or not given, TCP port 80 (the reserved port for WWW services) is the default.
- Note: RFC 9110 is the defining standard here: this section defines the http scheme and its default port.
- Note: RFC 9110 is an Internet Standard. The RFC Editor lists nothing that obsoletes or updates it, checked 2026-12-26.
- Note: the fact describes this lesson's own requests. It leaves out that most sites today use HTTPS on port 443, and does not say otherwise.

### units[0].learn.facts[9] ("fact-osi") — ✅

OSI layer: 4 or 7, depending on the balancer.

- `microsoft-azure-lb` §How Azure Load Balancer distributes Layer 4 traffic
  > Azure Load Balancer operates at layer 4 of the Open Systems Interconnection (OSI) model.
- `microsoft-app-gateway` §What is Azure Application Gateway?
  > Application Gateway operates at the application layer (OSI layer 7)
- `cloudflare-lb-proxy-modes` §Layer 4 load balancing
  > Layer 4 load balancers route traffic by forwarding traffic to certain ports or IP addresses.
- `cloudflare-lb-proxy-modes` §Layer 7 load balancing
  > Layer 7 load balancers direct traffic to specific endpoints
- `google-lb-overview` §Network Load Balancers
  > Network Load Balancers are Layer 4 load balancers
- `google-lb-overview` §Application Load Balancers
  > Application Load Balancers are proxy-based Layer 7 load balancers
- Note: it leaves out DNS-only balancing, a rarer kind.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].practice[0].options[0] (question "skipped") — ✅

To a healthy server, A or C. (The answer.) Feedback: an unhealthy server gets no new requests; the healthy servers take them.

- `microsoft-azure-lb-probes` §Azure Load Balancer health probes
  > When a health probe fails, the load balancer stops sending new connections to the respective unhealthy instance.
- `google-health-checks` §Health state
  > Healthy backends are eligible to receive new connections.
  > … Unhealthy backends are not eligible to receive new connections
- `cloudflare-lb-maintenance` §Perform planned maintenance
  > When an endpoint becomes unhealthy, Cloudflare Load Balancing stops routing new requests to it.
- Note: it is rightly marked as the answer. A and C are the lesson's two healthy servers at that point.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].practice[0].options[1] (question "skipped") — ✅

To B, if it's B's turn. (Not the answer.) Feedback: the balancer skips a server marked unhealthy and passes the request to a healthy one.

- `microsoft-app-gateway-how` §How an application gateway routes a request
  > the application gateway uses a round-robin algorithm to route the requests between healthy servers
- `google-backend-service` §Load balancing locality policy
  > the load balancer selects a healthy backend in round robin order
- `microsoft-azure-lb-probes` §Azure Load Balancer health probes
  > When a health probe fails, the load balancer stops sending new connections to the respective unhealthy instance.
- Note: it is rightly marked as not the answer.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].practice[0].options[2] (question "skipped") — ✅

Nowhere: the site is down until B is fixed. (Not the answer.) Feedback: the other servers keep serving, which is one reason to have a pool.

- `microsoft-azure-lb` §Why use Azure Load Balancer?
  > you can scale your applications and create highly available services
- `google-health-checks` §Health state
  > Healthy backends are eligible to receive new connections.
- `cloudflare-lb-maintenance` §Perform planned maintenance
  > When an endpoint becomes unhealthy, Cloudflare Load Balancing stops routing new requests to it.
- `google-lb-overview` §Key features of Cloud Load Balancing
  > automatic multi-region failover, which moves traffic to failover backends if your primary backends become unhealthy
- Note: it is rightly marked as not the answer. Microsoft's high availability and Google's failover are the reason the feedback gives, in plainer words.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].practice[1].options[0] (question "in-turn") — ✅

No. In turn is one way; others favour servers with fewer requests in progress, or pick by a hash of the connection. (The answer.) Feedback: how a balancer picks a server depends on the balancer, and on how it's set up.

- `microsoft-app-gateway-how` §How an application gateway routes a request
  > the application gateway uses a round-robin algorithm to route the requests between healthy servers
- `google-backend-service` §Load balancing locality policy
  > The load balancing locality policy is configured per-backend service. The following settings are available:
  > … the load balancer selects two random healthy hosts and picks the host which has fewer active requests
- `cloudflare-lb-lor` §Least Outstanding Requests
  > Least Outstanding Requests steering allows you to route traffic to endpoints that currently have the lowest number of outstanding requests.
- `microsoft-azure-lb-distribution` §Hash based
  > Azure Load Balancer uses a five-tuple hash based distribution mode by default.
- `google-backend-service` §Session affinity
  > By default, all Google Cloud load balancers select backends by using a five-tuple hash
- `microsoft-azure-lb-distribution` §Session persistence
  > Session persistence mode has two configuration types:
- Note: it is rightly marked as the answer. Google's policy setting and Microsoft's modes both show that the choice also depends on the setup.
- Note: the pages are live and current, checked 2026-12-26.

### units[0].practice[1].options[1] (question "in-turn") — ✅

Yes, always in turn. (Not the answer.) Feedback: some do, but others favour the servers with fewer requests in progress, or pick by a hash so a whole connection stays on one server.

- `cloudflare-lb-lor` §Least Outstanding Requests
  > Least Outstanding Requests steering allows you to route traffic to endpoints that currently have the lowest number of outstanding requests.
- `google-backend-service` §Load balancing locality policy
  > the load balancer selects a healthy backend in round robin order
  > … the load balancer selects two random healthy hosts and picks the host which has fewer active requests
- `microsoft-azure-lb-distribution` §Hash based
  > The hash is used to route traffic to healthy backend instances within the backend pool. The algorithm provides stickiness only within a transport session.
- `google-backend-service` §Session affinity
  > By default, all Google Cloud load balancers select backends by using a five-tuple hash
- Note: it is rightly marked as not the answer.
- Note: the pages are live and current, checked 2026-12-26.

## Traced, example, analogy and unbacked items

**Unbacked**

- `title`: ✅
- `units[0].name`: ✅
- `units[0].practice[0].prompt (question "skipped")`: ✅ No false premise: failing its checks is what gets a server marked unhealthy.
- `units[0].practice[1].prompt (question "in-turn")`: ✅

**Summaries, the scene and the Overview**

- `backing (the lesson's subtitle and summary)`: ✅
- `units[0].backing (the unit's full name and purpose)`: ✅
- `units[0].scene.backing (the scene)`: ✅ The servers' addresses are RFC 1918 private addresses.
- `units[0].overview.hookBacking (the Overview hook)`: ✅
- `units[0].overview.backing (the Overview description)`: ✅
- `units[0].overview.facts[0] (Overview fact "Does")`: ✅
- `units[0].overview.facts[1] (Overview fact "Readers use")`: ✅
- `units[0].overview.facts[2] (Overview fact "Checks")`: ✅
- `units[0].overview.facts[3] (Overview fact "A failing server")`: ✅
- `units[0].overview.facts[4] (Overview fact "OSI layer")`: ✅

**Step "one-address"**

- `units[0].steps[0] (step "one-address")`: ⚠️ The sentence "They have private addresses, so readers only ever use the balancer's" turns the cause around. The part it traces to (fact-private) says the servers can have private addresses since readers use the balancer's, and this step's own Go deeper says the same. No Learn part says that private addresses are why readers use the balancer's address, so Watch adds a cause that nothing cited backs. In this step readers use the balancer's address because it is the one example.net has. Everything else in the step traces. It is fixed when the sentence gives the cause the way fact-private does, or states the two facts without "so".
- `units[0].steps[0].facts[0] (step "one-address", fact "Readers use")`: ✅
- `units[0].steps[0].facts[1] (step "one-address", fact "Behind it")`: ✅
- `units[0].steps[0].facts[2] (step "one-address", fact "The servers’ addresses")`: ✅
- `units[0].steps[0].facts[3] (step "one-address", fact "Your request went to")`: ✅
- `units[0].steps[0].events[0] (event "s1-req")`: ✅
- `units[0].steps[0].events[1] (event "s1-a")`: ✅

**Step "spread"**

- `units[0].steps[1] (step "spread")`: ✅ It leaves the protocol out of the hash's values; term-hash gives it.
- `units[0].steps[1].facts[0] (step "spread", fact "This balancer picks")`: ✅
- `units[0].steps[1].facts[1] (step "spread", fact "Other ways")`: ✅
- `units[0].steps[1].facts[2] (step "spread", fact "Each server has")`: ✅
- `units[0].steps[1].events[0] (event "s2-req-b")`: ✅
- `units[0].steps[1].events[1] (event "s2-b")`: ✅
- `units[0].steps[1].events[2] (event "s2-req-c")`: ✅
- `units[0].steps[1].events[3] (event "s2-c")`: ✅

**Step "health-check-fails"**

- `units[0].steps[2] (step "health-check-fails")`: ✅ Two in a row is this balancer's own setting, and the step says so.
- `units[0].steps[2].facts[0] (step "health-check-fails", fact "Checks")`: ✅
- `units[0].steps[2].facts[1] (step "health-check-fails", fact "A check fails when")`: ✅
- `units[0].steps[2].facts[2] (step "health-check-fails", fact "This balancer acts after")`: ✅
- `units[0].steps[2].facts[3] (step "health-check-fails", fact "Server B")`: ✅
- `units[0].steps[2].events[0] (event "s3-chk-a")`: ✅
- `units[0].steps[2].events[1] (event "s3-ok-a")`: ✅
- `units[0].steps[2].events[2] (event "s3-chk-b")`: ✅
- `units[0].steps[2].events[3] (event "s3-quiet-1")`: ✅
- `units[0].steps[2].events[4] (event "s3-b1")`: ✅
- `units[0].steps[2].events[5] (event "s3-chk-b2")`: ✅
- `units[0].steps[2].events[6] (event "s3-quiet-2")`: ✅
- `units[0].steps[2].events[7] (event "s3-b2")`: ✅

**Step "skipped"**

- `units[0].steps[3] (step "skipped")`: ✅ The turns A, then C for B, then A are right for round robin with B left out.
- `units[0].steps[3].facts[0] (step "skipped", fact "Server B")`: ✅
- `units[0].steps[3].facts[1] (step "skipped", fact "B’s turn")`: ✅
- `units[0].steps[3].facts[2] (step "skipped", fact "Readers")`: ✅
- `units[0].steps[3].facts[3] (step "skipped", fact "Checks to B")`: ✅
- `units[0].steps[3].events[0] (event "s4-req-a")`: ✅
- `units[0].steps[3].events[1] (event "s4-a2")`: ✅
- `units[0].steps[3].events[2] (event "s4-req-c")`: ✅
- `units[0].steps[3].events[3] (event "s4-c2")`: ✅
- `units[0].steps[3].events[4] (event "s4-req-a3")`: ✅
- `units[0].steps[3].events[5] (event "s4-a3")`: ✅
- `units[0].steps[3].events[6] (event "s4-chk-b")`: ✅
- `units[0].steps[3].events[7] (event "s4-quiet")`: ✅

**Step "healthy-again"**

- `units[0].steps[4] (step "healthy-again")`: ✅ After A's turn it is B's, so the order holds.
- `units[0].steps[4].facts[0] (step "healthy-again", fact "B is healthy after")`: ✅
- `units[0].steps[4].facts[1] (step "healthy-again", fact "The next request")`: ✅
- `units[0].steps[4].facts[2] (step "healthy-again", fact "The pool")`: ✅
- `units[0].steps[4].events[0] (event "s5-chk-1")`: ✅
- `units[0].steps[4].events[1] (event "s5-ok-1")`: ✅
- `units[0].steps[4].events[2] (event "s5-b1")`: ✅
- `units[0].steps[4].events[3] (event "s5-chk-2")`: ✅
- `units[0].steps[4].events[4] (event "s5-ok-2")`: ✅
- `units[0].steps[4].events[5] (event "s5-b2")`: ✅
- `units[0].steps[4].events[6] (event "s5-req-b")`: ✅
- `units[0].steps[4].events[7] (event "s5-b3")`: ✅

The sheet has no example or analogy items. The addresses in the events and the scene are all from RFC 5737 or RFC 1918.

## Sources

Every source was fetched from its publisher's own site on 2026-12-26.

- `cloudflare-lb-components`: current. Live; the page was last updated on 16 April 2026.
- `cloudflare-lb-health`: current. Live; last updated on 16 April 2026.
- `cloudflare-lb-lor`: current. Live; last updated on 16 April 2026.
- `cloudflare-lb-maintenance`: current. Live; last updated on 23 July 2026.
- `cloudflare-lb-proxy-modes`: current. Live; last updated on 16 April 2026.
- `google-backend-service`: current. Live; last updated on 10 December 2026.
- `google-health-checks`: current. Live; last updated on 10 December 2026.
- `google-lb-overview`: current. Live; last updated on 16 December 2026.
- `microsoft-app-gateway`: current. Live; last updated on 10 September 2026. It describes version 2, the current generation; version 1 is retired and the lesson does not use it.
- `microsoft-app-gateway-how`: current. Live; last updated on 9 September 2026.
- `microsoft-azure-lb`: current. Live; last updated on 21 August 2026. It describes the Standard kind; the Basic kind is retired and the lesson does not use it.
- `microsoft-azure-lb-components`: current. Live; last updated on 17 August 2026.
- `microsoft-azure-lb-distribution`: current. Live; last updated on 20 May 2026.
- `microsoft-azure-lb-probes`: current. Live; last updated on 10 September 2026.
- `rfc-9110`: current. The RFC Editor's record gives its status as Internet Standard, with nothing that obsoletes or updates it.

## Limit overrides

None.
