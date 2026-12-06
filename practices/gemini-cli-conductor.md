---
id: gemini-cli-conductor
title: Conductor — checked-in spec tracks for coding agents
tags: [gemini, extensions, orchestration, planning]
status: active
updated: 2026-12-06
when_to_use: Checking in Conductor specs and plans for Gemini CLI, Antigravity, or Claude Code, instead of one-shot Plan mode
---

## Summary

**Conductor** is a spec-driven planning plugin: product context plus per-feature **tracks** whose specs and plans live as Markdown under `conductor/`. Gemini CLI Plan mode ([`gemini-cli-plan-mode`](../practices/gemini-cli-plan-mode.md)) is still the read-only approval mode and names Conductor as the reference custom workflow (`enter_plan_mode`, `ask_user`, `exit_plan_mode`, artifacts in the project `conductor/` directory). The published repo is now an agent plugin for Antigravity and Claude Code, not only a Gemini CLI extension. Not Claude `/plan` or Codex `/plan`.

## Notes

- Install is documented on the repository README (`links.get`). Antigravity uses its plugin install from that git URL. Claude Code adds the `gemini-cli-extensions/conductor` marketplace and installs the `conductor` plugin. The repo root is `plugin.json` plus `skills/` and `rules/`; there is no `gemini-extension.json` on main as of this check. A Google codelab last updated 2026-07-22 still tells Gemini CLI users to install that same git URL as an extension and says the extension has grown to Antigravity CLI and Claude Code. Treat the git URL as a supply-chain choice ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md), [`gemini-cli-extensions`](../practices/gemini-cli-extensions.md)).
- README commands are `/conductor:conductor-setup`, `/conductor:conductor-new-track`, `/conductor:conductor-implement`, `/conductor:conductor-status`, `/conductor:conductor-revert`, and `/conductor:conductor-review`. Setup writes `conductor/product.md`, `product-guidelines.md`, `tech-stack.md`, `workflow.md`, and `tracks.md`. A track writes `conductor/tracks/<id>/spec.md`, `plan.md`, and `metadata.json`. The codelab still shows the shorter Gemini CLI names `/conductor:setup`, `/conductor:newTrack`, `/conductor:implement`, and `/conductor:review`, and also an `index.md` in the track folder. Match the files the install actually wrote.
- Plan mode (page updated 2026-10-20) still describes Conductor as the workflow that switches to read-only planning, asks architectural questions, stores artifacts in `conductor/`, and hands off with `exit_plan_mode`. Stock Plan mode is one research-then-approve turn and stores its plan outside the repo unless you set a custom directory. Use Conductor when the unit of work should survive a new session as checked-in Markdown. Brownfield setup is still an interview that writes that context; it is not implicit memory ([`gemini-cli-auto-memory`](../practices/gemini-cli-auto-memory.md)).
- The README warns that reading specs and plans spends more tokens than a single chat, and that a git-aware revert understands tracks, phases, and tasks rather than only commit hashes. Natural-language prompts can trigger the same protocol when the host maps them to those skills.

## Sources

- [Conductor repository](https://github.com/gemini-cli-extensions/conductor) — accessed 2026-12-06
- [Plan Mode — Conductor](https://geminicli.com/docs/cli/plan-mode/) — accessed 2026-12-06
- [Plan and Build Apps with Gemini CLI Conductor](https://codelabs.developers.google.com/next26/advanced-planning) — accessed 2026-12-06
