---
id: github-spec-kit
title: GitHub Spec Kit — spec-driven skills for any coding agent
tags: [github, skills, orchestration, planning]
status: active
updated: 2026-12-08
when_to_use: Installing Spec Kit so a coding agent follows a checked-in specify-plan-tasks process instead of Conductor or a Claude workflow
---

## Summary

**GitHub Spec Kit** installs agent skills so a coding agent follows a checked-in process instead of an ad-hoc prompt. Core Spec-Driven Development is **Specify, Plan, Tasks, Implement, Converge**. Bug fixing and idea assessment are bundled, opt-in extensions, not required phases of that core path. It is not Gemini Conductor ([`gemini-cli-conductor`](../practices/gemini-cli-conductor.md)), not Claude dynamic workflows ([`claude-code-workflows`](../practices/claude-code-workflows.md)), and not GitHub Agentic Workflows ([`github-agentic-workflows`](../practices/github-agentic-workflows.md)).

## Notes

- **Where it comes from.** The install page names two maintainer channels: a source install from the `github/spec-kit` repository, pinned to a release tag (the recommended route; the page's example tag is `v0.12.11`), and the PyPI package `specify-cli`. Python **3.11+**. `specify version` shows that the command runs; it does not say whether that binary came from PyPI or GitHub. A PyPI install that is already present stays on that version until the same tool upgrades it. A second tool can leave the old `specify` first on `PATH`. The page says **0.1.6** rejects `--integration` (`No such option: --integration`) and that `specify init --ai` then fails with `No matching release asset found`. `specify self check` is read-only. This note does not repeat the install commands.
- **Init.** Interactive init asks for an integration. Non-interactive init, including CI, defaults to **GitHub Copilot** unless you pass `--integration`. `--ignore-agent-tools` skips the agent executable check. A non-empty directory needs `--force` after the existing-project guide. Script variants are Bash, PowerShell, and Python. Windows defaults to PowerShell; other systems default to Bash. Windows PowerShell 5.1 still works; the install page says that support will be deprecated in the next point release and that PowerShell 7 is not required yet.
- **Integrations, read 2026-12-08.** The home page (last updated 4 November 2026) lists **43** integration options: **41** coding-agent integrations, plus `generic` and `none` for agent-neutral scaffolding. Process steps run in the agent chat. The reference writes `/speckit.specify` (dots). Copilot's default skills mode uses `/speckit-specify` (hyphens). The same page says Codex and ZCode use `$speckit-*`, and Kimi uses `/skill:speckit-*`. Only `/speckit.specify` is strictly required before `/speckit.plan`.
- **Artifacts.** The active feature is `.specify/feature.json`. The cheat sheet says switching Git branches alone does not change it. Constitution, spec, plan, tasks, and checklists live under the feature. `/speckit-analyze` is read-only across spec, plan, and tasks. `/speckit-implement` counts checklist boxes and **asks** before continuing when any are unchecked; it must not change those markers. Checked custom-checklist items mean a reviewer accepted the requirement, not that the code is done. `/speckit-converge` is append-only: it never edits code, and its only write is new tasks on `tasks.md`. It reports Converged, or how many tasks it appended.
- **Extensions.** Home page counts on 4 November 2026: **186** community extensions and **42** community presets. You can host a private catalog. The home page also mentions an experimental local stdio MCP server for Specify operations. Treat third-party extensions like skills you chose to run ([`malicious-skills-supply-chain`](../failure-modes/malicious-skills-supply-chain.md)). Idea assessment can finish without implementation. The home page calls that decision go, clarify, or stop. The cheat sheet's decide step uses go, needs-clarification, or kill.

## Sources

- [GitHub Spec Kit](https://github.github.com/spec-kit/) — accessed 2026-12-08
- [Installation Guide](https://github.github.com/spec-kit/installation.html) — accessed 2026-12-08
- [Spec-Driven Development Quickstart](https://github.github.com/spec-kit/quickstart.html) — accessed 2026-12-08
- [Spec Kit cheat sheet](https://github.github.com/spec-kit/cheat-sheet.html) — accessed 2026-12-08
- [Agentic SDD](https://github.github.com/spec-kit/reference/agentic-sdd.html) — accessed 2026-12-08
