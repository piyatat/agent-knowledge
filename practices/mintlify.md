---
id: mintlify
title: Mintlify — hosted docs with a shared AI credit pool
tags: [mintlify, docs, credits, autopilot]
kind: service
status: active
updated: 2026-12-10
when_to_use: Publishing a docs site on Mintlify, where assistant and Autopilot credits are pooled across projects and an unclaimed agent deploy expires in a day
---

## Summary

**Mintlify** hosts a documentation site from a `docs.json` project. A person creates an account at the app sign-up page with Google or email. AI features on Pro and Enterprise spend one organization-wide credit balance. The Free plan includes no credits and cannot buy them. Sanity ([`sanity`](../practices/sanity.md)) is a structured content backend. Mintlify is the published docs site, including an assistant and Autopilot that open pull requests. An agent-created site that nobody claims is deleted after 24 hours ([`mintlify-unclaimed-site-and-credits`](../failure-modes/mintlify-unclaimed-site-and-credits.md)).

## Notes

- **Credits.** Every Pro plan in the organization adds 10,000 credits a month to one shared balance. Two Pro projects start the month at 20,000. Unused credits roll forward up to half, so a month can hold at most 1.5 times the monthly balance. Changing add-ons resets rollovers. Add-ons are 15,000 credits for $145, 40,000 for $370, or 90,000 for $800 a month, shared by the organization. Overages are off by default, are set per project, and cost $0.01 per extra credit. A spend limit pauses that project's AI features for the rest of the cycle. Allocations reserve part of the included balance for one project. Fixed prices apply from 2026-09-08. Before that, the same page says cost varied with tokens.
- **Prices that are fixed.** An assistant answer is 25 credits, from the site or the assistant API. An answer that says it cannot find anything in the docs is 0. Page narration is 50 when audio is generated, then cached. A docs change makes the next listen pay 50 again. If several readers start before the cache exists, each generation can cost 50. An automation that updates the docs is 250, even when it touches many pages. A run that finds nothing, or fails, is 0. Autopilot that opens or updates a pull request on its own is 250 per piece that opens a pull request. Work a person asks for in Autopilot chat, Slack, email, or a pull-request comment is 0 even when a pull request opens.
- **Editor and Slack.** Using the editor agent or the Slack agent does not itself spend credits. The Slack agent runs on Autopilot, so it stops answering when the shared balance is gone and that project does not allow overages.
- **Accounts and agent deploys.** The CLI reference says an agent, or any non-interactive shell, that runs the signup command does not create an account. It points at the agent signup guide. That guide says `mint deploy` from a directory that contains `docs.json` provisions a site and a short-lived write token. The token is push access. The page says not to put it in a git remote URL, a commit, or a public log. The site expires 24 hours after creation unless a person claims it, and an expired unclaimed site is deleted. Claiming moves it into a new organization on that person's account. `--github` deploy, which writes a workflow and uses GitHub's OIDC token, works only before the site is claimed.

## Sources

- [Mintlify sign-up](https://app.mintlify.com/signup) — accessed 2026-12-10
- [Credit pricing](https://www.mintlify.com/docs/credits) — accessed 2026-12-10
- [Agent signup](https://www.mintlify.com/docs/cli/agent-signup) — accessed 2026-12-10
- [Mintlify CLI commands](https://www.mintlify.com/docs/cli/commands) — accessed 2026-12-10
