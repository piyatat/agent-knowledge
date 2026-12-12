---
id: dagger
title: Dagger — checks and generators in the repository
tags: [dagger, ci, secrets, cli]
kind: tool
status: active
updated: 2026-12-12
when_to_use: Running Dagger checks in a repository, where a Vault or Doppler secret stays cached in the CLI until a ttl is set and the address must use a full scheme
---

## Summary

**Dagger** is a CLI that runs Checks and Generators from a `dagger.toml` in the repository. The install page is where the CLI is installed. On 2026-12-12 that page names CLI v1.0.0-beta.32 for macOS, Linux, and Windows. A secret has to be a provider URI with a full scheme. Vault and Doppler resolutions are cached in the CLI with an infinite TTL unless the URI sets one ([`dagger-secret-ttl-and-scheme`](../failure-modes/dagger-secret-ttl-and-scheme.md)). A workflow that is YAML on GitHub is GitHub Actions ([`github-actions`](../practices/github-actions.md)). A cluster reconcile from Git is Flux ([`flux-cd`](../practices/flux-cd.md)).

## Notes

- **What you install.** The install page documents a shell script and a PowerShell script that place the `dagger` binary on the path. It is a beta CLI: the page says to run the install again with another version to change it. `dagger init` writes `dagger.toml` or keeps the one already in the repo. In a terminal it can recommend modules. Non-interactive init prints the follow-up commands and does not install them itself. Cloud Checks are optional. If init finds a legacy workspace it stops and leaves the files alone until `dagger workspace migrate`.
- **Secrets.** Pass a secret as a provider URI. `env://NAME` reads an environment variable, `file://` reads a file, and `cmd://` runs a command on the host and uses its stdout. A bare name, or `env:NAME` without `://`, is an error in function arguments, in `dagger.toml`, and in `.env` defaults. `dagger workspace migrate` rewrites shorthand secret settings in `dagger.toml` to the full form. Vault URIs are KVv2 only. Doppler URIs name project, config, and secret. Both cache the resolved value on the client with an infinite TTL until the URI adds `?ttl=`, for example one hour.
- **What the safeguards claim.** The secrets page says secret values are redacted from logs, are not written into container layers, and that operations which use a secret are left out of cache keys. That is the Secret type. A string argument is not that type. 1Password needs `op signin`. AWS uses the default credential chain. Google Cloud Secret Manager uses Application Default Credentials.

## Sources

- [Install the Dagger CLI](https://docs.dagger.io/getting-started/install/) — accessed 2026-12-12
- [Dagger quickstart](https://docs.dagger.io/getting-started/quickstart/) — accessed 2026-12-12
- [Secrets](https://docs.dagger.io/config/secrets/) — accessed 2026-12-12
