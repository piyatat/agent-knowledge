---
id: buildkite-fork-builds-and-secrets
title: A Buildkite fork build rewrote the pipeline or read a secret
tags: [buildkite, ci, forks, secrets]
kind: knowledge
status: active
updated: 2026-12-11
when_to_use: A Buildkite job from a third-party fork rewrote the pipeline or read a secret, or a short secret value appeared in the log
---

## Summary

Buildkite ([`buildkite`](../practices/buildkite.md)) will build a third-party fork only when the pipeline allows it. That job runs the fork’s pipeline definition and can see credentials the job is allowed to read. A queue on the same cluster as production does not stop that.

## Notes

- **Fork code is the pipeline.** The GitHub settings page says fork code can modify pipeline scripts and access credentials available to its jobs. The first-production guide says to leave “Allow builds from third-party forked repositories” cleared on any pipeline that can reach secrets. The checklist repeats that, and says a pipeline that must accept forks should gate them with a block step. Confirming the commit author is not that gate.
- **Branch prefix is not the whole policy.** Prefixing fork branch names stops a fork `main` from matching a condition written as `build_branch: main`. Another rule in the same access policy can still allow the secret. The access-policies page says a secret is granted when any rule matches.
- **Cluster, not queue.** The enforcing-controls page says queues route jobs inside a cluster and are not the isolation boundary. An untrusted pull request in a cluster that provides production secrets can reach those secrets. Put untrusted builds in a different cluster.
- **Logs and uploads.** Values shorter than six bytes are never redacted. Setting a custom redaction list replaces the default patterns. The checklist says not to skip redaction on a secret read, because a direct read then prints the value in the job log. Agent v3 does not run the pipeline-upload secret check unless the upload is told to reject secrets. Issue-triggered builds are untrusted input: any GitHub user can open an issue that starts one.

## Sources

- [GitHub](https://buildkite.com/docs/pipelines/source-control/github) — accessed 2026-12-11
- [Security checklist](https://buildkite.com/docs/platform/security/checklist) — accessed 2026-12-11
- [Enforcing security controls](https://buildkite.com/docs/platform/security/enforcing-security-controls) — accessed 2026-12-11
- [Secure your first production pipeline](https://buildkite.com/docs/platform/security/first-production-pipeline) — accessed 2026-12-11
- [Access policies for Buildkite secrets](https://buildkite.com/docs/pipelines/security/secrets/buildkite-secrets/access-policies) — accessed 2026-12-11
