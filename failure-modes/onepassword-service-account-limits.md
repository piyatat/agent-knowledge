---
id: onepassword-service-account-limits
title: 1Password service-account tokens are one-shot, and Connect or the daily cap can block them
kind: knowledge
tags: [1password, secrets, rate-limit, ci]
status: active
updated: 2026-12-07
when_to_use: Loading 1Password secrets in CI with a service-account token, or listing every vault item by name
---

## Summary

A 1Password service account ([`onepassword`](../practices/onepassword.md)) fails closed in ways that look like a bad token. The token is shown once and its vault list cannot be widened. Connect environment variables override it. Hourly limits are per token, and the daily limit is shared by every service account in the 1Password account. Listing items by name spends several reads per command.

## Notes

- **One look at the token.** The creation wizard and the CLI each return the service-account token once. Losing it means creating another service account. Permissions, vaults, Environments, and the ability to create vaults are fixed at creation. Granting one more vault is a new token, not an edit. The token cannot be pointed at the built-in Personal, Private, or Employee vault, or the default Shared vault. Environments are read-only. A changed sign-in address requires rotating tokens.
- **Connect wins.** When `OP_CONNECT_HOST` and `OP_CONNECT_TOKEN` are set, 1Password CLI uses Connect and ignores `OP_SERVICE_ACCOUNT_TOKEN`. A job that inherited Connect variables from a production environment will not use the service account until those two are cleared. `op user get --me` reports `Type: SERVICE_ACCOUNT` when the service-account token is the one in effect.
- **Hourly limits are per token.** The rate-limits page, read 2026-12-07, gives Business 10,000 reads and 1,000 writes per hour per token. Individual, Families, and Teams get 1,000 reads and 100 writes per hour per token. The hour starts when 1Password receives the first request. Over the cap the CLI returns 429 and names about 59 minutes. A new service account has its own hourly window. That does not raise the daily cap.
- **Daily limits are per account.** Every service account in the account shares one 24-hour budget: 50,000 read/write requests on Business, 5,000 on Teams, 1,000 on Individual and Families. The 429 for that cap tells you to wait on the order of 24 hours. Creating another token does not reset it. Some CLI commands count as more than one request. `op item list` is 1 plus 1 per vault the token can see, or 2 when you pass a vault id. `op item get` and `op read` are 3 reads, or 1 if you pass the item id and the vault id. `op item edit` and `op item delete` are 5 reads and 1 write, one read fewer if you pass the vault id. An agent that lists every vault by name can spend the daily budget on lookups.
- **Commands the token cannot run.** The CLI page says a service account does not support `op connect`, `op group`, user provision, confirm, suspend, delete, or recovery, `op events-api`, or `op vault edit`. Vault delete and access grants work only for vaults that service account created.

## Sources

- [Get started with 1Password Service Accounts](https://developer.1password.com/docs/service-accounts/get-started/) — accessed 2026-12-07
- [Use service accounts with 1Password CLI](https://developer.1password.com/docs/service-accounts/use-with-1password-cli/) — accessed 2026-12-07
- [Service account rate limits](https://developer.1password.com/docs/service-accounts/rate-limits/) — accessed 2026-12-07
