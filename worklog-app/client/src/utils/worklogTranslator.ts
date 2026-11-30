// Smart Translator utility for FCAJ Worklogs
// Bridges database English seed data and Vietnamese UI view

const EXACT_TRANSLATIONS: Record<string, string> = {
  // Titles - Week 1
  'Program orientation & team introductions': 'Định hướng chương trình & giới thiệu nhóm, mentor',
  'AWS Cloud Fundamentals - Overview of AWS Services': 'Nền tảng điện toán đám mây AWS - Tổng quan dịch vụ AWS',
  'AWS Account Setup & Console/CLI Configuration': 'Thiết lập tài khoản AWS & Cấu hình Console / CLI',
  'EC2 Introduction - Instance Types, AMI, EBS': 'Giới thiệu Amazon EC2 - Phân loại Instance, AMI, EBS',
  'EC2 Hands-on: Launch, Connect via SSH, EBS Attach': 'Thực hành EC2: Khởi chạy, Kết nối SSH, Gắn ổ đĩa EBS',

  // Descriptions - Week 1
  'Attended the program kickoff meeting, got introduced to team members and mentors. Read through all internship rules, regulations, and code of conduct documents. Set up communication channels (Slack, email).':
    'Tham dự buổi họp kick-off chương trình, làm quen với các thành viên và mentor. Đọc kỹ toàn bộ quy chế, quy định và quy tắc ứng xử thực tập. Thiết lập các kênh giao tiếp nội bộ (Slack, email).',
  'Studied AWS cloud computing concepts: on-demand delivery, pay-as-you-go pricing. Explored AWS service categories: Compute, Storage, Networking, Database, Security, AI/ML. Watched AWS skill builder courses and took notes.':
    'Nghiên cứu các khái niệm điện toán đám mây AWS: phân phối theo nhu cầu, chi trả theo mức sử dụng. Khám phá các nhóm dịch vụ AWS: Compute, Storage, Networking, Database, Security, AI/ML. Học các khóa học AWS Skill Builder và ghi chép tóm tắt.',
  'Created AWS Free Tier account. Set up MFA on root account. Created first IAM admin user. Installed and configured AWS CLI v2 on local machine. Configured AWS credentials (Access Key, Secret Key, default region ap-southeast-1).':
    'Khởi tạo tài khoản AWS Free Tier. Thiết lập xác thực đa yếu tố (MFA) cho tài khoản Root. Tạo người dùng IAM quản trị đầu tiên. Cài đặt và cấu hình AWS CLI v2 trên máy cục bộ (Access Key, Secret Key, region mặc định ap-southeast-1).',
  'Studied EC2 instance types: General Purpose, Compute Optimized, Memory Optimized, Storage Optimized. Understood AMI concepts (Amazon Machine Image). Learned about EBS volume types: gp3, io1, st1, sc1. Studied pricing models: On-Demand, Reserved, Spot.':
    'Nghiên cứu các dòng EC2 instance: General Purpose, Compute Optimized, Memory Optimized, Storage Optimized. Nắm rõ khái niệm AMI (Amazon Machine Image). Tìm hiểu các loại ổ đĩa EBS: gp3, io1, st1, sc1. Phân tích các mô hình chi phí: On-Demand, Reserved, Spot.',
  'Launched first EC2 instance (t3.micro, Amazon Linux 2023, Singapore region). Created key pair and security group. Connected via SSH from local machine. Attached and mounted EBS volume. Installed Apache web server. Tested with Elastic IP.':
    'Khởi chạy EC2 instance đầu tiên (t3.micro, Amazon Linux 2023, Singapore region). Tạo Key Pair và Security Group. Kết nối qua SSH từ máy cục bộ. Gắn và mount ổ đĩa EBS. Cài đặt web server Apache. Kiểm thử truy cập với Elastic IP.',

  // Results - Week 1
  'Successfully onboarded into the FCAJ program. All communication channels configured. Internship schedule and goals are clear.':
    'Hoàn tất onboarding vào chương trình FCAJ. Cấu hình xong kênh liên lạc. Nắm rõ lịch trình và mục tiêu thực tập.',
  'Gained solid understanding of cloud computing paradigm and AWS service portfolio. Created summary notes on 20+ AWS services.':
    'Nắm vững mô hình điện toán đám mây và danh mục dịch vụ AWS. Hoàn thành ghi chép tổng hợp hơn 20 dịch vụ AWS cốt lõi.',
  'AWS account fully secured with MFA. AWS CLI configured and verified. Successfully ran first CLI commands to list regions and EC2 instances.':
    'Tài khoản AWS được bảo mật toàn diện với MFA. Cấu hình và xác minh AWS CLI thành công. Chạy thử nghiệm các lệnh CLI đầu tiên liệt kê region và EC2 instances.',
  'Can explain differences between EC2 instance families. Understand EBS volume selection criteria. Created comparison table of pricing models.':
    'Có thể phân biệt rõ ràng các dòng instance EC2. Nắm vững tiêu chí lựa chọn ổ đĩa EBS. Lập bảng so sánh chi tiết các mô hình định giá EC2.',
  'Successfully launched and configured EC2 instance. Web server running and accessible via public IP. EBS volume attached and formatted. Documented complete step-by-step guide.':
    'Khởi chạy và cấu hình EC2 instance thành công. Web server hoạt động và truy cập được qua public IP. Ổ đĩa EBS được gắn và định dạng thành công. Hoàn thiện tài liệu hướng dẫn từng bước.',

  // Titles - Week 2
  'EC2 Auto Scaling Groups - Theory & Configuration': 'Amazon EC2 Auto Scaling Groups - Lý thuyết & Cấu hình',
  'Elastic Load Balancing - ALB Configuration': 'Elastic Load Balancing - Cấu hình Application Load Balancer (ALB)',
  'ALB & Auto Scaling Integration': 'Tích hợp Application Load Balancer & Auto Scaling Groups',
  'EC2 Monitoring with CloudWatch': 'Giám sát Amazon EC2 với Amazon CloudWatch',
  'Week 2 Review & Mini-Project: Resilient Web App': 'Tổng kết Tuần 2 & Dự án nhỏ: Ứng dụng Web đàn hồi cao',

  // Titles - Week 3
  'Amazon S3 Fundamentals - Buckets & Objects': 'Nền tảng Amazon S3 - Quản lý Bucket & Object',
  'S3 Security & Access Control': 'Bảo mật Amazon S3 & Kiểm soát truy cập',
  'S3 Lifecycle Policies & Storage Classes': 'Chính sách vòng đời S3 Lifecycle & Các lớp lưu trữ',
  'S3 Static Website Hosting & CloudFront': 'Lưu trữ Website tĩnh trên S3 & Tích hợp CloudFront CDN',
  'Week 3 Review & Hands-on Lab': 'Tổng kết Tuần 3 & Bài thực hành Lab S3',

  // Titles - Week 4
  'Amazon VPC Architecture - Subnets & Route Tables': 'Kiến trúc Amazon VPC - Subnets & Bảng định tuyến',
  'VPC Internet Access - IGW & NAT Gateway': 'Truy cập Internet cho VPC - Internet Gateway & NAT Gateway',
  'VPC Security - Security Groups & Network ACLs': 'Bảo mật VPC - Security Groups & Network ACLs',
  'VPC Peering & Endpoints': 'VPC Peering & VPC Endpoints (PrivateLink)',
  'Week 4 Review & VPC Design Project': 'Tổng kết Tuần 4 & Dự án thiết kế kiến trúc VPC',

  // Titles - Week 5
  'Amazon RDS Overview & Database Engines': 'Tổng quan Amazon RDS & Các hệ quản trị cơ sở dữ liệu',
  'RDS High Availability - Multi-AZ & Read Replicas': 'Tính sẵn sàng cao cho RDS - Multi-AZ & Read Replicas',
  'Amazon DynamoDB - NoSQL Database Service': 'Amazon DynamoDB - Dịch vụ cơ sở dữ liệu NoSQL',
  'Database Migration & Backup Strategies': 'Chiến lược sao lưu & Di chuyển cơ sở dữ liệu',
  'Week 5 Review & Full Stack App with RDS': 'Tổng kết Tuần 5 & Ứng dụng Full-Stack với RDS',

  // Titles - Week 6
  'AWS IAM Advanced - Policies, Roles & Boundaries': 'AWS IAM Nâng cao - Chính sách, Vai trò & Ranh giới quyền hạn',
  'AWS Organizations & Service Control Policies (SCP)': 'AWS Organizations & Chính sách kiểm soát dịch vụ (SCP)',
  'AWS IAM Identity Center (SSO)': 'AWS IAM Identity Center - Quản lý truy cập tập trung SSO',
  'Cloud Security Auditing & Compliance': 'Kiểm toán bảo mật đám mây & Tuân thủ quy chuẩn',
  'Week 6 Review & Security Hardening Lab': 'Tổng kết Tuần 6 & Bài Lab gia cố an ninh đám mây',
}

/**
 * Translates worklog title, description, or result into Vietnamese if isVi is true.
 * If isVi is false, returns original English text.
 */
export function translateWorklogText(text: string, isVi: boolean): string {
  if (!text) return ''
  if (!isVi) return text

  const trimmed = text.trim()
  if (EXACT_TRANSLATIONS[trimmed]) {
    return EXACT_TRANSLATIONS[trimmed]
  }

  return text
}
