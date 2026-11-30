---
title: "Nhật ký tuần 9"
pre: "1.9."
weight: 9
status: "ready"
---

**Chủ đề:** Dữ liệu và Triển khai AWS với Terraform

**Thời gian:** 09/11/2026 – 13/11/2026

### Mục tiêu tuần 9:

- Nạp bộ dữ liệu dinh dưỡng thực tế từ USDA FoodData Central.
- Tự động hóa triển khai hạ tầng đám mây AWS bằng Terraform.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Thu thập và import bộ dữ liệu thực phẩm chuẩn từ USDA FoodData Central | 09/11/2026 | 09/11/2026 | [USDA FoodData API](https://fdc.nal.usda.gov/api-guide) |
| Thứ Ba | Xây dựng cấu trúc module Terraform để quản lý hạ tầng đám mây dạng mã | 10/11/2026 | 10/11/2026 | [Terraform Best Practices](https://developer.hashicorp.com/terraform/tutorials/aws) |
| Thứ Tư | Khai báo mã Terraform cho VPC, RDS Multi-AZ, ECS Fargate và CloudFront | 11/11/2026 | 11/11/2026 | [Terraform AWS Provider](https://registry.terraform.io/providers/hashicorp/aws/latest/docs) |
| Thứ Năm | Triển khai ứng dụng lên AWS qua GitHub Actions sử dụng xác thực OIDC | 12/11/2026 | 12/11/2026 | [GitHub Actions OIDC](https://docs.github.com/actions/security-for-github-actions/security-hardening-your-deployments/configuring-openid-connect-in-amazon-web-services) |
| Thứ Sáu | Thiết lập rào chắn Bedrock Guardrails và kích hoạt CloudWatch Alarms gửi SNS | 13/11/2026 | 13/11/2026 | [Amazon CloudWatch Alarms](https://docs.aws.amazon.com/cloudwatch/) |

### Kết quả tuần 9:

- Catalog sở hữu kho dữ liệu thật với hơn 150 sản phẩm dinh dưỡng chính xác từ nguồn USDA.
- Toàn bộ hạ tầng đám mây được quản lý tập trung bằng mã nguồn Terraform, tái tạo môi trường dễ dàng.
- Quy trình deploy ứng dụng hoàn toàn tự động hóa qua OIDC, không để lộ bất kỳ Secret Key nào trong repo.
- Hệ thống giám sát với 7 cảnh báo CloudWatch luôn túc trực, thông báo sự cố qua email kịp thời.
