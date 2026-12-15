---
id: arize-phoenix
title: Phoenix — self-hosted OpenTelemetry traces and evals
kind: tool
tags: [phoenix, observability, otel, evals]
status: active
updated: 2026-12-15
when_to_use: Tracing an agent on a Phoenix server you run, where loopback leaves authentication off and the MCP execute tool is on by default
---

## Summary

**Arize Phoenix** is a self-hosted app for traces, datasets, experiments, prompts, and evals. PyPI lists `arize-phoenix` **23.0.0** (11 December 2026), Python **3.11** up to but not including **3.16**, Elastic License 2.0. UI and OTLP HTTP listen on port **6006**; OTLP gRPC on **4317**. The built-in MCP server at `/mcp` is on by default, including an `execute` tool ([`arize-phoenix-mcp-code-mode`](../failure-modes/arize-phoenix-mcp-code-mode.md)). Arize AX is the managed product with the same OpenInference instrumentation. Phoenix is the collector you operate, not Langfuse Cloud or Braintrust ([`langfuse`](../practices/langfuse.md), [`braintrust`](../practices/braintrust.md)).

## Notes

- **Access.** The get-started page covers `phoenix serve`, the Docker image `arizephoenix/phoenix`, and Kubernetes/Helm. Self-hosting is described as free of license fees and feature gates, with traces staying on your infrastructure. Clients use `PHOENIX_COLLECTOR_ENDPOINT` for traces and `PHOENIX_ENDPOINT` for the API, `px` CLI, and MCP (the API base falls back to the collector URL).
- **Auth.** If `PHOENIX_ENABLE_AUTH` is unset, auth follows the bind. `PHOENIX_HOST` defaults to `127.0.0.1` and auth stays off there. Any other address, including `0.0.0.0` or `::`, turns auth on. The configuration page says the Docker image and the Helm chart set `PHOENIX_HOST` to `::`, so authentication follows that non-loopback bind unless `PHOENIX_ENABLE_AUTH` is set. Exporters then need `PHOENIX_API_KEY` unless that variable is false. `phoenix serve --host` is removed. The initial admin account is `admin@localhost` with password `admin`, and that password must be changed before it can open a session. Browser sign-out does not end CLI or MCP OAuth sessions. An API key cannot mint another key.
- **Secrets and outbound calls.** `PHOENIX_SECRET` is optional. Without it, tokens are signed with a key in the database, and a copy of that database can decrypt saved credentials. Setting or changing the secret makes saved credentials unreadable. `PHOENIX_ALLOW_EXTERNAL_RESOURCES` defaults to true: the server may load Google Fonts, send telemetry, and download the WebAssembly sandbox runtime. Set it to false on an air-gapped host. Built-in model prices still refresh from GitHub unless `PHOENIX_DISABLE_MODEL_COST_AUTO_UPDATE=true`.
- **MCP.** `/mcp` is mounted by default (`PHOENIX_ENABLE_MCP_SERVER`, default true) from Phoenix 19.0.0. Code mode is also default on (`PHOENIX_ENABLE_MCP_CODE_MODE`). The MCP page lists seven tools: `search`, `tags`, `list_tools`, `get_schema`, `execute`, `load_skill`, and `load_skill_reference`. `execute` runs Python in Monty. SQL helpers on that surface are read-only. `executeGraphqlMutation` runs when the deployment can write. Clients omit a credential when authentication is off. Details: [`arize-phoenix-mcp-code-mode`](../failure-modes/arize-phoenix-mcp-code-mode.md). PXI is the in-product assistant. `px setup` uses the npm package `@arizeai/phoenix-cli`.
- **Version 23.** The 23.0.0 release (11 December 2026) marks online project evals as the breaking change. The configuration page's project-evaluator settings default to 50 concurrent evaluations per replica and keep finished evaluation records for 604800 seconds. Those records are not the annotations. Nothing in that table starts an evaluator by itself.
- **Alternatives.** Langfuse when you want that product’s cloud or its own self-host ([`langfuse`](../practices/langfuse.md)). Braintrust when experiments should run on Braintrust’s hosted store ([`braintrust`](../practices/braintrust.md)). A raw OTLP collector when you only need spans ([`agent-observability-otel`](../practices/agent-observability-otel.md)).
- **Caveats.** Pin the image tag for anything shared. Elastic License 2.0 is not the same grant as Apache-2.0; read `LICENSE` before redistributing. A pathless `PHOENIX_COLLECTOR_ENDPOINT` makes Python `register()` export over gRPC on port 4317; a deployment that only publishes HTTP needs `protocol="http/protobuf"`.

## Sources

- [Start Phoenix](https://arize.com/docs/phoenix/get-started) — accessed 2026-12-15
- [Server configuration](https://arize.com/docs/phoenix/self-hosting/configuration) — accessed 2026-12-15
- [MCP Server](https://arize.com/docs/phoenix/integrations/mcp) — accessed 2026-12-15
- [Authentication by default (Phoenix 21)](https://arize.com/docs/phoenix/release-notes/11-2026/11-02-2026-authentication-by-default-and-decision-annotations) — accessed 2026-12-15
- [arize-phoenix 23.0.0](https://github.com/Arize-ai/phoenix/releases/tag/arize-phoenix-v23.0.0) — accessed 2026-12-15
- [arize-phoenix on PyPI](https://pypi.org/project/arize-phoenix/) — accessed 2026-12-15
- [Arize Phoenix](https://arize.com/phoenix/) — accessed 2026-12-15
