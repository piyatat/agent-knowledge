---
id: azure-document-intelligence
title: Azure Document Intelligence — layout and fields from documents
tags: [azure, documents, ocr, layout]
kind: service
status: active
updated: 2026-12-09
when_to_use: Extracting text, layout, or fields from PDFs and Office files with Azure Document Intelligence, where the free tier returns only the first two pages
---

## Summary

**Azure Document Intelligence** (in Foundry Tools) reads PDFs, images, and some Office files and returns text, layout, or fields from prebuilt and custom models. The account page is an Azure free account or pay-as-you-go subscription, not a separate product signup. The free F0 tier is 500 pages a month and an analyze response that covers only the first two pages ([`azure-document-intelligence-f0-two-pages`](../failure-modes/azure-document-intelligence-f0-two-pages.md)). Amazon Textract ([`amazon-textract`](../practices/amazon-textract.md)) is the AWS parser. LlamaParse ([`llamaparse`](../practices/llamaparse.md)), Reducto ([`reducto`](../practices/reducto.md)), and Unstructured ([`unstructured`](../practices/unstructured.md)) are other hosted parsers. Docling ([`docling`](../practices/docling.md)) runs on the machine.

## Notes

- **Account.** Creating an Azure account starts at the purchase-options page, which offers a free account or pay as you go. The free account is for new customers, includes a $200 credit for 30 days, and can place a temporary $1 authorization on the card during verification. Document Intelligence is a resource in that account. The pricing page says Document Intelligence and Content Understanding are moving together into Microsoft Foundry, and that multimodal analyzer prices stay on the Content Understanding pricing page until the tables are combined.
- **Free tier.** The pricing table lists Free as 0–500 pages a month for all document types, and says that tier does not include premium features or the query meter. The quotas page sets F0 at 1 analyze transaction per second, 1 get per second, a 4 MB document, and 2 pages of analysis. Standard (S0) defaults to 15 analyze transactions per second, 500 MB, and 2,000 pages. S0 transactions per second can be raised; F0 cannot. A 429 means a per-second cap was hit. The same page suggests not polling a get more often than about once every 2 seconds, and the analyze response can carry a retry-after header.
- **What a page is.** PDF and TIFF count each page or image. An Excel worksheet and a PowerPoint slide count as one page for read, OCR, or layout. Word and HTML that read and layout support count one page per 3,000 characters. Embedded or linked images in those Office and HTML files are not analyzed and are not extra pages. Without a `pages` range, paid analysis covers the whole file. Custom template training is described as free. On API v4.0, custom neural training includes 10 hours a month on F0 and starts with 10 free hours a month on S0, then the training tier. An older billing paragraph on the quotas page still says training a custom model is always free, so the API version decides which sentence applies.
- **Peers.** Mistral OCR ([`mistral-ocr`](../practices/mistral-ocr.md)) when the call should stay on Mistral's API. Unstructured when the job is prepaid balance on Transform. A layout-only local parse when the file cannot leave the machine.

## Sources

- [Create your Azure free account or pay as you go](https://azure.microsoft.com/en-us/pricing/purchase-options/azure-account) — accessed 2026-12-09
- [Azure Document Intelligence pricing](https://azure.microsoft.com/en-us/pricing/details/document-intelligence/) — accessed 2026-12-09
- [Service quotas and limits](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/service-limits) — accessed 2026-12-09
