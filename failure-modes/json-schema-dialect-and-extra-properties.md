---
id: json-schema-dialect-and-extra-properties
title: A JSON Schema accepted extra fields, or a 2020-12 keyword was ignored
tags: [json-schema, validation, dialect, openapi]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A JSON value passed a schema that was meant to reject it, or a 2020-12 keyword was ignored by an older validator
---

## Summary

A schema written for JSON Schema ([`json-schema`](../practices/json-schema.md)) often fails in one of two ways: the dialect in force is not 2020-12, or the schema never actually closed the object. Both look like a successful validation.

## Notes

- **Missing `$schema`.** The basics guide says a schema should declare its dialect and that the keyword is not required. Without it, the validator's default applies. Draft 4's "latest" URI is deprecated. A 2020-12 keyword such as `prefixItems` or `$dynamicRef` is an unknown keyword to a draft-07 implementation, and unknown keywords do not reject the instance. The 2020-12 release notes also say an embedded schema may name a different `$schema` than its parent, so one document can change dialect mid-way.
- **Tuple syntax.** Through 2019-09, a tuple was an array in `items`, and `additionalItems` constrained the rest. In 2020-12 those roles are `prefixItems` and `items`. A schema that still puts an array in `items` is not saying the same thing to a 2020-12 validator. OpenAPI 3.0 and 3.1 already diverge on `type` and `nullable` ([`openapi-31-null-and-oauth-flow`](../failure-modes/openapi-31-null-and-oauth-flow.md)); the tuple keywords are a separate break inside JSON Schema itself.
- **Extra properties.** The object reference says additional properties are allowed by default, and that named properties are not required unless `required` lists them. `additionalProperties: false` does not see properties declared in another `allOf` branch. A field added by the outer schema then fails the inner closed schema, or the reverse: the author expected a closed object and omitted `additionalProperties`, so unknown names pass. `unevaluatedProperties` is the keyword that counts properties evaluated by subschemas. It exists from 2019-09, not in draft-07.
- **`format`.** The 2020-12 release notes put format-annotation in the default meta-schema. `format` records an annotation and does not reject a value unless the format-assertion vocabulary is in use. OpenAPI 3.1 documents the same default ([`openapi`](../practices/openapi.md)).

## Sources

- [JSON Schema basics](https://json-schema.org/understanding-json-schema/basics) — accessed 2026-12-13
- [JSON Schema objects](https://json-schema.org/understanding-json-schema/reference/object) — accessed 2026-12-13
- [JSON Schema 2020-12 release notes](https://json-schema.org/draft/2020-12/release-notes) — accessed 2026-12-13
- [JSON Schema specification](https://json-schema.org/specification) — accessed 2026-12-13
