---
title: "Week 11 Worklog"
pre: "1.11."
weight: 11
status: "ready"
---

**Theme:** Multi-AZ Resilience, Costing & Budgets

**Timeline:** 23/11/2026 – 27/11/2026

### Week 11 Objectives:

- Validate automated recovery resilience of Multi-AZ architecture on AWS.
- Draft operational expenditure estimates using AWS Pricing Calculator and Budgets.

### Tasks carried out this week:

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Monday | Executed simulated Multi-AZ failover drill on RDS PostgreSQL and ECS tasks | 23/11/2026 | 23/11/2026 | [RDS Failover Testing](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html) |
| Tuesday | Modeled system operational cost projections using AWS Pricing Calculator | 24/11/2026 | 24/11/2026 | [AWS Pricing Calculator](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html) |
| Wednesday | Configured AWS Budgets alerts and validated VNPAY IPN webhook persistence | 25/11/2026 | 25/11/2026 | [AWS Budgets Setup](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) |
| Thursday | Executed automated safety evaluation testing AI guardrail boundary conditions | 26/11/2026 | 26/11/2026 | [AI Safety Evaluation](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html) |
| Friday | Audited cloud infrastructure resources, eliminating unneeded capacity waste | 27/11/2026 | 27/11/2026 | [Cloud Cost Optimization](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) |

### Week 11 Results:

- Resilience drill succeeded: standby instance took over primary workload in under 30s with zero loss.
- Formulated verified cost model: $116.40/month continuous uptime, or ~$27/month on-demand demo cycles.
- $100 AWS promotional credit budget safeguarded through proactive automated threshold notifications.
- AI benchmark confirmed zero hallucinations with 100% compliance against safety guardrails.
