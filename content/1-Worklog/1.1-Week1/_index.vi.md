---
title: "Nhật ký tuần 1"
pre: "1.1."
weight: 1
status: "ready"
---

**Chủ đề:** Nền tảng AWS và AWS CLI

**Thời gian:** 14/09/2026 – 18/09/2026

### Mục tiêu tuần 1:

- Làm quen với mô hình hạ tầng toàn cầu của AWS và phân định trách nhiệm bảo mật.
- Cài đặt, xác thực và thực hành các thao tác cơ bản với AWS CLI v2.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Khảo sát hạ tầng AWS Global và lựa chọn vùng Singapore (ap-southeast-1) | 14/09/2026 | 14/09/2026 | [AWS Global Infrastructure](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html) |
| Thứ Ba | Tìm hiểu mô hình Shared Responsibility và quy chuẩn bảo mật tài khoản | 15/09/2026 | 15/09/2026 | [AWS Shared Responsibility](https://aws.amazon.com/compliance/shared-responsibility-model/) |
| Thứ Tư | Thiết lập tài khoản Free Tier, kích hoạt MFA cho Root và tạo IAM User | 16/09/2026 | 16/09/2026 | [AWS Free Tier Setup](https://aws.amazon.com/free/) |
| Thứ Năm | Cài đặt công cụ AWS CLI v2 và cấu hình Access Key, Secret Key trên máy | 17/09/2026 | 17/09/2026 | [AWS CLI Configuration](https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html) |
| Thứ Sáu | Kiểm tra kết nối CLI bằng lệnh sts get-caller-identity và liệt kê tài nguyên | 18/09/2026 | 18/09/2026 | [AWS STS Reference](https://docs.aws.amazon.com/STS/latest/APIReference/) |

### Kết quả tuần 1:

- Hiểu rõ vai trò của Region, AZ và Edge Location; chọn ap-southeast-1 làm khu vực triển khai chính nhằm tối ưu độ trễ cho người dùng Việt Nam.
- Nắm vững ranh giới trách nhiệm: AWS chịu trách nhiệm bảo mật đám mây, người dùng chịu trách nhiệm bảo mật dữ liệu và cấu hình trong đám mây.
- Tài khoản AWS được bảo vệ bằng lớp xác thực MFA; hoàn tất cấu hình công cụ dòng lệnh AWS CLI v2.
- Thực hiện thành công các lệnh kiểm tra danh tính và truy vấn tài nguyên qua terminal một cách nhanh chóng.
