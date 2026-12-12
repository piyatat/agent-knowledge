---
id: docker-hub
title: Docker Hub — image registry with a six-hour pull limit
tags: [docker, registry, images, rate-limit]
kind: service
status: active
updated: 2026-12-12
when_to_use: Publishing or pulling images on Docker Hub, where an unauthenticated address gets 100 pulls per six hours and a Personal account gets 200 and one private repository
---

## Summary

**Docker Hub** is Docker's hosted image registry. Account creation is the signup page linked from this entry. Unauthenticated pulls are counted per IPv4 address or IPv6 /64, and a Personal account is limited to one private repository. Passing either pull limit, or the separate abuse limit on a shared CI address, is [`docker-hub-pull-rate`](../failure-modes/docker-hub-pull-rate.md). GitHub Actions ([`github-actions`](../practices/github-actions.md)) and other hosted runners often pull through one shared address. Trivy ([`trivy`](../practices/trivy.md)) pulls images when it scans them.

## Notes

- **Pull allowance, per six hours, subject to fair use.** Business, Team, and Pro, while authenticated, are unlimited. Personal is **200**. Unauthenticated is **100** per IPv4 address or IPv6 /64 subnet. A normal image counts as one pull. A multi-arch image counts as one pull per architecture. A version check that does not download the image does not count.
- **Who the pull is charged to.** Private-repository pulls count against the repository owner's namespace. Public pulls follow verified-domain and organization membership. A user in more than one organization under the same company is charged to their personal namespace. Pulls are unlimited only when the client is authenticated as a paid subscription. A missing rate-limit header can also mean that image is exempt through a publisher or open-source partnership.
- **Personal plan.** Unlimited public repositories and **one** private repository. Pro, Team, and Business have unlimited private repositories.
- **Abuse limit.** Separate from the pull allowance. It applies to pages, APIs, and pulls, per IPv4 address or IPv6 /64, on the order of thousands of requests a minute, including paid accounts. A third-party CI host can share one address across many users, so an authenticated pull can still be abuse-limited.

## Sources

- [Create a Docker account](https://hub.docker.com/signup) — accessed 2026-12-12
- [Docker Hub usage and limits](https://docs.docker.com/docker-hub/usage/) — accessed 2026-12-12
- [Docker Hub pull usage and limits](https://docs.docker.com/docker-hub/usage/pulls/) — accessed 2026-12-12
