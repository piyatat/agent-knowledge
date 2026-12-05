---
id: oauth-2-1
title: OAuth 2.1 — PKCE, exact redirects, and no implicit grant
kind: protocol
tags: [oauth, oidc, auth, pkce]
status: active
updated: 2026-12-05
when_to_use: Choosing an OAuth grant for an app or MCP client, or checking whether a token request still matches OAuth 2.1
---

## Summary

**OAuth 2.1** is an Internet-Draft that folds the authorization-code grant, PKCE, native-app rules, browser-app rules, and the OAuth security best current practice into one document. Draft 17 (`draft-ietf-oauth-v2-1-17`, 31 October 2026) is not an RFC. It would obsolete RFC 6749 and RFC 6750 if approved. It drops the implicit grant and the resource-owner password grant, requires PKCE with `S256` for the code grant except one confidential-client case, and forbids bearer tokens in a query string. OpenID Connect’s `response_type=id_token` is a different artifact and is still defined. Use this when an agent is wiring sign-in. Clerk ([`clerk`](../practices/clerk.md)), Auth0 ([`auth0`](../practices/auth0.md)), WorkOS ([`workos`](../practices/workos.md)), and Stytch ([`stytch`](../practices/stytch.md)) are hosted products that sit on these rules.

## Notes

- **Status.** There is no protocol field that says “2.1”. An authorization server can accept 2.0 and 2.1 clients at the same time and decides which rules apply from that client’s registration. A 2.0 client that skips PKCE, uses a redirect pattern, or uses the implicit or password grant will not work against a server that enforces this draft for that client. The oauth.net summary says PKCE is required for every authorization-code client. The draft still allows one exception, below. Plan against the draft.
- **PKCE.** Clients must send `code_challenge` and `code_verifier`, and the server must enforce them, unless the client is confidential and the server has reasonable assurance that this request uses the OpenID Connect `nonce` properly. Even then, PKCE is still recommended. `plain` is prohibited. `S256` is the only method the draft defines, because it does not put the verifier on the authorization request. The challenge or the nonce must be specific to that transaction.
- **Grants that are gone.** `response_type=token` is not defined. The password grant is not defined. Browser-based apps must use the authorization code grant. Removing `response_type=token` does not remove `response_type=id_token`. An access token is not an identity. The client must treat the access token as opaque.
- **Redirects and the token request.** Redirect URIs are compared as exact strings. A redirect must be an absolute URI with no fragment. If the redirect is missing or does not match, the server must not send the browser there. The 2.1 token request for an authorization code no longer includes `redirect_uri`. A server that still supports 2.0 clients must accept that parameter and enforce the old rule for those clients. A client that follows only 2.1 and omits `redirect_uri` fails against a server that still requires it ([`oauth-21-pkce-and-query-token`](../failure-modes/oauth-21-pkce-and-query-token.md)).
- **Bearer tokens and refresh tokens.** Clients must not put an access token in a URI query parameter, and resource servers must ignore a token that arrives that way. The two allowed presentations are the `Authorization: Bearer` header and, only when the draft’s conditions hold, the request body. When the server cannot authenticate the client, it should issue sender-constrained refresh tokens or rotate them. Rotation invalidates the previous refresh token. If the refresh response is lost, the client can be left holding only the invalidated token and must start a new grant. Sender-constrained refresh tokens avoid that. The draft’s difference list says refresh tokens for public clients must be sender-constrained or one-time use. Refresh tokens are for the authorization server only, never for the resource server.
- **What this is not.** OpenID Connect Core is the identity layer on top of OAuth. This draft does not replace it. RFC 9700 is the published security BCP that the difference list cites. Hosted sign-in products ([`clerk`](../practices/clerk.md), [`auth0`](../practices/auth0.md), [`workos`](../practices/workos.md), [`stytch`](../practices/stytch.md), [`better-auth`](../practices/better-auth.md)) choose which of these rules their tenants enforce. An OpenAPI document ([`openapi`](../practices/openapi.md)) can still name the implicit and password flows. A 2.1 server does not implement them.

## Sources

- [draft-ietf-oauth-v2-1-17](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1/) — accessed 2026-12-05
- [OAuth 2.1](https://oauth.net/2.1/) — accessed 2026-12-05
- [RFC 9700](https://www.rfc-editor.org/rfc/rfc9700) — accessed 2026-12-05
