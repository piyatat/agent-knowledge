---
id: agent-skills-open-standard
title: Agent Skills open standard (SKILL.md)
tags: [skills, mcp, tokens, architecture]
status: active
updated: 2026-12-06
when_to_use: Authoring portable SKILL.md packages or implementing skill discovery across Cursor/Claude/Codex-class agents
---

## Summary

Agent Skills is an open folder format: a directory with required `SKILL.md` (YAML frontmatter + markdown body) plus optional `scripts/`, `references/`, and `assets/`. Agents load **name + description** at startup (~100 tokens), the body on activation, and extra files only as needed. Claude’s **Skills API** (`/v1/skills` + Messages `container`) is a separate product surface — same folder idea, no sync ([`claude-skills-api`](../practices/claude-skills-api.md)).

## Notes

- Required frontmatter: `name` (1–64 characters, `a-z`, `0-9`, and hyphens only, no leading, trailing, or consecutive hyphens, and it must match the directory name) and `description` (1–1024 characters, what and when). Optional: `license`, `compatibility` (1–500 characters when present), `metadata` (a map of strings to strings), and experimental `allowed-tools` (a space-separated string, not an enforcement boundary).
- The specification and the overview do not assign install directories. Clients commonly use `.agents/skills/` plus their own trees; confirm the client note before assuming a path. Validate with `skills-ref validate`.
- Progressive disclosure: keep `SKILL.md` under ~500 lines / prefer <5000 tokens in the body; push long refs one level deep (`references/FOO.md`). Deep nested chains waste activation context.
- Description is the entire dispatch surface at rest — vague “helps with PDFs” misses; keyword-rich when-to-use text is the trigger. Complementary to (not a replacement for) MCP: skills teach procedure, MCP exposes live tools.
- Bundled `scripts/` are real code the agent may execute. Sandbox them. `allowed-tools` is experimental and client-dependent.
- Skills compose with code-mode: saving a working wrapper plus `SKILL.md` turns an ad-hoc script into a reusable capability.
- Do not assume one upload reaches Claude Code, claude.ai, and the Messages API. Copy the package per host; API execution also has no network / no pip ([`claude-skills-api`](../practices/claude-skills-api.md)).

## Sources

- [Agent Skills specification](https://agentskills.io/specification) — accessed 2026-12-06
- [Agent Skills overview](https://agentskills.io/home) — accessed 2026-12-06
- [Equipping agents with Agent Skills (Anthropic)](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills) — accessed 2026-08-22
