---
id: trufflehog
title: TruffleHog — secret scanner that can log in to test a credential
kind: tool
tags: [trufflehog, secrets, supply-chain, cli]
status: active
updated: 2026-12-09
when_to_use: Scanning git history or files for credentials with TruffleHog, where a verified-only filter hides unverified and failed checks
---

## Summary

**TruffleHog** is Truffle Security's open-source secret scanner (AGPL-3.0). It finds candidate credentials in git, GitHub, filesystems, object stores, Docker images, and other sources, classifies them, and can log in to the matching service to see whether the credential is live. The releases page opened on 2026-12-09 listed **v3.100.1** as the latest release. It is not GitHub's hosted classifier ([`github-secret-detection-model`](../practices/github-secret-detection-model.md)), which scores candidates inside GitHub. A verified-only scan that looks empty, or an unknown result treated as proof the secret is dead, is [`trufflehog-verified-only-and-unknown`](../failure-modes/trufflehog-verified-only-and-unknown.md).

## Notes

- **Results.** The default result set is verified, unverified, and unknown. **Verified** means an API call confirmed the credential is valid. For a private key, verified means TruffleHog confirmed the key can be used for SSH or TLS. **Unverified** means the string was detected and not confirmed (invalid, expired, or verification turned off). **Unknown** means verification was attempted and failed because of an error, such as a network or API failure. A verified-only filter therefore drops both unconfirmed strings and checks that never finished.
- **What a scan touches.** Verification sends the candidate to the provider. The README's examples pass `--results=verified` when the goal is live credentials only, and `verified,unknown` when failed checks should stay in the report. Unauthenticated GitHub organization scans are rate limited; a token raises that limit. `--fail` exits **183** when results are found. SARIF is buffered for the whole scan and written at the end, so a very large result set uses more memory than the streaming JSON output. A `trufflehog:ignore` comment suppresses a line unless the scan is told to keep ignored lines.
- **Where it scans.** Git history (including an alpha pass over deleted and hidden commits on GitHub), a filesystem, S3, GCS, Docker images, and other sources named in the README. A clean scan prints the banner and exits. That is "no secrets in the selected result classes," not "the repository has no credentials."
- **Peers.** GitHub push protection and Copilot `/security-review` when the check should happen on github.com ([`github-secret-detection-model`](../practices/github-secret-detection-model.md)). A pre-commit or CI hook around agent commits is [`agent-output-secret-scanning`](../practices/agent-output-secret-scanning.md).

## Sources

- [TruffleHog repository](https://github.com/trufflesecurity/trufflehog) — accessed 2026-12-09
- [TruffleHog releases](https://github.com/trufflesecurity/trufflehog/releases) — accessed 2026-12-09
