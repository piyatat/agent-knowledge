---
id: dagger-secret-ttl-and-scheme
title: Dagger kept a rotated secret, or rejected the address
tags: [dagger, secrets, ci]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: A Dagger run kept a rotated Vault or Doppler secret, or a secret address without a full scheme was rejected
---

## Summary

Dagger ([`dagger`](../practices/dagger.md)) caches a Vault or Doppler secret in the CLI until the URI sets a TTL. A secret address without a full `://` scheme is rejected. `cmd://` runs on the host and uses the command's stdout as the secret value.

## Notes

- **Infinite client cache.** Vault and Doppler resolutions default to an infinite TTL. Rotating the secret in the provider does not change what the CLI keeps until the URI adds `?ttl=` or the cached value is otherwise dropped. The secrets page documents `?ttl=1h` as a one-hour client cache. Other providers on that page (environment, file, AWS, Google Cloud Secret Manager, 1Password) are not described with that TTL.
- **Scheme.** `env://NAME` is accepted. `DEPLOY_TOKEN` and `env:DEPLOY_TOKEN` are errors, including inside `dagger.toml` and `.env` defaults. `dagger workspace migrate` rewrites the shorthand form in `dagger.toml`. A module that still has the short form fails closed rather than reading the variable.
- **Host commands and cache.** `cmd://` executes on the machine running the CLI. The same page says a Secret is redacted from logs, is not written into a container layer, and is excluded from cache keys. Those safeguards apply to the Secret type, not to a plain string passed into a function. The CLI on the install page is v1.0.0-beta.32 as of this check, so the scheme rules can still move.

## Sources

- [Secrets](https://docs.dagger.io/config/secrets/) — accessed 2026-12-12
- [Install the Dagger CLI](https://docs.dagger.io/getting-started/install/) — accessed 2026-12-12
