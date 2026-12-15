---
id: openbao
title: OpenBao — a secrets server you run, with an insecure dev mode
tags: [openbao, secrets, tokens, vault]
kind: tool
category: secrets-security
status: active
updated: 2026-12-15
when_to_use: Issuing short-lived secrets from an OpenBao server you run, where dev mode listens on loopback with no TLS and prints a root token, instead of IBM Vault
---

## Summary

**OpenBao** stores secrets and issues tokens from a server you run. The releases page lists **v2.7.3** (19 November 2026). Dev mode listens on **127.0.0.1:8200** without TLS, keeps data in memory, and prints a root token ([`openbao-dev-server`](../failure-modes/openbao-dev-server.md)). Vault ([`hashicorp-vault`](../practices/hashicorp-vault.md)) is the IBM Community Edition server. Infisical ([`infisical`](../practices/infisical.md)) and Doppler ([`doppler`](../practices/doppler.md)) are hosted stores.

## Notes

- **Where to get it.** The install page is `links.get`. It lists package managers, container images on `ghcr.io`, `quay.io`, and `docker.io`, and a precompiled zip whose binary is `bao`. The install page's checksum example still names **2.6.0**. The releases page's latest tag is **v2.7.3**. This note does not repeat the page's download commands.
- **Dev mode.** `bao server -dev` initializes and unseals itself, stores data in memory, listens on `127.0.0.1:8200` without TLS, and leaves the local CLI authenticated with the root token it prints. There is one unseal key. A KV version 2 engine is mounted at `secret/`. The dev-server page says not to run this in production. Details: [`openbao-dev-server`](../failure-modes/openbao-dev-server.md).
- **What 2.7.3 changed for logins.** The release says entity and group aliases on a newly created auth mount are case-sensitive by default. `case_sensitive_alias` on the mount changes that. The same release says unauthenticated rekey and generate-root endpoints stay disabled when those listener settings say so, including after a standby forwards the request.
- **Swap.** The install page says memory paging can copy secrets out of the process. The example systemd unit sets `MemorySwapMax=0`. The page also says to pass `--memory-swappiness=0` when using the container image.
- **Alternatives.** Vault when the org already runs the IBM Community Edition and its policies. Infisical or Doppler when the secret should live in a hosted product. OpenBao when this project's server and its dev-mode warnings are the ones you are reading.

## Sources

- [Installing OpenBao](https://openbao.org/docs/install/) — accessed 2026-12-15
- [Dev server mode](https://openbao.org/docs/concepts/dev-server/) — accessed 2026-12-15
- [OpenBao v2.7.3](https://github.com/openbao/openbao/releases/latest) — accessed 2026-12-15
