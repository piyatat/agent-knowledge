---
id: dagster-plus-credit-and-rerun
title: Dagster+ charged a credit per partition, and a rerun charged them again
tags: [dagster, credits, backfill, serverless]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: A Dagster+ bill jumped after a partitioned backfill or a re-executed run, or a failed step still consumed a credit
---

## Summary

Dagster+ ([`dagster-plus`](../practices/dagster-plus.md)) bills Solo and Starter by credits on top of the monthly base, and bills Serverless minutes separately. A step that materializes one partition costs 2 credits. Materializing one downstream asset across 500 new partitions is the guide's own example of **1000 credits**. Re-executing that run spends the credits again. A retry policy inside one run does not.

## Notes

- **The 500-file example.** Discovering the files with an observable source asset is 1 credit. Adding the 500 dynamic partitions is 0. Materializing one downstream asset across all 500 partitions is 1000 credits (2 each). Another downstream asset pays its own per-partition cost. Adding partitions with `add_dynamic_partitions` is a metadata update and is free. The materializations that fill them are not.
- **Failures and retries.** A step that fails with no successful materialization still costs 1 credit. A step that materializes some assets and then fails costs 1 plus 1 per asset it did materialize. Attempts from an op retry policy collapse into that one step charge. Launching the run again is a new set of steps.
- **What looks like a run but is free.** Asset checks, observations, sensor ticks, and a sensor that records an external materialization without launching a step do not consume credits. Record outside work as an observation when you do not need a materialization event.
- **Serverless on top.** The pricing FAQ adds $0.010 per minute of Serverless compute. Hybrid has no compute line because the agent runs in your environment. A credit spike and a minute spike are different meters. The 30-day trial is access to the product. It is not a statement that partitioned backfills are free after the trial.

## Sources

- [Credit usage](https://dagster.io/docs/deployment/dagster-plus/management/credit-usage) — accessed 2026-12-10
- [Dagster pricing](https://dagster.io/pricing) — accessed 2026-12-10
