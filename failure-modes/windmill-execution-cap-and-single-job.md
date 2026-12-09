---
id: windmill-execution-cap-and-single-job
title: Windmill Cloud hit 1000 executions, or jobs queued on one worker
tags: [windmill, executions, workers, queue]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A Windmill Cloud workspace stopped after the Community execution allowance, or parallel flow steps waited because one worker runs one job
---

## Summary

Windmill ([`windmill`](../practices/windmill.md)) Cloud Community includes 1,000 executions a month. A worker runs one job at a time, so a flow that looks parallel still queues when the workspace has a single worker. Self-hosting removes the execution meter and does not remove the one-job-per-worker rule.

## Notes

- **Monthly cap.** The getting-started page states the Community plan starts at 1,000 executions a month, with no card. That is the cloud allowance. A self-hosted instance is described as unlimited executions. A paid cloud fork does not get its own pool: its executions count against the parent workspace.
- **One job per worker.** Workers are sized by memory and each executes one job at a time so it can use the whole allocation. A second script, or a second branch of a flow, waits until a worker is free. Adding workers is how parallelism grows. The workers page's "26 million jobs a month" figure assumes jobs of about 100 ms; a model call or a long script uses the worker for the whole duration.
- **Concurrency keys are a separate feature.** On cloud plans and self-hosted Enterprise, a concurrency limit can queue a run or fail it with a concurrency-limit error when a key is full. The check happens when a worker picks the run up, not when the run is submitted. Self-hosted Community does not include that feature, so the only queue is the worker itself.
- **What still runs.** Hitting a plan's execution allowance is a cloud billing limit. A worker that is busy is a capacity limit. They fail differently: one stops new included executions for the month, the other makes jobs wait even when executions remain.

## Sources

- [Getting started with Windmill](https://www.windmill.dev/docs/getting_started/how_to_use_windmill) — accessed 2026-12-09
- [Workers and worker groups](https://www.windmill.dev/docs/core_concepts/worker_groups) — accessed 2026-12-09
- [Plans and how to upgrade](https://www.windmill.dev/docs/enterprise/plans_details) — accessed 2026-12-09
- [Concurrency limits](https://www.windmill.dev/docs/core_concepts/concurrency_limits) — accessed 2026-12-09
