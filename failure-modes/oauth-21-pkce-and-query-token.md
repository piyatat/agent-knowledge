---
id: oauth-21-pkce-and-query-token
title: An OAuth 2.1 code grant failed PKCE, or a query token was ignored
kind: knowledge
tags: [oauth, oidc, auth, pkce]
status: active
updated: 2026-12-05
when_to_use: An authorization-code login failed after a redirect or token request, a bearer token in a URL was ignored, or a refresh token stopped working
---

## Summary

OAuth 2.1 draft 17 rejects the implicit and password grants, requires `S256` PKCE except for one confidential-client case, and tells resource servers to ignore an access token in a query string. A client that omits `redirect_uri` on the token request fails against a server that still requires the OAuth 2.0 parameter. Refresh-token rotation can strand a client that never received the new token ([`oauth-2-1`](../practices/oauth-2-1.md)).

## Notes

- **PKCE is the default, and `plain` is not a method.** The authorization request must include `code_challenge`, and the token request must include `code_verifier`, unless the client is confidential and the authorization server is satisfied that this request uses the OpenID Connect `nonce` correctly. oauth.net’s shorter list does not mention that exception. `plain` is removed. `S256` is the only transformation in the draft. A code grant that worked against an older server without PKCE fails against a server that enforces this draft for that client. There is no version flag. The server decides from the client’s registration.
- **The token is not in the URL.** Clients must not send the access token as a query parameter. A resource server that follows the draft ignores it, so a call that looks authenticated returns as if no token was sent. `response_type=token` is omitted. `response_type=id_token` is still an OpenID Connect response and is not an access token. The client must not parse the access token.
- **Redirects are exact, and the token request dropped `redirect_uri`.** A pattern or a trailing-slash difference does not match. On a bad redirect the server must not redirect the browser. A 2.1-only client does not send `redirect_uri` when it redeems the code. A server that still expects that parameter, the common OAuth 2.0 behavior when a redirect was sent on the authorize request, rejects the client. A server that supports both must still accept and check `redirect_uri` for clients it knows are 2.0.
- **A reused public-client refresh token is the wrong shape.** The difference list says a public client’s refresh token must be sender-constrained or one-time use. Rotation invalidates the previous token. If the network drops the refresh response, the client has only the dead token and has to send the user through the code grant again. Sender-constrained refresh tokens are the draft’s way to avoid that. Refresh tokens go to the authorization server only. A confidential client’s static secret inside a shipped native app is not a secret: the draft says servers must not require a shared-secret client authentication for native apps.

## Sources

- [draft-ietf-oauth-v2-1-17](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1/) — accessed 2026-12-05
- [OAuth 2.1](https://oauth.net/2.1/) — accessed 2026-12-05
- [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) — accessed 2026-12-05
