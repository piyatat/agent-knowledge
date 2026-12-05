---
id: openapi
title: OpenAPI 3.1 — a JSON Schema 2020-12 description of an HTTP API
kind: protocol
tags: [openapi, http, api, schema]
status: active
updated: 2026-12-05
when_to_use: Reading or writing an OpenAPI document so a client matches the API’s schemas and security schemes
---

## Summary

**OpenAPI** is the specification for describing an HTTP API in one JSON or YAML document plus the documents it references. The current 3.1 patch is 3.1.2, dated 19 September 2025. Its Schema Object is a superset of JSON Schema draft 2020-12, so `null` is a type and `format` does not validate by default. OpenAPI 3.0 is a different dialect: `type` is a single string, and `nullable` is how a value may be null. The word `nullable` does not appear in 3.1.2. This is a spec, not a hosted product. Use it when an agent must call or generate an HTTP API from a description. OAuth 2.1 ([`oauth-2-1`](../practices/oauth-2-1.md)) is the grant rules; an OpenAPI document can still name older grants.

## Notes

- **Document.** An OpenAPI Description must contain at least one of `paths`, `components`, or `webhooks`. `webhooks` describes requests the API provider may send without a prior call. `callbacks` are tied to an operation. A Responses Object needs at least one status code. The spec text is `links.docs`. The OpenAPI Initiative site is `links.home` (`www.openapis.org` redirected there on 2026-12-05).
- **3.1 schemas.** Data types follow JSON Schema 2020-12: `null`, `boolean`, `object`, `array`, `number`, `string`, and `integer`. `format` is a non-validating annotation unless an implementation chooses to enforce it. A keyword such as `pattern` does not imply `type: string`; other JSON types pass that keyword. `type` has to say which types are allowed. `integer` is a convenience: JSON has no integer type, and both `1` and `1.0` count as integers. A Schema Object may be the boolean `true` (any instance) or `false` (no instance). `jsonSchemaDialect` sets the default `$schema` for Schema Objects in the document. If it is omitted, the OAS dialect id is the default.
- **3.0 is not a subset.** OpenAPI 3.0.4 bases types on JSON Schema draft Wright-00 and says `type` must be a string. Arrays of types are not supported. `nullable: true` allows null only when `type` is set in the same schema, and it defaults to false. Extra JSON Schema keywords that 3.0 does not list are unsupported. A 3.0 document fed to a 3.1 tool, or the reverse, will not keep null and `type` meaning the same thing. Details: [`openapi-31-null-and-oauth-flow`](../failure-modes/openapi-31-null-and-oauth-flow.md).
- **References.** A Reference Object’s `$ref` is a URI. `summary` and `description` may override the target. Any other property on a Reference Object is ignored. The spec says that rule is different from a Schema Object that contains `$ref`.
- **Security schemes.** 3.1.2 still lists HTTP auth, an API key in a header, cookie, or query parameter, mutual TLS, OpenID Connect, and the OAuth 2.0 flows from RFC 6749: implicit, password, client credentials, and authorization code. The spec says that, as of 2020, the implicit flow is being deprecated by the OAuth security best current practice, and it recommends authorization code with PKCE. OAuth 2.1 ([`oauth-2-1`](../practices/oauth-2-1.md)) drops implicit and password. A scheme named in the document is not proof that the server still implements it.
- **What this is not.** CloudEvents ([`cloudevents`](../practices/cloudevents.md)) is an event envelope. Standard Webhooks ([`standard-webhooks`](../practices/standard-webhooks.md)) is a signature scheme for webhooks. Neither replaces an OpenAPI document. An OpenAPI description does not authenticate the caller by itself.

## Sources

- [OpenAPI Specification 3.1.2](https://spec.openapis.org/oas/v3.1.2.html) — accessed 2026-12-05
- [OpenAPI Specification 3.0.4](https://spec.openapis.org/oas/v3.0.4.html) — accessed 2026-12-05
- [OpenAPI Initiative](https://openapis.org/) — accessed 2026-12-05
