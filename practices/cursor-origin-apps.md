---
id: cursor-origin-apps
title: Origin apps — marketplace, publish, and the Origin API
tags: [cursor, git, ci, hosting, marketplace]
status: active
updated: 2026-12-11
when_to_use: Installing or publishing an Origin marketplace app, including on a GitHub mirror where those apps can read but cannot write
---

## Summary

Origin **Apps** are **forge integrations** under codebase settings: install **marketplace** apps, then enable them per repo. Create a **private** app in your namespace for the Origin API. **Not** Cloud Agent hosted web apps ([`cursor-cloud-apps`](../practices/cursor-cloud-apps.md)). The marketplace is open to public submissions. On a repository **mirrored from GitHub**, an installed app is **read-only**: it can read, clone, and sync the mirror, and Origin rejects pull requests, checks, pushes, and other writes. Early beta — pin the OpenAPI spec.

## Notes

- Codebase Apps opens a **Marketplace** plus a **Manage** view. Install screens mark **Verified by Cursor** (listed) vs **Not verified**, name the publishing namespace, and show the address you will be sent to when the install continues on the app's site. A request-to-install can pick all or selected repos (install-link repo preselected); namespace owners / team admins get email on request, approval, and deny. You can cancel a pending request. The apps page on 2026-12-11 lists CI partners Buildkite, CircleCI, CloudBees, Depot, EngFlow, Namespace, RWX, and Tuist. Those apps still do not write to GitHub-mirrored repos ([`cursor-origin`](../practices/cursor-origin.md)). Vercel remains the **Publish** target for Start-from-scratch Cloud Agents. CircleCI as a pipeline product is [`circleci`](../practices/circleci.md).
- Changelog categories (2026-10-13): Deployments (Cloudflare, Netlify, Render, Spacelift, Vercel); CI (Buildkite, CircleCI, CloudBees, Depot, EngFlow, Namespace, RWX); Code review (CodeRabbit, Greptile, Tenki); Security (Artemis, Semgrep, Socket, Upwind); Monitoring (Sentry); Project management (Linear). Listing ≠ runtime allowlist.
- Visibility: **Private** (namespace only) → **Public** (any Origin team can install from a direct `client_id=app_01…` link; needs ≥1 default scope; **not** listed yet) → **Listed** (Cursor review). Unlist / Private hides the listing; existing installs keep working. Relisting a formerly Listed app that went Private needs a **new** submit. Marketplace install URL: `https://cursor.com/codebase/apps/install?client_id=<APP_ID>&source=app-metadata&returnTo=/codebase/settings/apps` — do **not** add `scope` or `redirect_uri` (those are partner-initiated install). Public listing pages work only after Listed.
- Submit (namespace admin): 5–10 min demo (no sign-in: unlisted YouTube / public Drive) covering product flows, Origin install/uninstall both directions, personal **and** team, all-repos **and** selected-repos; optional site-started install, new vs existing user, repo link, scope update. Description required; slug optional (immutable once listed); tags optional. Cursor reviews every submission.
- Auth: **app JWT** then **installation access token** (`oit_…`, ≤15 min). **Create Installation User Token** acts as a named member (`userId` / `userEmail`); actors may show `performedVia.app`. Never send the installation **receipt** as Bearer. User CLI is `origin api` ([`cursor-origin`](../practices/cursor-origin.md)). Inbound IP allowlists apply to **people**, not apps/service accounts/agents (up to 1,000 CIDRs). Webhooks: `webhook-id` / `webhook-timestamp` / `webhook-signature` (`v1ed,`); reject stale timestamps. Mirror cutover is [`cursor-origin-migrations`](../practices/cursor-origin-migrations.md).
- **Re-checked 2026-12-11** against the apps page and release notes through the week of 9 November 2026. Suspending an installation revokes its live tokens immediately. Uninstalling an app drops its ruleset bypass immediately; saving a ruleset that names an uninstalled app fails. App icons accept PNG, JPEG, or WebP and reject SVG. An app installed on a whole namespace can be granted permission to create repositories. `ORIGIN_CODEOWNERS` can name an installed app, and that app's approval satisfies the paths it owns. A blocked pull request can ask an app to break glass or grant an ownership exemption, and an exemption stays in effect after new pushes. A check or suite name over 255 characters, or a details URL over 8,192 characters, is rejected.

## Sources

- [Apps (Cloud Agents)](https://cursor.com/docs/cloud-agent/apps) — accessed 2026-11-05
- [Origin Apps](https://cursor.com/docs/origin/apps) — accessed 2026-12-11
- [Publish to the App Marketplace](https://cursor.com/docs/origin/apps/publish) — accessed 2026-10-13
- [Origin App Marketplace (changelog)](https://cursor.com/changelog) — accessed 2026-10-13
- [Origin release notes](https://cursor.com/docs/release-notes/origin) — accessed 2026-12-11
- [Origin API](https://cursor.com/docs/origin/api) — accessed 2026-09-29
- [Origin API changelog](https://cursor.com/docs/api/origin/changelog) — accessed 2026-09-29
- [Codebase settings](https://cursor.com/docs/origin/codebase-settings) — accessed 2026-09-29
- [Origin repository settings](https://cursor.com/docs/origin/settings) — accessed 2026-09-02


