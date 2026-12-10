---
id: github-copilot-hydrafusion
title: Copilot Fusion — Standard, High, and Max (was HydraFusion)
tags: [github, routing, models, cost]
status: active
updated: 2026-12-10
when_to_use: Choosing Copilot Fusion Standard, High, or Max, where High and Max are absent from the Free and Pro individual plans
---

## Summary

**GitHub Copilot Fusion** is a runtime router and orchestrator. You pick an effort level. Fusion picks models and a pattern (single, cascade, or critique) per prompt, then returns one answer. It grew out of Project HydraFusion and Copilot Auto. It is not pinning one model, and not Cursor Router ([`cursor-router`](../practices/cursor-router.md)). Preview names HydraFusion and HydraFusion Max migrate to the matching Fusion effort. There is no separate Fusion fee. Paid plans get **30% off** the model costs of Fusion calls **through 2026-12-31**. The older 2026-11-30 end date is no longer what the concepts page says.

## Notes

- Pick **Copilot Fusion** in the model picker, then an effort. **Standard** balances cost, quality, and latency and selects one model for the task. **High** is for substantial, well-scoped work and may add review calls. **Max** is the deepest reasoning. **Fusion Fast** is not user-selectable and is only for VS Code inline chat. Hover the effort name under a reply to see which models ran. Fusion has no context window of its own. The UI shows a conservative value from the smallest model in the pool. Routing stays on cache boundaries and large complexity jumps, and it also considers current system health.
- Patterns are chosen per prompt, not per session. **Single** is one model. **Cascade** is a cheaper draft plus a judge that accepts or escalates. **Critique** is a draft plus parallel critics, then a revision by the original model. Extra model calls happen only when the task warrants them. Intermediate drafts stay hidden. Fusion does not start subagents. If it discards a draft, workspace edits that draft already made are not undone.
- Generally available surfaces on the concepts page: **VS Code**, **Visual Studio**, **Copilot CLI**, the **Copilot app**, **JetBrains IDEs**, **Copilot in the cloud on GitHub.com**, and **GitHub Mobile**. The individual plan comparison includes Standard and Fast on Free, Pro, Pro+, and Max. High and Max are included on Pro+ and Max and are not included on Free or Pro. The concepts page also has columns for Student, Business, and Enterprise. Those cells did not come through as text on the fetch, so this note does not assign High or Max to those plans.
- Billing is the list price of every model call in the workflow. High and Max can cost more than Standard because they may call several models. The main conversation stays on one model when possible so the prompt cache still applies. Reviewers get only the context they need.
- The pool is models the plan and the enterprise or org policy allow. Fusion also leaves out models excluded for data residency, FedRAMP, or evaluation use. Admins can disable a model for Fusion without disabling it for everyone, and can set Fusion as the managed default ([`github-copilot-model-policy-api`](../practices/github-copilot-model-policy-api.md)). If none of the pool is available, Fusion disappears from the picker.
- Local models, public preview, **Standard only**: on a qualifying Windows machine, MAI Code 1.1 Flash installed from Copilot CLI, the Copilot app, or VS Code can be chosen when it fits. In Copilot CLI, Qwen3.8 Flash Next installed through a local provider and identified as `qwen3.8-flash-next-local` can be chosen on Windows, macOS, and Linux. Experimental features have to be on (the app setting Local model auto routing, or the CLI experimental switch). See [`github-copilot-cli-local-models`](../practices/github-copilot-cli-local-models.md).

## Sources

- [About GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion) — accessed 2026-12-10
- [Getting started with a GitHub Copilot plan](https://docs.github.com/en/copilot/how-tos/manage-your-account/get-started-with-a-copilot-plan) — accessed 2026-12-10
- [GitHub Copilot plans](https://github.com/features/copilot/plans) — accessed 2026-12-10
