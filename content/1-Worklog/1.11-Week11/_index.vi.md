---
title: "Nhật ký tuần 11"
pre: "1.11."
weight: 11
status: "ready"
---

**Chủ đề:** Chịu lỗi Multi-AZ, Chi phí và Budgets

**Thời gian:** 23/11/2026 – 27/11/2026

### Mục tiêu tuần 11:

- Kiểm chứng năng lực tự phục hồi của kiến trúc Multi-AZ trên AWS.
- Lập dự toán chi phí chi tiết bằng AWS Pricing Calculator và thiết lập ngân sách.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Diễn tập kịch bản chuyển vùng dự phòng (Failover) trên cụm RDS Multi-AZ | 23/11/2026 | 23/11/2026 | [RDS Failover Testing](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html) |
| Thứ Ba | Sử dụng AWS Pricing Calculator lập bảng dự toán chi phí vận hành chi tiết | 24/11/2026 | 24/11/2026 | [AWS Pricing Calculator](https://docs.aws.amazon.com/pricing-calculator/latest/userguide/what-is-pricing-calculator.html) |
| Thứ Tư | Thiết lập hạn mức cảnh báo ngân sách AWS Budgets và kiểm thử luồng IPN thanh toán | 25/11/2026 | 25/11/2026 | [AWS Budgets Setup](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) |
| Thứ Năm | Chạy bộ kiểm thử tự động đánh giá độ chính xác và an toàn của tính năng AI | 26/11/2026 | 26/11/2026 | [AI Safety Evaluation](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html) |
| Thứ Sáu | Rà soát tài nguyên hệ thống, tối ưu hóa các thành phần tiêu tốn chi phí | 27/11/2026 | 27/11/2026 | [Cloud Cost Optimization](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) |

### Kết quả tuần 11:

- Diễn tập failover thành công: khi AZ chính gặp sự cố, hệ thống chuyển sang standby trong vòng 30 giây mà không mất dữ liệu.
- Bảng dự toán chi phí minh bạch: ước tính $116.40/tháng khi chạy liên tục, và chỉ khoảng $27/tháng khi tối ưu bật/tắt theo nhu cầu demo.
- Ngân sách $100 AWS Credit được quản lý chặt chẽ với các ngưỡng cảnh báo sớm từ AWS Budgets.
- Bộ đánh giá AI xác nhận 100% các câu hỏi đều tuân thủ rào chắn an toàn, không có tình trạng bịa đặt số liệu dinh dưỡng.
