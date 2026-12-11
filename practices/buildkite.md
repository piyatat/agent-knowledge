---
id: buildkite
title: Buildkite Pipelines — hosted or self-hosted agents
tags: [buildkite, ci, agents, secrets]
kind: service
status: active
updated: 2026-12-11
when_to_use: Running Buildkite Pipelines on self-hosted or Buildkite-hosted agents, where a third-party fork can rewrite steps if fork builds are enabled
---

## Summary

**Buildkite Pipelines** runs builds on agents you host or on agents Buildkite hosts. The signup page, read 2026-12-11, starts a free account. The pricing page’s trial is 30 days of the platform with no card. After that, the Free plan is up to 5 users, 10 concurrent jobs, 2,000 Linux vCPU minutes a month, 250,000 test executions, 1 GB of OpenTelemetry traces, and 30 days of build retention. Pro is $30 per active user per month and includes 4,000 Linux AMD64 vCPU minutes plus macOS, Windows, and Linux ARM64 agents. A fork build can change the pipeline and read secrets if that setting is on ([`buildkite-fork-builds-and-secrets`](../failure-modes/buildkite-fork-builds-and-secrets.md)). GitHub’s hosted workflows are GitHub Actions ([`github-actions`](../practices/github-actions.md)). GitLab’s minutes and protected variables are GitLab CI ([`gitlab-ci`](../practices/gitlab-ci.md)).

## Notes

- **Agents.** Jobs run on a Buildkite agent. Self-hosted agents are the processes you connect. Hosted agents are Buildkite’s machines, billed in vCPU minutes. The pricing comparison lists Free as up to 10 concurrent jobs, and Pro as up to 250 concurrent agents with 10 included. Queues only route jobs inside a cluster. The security checklist says a queue is not the isolation boundary: untrusted pull requests do not belong in a cluster that holds production secrets.
- **Forks and issues.** The GitHub source-control page says third-party fork builds exist only when “Allow builds from third-party forked repositories” is on. Fork code can modify pipeline scripts and can access credentials available to its jobs. That setting does not enable fork pull requests for GitHub Actions triggers. Prefixing third-party fork branch names keeps a fork’s `main` from matching a secret policy condition such as `build_branch: main`. Other rules in the same policy can still grant the secret. Builds triggered by issue activity do not require a trusted author.
- **Secrets.** The checklist’s order is OIDC to a cloud role, then an external store, then Buildkite secrets. Do not put secret values in pipeline settings, a `pipeline.yml` command, or build meta-data. Those are stored and shown in the Buildkite interface. The agent redacts environment values whose names match its patterns. Values shorter than six bytes are never redacted. Replacing the redaction pattern list drops the defaults unless you copy them back. Agent v3 does not reject a pipeline upload that contains a secret value unless that upload is told to reject secrets.
- **Dynamic pipelines.** Steps can be generated and uploaded at runtime. The checklist says to keep the upload secret check enabled, and to gate a fork build with a block step when a pipeline must accept forks. Do not treat the commit author’s identity as proof that a deploy is allowed.

## Sources

- [Signup to Buildkite](https://buildkite.com/signup) — accessed 2026-12-11
- [Buildkite pricing](https://buildkite.com/pricing) — accessed 2026-12-11
- [GitHub](https://buildkite.com/docs/pipelines/source-control/github) — accessed 2026-12-11
- [Security checklist](https://buildkite.com/docs/platform/security/checklist) — accessed 2026-12-11
- [Secure your first production pipeline](https://buildkite.com/docs/platform/security/first-production-pipeline) — accessed 2026-12-11
