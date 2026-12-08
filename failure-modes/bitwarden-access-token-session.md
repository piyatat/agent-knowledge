---
id: bitwarden-access-token-session
title: A Bitwarden access token was revoked, but the job can still read secrets
kind: knowledge
tags: [bitwarden, secrets, token, session]
status: active
updated: 2026-12-08
when_to_use: Revoking a Bitwarden Secrets Manager token, or expecting a read-write machine account to edit secrets from the CLI
---

## Summary

A Bitwarden Secrets Manager access token (Bitwarden Secrets Manager ([`bitwarden-secrets-manager`](../practices/bitwarden-secrets-manager.md))) is shown once and is not stored by Bitwarden. Revoking it blocks new authentication immediately. A machine that already authenticated can keep retrieving and decrypting secrets for up to one hour, until that session expires. Setting the project to **Can read, write** does not mean the current CLI can edit secrets.

## Notes

- **Shown once.** The access-tokens page says tokens are never stored in Bitwarden databases and cannot be retrieved. Closing the create window without saving the value means minting another token. Default expiry on that page is Never.
- **Revoke is not instant for a live session.** Revoke stops the token from authenticating. The same page says a machine that has already authenticated may continue to retrieve and decrypt secrets for up to one hour. A rotation plan that assumes the old token dies at revoke time leaves that hour open.
- **Scope is the machine account.** The token reaches only the projects on that machine account. Another machine account's projects are invisible. Anyone added to the machine account can create tokens and can interact with every secret that account can see.
- **Write is ahead of the CLI.** The machine-accounts page, read 2026-12-08, still says fully using write access depends on a forthcoming CLI release, and that the UI option does not yet mean the CLI can edit, create secrets, or create projects. A job that needs to change a secret should not assume the write checkbox is enough.
- **Wrong server and rate limits.** The CLI page says EU and self-hosted users must set the server. The US default is the wrong host for an EU token. Many separate authentications from the same IP in a short time can be rate limited. The same page says a state file stores the authentication material so later calls are less likely to open a new session.

## Sources

- [Access tokens](https://bitwarden.com/help/access-tokens/) — accessed 2026-12-08
- [Machine accounts](https://bitwarden.com/help/machine-accounts/) — accessed 2026-12-08
- [Secrets Manager CLI](https://bitwarden.com/help/secrets-manager-cli/) — accessed 2026-12-08
