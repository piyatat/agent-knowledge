---
id: ag-ui-vs-a2ui
title: AG-UI vs A2UI vs MCP Apps
tags: [ag-ui, a2ui, ux, glossary]
kind: protocol
status: active
updated: 2026-12-09
when_to_use: Choosing AG-UI 1.0 for the agent-to-UI event stream, A2UI 1.0 for catalog widgets, or MCP Apps for a sandboxed tool iframe
---

## Summary

**AG-UI** is the event stream between an agent backend and a user-facing app. The 1.0 spec groups events into eight families and says a producer only has to emit the run lifecycle; a consumer must accept every family. **A2UI** v1.0 is the current declarative widget protocol: the agent sends JSON, and a client-owned catalog draws native components. **MCP Apps** is a host iframe for a tool server's HTML. They can be combined. A2UI can ride AG-UI, and a host that supports MCP Apps can put an A2UI surface inside an MCP App, or run generated HTML as an MCP App next to native components.

## Notes

- AG-UI does not replace MCP (agent to tools) or A2A (agent to agent). The introduction still lists those as the other two layers. Transports in the 1.0 spec include HTTP with server-sent events and HTTP with Protobuf. The events page counts thirty-one event types across runs and steps, text, tool calls, reasoning, state, activity, subagents, and raw or custom passthrough. An event the UI does not use is still well-formed.
- A2UI v1.0 (status Current, last updated 8 June 2026) replaced v0.9, including v0.9.1, as the specification to implement. Agent-to-renderer messages are still `createSurface`, `updateComponents`, `updateDataModel`, and `deleteSurface`, now under an `agent_to_renderer` envelope. The MIME type is `application/a2ui+json`. A catalog that omits `protocolVersion` still defaults to `"0.9"`.
- v1.0 is not a field-for-field rename of v0.9. Bindings use `@path` and `@call`. Component envelope keys use `@catalogId`, `@accessibility`, `@metadata`, and `@checks`. A blanket replacement of `"path"` with `"@path"` is wrong: child-list templates and the `updateDataModel` path stay unprefixed, and a literal `@` in data is written by doubling it. `theme` is gone. `createSurface` can carry the first components and data. Catalogs may mix on one surface when they share a spec version; if neither the component nor the surface names a catalog, the renderer does not draw that component. There is no fallback to catalogs advertised only in capabilities.
- Bidirectional calls are `callRendererFunction` and `callAgentFunction`, with `allowedCallers` and `requiresUserActivation` on the catalog function. `updateDataModel` requires `value`; JSON `null` deletes that path. `surfaceId` must be unique for the renderer session. Agents may only request components in the negotiated catalog.
- Use MCP Apps when the MCP server owns a sandboxed form or chart inside a host. Use A2UI when the product frontend should render native components from a catalog. Use AG-UI when chat, approvals, and state need one ordered event stream across agent frameworks.

## Sources

- [AG-UI overview](https://docs.ag-ui.com/introduction) — accessed 2026-12-09
- [AG-UI 1.0 specification](https://docs.ag-ui.com/spec/1.0/index) — accessed 2026-12-09
- [AG-UI 1.0 event streams](https://docs.ag-ui.com/spec/1.0/events) — accessed 2026-12-09
- [A2UI home](https://a2ui.org/) — accessed 2026-12-09
- [A2UI v1.0 specification](https://a2ui.org/specification/v1.0-a2ui/) — accessed 2026-12-09
- [A2UI v0.9 to v1.0 evolution guide](https://a2ui.org/specification/v1.0-evolution-guide/) — accessed 2026-12-09
