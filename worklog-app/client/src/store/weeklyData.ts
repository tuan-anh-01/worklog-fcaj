export interface WeekGoalResult {
  titleVi: string
  titleEn: string
  goalsVi: string[]
  goalsEn: string[]
  resultsVi: string[]
  resultsEn: string[]
}

export const WEEKLY_DATA: Record<number, WeekGoalResult> = {
  1: {
    titleVi: 'Nền tảng AWS và AWS CLI',
    titleEn: 'AWS Fundamentals & AWS CLI',
    goalsVi: [
      'Làm quen với mô hình hạ tầng toàn cầu của AWS và phân định trách nhiệm bảo mật.',
      'Cài đặt, xác thực và thực hành các thao tác cơ bản với AWS CLI v2.',
    ],
    goalsEn: [
      'Explore AWS Global Infrastructure topology and shared security boundaries.',
      'Install, authenticate, and execute operational workflows with AWS CLI v2.',
    ],
    resultsVi: [
      'Hiểu rõ vai trò của Region, AZ và Edge Location; chọn ap-southeast-1 làm khu vực triển khai chính nhằm tối ưu độ trễ cho người dùng Việt Nam.',
      'Nắm vững ranh giới trách nhiệm: AWS chịu trách nhiệm bảo mật đám mây, người dùng chịu trách nhiệm bảo mật dữ liệu và cấu hình trong đám mây.',
      'Tài khoản AWS được bảo vệ bằng lớp xác thực MFA; hoàn tất cấu hình công cụ dòng lệnh AWS CLI v2.',
      'Thực hiện thành công các lệnh kiểm tra danh tính và truy vấn tài nguyên qua terminal một cách nhanh chóng.',
    ],
    resultsEn: [
      'Clarified geographic functions of Regions, AZs, and Edge Locations; designated ap-southeast-1 as primary hub.',
      'Grasped shared responsibility line: AWS safeguards infrastructure, customer manages data and policies.',
      'Secured AWS account with hardware-based MFA; successfully finalized AWS CLI v2 setup.',
      'Executed identity discovery queries and resource listing commands directly from CLI environment.',
    ],
  },
  2: {
    titleVi: 'Quản trị VPS Amazon Lightsail & Bảo mật IAM',
    titleEn: 'Amazon Lightsail VPS & IAM Access Control',
    goalsVi: [
      'Khởi tạo và quản trị máy chủ ảo VPS với Amazon Lightsail.',
      'Nghiên cứu nguyên tắc phân quyền tối thiểu (Least Privilege) với IAM.',
    ],
    goalsEn: [
      'Provision and manage cloud virtual private servers with Amazon Lightsail.',
      'Study principle of least privilege and access policies using AWS IAM.',
    ],
    resultsVi: [
      'Khởi chạy thành công VPS Lightsail tại Singapore với Static IP và cấu hình tường lửa mở đúng các cổng cần thiết.',
      'Cấu hình file systemd service giúp ứng dụng chạy ngầm liên tục và tự khởi động lại khi gặp sự cố.',
      'Hiểu rõ role dùng cho dịch vụ và phiên tạm thời, user chỉ dùng khi cần; ưu tiên role thay cho access key dài hạn.',
      'Viết policy chỉ cho phép quyền đọc tài nguyên; thao tác ghi bị AccessDenied đúng như kỳ vọng.',
    ],
    resultsEn: [
      'Successfully launched Lightsail VPS in Singapore with attached Static IP and hardened firewall rules.',
      'Configured systemd daemon ensuring background persistence and auto-recovery on crashes.',
      'Mastered IAM role assumptions over static access keys for secure service delegation.',
      'Authored read-only policy; verified that unauthorized mutation attempts were correctly blocked.',
    ],
  },
  3: {
    titleVi: 'Amazon VPC, Mạng & Tham dự Sự kiện AWS AI Day',
    titleEn: 'Amazon VPC Networking & AWS AI Day Event',
    goalsVi: [
      'Thiết kế cấu trúc mạng riêng ảo Amazon VPC nhiều tầng an toàn.',
      'Mở rộng hiểu biết thực tế qua sự kiện AWS Cloud & AI Day Hanoi.',
    ],
    goalsEn: [
      'Design multi-tier isolated Amazon VPC network architecture.',
      'Broaden industry insights by participating in AWS Cloud & AI Day Hanoi.',
    ],
    resultsVi: [
      'Thiết kế hoàn chỉnh sơ đồ mạng VPC 10.20.0.0/16 với 4 subnets, sẵn sàng phục vụ triển khai cụm ứng dụng và CSDL.',
      'Tiếp cận các khái niệm mới về Agentic AI, Agent Hook và giao thức MCP tại sự kiện công nghệ AWS.',
      'Tách biệt rõ ràng tầng công khai (chạy ALB) và tầng riêng tư (chạy backend và RDS) nhằm đảm bảo an toàn tối đa.',
      'Hiểu sâu về cơ chế lọc gói tin stateful của Security Group so với stateless của Network ACL.',
    ],
    resultsEn: [
      'Delivered complete 10.20.0.0/16 VPC layout with 4 subnets prepared for microservices and database tiers.',
      'Gathered cutting-edge awareness of Agentic AI, Agent Hooks, and MCP protocols from the live conference.',
      'Segregated public ingress points from internal database layers enforcing network isolation.',
      'Contrasted stateful packet tracking in Security Groups against stateless subnet ACL rules.',
    ],
  },
  4: {
    titleVi: 'Amazon EC2 và Amazon EBS',
    titleEn: 'Amazon EC2 & Amazon EBS',
    goalsVi: [
      'Khảo sát các dòng instance EC2 và lựa chọn kiến trúc phù hợp.',
      'Thực hành quản lý lưu trữ khối EBS và các phương thức truy cập an toàn.',
    ],
    goalsEn: [
      'Evaluate EC2 compute families and determine optimal architecture.',
      'Manage EBS block storage and practice secure access workflows.',
    ],
    resultsVi: [
      'Lựa chọn dòng t4g ARM64 Graviton giúp giảm đến 20% chi phí so với kiến trúc x86 truyền thống.',
      'Loại bỏ hoàn toàn nhu cầu mở cổng SSH công khai nhờ sử dụng AWS Systems Manager Session Manager.',
      'Tự động hóa toàn bộ quá trình cài đặt phần mềm ngay khi instance vừa khởi chạy với script User Data.',
      'Làm chủ quy trình sao lưu và phục hồi dữ liệu ổ cứng với EBS Volume và Snapshot.',
    ],
    resultsEn: [
      'Selected t4g ARM64 Graviton instances delivering 20% price-performance gain over standard x86 nodes.',
      'Eliminated public SSH port vulnerabilities by tunneling sessions via AWS Systems Manager.',
      'Automated system configuration on boot leveraging customized EC2 User Data initialization.',
      'Mastered snapshot lifecycle operations for reliable point-in-time disk recovery.',
    ],
  },
  5: {
    titleVi: 'Amazon S3 và Lưu Trữ Dữ Liệu',
    titleEn: 'Amazon S3 & Object Storage',
    goalsVi: [
      'Tạo và thiết lập chính sách bảo mật cho kho lưu trữ đối tượng S3.',
      'Ứng dụng S3 Versioning và cơ chế tối ưu chi phí với Lifecycle Rules.',
    ],
    goalsEn: [
      'Configure access boundaries and security policies on Amazon S3 buckets.',
      'Leverage S3 Versioning and automated Lifecycle storage tiering.',
    ],
    resultsVi: [
      'Kho lưu trữ S3 được khóa chặt với Block Public Access, ngăn chặn rò rỉ dữ liệu ngoài ý muốn.',
      'Cung cấp quyền truy cập tạm thời cho tệp ảnh và tài liệu thông qua cơ chế Presigned URL an toàn.',
      'Bảo toàn dữ liệu tuyệt đối nhờ tính năng Versioning, dễ dàng khôi phục phiên bản trước khi có sự cố.',
      'Tự động chuyển đổi các đối tượng cũ sang kho lạnh Glacier, tiết kiệm đáng kể chi phí lưu trữ dài hạn.',
    ],
    resultsEn: [
      'Secured bucket via Block Public Access, eliminating accidental data exposure vectors.',
      'Shared media securely through time-bound Presigned URLs without public bucket disclosure.',
      'Protected critical assets against data loss with active S3 Versioning rollbacks.',
      'Automated cold storage archival to Glacier, cutting long-term storage overhead.',
    ],
  },
  6: {
    titleVi: 'Amazon DynamoDB và Cơ Sở Dữ Liệu',
    titleEn: 'Amazon DynamoDB & Cloud Databases',
    goalsVi: [
      'Nghiên cứu mô hình NoSQL với Amazon DynamoDB.',
      'Chuẩn bị kiến thức CSDL quan hệ Amazon RDS cho dự án capstone.',
    ],
    goalsEn: [
      'Model NoSQL data structures with Amazon DynamoDB.',
      'Solidify relational RDS database foundations for the capstone project.',
    ],
    resultsVi: [
      'Hiểu cách thiết kế khóa chính phức hợp (Composite Key) để tối ưu hóa việc phân tán và truy vấn dữ liệu NoSQL.',
      'Nhận diện rõ lệnh Query chỉ đọc partition cần thiết, tiết kiệm tài nguyên hơn nhiều so với quét toàn bộ bảng (Scan).',
      'Cài đặt thành công phiên bản thử nghiệm RDS PostgreSQL trong môi trường mạng nội bộ cô lập.',
      'Xác định PostgreSQL là lựa chọn tối ưu cho dữ liệu sản phẩm và đơn hàng của dự án Nutrition E-Commerce.',
    ],
    resultsEn: [
      'Designed composite primary keys ensuring uniform hash distribution across table partitions.',
      'Confirmed that partition Query operations require drastically fewer read capacity units than Scan.',
      'Successfully provisioned private PostgreSQL database instance ready for application linking.',
      'Affirmed PostgreSQL as the optimal transactional backbone for the Nutrition E-Commerce capstone.',
    ],
  },
  7: {
    titleVi: 'Khởi tạo dự án và khung ứng dụng',
    titleEn: 'Project Initialization & App Architecture',
    goalsVi: [
      'Thống nhất phạm vi tính năng MVP cho dự án Nutrition E-Commerce.',
      'Khởi tạo khung ứng dụng Spring Boot, React và xác thực Cognito.',
    ],
    goalsEn: [
      'Define MVP boundary specifications for Nutrition E-Commerce platform.',
      'Bootstrap Spring Boot backend, React frontend, and Cognito user authentication.',
    ],
    resultsVi: [
      'Chốt phạm vi MVP: catalog tra cứu, tài khoản người dùng, giỏ hàng, đơn hàng và AI tra cứu chỉ đọc.',
      'Cơ sở dữ liệu được phiên bản hóa chuyên nghiệp bằng Flyway V1–V3, tránh lỗi xung đột schema giữa các thành viên.',
      'Hệ thống xác thực người dùng được bảo vệ bởi Cognito JWT, đảm bảo chỉ có token hợp lệ mới gọi được API.',
      'Chạy thử nghiệm mượt mà toàn bộ backend và frontend trên máy cá nhân chỉ với 1 thao tác.',
    ],
    resultsEn: [
      'Locked MVP boundaries: nutrition catalog, user accounts, cart, orders, and read-only AI search.',
      'Automated relational schema versioning via Flyway V1-V3, ensuring synchronized team migrations.',
      'Hardened user authentication using Cognito JWT tokens to safeguard protected API routes.',
      'Validated seamless local developer environment with single-command launch script.',
    ],
  },
  8: {
    titleVi: 'Quy trình CI/CD và Giao diện người dùng',
    titleEn: 'CI/CD Pipeline & Nutrition Label UI',
    goalsVi: [
      'Xây dựng quy trình tự động hóa kiểm thử mã nguồn với GitHub Actions.',
      'Thiết kế giao diện người dùng theo concept nhãn thành phần dinh dưỡng.',
    ],
    goalsEn: [
      'Implement automated code verification pipelines with GitHub Actions.',
      'Design responsive user interface reflecting nutrition facts label style.',
    ],
    resultsVi: [
      'Mỗi Pull Request được tự động kiểm tra cú pháp và unit test trước khi merge, hạn chế tối đa lỗi hồi quy.',
      'Giao diện mang phong cách bảng thành phần dinh dưỡng chuyên nghiệp, trình bày rõ ràng lượng protein, calo và chất béo.',
      'Đáp ứng chuẩn trợ năng WCAG 2.2, hỗ trợ tốt cho người dùng thao tác bằng bàn phím và trên thiết bị di động.',
      'Cơ chế fail-closed hoạt động chính xác: sản phẩm chưa kiểm chứng thông tin sẽ được đánh dấu rõ ràng, minh bạch.',
    ],
    resultsEn: [
      'Automated PR validation eliminates syntax flaws and test regressions prior to branch merging.',
      'Delivered distinctive Nutrition Facts layout presenting calories, protein, and fat transparently.',
      'Complied with WCAG 2.2 standards, ensuring full keyboard navigation and mobile responsiveness.',
      'Fail-closed filtering reliably quarantines unverified allergen data to protect end consumers.',
    ],
  },
  9: {
    titleVi: 'Dữ liệu và Triển khai AWS với Terraform',
    titleEn: 'USDA Data Seeding & Terraform AWS Deployment',
    goalsVi: [
      'Nạp bộ dữ liệu dinh dưỡng thực tế từ USDA FoodData Central.',
      'Tự động hóa triển khai hạ tầng đám mây AWS bằng Terraform.',
    ],
    goalsEn: [
      'Ingest authoritative food nutrition records from USDA FoodData Central.',
      'Automate AWS cloud infrastructure provisioning using Terraform.',
    ],
    resultsVi: [
      'Catalog sở hữu kho dữ liệu thật với hơn 150 sản phẩm dinh dưỡng chính xác từ nguồn USDA.',
      'Toàn bộ hạ tầng đám mây được quản lý tập trung bằng mã nguồn Terraform, tái tạo môi trường dễ dàng.',
      'Quy trình deploy ứng dụng hoàn toàn tự động hóa qua OIDC, không để lộ bất kỳ Secret Key nào trong repo.',
      'Hệ thống giám sát với 7 cảnh báo CloudWatch luôn túc trực, thông báo sự cố qua email kịp thời.',
    ],
    resultsEn: [
      'Seeded catalog with 150+ authentic USDA food nutrition items with verified nutrient metrics.',
      'Entire cloud environment codified in modular Terraform scripts, enabling rapid replication.',
      'Implemented keyless GitHub Actions deployment pipelines backed by secure AWS STS OIDC tokens.',
      '7 proactive CloudWatch alarms operational, forwarding real-time operational alerts via SNS.',
    ],
  },
  10: {
    titleVi: 'Hoàn thiện Tính năng và Xác minh',
    titleEn: 'Feature Completion & Verification',
    goalsVi: [
      'Tích hợp mô hình AI tra cứu dinh dưỡng và cổng thanh toán thử nghiệm.',
      'Thực hiện kiểm thử tự động toàn diện để xác minh tính ổn định của hệ thống.',
    ],
    goalsEn: [
      'Integrate nutritional AI discovery assistant and payment sandbox.',
      'Execute end-to-end automated testing to verify system reliability.',
    ],
    resultsVi: [
      'Danh mục 152 sản phẩm trong 11 danh mục hoạt động mượt mà với bộ lọc đa tiêu chí (dị ứng, chế độ ăn).',
      'Cổng thanh toán VNPAY sandbox xử lý đơn hàng chính xác, có cơ chế lưu vết giao dịch minh bạch.',
      'Tính năng trợ lý AI hoạt động ổn định trên vùng Tokyo, phản hồi câu hỏi về thực đơn dưới 2 giây.',
      'Bộ test tự động Playwright xác nhận 100% các luồng người dùng cốt lõi đều đạt chuẩn chất lượng.',
    ],
    resultsEn: [
      'Complete 152-item catalog across 11 food categories responds dynamically to multi-factor filters.',
      'VNPAY payment sandbox executes checkout transactions reliably with complete audit trails.',
      'Bedrock AI assistant in Tokyo processes dietary questions and suggestions within 2 seconds.',
      'Playwright automated E2E test suite achieved 100% pass mark across core checkout journeys.',
    ],
  },
  11: {
    titleVi: 'Chịu lỗi Multi-AZ, Chi phí và Budgets',
    titleEn: 'Multi-AZ Resilience, Costing & Budgets',
    goalsVi: [
      'Kiểm chứng năng lực tự phục hồi của kiến trúc Multi-AZ trên AWS.',
      'Lập dự toán chi phí chi tiết bằng AWS Pricing Calculator và thiết lập ngân sách.',
    ],
    goalsEn: [
      'Validate automated recovery resilience of Multi-AZ architecture on AWS.',
      'Draft operational expenditure estimates using AWS Pricing Calculator and Budgets.',
    ],
    resultsVi: [
      'Diễn tập failover thành công: khi AZ chính gặp sự cố, hệ thống chuyển sang standby trong vòng 30 giây mà không mất dữ liệu.',
      'Bảng dự toán chi phí minh bạch: ước tính $116.40/tháng khi chạy liên tục, và chỉ khoảng $27/tháng khi tối ưu bật/tắt theo nhu cầu demo.',
      'Ngân sách $100 AWS Credit được quản lý chặt chẽ với các ngưỡng cảnh báo sớm từ AWS Budgets.',
      'Bộ đánh giá AI xác nhận 100% các câu hỏi đều tuân thủ rào chắn an toàn, không có tình trạng bịa đặt số liệu dinh dưỡng.',
    ],
    resultsEn: [
      'Resilience drill succeeded: standby instance took over primary workload in under 30s with zero loss.',
      'Formulated verified cost model: $116.40/month continuous uptime, or ~$27/month on-demand demo cycles.',
      '$100 AWS promotional credit budget safeguarded through proactive automated threshold notifications.',
      'AI benchmark confirmed zero hallucinations with 100% compliance against safety guardrails.',
    ],
  },
  12: {
    titleVi: 'Tổng kết và Nộp Báo cáo Thực tập',
    titleEn: 'Summary & Internship Report Submission',
    goalsVi: [
      'Rà soát, hoàn thiện và nộp toàn bộ báo cáo thực tập 12 tuần cùng tài liệu dự án lên hệ thống.',
      'Hoàn tất các thủ tục kết thúc kỳ thực tập tốt nghiệp theo quy định của FCAJ.',
    ],
    goalsEn: [
      'Review, finalize, and submit the complete 12-week internship report and project documentation.',
      'Finalize official internship completion requirements in accordance with FCAJ standards.',
    ],
    resultsVi: [
      'Báo cáo thực tập hoàn thành 100% với giao diện số hiện đại, đầy đủ dẫn chứng và số liệu đo đạc thực tế.',
      'Nộp đầy đủ báo cáo thực tập 12 tuần, tài liệu Workshop và tệp sơ đồ hệ thống lên Portal đúng hạn ngày 30/11.',
    ],
    resultsEn: [
      'Delivered comprehensive digital report featuring verified metrics and bilingual documentation.',
      'Submitted 12-week internship report, Workshop guides, and architectural diagrams to FCAJ Portal on schedule.',
    ],
  },
}
