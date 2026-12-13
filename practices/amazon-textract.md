---
id: amazon-textract
title: Amazon Textract — OCR and document analysis on AWS
tags: [aws, textract, documents, ocr]
kind: service
status: active
updated: 2026-12-13
when_to_use: Extracting text or forms from a document on AWS, where a synchronous PDF call accepts one page and async results expire after seven days
---

## Summary

**Amazon Textract** is AWS's document API. **Textract Core** has pretrained calls for text, forms, tables, queries, signatures, layout, invoices, identity documents, and lending packages. **Textract Insights** is a separate asynchronous API that takes a natural-language description and is priced per 1,000 pages. An AWS account is the sign-up (`links.get`). A synchronous PDF or TIFF call accepts one page; a multi-page file needs the async API, whose results last seven days ([`amazon-textract-sync-page-and-expiry`](../failure-modes/amazon-textract-sync-page-and-expiry.md)). Azure Document Intelligence ([`azure-document-intelligence`](../practices/azure-document-intelligence.md)) and Google Document AI ([`google-document-ai`](../practices/google-document-ai.md)) are the other clouds' parsers. LlamaParse ([`llamaparse`](../practices/llamaparse.md)) and Mistral OCR ([`mistral-ocr`](../practices/mistral-ocr.md)) are hosted parsers outside AWS.

## Notes

- **Account.** The product page points at the AWS console. The account signup is the same page Amazon S3 ([`amazon-s3`](../practices/amazon-s3.md)) uses. Core is a regional API on that account. Insights, on the pricing page read 2026-12-13, is only in US East (N. Virginia) and US West (Oregon), at the same prices in both.
- **Sync versus async.** Synchronous calls accept JPEG, PNG, PDF, and TIFF up to 10 MB. PDF and TIFF are also limited to one page. Asynchronous calls still cap JPEG and PNG at 10 MB, and accept PDF and TIFF up to 500 MB and 3,000 pages. Async input is an S3 object. Core does not accept XFA PDFs or password-protected PDFs. Queries are capped at 15 per page synchronously and 30 asynchronously. Handwritten text is English only. AnalyzeID is U.S. passports and U.S. driver's licenses only.
- **Async jobs.** Start with an operation such as `StartDocumentTextDetection`, then read with the matching Get call. The SNS topic that receives completion must be in the same Region as the endpoint. The async guide says not to poll Get for status, because Get is throttled; wait for the SNS message (an SQS subscription is the client-side path). `MaxResults` defaults to 1,000 and a larger value still returns 1,000. A `ClientRequestToken` is idempotent for 7 days: the same token and the same input return the same job and do not run it again; a small input change on that token is HTTP 400. Too many concurrent starts is `LimitExceededException`, also HTTP 400.
- **Price.** The free tier lasts three months for new AWS customers. Detect Document Text is 1,000 pages a month; forms, tables, and layout are 100 pages; expense and ID are 100; lending is 2,000. There is no free tier for custom queries. Outside that, the pricing page's US West (Oregon) example charges Detect Document Text $0.0015 per page for the first million pages in a month and $0.0006 after that. Forms, tables, and queries are separate higher rates on the same page. Insights Extraction on that page is $8.50 per 1,000 pages.
- **Alternatives.** Document Intelligence when the files are already in Azure and the free tier's two-page cap is acceptable. Document AI when the files are already in Google Cloud. A local converter such as Docling ([`docling`](../practices/docling.md)) when the bytes should not leave the machine.

## Sources

- [Amazon Textract](https://aws.amazon.com/textract/) — accessed 2026-12-13
- [AWS account signup](https://signup.aws.amazon.com/billing/signup) — accessed 2026-12-13
- [Amazon Textract pricing](https://aws.amazon.com/textract/pricing/) — accessed 2026-12-13
- [Set quotas in Amazon Textract Core](https://docs.aws.amazon.com/textract/latest/dg/limits-document.html) — accessed 2026-12-13
- [Calling asynchronous operations](https://docs.aws.amazon.com/textract/latest/dg/api-async.html) — accessed 2026-12-13
