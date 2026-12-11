---
id: shopify
title: Shopify — Admin API versions and protected customer data
tags: [shopify, commerce, api, mcp]
kind: service
status: active
updated: 2026-12-11
when_to_use: Calling the Shopify Admin API or the Dev MCP from an agent, where a retired version falls forward and new custom apps must enable protected customer data
---

## Summary

**Shopify** is the commerce platform whose Admin API, Storefront API, and checkout surfaces agents hit when they build or change a store app. Versioned APIs, including the GraphQL Admin API and webhooks, ship quarterly and stay usable for at least 12 months. A request for a version that is no longer accessible does not fail closed: Shopify answers with the oldest accessible stable version and says so in `X-Shopify-API-Version`. As of 10 December 2026, a new custom app must turn on protected customer data or customer reads are denied. The Dev MCP (`@shopify/dev-mcp`) is a local, unauthenticated docs and schema server. It does not grant store data. The version and customer-data misses are [`shopify-version-and-customer-data`](../failure-modes/shopify-version-and-customer-data.md).

## Notes

- **Where to get it.** A Shopify account is created at `links.get`. Partner onboarding is the partners page. Dev stores, which the development-stores guide uses for app work, require a Partner account or a merchant store whose staff can develop. The AI Toolkit page is `links.docs` for agents: a plugin or the `shopify` skill for docs and validation, and the Dev MCP when you want schemas without a plugin.
- **Versions.** On the versioning page as of 11 December 2026, `2026-10` is the latest stable release and `2027-01` is the release candidate. Stable versions are the production target. Release candidates can still change. `unstable` can add or remove features at any time. Liquid, OAuth, and several storefront surfaces are unversioned and can change without a quarterly cut. Webhook bodies follow the same version as the API, and the header shows which version actually ran.
- **Customer data.** Level 1 is customer and order data without name, address, phone, or email. Level 2 is those identifying fields, and it requires level 1. Public apps request access and go through review. Custom apps request it in the Dev Dashboard and are granted without that review. Custom apps created before 10 December 2026 keep the access they already had. A query that has the API scope but not protected-customer-data access can return HTTP 200 with null fields and an approval error. A missing scope returns `ACCESS_DENIED`.
- **Agents.** The Dev MCP runs locally and does not authenticate to a store. Store changes go through Shopify CLI's signed-in store context, and the toolkit page says the person chooses when those tasks run. The toolkit, the Dev MCP, and plugin hooks send usage to Shopify unless an opt-out file is present or the process is started with the toolkit's opt-out environment flags. The toolkit page lists the opt-out file locations.
- **Alternatives.** Stripe ([`stripe`](../practices/stripe.md)) when the task is card charges rather than a Shopify catalog. Sanity ([`sanity`](../practices/sanity.md)) when the task is a content repo, not a storefront.

## Sources

- [Sign up](https://accounts.shopify.com/signup) — accessed 2026-12-11
- [Shopify Partners](https://www.shopify.com/partners) — accessed 2026-12-11
- [About Shopify API versioning](https://shopify.dev/docs/api/usage/versioning) — accessed 2026-12-11
- [Work with protected customer data](https://shopify.dev/docs/apps/launch/protected-customer-data) — accessed 2026-12-11
- [New custom apps must enable protected customer data](https://shopify.dev/changelog/posts/new-custom-apps-must-enable-access-to-protected-customer-data) — accessed 2026-12-11
- [Shopify AI Toolkit](https://shopify.dev/docs/api/ai-toolkit) — accessed 2026-12-11
