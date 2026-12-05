---
id: github-copilot-auto-model
title: Copilot Auto — Efficiency, Balance, and Intelligence tiers
tags: [github, routing, cost, models]
status: active
updated: 2026-10-28
when_to_use: Choosing Copilot Auto Efficiency vs Balance vs Intelligence, or contrasting Auto with Copilot Fusion / Cursor Router
---

## Summary

**Copilot Auto** with task optimization picks **one** model per prompt from health/availability plus task complexity. **Tiers** (2026-09-14) bias that router toward cost, mixed, or quality — they do **not** change the model pool. **Copilot Fusion** (GA 2026-10-28) can call **several** models and replaces Auto on some surfaces ([`github-copilot-hydrafusion`](../practices/github-copilot-hydrafusion.md)). Not Cursor Router ([`cursor-router`](../practices/cursor-router.md)) and not pinning a model in the picker. JetBrains Fusion is rolling out as the Auto replacement; Eclipse/Xcode/Visual Studio Auto is the older reliability/availability router **without** these tiers.

## Notes

- Tiers: **Efficiency** (cost; straightforward work), **Balance** (cost, quality, latency; everyday), **Intelligence** (quality; hard tasks). All three still evaluate the prompt — a docstring request can land on a small model even on Intelligence. Billing is the **list price of the selected model**, with the usual **10% Auto discount** on paid plans. Admin/plan/FedRAMP/evaluation-model policies still shrink the pool.
- Surfaces with task optimization: GitHub.com Chat, VS Code, Copilot CLI, Copilot app, cloud agent. **Tiers themselves** are VS Code, CLI, and the Copilot app only (rolling out as of 2026-09-14). Cloud agent and github.com Chat get Auto without the three-tier UI. Hover/terminal/end-of-response shows which model ran.
- Cache: Auto switches only at **session start or after `/compact`**, not mid-task. Third-party agents (Codex / Claude in Copilot) can also pick Auto from a short supported-model list. Do not treat Auto as a way to bypass model allowlists.
- CLI **1.0.102** (2026-10-21): **prompt mode** (`-p` and piped stdin) honors **managed Auto** model selection — headless/scripted runs pick the enterprise/org Auto policy instead of ignoring it. Interactive `/model` Auto was already wired. VS Code on-device MAI Code can join Auto separately ([`vscode-on-device-models`](../practices/vscode-on-device-models.md)).
- CLI **1.0.104-0** (pre-release, 2026-10-23): when a **saved Auto preference is no longer available**, Auto falls back to its default preference instead of failing each turn. **1.0.104-2**: a managed model named **fusion** starts sessions on Auto and applies `fusionTier`. Research-preview Auto / HydraFusion / HydraFusion Max selections migrate to the matching **Fusion** effort (Standard / High / Max). Prefer Fusion when you want orchestration; keep Auto when the surface still exposes Efficiency/Balance/Intelligence and you want a **single** model. Not a pin table ([`github-copilot-model-deprecations`](../practices/github-copilot-model-deprecations.md)).

## Sources

- [About Copilot auto model selection](https://docs.github.com/en/copilot/concepts/auto-model-selection) — accessed 2026-09-16
- [Configure cost and quality in Copilot auto model selection](https://github.blog/changelog/2026-09-14-configure-cost-and-quality-in-copilot-auto-model-selection/) — accessed 2026-09-16
- [Cursor Router](https://cursor.com/docs/cursor-router) — accessed 2026-09-16
- [copilot-cli 1.0.102](https://github.com/github/copilot-cli/releases/tag/v1.0.102) — accessed 2026-10-21
- [copilot-cli 1.0.104-0](https://github.com/github/copilot-cli/releases/tag/v1.0.104-0) — accessed 2026-10-24
- [copilot-cli 1.0.104-2](https://github.com/github/copilot-cli/releases/tag/v1.0.104-2) — accessed 2026-10-24
- [About GitHub Copilot Fusion](https://docs.github.com/en/copilot/concepts/models/copilot-fusion) — accessed 2026-10-28
- [Route and orchestrate models with GitHub Copilot Fusion](https://github.blog/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/) — accessed 2026-10-28
- [GitHub Copilot in JetBrains Universe releases](https://github.blog/changelog/2026-10-28-github-copilot-in-jetbrains-universe-releases/) — accessed 2026-10-28

