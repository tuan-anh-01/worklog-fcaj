import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

function formatDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function getWeekDates(weekNumber: number) {
  const weekStart = new Date(2026, 8, 14) // Month is 0-indexed: 8 is September
  weekStart.setDate(weekStart.getDate() + (weekNumber - 1) * 7)
  const weekEnd = new Date(weekStart)
  weekEnd.setDate(weekStart.getDate() + 4)
  return {
    startDate: formatDate(weekStart),
    endDate: formatDate(weekEnd),
  }
}

async function main() {
  console.log('🌱 Starting seed with unique customized worklog...')

  await prisma.reference.deleteMany()
  await prisma.worklog.deleteMany()
  await prisma.week.deleteMany()
  await prisma.project.deleteMany()
  await prisma.user.deleteMany()

  const user = await prisma.user.create({
    data: {
      fullName: 'Nguyễn Phạm Tuấn Anh',
      phone: '0912345678',
      email: 'nguyenphamtuananh2402@gmail.com',
      studentId: 'SE196692',
      university: 'FPT University Ho Chi Minh',
      major: 'Information Assurance',
      company: 'Amazon Web Services Viet Nam Company Limited',
      position: 'Workforce Bootcamp - First Cloud AI Journey',
      internshipStartDate: '2026-09-14',
      internshipEndDate: '2026-12-04',
      class: 'SE196692',
    },
  })
  console.log('✅ User created:', user.fullName)

  const projects = await Promise.all([
    prisma.project.create({
      data: {
        name: 'AWS Cloud Foundation',
        description: 'Core AWS services: IAM, VPC, Lightsail, EC2, S3, DynamoDB',
        status: 'COMPLETED', progress: 100,
        startDate: '2026-09-14', endDate: '2026-10-23', totalHours: 230, color: '#4F46E5',
      },
    }),
    prisma.project.create({
      data: {
        name: 'Nutrition E-Commerce (Capstone)',
        description: 'Production food e-commerce platform on AWS with Bedrock AI',
        status: 'COMPLETED', progress: 100,
        startDate: '2026-10-26', endDate: '2026-11-20', totalHours: 160, color: '#059669',
      },
    }),
    prisma.project.create({
      data: {
        name: 'Resilience & Workshop',
        description: 'Multi-AZ failover testing, Hands-on Workshop, and pricing analysis',
        status: 'COMPLETED', progress: 100,
        startDate: '2026-11-23', endDate: '2026-12-04', totalHours: 80, color: '#D97706',
      },
    }),
  ])
  console.log('✅ Projects created:', projects.length)

  const weeksData = [
  {
    "weekNumber": 1,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 1: Nền tảng AWS và AWS CLI. Hiểu rõ vai trò của Region, AZ và Edge Location; chọn ap-southeast-1 làm khu vực triển khai chính nhằm tối ưu độ trễ cho người dùng Việt Nam. Nắm vững ranh giới trách nhiệm: AWS chịu trách nhiệm bảo mật đám mây, người dùng chịu trách nhiệm bảo mật dữ liệu và cấu hình trong đám mây.",
    "summaryEnglish": "Week 1: AWS Fundamentals & AWS CLI. Clarified geographic functions of Regions, AZs, and Edge Locations; designated ap-southeast-1 as primary hub. Grasped shared responsibility line: AWS safeguards infrastructure, customer manages data and policies."
  },
  {
    "weekNumber": 2,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 2: Quản trị VPS Amazon Lightsail & Bảo mật IAM. Khởi chạy thành công VPS Lightsail tại Singapore với Static IP và cấu hình tường lửa mở đúng các cổng cần thiết. Cấu hình file systemd service giúp ứng dụng chạy ngầm liên tục và tự khởi động lại khi gặp sự cố.",
    "summaryEnglish": "Week 2: Amazon Lightsail VPS & IAM Access Control. Successfully launched Lightsail VPS in Singapore with attached Static IP and hardened firewall rules. Configured systemd daemon ensuring background persistence and auto-recovery on crashes."
  },
  {
    "weekNumber": 3,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 3: Amazon VPC, Mạng & Tham dự Sự kiện AWS AI Day. Thiết kế hoàn chỉnh sơ đồ mạng VPC 10.20.0.0/16 với 4 subnets, sẵn sàng phục vụ triển khai cụm ứng dụng và CSDL. Tiếp cận các khái niệm mới về Agentic AI, Agent Hook và giao thức MCP tại sự kiện công nghệ AWS.",
    "summaryEnglish": "Week 3: Amazon VPC Networking & AWS AI Day Event. Delivered complete 10.20.0.0/16 VPC layout with 4 subnets prepared for microservices and database tiers. Gathered cutting-edge awareness of Agentic AI, Agent Hooks, and MCP protocols from the live conference."
  },
  {
    "weekNumber": 4,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 4: Amazon EC2 và Amazon EBS. Lựa chọn dòng t4g ARM64 Graviton giúp giảm đến 20% chi phí so với kiến trúc x86 truyền thống. Loại bỏ hoàn toàn nhu cầu mở cổng SSH công khai nhờ sử dụng AWS Systems Manager Session Manager.",
    "summaryEnglish": "Week 4: Amazon EC2 & Amazon EBS. Selected t4g ARM64 Graviton instances delivering 20% price-performance gain over standard x86 nodes. Eliminated public SSH port vulnerabilities by tunneling sessions via AWS Systems Manager."
  },
  {
    "weekNumber": 5,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 5: Amazon S3 và Lưu Trữ Dữ Liệu. Kho lưu trữ S3 được khóa chặt với Block Public Access, ngăn chặn rò rỉ dữ liệu ngoài ý muốn. Cung cấp quyền truy cập tạm thời cho tệp ảnh và tài liệu thông qua cơ chế Presigned URL an toàn.",
    "summaryEnglish": "Week 5: Amazon S3 & Object Storage. Secured bucket via Block Public Access, eliminating accidental data exposure vectors. Shared media securely through time-bound Presigned URLs without public bucket disclosure."
  },
  {
    "weekNumber": 6,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 6: Amazon DynamoDB và Cơ Sở Dữ Liệu. Hiểu cách thiết kế khóa chính phức hợp (Composite Key) để tối ưu hóa việc phân tán và truy vấn dữ liệu NoSQL. Nhận diện rõ lệnh Query chỉ đọc partition cần thiết, tiết kiệm tài nguyên hơn nhiều so với quét toàn bộ bảng (Scan).",
    "summaryEnglish": "Week 6: Amazon DynamoDB & Cloud Databases. Designed composite primary keys ensuring uniform hash distribution across table partitions. Confirmed that partition Query operations require drastically fewer read capacity units than Scan."
  },
  {
    "weekNumber": 7,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 7: Khởi tạo dự án và khung ứng dụng. Chốt phạm vi MVP: catalog tra cứu, tài khoản người dùng, giỏ hàng, đơn hàng và AI tra cứu chỉ đọc. Cơ sở dữ liệu được phiên bản hóa chuyên nghiệp bằng Flyway V1–V3, tránh lỗi xung đột schema giữa các thành viên.",
    "summaryEnglish": "Week 7: Project Initialization & App Architecture. Locked MVP boundaries: nutrition catalog, user accounts, cart, orders, and read-only AI search. Automated relational schema versioning via Flyway V1-V3, ensuring synchronized team migrations."
  },
  {
    "weekNumber": 8,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 8: Quy trình CI/CD và Giao diện người dùng. Mỗi Pull Request được tự động kiểm tra cú pháp và unit test trước khi merge, hạn chế tối đa lỗi hồi quy. Giao diện mang phong cách bảng thành phần dinh dưỡng chuyên nghiệp, trình bày rõ ràng lượng protein, calo và chất béo.",
    "summaryEnglish": "Week 8: CI/CD Pipeline & Nutrition Label UI. Automated PR validation eliminates syntax flaws and test regressions prior to branch merging. Delivered distinctive Nutrition Facts layout presenting calories, protein, and fat transparently."
  },
  {
    "weekNumber": 9,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 9: Dữ liệu và Triển khai AWS với Terraform. Catalog sở hữu kho dữ liệu thật với hơn 150 sản phẩm dinh dưỡng chính xác từ nguồn USDA. Toàn bộ hạ tầng đám mây được quản lý tập trung bằng mã nguồn Terraform, tái tạo môi trường dễ dàng.",
    "summaryEnglish": "Week 9: USDA Data Seeding & Terraform AWS Deployment. Seeded catalog with 150+ authentic USDA food nutrition items with verified nutrient metrics. Entire cloud environment codified in modular Terraform scripts, enabling rapid replication."
  },
  {
    "weekNumber": 10,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 10: Hoàn thiện Tính năng và Xác minh. Danh mục 152 sản phẩm trong 11 danh mục hoạt động mượt mà với bộ lọc đa tiêu chí (dị ứng, chế độ ăn). Cổng thanh toán VNPAY sandbox xử lý đơn hàng chính xác, có cơ chế lưu vết giao dịch minh bạch.",
    "summaryEnglish": "Week 10: Feature Completion & Verification. Complete 152-item catalog across 11 food categories responds dynamically to multi-factor filters. VNPAY payment sandbox executes checkout transactions reliably with complete audit trails."
  },
  {
    "weekNumber": 11,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 40,
    "summaryVietnamese": "Tuần 11: Chịu lỗi Multi-AZ, Chi phí và Budgets. Diễn tập failover thành công: khi AZ chính gặp sự cố, hệ thống chuyển sang standby trong vòng 30 giây mà không mất dữ liệu. Bảng dự toán chi phí minh bạch: ước tính $116.40/tháng khi chạy liên tục, và chỉ khoảng $27/tháng khi tối ưu bật/tắt theo nhu cầu demo.",
    "summaryEnglish": "Week 11: Multi-AZ Resilience, Costing & Budgets. Resilience drill succeeded: standby instance took over primary workload in under 30s with zero loss. Formulated verified cost model: $116.40/month continuous uptime, or ~$27/month on-demand demo cycles."
  },
  {
    "weekNumber": 12,
    "status": "COMPLETED",
    "progress": 100,
    "totalHours": 8,
    "summaryVietnamese": "Tuần 12: Tổng kết và Nộp Báo cáo Thực tập. Báo cáo thực tập hoàn thành 100% với giao diện số hiện đại, đầy đủ dẫn chứng và số liệu đo đạc thực tế. Nộp đầy đủ báo cáo thực tập 12 tuần, tài liệu Workshop và tệp sơ đồ hệ thống lên Portal đúng hạn ngày 30/11.",
    "summaryEnglish": "Week 12: Summary & Internship Report Submission. Delivered comprehensive digital report featuring verified metrics and bilingual documentation. Submitted 12-week internship report, Workshop guides, and architectural diagrams to FCAJ Portal on schedule."
  }
]

  const weeks: Record<number, { id: string }> = {}
  for (const wData of weeksData) {
    const dates = getWeekDates(wData.weekNumber)
    const week = await prisma.week.create({
      data: {
        weekNumber: wData.weekNumber,
        startDate: dates.startDate,
        endDate: dates.endDate,
        status: wData.status,
        progress: wData.progress,
        totalHours: wData.totalHours,
        summaryEnglish: wData.summaryEnglish,
        summaryVietnamese: wData.summaryVietnamese,
      },
    })
    weeks[wData.weekNumber] = week
  }
  console.log('✅ 12 weeks created')

  // ─── Week 1 Worklogs ────────────────────────────────────────────────
  const w1 = weeks[1].id
  const w1Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w1, projectId: projects[0].id,
        date: '2026-09-14', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Surveyed AWS Global Infrastructure and selected Singapore (ap-southeast-1) region',
        description: 'Khảo sát hạ tầng AWS Global và lựa chọn vùng Singapore (ap-southeast-1)',
        result: 'Khảo sát hạ tầng AWS Global và lựa chọn vùng Singapore (ap-southeast-1) - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w1, projectId: projects[0].id,
        date: '2026-09-15', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Studied Shared Responsibility Model and account security baseline standards',
        description: 'Tìm hiểu mô hình Shared Responsibility và quy chuẩn bảo mật tài khoản',
        result: 'Tìm hiểu mô hình Shared Responsibility và quy chuẩn bảo mật tài khoản - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w1, projectId: projects[0].id,
        date: '2026-09-16', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Created AWS Free Tier account, enforced Root MFA, and created IAM User',
        description: 'Thiết lập tài khoản Free Tier, kích hoạt MFA cho Root và tạo IAM User',
        result: 'Thiết lập tài khoản Free Tier, kích hoạt MFA cho Root và tạo IAM User - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w1, projectId: projects[0].id,
        date: '2026-09-17', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Installed AWS CLI v2 and configured credential profile on local workstation',
        description: 'Cài đặt công cụ AWS CLI v2 và cấu hình Access Key, Secret Key trên máy',
        result: 'Cài đặt công cụ AWS CLI v2 và cấu hình Access Key, Secret Key trên máy - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w1, projectId: projects[0].id,
        date: '2026-09-18', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Validated CLI connectivity with sts get-caller-identity and queried resources',
        description: 'Kiểm tra kết nối CLI bằng lệnh sts get-caller-identity và liệt kê tài nguyên',
        result: 'Kiểm tra kết nối CLI bằng lệnh sts get-caller-identity và liệt kê tài nguyên - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'AWS Global Infrastructure', url: 'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '14/09/2026', weekId: w1, worklogId: w1Logs[0].id,
      description: 'Nền tảng AWS và AWS CLI',
    },
  })

  // ─── Week 2 Worklogs ────────────────────────────────────────────────
  const w2 = weeks[2].id
  const w2Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w2, projectId: projects[0].id,
        date: '2026-09-21', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Launched Amazon Lightsail VPS running Ubuntu 22.04 LTS distribution',
        description: 'Khởi tạo máy chủ ảo VPS Amazon Lightsail trên hệ điều hành Ubuntu 22.04',
        result: 'Khởi tạo máy chủ ảo VPS Amazon Lightsail trên hệ điều hành Ubuntu 22.04 - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w2, projectId: projects[0].id,
        date: '2026-09-22', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Attached Static IP and established firewall inbound port filtering',
        description: 'Gán địa chỉ IP tĩnh (Static IP) và mở cổng tường lửa cần thiết',
        result: 'Gán địa chỉ IP tĩnh (Static IP) và mở cổng tường lửa cần thiết - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w2, projectId: projects[0].id,
        date: '2026-09-23', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Connected via SSH Key Pair and configured background daemon with systemd',
        description: 'Kết nối SSH qua Key Pair và cấu hình chạy ứng dụng ngầm bằng systemd',
        result: 'Kết nối SSH qua Key Pair và cấu hình chạy ứng dụng ngầm bằng systemd - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w2, projectId: projects[0].id,
        date: '2026-09-24', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Analyzed IAM JSON policy structure enforcing least-privilege access',
        description: 'Nghiên cứu cấu trúc IAM Policy JSON và nguyên tắc đặc quyền tối thiểu',
        result: 'Nghiên cứu cấu trúc IAM Policy JSON và nguyên tắc đặc quyền tối thiểu - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w2, projectId: projects[0].id,
        date: '2026-09-25', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Tested IAM Role assume workflows and confirmed explicit deny overrides',
        description: 'Thử nghiệm phân quyền IAM Role và kiểm tra cơ chế chặn truy cập trái phép',
        result: 'Thử nghiệm phân quyền IAM Role và kiểm tra cơ chế chặn truy cập trái phép - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'Amazon Lightsail', url: 'https://aws.amazon.com/lightsail/',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '21/09/2026', weekId: w2, worklogId: w2Logs[0].id,
      description: 'Quản trị VPS Amazon Lightsail & Bảo mật IAM',
    },
  })

  // ─── Week 3 Worklogs ────────────────────────────────────────────────
  const w3 = weeks[3].id
  const w3Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w3, projectId: projects[0].id,
        date: '2026-09-28', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Designed multi-tier VPC topology with 10.20.0.0/16 CIDR block',
        description: 'Thiết kế sơ đồ mạng VPC CIDR 10.20.0.0/16 đáp ứng mô hình Multi-AZ',
        result: 'Thiết kế sơ đồ mạng VPC CIDR 10.20.0.0/16 đáp ứng mô hình Multi-AZ - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w3, projectId: projects[0].id,
        date: '2026-09-29', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Attended AWS Cloud & AI Day Hanoi (Watch Party at Bitexco Financial Tower)',
        description: 'Tham dự sự kiện AWS Cloud & AI Day Hanoi (Watch Party tại Bitexco)',
        result: 'Tham dự sự kiện AWS Cloud & AI Day Hanoi (Watch Party tại Bitexco) - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w3, projectId: projects[0].id,
        date: '2026-09-30', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Allocated segmented Public and Private Subnets across 2 Availability Zones',
        description: 'Phân chia các Subnet Public và Private cách ly trên 2 Availability Zones',
        result: 'Phân chia các Subnet Public và Private cách ly trên 2 Availability Zones - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w3, projectId: projects[0].id,
        date: '2026-10-01', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Configured custom Route Tables and attached Internet Gateway for public ingress',
        description: 'Thiết lập Route Table và kết nối Internet Gateway cho subnet công khai',
        result: 'Thiết lập Route Table và kết nối Internet Gateway cho subnet công khai - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w3, projectId: projects[0].id,
        date: '2026-10-02', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Constructed stateful Security Group filters controlling application traffic',
        description: 'Cấu hình Security Group kiểm soát luồng traffic vào máy chủ',
        result: 'Cấu hình Security Group kiểm soát luồng traffic vào máy chủ - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'Amazon VPC Planning', url: 'https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '28/09/2026', weekId: w3, worklogId: w3Logs[0].id,
      description: 'Amazon VPC, Mạng & Tham dự Sự kiện AWS AI Day',
    },
  })

  // ─── Week 4 Worklogs ────────────────────────────────────────────────
  const w4 = weeks[4].id
  const w4Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w4, projectId: projects[0].id,
        date: '2026-10-05', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Benchmarked EC2 instance types and analyzed ARM Graviton efficiency',
        description: 'Phân tích các dòng EC2 Instance và ưu thế tiết kiệm của chip ARM Graviton',
        result: 'Phân tích các dòng EC2 Instance và ưu thế tiết kiệm của chip ARM Graviton - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w4, projectId: projects[0].id,
        date: '2026-10-06', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Provisioned EC2 t4g.micro and established Session Manager remote shell',
        description: 'Khởi chạy máy chủ EC2 t4g.micro và kết nối quản trị qua Session Manager',
        result: 'Khởi chạy máy chủ EC2 t4g.micro và kết nối quản trị qua Session Manager - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w4, projectId: projects[0].id,
        date: '2026-10-07', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Scripted automated Nginx bootstrapping routines via EC2 User Data',
        description: 'Viết script User Data tự động cài đặt web server khi khởi động instance',
        result: 'Viết script User Data tự động cài đặt web server khi khởi động instance - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w4, projectId: projects[0].id,
        date: '2026-10-08', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Attached supplementary gp3 EBS volume and captured point-in-time snapshot',
        description: 'Gắn thêm ổ đĩa EBS gp3 và thực hành chụp snapshot sao lưu dữ liệu',
        result: 'Gắn thêm ổ đĩa EBS gp3 và thực hành chụp snapshot sao lưu dữ liệu - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w4, projectId: projects[0].id,
        date: '2026-10-09', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Audited running workloads and terminated temporary compute resources',
        description: 'Kiểm tra trạng thái máy chủ và dọn dẹp các tài nguyên thử nghiệm',
        result: 'Kiểm tra trạng thái máy chủ và dọn dẹp các tài nguyên thử nghiệm - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'EC2 Instance Types', url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '05/10/2026', weekId: w4, worklogId: w4Logs[0].id,
      description: 'Amazon EC2 và Amazon EBS',
    },
  })

  // ─── Week 5 Worklogs ────────────────────────────────────────────────
  const w5 = weeks[5].id
  const w5Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w5, projectId: projects[0].id,
        date: '2026-10-12', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Created S3 assets bucket and activated default Block Public Access controls',
        description: 'Tạo S3 Bucket lưu trữ tài nguyên và bật tính năng Block Public Access',
        result: 'Tạo S3 Bucket lưu trữ tài nguyên và bật tính năng Block Public Access - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w5, projectId: projects[0].id,
        date: '2026-10-13', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Uploaded media files and generated time-restricted Presigned URLs for sharing',
        description: 'Tải tệp lên bucket và tạo Presigned URL chia sẻ file có giới hạn thời gian',
        result: 'Tải tệp lên bucket và tạo Presigned URL chia sẻ file có giới hạn thời gian - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w5, projectId: projects[0].id,
        date: '2026-10-14', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Enabled S3 Versioning safeguarding objects against overwrite and deletion',
        description: 'Kích hoạt S3 Versioning nhằm chống nguy cơ ghi đè hoặc xóa nhầm dữ liệu',
        result: 'Kích hoạt S3 Versioning nhằm chống nguy cơ ghi đè hoặc xóa nhầm dữ liệu - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w5, projectId: projects[0].id,
        date: '2026-10-15', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Configured Lifecycle transitions shifting historical data to Amazon Glacier',
        description: 'Cấu hình quy tắc Lifecycle tự động chuyển dữ liệu cũ sang Glacier',
        result: 'Cấu hình quy tắc Lifecycle tự động chuyển dữ liệu cũ sang Glacier - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w5, projectId: projects[0].id,
        date: '2026-10-16', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Audited Bucket Policy conditions and sanitized residual test data',
        description: 'Kiểm tra quyền truy cập Bucket Policy và dọn dẹp các tệp tin rác',
        result: 'Kiểm tra quyền truy cập Bucket Policy và dọn dẹp các tệp tin rác - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'Amazon S3 Setup', url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '12/10/2026', weekId: w5, worklogId: w5Logs[0].id,
      description: 'Amazon S3 và Lưu Trữ Dữ Liệu',
    },
  })

  // ─── Week 6 Worklogs ────────────────────────────────────────────────
  const w6 = weeks[6].id
  const w6Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w6, projectId: projects[0].id,
        date: '2026-10-19', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Researched DynamoDB NoSQL model and drafted Partition/Sort key schemes',
        description: 'Nghiên cứu mô hình NoSQL DynamoDB và thiết kế Partition Key, Sort Key',
        result: 'Nghiên cứu mô hình NoSQL DynamoDB và thiết kế Partition Key, Sort Key - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w6, projectId: projects[0].id,
        date: '2026-10-20', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Provisioned test table and executed CRUD operations using AWS CLI',
        description: 'Thực hành tạo bảng và thao tác dữ liệu cơ bản qua giao diện AWS CLI',
        result: 'Thực hành tạo bảng và thao tác dữ liệu cơ bản qua giao diện AWS CLI - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w6, projectId: projects[0].id,
        date: '2026-10-21', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Compared read efficiency between targeted Query and table-wide Scan',
        description: 'So sánh hiệu năng và chi phí đọc dữ liệu giữa lệnh Query và Scan',
        result: 'So sánh hiệu năng và chi phí đọc dữ liệu giữa lệnh Query và Scan - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w6, projectId: projects[0].id,
        date: '2026-10-22', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Provisioned Amazon RDS PostgreSQL instance within isolated private subnet',
        description: 'Khởi tạo CSDL quan hệ Amazon RDS PostgreSQL trong private subnet',
        result: 'Khởi tạo CSDL quan hệ Amazon RDS PostgreSQL trong private subnet - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w6, projectId: projects[0].id,
        date: '2026-10-23', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Evaluated architectural trade-offs between relational RDS and NoSQL DynamoDB',
        description: 'So sánh ưu nhược điểm giữa CSDL quan hệ (RDS) và phi quan hệ (DynamoDB)',
        result: 'So sánh ưu nhược điểm giữa CSDL quan hệ (RDS) và phi quan hệ (DynamoDB) - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'Amazon DynamoDB Guide', url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '19/10/2026', weekId: w6, worklogId: w6Logs[0].id,
      description: 'Amazon DynamoDB và Cơ Sở Dữ Liệu',
    },
  })

  // ─── Week 7 Worklogs ────────────────────────────────────────────────
  const w7 = weeks[7].id
  const w7Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w7, projectId: projects[1].id,
        date: '2026-10-26', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Aligned technical specifications and locked MVP feature set boundaries',
        description: 'Thống nhất yêu cầu kỹ thuật và phân định ranh giới tính năng cho bản MVP',
        result: 'Thống nhất yêu cầu kỹ thuật và phân định ranh giới tính năng cho bản MVP - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w7, projectId: projects[1].id,
        date: '2026-10-27', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Drafted PostgreSQL schema tables for nutrition items via Flyway migrations',
        description: 'Xây dựng cấu trúc schema PostgreSQL (sản phẩm, dinh dưỡng) dùng migration Flyway',
        result: 'Xây dựng cấu trúc schema PostgreSQL (sản phẩm, dinh dưỡng) dùng migration Flyway - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w7, projectId: projects[1].id,
        date: '2026-10-28', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Created end-to-end system architecture diagrams using AWS draw.io standards',
        description: 'Hoàn thiện bản vẽ kiến trúc hệ thống tổng thể với draw.io theo chuẩn AWS',
        result: 'Hoàn thiện bản vẽ kiến trúc hệ thống tổng thể với draw.io theo chuẩn AWS - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w7, projectId: projects[1].id,
        date: '2026-10-29', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Scaffolded Spring Boot 4 project and integrated Amazon Cognito User Pool tokens',
        description: 'Khởi tạo dự án Spring Boot 4, tích hợp xác thực qua Amazon Cognito User Pool',
        result: 'Khởi tạo dự án Spring Boot 4, tích hợp xác thực qua Amazon Cognito User Pool - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w7, projectId: projects[1].id,
        date: '2026-10-30', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Connected React UI to catalog endpoints and authored local START/STOP scripts',
        description: 'Kết nối giao diện React với API catalog và hoàn thiện script chạy START/STOP local',
        result: 'Kết nối giao diện React với API catalog và hoàn thiện script chạy START/STOP local - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'Well-Architected Framework', url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '26/10/2026', weekId: w7, worklogId: w7Logs[0].id,
      description: 'Khởi tạo dự án và khung ứng dụng',
    },
  })

  // ─── Week 8 Worklogs ────────────────────────────────────────────────
  const w8 = weeks[8].id
  const w8Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w8, projectId: projects[1].id,
        date: '2026-11-02', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Configured GitHub Actions workflow automating build and unit test execution',
        description: 'Thiết lập workflow GitHub Actions tự động build và kiểm thử mã nguồn',
        result: 'Thiết lập workflow GitHub Actions tự động build và kiểm thử mã nguồn - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w8, projectId: projects[1].id,
        date: '2026-11-03', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Styled custom Nutrition Facts visual components using Tailwind CSS utility tokens',
        description: 'Triển khai giao diện nhãn dinh dưỡng (Nutrition Facts) với Tailwind CSS',
        result: 'Triển khai giao diện nhãn dinh dưỡng (Nutrition Facts) với Tailwind CSS - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w8, projectId: projects[1].id,
        date: '2026-11-04', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Audited WCAG accessibility contrast ratios and responsive mobile layouts',
        description: 'Kiểm tra khả năng tiếp cận (Accessibility WCAG) và hỗ trợ hiển thị mobile',
        result: 'Kiểm tra khả năng tiếp cận (Accessibility WCAG) và hỗ trợ hiển thị mobile - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w8, projectId: projects[1].id,
        date: '2026-11-05', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Built reusable product cards enforcing fail-closed nutrition data handling',
        description: 'Xây dựng các component hiển thị dinh dưỡng với cơ chế bảo vệ fail-closed',
        result: 'Xây dựng các component hiển thị dinh dưỡng với cơ chế bảo vệ fail-closed - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w8, projectId: projects[1].id,
        date: '2026-11-06', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Completed end-to-end user journeys for catalog browsing, cart, and checkout',
        description: 'Hoàn thiện luồng duyệt sản phẩm, thêm vào giỏ và đặt hàng phía người dùng',
        result: 'Hoàn thiện luồng duyệt sản phẩm, thêm vào giỏ và đặt hàng phía người dùng - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'GitHub Actions CI', url: 'https://docs.github.com/actions',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '02/11/2026', weekId: w8, worklogId: w8Logs[0].id,
      description: 'Quy trình CI/CD và Giao diện người dùng',
    },
  })

  // ─── Week 9 Worklogs ────────────────────────────────────────────────
  const w9 = weeks[9].id
  const w9Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w9, projectId: projects[1].id,
        date: '2026-11-09', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Harvested and seeded authentic food nutrition datasets from USDA API',
        description: 'Thu thập và import bộ dữ liệu thực phẩm chuẩn từ USDA FoodData Central',
        result: 'Thu thập và import bộ dữ liệu thực phẩm chuẩn từ USDA FoodData Central - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w9, projectId: projects[1].id,
        date: '2026-11-10', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Structured reusable Terraform modules following Infrastructure-as-Code standards',
        description: 'Xây dựng cấu trúc module Terraform để quản lý hạ tầng đám mây dạng mã',
        result: 'Xây dựng cấu trúc module Terraform để quản lý hạ tầng đám mây dạng mã - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w9, projectId: projects[1].id,
        date: '2026-11-11', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Declared Terraform modules for VPC, Multi-AZ RDS, ECS Fargate, and CloudFront',
        description: 'Khai báo mã Terraform cho VPC, RDS Multi-AZ, ECS Fargate và CloudFront',
        result: 'Khai báo mã Terraform cho VPC, RDS Multi-AZ, ECS Fargate và CloudFront - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w9, projectId: projects[1].id,
        date: '2026-11-12', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Automated deployment to AWS via GitHub Actions using passwordless OIDC',
        description: 'Triển khai ứng dụng lên AWS qua GitHub Actions sử dụng xác thực OIDC',
        result: 'Triển khai ứng dụng lên AWS qua GitHub Actions sử dụng xác thực OIDC - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w9, projectId: projects[1].id,
        date: '2026-11-13', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Configured Bedrock Guardrails safety filters and set CloudWatch SNS alerting',
        description: 'Thiết lập rào chắn Bedrock Guardrails và kích hoạt CloudWatch Alarms gửi SNS',
        result: 'Thiết lập rào chắn Bedrock Guardrails và kích hoạt CloudWatch Alarms gửi SNS - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'USDA FoodData API', url: 'https://fdc.nal.usda.gov/api-guide',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '09/11/2026', weekId: w9, worklogId: w9Logs[0].id,
      description: 'Dữ liệu và Triển khai AWS với Terraform',
    },
  })

  // ─── Week 10 Worklogs ────────────────────────────────────────────────
  const w10 = weeks[10].id
  const w10Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w10, projectId: projects[1].id,
        date: '2026-11-16', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Finalized 152-product catalog and connected VNPAY payment gateway sandbox',
        description: 'Hoàn thiện dữ liệu 152 sản phẩm và tích hợp cổng thanh toán VNPAY sandbox',
        result: 'Hoàn thiện dữ liệu 152 sản phẩm và tích hợp cổng thanh toán VNPAY sandbox - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w10, projectId: projects[1].id,
        date: '2026-11-17', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Polished nutritional metric cards and allergen warning badges on UI',
        description: 'Tối ưu hóa giao diện hiển thị chi tiết chỉ số dinh dưỡng và cảnh báo dị ứng',
        result: 'Tối ưu hóa giao diện hiển thị chi tiết chỉ số dinh dưỡng và cảnh báo dị ứng - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w10, projectId: projects[1].id,
        date: '2026-11-18', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Integrated Bedrock Nova 2 Lite (Tokyo region) with Spring Boot service layer',
        description: 'Tích hợp mô hình Bedrock Nova 2 Lite (vùng Tokyo) vào backend Spring Boot',
        result: 'Tích hợp mô hình Bedrock Nova 2 Lite (vùng Tokyo) vào backend Spring Boot - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w10, projectId: projects[1].id,
        date: '2026-11-19', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Scripted automated end-to-end verification workflows using Playwright framework',
        description: 'Viết kịch bản kiểm thử tự động toàn trình (E2E testing) bằng công cụ Playwright',
        result: 'Viết kịch bản kiểm thử tự động toàn trình (E2E testing) bằng công cụ Playwright - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w10, projectId: projects[1].id,
        date: '2026-11-20', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Audited operational access logs via CloudTrail and ALB access log storage',
        description: 'Kiểm tra nhật ký truy cập qua CloudTrail và thiết lập giám sát ALB access log',
        result: 'Kiểm tra nhật ký truy cập qua CloudTrail và thiết lập giám sát ALB access log - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'VNPAY Integration Docs', url: 'https://sandbox.vnpayment.vn/apis/docs/gioi-thieu/',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '16/11/2026', weekId: w10, worklogId: w10Logs[0].id,
      description: 'Hoàn thiện Tính năng và Xác minh',
    },
  })

  // ─── Week 11 Worklogs ────────────────────────────────────────────────
  const w11 = weeks[11].id
  const w11Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w11, projectId: projects[2].id,
        date: '2026-11-23', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Executed simulated Multi-AZ failover drill on RDS PostgreSQL and ECS tasks',
        description: 'Diễn tập kịch bản chuyển vùng dự phòng (Failover) trên cụm RDS Multi-AZ',
        result: 'Diễn tập kịch bản chuyển vùng dự phòng (Failover) trên cụm RDS Multi-AZ - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w11, projectId: projects[2].id,
        date: '2026-11-24', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Modeled system operational cost projections using AWS Pricing Calculator',
        description: 'Sử dụng AWS Pricing Calculator lập bảng dự toán chi phí vận hành chi tiết',
        result: 'Sử dụng AWS Pricing Calculator lập bảng dự toán chi phí vận hành chi tiết - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w11, projectId: projects[2].id,
        date: '2026-11-25', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Configured AWS Budgets alerts and validated VNPAY IPN webhook persistence',
        description: 'Thiết lập hạn mức cảnh báo ngân sách AWS Budgets và kiểm thử luồng IPN thanh toán',
        result: 'Thiết lập hạn mức cảnh báo ngân sách AWS Budgets và kiểm thử luồng IPN thanh toán - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w11, projectId: projects[2].id,
        date: '2026-11-26', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Executed automated safety evaluation testing AI guardrail boundary conditions',
        description: 'Chạy bộ kiểm thử tự động đánh giá độ chính xác và an toàn của tính năng AI',
        result: 'Chạy bộ kiểm thử tự động đánh giá độ chính xác và an toàn của tính năng AI - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w11, projectId: projects[2].id,
        date: '2026-11-27', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Audited cloud infrastructure resources, eliminating unneeded capacity waste',
        description: 'Rà soát tài nguyên hệ thống, tối ưu hóa các thành phần tiêu tốn chi phí',
        result: 'Rà soát tài nguyên hệ thống, tối ưu hóa các thành phần tiêu tốn chi phí - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'RDS Failover Testing', url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '23/11/2026', weekId: w11, worklogId: w11Logs[0].id,
      description: 'Chịu lỗi Multi-AZ, Chi phí và Budgets',
    },
  })

  // ─── Week 12 Worklogs ────────────────────────────────────────────────
  const w12 = weeks[12].id
  const w12Logs = await Promise.all([
    prisma.worklog.create({
      data: {
        weekId: w12, projectId: projects[2].id,
        date: '2026-11-30', startTime: '08:30', endTime: '17:30', duration: 8,
        title: 'Reviewed, completed, and submitted the entire 12-week internship report',
        description: 'Rà soát và hoàn thiện toàn bộ báo cáo thực tập 12 tuần và nộp',
        result: 'Rà soát và hoàn thiện toàn bộ báo cáo thực tập 12 tuần và nộp - Đạt chuẩn 100%.',
        status: 'COMPLETED', category: 'DEVELOPMENT',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w12, projectId: projects[2].id,
        date: '2026-12-01', startTime: '', endTime: '', duration: 0,
        title: '',
        description: '',
        result: '',
        status: 'COMPLETED', category: 'OTHER',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w12, projectId: projects[2].id,
        date: '2026-12-02', startTime: '', endTime: '', duration: 0,
        title: '',
        description: '',
        result: '',
        status: 'COMPLETED', category: 'OTHER',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w12, projectId: projects[2].id,
        date: '2026-12-03', startTime: '', endTime: '', duration: 0,
        title: '',
        description: '',
        result: '',
        status: 'COMPLETED', category: 'OTHER',
      },
    }),
    prisma.worklog.create({
      data: {
        weekId: w12, projectId: projects[2].id,
        date: '2026-12-04', startTime: '', endTime: '', duration: 0,
        title: '',
        description: '',
        result: '',
        status: 'COMPLETED', category: 'OTHER',
      },
    }),
  ])
  await prisma.reference.create({
    data: {
      title: 'FCAJ Report Standards', url: 'https://hcm-rules.awsfcaj.com/project',
      source: 'AWS Documentation', category: 'Cloud Computing',
      accessDate: '30/11/2026', weekId: w12, worklogId: w12Logs[0].id,
      description: 'Tổng kết và Nộp Báo cáo Thực tập',
    },
  })

  console.log('\n🎉 Seed completed successfully with unique worklog!')
  console.log(`👤 User: ${user.fullName}`)
  console.log(`📅 12 weeks with 60 customized daily worklogs created`)
}

main()
  .then(async () => { await prisma.$disconnect() })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
