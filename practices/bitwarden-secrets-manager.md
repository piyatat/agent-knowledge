---
id: bitwarden-secrets-manager
title: Bitwarden Secrets Manager — machine accounts and access tokens
kind: service
tags: [bitwarden, secrets, ci, machine-account]
status: active
updated: 2026-12-08
when_to_use: Letting a job read Bitwarden Secrets Manager with a machine-account token, instead of a person's vault login or a 1Password service account
---

## Summary

**Bitwarden Secrets Manager** stores infrastructure secrets (API keys, database passwords, certificates) for apps and pipelines. A **machine account** is the non-human user. An **access token** for that account is the credential a job presents. The password manager for people's logins is a different product: the FAQ says Secrets Manager is only the web app and the CLI. A 1Password service account is the other hosted token in this directory (1Password ([`onepassword`](../practices/onepassword.md))). A config product outside the vault is Doppler ([`doppler`](../practices/doppler.md)). An agent API meant to avoid putting credentials in the environment is Infisical ([`infisical`](../practices/infisical.md)). A self-hosted store is Vault ([`hashicorp-vault`](../practices/hashicorp-vault.md)). The one-time token, the hour-long session after revoke, and the EU server default are [`bitwarden-access-token-session`](../failure-modes/bitwarden-access-token-session.md).

## Notes

- **Account.** The free start page, read 2026-12-08, offers unlimited secrets, up to 2 users, 3 projects, and 3 machine accounts. The FAQ prices Teams at $6 per user per month (up to 20 machine accounts) and Enterprise at $12 per user per month (up to 50). Extra machine accounts are billed per account. Families plans do not include Secrets Manager; the plans page says to create a Free organization instead. An organization administrator turns the subscription on. A non-admin can send that person a request from the Secrets Manager page.
- **Machine accounts.** The 2024.4.1 release renamed service accounts to machine accounts. Each account is attached to projects as **Can read** or **Can read, write**. The machine-accounts page still says that fully using write access waits on a forthcoming CLI release, and that the write option in the UI is ahead of that CLI. People added to the machine account can mint tokens and can see every secret that account can reach. Deleting the account does not delete those secrets.
- **Where the CLI talks.** EU and self-hosted users must set the server. The CLI help shows `vault.bitwarden.eu` as the EU base. A token from an EU organization used against the default host is the wrong server. Many new authentications from one IP can hit a rate limit. A state file stores the session so later calls reuse it.
- **Self-host.** The FAQ says Enterprise can run Secrets Manager beside an existing self-hosted Bitwarden server (minimum server 2023.10.0, license file from the cloud organization). The plans comparison on the same day still marks self-host as coming soon for Enterprise. Those two pages disagree; follow the FAQ's steps only after checking which page Bitwarden currently treats as current.

## Sources

- [Create a free Secrets Manager account](https://bitwarden.com/go/start-secrets-free/) — accessed 2026-12-08
- [Secrets Manager plans](https://bitwarden.com/help/secrets-manager-plans/) — accessed 2026-12-08
- [Secrets Manager FAQs](https://bitwarden.com/help/secrets-manager-faqs/) — accessed 2026-12-08
- [Machine accounts](https://bitwarden.com/help/machine-accounts/) — accessed 2026-12-08
- [Access tokens](https://bitwarden.com/help/access-tokens/) — accessed 2026-12-08
- [Secrets Manager CLI](https://bitwarden.com/help/secrets-manager-cli/) — accessed 2026-12-08
