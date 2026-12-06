---
id: hashicorp-vault-dev-and-root-token
title: An agent uses a Vault dev server, a root token, or a lease that outlives the task
kind: knowledge
tags: [vault, secrets, tokens, dev]
status: active
updated: 2026-12-06
when_to_use: An agent is pointed at a Vault dev server, a root token, or a lease that outlives the task
---

## Summary

Vault ([`hashicorp-vault`](../practices/hashicorp-vault.md)) will happily serve an agent from a dev-mode process or a root token. Both are full access with none of the production controls. A long default TTL keeps the credential alive after the agent is gone.

## Notes

- **Dev mode.** `vault server -dev` initializes and unseals itself, stores data only in memory, listens on `127.0.0.1:8200` without TLS, and writes a root token where the local CLI can use it. API callers must send the token the process prints. There is a single unseal key. A KV version 2 engine is mounted at `secret/`. Every feature is available, with insecure defaults. The data disappears on restart. The docs say not to run this in production. An agent config copied from a tutorial often still points at that address and that root token.
- **Root token.** Initialization emits a root token with no expiration. It is the only token type that can be set never to expire, and it can do anything in Vault. Use it to enable auth methods and policies, then revoke it. A later root token comes from another root token (one that expires cannot create one that never expires) or from `operator generate-root` with a quorum of unseal-key holders. Do not put a root token in an agent environment, a CI secret that every job can read, or a prompt.
- **TTL.** Non-root tokens die when their TTL elapses, and their leases die with them. The system max TTL is 32 days unless the config changes it. A periodic token lives as long as something keeps renewing it inside each period. If the agent process dies and nobody renews, the token expires at the end of that period. That is the point. A token with no period and no explicit max can still be renewed until the system or mount max. Renewal that does not extend the TTL means the agent must log in again. Batch tokens cannot be renewed. Revoking a parent revokes children unless they were created as orphans.
- **Hardening that agents skip.** Run Vault as an unprivileged user, with TLS, without swap or core dumps. Pass unseal and login secrets on standard input so they are not in the process list or shell history. Turning off a user’s entity without revoking leases leaves the token working. A later login recreates a deleted entity.

## Sources

- [Dev server mode](https://developer.hashicorp.com/vault/docs/concepts/dev-server) — accessed 2026-12-06
- [Production hardening](https://developer.hashicorp.com/vault/docs/concepts/production-hardening) — accessed 2026-12-06
- [Tokens](https://developer.hashicorp.com/vault/docs/concepts/tokens) — accessed 2026-12-06
