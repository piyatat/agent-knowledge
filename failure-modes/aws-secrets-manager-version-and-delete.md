---
id: aws-secrets-manager-version-and-delete
title: An agent reads the wrong Secrets Manager version, or a secret that was deleted
kind: knowledge
tags: [aws, secrets, rotation, deletion]
status: active
updated: 2026-12-06
when_to_use: Reading a Secrets Manager secret during rotation or after a delete, or recreating a secret and expecting the old ARN
---

## Summary

AWS Secrets Manager ([`aws-secrets-manager`](../practices/aws-secrets-manager.md)) returns `AWSCURRENT` on a normal read. During rotation another version is labeled `AWSPENDING`. A deleted secret becomes unreadable immediately, and a secret created again under the same name is a new ARN.

## Notes

- **Current versus pending.** The versions page names three AWS labels: `AWSCURRENT`, `AWSPREVIOUS`, and `AWSPENDING` while a rotation is in progress. Retrieval returns the current label unless the caller selects another one. An agent that cached the last value, or that reads the pending label before rotation finishes, is not holding the value a normal read would return. The Lambda rotation page lists the steps as `create_secret`, `set_secret`, `test_secret`, and `finish_secret`. If any step fails, Secrets Manager retries the whole rotation during the open windows. A hand edit while automatic rotation is on counts as a rotation for the next schedule date.
- **Labels are not a history log.** Two versions cannot share a staging label. Unlabeled versions are deprecated. They are removed when more than 100 versions exist, except versions created less than 24 hours ago. Labeled versions stay. An agent that expects every old password to remain addressable is wrong once the label has moved and the unlabeled copy has aged out.
- **Delete is immediate unavailability, delayed destruction.** Scheduling deletion makes the secret inaccessible at once and sets a recovery window of at least 7 days. There is no charge while it is scheduled. Restore works until the deletion date. The delete page also documents a force-delete that skips the window, and that secret cannot be restored. A primary that still has replicas cannot be deleted. Remove the replicas first. A replica delete does not wait for a recovery window.
- **Same name, new ARN.** The ARN suffix is six random characters. Recreating a deleted secret under the same name does not reuse the ARN, and callers allowed on the old ARN are not allowed on the new one. Resource policies and IAM that named the old ARN have to be pointed at the new one.
- **Database rotation shape.** Automatic database rotation needs the connection fields in the JSON structure the secret docs require. A string that is only the password does not satisfy that. Lambda rotation, other than managed rotation, is a separate Lambda charge. New versions created by rotation are not extra per-secret charges. The pricing examples use $0.40 per secret per month and $0.05 per 10,000 API calls.

## Sources

- [What's in a secret](https://docs.aws.amazon.com/secretsmanager/latest/userguide/whats-in-a-secret.html) — accessed 2026-12-06
- [Rotation by Lambda function](https://docs.aws.amazon.com/secretsmanager/latest/userguide/rotate-secrets_lambda.html) — accessed 2026-12-06
- [Delete a secret](https://docs.aws.amazon.com/secretsmanager/latest/userguide/manage_delete-restore-secret.html) — accessed 2026-12-06
- [Secrets Manager pricing](https://aws.amazon.com/secrets-manager/pricing/) — accessed 2026-12-06
- [What is AWS Secrets Manager?](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html) — accessed 2026-12-06
