---
id: amazon-textract-sync-page-and-expiry
title: A Textract sync call rejected a multi-page PDF, or the async text expired
tags: [aws, textract, documents, quota]
kind: knowledge
status: active
updated: 2026-12-13
when_to_use: A Textract synchronous call rejected a multi-page PDF, Get was throttled, or an async job's text was gone after a week
---

## Summary

Amazon Textract ([`amazon-textract`](../practices/amazon-textract.md)) synchronous operations accept a one-page PDF or TIFF. A longer file has to go through an async Start call, and those results can be read for seven days from when the job started. Polling Get for completion is what the async guide says to avoid.

## Notes

- **One page.** The quotas page caps synchronous JPEG, PNG, PDF, and TIFF at 10 MB, and synchronous PDF and TIFF at one page. Async PDF and TIFF go up to 500 MB and 3,000 pages, and the input is an S3 object, not the bytes of the call. A multi-page PDF sent to a synchronous Detect or Analyze call hits that one-page quota.
- **Seven days.** Async results are stored for 7 days. The Get page says results can be retrieved only up to 7 days of job initialization time. An `OutputConfig` bucket is how to keep a copy you control. A `ClientRequestToken` also lasts 7 days; reusing it with the same input returns the old job id and does not send another completion notification.
- **Polling.** The async guide says not to learn completion by calling Get repeatedly, because Get is throttled. Completion is an SNS message. The topic has to be in the same Region as the Textract endpoint. `MaxResults` above 1,000 is silently cut to 1,000, so a client that does not follow `NextToken` drops the rest of the blocks.
- **What is not a page-cap.** Insights is a different API, listed on the pricing page for two US Regions and billed per 1,000 pages. Its price does not raise the Core synchronous page cap.

## Sources

- [Set quotas in Amazon Textract Core](https://docs.aws.amazon.com/textract/latest/dg/limits-document.html) — accessed 2026-12-13
- [Calling asynchronous operations](https://docs.aws.amazon.com/textract/latest/dg/api-async.html) — accessed 2026-12-13
- [Amazon Textract pricing](https://aws.amazon.com/textract/pricing/) — accessed 2026-12-13
