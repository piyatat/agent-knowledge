---
id: json-schema
title: JSON Schema 2020-12 — dialects, extra properties, and tuple keywords
tags: [json-schema, validation, openapi, dialect]
kind: protocol
status: active
updated: 2026-12-13
when_to_use: Checking a JSON value against a schema, where the current dialect is 2020-12 and extra properties pass unless the schema forbids them
---

## Summary

**JSON Schema** 2020-12 is the current dialect for describing which JSON values are valid. The specification is split into Core and Validation. An empty object, or the boolean `true`, accepts any JSON; `false` accepts nothing. A schema should set `$schema` to a specific dialect URI. The old Draft 4 value that meant "latest" is deprecated. OpenAPI 3.1 ([`openapi`](../practices/openapi.md)) uses this dialect inside its Schema Object. The usual miss is a schema that looks closed and is not ([`json-schema-dialect-and-extra-properties`](../failure-modes/json-schema-dialect-and-extra-properties.md)).

## Notes

- **Dialect.** The specification page names 2020-12 as current and 2019-09 as the previous release. The basics guide says `$schema` is how a reader tells those drafts apart, and that real schemas should include it even though it is not required. Draft 4 treated `http://json-schema.org/schema#` as "latest"; that use is deprecated, and a specific version URI is required. An embedded schema may declare a different `$schema` from its parent. A validator that does not support that dialect has to switch modes or fail, rather than quietly applying the parent dialect.
- **Objects.** Listing a name under `properties` does not make it required, and does not reject other names. Extra properties are allowed unless `additionalProperties` is `false` or another schema. `additionalProperties` only sees properties declared in the same subschema, so a sibling `allOf` branch can reject a field the outer schema just added. `unevaluatedProperties` (since 2019-09) counts properties that any subschema already accepted. In Draft 4 the identifier keyword is `id`, not `$id`, and `required` must list at least one name.
- **2020-12 keyword moves.** The 2020-12 release notes replace the array form of `items` plus `additionalItems` with `prefixItems` and `items`. A tuple is `prefixItems`; `items` now means what `additionalItems` used to mean. `$recursiveRef` and `$recursiveAnchor` became `$dynamicRef` and `$dynamicAnchor`. In the default meta-schema, `format` is an annotation, not an assertion. A second vocabulary, format-assertion, is what makes `format` reject values. OpenAPI 3.1 documents the same default ([`openapi`](../practices/openapi.md)).
- **What this is not.** It does not describe HTTP operations, security schemes, or webhooks. That is OpenAPI. It does not by itself check an ID Token or an OAuth grant ([`openid-connect`](../practices/openid-connect.md), [`oauth-2-1`](../practices/oauth-2-1.md)). MCP tool input schemas are JSON Schema, but the tool protocol is separate ([`a2a-vs-mcp`](../glossary/a2a-vs-mcp.md)).

## Sources

- [JSON Schema specification](https://json-schema.org/specification) — accessed 2026-12-13
- [JSON Schema basics](https://json-schema.org/understanding-json-schema/basics) — accessed 2026-12-13
- [JSON Schema objects](https://json-schema.org/understanding-json-schema/reference/object) — accessed 2026-12-13
- [JSON Schema 2020-12 release notes](https://json-schema.org/draft/2020-12/release-notes) — accessed 2026-12-13
