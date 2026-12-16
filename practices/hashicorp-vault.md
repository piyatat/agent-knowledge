---
id: hashicorp-vault
title: Vault — self-hosted secrets and short-lived credentials
kind: tool
tags: [vault, secrets, hashicorp, tokens]
status: active
updated: 2026-12-06
when_to_use: Issuing short-lived tokens from IBM Vault Community Edition you run, where the initial root token does not expire, instead of OpenBao or a hosted store
---

## Summary

**Vault** (the install page calls the build **IBM Vault Community Edition**) stores secrets and issues short-lived credentials from a server you run. Agents authenticate to it and receive a token, instead of holding a long-lived cloud key. This is the self-hosted store. Infisical ([`infisical`](../practices/infisical.md)) and Doppler ([`doppler`](../practices/doppler.md)) are hosted secrets services. AWS Secrets Manager ([`aws-secrets-manager`](../practices/aws-secrets-manager.md)) is the hosted store inside an AWS account. Enterprise features such as HSM support, namespaces, and Sentinel policies are a separate install, not this Community Edition page.

## Notes

- **Get it.** The install page lists macOS, Linux, Windows, and FreeBSD builds. On 2026-12-06 the binaries it offered were version 2.2.2, with checksums linked from that page. A copied shell pipeline from somewhere else is not that page. Dev mode is a local experiment only. Details: [`hashicorp-vault-dev-and-root-token`](../failure-modes/hashicorp-vault-dev-and-root-token.md).
- **Tokens.** Every external login becomes a token. Non-root tokens have a TTL. When it ends, the token and its leases are revoked. The system max TTL is 32 days unless the server config changes it. A mount tune can set a different max, and an auth method can only shorten that, not lengthen it past the mount max. Renewal uses the limits in force at renewal time. If the returned TTL stops growing, the caller needs a new login. Vault will not revoke the token early on its own. A periodic token resets to its period on each successful renewal, until an explicit max TTL if one is set. Batch tokens are not renewable, cannot be root, and have no accessor.
- **What an agent should hold.** A token from an auth method, with a policy limited to the paths that task needs, and a TTL short enough that a crashed worker stops renewing and loses access. Revoking a parent token revokes its children and their leases. Orphan tokens do not die with the parent. Since Vault 1.10, service tokens use an `hvs.` prefix and batch tokens an `hvb.` prefix. The rest of the token is opaque. Do not parse it. An expired or unknown token is HTTP 403 with `invalid token` or `permission denied`. A live token with the wrong policy is 403 `permission denied`.
- **Production baseline.** Do not run the process as root. Turn on TLS end to end, disable swap and core dumps, revoke the initial root token after auth methods and policies exist, enable an audit device, and prefer short TTLs. The initial root token from initialization does not expire. Root tokens can do anything in Vault. Generate a new one only for an emergency, and revoke it when the task is done. Unseal and login secrets should come from standard input, not from command-line arguments. Offboarding has to revoke leases and disable or remove the identity. Deleting the entity record alone is not enough, because a later login creates it again.
- **Alternatives.** OpenBao ([`openbao`](../practices/openbao.md)) when the server should be that project rather than this Community Edition. Infisical Agent Vault when a sandbox agent should call an API without the credential entering the process. Doppler when the team already syncs hosted configs. A cloud IAM role when the only secret is “this workload may call this API,” and Vault would only be wrapping that role.

## Sources

- [Install Vault](https://developer.hashicorp.com/vault/install) — accessed 2026-12-06
- [Dev server mode](https://developer.hashicorp.com/vault/docs/concepts/dev-server) — accessed 2026-12-06
- [Production hardening](https://developer.hashicorp.com/vault/docs/concepts/production-hardening) — accessed 2026-12-06
- [Tokens](https://developer.hashicorp.com/vault/docs/concepts/tokens) — accessed 2026-12-06
