---
title: "Nhật ký tuần 3"
pre: "1.3."
weight: 3
status: "ready"
---

**Chủ đề:** Amazon VPC, Mạng & Tham dự Sự kiện AWS AI Day

**Thời gian:** 28/09/2026 – 02/10/2026

### Mục tiêu tuần 3:

- Thiết kế cấu trúc mạng riêng ảo Amazon VPC nhiều tầng an toàn.
- Mở rộng hiểu biết thực tế qua sự kiện AWS Cloud & AI Day Hanoi.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Thiết kế sơ đồ mạng VPC CIDR 10.20.0.0/16 đáp ứng mô hình Multi-AZ | 28/09/2026 | 28/09/2026 | [Amazon VPC Planning](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html) |
| Thứ Ba | Tham dự sự kiện AWS Cloud & AI Day Hanoi (Watch Party tại Bitexco) | 29/09/2026 | 29/09/2026 | [AWS Technology Events](https://aws.amazon.com/events/) |
| Thứ Tư | Phân chia các Subnet Public và Private cách ly trên 2 Availability Zones | 30/09/2026 | 30/09/2026 | [VPC Subnet Segmentation](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Subnets.html) |
| Thứ Năm | Thiết lập Route Table và kết nối Internet Gateway cho subnet công khai | 01/10/2026 | 01/10/2026 | [VPC Routing](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Route_Tables.html) |
| Thứ Sáu | Cấu hình Security Group kiểm soát luồng traffic vào máy chủ | 02/10/2026 | 02/10/2026 | [Network Security Groups](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Security.html) |

### Kết quả tuần 3:

- Thiết kế hoàn chỉnh sơ đồ mạng VPC 10.20.0.0/16 với 4 subnets, sẵn sàng phục vụ triển khai cụm ứng dụng và CSDL.
- Tiếp cận các khái niệm mới về Agentic AI, Agent Hook và giao thức MCP tại sự kiện công nghệ AWS.
- Tách biệt rõ ràng tầng công khai (chạy ALB) và tầng riêng tư (chạy backend và RDS) nhằm đảm bảo an toàn tối đa.
- Hiểu sâu về cơ chế lọc gói tin stateful của Security Group so với stateless của Network ACL.
