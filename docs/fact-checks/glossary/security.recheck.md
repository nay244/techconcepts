```json fact-check
{
  "slug": "glossary/security",
  "base": "2a8afe7332f6433c81ea99af9a2dd0fa6808ddadfc409910500a3f7b12dae78a",
  "hash": "f46791c8de146eebe592164a0d13aa9ee37e4c2b3a334b735123aeb0d1ed894a",
  "checked": "2026-12-25",
  "checker": "claude-opus-5-6",
  "verdicts": {
    "entry \"cipher-suite\": names": "✅",
    "entry \"cipher-suite\": statement \"cipher-suite-1\"": "✅",
    "entry \"cipher-suite\": statement \"cipher-suite-2\"": "✅",
    "entry \"cipher-suite\": statement \"cipher-suite-3\"": "✅",
    "entry \"cipher-suite\": lessons": "✅",
    "entry \"key-pair\": names": "✅",
    "entry \"key-pair\": statement \"key-pair-1\"": "✅",
    "entry \"key-pair\": statement \"key-pair-2\"": "✅",
    "entry \"key-pair\": statement \"key-pair-3\"": "✅",
    "entry \"key-pair\": lessons": "✅"
  },
  "sources": [
    { "id": "microsoft-azure-ssh-detailed", "current": true, "checked": "2026-12-25" },
    { "id": "microsoft-openssh-keys", "current": true, "checked": "2026-12-25" },
    { "id": "nist-sp800-52r2", "current": true, "checked": "2026-12-25" },
    { "id": "nist-sp800-77r1", "current": true, "checked": "2026-12-25" },
    { "id": "openbsd-man-ssh", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-4252", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-4949", "current": true, "checked": "2026-12-25" },
    { "id": "rfc-9846", "current": true, "checked": "2026-12-25" }
  ],
  "quotes": {
    "checked": "2026-12-25",
    "count": 18,
    "digest": "ce8925e52e2c6b4b70f69f6578f0d4fad245cd55e3099aa84e8a6242455e269f",
    "files": {
      "rfc-9846": "b1bee06a814f92ca4677c85b97519be53869b2bf8edc79ade955fb51c0402b17",
      "nist-sp800-52r2": "aecbcc03e9f6e5dee33f58ea47241bec7aebd4a60ea8f37065ca9058f57abed0",
      "rfc-4949": "32d1e3837ae5a7d2e99a63f43c6fea3dd350ffc6ac55b3aaadad250546ad7f87",
      "microsoft-openssh-keys": "ffe6aff14b8afe4ba6ffabe2e52ed10b33f905f3a15b44e6bfef1a5923bfcbfd",
      "nist-sp800-77r1": "2343fd37c8cf23a8bfb594b481a867298f4177adf3146228bd365d2b9affe30e",
      "microsoft-azure-ssh-detailed": "fa012a3a18624c9d269ea30a1f7d8c1537643cf10a6654bc21cb8515c640f5f0",
      "rfc-4252": "a36b882cf77b107335d49921b5e955b4ba78e253205dfbce5096ebc0e78bdf14",
      "openbsd-man-ssh": "7de32a83d18e1ca02e48f7bc23d9915ecd77a14b7ac19fcd367c67dd214008a3"
    }
  }
}
```

# Re-check: glossary/security

Ten items judged: ten pass.

## Items

### entry "cipher-suite": names — ✅

- Note: the one name shown, Cipher suite, is the term all three of the entry's statements use for the thing, and RFC 9846 and NIST SP 800-52r2 both use it for the same thing.

### entry "cipher-suite": statement "cipher-suite-1" — ✅

A cipher suite is a named set of cryptographic algorithms that a TLS connection uses to protect its data.

- `rfc-9846` §B.4
  > A cipher suite defines the pair of the AEAD algorithm and hash
  > algorithm to be used with HKDF.  Cipher suite names follow the naming
  > convention:
- `nist-sp800-52r2` §2.1
  > The negotiated set of
  > cryptographic algorithms is called the cipher suite.
- `nist-sp800-52r2` §3.3
  > A cipher suite
  > specifies a collection of algorithms for key exchange (in TLS 1.2 and earlier only)
- Note: RFC 9846 is the current document that defines TLS 1.3, and its B.4 defines the TLS 1.3 cipher suites, their name structure and their values. NIST SP 800-52r2 states the claim independently.
- Note: the claim leaves out that some algorithms a TLS 1.3 connection uses, such as the key exchange, are agreed outside the suite. It does not say the suite covers them all.
- Note: RFC 9846 is not obsoleted or updated. NIST SP 800-52r2 is the final version in force.

### entry "cipher-suite": statement "cipher-suite-2" — ✅

In the handshake the client lists the suites it supports and the server picks one.

- `rfc-9846` §4.2.2
  > cipher_suites:  A list of the symmetric cipher options supported by
  > the client, specifically the record protection algorithm
- `rfc-9846` §4.2.3
  > cipher_suite:  The single cipher suite selected by the server from
  > the ClientHello.cipher_suites list.
- `nist-sp800-52r2` §3.3
  > The cipher suite negotiation
  > occurs during the TLS handshake protocol. The client presents cipher suites that it supports to
  > the server, and the server selects one of them to secure the session data.
- Note: RFC 9846 defines the ClientHello and ServerHello messages and these two fields.
- Note: the claim leaves out the failure case, where the two sides share no suite and the connection stops.
- Note: RFC 9846 is not obsoleted or updated, and none of its errata change these two fields.

### entry "cipher-suite": statement "cipher-suite-3" — ✅

In TLS 1.3 a suite names an encryption method and a hash, as in TLS_AES_128_GCM_SHA256; older versions’ suites also named the key exchange.

- `rfc-9846` §B.4
  > A cipher suite defines the pair of the AEAD algorithm and hash
  > algorithm to be used with HKDF.
- `rfc-9846` §1.3
  > The cipher suite concept has been changed to
  > separate the authentication and key exchange mechanisms from the
  > record protection algorithm (including secret key length) and a
  > hash to be used with both the key derivation function and
  > handshake message authentication code (MAC).
- `nist-sp800-52r2` §3.3
  > A cipher suite
  > specifies a collection of algorithms for key exchange (in TLS 1.2 and earlier only)
- `nist-sp800-52r2` §3.3.1
  > Cipher suites are defined differently in TLS 1.3. These cipher suites do not specify the key
  > exchange algorithm and have the form:
  > TLS_AEAD_HASH
  > For example, the cipher suite TLS_AES_128_GCM_SHA256 uses AES-128 in Galois Counter
  > Mode for confidentiality and message authentication and uses SHA-256 for the PRF.
- Note: RFC 9846 defines the TLS 1.3 suite's two parts and lists TLS_AES_128_GCM_SHA256 among its values. NIST SP 800-52r2 §3.3.1 states both halves independently, and gives the older name form with the key exchange in it.
- Note: "an encryption method" is a plainer word for an algorithm that also protects integrity, and the claim leaves out that older suites usually named the authentication method too.
- Note: RFC 9846 is not obsoleted or updated. NIST SP 800-52r2 is the final version in force.

### entry "cipher-suite": lessons — ✅

- Note: `what-is-tls` `term-suite` names the same thing in the same sense. Its idea line is plainer than the definition (it does not mention the hash) and its example is the definition's own. Nothing in it contradicts the definition.

### entry "key-pair": names — ✅

- Note: the one name shown, Key pair, is the term the first statement defines. RFC 4949 has an entry under that name, and Microsoft's page and NIST SP 800-77r1 use it for the same thing.

### entry "key-pair": statement "key-pair-1" — ✅

A key pair is a public key and a private key made together; the private key cannot be worked out from the public one.

- `rfc-4949` §4
  > A set of mathematically related keys -- a public key and a
  > private key -- that are used for asymmetric cryptography and are
  > generated in a way that makes it computationally infeasible to
  > derive the private key from knowledge of the public key.
- `microsoft-openssh-keys` §Key pairs
  > SSH public key authentication uses asymmetric cryptographic algorithms to generate two key files—one private and the other public.
  > … The public key is what is placed on the SSH server and can be shared without compromising the private key.
- `nist-sp800-77r1` §2.3.4
  > It uses two separate keys: a public
  > key and a private key.
  > … These keys are often referred to as public/private key pairs.
- Note: RFC 4949 states the whole claim. Microsoft's page confirms it independently: the two keys are generated together, and handing out the public one does not give away the private one, which is the second half in other words. NIST SP 800-77r1 supports only the first half, that the pair is a public and a private key.
- Note: "cannot be worked out" is looser than RFC 4949, which says that no feasible amount of computing does it. For a beginner that is the ordinary case.
- Note: RFC 4949 is not obsoleted or updated, and its one erratum concerns another entry.

### entry "key-pair": statement "key-pair-2" — ✅

The owner keeps the private key secret and may share the public key freely.

- `rfc-4949` §4
  > A key pair's owner discloses the public key to other
  > system entities so they can use the key to
  > … The matching private key is kept secret by
  > the owner
- `microsoft-azure-ssh-detailed` §Overview of SSH and keys
  > Your public key can be shared with anyone, but only you (or your local security infrastructure) should have access to your private key.
- Note: two independent publishers each state both halves.
- Note: the claim leaves out that an organization's own infrastructure may hold the private key for its user.
- Note: RFC 4949 is not obsoleted or updated, and the Azure page is live.

### entry "key-pair": statement "key-pair-3" — ✅

In SSH the server keeps a user’s public key, and the user signs in by proving they hold the private key.

- `rfc-4252` §7
  > With this method, the possession of a private key serves as
  > authentication.  This method works by sending a signature created
  > with a private key of the user.  The server MUST check that the key
  > is a valid authenticator for the user, and MUST check that the
  > signature is valid.
- `microsoft-azure-ssh-detailed` §Overview of SSH and keys
  > When you use an SSH client to connect to your VM (which has the public key), the remote VM tests the client to make sure it has the correct private key. If the client has the private key, it's granted access to the VM.
- `openbsd-man-ssh` §AUTHENTICATION
  > The server knows the
  > public key, and only the user knows the private key.
  > … The client proves that it has access to the
  > private key and the server checks that the corresponding public key is
  > authorized to accept the account.
- Note: RFC 4252 defines SSH user authentication, and its section 7 defines the public key method. That the server stores the user's public key is stated by the Microsoft and OpenSSH pages, two independent sources.
- Note: the claim describes sign-in with a key pair. It leaves out SSH's other methods, such as a password, and sign-in with a certificate. In an entry about key pairs a beginner reads it that way.
- Note: RFC 4252 is not obsoleted. RFC 8308 and RFC 8332 update it, adding extension negotiation and newer RSA signature algorithms, and neither changes this. Its errata do not touch section 7.

### entry "key-pair": lessons — ✅

- Note: `what-is-ssh` `term-keypair` names the same thing in the same sense, placed in SSH: the private key stays with its owner and the public one goes on the server. That agrees with all three statements.

## Sources

All checked on 2026-12-25.

- `microsoft-azure-ssh-detailed`: live on Microsoft Learn, for a current product, with no archived or retired notice.
- `microsoft-openssh-keys`: live on Microsoft Learn, for current Windows Server and Windows, last updated in April 2026.
- `nist-sp800-52r2`: NIST's page lists it as final, not withdrawn and not superseded. A planning note of 2026-11-19 says it will be revised, to align with RFC 9846 among other things. No revision has replaced it, so it is still current.
- `nist-sp800-77r1`: NIST's page lists it as final, not withdrawn and not superseded.
- `openbsd-man-ssh`: live, the OpenSSH project's own manual page for the current release.
- `rfc-4252`: Proposed Standard, not obsoleted, updated by RFC 8308 and RFC 8332, both looked at.
- `rfc-4949`: Informational, not obsoleted, not updated.
- `rfc-9846`: Proposed Standard, July 2026, not obsoleted, not updated. It obsoletes RFC 8446 and RFC 5246.
