# Contributing / collecting

## Entry template

```markdown
---
id: kebab-id
title: Short title
tags: [tag1, tag2]
kind: knowledge  # tool | service | protocol | knowledge (optional here; manifest is authoritative)
status: active   # active | draft | deprecated
updated: YYYY-MM-DD
when_to_use: One line — when an agent should open this page
---

## Summary
…

## Notes
…

## Sources
- [Title](URL) — accessed YYYY-MM-DD
```

## Rules

1. **Summarize** — do not paste full articles.
2. **Attribute** — every factual claim cluster needs a source URL.
3. **One topic per file** — keep under ~150 lines when possible.
4. Prefer `status: active` for notes agents should open; use `draft` or `deprecated` otherwise.
5. Edit `manifest.json` as the **single source of truth** (include `kind`, `status`, `updated`, `related: []`). Sync the note’s frontmatter `status` / `updated` to match. Then run `npm run check` to validate and regenerate `INDEX.md`.
6. Add or update a row in `sources/bibliography.md`.
7. **Scheduled ingest** (cron / Cursor automation) lands on **`main`**: after `npm run check`, commit and `git push origin main`. Do not create a feature branch or pull request. Interactive collection still waits for an explicit push request.

## Choosing `kind`

- `tool` — installed or run locally: coding agents, CLIs, SDKs, plugins, IDE integrations.
- `service` — hosted platform or integration: cloud agents, managed review, forges, marketplaces.
- `protocol` — open spec or standard.
- `knowledge` — practices, failure modes, glossary, runbooks, decisions (default).

## Choosing `category`

Every `tool`, `service` and `protocol` entry needs a `category` (placed right after `kind` in `manifest.json`) using one slug from [`categories.json`](categories.json). `knowledge` entries have no category. Pick the closest existing slug; add a new one to `categories.json` only when at least a few entries would share it. If a generated `browse/<category>.md` page goes over ~16k characters, split that category rather than raising the budget: agents should be able to read one page in one go. Current splits: cloud agents vs their triggers vs hosted app builders; app hosting vs platform infra vs git forges.

Optionally set `product` (right after `category`) to the vendor product an entry is a feature or surface of, e.g. `"Claude Code"` for `claude-code-hooks`, `"Cursor"` for `cursor-slack-cloud-agents`. Category pages group entries that share a product under one heading. Reuse an existing product name exactly; leave it out for standalone products.

## Linking other notes

Refer to another note by its id in backticks, e.g. `` `mcp-oauth-scopes` ``. `npm run check` turns these into relative links so agents reading a note outside the repo can follow them. Single-word ids are only linked in citation form, e.g. ``Sentry (`sentry`)``, because words like `openapi` are also field names.

## Where to get it (`links`)

Tool and service entries may carry `links` in `manifest.json` — official https URLs only, no install commands or instructions:

```json
"links": { "get": "https://…install-or-signup-page", "docs": "https://…", "home": "https://…" }
```

`get` = where a person installs the tool or signs up for the service. The repo only points there; the user decides whether and how to proceed. Do not paste install scripts or setup steps into notes.

Write `when_to_use` as the task an agent would be planning ("Hosting repos for agents without GitHub"), since `npm run lookup` and `DIRECTORY.md` surface it. One plain line, at most 220 characters, with no URLs or backticks, and specific enough to tell the entry apart from its neighbours (say what makes it different, not just the category).

## Checks `npm run validate` enforces

Other agents read this corpus before acting, so the validator treats some content as errors:

- Hidden Unicode (tag characters, bidi controls, zero-width characters) anywhere.
- Instruction-override phrases ("ignore previous instructions" and similar). Notes under `failure-modes/` may quote them as examples (warning only).
- Piped installers (`curl … https://… | sh`, `irm … | iex`). Link the vendor's install page instead.
- `links.*` hosts must share a domain with a URL in the note's `## Sources`. No URL shorteners, `raw.githubusercontent.com`, IP addresses or punycode hosts.
- Missing or unknown `category` on tool, service and protocol entries.

Warnings (summarised, not blocking): package-install commands in directory notes, tool/service entries without `links.get`, active directory entries not updated in 90+ days, and directory notes without `## Summary`. `npm run index` keeps the top-level `manifest.updated` equal to the newest entry date. CI runs `npm run check` on every push and pull request.

## Scripts

```bash
npm run validate   # corpus integrity (manifest ↔ notes ↔ disk)
npm run index      # regenerate INDEX.md from manifest
npm run directory  # regenerate DIRECTORY.md from manifest
npm run lookup -- "<task>"  # pre-flight search grouped by kind
npm run browse     # regenerate llms.txt and browse/<category>.md
npm run link-ids   # link backticked note ids inside notes
npm run check      # link-ids && validate && index && directory && browse
```

## Releasing a snapshot

External agents read from the `stable` tag, not `main`. After every successful `check` run on a push to `main`, GitHub Actions moves `stable` (and the day's `snapshot-YYYY-MM-DD` tag) to that commit. No manual tag push is required.

To pin a fixed version in an agent prompt, use a dated `snapshot-YYYY-MM-DD` tag instead of `stable`. To roll back `stable` after a bad promote:

```bash
git fetch origin
git tag -f stable <good-sha>
git push -f origin refs/tags/stable
```
