---
id: llms-txt
title: llms.txt — curated Markdown index for agents
kind: protocol
tags: [docs, discovery, markdown, agents]
status: active
updated: 2026-12-12
when_to_use: Publishing a site index agents can fetch before scraping HTML, or choosing which llms.txt covers a path
---

## Summary

**llms.txt** is a community proposal, now **v2.1** (November 2026), for a small Markdown file that points agents at curated, LLM-readable pages. It can sit at `/llms.txt` or any subpath, and it covers URLs under that path. The most specific file wins. It is not an IETF or AAIF standard, not `robots.txt`, not `sitemap.xml`, and not a live `/ask` endpoint ([`nlweb-site-mcp`](../practices/nlweb-site-mcp.md)).

## Notes

- **Shape, in order:** optional BOM; a required H1 (site or project name); an optional blockquote summary; an optional standalone `Base URL:` line; zero or more guidance blocks; then zero or more H2 sections. Guidance may include paragraphs, lists, code, and H3 or deeper subheadings. H1 and H2 are reserved, so a parser can keep those subheadings in the preamble. Each H2 section may open with a short summary paragraph, then a list of `[name](url)` items, optionally followed by `: notes`. v2.1 drops the old **Optional** section convention; use an ordinary heading instead.
- **Relative links.** A link may be absolute, or relative to `Base URL:` when that line is present. Parsers append a trailing `/` if it is missing. With no `Base URL:`, relative links resolve against the URL the file was fetched from. A file read from disk, pasted into a prompt, or fetched from a mirror does not have that fetch URL, so relative links need `Base URL:`.
- **Finding Markdown.** v2 allows two twins of a page: `.md` appended to the full URL (`page.html.md`) or the extension replaced (`page.md`). Extension-less URLs use `index.html.md` or `index.md`. Recommend `rel="alternate" type="text/markdown"` for the Markdown twin and `rel="describedby"` for the llms.txt that covers the page, as an HTML link or an HTTP `Link` header. The header works for non-HTML responses and can be set at the CDN. Point the index links at those Markdown versions.
- **Where it sits:** any path, like `index.html`, so a project site on a shared host can publish `/docs/llms.txt` without writing `/.well-known/`. Agents are expected to read the index, then fetch only the links they need. The file itself should stay small.
- **What it is not:** `robots.txt` is an access policy for crawlers. `sitemap.xml` lists indexable human pages, often too many to fit in context, and usually omits Markdown twins and off-site references. llms.txt is fetched on demand while an agent answers a question. Training crawls may also read it; that is not the design center.
- **Who emits one:** Mintlify and GitBook generate a file for hosted docs. The proposal also names Yoast, AIOSEO, and Wix generators, plus VitePress, Docusaurus, and Drupal plugins. OpenAI, Anthropic, and Gemini publish llms.txt for their own developer docs. Chrome Lighthouse checks for one in its agentic browsing audits.
- **Alternatives:** WebMCP ([`webmcp-browser-tools`](../practices/webmcp-browser-tools.md)) when the page should expose callable tools, not a reading list. An MCP server card ([`mcp-server-cards`](../practices/mcp-server-cards.md)) when the client needs transport metadata before connecting. `AGENTS.md` ([`agents-md-open-format`](../practices/agents-md-open-format.md)) for instructions to a coding agent inside a repo, not a public site map.
- **Caveats:** the H1 is the only required section. A file that is only a dump of every URL misses the point. Descriptions should say what the linked page is for. The spec is still an informal proposal.

## Sources

- [The /llms.txt file, v2.1](https://llmstxt.org/) — accessed 2026-12-12
- [llms.txt changes, v2 and v2.1](https://llmstxt.org/changes) — accessed 2026-12-12
