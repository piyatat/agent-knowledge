---
id: docker-mcp-toolkit
title: Docker MCP Toolkit — containerized MCP gateway
kind: tool
tags: [docker, mcp, gateway, security]
status: active
updated: 2026-12-15
when_to_use: Running catalog MCP servers in Docker containers through one gateway, where Dynamic MCP can add servers during the chat, instead of pinning each server in the client
---

## Summary

**Docker MCP Toolkit** installs MCP servers from the Docker MCP Catalog as containers and exposes them through one local **MCP Gateway**. The toolkit and CLI pages describe Desktop **4.62+**. The profiles page is Early Access and requires Desktop **4.63+**. Clients such as Claude, Cursor, VS Code, and Zed connect to a profile instead of each installing the server. That local gateway is separate from invite-only **MCP Gateway** under Docker AI Governance.

## Notes

- **Access.** Docker Desktop. The `docker mcp` CLI pages say those commands are in Desktop **4.62+** and also cover headless use of that CLI. The gateway page says Docker Engine without Desktop needs the gateway binary installed as a CLI plugin before `docker mcp` works. Connect a listed client in the Clients tab, or point any stdio client at `docker mcp gateway run --profile <profile-id>`. Omit `--profile` and the CLI uses the default profile. `docker mcp client connect vscode --profile <id>` writes a project `.vscode/mcp.json` (user-specific; do not commit it).
- **Catalog and profiles.** Docker documents **300+** catalog servers. The catalog page splits them: Docker builds and signs local servers (SBOM included), and remote servers such as GitHub, Notion, and Linear run on the provider, often with OAuth. Partner tools named there include New Relic, Stripe, and Grafana. The FAQ still says selected GitHub and HashiCorp servers are built by Docker after a best-effort review, not an exhaustive one. The Dynamic MCP security list says every catalog server is built and signed by Docker, which is broader than the catalog page. `docker mcp gateway run --verify-signatures` checks attestations at runtime. A profile is a named set of servers. Omit `--profile` and Docker uses the profile named `default`, or an empty configuration if that profile does not exist. `docker mcp profile push <profile> <oci>` shares it; credentials are **not** in the artifact. Custom catalogs are OCI refs. `docker mcp gateway run --catalog <oci>` limits Dynamic MCP search to that catalog.
- **Auth.** OAuth for servers such as GitHub, Notion, and Linear is started from the server’s Configuration tab; revoke it from the OAuth tab or `docker mcp oauth revoke`. Since Desktop **4.43**, secrets live in the Desktop VM (`docker mcp secret ls` / `rm`). **OAuth credentials are shared across every profile** — a second account means revoke and authorize again.
- **Limits.** Each tool container is capped at **1 CPU** and **2 GB**. Host filesystem access is off until you grant a mount for that server. The gateway blocks tool traffic that contains secrets. Dynamic MCP is experimental and **on by default** ([`docker-mcp-dynamic-tools`](../failure-modes/docker-mcp-dynamic-tools.md)).
- **Alternatives.** Pin one server yourself when you do not want Desktop in the path ([`playwright-mcp`](../practices/playwright-mcp.md), [`github-mcp-server`](../practices/github-mcp-server.md)). Use the official registry for discovery without Docker images ([`mcp-official-registry`](../practices/mcp-official-registry.md)).
- **Caveats.** `docker mcp` in these pages needs Docker Desktop **4.62+** (the CLI page also covers headless use of that Desktop CLI). Removing a server does not delete its stored credentials. A client connected to the gateway can gain catalog servers during the chat unless dynamic tools are disabled.

## Sources

- [Get Docker](https://docs.docker.com/get-docker/) — accessed 2026-12-15
- [Docker MCP Catalog and Toolkit](https://docs.docker.com/ai/mcp-catalog-and-toolkit/) — accessed 2026-12-15
- [Docker MCP Toolkit](https://docs.docker.com/ai/mcp-catalog-and-toolkit/toolkit/) — accessed 2026-12-15
- [Docker MCP Catalog](https://docs.docker.com/ai/mcp-catalog-and-toolkit/catalog/) — accessed 2026-12-15
- [Use MCP Toolkit from the CLI](https://docs.docker.com/ai/mcp-catalog-and-toolkit/cli/) — accessed 2026-12-15
- [MCP Profiles](https://docs.docker.com/ai/mcp-catalog-and-toolkit/profiles/) — accessed 2026-12-15
- [MCP Gateway](https://docs.docker.com/ai/mcp-catalog-and-toolkit/mcp-gateway) — accessed 2026-12-15
- [MCP Toolkit FAQs](https://docs.docker.com/ai/mcp-catalog-and-toolkit/faqs/) — accessed 2026-12-15
- [Dynamic MCP](https://docs.docker.com/ai/mcp-catalog-and-toolkit/dynamic-mcp/) — accessed 2026-12-15
