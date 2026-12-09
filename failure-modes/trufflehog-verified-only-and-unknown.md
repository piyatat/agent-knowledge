---
id: trufflehog-verified-only-and-unknown
title: TruffleHog verified-only scan hid unverified and unknown results
tags: [trufflehog, secrets, verification]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A TruffleHog scan looked clean on verified results, or an unknown result was treated as proof a secret was dead
---

## Summary

TruffleHog ([`trufflehog`](../practices/trufflehog.md)) treats verified, unverified, and unknown as different outcomes. A verified-only filter drops the other two, and unknown means the live check failed, not that the credential is invalid.

## Notes

- **Three outcomes.** Verified means an API test confirmed the credential. Unverified means the detector found a candidate and did not confirm it: it may be invalid, expired, or skipped because verification is off. Unknown means verification was attempted and errored, for example a network or API failure. The default output includes all three. The README's "only verified secrets" examples pass a verified-only filter, which is a narrower report.
- **A clean verified scan.** If the process prints the banner and exits, no secret matched the selected result classes. Unverified strings and failed checks are absent from a verified-only report, so that exit is not evidence the tree or the history is free of credentials. Unknown results are the ones to retry: the check did not finish.
- **Verification leaves the machine.** A verified result, including a private key verified for SSH or TLS, means TruffleHog presented the candidate to the service. Scanning a working tree or a git history of agent commits sends those candidates to the providers the detectors know. Turning verification off leaves detections in the unverified class.
- **Other gaps.** Unauthenticated GitHub organization scans are rate limited, so a partial org scan can stop early. SARIF is held in memory until the scan ends. A `trufflehog:ignore` comment hides a line unless the scan is set to report ignored lines. GitHub's own classifier ([`github-secret-detection-model`](../practices/github-secret-detection-model.md)) does not replace this local scan, and this scan does not replace GitHub push protection.

## Sources

- [TruffleHog repository](https://github.com/trufflesecurity/trufflehog) — accessed 2026-12-09
