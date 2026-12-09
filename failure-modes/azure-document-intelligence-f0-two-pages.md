---
id: azure-document-intelligence-f0-two-pages
title: Document Intelligence free tier returned only the first two pages
tags: [azure, documents, quota, free-tier]
kind: knowledge
status: active
updated: 2026-12-09
when_to_use: A Document Intelligence result stops after page two, a file over 4 MB fails on the free tier, or a Word file bills more pages than it has
---

## Summary

Azure Document Intelligence ([`azure-document-intelligence`](../practices/azure-document-intelligence.md)) on the free F0 tier analyzes only the first two pages of a request and rejects files over 4 MB. A short result can still look successful. Word and HTML are billed in 3,000-character pages, so a short document can count as more than one page.

## Notes

- **Two-page response.** The quotas page says the free tier limits the analyze response to the first two pages, and the quota table sets max pages of analysis to 2 on F0 and 2,000 on Standard. A multi-page PDF that returns only pages 1 and 2 is the free-tier cap, not proof the rest of the file was empty. Standard is the tier that analyzes the rest, up to that 2,000-page cap and 500 MB.
- **Monthly pages versus the per-request cap.** Pricing lists 500 free pages a month. That allowance does not raise the two-page response limit. A `pages` range on a paid resource is what skips pages you do not want analyzed; omitting it analyzes the file.
- **Page math.** A Word or HTML file of 7,000 characters is three pages on read and layout (two blocks of 3,000 and a remainder). An Excel workbook is one page per worksheet, and a deck is one page per slide, for those models. Images embedded in those files are not extra pages because read and layout do not analyze them.
- **Rate.** F0 allows one analyze submission per second and one get per second. Bursting past that is HTTP 429. Standard starts at 15 analyze transactions per second and can be raised; the raise does not change the per-page price.

## Sources

- [Service quotas and limits](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/service-limits) — accessed 2026-12-09
- [Azure Document Intelligence pricing](https://azure.microsoft.com/en-us/pricing/details/document-intelligence/) — accessed 2026-12-09
