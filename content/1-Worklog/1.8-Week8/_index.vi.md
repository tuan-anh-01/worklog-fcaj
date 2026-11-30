---
title: "Nhật ký tuần 8"
pre: "1.8."
weight: 8
status: "ready"
---

**Chủ đề:** Quy trình CI/CD và Giao diện người dùng

**Thời gian:** 02/11/2026 – 06/11/2026

### Mục tiêu tuần 8:

- Xây dựng quy trình tự động hóa kiểm thử mã nguồn với GitHub Actions.
- Thiết kế giao diện người dùng theo concept nhãn thành phần dinh dưỡng.

### Công việc thực hiện trong tuần:

| Thứ | Công việc | Ngày bắt đầu | Ngày hoàn thành | Tài liệu tham khảo |
| --- | --- | --- | --- | --- |
| Thứ Hai | Thiết lập workflow GitHub Actions tự động build và kiểm thử mã nguồn | 02/11/2026 | 02/11/2026 | [GitHub Actions CI](https://docs.github.com/actions) |
| Thứ Ba | Triển khai giao diện nhãn dinh dưỡng (Nutrition Facts) với Tailwind CSS | 03/11/2026 | 03/11/2026 | [Tailwind CSS Styling](https://tailwindcss.com/docs) |
| Thứ Tư | Kiểm tra khả năng tiếp cận (Accessibility WCAG) và hỗ trợ hiển thị mobile | 04/11/2026 | 04/11/2026 | [WCAG 2.2 Guidelines](https://www.w3.org/TR/WCAG22/) |
| Thứ Năm | Xây dựng các component hiển thị dinh dưỡng với cơ chế bảo vệ fail-closed | 05/11/2026 | 05/11/2026 | [React Components](https://react.dev/) |
| Thứ Sáu | Hoàn thiện luồng duyệt sản phẩm, thêm vào giỏ và đặt hàng phía người dùng | 06/11/2026 | 06/11/2026 | [React Router](https://reactrouter.com/) |

### Kết quả tuần 8:

- Mỗi Pull Request được tự động kiểm tra cú pháp và unit test trước khi merge, hạn chế tối đa lỗi hồi quy.
- Giao diện mang phong cách bảng thành phần dinh dưỡng chuyên nghiệp, trình bày rõ ràng lượng protein, calo và chất béo.
- Đáp ứng chuẩn trợ năng WCAG 2.2, hỗ trợ tốt cho người dùng thao tác bằng bàn phím và trên thiết bị di động.
- Cơ chế fail-closed hoạt động chính xác: sản phẩm chưa kiểm chứng thông tin sẽ được đánh dấu rõ ràng, minh bạch.
