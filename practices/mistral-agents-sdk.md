---
id: mistral-agents-sdk
title: Mistral Agents SDK — Python harness and Studio deploy
kind: tool
category: agent-frameworks
product: Mistral
tags: [mistral, sdk, python, orchestration]
status: active
updated: 2026-12-15
when_to_use: Building a Python agent with the Mistral Agents SDK, where an in-process session dies with the process and a Studio deploy keeps it
---

## Summary

The **Mistral Agents SDK** is the Python harness for Managed Agents. PyPI currently lists **mistralai-agents 1.2.1** (Python **>=3.12, <3.15**). You import `mistralai.agents`. The same agent runs in your process, on servers you host (`mistral agents serve`), or on Mistral (`mistral agents deploy`). Managed Agents and the SDK are still in **public preview**. This is the harness, not the Vibe coding CLI ([`mistral-vibe`](../practices/mistral-vibe.md)).

## Notes

- **Access.** The quickstart is the install page in `links`. It offers a shell installer for the `mistral` CLI. This note does not repeat that installer. Python **3.12, 3.13, or 3.14**, the standard build (not free-threaded 3.14t). The manual-install example on that page still prints **1.2.0** and pins `>=1.2.0,<1.3`, which includes the 1.2.1 release on PyPI. The SDK reads `MISTRAL_API_KEY`. The overview’s hello-world model name is `mistral-large-4`. The quickstart project uses `mistral-large-latest`. The Agents and Conversations API (`client.beta.agents`) is the older surface this SDK replaces.
- **Where it runs.** In-process, the session lives in the program and ends with it. A sandbox, if you add one, is a Docker container beside that process. `mistral agents serve` runs the harness and tools on your servers while Mistral stores the session. `mistral agents deploy` builds a pushed GitHub commit (the GitHub connector must be connected) and Mistral runs the worker. The generated container command is `agents run-worker`. One error string on the deploy page still says `agents serve`. The name on the agent is what the deployment is keyed on. A later deploy of the same name replaces it. Call a deployed agent with `Agent.load_from(agent_name=...)`.
- **Deploy constraints.** The platform builds the commit you pushed, not the working tree, and it refuses a deploy whose Dockerfile is missing from that commit. A generated Dockerfile also needs `pyproject.toml`, `uv.lock`, and `.python-version` in the commit. Without a terminal, pass `--yes` or the command writes nothing and stops. The image installs the locked SDK, which can differ from the CLI that ran the deploy. `COPY . .` will bake a `.env` into a layer unless a `.dockerignore` excludes it. Secrets are `--secret-binding` references (`secret:workspace:<id>`), created in the workspace first. A raw value is rejected. Build-args still land in image history.
- **Authz.** Deploy needs a workspace role with Workflows access. The page’s examples are Developer and Workspace Contributor. A workspace admin assigns the role. A `MistralSandbox` also needs the `cloud_user` role. An agent that acts as the user who starts the session deploys hardened. `--no-hardened` on that agent means the worker cannot register and the deployment does not start. Hardening stays until `mistral agents shutdown` and a new deploy.
- **Sessions and traces.** A deployed session frees its sandbox after **4 hours** idle and ends **24 hours** after its first run. `AGENTS_SDK_IDLE_TIMEOUT_SECONDS` and `AGENTS_SDK_LIFETIME_LIMIT_SECONDS` raise those, up to caps the deploy page points at and does not print. Studio tracing is on by default and includes prompt and completion content. Redaction is pattern-based and can miss a secret. `AGENTS_SDK_STUDIO_TRACING_INCLUDE_CONTENT=0` drops content. `AGENTS_SDK_STUDIO_TRACING_ENABLED=0` drops spans. `AGENTS_SDK_TELEMETRY_ENABLED=0` drops usage reports, which otherwise contain token counts and no prompt content. An org that disabled Studio observability gets no traces either way.
- **Alternatives.** Vibe ([`mistral-vibe`](../practices/mistral-vibe.md)) when the job is the coding CLI. The OpenAI Agents SDK ([`openai-agents-sdk`](../practices/openai-agents-sdk.md)) or Pydantic AI ([`pydantic-ai`](../practices/pydantic-ai.md)) when the model provider is not Mistral. Inngest ([`inngest`](../practices/inngest.md)) when you want durable steps on infrastructure you already run.
- **Caveats.** Preview changes can break callers. An in-process session dies with the process, including across an approval wait. A managed deploy’s shell environment is the image, not the laptop that ran the deploy.

## Sources

- [Managed Agents](https://docs.mistral.ai/studio/agents/overview) — accessed 2026-12-15
- [Agents SDK quickstart](https://docs.mistral.ai/studio/agents/getting-started/quickstart) — accessed 2026-12-15
- [Let Mistral host the agent](https://docs.mistral.ai/studio/agents/learn/where-it-runs/deploy) — accessed 2026-12-15
- [mistralai-agents on PyPI](https://pypi.org/project/mistralai-agents/) — accessed 2026-12-15
