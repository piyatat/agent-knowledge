---
id: google-document-ai-online-page-cap
title: Document AI rejected an online file for too many pages
tags: [gcp, documents, quota, pages]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A Google Document AI online call failed past 15 pages, or a Word file billed more pages than a viewer shows
---

## Summary

Google Document AI ([`google-document-ai`](../practices/google-document-ai.md)) online processing rejects a document that is over the processor's page cap. For Enterprise Document OCR the processor list says 15 pages, and 30 only when the request enables imageless mode. The error text for the non-imageless case names both numbers. A batch request is a different limit, and a Word file's billable pages are character blocks, not printed pages.

## Notes

- **The error.** The error-messages page shows `PAGE_LIMIT_EXCEEDED` when the page count is over the processor limit, and `PAGE_LIMIT_EXCEEDED_IN_IMAGELESS_MODE` with the sentence that non-imageless mode exceeded 15 and imageless mode raises the limit to 30. That is a per-request page cap, separate from the per-minute page quota, which returns a quota-exceeded error.
- **Which cap.** Enterprise Document OCR, Form Parser, Layout Parser, and Custom Extractor are each listed at 15 online pages and 30 with imageless mode. Their batch caps are not the same: 500, 100, 500, and 200 pages. The pricing page's note that synchronous requests do not support more than 10 pages sits with the pretrained invoice-style parsers, not with Enterprise Document OCR.
- **What a page is.** On the pricing page, one PDF page, image, spreadsheet tab, or slide is one page. Word, HTML, and parsed documents count up to 3,000 characters as one page, so a short document can bill as several pages and hit the online cap sooner than a page count from a viewer.
- **Size is a second gate.** Inline content on the base64 page is for files of 20 MB or less. The June 2025 release note sets the online file-size maximum at 40 MB. A file that is under the page cap can still fail the size cap, and the size error is `DOCUMENT_SIZE_LIMIT_EXCEEDED`, not the page error.

## Sources

- [Processor list](https://docs.cloud.google.com/document-ai/docs/processors-list) — accessed 2026-12-09
- [Error messages](https://docs.cloud.google.com/document-ai/docs/error-messages) — accessed 2026-12-09
- [Document AI pricing](https://cloud.google.com/products/document-ai/pricing) — accessed 2026-12-09
- [Base64 and inline size](https://cloud.google.com/document-ai/docs/base64) — accessed 2026-12-09
- [Document AI release notes](https://docs.cloud.google.com/document-ai/docs/release-notes) — accessed 2026-12-09
