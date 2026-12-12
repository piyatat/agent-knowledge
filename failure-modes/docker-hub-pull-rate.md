---
id: docker-hub-pull-rate
title: Docker Hub returned 429 on an image pull
tags: [docker, registry, rate-limit, ci]
kind: knowledge
status: active
updated: 2026-12-12
when_to_use: An image pull from Docker Hub returned 429, either the six-hour pull allowance or the separate per-address abuse limit
---

## Summary

Docker Hub ([`docker-hub`](../practices/docker-hub.md)) limits unauthenticated pulls to 100 per six hours per IPv4 address or IPv6 /64, and Personal accounts to 200. Paid plans are not pull-rate limited. A second, smaller abuse limit still applies to every account and is what a shared CI address usually hits.

## Notes

- **Which 429.** The pull allowance responds with a longer message that says the pull rate limit was reached. The abuse limit responds with a plain "429 Too Many Requests" and no pull-limit wording. The abuse limit is per address, changes with load, and applies to paid accounts. The pulls page warns that a third-party platform can put many users on one IPv4 address or IPv6 /64, so authentication does not prevent that limit.
- **What counts.** A multi-arch pull spends one pull per architecture, so one command can use several of the 100 or 200. A version check does not. The window is six hours (the rate-limit header uses a 21600-second window), not a calendar day.
- **Personal private repos.** A second private repository is a plan limit, not a 429. Personal includes one private repository.
- **Not a GitHub Actions minute.** A workflow can be out of Docker Hub pulls while Actions minutes remain. Authenticating the job as a Pro, Team, or Business user removes the pull allowance. It does not remove the abuse limit on a shared runner address.

## Sources

- [Docker Hub pull usage and limits](https://docs.docker.com/docker-hub/usage/pulls/) — accessed 2026-12-12
- [Docker Hub usage and limits](https://docs.docker.com/docker-hub/usage/) — accessed 2026-12-12
