---
id: openid-connect
title: OpenID Connect — ID Token audience, nonce, and UserInfo
tags: [oidc, oauth, identity, jwt]
kind: protocol
status: active
updated: 2026-12-13
when_to_use: Confirming who signed in from an OpenID Connect ID Token, instead of sending that token to an API or using OAuth without an identity layer
---

## Summary

**OpenID Connect Core 1.0** is the identity layer on OAuth 2.0. An OpenID Provider returns an **ID Token**, a signed JWT about the authentication, and usually an access token. The ID Token's audience is the client. The access token is what the client sends to the UserInfo endpoint and to resource servers. OAuth 2.1 ([`oauth-2-1`](../practices/oauth-2-1.md)) is the grant rules underneath; it does not replace this spec, and removing the implicit access-token response does not remove `id_token`. Sending the ID Token to an API as if it were the access token is the common miss ([`openid-connect-id-token-audience`](../failure-modes/openid-connect-id-token-audience.md)).

## Notes

- **ID Token.** Core section 2 requires `iss`, `sub`, `aud`, `exp`, and `iat`. `aud` must contain this client's `client_id`. It may be a string or an array. `exp` is when the relying party must stop accepting the token as proof of authentication. The spec says that time is not the lifetime of the session. `sub` is the stable subject at that issuer, at most 255 ASCII characters, and it is not a display name. ID Tokens must be signed. `alg` of `none` is forbidden unless the response type returns no ID Token from the authorization endpoint and the client registered that algorithm. The code-flow validation steps say the client must reject a token whose `iss` is not the expected issuer, whose `aud` does not include this client, or that names an extra audience the client does not trust.
- **Nonce and access tokens.** If the authentication request sent `nonce`, the ID Token must carry the same value and the client must check it. UserInfo is a protected resource: the client presents the **access token**, not the ID Token. The overview's step after the token response is a UserInfo request with that access token. When `at_hash` is present, the client may use it to check the access token. A MAC algorithm such as HS256 uses the client secret as the key, and the spec says that case is unspecified if `aud` has more than one value.
- **What this is not.** OpenID 2.0 is an older XML protocol. The foundation's overview says Connect uses JSON Web Tokens and TLS instead. SAML remains a separate XML federation protocol. OAuth 2.1 still treats the access token as opaque and says an access token is not an identity. Hosted or self-hosted providers that speak this protocol include Keycloak ([`keycloak`](../practices/keycloak.md)), Auth0 ([`auth0`](../practices/auth0.md)), and Clerk ([`clerk`](../practices/clerk.md)). An OpenAPI document can name the security scheme; it does not define these claims ([`openapi`](../practices/openapi.md)).

## Sources

- [How OpenID Connect works](https://openid.net/connect/) — accessed 2026-12-13
- [OpenID Connect Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html) — accessed 2026-12-13
