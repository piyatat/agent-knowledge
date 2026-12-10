---
id: dagster-plus
title: Dagster+ — hosted control plane for Python data assets
tags: [dagster, workflows, python, credits]
kind: service
status: active
updated: 2026-12-10
when_to_use: Scheduling Python data assets on Dagster+, where each step and each materialization spends a credit and Serverless also bills per minute
---

## Summary

**Dagster+** is Dagster's hosted control plane for scheduling and watching Python data assets. Sign-up is Google, GitHub, or a one-time email link, and the new organization starts on a **30-day trial**. **Serverless** runs your code in Dagster+, so the tools you orchestrate get credentials that Dagster+ can use. **Hybrid** keeps execution in an agent you run (Kubernetes, ECS, Docker, Azure, or local) and leaves the control plane hosted. Prefect ([`prefect`](../practices/prefect.md)) meters a free Hobby plan by deployments and serverless minutes. Dagster+ Solo and Starter are a monthly base plus a per-credit price. A backfill that materializes every partition is the usual surprise ([`dagster-plus-credit-and-rerun`](../failure-modes/dagster-plus-credit-and-rerun.md)).

## Notes

- **Prices on the pricing FAQ.** Solo is $10 a month plus $0.040 per credit. Starter is $100 a month plus $0.035 per credit. Serverless compute is an extra $0.010 per minute. Hybrid has no compute charge. Pro is the sales plan (the comparison ends in Request a Demo). The FAQ says cards are accepted on Start and Solo. The plan card is named Starter, not Start. Pro can be invoiced. Annual credit purchases are described as a Pro conversation, not a self-serve checkout.
- **What a credit is.** The credit-usage guide counts 1 credit per step, whether or not it materializes an asset and whether it succeeds or fails, plus 1 credit per asset materialization that step emits. One step that materializes one asset or one partition is 2 credits. Each further asset in that step is 1 more. A plain op is 1. An observable source asset execution is 1. Asset checks, observations, sensor evaluations, and a sensor that only reports an external materialization are 0. The pricing FAQ's shorter definition, materializations plus ops executed, matches that sum.
- **Retries.** Retrying a step inside the same run does not add another step credit. Re-executing the run creates new step executions and spends credits again. A failed step still costs its step credit. Assets it never materialized do not. Insights can show a fractional credit per asset when one step's credit is split across keys. The total is unchanged.
- **Agents.** The pricing table marks the Dagster MCP server as Preview on Solo, Starter, and Pro. The same table lists open-source Dagster skills for Claude Code, Cursor, and Codex. Branch deployments and declarative automation are rows on that comparison. This note does not treat a blank cell as a promise that a row is included.

## Sources

- [Dagster+ sign-up](https://dagster.plus/signup) — accessed 2026-12-10
- [Getting started with Dagster+](https://dagster.io/docs/deployment/dagster-plus/getting-started) — accessed 2026-12-10
- [Dagster pricing](https://dagster.io/pricing) — accessed 2026-12-10
- [Credit usage](https://dagster.io/docs/deployment/dagster-plus/management/credit-usage) — accessed 2026-12-10
