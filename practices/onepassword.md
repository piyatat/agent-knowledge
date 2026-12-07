---
id: onepassword
title: 1Password service accounts — scoped tokens for scripts and CI
kind: service
tags: [1password, secrets, ci, service-account]
status: active
updated: 2026-12-07
when_to_use: Letting a script or CI job read 1Password vault items with a service-account token, instead of a person's sign-in or a self-hosted Connect server
---

## Summary

A 1Password service account is a token for scripts, CI, and servers. It reaches the vaults and Environments you grant, without a person signing in and without a Connect server to run. An account can have up to 100 service accounts. The token is shown once. Vault access and permissions cannot be edited later. The personal plans page is where an individual account starts (`links.get`). A hosted config product outside 1Password is Doppler ([`doppler`](../practices/doppler.md)). An agent API that is meant to avoid putting credentials in the environment is Infisical ([`infisical`](../practices/infisical.md)). A self-hosted secrets store is Vault ([`hashicorp-vault`](../practices/hashicorp-vault.md)). Rate limits, the one-time token, and Connect overriding the token are [`onepassword-service-account-limits`](../failure-modes/onepassword-service-account-limits.md).

## Notes

- **Where to get it.** The page at 1password.com/sign-up, read 2026-12-07, is the personal plans page. It offers a 14-day trial, then Individual or Families. Promotional annual prices on that page were $2.99 per month for Individual (regular $3.99) and $4.49 for Families (regular $5.99), for new customers in the first year. Service accounts also exist on Teams and Business, which have higher request limits on the rate-limits page. Creating a service account needs permission in the account. If the control is missing, an administrator grants it.
- **What the token can do.** Create, fetch, edit, delete, and share items. Read secrets from Environments. Create vaults, and delete a vault only if this service account created it. Read user and group information. Environments are read-only for the service account. It cannot be granted the built-in Personal, Private, or Employee vault, or the default Shared vault. The CLI path needs 1Password CLI 2.18.0 or later. The Kubernetes Operator does not take a service account. The Kubernetes Secrets Injector does. CLI creation cannot attach Environments. The 1Password.com wizard can.
- **Scope is fixed.** Permissions, vault list, Environment list, and whether the account may create vaults are chosen at creation. A later change is a new service account and a new token. Revoke the old one. A changed sign-in address means the tokens have to be rotated. The wizard and the CLI each return the token once. 1Password's own guidance is to save it in 1Password immediately and not to store it in plaintext.
- **How a job authenticates.** Set `OP_SERVICE_ACCOUNT_TOKEN`. If `OP_CONNECT_HOST` and `OP_CONNECT_TOKEN` are set, Connect wins and the service-account token is ignored. Clear those two to use the service account. `op item` and `op document` need `--vault` when the token can see more than one vault. Vault delete and grant or revoke commands work only for vaults that service account created.
- **Compared with the other two automations.** Connect is a self-hosted REST API for high volume after the first fetch, and you run that server. Credential Broker (public preview on the service-accounts page) uses the CI platform's OIDC identity and stores no token. The page says it currently supports GitHub Actions and custom OIDC workflows. A service account is the path with a stored token and no extra server.

## Sources

- [1Password personal plans](https://1password.com/sign-up/) — accessed 2026-12-07
- [1Password Service Accounts](https://developer.1password.com/docs/service-accounts/) — accessed 2026-12-07
- [Get started with 1Password Service Accounts](https://developer.1password.com/docs/service-accounts/get-started/) — accessed 2026-12-07
- [Use service accounts with 1Password CLI](https://developer.1password.com/docs/service-accounts/use-with-1password-cli/) — accessed 2026-12-07
- [Service account rate limits](https://developer.1password.com/docs/service-accounts/rate-limits/) — accessed 2026-12-07
