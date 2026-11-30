---
title: "Nhật ký tuần 6"
pre: "1.6."
weight: 6
status: "ready"
---

**Chủ đề:** Amazon DynamoDB và Cơ Sở Dữ Liệu

**Thời gian:** 19/10/2026 – 23/10/2026

### Mục tiêu tuần 6:

- Nghiên cứu mô hình NoSQL với Amazon DynamoDB.
- Chuẩn bị kiến thức CSDL quan hệ Amazon RDS cho dự án capstone.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Nghiên cứu mô hình NoSQL DynamoDB và thiết kế Partition Key, Sort Key | 19/10/2026 | 19/10/2026 | [Amazon DynamoDB Guide](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html) |
| Thứ Ba | Thực hành tạo bảng và thao tác dữ liệu cơ bản qua giao diện AWS CLI | 20/10/2026 | 20/10/2026 | [DynamoDB CLI Usage](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.html) |
| Thứ Tư | So sánh hiệu năng và chi phí đọc dữ liệu giữa lệnh Query và Scan | 21/10/2026 | 21/10/2026 | [DynamoDB Queries](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.html) |
| Thứ Năm | Khởi tạo CSDL quan hệ Amazon RDS PostgreSQL trong private subnet | 22/10/2026 | 22/10/2026 | [Amazon RDS PostgreSQL](https://aws.amazon.com/rds/postgresql/) |
| Thứ Sáu | So sánh ưu nhược điểm giữa CSDL quan hệ (RDS) và phi quan hệ (DynamoDB) | 23/10/2026 | 23/10/2026 | [AWS Database Selection](https://aws.amazon.com/products/databases/) |

### Kết quả tuần 6:

- Hiểu cách thiết kế khóa chính phức hợp (Composite Key) để tối ưu hóa việc phân tán và truy vấn dữ liệu NoSQL.
- Nhận diện rõ lệnh Query chỉ đọc partition cần thiết, tiết kiệm tài nguyên hơn nhiều so với quét toàn bộ bảng (Scan).
- Cài đặt thành công phiên bản thử nghiệm RDS PostgreSQL trong môi trường mạng nội bộ cô lập.
- Xác định PostgreSQL là lựa chọn tối ưu cho dữ liệu sản phẩm và đơn hàng của dự án Nutrition E-Commerce.
