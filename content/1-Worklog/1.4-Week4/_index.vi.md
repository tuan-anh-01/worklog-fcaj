---
title: "Nhật ký tuần 4"
pre: "1.4."
weight: 4
status: "ready"
---

**Chủ đề:** Amazon EC2 và Amazon EBS

**Thời gian:** 05/10/2026 – 09/10/2026

### Mục tiêu tuần 4:

- Khảo sát các dòng instance EC2 và lựa chọn kiến trúc phù hợp.
- Thực hành quản lý lưu trữ khối EBS và các phương thức truy cập an toàn.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Phân tích các dòng EC2 Instance và ưu thế tiết kiệm của chip ARM Graviton | 05/10/2026 | 05/10/2026 | [EC2 Instance Types](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html) |
| Thứ Ba | Khởi chạy máy chủ EC2 t4g.micro và kết nối quản trị qua Session Manager | 06/10/2026 | 06/10/2026 | [AWS Systems Manager](https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html) |
| Thứ Tư | Viết script User Data tự động cài đặt web server khi khởi động instance | 07/10/2026 | 07/10/2026 | [EC2 User Data](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html) |
| Thứ Năm | Gắn thêm ổ đĩa EBS gp3 và thực hành chụp snapshot sao lưu dữ liệu | 08/10/2026 | 08/10/2026 | [Amazon EBS Storage](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/AmazonEBS.html) |
| Thứ Sáu | Kiểm tra trạng thái máy chủ và dọn dẹp các tài nguyên thử nghiệm | 09/10/2026 | 09/10/2026 | [EC2 Resource Cleanup](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/terminating-instances.html) |

### Kết quả tuần 4:

- Lựa chọn dòng t4g ARM64 Graviton giúp giảm đến 20% chi phí so với kiến trúc x86 truyền thống.
- Loại bỏ hoàn toàn nhu cầu mở cổng SSH công khai nhờ sử dụng AWS Systems Manager Session Manager.
- Tự động hóa toàn bộ quá trình cài đặt phần mềm ngay khi instance vừa khởi chạy với script User Data.
- Làm chủ quy trình sao lưu và phục hồi dữ liệu ổ cứng với EBS Volume và Snapshot.
