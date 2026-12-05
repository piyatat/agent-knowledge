---
id: unstructured-balance-and-page
title: Unstructured refused the job, or a small file billed as many pages
tags: [unstructured, documents, billing, mcp]
kind: knowledge
status: active
updated: 2026-12-05
when_to_use: A Transform call failed before a job existed, or a non-PDF file cost more pages than it has sheets
---

## Summary

Transform **reserves the estimate before it creates a job**. If the prepaid balance cannot cover that estimate, the call fails and nothing runs. A “page” is not always a sheet of paper, so a spreadsheet or a text file can bill as many pages. Resubmit only after the balance covers a new estimate.

## Notes

- HTTP 402 with `insufficient_balance` means the rejected request created no job. Add balance (minimum payment $50; account or billing admins), then send the request again. A job that already started still finishes.
- HTTP 403 with `quota_exceeded` is a different block. Check Billing; if processing stays blocked, the billing page says to contact support.
- Adding a payment extends the **whole** balance’s expiry to twelve months from that payment date, not only the new funds.
- Page math on the billing page: PDF, PPTX, and TIFF count a page, slide, or image. DOCX uses page metadata when present. Every other file type is the size divided by 100 KB. Non-file payloads are 100 KB each. Audio and video add minutes, rounded up to the next minute, and add no pages. A video that comes back with transcribed speech is billed at the video rate and the audio rate.
- The pricing table’s “video with sound” sentence ($0.060 a minute) is broader than the billing page’s “transcribed speech in the result” rule. Plan the API against the billing page.
- The personal pricing card includes $150 once and no card. Team has no free credit. Legacy hi-res is $0.020 per page; the default balanced profile is $0.010. A client that still sends the legacy strategy pays the legacy rate.
- The hosted MCP URL is `https://mcp.transform.unstructured.io`. It does not bypass the balance check. A Business SaaS key from platform.unstructured.io is the v1 API, not this balance.

## Sources

- [Transform billing](https://docs.unstructured.io/transform/billing) — accessed 2026-12-05
- [Unstructured pricing](https://unstructured.io/pricing) — accessed 2026-12-05
- [API keys and URLs](https://docs.unstructured.io/api-reference/troubleshooting/api-key-url) — accessed 2026-12-05
