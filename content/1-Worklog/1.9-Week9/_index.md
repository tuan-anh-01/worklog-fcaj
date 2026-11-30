---
title: "Week 9 Worklog"
pre: "1.9."
weight: 9
status: "ready"
---

**Theme:** USDA Data Seeding & Terraform AWS Deployment

**Timeline:** 09/11/2026 – 13/11/2026

### Week 9 Objectives:

- Ingest authoritative food nutrition records from USDA FoodData Central.
- Automate AWS cloud infrastructure provisioning using Terraform.

### Tasks carried out this week:

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Monday | Harvested and seeded authentic food nutrition datasets from USDA API | 09/11/2026 | 09/11/2026 | [USDA FoodData API](https://fdc.nal.usda.gov/api-guide) |
| Tuesday | Structured reusable Terraform modules following Infrastructure-as-Code standards | 10/11/2026 | 10/11/2026 | [Terraform Best Practices](https://developer.hashicorp.com/terraform/tutorials/aws) |
| Wednesday | Declared Terraform modules for VPC, Multi-AZ RDS, ECS Fargate, and CloudFront | 11/11/2026 | 11/11/2026 | [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs) |
| Thursday | Automated deployment to AWS via GitHub Actions using passwordless OIDC | 12/11/2026 | 12/11/2026 | [GitHub Actions OIDC](https://docs.github.com/actions/security-for-github-actions/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services) |
| Friday | Configured Bedrock Guardrails safety filters and set CloudWatch SNS alerting | 13/11/2026 | 13/11/2026 | [Amazon CloudWatch Alarms](https://docs.aws.amazon.com/cloudwatch/) |

### Week 9 Results:

- Seeded catalog with 150+ authentic USDA food nutrition items with verified nutrient metrics.
- Entire cloud environment codified in modular Terraform scripts, enabling rapid replication.
- Implemented keyless GitHub Actions deployment pipelines backed by secure AWS STS OIDC tokens.
- 7 proactive CloudWatch alarms operational, forwarding real-time operational alerts via SNS.
