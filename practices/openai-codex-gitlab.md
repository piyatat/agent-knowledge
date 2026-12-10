---
id: openai-codex-gitlab
title: Codex GitLab — @codex review and cloud MR tasks
tags: [openai, gitlab, review, orchestration]
status: active
updated: 2026-12-06
when_to_use: Asking Codex cloud to review a GitLab merge request or start a coding task, on any ChatGPT plan, including self-managed GitLab
---

## Summary

**Codex GitLab** is in beta on all ChatGPT plans and runs in **Codex cloud**. Mention `@codex review` on a merge request, turn on automatic review, or mention `@codex` to start a coding task. GitHub-style desktop controls such as Create pull request are not in this beta. This is not local `/review` ([`openai-codex-review`](../practices/openai-codex-review.md)).

## Notes

- **Connection.** GitLab.com uses the standard ChatGPT and Codex connection. Self-managed or Dedicated GitLab needs a workspace-admin app template. Each reviewer connects after that template is published. In Codex Cloud → Settings → Connectors, an admin can let Codex create a service account or save an existing personal access token.
- **Service account.** The admin who creates the account needs administrator access on the GitLab instance. Selected groups grant Developer on each chosen group, inherited by projects and subgroups. Selected projects grant Developer only on those projects. The token’s scope is `api`. For an existing account, grant Developer only where Codex should operate, create a token with the `api` scope, and set the expiration at least 30 days out. Codex stores the token encrypted and does not show it again. Admins can revoke a Codex-created token and mint a new one, or replace a pasted token. Codex cannot answer GitLab activity until a valid token is configured. The workspace service account, not only the connected user, needs Developer on the project or a parent group so it can post reviews.
- **How activity arrives.** A project environment with Codex activity enabled installs a project webhook for merge request, comment, and issue events. Creating that webhook needs Maintainer or Owner, an administrator, or a custom role that can administer project webhooks. Signed project and group webhooks need GitLab 19.0 or newer. On self-managed GitLab 19.0, confirm the `webhook_signing_token` flag; it is on by default and was removed in 19.1. For GitLab.com, a project environment is also required before reviews can be enabled. On self-managed or Dedicated, a group Owner can enable reviews for a group and its subgroups (Premium or Ultimate, GitLab 19.0 or newer). Group activity covers descendant reviews and does not create project environments.
- **Reviews and fixes.** `@codex review` should get a 👀 reaction and a review posted as GitLab discussions. Manual reviews can include P0 through P2. Automatic reviews focus on P0 and P1. Triggers are on merge request open, on every push, or Smart Trigger (experimental). Repository settings can override personal defaults. Put `## Code Review Rules` in the nearest `AGENTS.md`. Those rules do not replace tests, branch protection, or required approvals. Fixing a finding, or any `@codex` comment other than `review`, needs a project environment. Codex then starts a legacy cloud chat and can push to the branch when it has permission. Group activity alone cannot run those coding tasks.
- **When nothing happens.** Confirm the GitLab app and, for project setup, the cloud environment. Check webhook deliveries. On self-managed or Dedicated, confirm the hook is signed, SSL verification is on, the instance is GitLab 19.0 or newer, and hooks that GitLab disabled after failures are repaired. Confirm the token is active and has `api` scope, and that the phrase is `@codex review`.

## Sources

- [Review GitLab merge requests with Codex](https://learn.chatgpt.com/docs/third-party/gitlab) — accessed 2026-12-06
