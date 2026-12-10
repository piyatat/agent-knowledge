---
id: github-agentic-workflows
title: GitHub Agentic Workflows — markdown compiled to Actions
tags: [github, automations, ci, orchestration]
status: active
updated: 2026-12-10
when_to_use: Authoring a .md + .lock.yml agentic workflow with gh aw, or contrasting it with Copilot automations
---

## Summary

**GitHub Agentic Workflows** compile a Markdown file in `.github/workflows/` (YAML frontmatter + natural-language instructions) into a hardened GitHub Actions `.lock.yml`. An AI engine (Copilot default, or Claude, Codex, or Gemini, per the creating guide) runs in a firewalled Actions job. The 2026-10-28 changelog calls this **generally available** on github.com for GitHub Free, Team, and Enterprise; a Copilot license is required only for the default Copilot engine. The concept and creating pages opened on 2026-12-10 do not label the feature public preview. Not a Copilot cloud-agent automation ([`github-copilot-automations`](../practices/github-copilot-automations.md)), not a CLI dynamic workflow ([`github-copilot-dynamic-workflows`](../practices/github-copilot-dynamic-workflows.md)), and not a hand-written Actions step that shells out to a coding agent.

## Notes

- The GitHub CLI extension is `github/gh-aw`. The creating guide requires GitHub CLI 2.0.0 or later, authenticated with the `repo` and `workflow` scopes. CLI 2.90.0 or later prompts to install the extension when an `aw` command runs and it is missing. The same guide's first-repo setup adds authoring skills, instructions, and a custom agent. Create via a coding agent with the `agentic-workflows` skill, the GitHub UI, or by hand. Commit **both** the `.md` and compiled lock file on the default branch, then recompile after frontmatter edits. Run from the Actions tab or the CLI. Importing from another repo stores `source:` so a later update can pull upstream; skip remotes marked `private: true`, and treat imports as code.
- Frontmatter: `on` (Actions-style or helpers like `daily` / `weekly on monday`), `permissions` (default read-all), `safe-outputs` (only declared writes: `create-issue`, `add-comment`, `create-pull-request`, …), `engine` (`copilot` | `claude` | `codex` | `gemini`), optional `tools`, `network`, `max-ai-credits` (default 1,000 AIC/run; `1 AIC = $0.01`). Body is the agent prompt.
- Guardrails: read-only token by default; writes only through validated safe-outputs; secrets stay in downstream jobs, not the agent runtime; proposed outputs go through threat detection; firewalled runner. Still review PRs the workflow opens.
- Auth / billing: Actions minutes + engine inference. Org Copilot: enable “Copilot CLI” + “Allow use of Copilot CLI billed to the organization”, then `permissions.copilot-requests: write` so `GITHUB_TOKEN` pays the org (`COPILOT_GITHUB_TOKEN` ignored for those requests). Personal repos / missing org grant: `COPILOT_GITHUB_TOKEN` (fine-grained PAT, Copilot Requests read). Third-party engines: `ANTHROPIC_API_KEY` / `OPENAI_API_KEY` / `GEMINI_API_KEY`. Inspect: `gh aw logs`, `gh aw audit RUN-ID` (AIC estimates, not invoices).
- GA extras (since preview): ARC + Docker-in-Docker; `gh aw forecast` (no longer experimental; includes threat-detection credits and monthly ranges); per-workflow model provider + refreshed model inventory; `gh aw add-wizard` templates; model router by task type/difficulty; tighter isolation (Cloud Hypervisor or NVX micro-VM; enclaves for cross-repo). Prefer this over raw `copilot --yolo -p` in a workflow step. Contrast: Copilot **automations** are unsaved-to-git cloud-agent prompts on one repo; **dynamic workflows** are in-session extension programs.

## Sources

- [GitHub Agentic Workflows generally available](https://github.blog/changelog/2026-10-28-github-agentic-workflows-generally-available/) — accessed 2026-12-10
- [About GitHub Agentic Workflows](https://docs.github.com/en/copilot/concepts/agents/about-github-agentic-workflows) — accessed 2026-12-10
- [Creating GitHub Agentic Workflows](https://docs.github.com/en/copilot/how-tos/github-agentic-workflows/creating-github-agentic-workflows) — accessed 2026-12-10
- [Your first agentic workflow](https://docs.github.com/en/copilot/how-tos/github-agentic-workflows/quickstart) — accessed 2026-10-30
- [Develop agentic workflows in GitHub Actions](https://docs.github.com/en/actions/tutorials/develop-agentic-workflows-in-github-actions) — accessed 2026-10-30

