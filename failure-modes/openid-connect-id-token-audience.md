---
id: openid-connect-id-token-audience
title: An API was called with an ID Token, or nonce and aud were not checked
tags: [oidc, oauth, jwt, audience]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: An API accepted an ID Token, a client skipped nonce, or the aud claim was the wrong client
---

## Summary

OpenID Connect ([`openid-connect`](../practices/openid-connect.md)) gives the client an ID Token so it can tell who authenticated. That token is not the credential for someone else's API. Core's validation steps reject a token that fails `iss`, `aud`, `exp`, or `nonce`.

## Notes

- **Wrong bearer.** The UserInfo endpoint returns claims when the client presents the access token. The ID Token's `aud` must contain this client's `client_id`. A resource server that is not that client is not the audience. Accepting the ID Token there trusts a token that was minted for the sign-in client. OAuth 2.1 already says an access token is not an identity ([`oauth-2-1`](../practices/oauth-2-1.md)); the reverse mistake is treating the identity token as the access token.
- **Audience shape.** `aud` may be one string or an array. The client must reject the token if its own `client_id` is missing, and also if any extra audience is not trusted. When `azp` is present, the client should check that it is this client's id. A MAC signature (HS256 and the longer HS variants) uses the client secret, and Core says that behavior is unspecified when `aud` has several values.
- **Nonce and expiry.** If the request included `nonce`, the ID Token must contain the same value. Skipping that check accepts a token from another login. `exp` is when this authentication proof stops being acceptable. The spec says that is not the session lifetime, so a still-valid cookie does not mean a still-valid ID Token, and the reverse is also true. `alg` of `none` is not a normal ID Token. The code flow may rely on the token endpoint's TLS for issuer checks only for tokens received on that direct connection; every other ID Token still needs its signature checked with the issuer's keys.
- **Where it shows up.** A library that "decodes the JWT" and reads `sub` without the Core checks will accept a token from a different issuer or client. Keycloak ([`keycloak`](../practices/keycloak.md)) and hosted providers still speak this spec; their dashboard does not replace the audience check.

## Sources

- [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html) — accessed 2026-12-13
- [How OpenID Connect works](https://openid.net/connect/) — accessed 2026-12-13
