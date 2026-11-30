---
title: "Nhật ký tuần 5"
pre: "1.5."
weight: 5
status: "ready"
---

**Chủ đề:** Amazon S3 và Lưu Trữ Dữ Liệu

**Thời gian:** 12/10/2026 – 16/10/2026

### Mục tiêu tuần 5:

- Tạo và thiết lập chính sách bảo mật cho kho lưu trữ đối tượng S3.
- Ứng dụng S3 Versioning và cơ chế tối ưu chi phí với Lifecycle Rules.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Tạo S3 Bucket lưu trữ tài nguyên và bật tính năng Block Public Access | 12/10/2026 | 12/10/2026 | [Amazon S3 Setup](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) |
| Thứ Ba | Tải tệp lên bucket và tạo Presigned URL chia sẻ file có giới hạn thời gian | 13/10/2026 | 13/10/2026 | [S3 Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/ShareObjectPreSignedURL.html) |
| Thứ Tư | Kích hoạt S3 Versioning nhằm chống nguy cơ ghi đè hoặc xóa nhầm dữ liệu | 14/10/2026 | 14/10/2026 | [S3 Versioning](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Versioning.html) |
| Thứ Năm | Cấu hình quy tắc Lifecycle tự động chuyển dữ liệu cũ sang Glacier | 15/10/2026 | 15/10/2026 | [S3 Lifecycle Rules](https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html) |
| Thứ Sáu | Kiểm tra quyền truy cập Bucket Policy và dọn dẹp các tệp tin rác | 16/10/2026 | 16/10/2026 | [S3 Security Policies](https://docs.aws.amazon.com/AmazonS3/latest/userguide/bucket-policies.html) |

### Kết quả tuần 5:

- Kho lưu trữ S3 được khóa chặt với Block Public Access, ngăn chặn rò rỉ dữ liệu ngoài ý muốn.
- Cung cấp quyền truy cập tạm thời cho tệp ảnh và tài liệu thông qua cơ chế Presigned URL an toàn.
- Bảo toàn dữ liệu tuyệt đối nhờ tính năng Versioning, dễ dàng khôi phục phiên bản trước khi có sự cố.
- Tự động chuyển đổi các đối tượng cũ sang kho lạnh Glacier, tiết kiệm đáng kể chi phí lưu trữ dài hạn.
