---
title: "Nhật ký tuần 2"
pre: "1.2."
weight: 2
status: "ready"
---

**Chủ đề:** Quản trị VPS Amazon Lightsail & Bảo mật IAM

**Thời gian:** 21/09/2026 – 25/09/2026

### Mục tiêu tuần 2:

- Khởi tạo và quản trị máy chủ ảo VPS với Amazon Lightsail.
- Nghiên cứu nguyên tắc phân quyền tối thiểu (Least Privilege) với IAM.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Khởi tạo máy chủ ảo VPS Amazon Lightsail trên hệ điều hành Ubuntu 22.04 | 21/09/2026 | 21/09/2026 | [Amazon Lightsail](https://aws.amazon.com/lightsail/) |
| Thứ Ba | Gán địa chỉ IP tĩnh (Static IP) và mở cổng tường lửa cần thiết | 22/09/2026 | 22/09/2026 | [Lightsail Networking](https://lightsail.aws.amazon.com/ls/docs/) |
| Thứ Tư | Kết nối SSH qua Key Pair và cấu hình chạy ứng dụng ngầm bằng systemd | 23/09/2026 | 23/09/2026 | [Linux Systemd Guide](https://systemd.io/) |
| Thứ Năm | Nghiên cứu cấu trúc IAM Policy JSON và nguyên tắc đặc quyền tối thiểu | 24/09/2026 | 24/09/2026 | [IAM Best Practices](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) |
| Thứ Sáu | Thử nghiệm phân quyền IAM Role và kiểm tra cơ chế chặn truy cập trái phép | 25/09/2026 | 25/09/2026 | [IAM Policies](https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html) |

### Kết quả tuần 2:

- Khởi chạy thành công VPS Lightsail tại Singapore với Static IP và cấu hình tường lửa mở đúng các cổng cần thiết.
- Cấu hình file systemd service giúp ứng dụng chạy ngầm liên tục và tự khởi động lại khi gặp sự cố.
- Hiểu rõ role dùng cho dịch vụ và phiên tạm thời, user chỉ dùng khi cần; ưu tiên role thay cho access key dài hạn.
- Viết policy chỉ cho phép quyền đọc tài nguyên; thao tác ghi bị AccessDenied đúng như kỳ vọng.
