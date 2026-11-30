---
title: "Nhật ký tuần 10"
pre: "1.10."
weight: 10
status: "ready"
---

**Chủ đề:** Hoàn thiện Tính năng và Xác minh

**Thời gian:** 16/11/2026 – 20/11/2026

### Mục tiêu tuần 10:

- Tích hợp mô hình AI tra cứu dinh dưỡng và cổng thanh toán thử nghiệm.
- Thực hiện kiểm thử tự động toàn diện để xác minh tính ổn định của hệ thống.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Hoàn thiện dữ liệu 152 sản phẩm và tích hợp cổng thanh toán VNPAY sandbox | 16/11/2026 | 16/11/2026 | [VNPAY Integration Docs](https://sandbox.vnpayment.vn/apis/docs/gioi-thieu/) |
| Thứ Ba | Tối ưu hóa giao diện hiển thị chi tiết chỉ số dinh dưỡng và cảnh báo dị ứng | 17/11/2026 | 17/11/2026 | [UI Design System](https://react.dev/) |
| Thứ Tư | Tích hợp mô hình Bedrock Nova 2 Lite (vùng Tokyo) vào backend Spring Boot | 18/11/2026 | 18/11/2026 | [Amazon Bedrock API](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html) |
| Thứ Năm | Viết kịch bản kiểm thử tự động toàn trình (E2E testing) bằng công cụ Playwright | 19/11/2026 | 19/11/2026 | [Playwright Automation](https://playwright.dev/) |
| Thứ Sáu | Kiểm tra nhật ký truy cập qua CloudTrail và thiết lập giám sát ALB access log | 20/11/2026 | 20/11/2026 | [AWS CloudTrail Audit](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html) |

### Kết quả tuần 10:

- Danh mục 152 sản phẩm trong 11 danh mục hoạt động mượt mà với bộ lọc đa tiêu chí (dị ứng, chế độ ăn).
- Cổng thanh toán VNPAY sandbox xử lý đơn hàng chính xác, có cơ chế lưu vết giao dịch minh bạch.
- Tính năng trợ lý AI hoạt động ổn định trên vùng Tokyo, phản hồi câu hỏi về thực đơn dưới 2 giây.
- Bộ test tự động Playwright xác nhận 100% các luồng người dùng cốt lõi đều đạt chuẩn chất lượng.
