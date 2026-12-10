---
id: mintlify-unclaimed-site-and-credits
title: A Mintlify site vanished after a day, or the assistant stopped on a shared credit pool
tags: [mintlify, credits, claim, autopilot]
kind: knowledge
status: active
updated: 2026-12-10
when_to_use: A Mintlify preview disappeared overnight, or the assistant and Slack agent stopped while another project in the org was still publishing
---

## Summary

Mintlify ([`mintlify`](../practices/mintlify.md)) deletes an unclaimed site 24 hours after the agent deploy that created it. Separately, Pro credits are one balance for the whole organization. Overages are off unless a project turns them on. The editor agent spending nothing does not keep the Slack agent talking after that balance hits zero.

## Notes

- **Unclaimed sites.** The agent signup guide says a site created with the deploy command expires 24 hours after creation. The command output has an Expires time. When that time passes, Mintlify deletes the site. A person claims it by opening the claim link, signing in or creating an account, and confirming. There is no code to paste back. Claiming creates a new organization and makes that person its admin. Running the deploy command again after a claim prints that the site has been claimed and does not issue a write token. Before the claim, the same command prints a new write token. The write token can push to the site. The guide says not to store it in a remote URL.
- **Signup from an agent.** The CLI command reference says the signup command, when an agent runs it or there is no interactive terminal, prints the agent signup guide and does not create an account. The account is created when a person uses the sign-up page or claims a site.
- **Shared credits.** Each Pro plan contributes 10,000 credits a month to the organization pool. One busy project can spend the pool the other projects were counting on. Allocations reserve included credits for one project. They cannot add up to more than the included balance, and they shrink if that balance shrinks. Overages are per project, off by default, at $0.01 per credit. With overages off, AI features on that project pause until the balance resets. The Free plan has no credits and cannot buy them.
- **Slack versus the editor.** Editor and Slack use does not add a per-message credit charge. The Slack agent still stops when the organization is out of credits and the project disallows overages, because that agent runs on Autopilot. An Autopilot run that starts itself and opens a pull request costs 250 credits per piece that opens one. A run a person asked for costs nothing even if a pull request opens. Parallel pieces are not one charge.

## Sources

- [Agent signup](https://www.mintlify.com/docs/cli/agent-signup) — accessed 2026-12-10
- [Credit pricing](https://www.mintlify.com/docs/credits) — accessed 2026-12-10
- [Mintlify CLI commands](https://www.mintlify.com/docs/cli/commands) — accessed 2026-12-10
