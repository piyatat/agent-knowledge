---
id: github-copilot-model-deprecations
title: Copilot model deprecations — Oct 2026 through Dec 14 pin updates
tags: [github, models, deprecation, routing]
status: active
updated: 2026-11-17
when_to_use: A Copilot chat/agent/completion pin or workflow names a retired model, or an admin model policy still lists Oct/Nov/Dec 2026 retirements
---

## Summary

GitHub retires **Copilot** models in waves across Chat, inline edits, Ask/Agent, and completions. **2026-10-02**, **2026-10-19**, and **2026-11-16** already shipped (Opus 4.8/5 and GPT-5.6 Terra). **2026-12-14** (announced 2026-11-13) still removes Fable 5, Haiku 4.5, Gemini 3.8 Flash / 4 Argon, Grok 4.6, and Kimi K3. Not Auto tiers ([`github-copilot-auto-model`](../practices/github-copilot-auto-model.md)), not HydraFusion ([`github-copilot-hydrafusion`](../practices/github-copilot-hydrafusion.md)), and not Codex’s GPT-5.5 ChatGPT-sign-in retirement ([`openai-codex-gpt-55-retirement`](../practices/openai-codex-gpt-55-retirement.md)). Script enablement with [`github-copilot-model-policy-api`](../practices/github-copilot-model-policy-api.md).

## Notes

- Removed 2026-10-02: Gemini 3.5 Flash / Gemini 3.6 Flash → Gemini 3.8 Flash; Kimi K2.7 Code → Kimi K3; Claude Opus 4.7 → Claude Opus 5.5.
- **Shipped 2026-10-19** (announced 2026-09-18; **replacement names updated on ship day**): Gemini 3.7 Flash → Gemini 3.8 Flash; GPT-5.5 / GPT-5.4 → **GPT-6.1 Sol** (not GPT-5.6 Sol); GPT-5.4 mini / GPT-5 mini → **GPT-6 Luna**; Grok 4.5 → **Grok 4.7** (not Grok 4.6). Update `-p`, custom agents, and pinned workflows.
- **Shipped 2026-11-16** (announced 2026-10-15): Claude Opus 4.8* → Claude Opus 5.5; Claude Opus 5 → Claude Opus 5.5; GPT-5.6 Terra → GPT-6.1 Sol or GPT-6 Luna. *Opus 4.8 **stays** for individual Copilot subscribers on **annual** plans; that exception is not documented for Business/Enterprise. Opus 5 is **removed from the model picker** but remains available for **runtime refusal fallback** through existing authorized access. Existing enterprise model policies still apply.
- Scheduled **2026-12-14** (announced 2026-11-13): Claude Fable 5 → Claude Fable 5.2; Claude Haiku 4.5† → Claude Haiku 5.5; Gemini 3.8 Flash → Gemini 4 Hydrogen; Gemini 4 Argon → Gemini 4 Carbon; Grok 4.6 → Grok 4.7; Kimi K3 → **to be announced**. †Haiku 4.5 **stays** for individual Copilot subscribers on **annual** plans (same shape as the Opus 4.8 exception). Hydrogen is GA for Pro / Pro+ / Max / Business / Enterprise ([`github-copilot-cli`](../practices/github-copilot-cli.md)).
- Enterprise/Business: alternatives under default model enablement turn on unless the admin disabled the global default or the specific model. If the global default is off, enable the replacement in Copilot model policy (UI or REST). Confirm the picker on VS Code and github.com. GitHub does not require you to delete the old names after deprecation.
- Auto routing still bills the **selected** model ([`github-copilot-auto-model`](../practices/github-copilot-auto-model.md)).

## Sources

- [GitHub Copilot models deprecated on October 19, 2026](https://github.blog/changelog/2026-10-19-github-copilot-models-deprecated-on-october-19-2026/) — accessed 2026-10-19
- [Upcoming deprecation of selected GitHub Copilot models in December](https://github.blog/changelog/2026-11-13-upcoming-deprecation-of-selected-github-copilot-models-in-december/) — accessed 2026-11-13
- [Gemini 4 Hydrogen in GitHub Copilot](https://github.blog/changelog/2026-11-13-gemini-4-hydrogen-in-github-copilot/) — accessed 2026-11-13
- [GitHub Copilot models deprecated on November 16, 2026](https://github.blog/changelog/2026-11-16-github-copilot-models-deprecated-on-november-16-2026/) — accessed 2026-11-17
- [Upcoming deprecation of selected GitHub Copilot models in mid-November](https://github.blog/changelog/2026-10-15-upcoming-deprecation-of-selected-github-copilot-models-in-mid-november/) — accessed 2026-10-19
- [Selected models in GitHub Copilot deprecated](https://github.blog/changelog/2026-10-02-selected-models-in-github-copilot-deprecated/) — accessed 2026-10-04
- [Upcoming deprecation of selected GitHub Copilot models in mid-October](https://github.blog/changelog/2026-09-18-upcoming-deprecation-of-selected-github-copilot-models-in-mid-october/) — accessed 2026-10-04
