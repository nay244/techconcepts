```json fact-check
{
  "slug": "what-is-ssh",
  "hash": "9b2a0a30249d012368df49d4f954ad4f9c2bcba1ff37f8a90fb4ca0f3955e864",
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
    "units[0].overview.facts[1] (Overview fact \"Port\")": "✅",
    "units[0].overview.facts[2] (Overview fact \"Checks the server by\")": "✅",
    "units[0].overview.facts[3] (Overview fact \"Logs you in with\")": "✅",
    "units[0].overview.facts[4] (Overview fact \"This example\")": "✅",
    "units[0].steps[0] (step \"version-exchange\")": "✅",
    "units[0].steps[0].facts[0] (step \"version-exchange\", fact \"To\")": "✅",
    "units[0].steps[0].facts[1] (step \"version-exchange\", fact \"Port\")": "✅",
    "units[0].steps[0].facts[2] (step \"version-exchange\", fact \"Both send\")": "✅",
    "units[0].steps[0].facts[3] (step \"version-exchange\", fact \"Encrypted?\")": "✅",
    "units[0].steps[0].events[0] (event \"m1\")": "✅",
    "units[0].steps[0].events[1] (event \"m2\")": "✅",
    "units[0].steps[0].events[2] (event \"m3\")": "✅",
    "units[0].steps[0].events[3] (event \"m4\")": "✅",
    "units[0].steps[0].events[4] (event \"m5\")": "✅",
    "units[0].steps[0].events[5] (event \"agreed-1\")": "✅",
    "units[0].steps[1] (step \"algorithm-negotiation\")": "✅",
    "units[0].steps[1].facts[0] (step \"algorithm-negotiation\", fact \"Sent by\")": "✅",
    "units[0].steps[1].facts[1] (step \"algorithm-negotiation\", fact \"Key exchange\")": "✅",
    "units[0].steps[1].facts[2] (step \"algorithm-negotiation\", fact \"Host key\")": "✅",
    "units[0].steps[1].facts[3] (step \"algorithm-negotiation\", fact \"Cipher\")": "✅",
    "units[0].steps[1].events[0] (event \"m6\")": "✅",
    "units[0].steps[1].events[1] (event \"m7\")": "✅",
    "units[0].steps[1].events[2] (event \"agreed-2\")": "✅",
    "units[0].steps[1].events[3] (event \"agreed-3\")": "✅",
    "units[0].steps[2] (step \"key-exchange-and-host-key-check\")": "✅",
    "units[0].steps[2].facts[0] (step \"key-exchange-and-host-key-check\", fact \"Shared secret\")": "✅",
    "units[0].steps[2].facts[1] (step \"key-exchange-and-host-key-check\", fact \"Host key\")": "✅",
    "units[0].steps[2].facts[2] (step \"key-exchange-and-host-key-check\", fact \"Checked against\")": "✅",
    "units[0].steps[2].facts[3] (step \"key-exchange-and-host-key-check\", fact \"Then\")": "✅",
    "units[0].steps[2].events[0] (event \"m8\")": "✅",
    "units[0].steps[2].events[1] (event \"m9\")": "✅",
    "units[0].steps[2].events[2] (event \"agreed-4\")": "✅",
    "units[0].steps[2].events[3] (event \"m10\")": "✅",
    "units[0].steps[2].events[4] (event \"m11\")": "✅",
    "units[0].steps[3] (step \"public-key-authentication\")": "✅",
    "units[0].steps[3].facts[0] (step \"public-key-authentication\", fact \"User\")": "✅",
    "units[0].steps[3].facts[1] (step \"public-key-authentication\", fact \"Key\")": "✅",
    "units[0].steps[3].facts[2] (step \"public-key-authentication\", fact \"Server checks\")": "✅",
    "units[0].steps[3].facts[3] (step \"public-key-authentication\", fact \"Secret sent\")": "✅",
    "units[0].steps[3].events[0] (event \"m12\")": "✅",
    "units[0].steps[3].events[1] (event \"m13\")": "✅",
    "units[0].steps[3].events[2] (event \"m14\")": "✅",
    "units[0].steps[3].events[3] (event \"m15\")": "✅",
    "units[0].steps[3].events[4] (event \"agreed-5\")": "✅",
    "units[0].steps[4] (step \"channel-open\")": "✅",
    "units[0].steps[4].facts[0] (step \"channel-open\", fact \"Channel\")": "✅",
    "units[0].steps[4].facts[1] (step \"channel-open\", fact \"Requests\")": "✅",
    "units[0].steps[4].facts[2] (step \"channel-open\", fact \"One connection\")": "✅",
    "units[0].steps[4].facts[3] (step \"channel-open\", fact \"Prompt\")": "✅",
    "units[0].steps[4].events[0] (event \"m16\")": "✅",
    "units[0].steps[4].events[1] (event \"m17\")": "✅",
    "units[0].steps[4].events[2] (event \"m18\")": "✅",
    "units[0].steps[4].events[3] (event \"m19\")": "✅",
    "units[0].steps[4].events[4] (event \"agreed-6\")": "✅",
    "units[0].steps[5] (step \"interactive-session\")": "⚠️",
    "units[0].steps[5].facts[0] (step \"interactive-session\", fact \"You type\")": "✅",
    "units[0].steps[5].facts[1] (step \"interactive-session\", fact \"Each key\")": "✅",
    "units[0].steps[5].facts[2] (step \"interactive-session\", fact \"Output\")": "✅",
    "units[0].steps[5].facts[3] (step \"interactive-session\", fact \"A watcher sees\")": "⚠️",
    "units[0].steps[5].events[0] (event \"m20\")": "✅",
    "units[0].steps[5].events[1] (event \"m21\")": "✅",
    "units[0].steps[5].events[2] (event \"m22\")": "✅",
    "units[0].steps[5].events[3] (event \"m23\")": "✅",
    "units[0].steps[5].events[4] (event \"m24\")": "✅",
    "units[0].steps[5].events[5] (event \"m25\")": "✅",
    "units[0].steps[0].deep[0] (step \"version-exchange\", Go deeper)": "✅",
    "units[0].steps[0].deep[1] (step \"version-exchange\", Go deeper)": "✅",
    "units[0].steps[0].deep[2] (step \"version-exchange\", Go deeper)": "✅",
    "units[0].steps[1].deep[0] (step \"algorithm-negotiation\", Go deeper)": "✅",
    "units[0].steps[2].deep[0] (step \"key-exchange-and-host-key-check\", Go deeper)": "✅",
    "units[0].steps[2].deep[1] (step \"key-exchange-and-host-key-check\", Go deeper)": "✅",
    "units[0].steps[2].deep[2] (step \"key-exchange-and-host-key-check\", Go deeper)": "✅",
    "units[0].steps[2].deep[3] (step \"key-exchange-and-host-key-check\", Go deeper)": "✅",
    "units[0].steps[3].deep[0] (step \"public-key-authentication\", Go deeper)": "✅",
    "units[0].steps[3].deep[1] (step \"public-key-authentication\", Go deeper)": "✅",
    "units[0].steps[3].deep[2] (step \"public-key-authentication\", Go deeper)": "✅",
    "units[0].steps[3].deep[3] (step \"public-key-authentication\", Go deeper)": "✅",
    "units[0].steps[3].deep[4] (step \"public-key-authentication\", Go deeper)": "✅",
    "units[0].steps[4].deep[0] (step \"channel-open\", Go deeper)": "✅",
    "units[0].steps[4].deep[1] (step \"channel-open\", Go deeper)": "✅",
    "units[0].steps[4].deep[2] (step \"channel-open\", Go deeper)": "✅",
    "units[0].steps[5].deep[0] (step \"interactive-session\", Go deeper)": "✅",
    "units[0].steps[5].deep[1] (step \"interactive-session\", Go deeper)": "✅",
    "units[0].steps[5].deep[2] (step \"interactive-session\", Go deeper)": "✅",
    "units[0].learn.lead[0] (\"lead-1\")": "✅",
    "units[0].learn.terms[0] (\"term-version\")": "✅",
    "units[0].learn.terms[1] (\"term-kexinit\")": "✅",
    "units[0].learn.terms[2] (\"term-kex\")": "✅",
    "units[0].learn.terms[3] (\"term-hostkey\")": "✅",
    "units[0].learn.terms[4] (\"term-knownhosts\")": "✅",
    "units[0].learn.terms[5] (\"term-keypair\")": "✅",
    "units[0].learn.terms[6] (\"term-channel\")": "✅",
    "units[0].learn.terms[7] (\"term-shell\")": "✅",
    "units[0].learn.pattern (\"pattern\")": "✅",
    "units[0].learn.why[0] (\"why-1\")": "✅",
    "units[0].learn.why[1] (\"why-2\")": "✅",
    "units[0].learn.why[2] (\"why-3\")": "✅",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "✅",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "✅",
    "units[0].learn.facts[0] (\"fact-port\")": "✅",
    "units[0].learn.facts[1] (\"fact-replaced\")": "✅",
    "units[0].learn.facts[2] (\"fact-logins\")": "✅",
    "units[0].learn.facts[3] (\"fact-also\")": "✅",
    "units[0].learn.facts[4] (\"fact-defined\")": "✅",
    "units[0].learn.facts[5] (\"fact-tcp\")": "✅",
    "units[0].learn.facts[6] (\"fact-rides\")": "✅",
    "units[0].learn.facts[7] (\"fact-choice\")": "✅",
    "units[0].learn.facts[8] (\"fact-algorithms\")": "✅",
    "units[0].learn.facts[9] (\"fact-hostkey\")": "✅",
    "units[0].learn.facts[10] (\"fact-newkeys\")": "✅",
    "units[0].learn.facts[11] (\"fact-keylogin\")": "✅",
    "units[0].learn.facts[12] (\"fact-session\")": "⚠️",
    "units[0].learn.facts[13] (\"fact-typing\")": "⚠️",
    "units[0].learn.facts[14] (\"fact-messages\")": "✅",
    "units[0].learn.facts[15] (\"fact-name\")": "✅",
    "units[0].learn.facts[16] (\"fact-purpose\")": "✅",
    "units[0].learn.facts[17] (\"fact-secret\")": "✅",
    "units[0].learn.facts[18] (\"fact-command\")": "✅",
    "units[0].learn.facts[19] (\"fact-version\")": "✅",
    "units[0].practice[0].options[0] (question \"host-key-changed\")": "✅",
    "units[0].practice[0].options[1] (question \"host-key-changed\")": "✅",
    "units[0].practice[0].options[2] (question \"host-key-changed\")": "✅",
    "units[0].practice[1].options[0] (question \"what-crosses\")": "✅",
    "units[0].practice[1].options[1] (question \"what-crosses\")": "✅",
    "units[0].practice[1].options[2] (question \"what-crosses\")": "✅",
    "units[0].practice[0].prompt (question \"host-key-changed\")": "✅",
    "units[0].practice[1].prompt (question \"what-crosses\")": "✅"
  },
  "sources": [
    {
      "id": "baeldung-ssh-intro",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cisco-ssh-configure",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "cloudflare-ssh",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-ports",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "iana-ssh-parameters",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-ssh-detailed",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-azure-ssh-quick",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-hdinsight-ssh-tunnel",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-openssh-get-started",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-openssh-keys",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-openssh-overview",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "microsoft-openssh-server-config",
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
      "id": "openbsd-man-sftp",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "openbsd-man-ssh",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "openbsd-man-ssh-agent",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "openbsd-man-ssh-config",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "openbsd-man-sshd",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "openbsd-man-sshd-config",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-10042",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4251",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4252",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4253",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4254",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-4256",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-5647",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-7748",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-8709",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9293",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9941",
      "current": true,
      "checked": "2026-12-25"
    },
    {
      "id": "rfc-9987",
      "current": true,
      "checked": "2026-12-25"
    }
  ],
  "overrides": [],
  "quotes": {
    "checked": "2026-12-25",
    "count": 236,
    "digest": "1559772c166d9c220d8e624510e2aa6a9e7f67241db9259d3b80864853500352",
    "files": {
      "cloudflare-ssh": "9c1893ee107d72f51a8aedaa537594de0d7d97a887c94c6dcbf8b8f4dcacbe86",
      "baeldung-ssh-intro": "3de727a25f1dac4d4ff7c44853e93262293e5a67ac32da8264dbffa5d7d05b1c",
      "rfc-4253": "b471173305154f6c66facffcf7a4a25fc5c32765cb30542120be6c20a88f1ed3",
      "cisco-ssh-configure": "0d29ca5b2b8769fec75f1d19f90b9b71af4c04efa2c41291bc6025c1beaac525",
      "nist-ir-7966": "f6e53e3eb033f995488ec71ee0c025044e03d5ce3c8dbee36e69e186174e8e64",
      "rfc-9941": "91b16505e6ab7a0dc676ebed94d8f984a73a3cfecffa8c45101c245953571cd5",
      "rfc-10042": "c874dfaa7414d90123c398c7a0575ed922f0d01131c0ed79edee146c33ac539c",
      "rfc-8709": "ea4aa3a8feec6bd5b1cc7847a6d08cd0afae49d12220cac1e2c39bc72c29fd3d",
      "iana-ssh-parameters": "011d8acb089b4e3ca594ae6d3f8da17c8d623a3766e7356bed12749ae0279b3e",
      "rfc-5647": "a0ee7571f0fa4a2bda1819a2057cf9f83277b90b0fe6cab91be216dfb177aabd",
      "openbsd-man-ssh-config": "a76d4a7dc5aaca47f5f8ab8066cd278619eee093b60a5d36452f07411095bfb1",
      "rfc-4251": "23a5052796d29edc2f0ff4f5be557df244544d129cfc26ed51971a6485eff4ef",
      "openbsd-man-ssh": "7de32a83d18e1ca02e48f7bc23d9915ecd77a14b7ac19fcd367c67dd214008a3",
      "microsoft-openssh-get-started": "f7bf5009d0ef636e87fa280c902d70f567b4c11c51d2f592aeedd4b199d23ac9",
      "microsoft-azure-ssh-detailed": "fa012a3a18624c9d269ea30a1f7d8c1537643cf10a6654bc21cb8515c640f5f0",
      "microsoft-openssh-server-config": "6b9c8e1b65b39aa76e712b975bcc61b46f5fd21fff38f77c8606defca1b947fb",
      "openbsd-man-sshd-config": "0f532a3d048376af647acb8878c24ac9cb1bcb583b361d2e2b16a14821c1f03e",
      "openbsd-man-sshd": "3f5e3736bce8dd434a11211a01a4bb2bc369bef69be8adf732b0ac32b60a82c8",
      "rfc-4252": "a36b882cf77b107335d49921b5e955b4ba78e253205dfbce5096ebc0e78bdf14",
      "rfc-9987": "2da579912a2a39265f3a719c2091408cd1fedb31c2f1e8240fd629f6dcb94999",
      "microsoft-openssh-overview": "fed0bce6c2f5b64909078ecdf4691a40c824319a53c02b7bffc6348143f745f6",
      "rfc-4254": "bfc727e9350067eaa49edeecc3d32f1e3518dd57cf3c36ceed02177156c5703f",
      "rfc-7748": "279ca0ecc5e92e2962e27b846986aeb74729d9dd34bd4a04a362f80dcb596ad3",
      "microsoft-azure-ssh-quick": "faaa528280f81197a364c9a46e1de605f4bcc7bc2b8c6927746d93ff56159b92",
      "microsoft-openssh-keys": "ffe6aff14b8afe4ba6ffabe2e52ed10b33f905f3a15b44e6bfef1a5923bfcbfd",
      "nist-sp800-123": "742981fb54b065581f1c70d39b44c06b997775234e7d29c9f41f829acdf6ef89",
      "rfc-4256": "000091bd78ea7a4c71e2c0bd2c20998f0d0d775c71160b0f6c18fbe12d5a1233",
      "microsoft-hdinsight-ssh-tunnel": "50cdeb29cc4ba87e07b59bff5085b55aed484e8c54098622e38ad71740ed477c",
      "openbsd-man-sftp": "a47cc878229004230a8b1ab70603ecc55993d4bcbce0b4eab15020a18786d0f7",
      "iana-ports": "7bc8490f009edb82b7bc40610cadcc5ad655f68882d27cfc1b8905de479ac4a8",
      "rfc-9293": "6d9ac8be4b0286f8c3d337addf442b2eb6a9b14e1366594ea7fbc273f93dc2d9",
      "openbsd-man-ssh-agent": "720be100a292d7748c7a64a686495153f24eb409b93b93d507103664c6a615b3"
    }
  },
  "items": {
    "title": "923c0f4fadaf10d6e6b4f1bfffa9f5cf9ba560adcc50e4d567856b4f12649fe2",
    "units[0].name": "4dafbfc7ac666ea854d1e556db8b99225216847838227207936affc72df327b0",
    "units[0].osi": "678c40d3b2f509a4e6aa2f70985a34d41f5aad6b07ce1178065699c51358bddc",
    "backing (the lesson's subtitle and summary)": "3928d639fde60871c67f1e3a320f94e128023af9e0dd934521cc801820b13459",
    "units[0].backing (the unit's full name and purpose)": "f1a7a1dd4774abcde9c26867843929c6e9cb9e90972f42c6799c0ac26da94478",
    "units[0].scene.backing (the scene)": "31341e1d865eedb047620548b32234f90170ef7c4292bb3bea8e2494ca7e0148",
    "units[0].overview.hookBacking (the Overview hook)": "786629e5525993f32e4761376815de9730f155793d0d76644e0864874d2f8b29",
    "units[0].overview.backing (the Overview description)": "862fa5be930da2501b692f5e1827f1720b596cb28e587861d1ac017dcccbc33d",
    "units[0].overview.facts[0] (Overview fact \"Used for\")": "0660c6a05956c8f8f64bff607c063da3e4844ae0e06cb30b6253ecd15ff85a84",
    "units[0].overview.facts[1] (Overview fact \"Port\")": "552b24dc94c5f9acb63eda66c57628654b6c499fc45dc848afdb1e0ee3b1735d",
    "units[0].overview.facts[2] (Overview fact \"Checks the server by\")": "e44324c4f04c98a6b503b6184882984bb7de6fd07446fc2e2481282865bcadd8",
    "units[0].overview.facts[3] (Overview fact \"Logs you in with\")": "a7be21b51d78a14c1d9d14ce0f7449f84cf0019d1c21efc6ae3671701e155f88",
    "units[0].overview.facts[4] (Overview fact \"This example\")": "71bfceedcdfb56ac1fbf18c419e4d8268b65a64fcc7f3704b882edcf54c5a352",
    "units[0].steps[0] (step \"version-exchange\")": "0e40ff4e77186535ce87f7e133b3695f22617cdf578de69315ac26f645fa5aad",
    "units[0].steps[0].facts[0] (step \"version-exchange\", fact \"To\")": "3b13006eb57497622067be4e41d7d9dd4683169354f8608e29592fb49ec1ccb4",
    "units[0].steps[0].facts[1] (step \"version-exchange\", fact \"Port\")": "ade3018ec03045703ba4db41d19c44f0503c459309ab397c2d75b01e8aca226d",
    "units[0].steps[0].facts[2] (step \"version-exchange\", fact \"Both send\")": "8792dcf64d703d51d979c7c9c8879295006d5a8f1473bb5dbbacaf0962f9c995",
    "units[0].steps[0].facts[3] (step \"version-exchange\", fact \"Encrypted?\")": "3dc7754c187ddd7063df3dd997f4a50099e5ff7a63cb3c35e0b0aacdfab450fa",
    "units[0].steps[0].events[0] (event \"m1\")": "bc85a63a0c930c5b4916528fddf93241854ebd932494bbecadebd8a1e028b30b",
    "units[0].steps[0].events[1] (event \"m2\")": "d78d33be3ee463e582dc1726dcbd3f7272e54ccdcc7abd4c1ff9cc7531e05507",
    "units[0].steps[0].events[2] (event \"m3\")": "d34cef003c5d1e85defb4536fc3fbb8c4b65ab8b3fcd9b158ed1cabd2c02c260",
    "units[0].steps[0].events[3] (event \"m4\")": "cf9463e1c78a68ee50a29539a054b8e09791d0e853a3f40a91e9eda404afa2f5",
    "units[0].steps[0].events[4] (event \"m5\")": "17242de7945eb2be97639270a612e8bef0648cd088b1b3878f1e78f8df9b20a6",
    "units[0].steps[0].events[5] (event \"agreed-1\")": "6eddde9b2babcdf18a347d3b84fac7fdc403483bee997d85104cc2cf5590eb0a",
    "units[0].steps[1] (step \"algorithm-negotiation\")": "f28c7df1d723c82cea016356048800012eade39e2d1d08225f303ddda61e91d4",
    "units[0].steps[1].facts[0] (step \"algorithm-negotiation\", fact \"Sent by\")": "ac0ff05aeeb79446be713039d34a0a7c4a89ff90ce56bd421dc9f59470c96c55",
    "units[0].steps[1].facts[1] (step \"algorithm-negotiation\", fact \"Key exchange\")": "8ea520858eccb6bb60caa1a052893c7334ad04fad2889c833c576d7ca73cc86c",
    "units[0].steps[1].facts[2] (step \"algorithm-negotiation\", fact \"Host key\")": "bbbd32e687e6bd9f8bfe5323b75161620e772826cb79fa833189803ed58af039",
    "units[0].steps[1].facts[3] (step \"algorithm-negotiation\", fact \"Cipher\")": "564ebc5572857364b04847543c0cd86b2422e4c295360d5fd391491e02595f94",
    "units[0].steps[1].events[0] (event \"m6\")": "54f1bc160582b776e13749f24d989099c6d0b25f2a092b9bf72554558b98bb44",
    "units[0].steps[1].events[1] (event \"m7\")": "37ca0e9a4684adbc975d50932ccf2a139470023ed422a02b06169bef0066038a",
    "units[0].steps[1].events[2] (event \"agreed-2\")": "168734fd38f3d1043d992527cb54a8f461138611a72dd091e9e78a8148d896ae",
    "units[0].steps[1].events[3] (event \"agreed-3\")": "73dcb760cc76c6eb301c61d69dd11b4904aa460f38853a4e995b1a46be8983bf",
    "units[0].steps[2] (step \"key-exchange-and-host-key-check\")": "b84d9679e729615e05ecb0fb589003f5f8608d741fac085817fe9f77be0acfba",
    "units[0].steps[2].facts[0] (step \"key-exchange-and-host-key-check\", fact \"Shared secret\")": "48f384675bf4ed712a097eb710004d7889841b55b922a5ebd9fc68eaef3690af",
    "units[0].steps[2].facts[1] (step \"key-exchange-and-host-key-check\", fact \"Host key\")": "b9d4cebc0f7bab385265ba6a3eb1b39d2deb879eaa3daa1d65d59b58d0ab0096",
    "units[0].steps[2].facts[2] (step \"key-exchange-and-host-key-check\", fact \"Checked against\")": "db715ab79de360934d83b0a972fe6f5dd49799b031992f23e6abd4fad7f3722d",
    "units[0].steps[2].facts[3] (step \"key-exchange-and-host-key-check\", fact \"Then\")": "d8eb75df6509f8fc2b9f570947132fa6c114f0dd8f287833edb5e2a222f1691c",
    "units[0].steps[2].events[0] (event \"m8\")": "b008f173a30ef4c06134f4c92a88fe311a0a58af937abd4b4997bc4c27fd261a",
    "units[0].steps[2].events[1] (event \"m9\")": "b67bc6e456724aafca0f26561f9b8678ed364721b3018b3f50ac2a2f802767e9",
    "units[0].steps[2].events[2] (event \"agreed-4\")": "3899041e22b07f98de33159894fc432c1c59354030bc3c85ff3eb39bcb766cdf",
    "units[0].steps[2].events[3] (event \"m10\")": "43ecec0178ccd51556ee4a0c9e0ac0b09010aa02541c767e80df45f2795ffdcf",
    "units[0].steps[2].events[4] (event \"m11\")": "65dc320c387703cafdbc9f6997ec001bffe026b84284fa4ce35c5e48c08feae2",
    "units[0].steps[3] (step \"public-key-authentication\")": "458d94991dfe4d8b5644ccb39a08212ed227507b61ba4915fe0e3dfcb4d55cfd",
    "units[0].steps[3].facts[0] (step \"public-key-authentication\", fact \"User\")": "09b16072abadea0dd6e4c57a896fc3160d60cec754b2dd827b1ffa142da197bb",
    "units[0].steps[3].facts[1] (step \"public-key-authentication\", fact \"Key\")": "08fa6c40ec5234e5d0db63a5cf57d7f2b08ee71909acf9101e32392afec06c21",
    "units[0].steps[3].facts[2] (step \"public-key-authentication\", fact \"Server checks\")": "6a449a00a0285019dfe252b761baf7942a67254661e64db23fc41fbe4bed3a3f",
    "units[0].steps[3].facts[3] (step \"public-key-authentication\", fact \"Secret sent\")": "010ce8e60d90cf3cc7f54c8756b68d3e6868d384c2024e3d6d80ccc5c0c9ff5e",
    "units[0].steps[3].events[0] (event \"m12\")": "e7911d0ce35843edb96eb30eaa6ed5698be745996d312c03450f451a81c163ea",
    "units[0].steps[3].events[1] (event \"m13\")": "65eef63ab812da825f3bbc9ddaea8c2c3b121ec4a2e795b68219542b470b7eda",
    "units[0].steps[3].events[2] (event \"m14\")": "634f237ba17dd175398ecaa362c7f448e90efede2f2d00dc918097f1304498f8",
    "units[0].steps[3].events[3] (event \"m15\")": "934c15f0185f9a3d61c1bb990228d2521675c497b71626b5ea6aa558cf34a18a",
    "units[0].steps[3].events[4] (event \"agreed-5\")": "1209d37a082ef085a9d40edb3087c30e8063d8066b54b164a1f1f8c33d25229f",
    "units[0].steps[4] (step \"channel-open\")": "4fa9fae7422179749147def53f3dd1e526459c1e46c0c5544393c8ea17d33554",
    "units[0].steps[4].facts[0] (step \"channel-open\", fact \"Channel\")": "686918c8026f09124ac49b81d5f015a75ddb2f0f7c14bd0dadd9ed2df248a38c",
    "units[0].steps[4].facts[1] (step \"channel-open\", fact \"Requests\")": "2637ed4cfce4ac805cc7dd09e8666ac855a91901369d3385ebe76a1f9e3ee818",
    "units[0].steps[4].facts[2] (step \"channel-open\", fact \"One connection\")": "c753c490ce948454de59b1b84d89c31862b5ba0302193247f316327baa1a6c9b",
    "units[0].steps[4].facts[3] (step \"channel-open\", fact \"Prompt\")": "16b3b9583140ca9bd49c49ff8f94f20ee2bb85fa2e83bb561806c0632ddb9a0a",
    "units[0].steps[4].events[0] (event \"m16\")": "d6cf8bbb56d7aab5f3be85cd04552c7f498632640d0f14afcd60fb6cefdb7caf",
    "units[0].steps[4].events[1] (event \"m17\")": "c8a4fdad9825a2bc12c9e61ceb7bb416929351c7c1e0140526246330ee6201ae",
    "units[0].steps[4].events[2] (event \"m18\")": "eb5cbd241f6a4fd5255a0464306a5ba297cd60d3d686cf5446498817a79702aa",
    "units[0].steps[4].events[3] (event \"m19\")": "e353e51a3ed7f67d7929e6078b8ffcbc5b81aad3f8b7580f194996df9828443e",
    "units[0].steps[4].events[4] (event \"agreed-6\")": "9449899302a501113e3b1b05e9c13a8b4ed0f8bba82aea5ca1db2c68403f7a4e",
    "units[0].steps[5] (step \"interactive-session\")": "7911fb1ca2ff2eeba5208b029a7154c58df144b765f7c8ee8c14108b6d2f0822",
    "units[0].steps[5].facts[0] (step \"interactive-session\", fact \"You type\")": "1ed86c2649f382c5fbb13d08045ddec13f75bdb8289a507d5adaf476f9aec630",
    "units[0].steps[5].facts[1] (step \"interactive-session\", fact \"Each key\")": "b7705e60c9b29038c1e8bb772c154e6faf56d7b8e543051c0ff254bfffa1b58e",
    "units[0].steps[5].facts[2] (step \"interactive-session\", fact \"Output\")": "19227f52ec3e5007efd5115b195c84aaba74c0194eb85c6f21abfc2c64d7a412",
    "units[0].steps[5].facts[3] (step \"interactive-session\", fact \"A watcher sees\")": "538c3fef1ad326f16b434e0330b5e73ef2699603f2d82c9be40764def2cd862b",
    "units[0].steps[5].events[0] (event \"m20\")": "eb77a7b9807af9d045a09968e309960657da44911824d2f9a2977b1210d0f5a9",
    "units[0].steps[5].events[1] (event \"m21\")": "6ff1ddc2443b50cf2491eb1d870dd544d791b41929559b85fe26b741a5fc3435",
    "units[0].steps[5].events[2] (event \"m22\")": "e0aeb7e2d4f60892f15f0514f2807c546ab4e1d447f2fb6478bcfd1b89636838",
    "units[0].steps[5].events[3] (event \"m23\")": "db9a2886cf14409264e5bf7dc5c1417b646f053557b1a8ad4fb04e83a139706c",
    "units[0].steps[5].events[4] (event \"m24\")": "981a9adb3532d561d3dbcbcc99c8b026a4d95f1f95516b0406bb388a25489894",
    "units[0].steps[5].events[5] (event \"m25\")": "9f829499e6d4e4fad47bf1c0f3d945e765d4a60960e15dff3ea763aa78041fed",
    "units[0].steps[0].deep[0] (step \"version-exchange\", Go deeper)": "1d5cf7327c560ad9bb160cca90946759a02a235580723ed752d09c1adf61df28",
    "units[0].steps[0].deep[1] (step \"version-exchange\", Go deeper)": "a70aff6414510cb5468728ced0c41f8f3728d18dd7d76d80d855a9505ad78687",
    "units[0].steps[0].deep[2] (step \"version-exchange\", Go deeper)": "9469d741e60e0c97c4795063a328fe2ef19d30be035ea5e47612d94e5303c022",
    "units[0].steps[1].deep[0] (step \"algorithm-negotiation\", Go deeper)": "cbcdb930f038cf2d59243e467f7ce21a717e6fd7f37365a5e31cbb6b5d3edbe4",
    "units[0].steps[2].deep[0] (step \"key-exchange-and-host-key-check\", Go deeper)": "5e9cb5a2149e9b9783d632beef3b30073520bd17576770d9ca945d03cf2aecf9",
    "units[0].steps[2].deep[1] (step \"key-exchange-and-host-key-check\", Go deeper)": "7c4eb3129d1fa5a2f906b788a48fa5f4637432260d35549bbd867e6510072ad1",
    "units[0].steps[2].deep[2] (step \"key-exchange-and-host-key-check\", Go deeper)": "21e56318e7a64a44a323bfa4b097c46a59b6074a0efd5035f35c5adbe8ee90c9",
    "units[0].steps[2].deep[3] (step \"key-exchange-and-host-key-check\", Go deeper)": "ee22ad5087a69d58ab5cd8d0066dace9f9af19c41e09f09c722def8f3bf07bea",
    "units[0].steps[3].deep[0] (step \"public-key-authentication\", Go deeper)": "aee89167510287db422d8b1673b9c1779453c791058ad75b34acdd9e9f483e26",
    "units[0].steps[3].deep[1] (step \"public-key-authentication\", Go deeper)": "eec17b6549e91e7808c3cf2050f06447fe1d21bd9b4f8028f728c879e8c1a544",
    "units[0].steps[3].deep[2] (step \"public-key-authentication\", Go deeper)": "4abe4a93b53d5fb46bb5b19d788c1190e82753e4724e655a3e9c02769c965a13",
    "units[0].steps[3].deep[3] (step \"public-key-authentication\", Go deeper)": "56c68e0c829b6d7650fa57e8c9f7609fabe3f50d4fb27133c24bb85d79ab7232",
    "units[0].steps[3].deep[4] (step \"public-key-authentication\", Go deeper)": "84dd8dba2290a8d67d2e30f6cb01e9713a33eecd395f45eb23929df28821755c",
    "units[0].steps[4].deep[0] (step \"channel-open\", Go deeper)": "64846ee230a6d4e5a21c30bcd3df01d07797008c93a976577f7bb1f01922b02a",
    "units[0].steps[4].deep[1] (step \"channel-open\", Go deeper)": "fdd23e7e6fef14c366dc13a48e359cfb35a512836879b5e9a867db3916705b93",
    "units[0].steps[4].deep[2] (step \"channel-open\", Go deeper)": "b8c2b52f5fef227ea05fc989534a72ebe1a8ebfef98aedaf5638c3cbebc520d7",
    "units[0].steps[5].deep[0] (step \"interactive-session\", Go deeper)": "98d28096210796148bd66de55b7510faff75338c4407c1018ce9b2afbf5602b5",
    "units[0].steps[5].deep[1] (step \"interactive-session\", Go deeper)": "85d898fe2270c5ab4fb16eea8e25d49cccfafc772ac3eba20eda7bc75a1f524b",
    "units[0].steps[5].deep[2] (step \"interactive-session\", Go deeper)": "f0cd385e2df0e651489e138298a7b41126b424e685ae5fd3570ae73987cfdad6",
    "units[0].learn.lead[0] (\"lead-1\")": "518d882d3208fc7c94241c4db5f1e77c3d0365492d7b20f93ce992b41995e0f0",
    "units[0].learn.terms[0] (\"term-version\")": "748c0f6525f296c3332859bc0d6f36c58c27ace22fc49cd2a64d1752b507dd8a",
    "units[0].learn.terms[1] (\"term-kexinit\")": "8a23b53f0dc591a0b1c121dfcaec78ec59fab8fecbf7ebb6bd722a24b35021fe",
    "units[0].learn.terms[2] (\"term-kex\")": "e6eee214420ef1a5a060123c87b73fc0ac06ab47ead5b263f5704ec5e4c72144",
    "units[0].learn.terms[3] (\"term-hostkey\")": "17f2fd7bbc283988781e17b8204c8ac2f1f3a562877faa1d6924e070f2ebbc0a",
    "units[0].learn.terms[4] (\"term-knownhosts\")": "54e931acf1acedf270f9dabdbbd8f97d62baaeec7c3f7b0bef28210091d46eef",
    "units[0].learn.terms[5] (\"term-keypair\")": "2d3966e65b9e45d43a095f7d73909a9a0e78cc07e0669b2968ce04e8f9c9e1ef",
    "units[0].learn.terms[6] (\"term-channel\")": "75ffb274cc70ebd533789bb4c985b6ad51a95fd24ad64019574e5883b67996f2",
    "units[0].learn.terms[7] (\"term-shell\")": "f80dbdf289f38746e852f7ed4d70870505476895f17dd7a7e0bb3bad8d0dd20e",
    "units[0].learn.pattern (\"pattern\")": "d21f8a27acdcb95cd75073435befa6b6f438009f6c73a78c1150e9649567414f",
    "units[0].learn.why[0] (\"why-1\")": "8f1d8b65118700687039b695ab50ed7a7db90d35b61c697c337da1b2ba824f62",
    "units[0].learn.why[1] (\"why-2\")": "7693b7c3becc098b8f89210252e99585a885c10a2eab5326c7b540ddd3c3626c",
    "units[0].learn.why[2] (\"why-3\")": "7c4fc7b74dbb0b121b100aecb3d50d5c47c94eabdb48cf365e3fd99a2dff134a",
    "units[0].learn.deep[0] (\"deep-1\", Learn's Go deeper)": "c747f69aef968dda7284881c70362c7225cdef10c08de01196cc96ed6c2a34e1",
    "units[0].learn.deep[1] (\"deep-2\", Learn's Go deeper)": "b71de55111bd181b7675ff18571db089b8415a331741f5c06099274ac33445e1",
    "units[0].learn.deep[2] (\"deep-3\", Learn's Go deeper)": "a4316238f5e02129f415d9177699738054d7a003260e6bb8c51ae49ef6e47993",
    "units[0].learn.facts[0] (\"fact-port\")": "063cfec82942761310d6efe56ec4297b6872e37e71031e24a7f6078dff9f3c6c",
    "units[0].learn.facts[1] (\"fact-replaced\")": "957661fd9c42aba9059cb48b61235f77e86dfe66dad1719a057602bcbbbc43e1",
    "units[0].learn.facts[2] (\"fact-logins\")": "57ebc87d294a751958c4963ca2cb6909a8ec1f13deb0ecf6e5db103bdb565d2d",
    "units[0].learn.facts[3] (\"fact-also\")": "dba81867748a9e037d808c50da83c8c4db6c06f759eeaa876c4c21c1a212984a",
    "units[0].learn.facts[4] (\"fact-defined\")": "d072d60c23d1a2878e7368c363700a5d0d7cbf9996540bb8453b00b24a0421f1",
    "units[0].learn.facts[5] (\"fact-tcp\")": "b47c3f733ad4675f6447160d08fb2ae1e7f4bc7a6f2625e82f4a05e4c756fb0c",
    "units[0].learn.facts[6] (\"fact-rides\")": "ae671cfe6e82c9741893422436bcca02260e343e8c43626b60c7877698883829",
    "units[0].learn.facts[7] (\"fact-choice\")": "7e201222e81342d8064d368a86df47deb40bc4de324299ecc85ad99005b8339a",
    "units[0].learn.facts[8] (\"fact-algorithms\")": "a4b80fc564cc7afea7d87b908cb8667a70a1cfe35b34fd2af893f3e8a9a9497d",
    "units[0].learn.facts[9] (\"fact-hostkey\")": "041b025f43a1f3ed7561bbcd481534f18ebfc86206e25ad620cecbdb9fc0accc",
    "units[0].learn.facts[10] (\"fact-newkeys\")": "e3146ee1f38ad4839d57a9341c7a2dce3d80a0697cc20c3264692c8a48e94f5d",
    "units[0].learn.facts[11] (\"fact-keylogin\")": "2bc3f226585a49d129b0327a9f1beb0eb4596c1c20447a3a30f2cea1effacd7b",
    "units[0].learn.facts[12] (\"fact-session\")": "cac6a28970f665dd9b6eb4bae2302923d63f185c2aa3f83c6a6e9c86782b8b39",
    "units[0].learn.facts[13] (\"fact-typing\")": "24b28270c6df8a05358dbcad0e82dbb7f59e84fe4320d327e7fbe416151d92f2",
    "units[0].learn.facts[14] (\"fact-messages\")": "2efff739bacff0807dacfee754868e3c36c8a3cac8826053fc1902bc1279a00d",
    "units[0].learn.facts[15] (\"fact-name\")": "15ca1d4898308428c356af246c21448c70c304bbc7bcc24df65a3ee15a721990",
    "units[0].learn.facts[16] (\"fact-purpose\")": "07e62ba9ceb25f8bd78afa8bb2f9feb7b67e55e37cd7182a6c9c1809fe577fe7",
    "units[0].learn.facts[17] (\"fact-secret\")": "c385f21f2c831eb8392d77aa604b0ce96af2eff4a9411b6c92208cad6151c6a2",
    "units[0].learn.facts[18] (\"fact-command\")": "aaf8ff85af930220061ed21fd6e5e0d8fd79268a0098951735b77fff3e9becac",
    "units[0].learn.facts[19] (\"fact-version\")": "bcbd08cf66bc7c47069e776dbff356e98a033fcd16977d1117031892ed60be58",
    "units[0].practice[0].options[0] (question \"host-key-changed\")": "71b13353bdb16571127a8073ea7614d13a3c9debef701790a5702e1701ec84e3",
    "units[0].practice[0].options[1] (question \"host-key-changed\")": "f64dfae5b0fe7eaf47a9243350fc2b9595029134c4061c29c6f3c7cf537fb34a",
    "units[0].practice[0].options[2] (question \"host-key-changed\")": "5827c203e10694a8f32ff87f7d9a23dc3cd6b5227b6b287c91bcff17729a29f4",
    "units[0].practice[1].options[0] (question \"what-crosses\")": "8deba3e40cfcf36ddfcbd1c4f4bb0e709be42514e56b2b342459c99aa92867e3",
    "units[0].practice[1].options[1] (question \"what-crosses\")": "04ef739eb8f7a1d08b0d21a7ed403742bb2a9cc63ccd7e32b4fa38b7c92fc6ac",
    "units[0].practice[1].options[2] (question \"what-crosses\")": "a8635db43b318f7b581ebe209e718603e520a695e9cd1cf89cb803e411931e38",
    "units[0].practice[0].prompt (question \"host-key-changed\")": "e364968dc9bae98abeb9a617281fff5e3cb52cab52da97ec1fc3077c20ecc5ee",
    "units[0].practice[1].prompt (question \"what-crosses\")": "ff652701c7c86c45c722549582e017661457d7cbc62a75262c5c0a4608da8f55"
  },
  "limits": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945"
}
```

# Fact-check: what-is-ssh

## Claims

### units[0].osi — ✅

Claim: {"layers": [7]}

- `cloudflare-ssh` §How does SSH contrast with other protocols for tunneling?
  > (SSH's exact OSI layer is not strictly defined, but most sources describe it as a layer
  > 7/application layer protocol, like HTTP, FTP, and SMTP.)
- `baeldung-ssh-intro` §2. What Is Secure Shell?
  > It is an application layer protocol that is in the 7th layer of the Open Systems
  > Interconnection (OSI) network model.
- Note: Two independent publishers place SSH at layer 7. No standard I read names an OSI layer for it, and the badge leaves out that the placing is by custom.

### units[0].steps[0].deep[0] (step "version-exchange", Go deeper) — ✅

Claim: The line is SSH-protoversion-softwareversion, here SSH-2.0-OpenSSH_9.9 on both sides.

- `rfc-4253` §4.2
  > When the connection has been established, both sides MUST send an identification string.
  > This identification string MUST be … SSH-protoversion-softwareversion SP comments CR LF
- `cisco-ssh-configure` §SSH Client Debug (Linux/macOS)
  > debug1: Local version string SSH-2.0-OpenSSH_10.2
- Note: RFC 4253 defines the format of this line. The 9.9 is example data; the optional comment field is left out. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].steps[0].deep[1] (step "version-exchange", Go deeper) — ✅

Claim: SSH-1, the older version, was never a written standard and is much weaker.

- `rfc-4253` §5
  > Earlier versions of this protocol have not been formally documented, but it is widely
  > known that they use 'protoversion' of "1.x" (e.g., "1.5" or "1.3").
- `cisco-ssh-configure` §Configure SSH Version 2
  > When configuring SSH, ensure that SSHv2 is enabled, as it provides stronger encryption
  > and significantly better security than SSHv1.
- `nist-ir-7966` §3.1
  > Earlier versions of the protocol have serious known vulnerabilities that preclude their
  > use.
- Note: RFC 4253 is the standard that defines how version 2.0 treats the older versions, and it confirms the first half. Cisco and NIST independently confirm the second. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].steps[0].deep[2] (step "version-exchange", Go deeper) — ✅

Claim: The line is sent before anything is encrypted, so anyone watching can read which software a server runs.

- `rfc-4253` §4.2
  > When the connection has been established, both sides MUST send an identification string.
  > This identification string MUST be … SSH-protoversion-softwareversion SP comments CR LF
- `rfc-4253` §4.2
  > Key exchange will begin immediately after sending this identifier.
- `rfc-4253` §6.3
  > An encryption algorithm and a key will be negotiated during the key exchange.
- `cisco-ssh-configure` §SSH Client Debug (Linux/macOS)
  > debug1: Remote protocol version 2.0, remote software version Cisco-1.25
- Note: RFC 4253 defines the order: the line goes out first, and a cipher is only agreed afterwards, so the line is readable. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].steps[1].deep[0] (step "algorithm-negotiation", Go deeper) — ✅

Claim: The main kinds chosen are key exchange (here sntrup761x25519-sha512, which mixes X25519 with a post-quantum method; a newer choice, mlkem768x25519-sha256, pairs X25519 with ML-KEM), host key type (ssh-ed25519), cipher (chacha20-poly1305@openssh.com or aes256-gcm) and MAC, which AES-GCM builds in. Compression is usually none.

- `rfc-4253` §7.1
  > Key exchange begins by each side sending the following packet: … byte SSH_MSG_KEXINIT
- `rfc-4253` §7.1
  > The chosen encryption algorithm to each direction MUST be the first algorithm on the
  > client's name-list that is also on the server's name-list.
- `rfc-9941` §1
  > This document specifies a hybrid construction using both sntrup761 and X25519, in the
  > intention that a hybrid would be secure if either algorithms is secure.
- `rfc-10042` §2.3.3
  > mlkem768x25519-sha256 defines that the traditional client and server public keys C_PK1
  > and S_PK1 belong to the Curve25519 curve [RFC7748]. … The post-quantum C_PK2 and S_CT2
  > represent ML-KEM-768 public key and ciphertext from the client and server, respectively
- `rfc-8709` §1
  > OpenSSH 6.5 [OpenSSH-6.5] introduced support for using Ed25519 for server and user
  > authentication and was then followed by other SSH implementations. … This document
  > describes the method implemented by OpenSSH and others and formalizes the use of the
  > name "ssh-ed25519".
- `iana-ssh-parameters` §Encryption Algorithm Names
  > AEAD_AES_256_GCM Section 6.2 chacha20-poly1305
- `cisco-ssh-configure` §Debug and Show Commands
  > Encryption
  > Algorithms:chacha20-poly1305@openssh.com,aes128-gcm@openssh.com,aes256-gcm@openssh.com,aes128-gcm,aes256-gcm,aes128-ctr,aes192-ctr,aes256-ctr
- `rfc-5647` §6.2
  > AEAD_AES_256_GCM is specified in Section 5.2 of [RFC5116].
- `openbsd-man-ssh-config` §DESCRIPTION
  > The default is: chacha20-poly1305@openssh.com,
  > aes128-gcm@openssh.com,aes256-gcm@openssh.com, aes128-ctr,aes192-ctr,aes256-ctr
- `rfc-5647` §5.1
  > Because an AEAD algorithm such as AES-GCM uses the encryption key to provide both
  > confidentiality and data integrity, the integrity key is not used with AES-GCM.
- `cisco-ssh-configure` §SSH Client Debug (Linux/macOS)
  > debug1: kex: server->client cipher: aes128-gcm@openssh.com MAC: <implicit> compression:
  > none
- `rfc-4253` §6.2
  > none REQUIRED no compression
- `openbsd-man-ssh-config` §DESCRIPTION
  > Specifies whether to use compression. The argument must be yes or no (the default).
- Note: What each marked document defines: RFC 4253 the negotiation and its lists, RFC 9941 the sntrup761 hybrid, RFC 10042 the ML-KEM hybrids, RFC 8709 the Ed25519 key type, RFC 5647 AES-GCM in SSH.
- Note: The ML-KEM method is the newer one: RFC 9941 is dated April 2026 and RFC 10042 August 2026.
- Note: Left out: the ChaCha20 cipher builds in its own integrity check too, so it needs no separate MAC either.

### units[0].steps[2].deep[0] (step "key-exchange-and-host-key-check", Go deeper) — ✅

Claim: The exchange works like Diffie-Hellman (here X25519 combined with a post-quantum method).

- `rfc-9941` §3
  > The key agreement is done by the X25519 Diffie-Hellman protocol as described in Section
  > 3 ("Key Exchange Methods") of [RFC8731] and by the key encapsulation method described in
  > [NTRUPrimePQCS].
- `rfc-9941` §1
  > This document specifies a hybrid construction using both sntrup761 and X25519, in the
  > intention that a hybrid would be secure if either algorithms is secure.
- `rfc-4253` §8
  > The Diffie-Hellman (DH) key exchange provides a shared secret that cannot be determined
  > by either party alone. The key exchange is combined with a signature with the host key
  > to provide host authentication.
- Note: RFC 9941 defines this method, and RFC 4253 the Diffie-Hellman exchange it follows. The post-quantum half is a key encapsulation, which the claim leaves unnamed.

### units[0].steps[2].deep[1] (step "key-exchange-and-host-key-check", Go deeper) — ✅

Claim: If a server’s host key ever changes, ssh warns you, because that’s exactly what an attacker in the middle would look like.

- `rfc-4251` §9.3.4
  > If the public key of the server had been securely distributed to the client prior to
  > that session initiation, the key offered to the client by the attack device will not
  > match the key stored on the client. In that case, the user SHOULD be given a warning
  > that the offered host key does not match the host key cached on the client.
- `openbsd-man-ssh` §AUTHENTICATION
  > If a host's identification ever changes, ssh warns about this and disables password
  > authentication to prevent server spoofing or man-in-the-middle attacks
- Note: RFC 4251 defines how SSH treats a host key that does not match. The claim leaves out innocent causes, such as a reinstalled server; the Practice question says only that it might be an attack.

### units[0].steps[2].deep[2] (step "key-exchange-and-host-key-check", Go deeper) — ✅

Claim: Fingerprints look like SHA256: followed by a long string of characters.

- `microsoft-openssh-get-started` §Connect to OpenSSH Server
  > The authenticity of host 'servername (10.00.00.001)' can't be established. ECDSA key
  > fingerprint is SHA256:(<a large string>).
- `cisco-ssh-configure` §SSH Client Debug (Linux/macOS)
  > debug1: Server host key: ssh-rsa SHA256:5wvYU0FIJQmz+eHACVJMvoaX3WSgXkyem/3tOgyOYuQ
- Note: Two independent vendors show the same form. The older MD5 form is left out.

### units[0].steps[2].deep[3] (step "key-exchange-and-host-key-check", Go deeper) — ✅

Claim: The session ID from this exchange is signed again in the login step.

- `rfc-4253` §7.2
  > The exchange hash H from the first key exchange is additionally used as the session
  > identifier, which is a unique identifier for this connection. It is used by
  > authentication methods as a part of the data that is signed as a proof of possession of
  > a private key.
- Note: RFC 4253 defines the session identifier. The value is first signed by the server with its host key during the exchange, then by the client in the login. Said more loosely: this holds for a key login, which is what the lesson shows. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].steps[3].deep[0] (step "public-key-authentication", Go deeper) — ✅

Claim: First the laptop asks for the login service, and the server accepts.

- `rfc-4253` §10
  > After the key exchange, the client requests a service. The service is identified by a
  > name.
- `rfc-4253` §10
  > If the server supports the service (and permits the client to use it), it MUST respond
  > with the following: … byte SSH_MSG_SERVICE_ACCEPT
- Note: RFC 4253 defines the service request. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].steps[3].deep[1] (step "public-key-authentication", Go deeper) — ✅

Claim: The server looks the public key up in alex’s ~/.ssh/authorized_keys.

- `microsoft-azure-ssh-detailed` §SSH keys use and benefits
  > When you create an Azure VM by specifying the public key, Azure copies the public key
  > (in the .pub format) to the ~/.ssh/authorized_keys folder on the VM.
- `microsoft-openssh-server-config` §AuthorizedKeysFile
  > The default is .ssh/authorized_keys.
- `openbsd-man-sshd-config` §DESCRIPTION
  > Specifies the file that contains the public keys used for user authentication.
- `openbsd-man-sshd` §AUTHORIZED_KEYS FILE FORMAT
  > AuthorizedKeysFile specifies the files containing public keys for public key
  > authentication; if this option is not specified, the default is ~/.ssh/authorized_keys
  > and ~/.ssh/authorized_keys2.
- `rfc-4252` §7
  > This method works by sending a signature created with a private key of the user. The
  > server MUST check that the key is a valid authenticator for the user, and MUST check
  > that the signature is valid.
- Note: RFC 4252 defines the check of the key against the user. The file is the OpenSSH default; other locations can be set, and Windows uses another file for administrators.

### units[0].steps[3].deep[2] (step "public-key-authentication", Go deeper) — ✅

Claim: The signature covers this session’s ID, so it can’t be reused in another session.

- `rfc-4253` §7.2
  > The exchange hash H from the first key exchange is additionally used as the session
  > identifier, which is a unique identifier for this connection. It is used by
  > authentication methods as a part of the data that is signed as a proof of possession of
  > a private key.
- `rfc-4252` §7
  > The value of 'signature' is a signature by the corresponding private key over the
  > following data, in the following order: … session identifier
- `rfc-4252` §1
  > The session identifier uniquely identifies this session and is suitable for signing in
  > order to prove ownership of a private key.
- Note: RFC 4253 defines the session identifier and RFC 4252 the data that is signed. Both are current.

### units[0].steps[3].deep[3] (step "public-key-authentication", Go deeper) — ✅

Claim: Passwords also work, over the encrypted connection, but keys are safer, and a passphrase can protect the private key.

- `rfc-4252` §8
  > Note that even though the cleartext password is transmitted in the packet, the entire
  > packet is encrypted by the transport layer.
- `microsoft-azure-ssh-detailed` §Overview of SSH and keys
  > Although SSH provides an encrypted connection, using passwords with SSH connections
  > still leaves the VM vulnerable to brute-force attacks. We recommend connecting to a VM
  > over SSH using a public-private key pair, also known as SSH keys.
- `rfc-4251` §9.4.5
  > If the server has been compromised, using password authentication will reveal a valid
  > username/password combination to the attacker, which may lead to further compromises. …
  > This vulnerability can be mitigated by using an alternative form of authentication.
- `rfc-4252` §7
  > Private keys are often stored in an encrypted form at the client host, and the user must
  > supply a passphrase before the signature can be generated.
- `rfc-4251` §9.4.4
  > This risk can be mitigated by the use of passphrases on private keys
- Note: RFC 4252 defines both login methods. That keys are safer is confirmed by Microsoft and by RFC 4251 independently.

### units[0].steps[3].deep[4] (step "public-key-authentication", Go deeper) — ✅

Claim: ssh-agent holds unlocked keys so you don’t retype the passphrase.

- `rfc-9987` §1
  > Holding keys in an agent offers usability and security advantages to loading and
  > unwrapping them at each use, as each key unwrapping may require entry of a passphrase.
- `microsoft-openssh-overview` §OpenSSH for Windows overview
  > ssh-agent stores private keys used for public key authentication
- Note: RFC 9987 is the current definition of the SSH agent protocol. ssh-agent is the OpenSSH program of that kind.

### units[0].steps[4].deep[0] (step "channel-open", Go deeper) — ✅

Claim: Channel types include session (a shell or one command), direct-tcpip (forwarding a port from your side) and forwarded-tcpip (forwarding a port from the server’s side).

- `rfc-4254` §6
  > A session is a remote execution of a program. The program may be a shell, an
  > application, a system command, or some built-in subsystem.
- `rfc-4254` §6.1
  > A session is started by sending the following message. … string "session"
- `rfc-4254` §7.2
  > When a connection comes to a locally forwarded TCP/IP port, the following packet is sent
  > to the other side. … string "direct-tcpip"
- `rfc-4254` §7.2
  > When a connection comes to a port for which remote forwarding has been requested, a
  > channel is opened to forward the port to the other side. … string "forwarded-tcpip"
- Note: RFC 4254 defines these channel types. RFC 4254 is the current SSH connection standard; not obsoleted.

### units[0].steps[4].deep[1] (step "channel-open", Go deeper) — ✅

Claim: Requests on a session include pty-req (a terminal), env, shell, exec (one command) and subsystem (such as sftp).

- `rfc-4254` §6.2
  > A pseudo-terminal can be allocated for the session by sending the following message. …
  > string "pty-req"
- `rfc-4254` §6.4
  > Environment variables may be passed to the shell/command to be started later.
- `rfc-4254` §6.5
  > This message will request that the user's default shell (typically defined in
  > /etc/passwd in UNIX systems) be started at the other end.
- `rfc-4254` §6.5
  > This message will request that the server start the execution of the given command.
- `rfc-4254` §6.5
  > This last form executes a predefined subsystem. It is expected that these will include a
  > general file transfer mechanism, and possibly other features.
- `openbsd-man-sshd-config` §DESCRIPTION
  > The command sftp-server implements the SFTP file transfer subsystem.
- `microsoft-openssh-overview` §OpenSSH for Windows overview
  > sftp is the service that provides the Secure File Transfer Protocol, and runs over SSH
- Note: RFC 4254 defines the requests. SFTP as a subsystem is OpenSSH's own term. RFC 4254 is the current SSH connection standard; not obsoleted.

### units[0].steps[4].deep[2] (step "channel-open", Go deeper) — ✅

Claim: Each channel has its own flow-control window.

- `rfc-4254` §5
  > Channels are flow-controlled. No data may be sent to a channel until a message is
  > received to indicate that window space is available.
- Note: RFC 4254 defines the channel window; each side states an initial size when a channel is opened (§5.1). RFC 4254 is the current SSH connection standard; not obsoleted.

### units[0].steps[5].deep[0] (step "interactive-session", Go deeper) — ✅

Claim: Most of a keystroke packet isn’t the keystroke: the smallest SSH packet is about 28 bytes.

- `rfc-4253` §5.3
  > The minimum packet size is in the order of 28 bytes (depending on negotiated
  > algorithms). The increase is negligible for large packets, but very significant for
  > one-byte packets (telnet-type sessions).
- Note: RFC 4253 defines the SSH packet. The exact minimum depends on the algorithms, which the claim covers with its rounding word. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].steps[5].deep[1] (step "interactive-session", Go deeper) — ✅

Claim: Because the size and timing of packets can leak a little information, SSH software can send dummy packets to hide it.

- `rfc-4251` §9.3.9
  > For example, it has been shown that traffic analysis of an SSH session can yield
  > information about the length of the password - [Openwall] and [USENIX]. Implementers
  > should use the SSH_MSG_IGNORE packet, along with the inclusion of random lengths of
  > padding, to thwart attempts at traffic analysis.
- `openbsd-man-ssh-config` §DESCRIPTION
  > Specifies whether ssh(1) should try to obscure inter-keystroke timings from passive
  > observers of network traffic. If enabled, then for interactive sessions, ssh(1) will
  > send keystrokes at fixed intervals of a few tens of milliseconds and will send fake
  > keystroke packets for some time after typing ceases.
- Note: Two independent sources: an IETF standard and the OpenSSH manual.

### units[0].steps[5].deep[2] (step "interactive-session", Go deeper) — ✅

Claim: When the shell ends, the server reports how it ended and closes the channel.

- `rfc-4254` §6.10
  > When the command running at the other end terminates, the following message can be sent
  > to return the exit status of the command. Returning the status is RECOMMENDED. No
  > acknowledgement is sent for this message. The channel needs to be closed with
  > SSH_MSG_CHANNEL_CLOSE after this message.
- Note: RFC 4254 defines the exit status message. Sending it is recommended rather than required, which the claim leaves out. RFC 4254 is the current SSH connection standard; not obsoleted.

### units[0].learn.lead[0] ("lead-1") — ✅

Claim: SSH set up an encrypted connection, checked that the server was the one you meant, logged you in with a key, then carried every keystroke to the server.

- `rfc-4251` §1
  > Secure Shell (SSH) is a protocol for secure remote login and other secure network
  > services over an insecure network.
- `rfc-4251` §1
  > The Transport Layer Protocol [SSH-TRANS] provides server authentication,
  > confidentiality, and integrity.
- `rfc-4251` §4.1
  > The server host key is used during key exchange to verify that the client is really
  > talking to the correct server.
- `rfc-4252` §7
  > This method works by sending a signature created with a private key of the user. The
  > server MUST check that the key is a valid authenticator for the user, and MUST check
  > that the signature is valid.
- `rfc-4254` §6.6
  > Data transfer for a session is done using SSH_MSG_CHANNEL_DATA and
  > SSH_MSG_CHANNEL_EXTENDED_DATA packets and the window mechanism.
- Note: Each marked document defines its own part of SSH: the architecture, the key login and the session data. All are current.

### units[0].learn.terms[0] ("term-version") — ✅

Claim: Version exchange: Each side says which SSH version and which software it runs

- `rfc-4253` §4.2
  > When the connection has been established, both sides MUST send an identification string.
  > This identification string MUST be … SSH-protoversion-softwareversion SP comments CR LF
- `rfc-4253` §4.2
  > The 'softwareversion' string is primarily used to trigger compatibility extensions and
  > to indicate the capabilities of an implementation.
- Note: RFC 4253 defines the version exchange. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].learn.terms[1] ("term-kexinit") — ✅

Claim: Algorithm negotiation (KEXINIT): The message where each side lists the methods it can use

- `rfc-4253` §7.1
  > Key exchange begins by each side sending the following packet: … byte SSH_MSG_KEXINIT
- `rfc-4253` §7.1
  > Each supported (allowed) algorithm MUST be listed in order of preference, from most to
  > least.
- Note: RFC 4253 defines the negotiation and its message. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].learn.terms[2] ("term-kex") — ✅

Claim: Key exchange: How both sides work out the same secret without sending it

- `rfc-4253` §8
  > The Diffie-Hellman (DH) key exchange provides a shared secret that cannot be determined
  > by either party alone. The key exchange is combined with a signature with the host key
  > to provide host authentication.
- `rfc-9941` §3
  > The key agreement is done by the X25519 Diffie-Hellman protocol as described in Section
  > 3 ("Key Exchange Methods") of [RFC8731] and by the key encapsulation method described in
  > [NTRUPrimePQCS].
- `rfc-7748` §6.1
  > Both now share K = X25519(a, X25519(b, 9)) = X25519(b, X25519(a, 9)) as a shared secret.
- Note: RFC 4253 defines the key exchange, and RFC 9941 the method in this example. Only the public values are in the messages; the secret is computed at each end.

### units[0].learn.terms[3] ("term-hostkey") — ✅

Claim: Host key: The key a server proves its identity with

- `rfc-4251` §4.1
  > The server host key is used during key exchange to verify that the client is really
  > talking to the correct server.
- `rfc-4253` §8
  > C verifies that K_S really is the host key for S (e.g., using certificates or a local
  > database).
- Note: RFC 4251 defines the host key and RFC 4253 how it is used. Both are current.

### units[0].learn.terms[4] ("term-knownhosts") — ✅

Claim: known_hosts: Your list of servers and their saved host keys

- `rfc-4251` §4.1
  > The client has a local database that associates each host name (as typed by the user)
  > with the corresponding public host key.
- `microsoft-azure-ssh-quick` §SSH into your VM
  > The VM is added to your ~/.ssh/known_hosts file, and you won't be asked to connect again
  > until either the public key on your Azure VM changes or the server name is removed from
  > ~/.ssh/known_hosts.
- `cisco-ssh-configure` §SSH Client Debug (Linux/macOS)
  > debug1: Host '10.82.139.71' is known and matches the RSA host key. … debug1: Found key
  > in /Users/ciscouser/.ssh/known_hosts:2
- Note: RFC 4251 defines the client's list of host names and keys; the file's name comes from the Microsoft and Cisco pages, which agree independently.

### units[0].learn.terms[5] ("term-keypair") — ✅

Claim: Key pair: A private key that stays on your computer, and a public half that goes on the server

- `rfc-4252` §7
  > This method works by sending a signature created with a private key of the user. The
  > server MUST check that the key is a valid authenticator for the user, and MUST check
  > that the signature is valid.
- `microsoft-azure-ssh-detailed` §Overview of SSH and keys
  > The public key is placed on your VM. The private key remains on your local system.
- `microsoft-openssh-keys` §Key pairs
  > The public key is what is placed on the SSH server and can be shared without
  > compromising the private key.
- Note: RFC 4252 defines how the pair is used to log in. The two Microsoft pages count as one source.

### units[0].learn.terms[6] ("term-channel") — ✅

Claim: Channel: One separate conversation inside the connection

- `rfc-4254` §5
  > All terminal sessions, forwarded connections, etc., are channels. Either side may open a
  > channel. Multiple channels are multiplexed into a single connection.
- Note: RFC 4254 defines the channel. RFC 4254 is the current SSH connection standard; not obsoleted.

### units[0].learn.terms[7] ("term-shell") — ✅

Claim: Shell: The program that reads your commands

- `rfc-4254` §6.5
  > Once the session has been set up, a program is started at the remote end. The program
  > can be a shell, an application program, or a subsystem with a host-independent name.
- `rfc-4254` §6.5
  > All input and output from these SHOULD be redirected to the channel or to the encrypted
  > tunnel.
- `microsoft-openssh-server-config` §Configuring the default shell for OpenSSH in Windows
  > The default command shell provides the experience a user sees when connecting to the
  > server by using SSH.
- Note: RFC 4254 defines the shell as the program a session starts and feeds with the user's input; Microsoft's page calls it a command shell. The claim puts that in plain words.

### units[0].learn.pattern ("pattern") — ✅

Claim: Version Exchange > Negotiation > Key Exchange > Authentication > Channel | Every SSH login goes this way. Everything after the key exchange is encrypted.

- `rfc-4253` §4.2
  > When the connection has been established, both sides MUST send an identification string.
  > This identification string MUST be … SSH-protoversion-softwareversion SP comments CR LF
- `rfc-4253` §7.1
  > Key exchange begins by each side sending the following packet: … byte SSH_MSG_KEXINIT
- `rfc-4253` §8
  > The Diffie-Hellman (DH) key exchange provides a shared secret that cannot be determined
  > by either party alone. The key exchange is combined with a signature with the host key
  > to provide host authentication.
- `rfc-4252` §1
  > The SSH authentication protocol is a general-purpose user authentication protocol. It is
  > intended to be run over the SSH transport layer protocol [SSH-TRANS].
- `rfc-4254` §5
  > All terminal sessions, forwarded connections, etc., are channels. Either side may open a
  > channel. Multiple channels are multiplexed into a single connection.
- `rfc-4251` §1
  > It runs over the user authentication protocol.
- `rfc-4253` §7.3
  > Key exchange ends by each side sending an SSH_MSG_NEWKEYS message. This message is sent
  > with the old keys and algorithms. All messages sent after this message MUST use the new
  > keys and algorithms.
- Note: The marked RFCs define the five stages and their order. Left out: the no-encryption cipher, which exists but is not recommended, and logins that need no proof.

### units[0].learn.why[0] ("why-1") — ✅

Claim: Before SSH, people used Telnet and rlogin, which were far less safe: Telnet sent everything as plain text.

- `rfc-4251` §4.1
  > while still providing a much higher level of security than that offered by older
  > solutions (e.g., telnet [RFC0854] and rlogin [RFC1282]).
- `nist-ir-7966` §3
  > What distinguishes the SSH protocol from earlier remote administration protocols, such
  > as telnet, remote shell (rsh), remote login (rlogin), and remote copy (rcp), is its
  > built-in support for robust security features such as secure user and device
  > authentication and transmission encryption. SSH has almost completely taken the place of
  > these insecure remote administration protocols.
- `nist-sp800-123` §6.5
  > do not use less secure protocols (e.g., telnet, FTP, NFS, HTTP) unless absolutely
  > required and tunneled over an encrypted protocol, such as SSH, SSL, or IPsec.
- `cloudflare-ssh` §What is the Secure Shell (SSH) protocol?
  > Older remote management protocols like Telnet transported administrators' commands in a
  > form that anyone could see.
- Note: NIST and Cloudflare independently confirm that Telnet had no encryption.

### units[0].learn.why[1] ("why-2") — ✅

Claim: SSH does the same job over an encrypted connection, checks that you’ve reached the right server, and lets you log in with a key instead of a password.

- `rfc-4251` §1
  > The Transport Layer Protocol [SSH-TRANS] provides server authentication,
  > confidentiality, and integrity.
- `rfc-4251` §4.1
  > The server host key is used during key exchange to verify that the client is really
  > talking to the correct server.
- `rfc-4252` §7
  > This method works by sending a signature created with a private key of the user. The
  > server MUST check that the key is a valid authenticator for the user, and MUST check
  > that the signature is valid.
- Note: RFC 4251 and RFC 4252 define these three services. Both are current.

### units[0].learn.why[2] ("why-3") — ✅

Claim: Administrators use it as a standard way to log in to and manage remote machines, from servers to routers.

- `microsoft-openssh-overview` §OpenSSH for Windows overview
  > OpenSSH is the open-source version of the Secure Shell (SSH) tools used by
  > administrators of Linux and other non-Windows for cross-platform management of remote
  > systems.
- `nist-ir-7966` §3
  > Today, SSH software is natively included and used as the primary remote administration
  > mechanism for many operating systems and devices, including Linux, Unix, routers,
  > firewalls, network appliances, security appliances, and other systems.
- `cisco-ssh-configure` §Introduction
  > This document describes how to configure and debug Secure Shell (SSH) on Cisco routers.
- Note: Three independent sources agree.

### units[0].learn.deep[0] ("deep-1", Learn's Go deeper) — ✅

Claim: SSH has three layers: transport (version, key exchange, encryption), user authentication (publickey, password, keyboard-interactive) and connection (channels).

- `rfc-4251` §1
  > It consists of three major components:
- `rfc-4251` §1
  > The Transport Layer Protocol [SSH-TRANS] provides server authentication,
  > confidentiality, and integrity.
- `rfc-4251` §1
  > The User Authentication Protocol [SSH-USERAUTH] authenticates the client-side user to
  > the server.
- `rfc-4251` §1
  > The Connection Protocol [SSH-CONNECT] multiplexes the encrypted tunnel into several
  > logical channels.
- `rfc-4253` §4.2
  > When the connection has been established, both sides MUST send an identification string.
  > This identification string MUST be … SSH-protoversion-softwareversion SP comments CR LF
- `rfc-4252` §7
  > The only REQUIRED authentication 'method name' is "publickey" authentication.
- `rfc-4252` §8
  > Password authentication uses the following packets.
- `rfc-4256` §1
  > The name for this authentication method is "keyboard-interactive".
- `rfc-4254` §5
  > All terminal sessions, forwarded connections, etc., are channels. Either side may open a
  > channel. Multiple channels are multiplexed into a single connection.
- Note: RFC 4251 defines the three parts, RFC 4252 the first two methods and RFC 4256 the third. Host-based login is left out.

### units[0].learn.deep[1] ("deep-2", Learn's Go deeper) — ✅

Claim: One connection can also forward ports, either way or as a SOCKS proxy (ssh -D), and copy files (scp, sftp).

- `rfc-4254` §7.2
  > When a connection comes to a port for which remote forwarding has been requested, a
  > channel is opened to forward the port to the other side. … string "forwarded-tcpip"
- `rfc-4254` §7.2
  > When a connection comes to a locally forwarded TCP/IP port, the following packet is sent
  > to the other side. … string "direct-tcpip"
- `microsoft-hdinsight-ssh-tunnel` §Create a tunnel using the SSH command
  > ssh -C2qTnNf -D 9876 sshuser@CLUSTERNAME-ssh.azurehdinsight.net
- `openbsd-man-ssh` §DESCRIPTION
  > Currently the SOCKS4 and SOCKS5 protocols are supported, and ssh will act as a SOCKS
  > server.
- `microsoft-openssh-overview` §OpenSSH for Windows overview
  > scp is a file copy utility that runs on SSH
- `microsoft-openssh-overview` §OpenSSH for Windows overview
  > sftp is the service that provides the Secure File Transfer Protocol, and runs over SSH
- `openbsd-man-sftp` §DESCRIPTION
  > sftp is a file transfer program, similar to ftp(1), which performs all operations over
  > an encrypted ssh(1) transport.
- `nist-ir-7966` §3.2
  > File transfers. SSH is used as the foundation of the Secure Copy (scp) and Secure File
  > Transfer Protocol (SFTP) protocols.
- Note: RFC 4254 defines the forwarding channels. The SOCKS option rests on Microsoft and OpenSSH, and the file tools on Microsoft, OpenSSH and NIST.

### units[0].learn.deep[2] ("deep-3", Learn's Go deeper) — ✅

Claim: On servers you run, use keys and turn off password logins.

- `microsoft-azure-ssh-detailed` §Overview of SSH and keys
  > Although SSH provides an encrypted connection, using passwords with SSH connections
  > still leaves the VM vulnerable to brute-force attacks. We recommend connecting to a VM
  > over SSH using a public-private key pair, also known as SSH keys.
- `microsoft-azure-ssh-detailed` §SSH keys use and benefits
  > In an Azure Linux VM that uses SSH keys for authentication, Azure disables the SSH
  > server's password authentication system and only allows for SSH key authentication.
- `openbsd-man-sshd-config` §DESCRIPTION
  > Specifies whether password authentication is allowed. The default is yes.
- `rfc-4251` §9.4.5
  > If the server has been compromised, using password authentication will reveal a valid
  > username/password combination to the attacker, which may lead to further compromises. …
  > This vulnerability can be mitigated by using an alternative form of authentication.
- Note: Microsoft gives the advice whole. RFC 4251 independently advises replacing password logins with keys, and the OpenSSH manual gives the setting that turns them off.

### units[0].learn.facts[0] ("fact-port") — ✅

Claim: Port: 22

- `rfc-4253` §4.1
  > When used over TCP/IP, the server normally listens for connections on port 22. This port
  > number has been registered with the IANA, and has been officially assigned for SSH.
- `iana-ports` §Registry
  > The Secure Shell (SSH) Protocol 22
- Note: RFC 4253 names the port and the live IANA registry assigns it. A server can be set to another port, which is left out.

### units[0].learn.facts[1] ("fact-replaced") — ✅

Claim: Replaced: Telnet (23), rlogin

- `rfc-4251` §4.1
  > while still providing a much higher level of security than that offered by older
  > solutions (e.g., telnet [RFC0854] and rlogin [RFC1282]).
- `nist-ir-7966` §3
  > What distinguishes the SSH protocol from earlier remote administration protocols, such
  > as telnet, remote shell (rsh), remote login (rlogin), and remote copy (rcp), is its
  > built-in support for robust security features such as secure user and device
  > authentication and transmission encryption. SSH has almost completely taken the place of
  > these insecure remote administration protocols.
- `iana-ports` §Registry
  > Telnet 23
- Note: The IANA registry is what defines the port number 23 for Telnet. Two independent sources confirm the replacement.

### units[0].learn.facts[2] ("fact-logins") — ✅

Claim: Logins: public key, password

- `rfc-4252` §7
  > This method works by sending a signature created with a private key of the user. The
  > server MUST check that the key is a valid authenticator for the user, and MUST check
  > that the signature is valid.
- `rfc-4252` §8
  > All implementations SHOULD support password authentication.
- Note: RFC 4252 defines both methods. Others exist and are left out. RFC 4252 is the current SSH authentication standard; not obsoleted.

### units[0].learn.facts[3] ("fact-also") — ✅

Claim: Also does: SFTP, scp, port forwarding

- `microsoft-openssh-overview` §OpenSSH for Windows overview
  > sftp is the service that provides the Secure File Transfer Protocol, and runs over SSH
- `microsoft-openssh-overview` §OpenSSH for Windows overview
  > scp is a file copy utility that runs on SSH
- `openbsd-man-sftp` §DESCRIPTION
  > sftp is a file transfer program, similar to ftp(1), which performs all operations over
  > an encrypted ssh(1) transport.
- `nist-ir-7966` §3.2
  > File transfers. SSH is used as the foundation of the Secure Copy (scp) and Secure File
  > Transfer Protocol (SFTP) protocols.
- `rfc-4254` §7.2
  > When a connection comes to a port for which remote forwarding has been requested, a
  > channel is opened to forward the port to the other side. … string "forwarded-tcpip"
- Note: RFC 4254 defines the forwarding. The file tools are confirmed by Microsoft and NIST independently.

### units[0].learn.facts[4] ("fact-defined") — ✅

Claim: Defined in: RFC 4251 to 4254

- `rfc-4251` §1
  > It consists of three major components:
- `rfc-4252` §1
  > The SSH authentication protocol is a general-purpose user authentication protocol.
- `rfc-4253` §1
  > The SSH transport layer is a secure, low level transport protocol.
- `rfc-4254` §1
  > The SSH Connection Protocol has been designed to run on top of the SSH transport layer
  > and user authentication protocols ([SSH-TRANS] and [SSH-USERAUTH]).
- Note: Each of the four RFCs defines one part of SSH version 2. All four are updated by later RFCs and none is obsoleted. Those updates and RFC 4250, the assigned numbers, are left out.

### units[0].learn.facts[5] ("fact-tcp") — ✅

Claim: TCP connection: an agreed two-way path for data between two computers, opened by the TCP handshake of three short messages (SYN, SYN-ACK, ACK)

- `rfc-9293` §3.5
  > The "three-way handshake" is the procedure used to establish a connection.
- `rfc-9293` §3.5
  > In line 2 of Figure 6, TCP Peer A begins by sending a SYN segment indicating that it
  > will use sequence numbers starting with sequence number 100. In line 3, TCP Peer B sends
  > a SYN and acknowledges the SYN it received from TCP Peer A. … At line 4, TCP Peer A
  > responds with an empty segment containing an ACK for TCP Peer B's SYN;
- `rfc-9293` §2.2
  > Data flow is supported bidirectionally over TCP connections
- `rfc-9293` §4
  > A logical communication path identified by a pair of sockets.
- Note: RFC 9293 is the current TCP standard (STD 7) and defines the connection and its handshake. The path runs between programs on two computers, which the claim says more loosely.

### units[0].learn.facts[6] ("fact-rides") — ✅

Claim: SSH rides on: TCP; the server listens on port 22

- `rfc-4253` §4.1
  > When used over TCP/IP, the server normally listens for connections on port 22. This port
  > number has been registered with the IANA, and has been officially assigned for SSH.
- `rfc-4251` §1
  > The transport layer will typically be run over a TCP/IP connection, but might also be
  > used on top of any other reliable data stream.
- Note: RFC 4253 and RFC 4251 define this. Other transports are possible and left out.

### units[0].learn.facts[7] ("fact-choice") — ✅

Claim: Choosing methods: each side sends its list of what it can use, best first, as key exchange begins; both then take the first item on the client’s list that the server also has

- `rfc-4253` §7.1
  > Key exchange begins by each side sending the following packet: … byte SSH_MSG_KEXINIT
- `rfc-4253` §7.1
  > Each supported (allowed) algorithm MUST be listed in order of preference, from most to
  > least.
- `rfc-4253` §7.1
  > The chosen encryption algorithm to each direction MUST be the first algorithm on the
  > client's name-list that is also on the server's name-list.
- `rfc-4253` §4.2
  > Key exchange will begin immediately after sending this identifier.
- Note: RFC 4253 defines the rule. For the key exchange method there are extra conditions about the host key, which are left out. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].learn.facts[8] ("fact-algorithms") — ✅

Claim: In this example: key exchange sntrup761x25519-sha512 (X25519 with a post-quantum method), host key and login key ssh-ed25519, cipher chacha20-poly1305

- `rfc-9941` §1
  > This document specifies a hybrid construction using both sntrup761 and X25519, in the
  > intention that a hybrid would be secure if either algorithms is secure.
- `iana-ssh-parameters` §Key Exchange Method Names
  > sntrup761x25519-sha512 SHOULD
- `rfc-8709` §1
  > OpenSSH 6.5 [OpenSSH-6.5] introduced support for using Ed25519 for server and user
  > authentication and was then followed by other SSH implementations. … This document
  > describes the method implemented by OpenSSH and others and formalizes the use of the
  > name "ssh-ed25519".
- `rfc-4252` §7
  > Any public key algorithm may be offered for use in authentication.
- `iana-ssh-parameters` §Public Key Algorithm Names
  > ssh-ed25519 ssh-ed25519
- `iana-ssh-parameters` §Encryption Algorithm Names
  > AEAD_AES_256_GCM Section 6.2 chacha20-poly1305
- `cisco-ssh-configure` §Debug and Show Commands
  > Encryption
  > Algorithms:chacha20-poly1305@openssh.com,aes128-gcm@openssh.com,aes256-gcm@openssh.com,aes128-gcm,aes256-gcm,aes128-ctr,aes192-ctr,aes256-ctr
- Note: RFC 9941 defines the key exchange method, RFC 8709 the key type and RFC 4252 its use in a login. The cipher is confirmed by the live IANA registry and by Cisco. OpenSSH writes the cipher name with its own domain after it.

### units[0].learn.facts[9] ("fact-hostkey") — ✅

Claim: Host key: the server sends it in its key exchange reply and signs the exchange with it; your laptop checks it against its list of known servers (~/.ssh/known_hosts), and the first time asks you to check the key’s fingerprint; if the key later differs from the saved one, ssh warns you

- `rfc-4253` §8
  > and signature s on H with its private host key. S sends (K_S || f || s) to C.
- `rfc-4251` §4.1
  > The client has a local database that associates each host name (as typed by the user)
  > with the corresponding public host key.
- `rfc-4251` §4.1
  > compare against that key on all future connections to that host.
- `rfc-4251` §9.3.4
  > Server administrators are encouraged to make host key fingerprints available for
  > checking by some means whose security does not rely on the integrity of the actual host
  > keys.
- `rfc-4251` §9.3.4
  > If the public key of the server had been securely distributed to the client prior to
  > that session initiation, the key offered to the client by the attack device will not
  > match the key stored on the client. In that case, the user SHOULD be given a warning
  > that the offered host key does not match the host key cached on the client.
- `openbsd-man-ssh` §AUTHENTICATION
  > If a host's identification ever changes, ssh warns about this and disables password
  > authentication to prevent server spoofing or man-in-the-middle attacks
- `openbsd-man-ssh` §AUTHENTICATION
  > Host keys are stored in ~/.ssh/known_hosts in the user's home directory.
- `microsoft-openssh-get-started` §Connect to OpenSSH Server
  > The authenticity of host 'servername (10.00.00.001)' can't be established. ECDSA key
  > fingerprint is SHA256:(<a large string>).
- `microsoft-azure-ssh-quick` §SSH into your VM
  > If you're connecting to this VM for the first time, you'll be asked to verify the host's
  > fingerprint.
- `microsoft-azure-ssh-quick` §SSH into your VM
  > The VM is added to your ~/.ssh/known_hosts file, and you won't be asked to connect again
  > until either the public key on your Azure VM changes or the server name is removed from
  > ~/.ssh/known_hosts.
- `cisco-ssh-configure` §SSH Client Debug (Linux/macOS)
  > debug1: Host '10.82.139.71' is known and matches the RSA host key. … debug1: Found key
  > in /Users/ciscouser/.ssh/known_hosts:2
- Note: RFC 4253 defines the reply and the signature, and RFC 4251 the check of the host key.
- Note: That a first visit shows the fingerprint is on both Microsoft pages. The same OpenSSH manual page confirms it independently, in its part on verifying host keys, and RFC 4251 gives the reason.

### units[0].learn.facts[10] ("fact-newkeys") — ✅

Claim: Encryption starts: when both sides have sent NEWKEYS, at the end of the key exchange; from then on every message is encrypted and checked with the new keys

- `rfc-4253` §7.3
  > Key exchange ends by each side sending an SSH_MSG_NEWKEYS message. This message is sent
  > with the old keys and algorithms. All messages sent after this message MUST use the new
  > keys and algorithms.
- `rfc-4253` §6.3
  > An encryption algorithm and a key will be negotiated during the key exchange.
- `rfc-4253` §6.4
  > Data integrity is protected by including with each packet a MAC that is computed from a
  > shared secret, packet sequence number, and the contents of the packet.
- `rfc-4253` §6.4
  > After key exchange, the 'mac' for the selected MAC algorithm will be computed before
  > encryption
- `rfc-4253` §4.2
  > Key exchange will begin immediately after sending this identifier.
- Note: RFC 4253 defines the message and what changes with it. Each direction switches when its own side has sent it, which the claim rounds to both. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].learn.facts[11] ("fact-keylogin") — ✅

Claim: Key login: the laptop asks whether its public key is allowed, then sends a signature made with its private key over the session ID, and the server checks it; the server finds the allowed keys in ~/.ssh/authorized_keys, and the private key itself never crosses

- `rfc-4252` §7
  > the following message is provided for querying whether authentication using the
  > "publickey" method would be acceptable.
- `rfc-4252` §7
  > The value of 'signature' is a signature by the corresponding private key over the
  > following data, in the following order: … session identifier
- `rfc-4252` §7
  > When the server receives this message, it MUST check whether the supplied key is
  > acceptable for authentication, and if so, it MUST check whether the signature is
  > correct.
- `rfc-4253` §7.2
  > The exchange hash H from the first key exchange is additionally used as the session
  > identifier, which is a unique identifier for this connection. It is used by
  > authentication methods as a part of the data that is signed as a proof of possession of
  > a private key.
- `microsoft-azure-ssh-detailed` §SSH keys use and benefits
  > When you create an Azure VM by specifying the public key, Azure copies the public key
  > (in the .pub format) to the ~/.ssh/authorized_keys folder on the VM.
- `openbsd-man-sshd` §AUTHORIZED_KEYS FILE FORMAT
  > AuthorizedKeysFile specifies the files containing public keys for public key
  > authentication; if this option is not specified, the default is ~/.ssh/authorized_keys
  > and ~/.ssh/authorized_keys2.
- `microsoft-azure-ssh-detailed` §Overview of SSH and keys
  > The public key is placed on your VM. The private key remains on your local system.
- `openbsd-man-ssh-agent` §DESCRIPTION
  > Authentication passphrases and private keys never go over the network
- Note: RFC 4252 defines the login and RFC 4253 the session ID. The file is the OpenSSH default. The question before the signature is optional in the standard.

### units[0].learn.facts[12] ("fact-session") — ⚠️

Claim: Session: opened as a channel, which each side knows by a number, here 0 (one connection carries many channels at once); pty-req asks for a terminal (such as 80 by 24), then shell starts one; output comes back as CHANNEL_DATA

- `rfc-4254` §5
  > Channels are identified by numbers at each end.
- `rfc-4254` §5
  > All terminal sessions, forwarded connections, etc., are channels. Either side may open a
  > channel. Multiple channels are multiplexed into a single connection.
- `rfc-4254` §6.1
  > A session is started by sending the following message. … string "session"
- `rfc-4254` §6.2
  > A pseudo-terminal can be allocated for the session by sending the following message. …
  > string "pty-req"
- `rfc-4254` §6.2
  > terminal width, characters (e.g., 80) uint32 terminal height, rows (e.g., 24)
- `rfc-4254` §6.5
  > This message will request that the user's default shell (typically defined in
  > /etc/passwd in UNIX systems) be started at the other end.
- `rfc-4254` §6.6
  > Data transfer for a session is done using SSH_MSG_CHANNEL_DATA and
  > SSH_MSG_CHANNEL_EXTENDED_DATA packets and the window mechanism.
- Note: RFC 4254 defines the session channel, its requests and its data message; the rest of the fact matches it. RFC 4254 is the current SSH connection standard; not obsoleted.
- Note: What is wrong: the words "pty-req asks for a terminal (such as 80 by 24), then shell starts one" read as if the shell request starts a terminal. By §6.2 the terminal comes from pty-req, and by §6.5 the shell request starts the user's shell. Fixed when it says that the shell request starts a shell.

### units[0].learn.facts[13] ("fact-typing") — ⚠️

Claim: Typing: each key goes as you type, as one byte in its own small encrypted packet, and the server’s terminal echoes it back; a watcher can see only the size and timing of the packets

- `rfc-4253` §5.3
  > The minimum packet size is in the order of 28 bytes (depending on negotiated
  > algorithms). The increase is negligible for large packets, but very significant for
  > one-byte packets (telnet-type sessions).
- `rfc-4254` §8
  > ECHO Enable echoing.
- `rfc-4254` §6.2
  > The 'encoded terminal modes' are described in Section 8.
- `rfc-4251` §9.3.9
  > Passive monitoring of any protocol may give an attacker some information about the
  > session, the user, or protocol specific information that they would otherwise not be
  > able to garner.
- `openbsd-man-ssh-config` §DESCRIPTION
  > Specifies whether ssh(1) should try to obscure inter-keystroke timings from passive
  > observers of network traffic. If enabled, then for interactive sessions, ssh(1) will
  > send keystrokes at fixed intervals of a few tens of milliseconds and will send fake
  > keystroke packets for some time after typing ceases.
- `rfc-4253` §6.3
  > When encryption is in effect, the packet length, padding length, payload, and padding
  > fields of each packet MUST be encrypted with the given algorithm.
- Note: The first half holds: one byte for each ordinary key, echoed by the terminal on the server. RFC 4253 and RFC 4254 define the packet and the terminal modes.
- Note: What is wrong: the claim says a watcher can see "only" the size and timing of the packets. RFC 4253 §6.3 encrypts the fields of the SSH packet, not the TCP and IP headers around it, so a watcher also sees which two addresses are talking and on which port. That is so for every SSH session, and the lesson's own event log shows those addresses. A beginner would believe that SSH hides who is connected to whom. Fixed when it says that a watcher can't read what is typed, but can still see the size and timing of the packets, without "only".

### units[0].learn.facts[14] ("fact-messages") — ✅

Claim: Messages: KEXINIT; KEX_ECDH_INIT and KEX_ECDH_REPLY, which carry each side’s temporary public key; NEWKEYS; USERAUTH_REQUEST, USERAUTH_PK_OK and USERAUTH_SUCCESS; CHANNEL_OPEN, CHANNEL_OPEN_CONFIRMATION, CHANNEL_REQUEST and CHANNEL_DATA

- `rfc-4253` §7.1
  > Key exchange begins by each side sending the following packet: … byte SSH_MSG_KEXINIT
- `rfc-4253` §7.3
  > Key exchange ends by each side sending an SSH_MSG_NEWKEYS message. This message is sent
  > with the old keys and algorithms. All messages sent after this message MUST use the new
  > keys and algorithms.
- `rfc-9941` §3
  > The SSH_MSG_KEX_ECDH_INIT's value Q_C that holds the client's ephemeral public key
- `rfc-9941` §3
  > The SSH_MSG_KEX_ECDH_REPLY's value Q_S that holds the server's ephemeral public key
- `rfc-4252` §7
  > byte SSH_MSG_USERAUTH_REQUEST … byte SSH_MSG_USERAUTH_PK_OK
- `rfc-4252` §5.3
  > Authentication is complete when the server has responded with SSH_MSG_USERAUTH_SUCCESS.
- `rfc-4254` §5.1
  > The remote side then decides whether it can open the channel, and responds with either
  > SSH_MSG_CHANNEL_OPEN_CONFIRMATION or SSH_MSG_CHANNEL_OPEN_FAILURE.
- `rfc-4254` §6.2
  > byte SSH_MSG_CHANNEL_REQUEST uint32 recipient channel string "pty-req"
- `rfc-4254` §6.6
  > Data transfer for a session is done using SSH_MSG_CHANNEL_DATA and
  > SSH_MSG_CHANNEL_EXTENDED_DATA packets and the window mechanism.
- Note: The marked RFCs define these messages. The names are given without their common prefix. All are current.

### units[0].learn.facts[15] ("fact-name") — ✅

Claim: Stands for: Secure Shell

- `rfc-4251` §1
  > Secure Shell (SSH) is a protocol for secure remote login and other secure network
  > services over an insecure network.
- Note: RFC 4251 defines SSH and gives the full name. RFC 4251 is the current SSH architecture standard; not obsoleted.

### units[0].learn.facts[16] ("fact-purpose") — ✅

Claim: Purpose: secure remote login: a command line on another computer, over an encrypted connection that others on the way can’t read or change unnoticed

- `rfc-4251` §1
  > Secure Shell (SSH) is a protocol for secure remote login and other secure network
  > services over an insecure network.
- `rfc-4251` §1
  > The Transport Layer Protocol [SSH-TRANS] provides server authentication,
  > confidentiality, and integrity.
- `rfc-4254` §1
  > It provides interactive login sessions, remote execution of commands, forwarded TCP/IP
  > connections, and forwarded X11 connections.
- `nist-ir-7966` §3
  > Secure Shell (SSH) is a protocol for securely logging into a remote host and executing
  > commands on that host (e.g., administrative commands).
- Note: RFC 4251 and RFC 4254 define what SSH is for. Confidentiality and integrity are what the claim puts as not read and not changed unnoticed.

### units[0].learn.facts[17] ("fact-secret") — ✅

Claim: Shared secret: each side combines the other’s public key with its own private one and gets the same secret, which never crosses the network; the keys that encrypt the connection are made from it

- `rfc-4253` §8
  > The Diffie-Hellman (DH) key exchange provides a shared secret that cannot be determined
  > by either party alone. The key exchange is combined with a signature with the host key
  > to provide host authentication.
- `rfc-4253` §7.2
  > The key exchange produces two values: a shared secret K, and an exchange hash H.
  > Encryption and authentication keys are derived from these.
- `rfc-9941` §3
  > The key agreement is done by the X25519 Diffie-Hellman protocol as described in Section
  > 3 ("Key Exchange Methods") of [RFC8731] and by the key encapsulation method described in
  > [NTRUPrimePQCS].
- `rfc-7748` §6.1
  > Alice computes X25519(a, K_B) and Bob computes X25519(b, K_A).
- `rfc-7748` §6.1
  > Both now share K = X25519(a, X25519(b, 9)) = X25519(b, X25519(a, 9)) as a shared secret.
- Note: RFC 4253 defines the key exchange and the keys made from it, and RFC 9941 the method here. Said more loosely: the post-quantum half works by the server sending a wrapped secret, not by combining keys.

### units[0].learn.facts[18] ("fact-command") — ✅

Claim: The ssh command: ssh user@host connects and logs you in on the named computer

- `microsoft-openssh-get-started` §Connect to OpenSSH Server
  > ssh domain\username@servername
- `cisco-ssh-configure` §SSH Client Debug (Linux/macOS)
  > ssh -i ~/.ssh/cisco1024 -v ciscoadmin@10.82.139.71
- `openbsd-man-ssh` §DESCRIPTION
  > ssh connects and logs into the specified destination, which may be specified as either
  > [user@]hostname or a URI of the form
- Note: Three independent vendors agree. The user still has to prove who they are, which other parts of the lesson teach.

### units[0].learn.facts[19] ("fact-version") — ✅

Claim: Version line: one line of text that each side sends once the TCP connection is open: SSH-2.0, then the name and version of its software (here OpenSSH_9.9)

- `rfc-4253` §4.2
  > When the connection has been established, both sides MUST send an identification string.
  > This identification string MUST be … SSH-protoversion-softwareversion SP comments CR LF
- `cisco-ssh-configure` §SSH Client Debug (Linux/macOS)
  > debug1: Local version string SSH-2.0-OpenSSH_10.2 debug1: Remote protocol version 2.0,
  > remote software version Cisco-1.25
- `openbsd-man-ssh-config` §DESCRIPTION
  > The version keyword matches against the version string of ssh(1), for example
  > “OpenSSH_10.0”.
- Note: RFC 4253 defines the line. The 9.9 is example data. RFC 4253 is the current SSH transport layer standard; no later RFC obsoletes it, and none of its updates touches this.

### units[0].practice[0].options[0] (question "host-key-changed") — ✅

Claim: Someone could be pretending to be the server, so stop and check. | Feedback: Right. A changed host key is exactly what an attacker in the middle would look like. Check with whoever runs the server. | Right: yes

- `rfc-4251` §9.3.4
  > If the public key of the server had been securely distributed to the client prior to
  > that session initiation, the key offered to the client by the attack device will not
  > match the key stored on the client. In that case, the user SHOULD be given a warning
  > that the offered host key does not match the host key cached on the client.
- `rfc-4251` §9.3.4
  > Server administrators are encouraged to make host key fingerprints available for
  > checking
- `openbsd-man-ssh` §AUTHENTICATION
  > If a host's identification ever changes, ssh warns about this and disables password
  > authentication to prevent server spoofing or man-in-the-middle attacks
- Note: Two independent sources: an IETF standard and the OpenSSH manual. A change can also be innocent, which the answer allows for with its first words.

### units[0].practice[0].options[1] (question "host-key-changed") — ✅

Claim: Your password has expired. | Feedback: Not quite. The host key identifies the server; it has nothing to do with your password. | Right: no

- `rfc-4251` §4.1
  > The server host key is used during key exchange to verify that the client is really
  > talking to the correct server.
- `rfc-4252` §8
  > Password authentication uses the following packets.
- Note: RFC 4251 defines the host key and RFC 4252 the password login, as separate things.

### units[0].practice[0].options[2] (question "host-key-changed") — ✅

Claim: Nothing: it changes every time. | Feedback: Not quite. A host key stays the same from one visit to the next, and your laptop compares it each time. A change is worth a warning. | Right: no

- `rfc-4251` §4.1
  > save the key in a local database, and compare against that key on all future connections
  > to that host.
- `microsoft-azure-ssh-quick` §SSH into your VM
  > The VM is added to your ~/.ssh/known_hosts file, and you won't be asked to connect again
  > until either the public key on your Azure VM changes or the server name is removed from
  > ~/.ssh/known_hosts.
- Note: RFC 4251 defines this check. An administrator can replace a host key on purpose, which is left out.

### units[0].practice[1].options[0] (question "what-crosses") — ✅

Claim: Your private key. | Feedback: Not quite. The private key never leaves your laptop. | Right: no

- `rfc-4252` §7
  > This method works by sending a signature created with a private key of the user. The
  > server MUST check that the key is a valid authenticator for the user, and MUST check
  > that the signature is valid.
- `microsoft-azure-ssh-detailed` §Overview of SSH and keys
  > The public key is placed on your VM. The private key remains on your local system.
- Note: RFC 4252 defines the login: a signature is sent, not the key.

### units[0].practice[1].options[1] (question "what-crosses") — ✅

Claim: A signature made with your private key. | Feedback: Yes. The server checks it with your public key. No secret is sent. | Right: yes

- `rfc-4252` §7
  > This method works by sending a signature created with a private key of the user. The
  > server MUST check that the key is a valid authenticator for the user, and MUST check
  > that the signature is valid.
- `rfc-4252` §7
  > string public key to be used for authentication string signature
- `openbsd-man-ssh-agent` §DESCRIPTION
  > Authentication passphrases and private keys never go over the network
- Note: RFC 4252 defines the login. The public key is sent too, but it is no secret.

### units[0].practice[1].options[2] (question "what-crosses") — ✅

Claim: Your password, encrypted. | Feedback: Not quite. With a key, no password is sent at all. | Right: no

- `rfc-4252` §7
  > This method works by sending a signature created with a private key of the user. The
  > server MUST check that the key is a valid authenticator for the user, and MUST check
  > that the signature is valid.
- `rfc-4252` §8
  > Note that even though the cleartext password is transmitted in the packet, the entire
  > packet is encrypted by the transport layer.
- Note: RFC 4252 defines the two methods separately. A server that asks for both is a rarer case and is left out. RFC 4252 is the current SSH authentication standard; not obsoleted.

## Traced, example and unbacked parts

- title (unbacked): ✅
- units[0].name (unbacked): ✅
- backing (the lesson's subtitle and summary) (traced): ✅
- units[0].backing (the unit's full name and purpose) (traced): ✅
- units[0].scene.backing (the scene) (traced): ✅
- units[0].overview.hookBacking (the Overview hook) (traced): ✅
- units[0].overview.backing (the Overview description) (traced): ✅
- units[0].overview.facts[0] (Overview fact "Used for") (traced): ✅
- units[0].overview.facts[1] (Overview fact "Port") (traced): ✅
- units[0].overview.facts[2] (Overview fact "Checks the server by") (traced): ✅
- units[0].overview.facts[3] (Overview fact "Logs you in with") (traced): ✅
- units[0].overview.facts[4] (Overview fact "This example") (example): ✅
- units[0].steps[0] (step "version-exchange") (traced): ✅
- units[0].steps[0].facts[0] (step "version-exchange", fact "To") (example): ✅
- units[0].steps[0].facts[1] (step "version-exchange", fact "Port") (traced): ✅
- units[0].steps[0].facts[2] (step "version-exchange", fact "Both send") (traced): ✅
- units[0].steps[0].facts[3] (step "version-exchange", fact "Encrypted?") (traced): ✅
- units[0].steps[0].events[0] (event "m1") (traced): ✅
- units[0].steps[0].events[1] (event "m2") (traced): ✅
- units[0].steps[0].events[2] (event "m3") (traced): ✅
- units[0].steps[0].events[3] (event "m4") (traced): ✅
- units[0].steps[0].events[4] (event "m5") (traced): ✅
- units[0].steps[0].events[5] (event "agreed-1") (traced): ✅
- units[0].steps[1] (step "algorithm-negotiation") (traced): ✅
- units[0].steps[1].facts[0] (step "algorithm-negotiation", fact "Sent by") (traced): ✅
- units[0].steps[1].facts[1] (step "algorithm-negotiation", fact "Key exchange") (traced): ✅
- units[0].steps[1].facts[2] (step "algorithm-negotiation", fact "Host key") (traced): ✅
- units[0].steps[1].facts[3] (step "algorithm-negotiation", fact "Cipher") (traced): ✅
- units[0].steps[1].events[0] (event "m6") (traced): ✅
- units[0].steps[1].events[1] (event "m7") (traced): ✅
- units[0].steps[1].events[2] (event "agreed-2") (traced): ✅
- units[0].steps[1].events[3] (event "agreed-3") (traced): ✅
- units[0].steps[2] (step "key-exchange-and-host-key-check") (traced): ✅
- units[0].steps[2].facts[0] (step "key-exchange-and-host-key-check", fact "Shared secret") (traced): ✅
- units[0].steps[2].facts[1] (step "key-exchange-and-host-key-check", fact "Host key") (traced): ✅
- units[0].steps[2].facts[2] (step "key-exchange-and-host-key-check", fact "Checked against") (traced): ✅
- units[0].steps[2].facts[3] (step "key-exchange-and-host-key-check", fact "Then") (traced): ✅
- units[0].steps[2].events[0] (event "m8") (traced): ✅
- units[0].steps[2].events[1] (event "m9") (traced): ✅
- units[0].steps[2].events[2] (event "agreed-4") (traced): ✅
- units[0].steps[2].events[3] (event "m10") (traced): ✅
- units[0].steps[2].events[4] (event "m11") (traced): ✅
- units[0].steps[3] (step "public-key-authentication") (traced): ✅
- units[0].steps[3].facts[0] (step "public-key-authentication", fact "User") (example): ✅
- units[0].steps[3].facts[1] (step "public-key-authentication", fact "Key") (traced): ✅
- units[0].steps[3].facts[2] (step "public-key-authentication", fact "Server checks") (traced): ✅
- units[0].steps[3].facts[3] (step "public-key-authentication", fact "Secret sent") (traced): ✅
- units[0].steps[3].events[0] (event "m12") (traced): ✅
- units[0].steps[3].events[1] (event "m13") (traced): ✅
- units[0].steps[3].events[2] (event "m14") (traced): ✅
- units[0].steps[3].events[3] (event "m15") (traced): ✅
- units[0].steps[3].events[4] (event "agreed-5") (traced): ✅
- units[0].steps[4] (step "channel-open") (traced): ✅
- units[0].steps[4].facts[0] (step "channel-open", fact "Channel") (traced): ✅
- units[0].steps[4].facts[1] (step "channel-open", fact "Requests") (traced): ✅
- units[0].steps[4].facts[2] (step "channel-open", fact "One connection") (traced): ✅
- units[0].steps[4].facts[3] (step "channel-open", fact "Prompt") (example): ✅
- units[0].steps[4].events[0] (event "m16") (traced): ✅
- units[0].steps[4].events[1] (event "m17") (traced): ✅
- units[0].steps[4].events[2] (event "m18") (traced): ✅
- units[0].steps[4].events[3] (event "m19") (traced): ✅
- units[0].steps[4].events[4] (event "agreed-6") (traced): ✅
- units[0].steps[5] (step "interactive-session") (traced): ⚠️ What is wrong: the last sentence of the narrative repeats the fault of "fact-typing": a watcher also sees the addresses and ports of the two computers, so its "only" would leave a beginner believing that SSH hides who is connected to whom.
- units[0].steps[5].facts[0] (step "interactive-session", fact "You type") (example): ✅
- units[0].steps[5].facts[1] (step "interactive-session", fact "Each key") (traced): ✅
- units[0].steps[5].facts[2] (step "interactive-session", fact "Output") (example): ✅
- units[0].steps[5].facts[3] (step "interactive-session", fact "A watcher sees") (traced): ⚠️ What is wrong: it repeats the fault of "fact-typing": a watcher also sees the addresses and ports of the two computers, so its "only" would leave a beginner believing that SSH hides who is connected to whom.
- units[0].steps[5].events[0] (event "m20") (traced): ✅
- units[0].steps[5].events[1] (event "m21") (traced): ✅
- units[0].steps[5].events[2] (event "m22") (traced): ✅
- units[0].steps[5].events[3] (event "m23") (traced): ✅
- units[0].steps[5].events[4] (event "m24") (traced): ✅
- units[0].steps[5].events[5] (event "m25") (traced): ✅
- units[0].practice[0].prompt (question "host-key-changed") (unbacked): ✅
- units[0].practice[1].prompt (question "what-crosses") (unbacked): ✅

## Sources

All checked on 2026-12-25.

- `baeldung-ssh-intro`: live, a signed post updated April 24, 2026; read in the browser because the site refused a command-line read. The registry has it as a community source, which is right.
- `cisco-ssh-configure`: live, updated July 30, 2026.
- `cloudflare-ssh`: live; read in the browser because the site refused a command-line read.
- `iana-ports`: the live registry, last updated 2026-12-24.
- `iana-ssh-parameters`: the live registry, last updated 2026-12-24.
- `microsoft-azure-ssh-detailed`: live, with no notice that it is retired or archived.
- `microsoft-azure-ssh-quick`: live, with no notice that it is retired or archived.
- `microsoft-hdinsight-ssh-tunnel`: live, with no notice that it is retired or archived.
- `microsoft-openssh-get-started`: live, with no notice that it is retired or archived.
- `microsoft-openssh-keys`: live, with no notice that it is retired or archived.
- `microsoft-openssh-overview`: live, with no notice that it is retired or archived.
- `microsoft-openssh-server-config`: live, with no notice that it is retired or archived.
- `nist-ir-7966`: the NIST page for it shows the final version, with no notice that it is withdrawn or superseded.
- `nist-sp800-123`: the NIST page for it shows the final version, with no notice that it is withdrawn or superseded.
- `openbsd-man-sftp`: live, the current manual page on the project's own site.
- `openbsd-man-ssh`: live, the current manual page on the project's own site.
- `openbsd-man-ssh-agent`: live, the current manual page on the project's own site.
- `openbsd-man-ssh-config`: live, the current manual page on the project's own site.
- `openbsd-man-sshd`: live, the current manual page on the project's own site.
- `openbsd-man-sshd-config`: live, the current manual page on the project's own site.
- `rfc-10042`: the RFC Editor lists it as not obsoleted and not updated.
- `rfc-4251`: the RFC Editor lists it as not obsoleted; updated by RFC 8308 and RFC 9141. I read what those change (algorithms, extension messages and links), and no claim here is affected.
- `rfc-4252`: the RFC Editor lists it as not obsoleted; updated by RFC 8308 and RFC 8332. I read what those change (algorithms, extension messages and links), and no claim here is affected.
- `rfc-4253`: the RFC Editor lists it as not obsoleted; updated by RFC 6668, 8268, 8308, 8332, 8709, 8758 and 9142. I read what those change (algorithms, extension messages and links), and no claim here is affected.
- `rfc-4254`: the RFC Editor lists it as not obsoleted; updated by RFC 8308. I read what those change (algorithms, extension messages and links), and no claim here is affected.
- `rfc-4256`: the RFC Editor lists it as not obsoleted and not updated.
- `rfc-5647`: the RFC Editor lists it as not obsoleted and not updated.
- `rfc-7748`: the RFC Editor lists it as not obsoleted and not updated.
- `rfc-8709`: the RFC Editor lists it as not obsoleted and not updated.
- `rfc-9293`: the RFC Editor lists it as not obsoleted and not updated.
- `rfc-9941`: the RFC Editor lists it as not obsoleted and not updated.
- `rfc-9987`: the RFC Editor lists it as not obsoleted and not updated.

## Limit overrides

None.
