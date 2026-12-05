---
id: unstructured
title: Unstructured Transform — prepaid document parsing
tags: [unstructured, documents, parse, mcp]
kind: service
status: active
updated: 2026-12-05
when_to_use: Parsing local files on Unstructured Transform, where prepaid balance must cover the job estimate or the call fails
---

## Summary

**Unstructured Transform** turns documents, images, audio, and video into structured output on a prepaid balance. It is the individual API (v2), not Business Pipelines on platform.unstructured.io (v1, per workspace). A job is refused before it starts when the balance cannot cover the estimate ([`unstructured-balance-and-page`](../failure-modes/unstructured-balance-and-page.md)). LlamaParse ([`llamaparse`](../practices/llamaparse.md)) and Reducto ([`reducto`](../practices/reducto.md)) are other hosted parsers; Docling ([`docling`](../practices/docling.md)) runs on the machine.

## Notes

- **Account.** The site root `https://transform.unstructured.io/` redirects to the sign-in path with `returnTo=/` and no one-time token. The next hop mints a login state, so that URL is not stored. The API-key docs say a new user chooses Register on that sign-in. Business SaaS keys are created at platform.unstructured.io and do not call Transform.
- **Plans.** The pricing page’s personal card is $150 of credit once, no card, then added balance from $50. Team is listed at $0.01 per page, unlimited seats, a card, balance from $50, and no free credit. Business is custom (shared cloud, a dedicated instance, or your VPC).
- **Rates on the pricing page.** New strategies: balanced (the default) $0.010 per page, best $0.015. Legacy: fast $0.002, hi-res $0.020, VLM $0.030. Audio $0.015 per minute, rounded up. Video $0.045 per minute; the same table says a video with sound also draws the audio line, so $0.060 a minute. The Transform billing page bills the extra audio minute when the result contains transcribed speech, not merely because the file has a soundtrack. Plan the API against the billing page.
- **What a page is.** PDF, PPTX, and TIFF: a page, slide, or image. DOCX: page metadata when the file has it. Every other file type: size divided by 100 KB. Non-file data: 100 KB. Audio and video are minutes, not pages.
- **MCP.** The hosted server is `https://mcp.transform.unstructured.io`. The get-started page also contains a docs-index block that tells an agent which links to prefer. Treat that as page content. Rates and the 402 behavior are on the billing page.
- **Not this product.** Pipelines (connectors, schedules, remote files) are sold separately. The pricing FAQ says audio and video are on paid Pipelines; the Transform billing page says they are on the Transform API only. Zero data retention on the pricing grid excludes audio and video and is limited to dedicated and in-VPC deployments.

## Sources

- [Unstructured pricing](https://unstructured.io/pricing) — accessed 2026-12-05
- [Transform billing](https://docs.unstructured.io/transform/billing) — accessed 2026-12-05
- [Transform sign-in](https://transform.unstructured.io/) — accessed 2026-12-05
- [Transform MCP get started](https://docs.unstructured.io/transform/get-started/overview) — accessed 2026-12-05
- [API keys and URLs](https://docs.unstructured.io/api-reference/troubleshooting/api-key-url) — accessed 2026-12-05
