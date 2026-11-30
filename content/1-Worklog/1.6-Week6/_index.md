---
title: "Week 6 Worklog"
pre: "1.6."
weight: 6
status: "ready"
---

**Theme:** Amazon DynamoDB & Cloud Databases

**Timeline:** 19/10/2026 – 23/10/2026

### Week 6 Objectives:

- Model NoSQL data structures with Amazon DynamoDB.
- Solidify relational RDS database foundations for the capstone project.

### Tasks carried out this week:

| Day | Task | Start Date | Completion Date | Reference Material |
| --- | --- | --- | --- | --- |
| Monday | Researched DynamoDB NoSQL model and drafted Partition/Sort key schemes | 19/10/2026 | 19/10/2026 | [Amazon DynamoDB Guide](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html) |
| Tuesday | Provisioned test table and executed CRUD operations using AWS CLI | 20/10/2026 | 20/10/2026 | [DynamoDB CLI Usage](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html) |
| Wednesday | Compared read efficiency between targeted Query and table-wide Scan | 21/10/2026 | 21/10/2026 | [DynamoDB Queries](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html) |
| Thursday | Provisioned Amazon RDS PostgreSQL instance within isolated private subnet | 22/10/2026 | 22/10/2026 | [Amazon RDS PostgreSQL](https://aws.amazon.com/rds/postgresql/) |
| Friday | Evaluated architectural trade-offs between relational RDS and NoSQL DynamoDB | 23/10/2026 | 23/10/2026 | [AWS Database Selection](https://aws.amazon.com/products/databases/) |

### Week 6 Results:

- Designed composite primary keys ensuring uniform hash distribution across table partitions.
- Confirmed that partition Query operations require drastically fewer read capacity units than Scan.
- Successfully provisioned private PostgreSQL database instance ready for application linking.
- Affirmed PostgreSQL as the optimal transactional backbone for the Nutrition E-Commerce capstone.
