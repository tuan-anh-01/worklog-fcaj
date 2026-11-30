---
title: "Week 5 Worklog"
pre: "1.5."
weight: 5
status: "ready"
---

**Theme:** Amazon S3 & Object Storage

**Timeline:** 12/10/2026 – 16/10/2026

### Week 5 Objectives:

- Configure access boundaries and security policies on Amazon S3 buckets.
- Leverage S3 Versioning and automated Lifecycle storage tiering.

### Tasks carried out this week:

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Monday | Created S3 assets bucket and activated default Block Public Access controls | 12/10/2026 | 12/10/2026 | [Amazon S3 Setup](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) |
| Tuesday | Uploaded media files and generated time-restricted Presigned URLs for sharing | 13/10/2026 | 13/10/2026 | [S3 Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/ShareObjectPreSignedURL.html) |
| Wednesday | Enabled S3 Versioning safeguarding objects against overwrite and deletion | 14/10/2026 | 14/10/2026 | [S3 Versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html) |
| Thursday | Configured Lifecycle transitions shifting historical data to Amazon Glacier | 15/10/2026 | 15/10/2026 | [S3 Lifecycle Rules](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) |
| Friday | Audited Bucket Policy conditions and sanitized residual test data | 16/10/2026 | 16/10/2026 | [S3 Security Policies](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-policies.html) |

### Week 5 Results:

- Secured bucket via Block Public Access, eliminating accidental data exposure vectors.
- Shared media securely through time-bound Presigned URLs without public bucket disclosure.
- Protected critical assets against data loss with active S3 Versioning rollbacks.
- Automated cold storage archival to Glacier, cutting long-term storage overhead.
