---
id: mcp-official-registry
title: Official MCP Registry — publish and discover server metadata
kind: service
tags: [mcp, discovery, supply-chain, registry]
status: active
updated: 2026-12-12
when_to_use: Publishing or discovering a public MCP server's install metadata
---

## Summary

The **official MCP Registry** (`https://registry.modelcontextprotocol.io`, the site titled Official MCP Registry) is a **preview** metadata index for **public** MCP servers: reverse-DNS name, `server.json` install hints, and a REST API. It does not host package bytes and it does not certify the code ([`mcp-registry-admission`](../practices/mcp-registry-admission.md)). Host apps should read a **downstream aggregator** that implements the same OpenAPI, not this origin as their runtime catalog.

## Notes

- **Access:** read `GET /v0.1/servers` with no auth (`search`, `version=latest` or an exact version, `updated_since`, cursor pagination). `search` must be at least **three** characters or the API returns **422**. Results are ordered by name, then by **version string as text** (`1.10.0` sorts before `1.2.0`) — do not treat the first row as latest unless you passed `version=latest`. Production base URL above; staging is `https://staging.registry.modelcontextprotocol.io`.
- **Publish:** the CLI is `mcp-publisher` (the Homebrew formula uses that name). `login` then `publish` from the project that holds `server.json`. The quickstart's schema date is **2025-12-11**. `description` is limited to **100** characters. An npm package must be public first and must set `mcpName` to the same name as `server.json`. A remote-only server can omit `packages` and list `remotes` instead. `login github` (the device flow) grants only `io.github.<user>/*`. It cannot publish `io.github.<org>/*`: GitHub App user tokens do not return org membership, so the registry sees no orgs. An org namespace still requires you to be an **Owner**, proved with GitHub Actions OIDC or a personal access token (classic `read:org`, or a fine-grained token with Organization Members read-only, which sees only the org it was created for). A token that cannot read the role still reaches the personal namespace, and org publishing stays silently unavailable. Domain names (`com.example/server`) use DNS or HTTP auth. DNS TXT records go on the **apex** (`example.com`), not `_mcp-auth.example.com` or `_mcp-registry.example.com`. Remove a retired apex TXT when you rotate keys. HTTP auth is a file at `https://example.com/.well-known/mcp-registry-auth`. The registry fetches it itself: it must be `200` with no redirect, at most 4096 bytes, within 10 seconds, from a public address. A browser fetch can succeed while a WAF, geo rule, or IPv6-only address makes login fail. Ed25519 keygen needs OpenSSL 3 (macOS LibreSSL cannot `genpkey` Ed25519); the ECDSA P-384 path works on LibreSSL.
- **What you may list:** public npm/PyPI/Docker (or other supported package types) or a **public** remote URL. Private networks and private package registries are out of scope. Forking the registry for self-host is unsupported; implement the OpenAPI on your own service if you need a private catalog.
- **Remotes:** `remotes[].type` is `streamable-http` (preferred) or deprecated `sse`. Namespace auth does **not** check that you control `remotes[].url`. Several names may share one URL. Consumers key off **name + version**, not the URL. Headers and `{variables}` in the URL are declared in `server.json` (`isSecret` for tokens).
- **CI:** GitHub Actions can publish with OIDC (no extra secret), a PAT (`read:org` for org namespaces), or `MCP_PRIVATE_KEY` for DNS. An org registry token can **overwrite every server** in that namespace. Store it as an environment secret with branch and reviewer rules. The official workflow verifies the `mcp-publisher` tarball with the Sigstore bundle from the release.
- **Limits:** preview — breaking changes and **data resets** can happen before GA. The registry does not scan package contents; npm/PyPI/Docker and aggregators do. Maintainers can take listings down.
- **Alternatives:** a curated private catalog or an aggregator marketplace. Pin the package digest yourself after intake ([`mcp-server-trust-failures`](../failure-modes/mcp-server-trust-failures.md)).
- **Caveats:** a listing is a pointer. `npx`/`uvx` of a floating tag is a different artifact than the version string in the registry.

## Sources

- [Official MCP Registry](https://registry.modelcontextprotocol.io/) — accessed 2026-12-08
- [The MCP Registry](https://modelcontextprotocol.io/registry/about) — accessed 2026-12-12
- [How to authenticate when publishing](https://modelcontextprotocol.io/registry/authentication) — accessed 2026-12-12
- [Quickstart: publish a server](https://modelcontextprotocol.io/registry/quickstart) — accessed 2026-12-12
- [Publishing remote servers](https://modelcontextprotocol.io/registry/remote-servers) — accessed 2026-11-14
- [Automate publishing with GitHub Actions](https://modelcontextprotocol.io/registry/github-actions) — accessed 2026-11-14
- [Official MCP Registry API](https://github.com/modelcontextprotocol/registry/blob/main/docs/reference/api/official-registry-api.md) — accessed 2026-11-14
