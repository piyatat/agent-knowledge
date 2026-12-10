---
id: trivy-skip-db-update
title: A Trivy scan missed CVEs because the vulnerability database never updated
tags: [trivy, vulnerabilities, database, rate-limit]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: A Trivy scan reported no CVEs after a database skip, or a custom database repository stopped the public mirrors from being tried
---

## Summary

Trivy ([`trivy`](../practices/trivy.md)) does not ship the vulnerability database inside the scanner binary. `--skip-db-update` keeps whatever is already cached, including nothing. Setting `--db-repository` replaces the default registry list, so a single private repository that fails does not fall through to the public mirrors unless those mirrors are still in the list.

## Notes

- **Three databases, three jobs.** `trivy-db` is only for vulnerability findings. `trivy-java-db` only identifies Java artifacts in JAR scans. `trivy-checks` only supplies misconfiguration checks. A fresh vulnerability database does not refresh IaC checks, and a skipped vulnerability update does not mean the misconfiguration scanner is stale.
- **Skip versus override.** `--skip-db-update`, `--skip-java-db-update`, and `--skip-check-update` each turn off one download. A scan after `--skip-db-update` reports CVEs from the cache, or has no CVE feed if the cache is empty. `--db-repository` and `--java-db-repository` accept several repositories and, on HTTP 429 or 5xx, try the next one. That fallback list is the list you passed. The documented defaults, `mirror.gcr.io/aquasec` and then `ghcr.io/aquasecurity`, are not added back automatically. `--checks-bundle-repository` accepts no such chain. A failed checks pull uses the bundle embedded in the binary, which can be older than the registry copy.
- **Cache hygiene.** `--download-db-only` fills the vulnerability cache without scanning. There is no matching flag for the checks bundle. `trivy clean --vuln-db` deletes the vulnerability database, so the next scan must download it again unless skip-update is also set.

## Sources

- [Trivy databases](https://trivy.dev/docs/latest/configuration/db/) — accessed 2026-12-10
