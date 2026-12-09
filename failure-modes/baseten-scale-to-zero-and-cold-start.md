---
id: baseten-scale-to-zero-and-cold-start
title: A Baseten call waited on a cold start, or an idle replica kept billing
tags: [baseten, cold-start, billing, autoscaling]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A Baseten request waited while a replica started, or a quiet deployment kept a GPU bill because min replicas was at least 1
---

## Summary

Baseten ([`baseten`](../practices/baseten.md)) defaults to zero minimum replicas. Idle time is free of GPU charges, and the next synchronous request waits while a replica starts and loads the model. Those startup minutes are billed. Leaving a minimum of one or more replicas avoids the wait and bills the whole time the replica is up, including when no requests arrive.

## Notes

- **Scale to zero.** Min replicas of 0 shuts the deployment down after the scale-down delay once load stays low. The endpoint address stays in place. A synchronous caller blocks until a replica is serving. The default delay is 900 seconds, and each scale-down step removes at most 50 percent of the running replicas, so a large fleet does not drop to zero in one step.
- **Cold start is not free.** Billing is per minute for a running replica, including the startup interval before it serves responses. A development deployment is also fixed at 0–1, so the same wake-up wait applies while you iterate. Waking a scaled-to-zero deployment starts a replica in the background. If min replicas is still 0 and no requests arrive, it scales back down after the scale-down delay.
- **Capacity ceiling.** The default max is one replica. Extra concurrent calls wait or can be rejected when the queue grows. Raising max replicas adds cold starts for each new replica. Concurrency target defaults to 1, which matches a model that runs one prediction at a time; an engine that batches can take a higher target, and a target past measured capacity queues on the replica instead of spreading out.
- **Warm on purpose.** The docs' starting point for avoiding scale-from-zero latency is min replicas of 1, and at least 2 when one replica failing should not take the deployment down. Those replicas bill while they sit idle. Waking a scaled-to-zero deployment ahead of traffic is a separate action; with min replicas still 0 it scales back down after the delay if nothing arrives.

## Sources

- [Autoscaling](https://docs.baseten.co/deployment/autoscaling/overview) — accessed 2026-12-09
- [Scale a deployment](https://docs.baseten.co/deployment/manage/scaling) — accessed 2026-12-09
