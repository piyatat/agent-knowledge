---
id: trivy
title: Trivy — vulnerability and misconfiguration scanner
tags: [trivy, vulnerabilities, containers, iac]
kind: tool
status: active
updated: 2026-12-10
when_to_use: Scanning images, filesystems, or IaC with Trivy, where the binary ships no vulnerability database and a skipped update keeps the old one
---

## Summary

**Trivy** scans container images, filesystems, and infrastructure-as-code. The installed binary is the engine. Vulnerability data, the Java artifact index, and misconfiguration checks are separate databases that Trivy fetches. The vulnerability database is used only for vulnerability scanning. The checks bundle is used only for misconfiguration scanning. Skipping an update, or replacing the default registry list, is how a scan goes quiet on CVEs ([`trivy-skip-db-update`](../failure-modes/trivy-skip-db-update.md)). This is not Gitleaks ([`gitleaks`](../practices/gitleaks.md)) and not Socket ([`socket`](../practices/socket.md)), which blocks a malicious package at install time.

## Notes

- **Where to get it.** The installation page separates official and community channels. Official channels are the container images `docker.io/aquasec/trivy`, `ghcr.io/aquasecurity/trivy`, and `public.ecr.aws/aquasecurity/trivy`, plus GitHub release archives, a repository package for RHEL and Debian, Homebrew, and FreeBSD packages. The latest release page on 2026-12-10 was v0.77.0, published 2026-12-01, and the installation examples use that version. The release archives are the download. The installation page also documents an install script; follow that page rather than copying a command from a note.
- **Databases.** `trivy-db` holds CVE feeds. `trivy-java-db` is an index of Java artifacts and hashes, used when scanning JARs. `trivy-checks` holds misconfiguration logic. Default pull order is `mirror.gcr.io/aquasec`, then `ghcr.io/aquasecurity`. Images are also published on Docker Hub (`aquasec/trivy-db` and the matching Java and checks names) and on Amazon ECR Public. If the image tag is omitted, `trivy-db` and `trivy-java-db` use the database schema number, not `latest`.
- **Overrides.** `--db-repository`, `--java-db-repository`, and `--checks-bundle-repository` replace the defaults. To keep the public locations, include them in the list you set. On a 429 or 5xx, the vulnerability and Java flags try the next repository in that list. The checks-bundle flag does not. If the checks pull fails, Trivy uses the checks embedded in the binary. `--skip-db-update`, `--skip-java-db-update`, and `--skip-check-update` skip those downloads. `--download-db-only` and `--download-java-db-only` refresh caches without a scan. There is no download-only flag for the checks bundle. `trivy clean` can drop the vulnerability database, the Java database, the checks bundle, or the scan cache.
- **Alternatives.** Gitleaks or TruffleHog ([`trufflehog`](../practices/trufflehog.md)) when the question is a credential string, not a CVE. Semgrep ([`semgrep-guardian`](../practices/semgrep-guardian.md)) when the scan is agent-written source in the editor. GitHub code scanning when the finding should be an alert on the repository.

## Sources

- [Installing Trivy](https://trivy.dev/docs/latest/getting-started/installation/) — accessed 2026-12-10
- [Trivy databases](https://trivy.dev/docs/latest/configuration/db/) — accessed 2026-12-10
- [Trivy v0.77.0](https://github.com/aquasecurity/trivy/releases/latest) — accessed 2026-12-10
