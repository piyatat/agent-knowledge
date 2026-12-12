---
id: greptile-review
title: Greptile — hosted pull-request review and local CLI
kind: service
tags: [review, github, gitlab, credits]
status: active
updated: 2026-12-12
when_to_use: Spending Greptile credits on a GitHub, GitLab, Bitbucket, or Cursor Origin review, or running the CLI on committed commits only
---

## Summary

**Greptile** reviews pull requests with codebase context and can comment, score confidence, and (in beta) approve. Cloud connects GitHub, GitLab.com, Bitbucket Cloud, and **Cursor Origin** (beta). Enterprise adds GitHub Enterprise Server, GitHub Enterprise Cloud with data residency, self-managed GitLab, Bitbucket Data Center, and Gitea. Perforce is on-premises only. Not CodeRabbit ([`coderabbit-review`](../practices/coderabbit-review.md)), Copilot review ([`github-copilot-code-review`](../practices/github-copilot-code-review.md)), or Bugbot ([`cursor-bugbot-review`](../practices/cursor-bugbot-review.md)).

## Notes

- **Access:** an org admin connects a provider, then **links** the org, group, or workspace and **enables** repos. Connecting the app does not start reviews. GitHub uses the Greptile Apps GitHub App (all repos or selected). GitLab uses an access token plus a webhook; CLI onboarding asks for a service-account, group, or project token with the **Developer** role and the `api` scope. `greptile login` can create the account. The onboard wizard refuses agent environments (`CLAUDECODE`, `CLAUDE_CODE`, `CURSOR_AGENT`, `CODEX_*`) and a non-TTY; a human has to approve the browser sign-in.
- **CLI:** Node 22+. The npm package is `greptile`; the Homebrew tap is `greptileai/tap` and the formula is `greptile`. Sign-up is `links.get`. `greptile review` compares **committed** commits on the current branch to the default branch and **ignores uncommitted changes**. It holds back files that look like secrets; `--include` sends them anyway. CI uses `GREPTILE_API_KEY` — do not pass the key as an argument. `greptile review status` exits `0` when that commit has a completed review, `1` when there is no review, the user is signed out, or the repo has no origin, `2` when the command or commit is invalid, `3` while a review is running, `4` when the latest review failed, and `5` when it was cancelled.
- **Tiers and price:** **Starter** is free for one developer and includes **50** credits a month. **Pro** has no seat fee: prepaid credits at **$1** each, shared by the org. **Base** is 1 credit, **Plus** 3, **Apex** 10. **Auto** picks a tier from size, risk, and complexity and you pay for the tier that ran. Only completed reviews spend credits. A **TREX** run is 3 more credits when at least one flow returns pass or fail. CLI reviews cost the same and are **not** on the free plan. Without `--tier`, the CLI uses the configured tier and tier rules; Auto runs at Base. `--tier` (`BASE`, `PLUS`, or `APEX`) overrides that config and fails if the tier is unavailable, instead of falling back. A comment `@greptileai review this at apex` can raise a PR review, not lower it. Set `effort` in `.greptile/config.json` (`base`, `plus`, `apex`, `auto`); in a monorepo the **highest** directory tier touched by the PR wins. When credits hit zero, new reviews pause. Pre-Series A startups with 20 or fewer employees and under $2M revenue in the past 12 months get 500 credits a month for 6 months.
- **Auto-approve (beta):** only a clean **5/5** review, and only while the Confidence Score section is on, and only at or below a risk cap you set. With no cap the ceiling is Critical. Risk is judged from what the change does, **not the path** — a file under a sensitive directory can still look Low. Use `excludePaths` when a path must stay human-reviewed; `includePaths` approves only when every changed file matches, and a rename counts on both sides. Risk-definition text is an org or team dashboard setting, not a `.greptile` file, so a PR cannot change it. When the dashboard and a `.greptile` file both set `autoApprove`, the stricter value wins. GitHub, GitLab, Bitbucket Cloud, and Gitea only — not Bitbucket Data Center or Perforce. Drafts, closed or merged PRs, new commits after the review started, and `do-not-merge` / `manual-review` labels block it. A withheld approval is silent. Human “requested changes” do **not** block it. Policy is read from the **base** branch, so a PR cannot loosen `.greptile` for itself. A later push dismisses the approval. It is one host approval, not a merge.
- **Filters:** the billing page says Greptile skips common bots such as `dependabot[bot]` and `renovate[bot]` by default, and excluded authors spend no credits.
- **Alternatives:** CodeRabbit when you want seat pricing and IDE/CLI review on the free tier’s terms. Copilot review when the org already pays for Copilot. `greptile review` before push when you want the same reviewer locally.
- **Caveats:** `--include` skips the secret-file check. Auto-approve is a beta signal, not required reviewers or code owners. Origin support is beta on Greptile Cloud ([`cursor-origin`](../practices/cursor-origin.md)).

## Sources

- [Greptile sign-up](https://auth.greptile.com/signup) — accessed 2026-12-07
- [Greptile pricing](https://www.greptile.com/pricing) — accessed 2026-12-12
- [Code providers](https://www.greptile.com/docs/integrations/code-providers) — accessed 2026-11-14
- [5-minute quickstart](https://www.greptile.com/docs/quickstart) — accessed 2026-11-14
- [CLI onboarding](https://www.greptile.com/docs/code-review/cli-onboarding) — accessed 2026-11-14
- [Greptile CLI](https://www.greptile.com/docs/code-review/greptile-cli) — accessed 2026-12-12
- [Review tiers](https://www.greptile.com/docs/code-review/review-tiers) — accessed 2026-12-12
- [Billing](https://www.greptile.com/docs/account/billing-seats) — accessed 2026-12-12
- [Auto-approve PRs](https://www.greptile.com/docs/code-review/auto-approve-prs) — accessed 2026-12-12
