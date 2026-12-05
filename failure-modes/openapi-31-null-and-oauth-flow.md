---
id: openapi-31-null-and-oauth-flow
title: An OpenAPI 3.1 schema ignored nullable, or the named OAuth flow is gone
kind: knowledge
tags: [openapi, schema, oauth, api]
status: active
updated: 2026-12-05
when_to_use: A client rejected null for a field marked nullable, a format accepted the wrong JSON type, or an OpenAPI OAuth flow failed
---

## Summary

OpenAPI 3.1.2 does not define `nullable`. A 3.0 schema that says `nullable: true` does not allow JSON `null` under 3.1 unless `type` includes `null`. `format` does not reject other JSON types. The security scheme can still name the implicit or password grant, which OAuth 2.1 does not implement ([`openapi`](../practices/openapi.md), [`oauth-2-1`](../practices/oauth-2-1.md)).

## Notes

- **`nullable` is a 3.0 keyword.** OpenAPI 3.0.4 says `type` must be a single string and that several types in an array are not allowed. `nullable: true` allows null and the named type, and only when `type` is set on that same schema. It defaults to false. The 3.1.2 text never uses the word. 3.1 types come from JSON Schema 2020-12 and include `null`. A field that may be a string or null is a `type` that lists both. Leaving `nullable: true` on a 3.1 schema does not add null.
- **`format` and `type` are separate.** In 3.1, `format` is an annotation by default. Implementations may ignore it. Keywords and formats also do not imply `type`: `pattern` and `date-time` apply to strings, and any other JSON type is valid for that keyword. A number can pass a string format when `type` is omitted. `integer` does not make `1` and `1.0` different. Both are integers in this model.
- **Reference Object fields disappear.** On a Reference Object, properties other than `$ref`, `summary`, and `description` are ignored. Putting `type`, `nullable`, or a required list next to `$ref` on a Reference Object does not change the target. `summary` and `description` override the target when that target allows those fields. A Schema Object that itself contains `$ref` follows a different rule. The spec calls out that difference.
- **The document can be empty of operations and still be valid.** 3.1.2 requires at least one of `paths`, `components`, or `webhooks`. A file that only has `openapi` and `info` does not qualify. A Responses Object still needs at least one status code. Tools that import “the whole API” from a components-only file will see schemas and no operations.
- **OAuth flow names are historical.** The 3.1.2 Security Scheme Object still lists implicit, password, client credentials, and authorization code, citing RFC 6749. It also says the implicit flow was already on the way out in 2020 and recommends authorization code with PKCE. OAuth 2.1 ([`oauth-21-pkce-and-query-token`](../failure-modes/oauth-21-pkce-and-query-token.md)) does not define implicit or password. Implementing the flow the document names can fail against a server that only accepts 2.1. An API key scheme may put the key in the query string. OAuth 2.1 tells resource servers to ignore an access token that arrives that way. An API key and an access token are different objects, but a client that copies the API-key query style onto a bearer token will have the token dropped.

## Sources

- [OpenAPI Specification 3.1.2](https://spec.openapis.org/oas/v3.1.2.html) — accessed 2026-12-05
- [OpenAPI Specification 3.0.4](https://spec.openapis.org/oas/v3.0.4.html) — accessed 2026-12-05
- [draft-ietf-oauth-v2-1-17](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-v2-1/) — accessed 2026-12-05
