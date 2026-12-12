---
id: google-artifact-registry-keep-without-delete
title: Artifact Registry kept every image because cleanup had no delete rule
tags: [gcp, artifact-registry, cleanup, retention]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: An Artifact Registry keep rule left old images in place because no delete rule was set, or a cleanup dry run had not finished after a day
---

## Summary

Google Artifact Registry ([`google-artifact-registry`](../practices/google-artifact-registry.md)) treats a keep rule as an exemption. Old images stay until a delete rule exists, and even then a background job takes about a day.

## Notes

- **Keep only.** A repository with "keep the newest versions" or a conditional keep, and no delete rule, does not remove anything. The keep rule never deletes on its own. Add a delete rule for the age, tag state, or prefix that should go. When one artifact matches both, it is kept.
- **One keep shape.** A single keep rule cannot combine a condition with a most-recent-versions count. Those are two policies.
- **Parent manifests.** A Docker image that a parent manifest still points at is not deleted. After the parent goes, the related images go on the next cleanup run.
- **Where it does not apply.** Cleanup policies attach to standard repositories. They do not attach to a Google Cloud project or to a virtual repository. A virtual repository that still grows is outside this feature.
- **Dry run lag.** Dry run and live deletion share the same periodic job. Results show up in about a day. Audit logs queried the same afternoon can look empty. A console policy left on dry run does not delete until it is switched to delete artifacts.

## Sources

- [Configure cleanup policies](https://docs.cloud.google.com/artifact-registry/docs/repositories/cleanup-policy) — accessed 2026-12-12
