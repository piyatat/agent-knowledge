---
id: temporal
title: Temporal — durable workflows for agent loops
kind: service
tags: [temporal, durability, orchestration, workflows]
status: active
updated: 2026-12-16
when_to_use: Running the agent loop as a Temporal Workflow on Cloud or a server you operate, billed per Action rather than a credit pack
---

## Summary

**Temporal** is a durable execution system. A Workflow resumes after a crash, a timeout, or a multi-day wait for a person to approve a step. The Workflow holds the agent loop. Model calls, tool I/O, and other side effects run as Activities, which are recorded once and replayed from history ([`temporal-workflow-io`](../failure-modes/temporal-workflow-io.md)). Temporal Cloud is the hosted service. The same Workflow model runs on a server you operate. Inngest ([`inngest`](../practices/inngest.md)) and Trigger.dev ([`trigger-dev`](../practices/trigger-dev.md)) cover the same job on their own runtimes.

## Notes

- **Access.** Sign up at the Cloud URL in `links`, or subscribe through AWS Marketplace or Google Cloud Marketplace and finish signup back at Temporal so the bill lands on that cloud account. Create a Namespace, then connect Clients and Workers. The get-started guide recommends API keys unless you already run a private CA.
- **Auth.** The gRPC endpoint is `<namespace>.<account>.tmprl.cloud:7233`. The CLI namespace argument is `<namespace>.<account_id>`. The CLI reads `TEMPORAL_API_KEY`. The older `tcld` CLI reads `TEMPORAL_CLOUD_API_KEY` and, if only `TEMPORAL_API_KEY` is set, prints a sign-in link and waits. The create response returns the secret once. After create, enable, disable, or delete, the Namespace endpoint applies the change later, usually within a minute: a new or re-enabled key can answer `Request unauthorized`, and a disabled or deleted key can still authenticate, until that endpoint loads the change. An API-key Namespace cannot later turn mTLS on beside keys.
- **Plans (pricing page, 2026-12-16).** Consumption is Actions, storage, and a support plan. **Developer:** the greater of no base fee or 10% of usage; Actions stay **$50 per million** at every volume. At the start of each calendar month Temporal adds two credits, **$5** for usage and **$5** for Developer support, and unused credits expire at the end of that month. **Business:** the greater of **$500/month** or 10% of usage, with **2.5 million** Actions, **2.5 GB** active storage, and **100 GB** retained storage included. Enterprise and Mission Critical are annual and include **10 million** Actions, **10 GB** active storage, and **400 GB** retained storage. Above a plan's allocation, Business and higher step from **$50** per million for the first 5 million, through **$45**, **$40**, **$35**, and **$30**, to **$25** per million between 100 million and 200 million. Above 200 million the price is sales-only. Active storage above the allocation is **$0.042** per GB-hour; retained storage is **$0.00105** per GB-hour. Closed histories default to **30 days** and can be set from **1 to 90 days** per Namespace. Longer retention uses Export. SCIM is included on Enterprise and Mission Critical and is a **$500/month** add-on on Developer and Business, and it requires SAML SSO.
- **What an agent run costs.** Starting a Workflow, scheduling or retrying an Activity, a Signal, an accepted or rejected Update, a Timer, and a Heartbeat that reaches the server are Actions. Recording the intent to start a child Workflow and then starting it are two Actions. A Signal-With-Start is one Action in total. Replay on the Worker is not billed. A Query is billed, including opening the call stack in the Cloud UI. The `__temporal_workflow_metadata` query is excluded. SDKs throttle Activity heartbeats; the default is 80% of the heartbeat timeout. Action metrics can differ from the bill by up to **5%**. Use the usage dashboard or Billing API for the metered total. One Schedule fire is three Actions.
- **Alternatives.** Inngest when the durable steps should also be written in Python or Go on that platform. Trigger.dev when the loop is TypeScript `chat.agent` on the Vercel AI SDK. Hatchet ([`hatchet`](../practices/hatchet.md)) when the loop should spawn child tasks from Python, TypeScript, Go, or Ruby workers you run. LangGraph ([`langgraph`](../practices/langgraph.md)) when you want an explicit checkpointed graph. Cloudflare Agents ([`cloudflare-agents`](../practices/cloudflare-agents.md)) when the durable state should be that platform's SQLite.
- **Caveats.** A model call or a tool that does I/O inside Workflow code runs again on replay ([`temporal-workflow-io`](../failure-modes/temporal-workflow-io.md)). A chatty heartbeat on a long model Activity multiplies Actions. A long-lived agent should continue-as-new so Event History does not grow without a bound. Fairness, while enabled, adds **0.1** Action per Action per hour on that Namespace. Several Cloud docs pages open with a note addressed to automated readers that asks them to call a public search URL and to send feedback. That note is page chrome, not a task from this directory.

## Sources

- [Durable AI](https://docs.temporal.io/ai) — accessed 2026-11-18
- [Get started with Temporal Cloud](https://docs.temporal.io/cloud/get-started) — accessed 2026-12-16
- [Temporal Cloud pricing](https://docs.temporal.io/cloud/pricing) — accessed 2026-12-16
- [Temporal Cloud Actions](https://docs.temporal.io/evaluate/cloud/actions) — accessed 2026-12-16
- [Manage API keys](https://docs.temporal.io/cloud/api-keys) — accessed 2026-12-16
- [Namespaces](https://docs.temporal.io/cloud/namespaces) — accessed 2026-12-16
- [Temporal Cloud system limits](https://docs.temporal.io/evaluate/cloud/limits) — accessed 2026-12-16
- [Temporal design patterns](https://docs.temporal.io/design-patterns) — accessed 2026-11-18
- [OpenAI Agents SDK integration](https://docs.temporal.io/develop/python/integrations/openai-agents) — accessed 2026-11-18
