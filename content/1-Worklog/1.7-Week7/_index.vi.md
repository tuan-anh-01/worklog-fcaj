---
title: "Nhật ký tuần 7"
pre: "1.7."
weight: 7
status: "ready"
---

**Chủ đề:** Khởi tạo dự án và khung ứng dụng

**Thời gian:** 26/10/2026 – 30/10/2026

### Mục tiêu tuần 7:

- Thống nhất phạm vi tính năng MVP cho dự án Nutrition E-Commerce.
- Khởi tạo khung ứng dụng Spring Boot, React và xác thực Cognito.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Thống nhất yêu cầu kỹ thuật và phân định ranh giới tính năng cho bản MVP | 26/10/2026 | 26/10/2026 | [Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) |
| Thứ Ba | Xây dựng cấu trúc schema PostgreSQL (sản phẩm, dinh dưỡng) dùng migration Flyway | 27/10/2026 | 27/10/2026 | [Flyway Migrations](https://documentation.red-gate.com/flyway) |
| Thứ Tư | Hoàn thiện bản vẽ kiến trúc hệ thống tổng thể với draw.io theo chuẩn AWS | 28/10/2026 | 28/10/2026 | [AWS Architecture Guidelines](https://aws.amazon.com/architecture/) |
| Thứ Năm | Khởi tạo dự án Spring Boot 4, tích hợp xác thực qua Amazon Cognito User Pool | 29/10/2026 | 29/10/2026 | [Spring Boot Framework](https://docs.spring.io/spring-boot/index.html) |
| Thứ Sáu | Kết nối giao diện React với API catalog và hoàn thiện script chạy START/STOP local | 30/10/2026 | 30/10/2026 | [React Development](https://react.dev/learn) |

### Kết quả tuần 7:

- Chốt phạm vi MVP: catalog tra cứu, tài khoản người dùng, giỏ hàng, đơn hàng và AI tra cứu chỉ đọc.
- Cơ sở dữ liệu được phiên bản hóa chuyên nghiệp bằng Flyway V1–V3, tránh lỗi xung đột schema giữa các thành viên.
- Hệ thống xác thực người dùng được bảo vệ bởi Cognito JWT, đảm bảo chỉ có token hợp lệ mới gọi được API.
- Chạy thử nghiệm mượt mà toàn bộ backend và frontend trên máy cá nhân chỉ với 1 thao tác.
