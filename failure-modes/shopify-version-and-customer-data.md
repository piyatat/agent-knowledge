---
id: shopify-version-and-customer-data
title: A Shopify call fell forward to an old API version, or customer fields came back empty
tags: [shopify, versioning, customer-data, api]
kind: knowledge
status: active
updated: 2026-12-11
when_to_use: A Shopify Admin call succeeded on an unexpected API version, or customer and order fields were null despite a granted scope
---

## Summary

Shopify ([`shopify`](../practices/shopify.md)) does not reject a retired API version. It answers with the oldest accessible stable version. Customer fields stay empty when the app has the scope but not protected customer data access. Custom apps created on or after 10 December 2026 no longer receive that access automatically.

## Notes

- **Fall forward.** Put the version in the request URL. If that version is inaccessible, the response is served by the oldest accessible stable version. `X-Shopify-API-Version` is the version that actually ran. If it differs from the version you asked for, the client is on a retired version. Webhooks fall forward the same way. On 11 December 2026 the versioning page listed `2025-10` and older as unsupported, `2026-10` as the latest stable, and `2027-01` as a release candidate that is not the production target.
- **Customer data.** Protected customer data is a second switch on top of the API scope. Without it, a GraphQL query can return HTTP 200, null fields, and an error that the app is not approved for that object. `ACCESS_DENIED` means the scope itself is missing. Level 2 fields (name, address, phone, email) need level 1 as well, and unapproved fields are redacted even when the type is allowed.
- **Who must opt in.** Public apps still request access and submit for review. Partner custom apps and Dev Dashboard apps created on or after 10 December 2026 must enable level 1, and level 2 if they need identifying fields. Shopify grants that for custom apps without a review. Apps created before that date keep their previous access. The change applies on every API version.

## Sources

- [About Shopify API versioning](https://shopify.dev/docs/api/usage/versioning) — accessed 2026-12-11
- [Work with protected customer data](https://shopify.dev/docs/apps/launch/protected-customer-data) — accessed 2026-12-11
- [New custom apps must enable protected customer data](https://shopify.dev/changelog/posts/new-custom-apps-must-enable-access-to-protected-customer-data) — accessed 2026-12-11
