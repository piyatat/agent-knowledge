---
id: openbao-dev-server
title: An agent used an OpenBao dev server and the root token it printed
tags: [openbao, secrets, tokens, dev]
kind: knowledge
status: active
updated: 2026-12-15
when_to_use: An agent is pointed at an OpenBao dev server on port 8200, or a config still holds the root token that process printed
---

## Summary

OpenBao ([`openbao`](../practices/openbao.md)) dev mode is a local process with a root token and no TLS. The data is only in memory. The dev-server page says not to run it in production. A copied tutorial still points clients at `127.0.0.1:8200` and that token.

## Notes

- **What dev mode turns on.** `bao server -dev` initializes and unseals itself. It listens on `127.0.0.1:8200` without TLS. Storage is in memory and disappears on restart. There is a single unseal key. A KV version 2 engine is mounted at `secret/`. The local CLI is already authenticated. An API caller has to send the root token the process prints.
- **Root is not a workload token.** That token is the initial root. It is not a lease limited to one path. Vault has the same class of dev-server mistake ([`hashicorp-vault-dev-and-root-token`](../failure-modes/hashicorp-vault-dev-and-root-token.md)).
- **Case folds only on older mounts.** v2.7.3 makes entity and group aliases on a newly created auth mount case-sensitive. An agent that logs in with a different capitalisation than the alias stored at mount creation will not match that alias. `case_sensitive_alias` on the mount is the switch.
- **The binary version on the install page can lag.** The install page's checksum example still names 2.6.0. The releases page's latest tag checked here is v2.7.3.

## Sources

- [Dev server mode](https://openbao.org/docs/concepts/dev-server/) — accessed 2026-12-15
- [Installing OpenBao](https://openbao.org/docs/install/) — accessed 2026-12-15
- [OpenBao v2.7.3](https://github.com/openbao/openbao/releases/latest) — accessed 2026-12-15
