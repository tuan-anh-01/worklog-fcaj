# 🚀 AWS FCAJ Internship Report — Nguyễn Phạm Tuấn Anh

[![Verify report](https://img.shields.io/badge/Verify%20report-passing-brightgreen.svg)](https://worklog-fcaj.vercel.app)
[![React](https://img.shields.io/badge/React-18-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646cff.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![AWS Cloud](https://img.shields.io/badge/AWS-Cloud--Native-FF9900.svg)](https://aws.amazon.com/)

Báo cáo thực tập **Workforce Bootcamp — First Cloud AI Journey (FCAJ)** của sinh viên **Nguyễn Phạm Tuấn Anh** (Trường Đại học FPT TP. Hồ Chí Minh — Chuyên ngành An toàn thông tin) tại **Công ty TNHH Amazon Web Services Viet Nam**. Báo cáo tổng hợp toàn bộ hành trình 12 tuần thực tập kỹ thuật Cloud & AI, 3 bài viết chuyên sâu chia sẻ cộng đồng, và đồ án Workshop triển khai nền tảng Thương mại Điện tử Dinh dưỡng Minh bạch chuẩn Enterprise trên AWS.

🔗 **[Xem báo cáo trực tiếp (Vercel)](https://worklog-fcaj.vercel.app/profile)** &nbsp;•&nbsp; 🛒 **[Nền tảng Nutrition E-Commerce Live (CloudFront)](https://ddn09pubqlwme.cloudfront.net/)** &nbsp;•&nbsp; 🎥 **[Video Demo Workshop (YouTube - 4:57)](https://youtu.be/_yt_s3DTMr0)** &nbsp;•&nbsp; 💻 **[Mã nguồn Client tương tác](worklog-app/client)**

---

## 📑 Nội dung báo cáo

| Phần | Nội dung | Trạng thái nội dung & Minh chứng |
| :--- | :--- | :--- |
| **1. Worklog** | 12 tuần thực tập (14/09/2026 – 04/12/2026) | Hoàn thành 100% mục tiêu tuần, nhật ký tác vụ hàng ngày, kỹ năng & thời lượng công việc. |
| **2. Proposal** | Đề xuất giải pháp kiến trúc Nutrition Platform | Thiết kế Cloud-Native trên AWS: ECS Fargate, Multi-AZ RDS PostgreSQL, FinOps, WAF, AWS STS caption (25/11/2026) & 5 tài liệu GitHub kỹ thuật. |
| **3. Blogs Posted** | 3 bài viết kỹ thuật chuyên sâu cộng đồng | Đủ 3 bài chia sẻ trên AWS Study Group / Builder Center (Amazon Bedrock Agent, AWS NAT Gateway FinOps, AWS S3 VPC Private Link). |
| **4. Event Participated** | 2 sự kiện công nghệ AWS lớn tại Bitexco HCM | Đủ 2 sự kiện (AWS Cloud & AI Day Watch Party & Fireside Chat cùng Dr. Werner Vogels - CTO Amazon), đúc kết tư duy *The Frugal Architect* & GenAI. |
| **5. Workshop** | Xây dựng Nền tảng E-Commerce Dinh dưỡng Minh bạch | 8 bước thực hành chuẩn hóa: Terraform IaC, React SPA, Spring Boot 4 ARM64, Bedrock Nova 2 Lite, kịch bản Multi-AZ failover (20–45s), 7 CloudWatch Alarms & FinOps Schedule. |
| **6. Self-evaluation** | 12 tiêu chí tự đánh giá năng lực & tác phong | Hoàn thiện kỹ năng chuyên môn Cloud/DevOps, khả năng tự học, tính chủ động và kỷ luật an toàn thông tin. |
| **7. Feedback** | Chia sẻ và đóng góp ý kiến hoàn thiện chương trình | Đề xuất cải tiến tài liệu lab thực hành và tăng cường kịch bản mô phỏng sự cố thực tế. |
| **8. Final Report** | Báo cáo tổng hợp xuất bản tiêu chuẩn | Trang in ấn PDF chuyên nghiệp, tích hợp QR code, badge và layout tối ưu in ấn. |

---

## 🏗️ Kiến trúc & Công nghệ Đồ án Workshop

- **Hạ tầng dưới dạng mã (IaC)**: Terraform modular tổ chức theo 4 tầng (network, security, database, application).
- **Backend Service**: Spring Boot 4 / Java 21 biên dịch ARM64 chạy trên **AWS ECS Fargate**, cấu hình Secrets Manager & Flyway Migration.
- **Cơ sở dữ liệu**: **Amazon RDS PostgreSQL Multi-AZ** (db.t4g.micro) với kịch bản diễn tập Failover chuyển vùng tự động trong 20–45 giây.
- **Trí tuệ nhân tạo (AI)**: **Amazon Bedrock (Nova 2 Lite)** kết hợp **Bedrock Guardrails** phân tích khẩu phần dinh dưỡng theo chuẩn USDA.
- **Frontend & Phân phối toàn cầu**: React SPA build Vite lưu trữ trên Amazon S3 và phân phối bảo mật qua **Amazon CloudFront** với Origin Access Control (OAC).
- **Bảo mật & Giám sát**: AWS WAF Rate Limiting, IAM Least Privilege, 7 CloudWatch Metric Alarms và thông báo SNS.

---

## 💻 Hướng dẫn chạy thử nghiệm tại máy cá nhân (Local Development)

### 1. Ứng dụng Báo cáo tương tác (React SPA Client)
```bash
# Di chuyển vào thư mục client
cd worklog-app/client

# Cài đặt gói phụ thuộc
npm install

# Khởi chạy server phát triển
npm run dev

# Mở trình duyệt tại: http://localhost:5173
```

### 2. Trang tài liệu Hugo (Hugo Documentation Site)
```bash
# Chạy Hugo dev server (yêu cầu cài đặt Hugo)
hugo server -D

# Mở trình duyệt tại: http://localhost:1313
```

---

## 👤 Thông tin Tác giả

- **Sinh viên:** Nguyễn Phạm Tuấn Anh (SE196692)
- **Trường:** Đại học FPT TP. Hồ Chí Minh
- **Ngành học:** An toàn thông tin (Information Assurance)
- **Email:** [nguyenphamtuananh2402@gmail.com](mailto:nguyenphamtuananh2402@gmail.com)
- **GitHub:** [github.com/tuan-anh-01](https://github.com/tuan-anh-01)
- **LinkedIn:** [linkedin.com/in/anh-tuấn-a32b17383](https://www.linkedin.com/in/anh-tu%E1%BA%A5n-a32b17383/)
- **Đơn vị thực tập:** Công ty TNHH Amazon Web Services Viet Nam
- **Chương trình:** Workforce Bootcamp — First Cloud AI Journey (FCAJ)

---

*Bản quyền nội dung thuộc về Nguyễn Phạm Tuấn Anh & Amazon Web Services Viet Nam — First Cloud AI Journey.*
