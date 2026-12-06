---
id: a2a-extensions
title: A2A extensions — Agent Card URI, A2A-Extensions header
tags: [a2a, extensions, discovery, security]
status: active
updated: 2026-12-06
when_to_use: Declaring or opting into an A2A extension (new RPC methods, profiles, or metadata) without forking core types
---

## Summary

A2A extensions add data, profiles, RPC methods, or extra task states. Agents list `AgentExtension` objects on the Agent Card. Clients **opt in per request** with the `A2A-Extensions` HTTP header (comma-separated URIs). Inactive by default so unaware clients still work.

## Notes

- Declaration: `capabilities.extensions[]` with `uri`, optional `description`, `required`, `params`. Official identifiers use `https://a2a-protocol.org/extensions/{name}/v1`. The governance page says those URIs are identifiers and that HTTP access is not expected. The extensions topic page also says the specification document should be hosted at the URI. Treat the URI as an identifier unless a document is actually there. Official repos under `a2aproject` are `ext-{name}`. Experimental repos are `experimental-ext-{name}` and can be created only with an A2A maintainer sponsor. The specification page still says the latest release is 1.0.0.
- Kinds on the topic page: data-only (for example a GDPR blurb); profile (narrow allowed parts or metadata substates); method extensions (new RPCs, for example `tasks/search`); state-machine extras. Limitations still forbid adding or removing core fields and adding new enum values. Put extra meaning in `metadata`.
- `required: true` means the client must activate the extension and comply. Do not mark a data-only extension required. If the client does not declare a required extension, the agent must return `ExtensionSupportRequiredError` (JSON-RPC `-32008`, gRPC `FAILED_PRECONDITION`, HTTP 400).
- Activation: request header `A2A-Extensions: https://example.com/ext/foo/v1`. Agent ignores unknown URIs; response **SHOULD** echo successfully activated URIs. Breaking spec changes **MUST** get a new URI; do not silently fall back to another version.
- Security: validate all extension fields as untrusted. New methods MUST use the same auth as core RPCs. Clients activate listed dependencies themselves. Samples (timestamp, traceability, AGP, secure-passport) are illustrations, not a default feature set.

## Sources

- [A2A Extensions](https://a2a-protocol.org/latest/topics/extensions/) — accessed 2026-12-06
- [Extension and Protocol Binding Governance](https://a2a-protocol.org/latest/topics/extension-and-binding-governance/) — accessed 2026-12-06
- [A2A Protocol specification](https://a2a-protocol.org/latest/specification/) — accessed 2026-12-06
