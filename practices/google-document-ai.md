---
id: google-document-ai
title: Google Document AI — OCR and extraction on Google Cloud
tags: [gcp, documents, ocr, layout]
kind: service
status: active
updated: 2026-12-09
when_to_use: Extracting text or fields from a PDF on Google Cloud, where an online request stops at 15 pages unless imageless mode raises it to 30
---

## Summary

**Document AI** is Google Cloud's document processors: Enterprise Document OCR, layout and form parsers, and custom extractors. A Google Cloud account is the sign-in. Online requests for Enterprise Document OCR stop at 15 pages, or 30 with imageless mode ([`google-document-ai-online-page-cap`](../failure-modes/google-document-ai-online-page-cap.md)). Azure Document Intelligence ([`azure-document-intelligence`](../practices/azure-document-intelligence.md)) is the Azure parser, whose free tier returns two pages. Amazon Textract ([`amazon-textract`](../practices/amazon-textract.md)) is the AWS parser: a synchronous PDF call accepts one page, and an async job's results expire after seven days. LlamaParse ([`llamaparse`](../practices/llamaparse.md)) and Mistral OCR ([`mistral-ocr`](../practices/mistral-ocr.md)) are other hosted parsers.

## Notes

- **Account.** The console trial page opened on 2026-12-09 is titled sign in or create a Google Cloud account. Document AI is billed on that account. Failed requests (4xx or 5xx) are not billed.
- **Price shape.** The pricing page lists Enterprise Document OCR as free for the first 1,000, then $1.50 through 5,000,000, then $0.60. The Form Parser example on the same page treats the figure in that column as a price per 1,000 pages. Layout Parser is listed at $10 in the same column, and re-chunking is written as $0.02 per 1,000. A page is one PDF page, one image, one spreadsheet tab, or one slide. For Word, HTML, and already-parsed documents, up to 3,000 characters count as one page.
- **Online versus batch.** The processor list caps Enterprise Document OCR, Form Parser, Layout Parser, and Custom Extractor at 15 pages for an online or synchronous request, and at 30 when imageless mode is on. Batch limits differ: 500 pages for Enterprise Document OCR and Layout Parser, 100 for Form Parser, 200 for Custom Extractor. The pretrained invoice-style parsers carry a separate note that synchronous requests do not support documents over 10 pages.
- **How the file is sent.** The base64 page still says inline `RawDocument.content` is for online processing of a file of 20 MB or less, and that a larger file goes through Cloud Storage. A June 2025 release note raised the online request file-size maximum from 20 MB to 40 MB for every processor. Read both pages before assuming one number.

## Sources

- [Create a Google Cloud account](https://console.cloud.google.com/freetrial?redirectPath=/document-ai) — accessed 2026-12-09
- [Document AI pricing](https://cloud.google.com/products/document-ai/pricing) — accessed 2026-12-09
- [Processor list](https://docs.cloud.google.com/document-ai/docs/processors-list) — accessed 2026-12-09
- [Error messages](https://docs.cloud.google.com/document-ai/docs/error-messages) — accessed 2026-12-09
- [Base64 and inline size](https://cloud.google.com/document-ai/docs/base64) — accessed 2026-12-09
- [Document AI release notes](https://docs.cloud.google.com/document-ai/docs/release-notes) — accessed 2026-12-09
