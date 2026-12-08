---
id: github-copilot-fleet
title: Copilot /fleet — parallel subagents vs coded workflows
tags: [github, orchestration, subagent, cli]
status: active
updated: 2026-12-08
when_to_use: Splitting a Copilot CLI or app task across parallel subagents with /fleet, or starting that split from the SDK
---

## Summary

**`/fleet`** (also `copilot --fleet`) is Copilot's model-driven parallel split in the Copilot app and Copilot CLI. The main agent breaks a prompt into subtasks, runs independent ones on subagents, and merges results. Each worker has its own context window. The SDK starts the same split with the experimental wire method `session.fleet.start` (`session.rpc.fleet.start`). This is not a coded dynamic workflow ([`github-copilot-dynamic-workflows`](../practices/github-copilot-dynamic-workflows.md)) and not GitHub Agentic Workflows ([`github-agentic-workflows`](../practices/github-agentic-workflows.md)).

## Notes

- **CLI.** A typical path is plan mode (Shift+Tab), then exit back to interactive execution and send `/fleet` with the plan. Fleet does not require autopilot. Name a custom agent with `@` in the prompt, or let Copilot pick one from the agent's description ([`github-copilot-custom-agents`](../practices/github-copilot-custom-agents.md)). `/tasks` lists the subagent work: Enter for details, x to kill, r to drop finished tasks. `--fleet` needs a prompt from `-i`, `-p`, or stdin, and cannot be combined with `--acp`. Each subagent calls a model on its own, so fleet can spend more GitHub AI credits than one agent doing the same job. Sequential work or overlapping files gain little. The parent still has to reconcile the result.
- **SDK.** The binding is experimental. Pin the SDK and the Copilot CLI runtime together. `result.started` means the split began. Typed helpers exist for Node.js, Python, Go, .NET, and Rust. The fleet-mode page says a Java binding for `session.fleet.start` was not in the Java SDK source on that branch. A plan-mode UI can return `autopilot_fleet` to leave the plan with parallel workers. `autopilot` is a single autonomous worker. `interactive` keeps the person in the loop. The docs describe SQL `todos` plus `todo_deps` as the runtime's coordination picture, and they also say it is still an open question whether that schema is a stable contract for SDK callers. Sub-agent lifecycle hooks do not yet carry a shared tool-call id that lines up with `subagent.*` events.
- **Plugins.** A CLI runtime started with `--plugin-dir` can register plugin agents as `task(agent_type=…)` workers that fleet may dispatch. That is runtime configuration, not an SDK registration helper. Hooks `preToolUse`, `postToolUse`, `subagentStart`, and `subagentStop` fire for sub-agent tool calls (runtime 1.0.52 notes on the fleet page).
- **Contrast.** Use fleet when each unit can finish without waiting on another unit's output. A dynamic workflow hard-codes stages and checkpoints. Scheduled repo automation belongs on `gh aw` or Copilot automations, not a CLI fleet left running.

## Sources

- [Speeding up task completion with /fleet](https://docs.github.com/en/copilot/how-tos/copilot-cli/use-copilot-cli/speed-up-task-completion) — accessed 2026-12-08
- [Delegating and parallelizing work with agents](https://docs.github.com/en/copilot/concepts/agents/copilot-cli/fleet) — accessed 2026-12-08
- [Fleet mode (Copilot SDK)](https://docs.github.com/en/copilot/how-tos/copilot-sdk/features/fleet-mode) — accessed 2026-12-08
- [Installing GitHub Copilot CLI](https://docs.github.com/en/copilot/how-tos/copilot-cli/set-up-copilot-cli/install-copilot-cli) — accessed 2026-12-08
