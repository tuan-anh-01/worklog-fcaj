import workshopSteps from './workshopSteps.json'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface BlogItem {
  id: string
  titleVi: string
  titleEn: string
  summaryVi: string
  summaryEn: string
  contentVi: string
  contentEn: string
  link?: string
  date: string
  image?: string
}

export interface EventItem {
  id: string
  nameVi: string
  nameEn: string
  time: string
  locationVi: string
  locationEn: string
  roleVi: string
  roleEn: string
  speakers?: string[]
  contentVi: string
  contentEn: string
  valueVi: string
  valueEn: string
  images?: string[]
  link?: string
}

export interface WorkshopImage {
  url: string
  captionVi: string
  captionEn: string
  isHero?: boolean
}

export interface WorkshopStep {
  id: string
  stepNumber: string
  titleVi: string
  titleEn: string
  descVi: string
  descEn: string
  contentVi: string
  contentEn: string
  images?: WorkshopImage[]
}

export interface SelfEvaluationItem {
  stt: number
  criteriaVi: string
  criteriaEn: string
  descVi: string
  descEn: string
  rating: 'good' | 'fair' | 'average'
}

export interface FcajReportState {
  proposal: {
    titleVi: string
    titleEn: string
    subtitleVi: string
    subtitleEn: string
    execSummaryVi: string
    execSummaryEn: string
    problemVi: string
    problemEn: string
    solutionVi: string
    solutionEn: string
    architectureVi: string
    architectureEn: string
    awsServices: string[]
  }

  blogs: BlogItem[]
  events: EventItem[]

  workshop: {
    titleVi: string
    titleEn: string
    overviewVi: string
    overviewEn: string
    liveUrl?: string
    previewImage?: string
    demoVideoUrl?: string
    steps: WorkshopStep[]
  }

  selfEvaluation: {
    introVi: string
    introEn: string
    criteria: SelfEvaluationItem[]
    improvementsVi: string[]
    improvementsEn: string[]
  }

  feedback: {
    workingEnvVi: string
    workingEnvEn: string
    mentorSupportVi: string
    mentorSupportEn: string
    suitabilityVi: string
    suitabilityEn: string
    skillGrowthVi: string
    skillGrowthEn: string
    cultureVi: string
    cultureEn: string
    benefitsVi: string
    benefitsEn: string
    mostSatisfiedVi: string
    mostSatisfiedEn: string
    needImprovementVi: string
    needImprovementEn: string
    recommendVi: string
    recommendEn: string
    suggestionsVi: string
    suggestionsEn: string
  }

  updateProposal: (data: Partial<FcajReportState['proposal']>) => void
  updateBlog: (id: string, data: Partial<BlogItem>) => void
  addBlog: (blog: BlogItem) => void
  deleteBlog: (id: string) => void
  updateEvent: (id: string, data: Partial<EventItem>) => void
  addEvent: (event: EventItem) => void
  deleteEvent: (id: string) => void
  updateWorkshop: (data: Partial<FcajReportState['workshop']>) => void
  updateWorkshopStep: (stepId: string, data: Partial<WorkshopStep>) => void
  updateSelfEvaluationCriterion: (stt: number, rating: 'good' | 'fair' | 'average') => void
  updateSelfEvaluationIntro: (introVi: string, introEn: string) => void
  updateImprovements: (improvementsVi: string[], improvementsEn: string[]) => void
  updateFeedback: (data: Partial<FcajReportState['feedback']>) => void
  resetToTemplate: () => void
}

export const defaultState = {
  proposal: {
    titleVi: 'Nutrition E-Commerce: Nền Tảng Thương Mại Điện Tử Thực Phẩm & Tra Cứu Dinh Dưỡng Thông Minh Tích Hợp GenAI Trên AWS',
    titleEn: 'Nutrition E-Commerce: A Cloud-Native Nutrition E-Commerce & GenAI-Powered Dietary Platform on AWS',
    subtitleVi: 'Kiến trúc đám mây an toàn, tối ưu chi phí với CloudFront, ECS Fargate, RDS PostgreSQL Multi-AZ và Amazon Bedrock',
    subtitleEn: 'Secure, Cost-Effective Cloud Architecture with CloudFront, ECS Fargate, Multi-AZ RDS PostgreSQL, and Amazon Bedrock',
    execSummaryVi: 'Nutrition E-Commerce là nền tảng thương mại điện tử chuyên sâu về thực phẩm lành mạnh và dinh dưỡng, tích hợp trợ lý AI tra cứu chuyên sâu dựa trên AWS Bedrock. Dự án giải quyết nhu cầu thực tế của người tiêu dùng về tính minh bạch của thông tin dinh dưỡng và an toàn dị ứng thực phẩm (với catalog 152 sản phẩm chuẩn hóa theo cơ sở dữ liệu USDA FoodData Central). Hệ thống được xây dựng theo kiến trúc Cloud-Native hoàn toàn trên AWS (ap-southeast-1), gồm frontend React 19 trên S3 + CloudFront (OAC), backend Spring Boot 4.1 (Java 21) chạy trên ECS Fargate trải 2 Availability Zones, cơ sở dữ liệu RDS PostgreSQL 17 Multi-AZ và tích hợp cổng thanh toán VNPay Sandbox. Toàn bộ hạ tầng được tự động hóa 100% bằng Terraform IaC với cơ chế tối ưu chi phí thông minh (bật/tắt theo buổi demo), giảm chi phí vận hành từ ~$115/tháng xuống chỉ ~$7–8/tháng khi tắt và ~$0.14/giờ khi demo.',
    execSummaryEn: 'Nutrition E-Commerce is a specialized cloud-native e-commerce and nutritional platform integrated with a GenAI search assistant powered by AWS Bedrock. The platform addresses the critical need for nutritional transparency and food allergen safety, featuring a 152-product catalog verified against the USDA FoodData Central database. Built entirely on AWS (ap-southeast-1), the architecture comprises a React 19 SPA on S3 + CloudFront (OAC), a Spring Boot 4.1 (Java 21) backend on ECS Fargate deployed across 2 Availability Zones, a Multi-AZ RDS PostgreSQL 17 database, and VNPay Sandbox payment integration. The entire infrastructure is 100% automated via Terraform IaC with an intelligent cost-optimization mechanism (demo-driven up/down scheduling), slashing monthly cloud costs from ~$115/month to ~$7–8/month in idle state and ~$0.14/hour during live demos.',
    problemVi: '1. Thiếu minh bạch về dinh dưỡng và rủi ro dị ứng thực phẩm: Các sàn TMĐT hiện nay không hỗ trợ lọc macro (calo, protein, carb, chất béo) chi tiết, thông tin allergen không rõ ràng hoặc xử lý dạng "fail-open" (chưa rõ dữ liệu vẫn cho hiển thị), gây nguy cơ sốc phản vệ cho người dùng có cơ địa dị ứng.\n2. Trợ lý AI bịa số liệu (Hallucination) và thiếu rào chắn y tế: Các chatbot AI thông thường hay tự suy diễn số liệu dinh dưỡng sai lệch và đưa ra lời khuyên y khoa nguy hiểm.\n3. Gánh nặng chi phí hạ tầng Cloud: Việc duy trì cụm dịch vụ AWS (ALB, ECS Fargate, Multi-AZ RDS) liên tục 24/7 gây lãng phí ngân sách lớn đối với các dự án sinh viên hoặc startup trong giai đoạn thử nghiệm/demo ($100–$120/tháng).',
    problemEn: '1. Lack of nutritional transparency and food allergen hazards: Current e-commerce platforms lack granular macro filtering (calories, protein, carbs, fats) and handle allergen data with "fail-open" logic, posing severe health risks to allergic consumers.\n2. AI Hallucination and lack of medical guardrails: Conventional LLMs frequently fabricate nutritional values and give risky medical diagnoses without clinical grounding.\n3. Cloud infrastructure cost burden: Running full AWS clusters (ALB, ECS Fargate, Multi-AZ RDS) 24/7 incurs high monthly expenses ($100–$120/month) that are impractical for student or early-stage startup demo environments.',
    solutionVi: '1. Nền tảng E-Commerce dinh dưỡng chuẩn hóa: Catalog 152 sản phẩm trong 11 danh mục với thông số từ USDA FoodData Central, tính năng tìm kiếm tiếng Việt không dấu (unaccent), nhãn dinh dưỡng theo tiêu chuẩn EU, và cơ chế an toàn dị ứng tuyệt đối (Fail-Closed: loại bỏ ngay sản phẩm thiếu dữ liệu dị ứng/dinh dưỡng khỏi bộ lọc).\n2. Trợ lý AI Bedrock Tool-Use xác định (Deterministic): Tích hợp AWS Bedrock (Amazon Nova 2 Lite / Converse API) kèm Bedrock Guardrails chặn hoàn toàn tư vấn y tế. AI chỉ đóng vai trò phân tích bộ lọc và gọi Tool chỉ đọc qua SQL tham số hóa; toàn bộ số liệu hiển thị được tính toán từ DB thực tế, loại trừ 100% rủi ro bịa số liệu.\n3. Thanh toán an toàn & Quản trị toàn diện: Tích hợp cổng thanh toán VNPay Sandbox với xác thực chữ ký số HMAC-SHA512 qua IPN, quản lý đơn hàng trừ kho có điều kiện (conditional inventory update), và bảng điều khiển Admin toàn diện.\n4. Tự động hóa IaC & Quản lý chi phí Demo: 100% hạ tầng viết bằng Terraform module hóa, triển khai qua GitHub Actions OIDC. Kịch bản "demo-infra.ps1" cho phép bật toàn bộ hệ thống trước demo 15 phút và tắt ngay sau đó, giúp hệ thống đạt độ sẵn sàng cao (Multi-AZ) mà chi phí chỉ ~$0.14/giờ.',
    solutionEn: '1. Standardized Nutrition E-Commerce: A 152-product catalog across 11 categories with USDA FoodData Central data, Vietnamese unaccented full-text search, EU-standard nutrition claims, and strict Fail-Closed allergen filtering (unverified or incomplete items are strictly excluded).\n2. Deterministic AI Assistant with Bedrock: Powered by Amazon Nova 2 Lite via Bedrock Converse API with Bedrock Guardrails blocking medical advice. AI acts strictly as an intent/filter parser calling parameterized read-only SQL tools; numbers are generated directly from verified DB records, eliminating hallucination.\n3. Secure Payment & Operations: VNPay Sandbox integration with HMAC-SHA512 IPN signature validation, conditional stock deduction within database transactions, and an admin management suite.\n4. Automated IaC & Demo Cost-Optimization: 100% Terraform modular code deployed via GitHub Actions OIDC. The "demo-infra.ps1" script powers on the environment in 15 minutes and spins down afterwards, enabling enterprise Multi-AZ resilience at just ~$0.14/hour during demos.',
    architectureVi: 'Mô hình Cloud-Native phân tầng trên AWS (ap-southeast-1): CloudFront phân phối nội dung tĩnh từ S3 (OAC) và định tuyến /api/* tới ALB công khai (bảo vệ bằng CloudFront managed prefix list và Secret Custom Header). ALB cân bằng tải tới 2 task Spring Boot 4.1 chạy trên ECS Fargate ARM64 ở 2 AZ. Tầng dữ liệu sử dụng RDS PostgreSQL 17 Multi-AZ (Private Subnet). Xác thực qua Amazon Cognito User Pool (JWT). Trợ lý AI kết nối tới Amazon Bedrock Runtime Tokyo (Nova 2 Lite). Hạ tầng được giám sát bởi CloudWatch Alarms và CloudTrail audit logs.',
    architectureEn: 'Tiered Cloud-Native architecture on AWS (ap-southeast-1): CloudFront delivers static frontend from S3 via OAC and routes /api/* to an Internet-facing ALB (hardened with CloudFront prefix lists and a secret custom header). ALB forwards to 2 Spring Boot 4.1 tasks on ECS Fargate ARM64 across 2 AZs. Data tier uses Multi-AZ RDS PostgreSQL 17 in private subnets. Authentication is governed by Amazon Cognito (JWT). AI queries route to Amazon Bedrock Runtime Tokyo (Nova 2 Lite). Fully monitored via CloudWatch Alarms and CloudTrail audit logs.',
    awsServices: [
      'Amazon CloudFront (CDN, OAC & SSL/TLS Termination)',
      'Amazon S3 (React 19 SPA & Product Media Storage)',
      'Application Load Balancer (ALB with Secret Header Ingress)',
      'Amazon ECS Fargate (Containerized Spring Boot 4.1 on ARM64 across 2 AZs)',
      'Amazon RDS for PostgreSQL (Multi-AZ High Availability & Automated Failover)',
      'Amazon Bedrock (Converse API, Amazon Nova 2 Lite & Bedrock Guardrails)',
      'Amazon Cognito (User Pools, JWT Authentication & RBAC)',
      'AWS Secrets Manager (Secure DB Credentials & VNPay Signing Keys)',
      'Amazon CloudWatch & AWS CloudTrail (Alarms, Metrics & 30-Day Audit Logs)',
      'AWS Identity Center & IAM (Role Boundaries, Least-Privilege nutrition-plan/apply)',
      'Terraform IaC & GitHub Actions OIDC (Automated CI/CD & demo-infra.ps1 scheduler)',
    ],
  },

  blogs: [
    {
      id: 'blog-1',
      titleVi: 'Blog 1 - AWS SQS + LAMBDA: CODE KHÔNG LỖI, VÌ SAO MESSAGE VẪN VÀO DLQ?',
      titleEn: 'Blog 1 - AWS SQS + Lambda: Zero Code Errors, So Why Do Messages Still Hit DLQ?',
      summaryVi: 'Một tình huống khó chịu trong kiến trúc event-driven: Lambda consume message từ SQS, log không có exception, test từng message đều chạy đúng, nhưng Dead Letter Queue (DLQ) vẫn cứ đầy dần. Phân tích gốc rễ về Concurrency, Visibility Timeout, và Throttling của Event Source Mapping.',
      summaryEn: 'A frustrating event-driven pitfall: Lambda consumes messages from SQS with zero exceptions in logs, yet the Dead Letter Queue (DLQ) keeps filling up. Root cause analysis on Event Source Mapping concurrency, visibility timeout, and throttling mechanisms.',
      contentVi: `Một tình huống khá khó chịu khi vận hành hệ thống event-driven:

Lambda consume message từ SQS. Log của function không có exception nào, test lại từng message đều chạy đúng. Nhưng Dead Letter Queue (DLQ) vẫn cứ đầy dần lên.

Phản xạ đầu tiên thường là đi debug code, thêm log, tăng memory hoặc timeout của Lambda. Nhưng chưa chắc đó là nguyên nhân.

Rất có thể message chưa từng được xử lý lỗi, mà là chưa từng được xử lý.

1. MESSAGE VÀO DLQ KHÔNG CÓ NGHĨA LÀ CODE LỖI
Giả sử hệ thống xử lý đơn hàng có thiết kế:
• SQS Queue (orders-queue): Visibility timeout: 30s; Redrive policy: maxReceiveCount = 2 → orders-dlq
• Lambda (process-order): Timeout: 30s; Reserved concurrency: 5 (để bảo vệ database phía sau)

Lambda đọc message từ SQS thông qua Event Source Mapping (ESM). Poller của ESM nhận message theo batch rồi invoke function. Khi queue đầy lên, số poller tăng để kéo message nhanh hơn.

Vấn đề: reserved concurrency chỉ là 5. Poller nhận message về nhưng invoke bị throttle vì function đã hết concurrency.

Message đã được receive thì đã nằm trong trạng thái in-flight. Invoke không thành công, message không bị xóa, nên sau visibility timeout nó hiện lại trên queue và ApproximateReceiveCount tăng thêm 1.

Lặp lại vài lần như vậy, ReceiveCount vượt maxReceiveCount và SQS chuyển message sang DLQ, dù function chưa từng chạy với message đó.

Một chi tiết dễ bị bỏ qua: nếu visibility timeout bằng đúng function timeout, một message xử lý chậm có thể hiện lại trên queue trong khi lần xử lý đầu chưa xong. Kết quả là message bị xử lý trùng và ReceiveCount tăng nhanh hơn dự tính.

Thứ đẩy message vào DLQ có thể là cấu hình concurrency, không phải business logic.

2. ĐỪNG CHỈ NHÌN VÀO LOG CỦA FUNCTION
Message bị throttle thì function không chạy, nên CloudWatch Logs của function không có gì để xem. Hãy nhìn vào metric:
• Lambda – Throttles: số lần invoke bị từ chối do hết concurrency.
• Lambda – ConcurrentExecutions: có chạm mức reserved concurrency không.
• SQS – ApproximateAgeOfOldestMessage: message có đang chờ lâu bất thường không.
• SQS – ApproximateNumberOfMessagesNotVisible: số message đang in-flight.

Và lấy thử vài message trong DLQ, kiểm tra attribute ApproximateReceiveCount. Nếu message vào DLQ mà không có dòng log lỗi nào tương ứng, khả năng cao là do throttle hoặc timeout, không phải code.

Ví dụ một pattern điển hình trên dashboard:
• Throttles tăng vọt cùng thời điểm ConcurrentExecutions đi ngang ở mức 5.
• ApproximateAgeOfOldestMessage tăng dần.
• Số message trong DLQ tăng theo các đợt traffic, không theo deploy.

Lúc này, thứ cần điều tra là cách Lambda scale với SQS, thay vì mặc định kết luận code có bug.

3. TĂNG TIMEOUT HAY MEMORY CHƯA CHẮC GIẢI QUYẾT ĐƯỢC VẤN ĐỀ
Không phải message nào vào DLQ cũng có cùng nguyên nhân. Ba trường hợp phổ biến:

• Trường hợp 1 – Throttling do reserved concurrency thấp:
- Dấu hiệu: metric Throttles > 0, log function không có lỗi.
- Cách xử lý: dùng Maximum concurrency trên Event Source Mapping thay vì chỉ dựa vào reserved concurrency. Khi đạt mức maximum concurrency, Lambda ngừng đọc thêm message từ queue, message nằm yên trong queue thay vì bị receive rồi trả lại. Nếu dùng cả hai, reserved concurrency phải cao hơn maximum concurrency.

• Trường hợp 2 – Visibility timeout quá ngắn:
- Dấu hiệu: message bị xử lý trùng, ReceiveCount tăng dù không throttle.
- Cách xử lý: AWS khuyến nghị visibility timeout của queue ít nhất gấp 6 lần function timeout (cộng thêm batching window nếu có).

• Trường hợp 3 – Một message lỗi kéo cả batch retry:
- Dấu hiệu: một message "xấu" trong batch 10 làm cả 9 message còn lại cũng bị retry.
- Cách xử lý: bật ReportBatchItemFailures và trả về danh sách message lỗi (partial batch response) để chỉ những message đó quay lại queue.

Ngoài ra, AWS khuyến nghị maxReceiveCount của redrive policy tối thiểu là 5, để message còn đủ "lượt" vượt qua các đợt throttle ngắn.

Các thay đổi này đều có trade-off. Giới hạn concurrency thấp thì backlog sẽ lâu hơn. Visibility timeout dài thì message lỗi thật sẽ mất nhiều thời gian hơn mới được retry. Và dù cấu hình đúng, function vẫn nên idempotent vì SQS standard queue là at-least-once delivery.

Vì vậy, đừng sửa code trước khi xác định chính xác vì sao message rơi vào DLQ.

4. BÀI HỌC VỀ SYSTEM DESIGN
Khi thiết kế SQS + Lambda, đừng chỉ nghĩ đến logic xử lý message.

Visibility timeout, function timeout, concurrency và maxReceiveCount là một bộ tham số phải được thiết kế cùng nhau. Chỉnh một cái mà không nhìn các cái còn lại rất dễ biến cơ chế retry thành cơ chế đẩy message vào DLQ.

Đặc biệt, khi muốn bảo vệ downstream (database, API bên thứ ba), hãy giới hạn tốc độ ở phía event source thay vì để Lambda bị throttle.

Một tham số cấu hình sai có thể biến DLQ thành "thùng rác" của những message hoàn toàn hợp lệ.

Vì vậy, khi DLQ đầy, hãy kiểm tra throttling và receive count trước khi debug code. Đôi khi vấn đề không nằm ở code, mà nằm ở cách chúng ta cấu hình đường đi của message.

Tài liệu AWS tham khảo:
• Creating and configuring an Amazon SQS event source mapping: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html
• Using Lambda with Amazon SQS: https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html
• Introducing maximum concurrency of AWS Lambda functions when using Amazon SQS as an event source: https://aws.amazon.com/blogs/compute/introducing-maximum-concurrency-of-aws-lambda-functions-when-using-amazon-sqs-as-an-event-source/
• Understanding how AWS Lambda scales with Amazon SQS standard queues: https://aws.amazon.com/blogs/compute/understanding-how-aws-lambda-scales-when-subscribed-to-amazon-sqs-queues/`,
      contentEn: `A frustrating situation when operating event-driven systems:

Lambda consumes messages from SQS. The function logs show zero exceptions, and manually retesting individual messages runs flawlessly. Yet the Dead Letter Queue (DLQ) keeps growing steadily.

The immediate reaction is often to debug the code, add logs, or increase the Lambda memory/timeout. But that is rarely the root cause.

In reality, the message may never have failed processing—it may simply have never been processed at all.

1. MESSAGES LANDING IN DLQ DOES NOT MEAN CODE IS BROKEN
Suppose an order processing system is designed with:
• SQS Queue (orders-queue): Visibility timeout: 30s; Redrive policy: maxReceiveCount = 2 → orders-dlq
• Lambda (process-order): Timeout: 30s; Reserved concurrency: 5 (to protect downstream database)

Lambda reads messages from SQS via Event Source Mapping (ESM). ESM pollers pull messages in batches and invoke the function. As the queue grows, ESM scales up pollers to drain it faster.

The problem: reserved concurrency is only 5. Pollers fetch messages, but function invocations are throttled because concurrency is exhausted.

Once a message is polled, it enters the in-flight state. Since the invocation fails before execution, the message is not deleted. After the visibility timeout expires, it reappears on the queue, incrementing ApproximateReceiveCount by 1.

After repeating this cycle, ReceiveCount exceeds maxReceiveCount and SQS moves the message to the DLQ, even though the Lambda function never ran for that message!

A detail often overlooked: if visibility timeout equals function timeout, a slow-running message can reappear on the queue while the first invocation is still running, causing duplicate processing and rapid ReceiveCount inflation.

What pushes messages into the DLQ is often concurrency configuration, not business logic.

2. DON'T JUST LOOK AT FUNCTION LOGS
When messages are throttled before invocation, Lambda does not execute, so CloudWatch Logs will show nothing. Look at CloudWatch metrics instead:
• Lambda – Throttles: number of invocation requests rejected due to concurrency limits.
• Lambda – ConcurrentExecutions: check if it plateaus at reserved concurrency (5).
• SQS – ApproximateAgeOfOldestMessage: indicates whether messages are waiting unusually long.
• SQS – ApproximateNumberOfMessagesNotVisible: current in-flight message count.

Inspect messages in the DLQ and check their ApproximateReceiveCount attribute. If messages land in the DLQ without corresponding error logs, throttling or visibility timeout is almost certainly the culprit.

Typical dashboard pattern:
• Throttles spike at the exact moment ConcurrentExecutions plateaus at 5.
• ApproximateAgeOfOldestMessage steadily increases.
• DLQ message volume scales with incoming traffic bursts, not code deployments.

At this stage, what requires investigation is how Lambda scales with SQS, rather than defaulting to the assumption that application code has bugs.

3. INCREASING TIMEOUT OR MEMORY MAY NOT SOLVE THE PROBLEM
Not every DLQ message shares the same root cause. Three common cases:

• Case 1 – Throttling due to low reserved concurrency:
- Symptom: metric Throttles > 0, zero function errors in logs.
- Fix: Use Maximum concurrency on Event Source Mapping instead of relying solely on reserved concurrency. When maximum concurrency is reached, Lambda stops reading further messages from the queue, leaving messages safely queued instead of polling and returning them. If using both, reserved concurrency must exceed maximum concurrency.

• Case 2 – Visibility timeout is too short:
- Symptom: Duplicate message processing, ReceiveCount increments even without throttling.
- Fix: AWS recommends setting queue visibility timeout to at least 6 times the function timeout (plus batching window if configured).

• Case 3 – A single poison message causes batch-wide retries:
- Symptom: One bad message in a batch of 10 causes all 9 successful messages to be retried as well.
- Fix: Enable ReportBatchItemFailures and return the list of failed item IDs (partial batch response) so only those failed messages return to the queue.

Additionally, AWS recommends setting maxReceiveCount in the redrive policy to at least 5, ensuring messages have enough attempts to survive brief throttling spikes.

These architectural changes involve trade-offs. Lower concurrency limits increase queue backlog latency. Longer visibility timeouts mean genuine failed messages take longer to retry. And even with optimal configurations, functions should remain idempotent because SQS standard queues provide at-least-once delivery.

Therefore, do not modify code before pinpointing precisely why messages land in the DLQ.

4. SYSTEM DESIGN TAKEAWAY
When designing SQS + Lambda architectures, look beyond message processing logic.

Visibility timeout, function timeout, concurrency, and maxReceiveCount form a tightly coupled parameter suite. Tweaking one in isolation turns retry mechanisms into accidental DLQ loaders.

When protecting downstream resources (databases, third-party APIs), throttle at the event source poller level rather than letting Lambda invocations crash against concurrency walls.

A misconfigured parameter can turn the DLQ into a "graveyard" for perfectly valid messages.

Therefore, when the DLQ fills up, verify throttling and receive count metrics before debugging application code. Often the problem is not in the code, but in how we configure the message pipeline.

Reference AWS Documentation:
• Creating and configuring an Amazon SQS event source mapping: https://docs.aws.amazon.com/lambda/latest/dg/services-sqs-configure.html
• Using Lambda with Amazon SQS: https://docs.aws.amazon.com/lambda/latest/dg/with-sqs.html
• Introducing maximum concurrency of AWS Lambda functions when using Amazon SQS as an event source: https://aws.amazon.com/blogs/compute/introducing-maximum-concurrency-of-aws-lambda-functions-when-using-amazon-sqs-as-an-event-source/
• Understanding how AWS Lambda scales with Amazon SQS standard queues: https://aws.amazon.com/blogs/compute/understanding-how-aws-lambda-scales-when-subscribed-to-amazon-sqs-queues/`,
      link: 'https://www.facebook.com/groups/awsstudygroupfcj/permalink/2338552930242999/',
      date: '2025-08-20',
      image: '/images/blogs/01-sqs-lambda-dlq.png',
    },
    {
      id: 'blog-2',
      titleVi: 'Blog 2 - AWS NAT GATEWAY: BILL TĂNG VỌT, TIỀN ĐI ĐÂU?',
      titleEn: 'Blog 2 - AWS NAT Gateway: Bill Spikes, Where Did the Money Go?',
      summaryVi: 'Số lượng instance không đổi, traffic người dùng không tăng nhưng dòng "EC2-Other" trên bill tăng vọt gấp mấy lần vì NAT Gateway. Phân tích nguyên nhân traffic từ private subnet tới S3 đi qua default route và cách tiết kiệm hàng trăm đến hàng nghìn USD bằng Gateway VPC Endpoint.',
      summaryEn: 'Instance counts remain steady and user traffic is unchanged, yet the "EC2-Other" bill line multiplies due to NAT Gateway data processing fees. Deep dive into private-to-S3 routing traps and how Gateway VPC Endpoints eliminate 100% of these charges.',
      contentVi: `Một tình huống khá khó chịu khi review chi phí AWS cuối tháng:

Số lượng instance không đổi, traffic từ người dùng không tăng. Nhưng dòng "EC2-Other" trên bill tăng gấp mấy lần, và phần lớn nằm ở NAT Gateway.

Phản xạ đầu tiên thường là đi tìm instance thừa, tắt bớt job, hoặc nghi ngờ bị tấn công. Nhưng chưa chắc đó là nguyên nhân.

Rất có thể tiền đang đổ vào một đường đi mà không ai để ý: traffic từ private subnet tới S3.

1. TIỀN KHÔNG NẰM Ở COMPUTE, MÀ NẰM Ở ĐƯỜNG ĐI CỦA DỮ LIỆU
Giả sử hệ thống có thiết kế VPC:
• Private subnet: chạy batch/ETL job, đọc và ghi khoảng 20 TB/tháng vào S3.
• Public subnet: NAT Gateway + Internet Gateway.
• Route table của private subnet: 0.0.0.0/0 → nat-gateway

Đây là thiết kế rất phổ biến, và nó chạy hoàn toàn bình thường. Job vẫn đọc ghi S3 thành công.

Vấn đề: không có route nào dành riêng cho S3, nên mọi request tới S3 đều đi theo default route: private subnet → NAT Gateway → Internet Gateway → public endpoint của S3.

NAT Gateway tính phí theo giờ và tính thêm phí xử lý dữ liệu (data processing) cho mỗi GB đi qua nó, theo cả hai chiều. Ở us-east-1, mức phí này là $0.045/GB.

20 TB/tháng ≈ 20.480 GB × $0.045 ≈ $920/tháng, chỉ riêng phí xử lý của NAT, cho một traffic mà lẽ ra có thể MIỄN PHÍ.

Một chi tiết dễ bị bỏ qua: nhiều người nhớ rằng "data transfer từ EC2 tới S3 cùng region là miễn phí". Điều đó đúng với phí data transfer, nhưng phí data processing của NAT Gateway là một khoản riêng và vẫn bị tính.

Resource gây ra chi phí có thể khác với resource mà ứng dụng đang trực tiếp sử dụng.

2. ĐỪNG CHỈ NHÌN VÀO TỔNG CHI PHÍ
Khi bill NAT tăng, thay vì chỉ nhìn tổng tiền, hãy tách ra theo usage type trong Cost Explorer:
• NatGateway-Hours: phí theo giờ, thường ổn định.
• NatGateway-Bytes: phí xử lý dữ liệu, đây thường là phần tăng bất thường.

Nếu NatGateway-Bytes chiếm phần lớn, bước tiếp theo là xác định traffic đó đi đâu:
• CloudWatch metric của NAT Gateway: BytesOutToDestination, BytesInFromDestination để xem lưu lượng theo thời gian.
• VPC Flow Logs trên ENI của NAT Gateway: xem destination IP nào chiếm nhiều byte nhất.
• Đối chiếu destination IP với dải IP của AWS (ip-ranges.json) hoặc prefix list của S3/DynamoDB trong region.

Ví dụ một kết quả điển hình khi query Flow Logs bằng Athena hoặc CloudWatch Logs Insights:
• Top destination là các IP thuộc dải S3 của chính region đang chạy.
• Hoặc là ECR / CloudWatch Logs endpoint, khi container pull image và đẩy log liên tục.

Điều quan trọng là xác định đúng destination của traffic, thay vì chỉ nhìn tổng tiền NAT.

3. TẮT BỚT JOB CHƯA CHẮC GIẢI QUYẾT ĐƯỢC VẤN ĐỀ
Không phải chi phí NAT nào cũng có cùng nguyên nhân. Ba trường hợp phổ biến:

• Trường hợp 1 – Traffic tới S3 hoặc DynamoDB đi qua NAT:
- Cách xử lý: tạo Gateway VPC Endpoint cho S3 / DynamoDB và gắn vào route table của private subnet. Gateway Endpoint không tính phí theo giờ và KHÔNG TÍNH PHÍ THEO GB (hoàn toàn miễn phí). Route table sẽ có thêm một route trỏ prefix list của S3 tới endpoint, traffic S3 đi thẳng mà không qua NAT.

• Trường hợp 2 – Traffic tới các AWS service khác (ECR, CloudWatch Logs, STS, Secrets Manager…):
- Cách xử lý: cân nhắc Interface VPC Endpoint (PrivateLink). Interface Endpoint có phí theo giờ và theo GB, nhưng phí theo GB thường thấp hơn NAT. Cần tính toán: endpoint chỉ đáng tiền khi lưu lượng đủ lớn.

• Trường hợp 3 – Workload và NAT Gateway nằm khác AZ:
- Cách xử lý: mỗi AZ nên có NAT Gateway riêng và route table của subnet trỏ tới NAT cùng AZ. Nếu không, ngoài phí NAT còn phải trả thêm phí data transfer cross-AZ.

Ngoài ra, còn các nguồn ít gặp hơn như traffic đi Internet thật (gọi API bên thứ ba, tải package) hoặc traffic giữa các VPC đi vòng qua Internet thay vì Peering/Transit Gateway. Mỗi loại có cách xử lý riêng.

Các phương án đều có trade-off. Gateway Endpoint chỉ áp dụng cho S3 và DynamoDB trong cùng region, không dùng được từ on-premises hoặc VPC peering. Endpoint policy nếu viết quá chặt có thể chặn luôn những bucket mà ứng dụng cần, ví dụ bucket chứa image layer của ECR.

Vì vậy, đừng xóa NAT hay đổi kiến trúc trước khi xác định chính xác traffic nào đang đi qua nó.

4. BÀI HỌC VỀ SYSTEM DESIGN
Khi thiết kế VPC, đừng chỉ hỏi "subnet này có ra được Internet không", mà hãy hỏi "traffic tới từng service sẽ đi đường nào".

Default route 0.0.0.0/0 → NAT rất tiện, nhưng nó cũng biến NAT Gateway thành "trạm thu phí" cho mọi traffic không có route riêng.

Đặc biệt, với những workload xử lý dữ liệu lớn (data pipeline, backup, ML training, container pull image thường xuyên), Gateway Endpoint cho S3 nên là một phần mặc định của thiết kế VPC chứ không phải một bước tối ưu sau này.

Một route table thiếu một dòng có thể trở thành một khoản chi phí cố định hàng tháng.

Vì vậy, khi bill tăng, hãy tìm đúng usage type và đúng destination trước khi cắt giảm tài nguyên. Đôi khi vấn đề không nằm ở việc hệ thống dùng quá nhiều, mà nằm ở đường đi mà dữ liệu đang được định tuyến.

Tài liệu AWS tham khảo:
• Gateway endpoints for Amazon S3: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html
• NAT gateway pricing: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html
• Amazon VPC pricing: https://aws.amazon.com/vpc/pricing/
• Monitor NAT gateways with Amazon CloudWatch: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway-cloudwatch.html`,
      contentEn: `A frustrating situation when reviewing AWS expenses at month-end:

Instance count remains identical, user traffic has not grown. Yet the "EC2-Other" line on the bill has skyrocketed several-fold, with the lion's share attributed to NAT Gateway.

The immediate instinct is often hunting for orphaned instances, stopping background jobs, or suspecting DDoS attacks. But that is rarely the real reason.

More likely, money is being siphoned by an overlooked network path: traffic flowing from private subnets to Amazon S3.

1. COST LIES IN DATA PATHS, NOT COMPUTE
Consider a standard VPC design:
• Private subnet: runs batch/ETL processing jobs, reading and writing ~20 TB/month to Amazon S3.
• Public subnet: NAT Gateway + Internet Gateway.
• Route table for private subnet: 0.0.0.0/0 → nat-gateway

This is an extremely widespread architectural pattern, operating smoothly with all S3 reads and writes succeeding.

The problem: with no dedicated S3 route, every request routes through the default gateway: private subnet → NAT Gateway → Internet Gateway → S3 public endpoint.

NAT Gateway charges hourly rates plus a $0.045 per GB data processing fee in us-east-1 (charged bi-directionally).

20 TB/month ≈ 20,480 GB × $0.045 ≈ $920/month purely in NAT processing charges, for traffic that could otherwise be 100% FREE.

An easily missed detail: many remember that "EC2-to-S3 data transfer within the same region is free." That applies to regional data transfer, but NAT Gateway data processing is an independent charge that still applies!

Resources driving costs can be entirely separate from the resources an application directly consumes.

2. DON'T JUST LOOK AT THE TOTAL BILL
When the NAT bill spikes, break down usage types within AWS Cost Explorer:
• NatGateway-Hours: predictable hourly fee, usually steady.
• NatGateway-Bytes: data processing charges—usually the culprit behind unexpected surges.

If NatGateway-Bytes accounts for the majority, the next step is determining where that traffic is heading:
• CloudWatch metrics for NAT Gateway: BytesOutToDestination, BytesInFromDestination to observe bandwidth over time.
• VPC Flow Logs on the NAT Gateway ENI: inspect which destination IPs consume the most bytes.
• Correlate destination IPs with AWS IP ranges (ip-ranges.json) or regional S3/DynamoDB prefix lists.

Typical query results from Flow Logs via Athena or CloudWatch Logs Insights:
• Top destination IPs belong to the S3 IP range of the active running region.
• Or ECR / CloudWatch Logs endpoints, when containers continuously pull images and stream logs.

The crucial step is identifying the exact destination of the traffic, rather than merely staring at the total NAT bill.

3. STOPPING JOBS MAY NOT SOLVE THE PROBLEM
Not every traffic pattern through NAT requires identical treatment. Three common solution groups:

• Case 1 – Traffic to S3 or DynamoDB:
- Fix: Attach a Gateway VPC Endpoint to the private subnet route table. Gateway Endpoints are completely FREE ($0/hour, $0/GB). Routes to S3 via endpoints have higher priority than default routes, so traffic reroutes automatically without application code changes.

• Case 2 – Traffic to other AWS services (ECR, Secrets Manager, CloudWatch):
- Fix: Evaluate Interface VPC Endpoints (AWS PrivateLink). Interface Endpoints incur an hourly fee ($0.01/hour) and data processing fee ($0.01/GB), but remain substantially cheaper than NAT Gateway ($0.045/GB).

• Case 3 – Cross-AZ NAT routing:
- Fix: If subnets in AZ-a send traffic through a NAT Gateway in AZ-b, cross-AZ data transfer fees ($0.01/GB each direction) apply. Ensure each AZ has its own NAT Gateway or subnets route to their local AZ's NAT.

Note: Interface Endpoints have fixed hourly costs per endpoint per AZ. If traffic volume is low, these fixed costs can exceed the NAT savings. Always calculate based on actual traffic volume.

Therefore, do not rush to terminate background jobs or reduce execution schedules before checking whether traffic can leverage free endpoints.

4. SYSTEM DESIGN TAKEAWAY
When designing VPC architectures, don't merely ask "can this subnet reach the internet?".

Ask the next question: "which exact route will traffic to each service take, and how is each hop billed?".

The default route (0.0.0.0/0) is the most convenient shortcut to make things work immediately, but also the most widespread cost trap in AWS architecture.

A single missing line in a route table can easily become a permanent four-figure monthly expense.

Therefore, when AWS bills spike on networking, check route tables and VPC Flow Logs before attempting code optimizations. Often the solution is not writing more efficient code, but adding the single correct route.

Reference AWS Documentation:
• Gateway endpoints for Amazon S3: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html
• NAT gateway pricing: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html
• Amazon VPC pricing: https://aws.amazon.com/vpc/pricing/
• Monitor NAT gateways with Amazon CloudWatch: https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway-cloudwatch.html`,
      link: 'https://www.facebook.com/groups/awsstudygroupfcj/permalink/2340782970019995/',
      date: '2025-09-10',
      image: '/images/blogs/02-nat-gateway-cost.png',
    },
    {
      id: 'blog-3',
      titleVi: 'Blog 3 - AWS APPLICATION LOAD BALANCER: TARGET HEALTHY, VÌ SAO VẪN TRẢ 502?',
      titleEn: 'Blog 3 - AWS Application Load Balancer: Healthy Targets, So Why Still 502 Bad Gateway?',
      summaryVi: 'Target group báo tất cả target đều Healthy, CPU/Memory bình thường, log ứng dụng sạch bóng lỗi nhưng client thỉnh thoảng nhận HTTP 502 Bad Gateway ngẫu nhiên. Nguyên nhân nằm ở sự lệch pha giữa ALB Idle Timeout (60s) và Node.js/Nginx Keep-Alive Timeout (5s).',
      summaryEn: 'All target group health checks pass, CPU/Memory metrics are green, and application logs are spotless—yet users intermittently encounter random HTTP 502 Bad Gateways. Resolving the race condition between ALB 60s idle timeout and backend keep-alive timeouts.',
      contentVi: `Một tình huống khá khó chịu khi vận hành service sau ALB:\n\nTarget group báo tất cả target đều Healthy. CPU, memory của service bình thường. Log ứng dụng không có lỗi. Nhưng client thỉnh thoảng nhận về HTTP 502 Bad Gateway, ngẫu nhiên, không tái hiện được.\n\nPhản xạ đầu tiên thường là scale thêm task/instance, tăng health check threshold, hoặc mở ticket nghi ngờ ALB có vấn đề. Nhưng chưa chắc đó là nguyên nhân.\n\nRất có thể lỗi nằm ở một giá trị timeout mặc định mà không ai để ý.\n\n1. LỖI KHÔNG NẰM Ở REQUEST, MÀ NẰM Ở CONNECTION\nGiả sử hệ thống có thiết kế:\n• Application Load Balancer: Idle timeout: 60s (mặc định)\n• Target – Node.js service trên ECS Fargate: http.Server.keepAliveTimeout: 5s (mặc định của Node.js)\n\nALB duy trì connection keep-alive tới target và tái sử dụng connection đó cho nhiều request khác nhau. Theo ALB, một connection còn được coi là "sống" cho đến khi idle quá 60 giây.\n\nNhưng phía Node.js, connection idle quá 5 giây sẽ bị server chủ động đóng.\n\nKịch bản xảy ra 502:\n1. Connection giữa ALB và target idle khoảng 6 giây.\n2. Node.js đã đóng connection ở giây thứ 5.\n3. ALB vẫn coi connection còn sống, gửi request mới lên đó.\n4. Target trả về TCP FIN/RST, ALB không nhận được response và trả 502 cho client.\n\nMột chi tiết dễ bị bỏ qua: health check vẫn thành công vì health check mở connection mới. Target hoàn toàn khỏe, request lỗi chỉ vì rơi vào đúng connection vừa bị đóng. Đó là lý do lỗi xuất hiện ngẫu nhiên và thường rõ hơn khi traffic thấp (nhiều connection idle hơn).\n\nRequest không hề tới được ứng dụng, nên log ứng dụng không có gì.\n\n2. ĐỪNG CHỈ NHÌN VÀO METRIC 5XX TỔNG\nKhi gặp 502, thay vì chỉ nhìn tổng số lỗi 5xx, hãy tách hai nhóm metric của ALB:\n• HTTPCode_ELB_502_Count: lỗi do chính ALB sinh ra.\n• HTTPCode_Target_5XX_Count: lỗi do target trả về.\n\nNếu ELB_502 tăng mà Target_5XX gần như bằng 0, lỗi nằm ở tầng connection giữa ALB và target, không phải ở logic ứng dụng.\n\nTiếp theo, bật ALB access logs và xem các request lỗi:\n• elb_status_code: 502\n• target_status_code: "-" (target không trả về response nào)\n• target_processing_time / response_processing_time: -1\n\nKết hợp thêm metric TargetConnectionErrorCount để loại trừ trường hợp ALB không mở được connection tới target (security group, target chết hẳn).\n\nĐiều quan trọng là phân biệt lỗi do ALB sinh ra với lỗi do target trả về, thay vì nhìn chung một con số 5xx.\n\n3. SCALE THÊM TARGET CHƯA CHẮC GIẢI QUYẾT ĐƯỢC VẤN ĐỀ\nKhông phải lỗi 502 nào cũng có cùng nguyên nhân. Các trường hợp phổ biến:\n\n• Trường hợp 1 – Keep-alive timeout của target ngắn hơn idle timeout của ALB:\n- Dấu hiệu: 502 ngẫu nhiên, target_status_code "-", target vẫn healthy.\n- Cách xử lý: đặt keep-alive timeout của ứng dụng LỚN HƠN idle timeout của ALB. Ví dụ ALB 60s thì app đặt 65s, để ALB luôn là bên đóng connection idle trước.\n  - Node.js: server.keepAliveTimeout = 65000, và headersTimeout lớn hơn keepAliveTimeout.\n  - Nginx: keepalive_timeout 65s;\n  - Gunicorn: --keep-alive 65\n  - Apache: KeepAliveTimeout 65\n\n• Trường hợp 2 – Target bị dừng khi còn request đang xử lý:\n- Dấu hiệu: 502 tập trung vào thời điểm deploy hoặc scale-in.\n- Cách xử lý: cấu hình deregistration delay phù hợp và để ứng dụng xử lý SIGTERM, ngừng nhận request mới nhưng hoàn thành request đang chạy.\n\n• Trường hợp 3 – Response không hợp lệ:\n- Dấu hiệu: 502 ổn định với một số endpoint cụ thể.\n- Cách xử lý: kiểm tra response header quá lớn, response sai định dạng HTTP, hoặc với Lambda target là payload trả về sai format.\n\nLưu ý: tăng idle timeout của ALB lên cao hơn mà không chỉnh phía app sẽ làm vấn đề nặng hơn, vì khoảng chênh lệch giữa hai timeout càng lớn.\n\nVì vậy, đừng scale hay đổi cấu hình ALB trước khi xác định chính xác 502 đến từ đâu.\n\n4. BÀI HỌC VỀ SYSTEM DESIGN\nKhi đặt một load balancer trước ứng dụng, đừng chỉ cấu hình listener và health check.\n\nMỗi tầng trong đường đi của request (client, load balancer, reverse proxy, app server) đều có timeout riêng. Các timeout này phải được thiết kế cùng nhau, theo nguyên tắc tầng phía sau giữ connection lâu hơn tầng phía trước.\n\nĐặc biệt, giá trị mặc định của framework thường được chọn cho trường hợp chạy trực tiếp, không phải chạy sau một load balancer có connection pooling.\n\nMột giá trị timeout mặc định có thể trở thành nguồn lỗi ngẫu nhiên khó debug nhất hệ thống.\n\nVì vậy, khi gặp 502, hãy tách lỗi của ALB và lỗi của target trước khi scale. Đôi khi vấn đề không nằm ở việc hệ thống thiếu tài nguyên, mà nằm ở hai giá trị timeout không khớp nhau.\n\nTài liệu AWS tham khảo:\n• How do I troubleshoot Application Load Balancer HTTP 502 errors?: https://repost.aws/knowledge-center/elb-alb-troubleshoot-502-errors\n• Troubleshoot your Application Load Balancers: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html\n• Access logs for your Application Load Balancer: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html\n• CloudWatch metrics for your Application Load Balancer: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html`,
      contentEn: `A frustrating operational issue behind an Application Load Balancer:\n\nTarget group reports all targets Healthy. CPU and memory metrics look completely fine. Application logs show zero runtime errors. Yet clients intermittently receive random HTTP 502 Bad Gateway responses that defy reproduction.\n\nThe immediate instinct is scaling tasks, adjusting health check thresholds, or opening AWS support tickets. But that is rarely the root cause.\n\nThe real culprit is usually an overlooked default timeout configuration.\n\n1. THE ISSUE LIES IN CONNECTIONS, NOT REQUESTS\nConsider a common architectural setup:\n• Application Load Balancer: Idle timeout: 60s (default)\n• Target – Node.js service on ECS Fargate: http.Server.keepAliveTimeout: 5s (Node.js default)\n\nALB maintains keep-alive connections to targets and reuses them across multiple client requests. From ALB's standpoint, a connection stays valid until idle for 60 seconds.\n\nHowever, on the Node.js side, connections idle for more than 5 seconds are proactively closed by the server.\n\nThe 502 Race Condition Scenario:\n1. A connection between ALB and target sits idle for 6 seconds.\n2. Node.js closes the connection at second 5.\n3. ALB assumes the connection is still alive and forwards a new incoming request on it.\n4. Target responds with TCP FIN/RST, ALB receives no response and returns 502 to the client.\n\nA detail easily missed: health checks continue to pass because health checks open fresh connections. Targets are completely healthy; errors only hit requests unlucky enough to land on a closing socket. That is why errors appear randomly and are more pronounced during low-traffic periods (more idle connections).\n\nThe request never reaches the application layer, which is why application logs show absolutely nothing.\n\n2. DON'T RELY ON GENERIC 5XX METRICS\nWhen encountering 502, rather than merely monitoring the total 5xx error count, separate ALB's two metric groups:\n• HTTPCode_ELB_502_Count: errors generated directly by the ALB itself.\n• HTTPCode_Target_5XX_Count: errors returned by backend targets.\n\nIf ELB_502 spikes while Target_5XX remains near zero, the issue resides in the connection layer between ALB and targets, not in application logic.\n\nNext, enable ALB access logs and inspect the failed requests:\n• elb_status_code: 502\n• target_status_code: "-" (target returned no response)\n• target_processing_time / response_processing_time: -1\n\nCombine this with the TargetConnectionErrorCount metric to eliminate cases where ALB cannot establish connections to targets (security group blocks, dead targets).\n\nThe crucial step is distinguishing errors generated by the ALB from errors returned by the target, rather than viewing a single lumped 5xx number.\n\n3. SCALING MORE TARGETS MAY NOT SOLVE THE PROBLEM\nNot every 502 error shares the same root cause. Three common cases:\n\n• Case 1 – Target keep-alive timeout is shorter than ALB idle timeout:\n- Symptom: Random 502, target_status_code "-", targets stay healthy.\n- Fix: Always configure application keep-alive timeout GREATER than ALB idle timeout. For instance, if ALB is 60s, set app to 65s so ALB is always the side that closes idle connections first.\n  - Node.js: server.keepAliveTimeout = 65000, and headersTimeout greater than keepAliveTimeout.\n  - Nginx: keepalive_timeout 65s;\n  - Gunicorn: --keep-alive 65\n  - Apache: KeepAliveTimeout 65\n\n• Case 2 – Target stopped while in-flight requests are still processing:\n- Symptom: 502 concentrated during deployment or scale-in events.\n- Fix: Configure appropriate deregistration delay and ensure applications handle SIGTERM, rejecting new requests while completing active ones.\n\n• Case 3 – Malformed HTTP response:\n- Symptom: 502 reproducible on specific endpoints.\n- Fix: Check oversized response headers, invalid HTTP framing, or malformed Lambda payload format.\n\nNote: Increasing ALB idle timeout higher without adjusting the application side worsens the problem by widening the timeout mismatch window.\n\nTherefore, do not scale or modify ALB configuration before pinpointing exactly where the 502 originates.\n\n4. SYSTEM DESIGN TAKEAWAY\nWhen placing a load balancer in front of applications, don't merely configure listeners and health checks.\n\nEvery hop along the request path (client, load balancer, reverse proxy, app server) maintains independent timeout settings. These timeouts must be architected in unison, following the fundamental principle: downstream layers must maintain connections longer than upstream layers.\n\nSpecifically, framework default values are chosen for standalone direct execution, not for operating behind a connection-pooling load balancer.\n\nA default framework timeout can easily become the most elusive random error source in the entire system.\n\nTherefore, when encountering 502, decouple ALB errors from target errors before scaling. Often the problem is not a lack of system resources, but two conflicting timeout values.\n\nReference AWS Documentation:\n• How do I troubleshoot Application Load Balancer HTTP 502 errors?: https://repost.aws/knowledge-center/elb-alb-troubleshoot-502-errors\n• Troubleshoot your Application Load Balancers: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html\n• Access logs for your Application Load Balancer: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html\n• CloudWatch metrics for your Application Load Balancer: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html`,
      link: 'https://www.facebook.com/groups/awsstudygroupfcj/permalink/2343670456397913/',
      date: '2025-10-05',
      image: '/images/blogs/03-alb-502-keepalive.png',
    },
  ],

  events: [
    {
      id: 'event-1',
      nameVi: 'Ngày hội Điện toán đám mây và Trí tuệ nhân tạo AWS Hà Nội – Watch Party (TP. Hồ Chí Minh)',
      nameEn: 'AWS Cloud and AI Day Hanoi - Watch Party (Ho Chi Minh City)',
      time: '08:00 - 29/09/2026',
      locationVi: 'Tầng 26, Tòa tháp Tài chính Bitexco (Bitexco Financial Tower), Số 2 Hải Triều, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
      locationEn: '26th Floor, Bitexco Financial Tower, 2 Hai Trieu Street, Ben Nghe Ward, District 1, Ho Chi Minh City',
      roleVi: 'Người tham dự',
      roleEn: 'Attendee',
      speakers: [],
      contentVi: `- Tham dự phiên khai mạc cập nhật các định hướng chiến lược mới nhất của AWS về điện toán đám mây và làn sóng Trí tuệ nhân tạo (Generative AI & Agentic AI) tại khu vực ASEAN và Việt Nam.\n- Theo dõi các phiên kỹ thuật chuyên sâu về:\n  + Ứng dụng Generative AI và Agentic workflows vào quy trình phát triển phần mềm (SDLC) với Amazon Bedrock và trợ lý lập trình Amazon Q Developer.\n  + Hiện đại hóa kiến trúc ứng dụng (Application Modernization): Microservices, Serverless (AWS Lambda, Fargate) và tối ưu hóa hệ cơ sở dữ liệu phân tán.\n  + Xây dựng nền tảng dữ liệu (Data Foundations), Data Lakehouse và các giải pháp phân tích dữ liệu thời gian thực.\n  + Các chuẩn thực hành tốt nhất về bảo mật đám mây, kiến trúc Zero Trust và quản trị chi phí (FinOps).\n- Trao đổi và kết nối cùng các chuyên gia giải pháp AWS (Solutions Architects) và cộng đồng kỹ sư công nghệ tại TP.HCM trong khuôn khổ Watch Party.`,
      contentEn: `- Attended the opening Keynote session updating the latest strategic directions of AWS on cloud computing and Generative AI & Agentic AI wave across ASEAN and Vietnam.\n- Followed in-depth technical breakout sessions covering:\n  + Implementing Generative AI and Agentic workflows into SDLC with Amazon Bedrock and Amazon Q Developer assistant.\n  + Application Modernization: Microservices, Serverless (AWS Lambda, Fargate), and distributed database optimization.\n  + Data Foundations, Data Lakehouse, and real-time data analytics solutions.\n  + Cloud security best practices, Zero Trust architecture, and FinOps cost governance.\n- Networked with AWS Solutions Architects and tech engineers in Ho Chi Minh City within the Watch Party framework.`,
      valueVi: `- Được tiếp cận và bước đầu làm quen với quy trình làm việc cơ bản của AI Agent (Spec -> Context -> Agent Loop -> Verification): Hiểu được tầm quan trọng của việc chuẩn bị đặc tả rõ ràng và cung cấp đủ ngữ cảnh đầu vào cho Agent; ý thức được việc bắt buộc phải kiểm tra đối soát kết quả bằng test case thực tế.\n- Tìm hiểu các khái niệm nền tảng về Agent Hook (What & How) và Steering: Giúp định hướng và giữ cho Agent tập trung vào đúng mục tiêu khi thực hiện tác vụ dài.\n- Tiếp cận kiến thức mới về giao thức Model Context Protocol (MCP Tool): Hiểu sơ bộ về chuẩn kết nối giúp Agent tương tác với công cụ bên ngoài (file, database, API).\n- Giá trị áp dụng vào kỳ thực tập: Giúp bản thân có cái nhìn thực tế hơn về các công nghệ AI mới, hình thành thói quen kiểm chứng (verification) khi dùng AI hỗ trợ viết code.`,
      valueEn: `- Gained early exposure to core AI Agent workflows (Spec -> Context -> Agent Loop -> Verification): understood the importance of rigorous spec definitions, rich context feeding, and mandatory verification with actual test cases.\n- Explored fundamentals of Agent Hooks and Steering mechanisms to keep autonomous agents bounded on long tasks.\n- Gained awareness of the Model Context Protocol (MCP) standard for connecting AI agents to external databases and tools.\n- Applied value: broadened technical vision regarding cutting-edge AI technologies and built rigorous verification discipline when using AI in engineering.`,
      images: [],
    },
    {
      id: 'event-2',
      nameVi: 'Tọa đàm Fireside Chat cùng Tiến sĩ Werner Vogels – Giám đốc Công nghệ (CTO) của Amazon',
      nameEn: 'Fireside Chat with Dr. Werner Vogels – Chief Technology Officer of Amazon',
      time: '10:30 – 12:30 | Thứ Sáu, 02/10/2026',
      locationVi: 'Tầng 26, Tòa tháp Tài chính Bitexco (Bitexco Financial Tower), Số 2 Hải Triều, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh',
      locationEn: '26th Floor, Bitexco Financial Tower, 2 Hai Trieu Street, Ben Nghe Ward, District 1, Ho Chi Minh City',
      roleVi: 'Người tham dự – Thực tập sinh AWS First Cloud AI Journey (FCAJ)',
      roleEn: 'Attendee – AWS First Cloud AI Journey (FCAJ) Intern',
      speakers: ['Dr. Werner Vogels (VP & CTO, Amazon.com)', 'Huỳnh Hoàng Long (Host, AWS Study Group Vietnam)'],
      link: 'https://luma.com/j4y481jz',
      contentVi: `- Tham dự buổi tọa đàm thân mật cùng Tiến sĩ Werner Vogels – Phó Chủ tịch kiêm Giám đốc Công nghệ (CTO) của Amazon.com trong khuôn khổ chuyến công tác tại Việt Nam do AWS Study Group tổ chức (đúc kết bài viết "The Invariable Lessons of Tech and Humanity: Key Takeaways from Amazon CTO Werner Vogels" trên AWS Builder Center).
- Sự cố triệu đô và sự ra đời của công nghệ lõi:
  + Bài học đắt giá từ vụ sập cơ sở dữ liệu thương mại đóng gói thời kỳ đầu tại Amazon, chứng minh rằng ở quy mô lớn, doanh nghiệp bắt buộc phải tự làm chủ và phát triển công nghệ lõi phân tán (tiền đề khai sinh ra Amazon DynamoDB và kiến trúc Serverless).
- 4 Trụ cột Vận hành Xuất sắc:
  + Trụ cột 1: Tiên đề "Everything fails, all the time" – Thiết kế chịu lỗi (Fault-Tolerant), cấu trúc phân vùng tế bào (Cell-based Architecture) và triệt tiêu bán kính ảnh hưởng lỗi (Blast Radius Reduction).
  + Trụ cột 2: Giám sát sâu (Deep Observability) – Hệ thống không thể tối ưu nếu không được đo lường cụ thể từng chỉ số.
  + Trụ cột 3: Văn hóa "You build it, you run it" – Kỹ sư trực tiếp vận hành sản phẩm trên production, gắn kết trách nhiệm kỹ thuật với sự hài lòng của khách hàng (Customer Obsession).
  + Trụ cột 4: Tự động hóa liên tục & Chaos Engineering – Chủ động thử thách độ bền hệ thống để kích hoạt cơ chế tự phục hồi (Self-Healing).
- 7 Nguyên lý "The Frugal Architect": Chi phí là một yêu cầu phi chức năng hàng đầu (Non-Functional Requirement); đo lường chi phí gắn chặt với từng giao dịch nghiệp vụ (Cost-to-Business metrics).
- Chân dung "Nhà phát triển thời Phục hưng":
  + Trong kỷ nguyên AI tự động hóa code boilerplate, người kỹ sư cần vượt lên trên việc gõ phím thông thường để làm chủ tư duy hệ thống (Systems Thinking), hiểu sâu nghiệp vụ kinh doanh và thấm nhuần các nguyên lý nền tảng (First Principles).
- Triết lý "AI là chất xúc tác, Con người là cốt lõi bất biến":
  + AI đóng vai trò đòn bẩy gia tăng tốc độ, nhưng trực giác kiến trúc, phán đoán đạo đức và sự thấu cảm con người mới là giá trị cốt lõi trường tồn của công nghệ.
- Phiên hỏi đáp trực tiếp và giao lưu kết nối cùng Dr. Werner Vogels và cộng đồng AWS Builders tại TP.HCM.`,
      contentEn: `- Attended the exclusive Fireside Chat session with Dr. Werner Vogels, Vice President and Chief Technology Officer of Amazon.com, organized by AWS Study Group during his visit to Vietnam (based on "The Invariable Lessons of Tech and Humanity: Key Takeaways from Amazon CTO Werner Vogels" on AWS Builder Center).
- A Multi-Million-Dollar Outage & Genesis of Homegrown Core Tech:
  + Hard-learned lessons from Amazon's early commercial off-the-shelf database failures, proving that hyper-scale operations demand building proprietary distributed core infrastructure (the catalyst that birthed Amazon DynamoDB and Serverless).
- Four Pillars of Operational Excellence:
  + Pillar 1: "Everything fails, all the time" – Fault-tolerant design, Cell-based architecture, and proactive Blast Radius Containment.
  + Pillar 2: Deep Observability – Systems cannot be optimized without granular metric instrumentation.
  + Pillar 3: "You build it, you run it" – Engineering teams operate their own production code, embodying relentless Customer Obsession.
  + Pillar 4: Continuous Automation & Chaos Engineering – Proactively testing system resilience to enforce automated self-healing mechanisms.
- The 7 Core Laws of "The Frugal Architect": Treating cost as a first-class non-functional requirement tied directly to business transaction metrics.
- The Anatomy of a "Renaissance Developer":
  + As Generative AI automates boilerplate programming, builders must evolve into modern polymaths mastering Systems Thinking, business empathy, and First-Principles fundamentals.
- "AI as a Catalyst, Humans as the Immutable Core":
  + AI acts as a productivity amplifier, while architectural intuition, ethical judgment, and human empathy remain the irreplaceable core of enduring technology.
- Interactive Q&A session and technical networking with Dr. Werner Vogels and the AWS Builder community in Ho Chi Minh City.`,
      valueVi: `- Nâng tầm tư duy hệ thống ở quy mô hành tinh: Hiểu sâu sắc bài học đắt giá từ vụ sự cố triệu đô của Amazon, từ bỏ ảo tưởng về phần mềm đóng gói sẵn hoàn hảo, xây dựng tư duy phân rã dịch vụ và tự phục hồi (Self-Healing & Blast Radius Reduction).
- Định hình tư duy "Renaissance Developer": Ý thức rõ ràng rằng trong kỷ nguyên GenAI, giá trị của kỹ sư không đo bằng số dòng code gõ ra mà nằm ở tư duy kiến trúc hệ thống (Systems Thinking), năng lực giải quyết vấn đề thực tế và khả năng làm chủ các nguyên lý gốc (First Principles).
- Thấm nhuần triết lý The Frugal Architect & FinOps: Xem chi phí là yêu cầu phi chức năng tối quan trọng; chủ động tối ưu đường đi của dữ liệu và chi phí trên từng giao dịch người dùng ngay trong các bài lab thực tập.
- Ứng dụng thực chiến vào kỳ thực tập FCAJ:
  + Vận dụng 4 trụ cột vận hành xuất sắc vào bài thực hành Workshop RDS Multi-AZ và kịch bản diễn tập sự cố tự hồi phục.
  + Đưa tư duy kiến trúc tiết kiệm và bảo vệ blast radius vào bài Đề xuất kỹ thuật một cách chặt chẽ và chuyên nghiệp.`,
      valueEn: `- Planet-Scale Systems Thinking: Internalized the multi-million-dollar outage lesson from Amazon's genesis, abandoning illusions of perfect off-the-shelf software to architect modular, self-healing systems with strict blast radius containment.
- Cultivated the "Renaissance Developer" Mindset: Recognized that in the GenAI era, engineering value is not measured by lines of boilerplate code, but by Systems Thinking, domain problem-solving, and First-Principles mastery.
- Mastered The Frugal Architect & FinOps Discipline: Treated cost as a premier non-functional metric; proactively optimized data paths and unit transaction economics throughout the internship labs.
- Direct Application to FCAJ Deliverables:
  + Applied the Four Pillars of Operational Excellence to the RDS Multi-AZ hands-on workshop and automated recovery drills.
  + Integrated cost-conscious architectural trade-offs and blast radius defense into the Capstone Proposal.`,
      images: [],
    },
  ],

  workshop: {
    titleVi: 'Xây dựng Nền tảng Thương mại Điện tử Dinh dưỡng Minh bạch trên AWS',
    titleEn: 'Building a Transparent Nutrition E-Commerce Platform on AWS',
    liveUrl: 'https://ddn09pubqlwme.cloudfront.net/',
    previewImage: '/images/workshop/nutrition-platform-live.jpg',
    demoVideoUrl: 'https://youtu.be/_yt_s3DTMr0',
    overviewVi: `Workshop kỹ thuật chuyên sâu hướng dẫn triển khai nền tảng E-Commerce Dinh dưỡng Cá nhân hóa trên AWS từ hạ tầng Terraform IaC, React SPA, Spring Boot 4 / Java 21, RDS PostgreSQL Multi-AZ đến tích hợp AI Amazon Bedrock (Nova 2 Lite) và Bedrock Guardrails. Môi trường dev vận hành tại Singapore (ap-southeast-1), inference Bedrock tại Tokyo (ap-northeast-1). Bao gồm đầy đủ kịch bản kiểm thử API, diễn tập chuyển vùng Multi-AZ failover (20–45s phục hồi tự động), 7 cảnh báo CloudWatch, bảo mật WAF và bảng dự toán chi phí FinOps chi tiết.`,
    overviewEn: `Comprehensive technical hands-on workshop guiding the deployment of a Personalized Nutrition E-Commerce Platform on AWS using Terraform IaC, React SPA, Spring Boot 4 / Java 21, Multi-AZ RDS PostgreSQL, and Amazon Bedrock (Nova 2 Lite) with Bedrock Guardrails. Development environment hosted in Singapore (ap-southeast-1) with Bedrock inference in Tokyo (ap-northeast-1). Features full API test suites, Multi-AZ failover drills (20–45s automatic recovery), 7 CloudWatch metric alarms, AWS WAF security, and granular FinOps cost optimization breakdown.`,
    steps: workshopSteps as WorkshopStep[],
  },

  selfEvaluation: {
    introVi: `Trong suốt thời gian thực tập tại Amazon Web Services Viet Nam từ 12/08/2025 đến 12/11/2025, em đã có cơ hội học hỏi, rèn luyện và áp dụng kiến thức đã được trang bị tại trường vào môi trường làm việc thực tế. Em đã tham gia triển khai các giải pháp Cloud Architecture, DevOps pipeline và hoàn thành đầy đủ các bài lab/workshop, qua đó cải thiện rõ rệt kỹ năng chuyên môn và tác phong làm việc chuyên nghiệp.`,
    introEn: `During my internship at Amazon Web Services Viet Nam from 12/08/2025 to 12/11/2025, I had the opportunity to learn, practice, and apply university knowledge to a real-world enterprise environment. I participated in Cloud Architecture deployments, DevOps pipelines, and completed hands-on workshops, significantly improving both technical capabilities and professional workplace habits.`,
    criteria: [
      {
        stt: 1,
        criteriaVi: 'Kiến thức và kỹ năng chuyên môn',
        criteriaEn: 'Professional Knowledge & Skills',
        descVi: 'Hiểu biết về dịch vụ AWS, áp dụng kiến thức vào thực tế, kỹ năng sử dụng CLI/Console, chất lượng bài nộp',
        descEn: 'Understanding AWS services, practical application, proficiency with CLI/Console, deliverable quality',
        rating: 'good' as const,
      },
      {
        stt: 2,
        criteriaVi: 'Khả năng học hỏi',
        criteriaEn: 'Learning Ability',
        descVi: 'Tiếp thu kiến thức mới nhanh chóng, chủ động nghiên cứu tài liệu kỹ thuật tiếng Anh',
        descEn: 'Quick uptake of new technologies, self-study with English technical documentation',
        rating: 'good' as const,
      },
      {
        stt: 3,
        criteriaVi: 'Chủ động',
        criteriaEn: 'Proactiveness',
        descVi: 'Tự tìm hiểu giải pháp, chủ động giải quyết sự cố phát sinh mà không chờ đợi chỉ dẫn',
        descEn: 'Self-initiated problem solving, troubleshooting without waiting for direct instructions',
        rating: 'good' as const,
      },
      {
        stt: 4,
        criteriaVi: 'Tinh thần trách nhiệm',
        criteriaEn: 'Sense of Responsibility',
        descVi: 'Hoàn thành công việc đúng hạn, đảm bảo chất lượng, bảo mật tài khoản AWS',
        descEn: 'Timely completion of tasks, quality assurance, AWS credential security compliance',
        rating: 'good' as const,
      },
      {
        stt: 5,
        criteriaVi: 'Kỷ luật',
        criteriaEn: 'Discipline',
        descVi: 'Tuân thủ giờ giấc, nội quy, ghi chép nhật ký công việc đều đặn không ngắt quãng',
        descEn: 'Adherence to schedule, guidelines, consistent daily worklog tracking without gaps',
        rating: 'fair' as const,
      },
      {
        stt: 6,
        criteriaVi: 'Tính cầu tiến',
        criteriaEn: 'Continuous Improvement',
        descVi: 'Sẵn sàng lắng nghe feedback từ mentor và các bạn cùng nhóm để hoàn thiện bản thân',
        descEn: 'Openness to mentor and peer feedback, actively striving for self-improvement',
        rating: 'good' as const,
      },
      {
        stt: 7,
        criteriaVi: 'Giao tiếp',
        criteriaEn: 'Communication',
        descVi: 'Trình bày ý tưởng kỹ thuật, viết báo cáo markdown mạch lạc, đặt câu hỏi đúng trọng tâm',
        descEn: 'Articulating technical ideas clearly, structured markdown reporting, asking targeted questions',
        rating: 'fair' as const,
      },
      {
        stt: 8,
        criteriaVi: 'Hợp tác nhóm',
        criteriaEn: 'Teamwork',
        descVi: 'Phối hợp hiệu quả với các thành viên trong FCAJ, chia sẻ tài liệu và giải đáp thắc mắc',
        descEn: 'Effective collaboration with FCAJ peers, knowledge sharing and peer assistance',
        rating: 'good' as const,
      },
      {
        stt: 9,
        criteriaVi: 'Ứng xử chuyên nghiệp',
        criteriaEn: 'Professional Conduct',
        descVi: 'Tôn trọng mentor, đồng nghiệp, đối tác và tác phong làm việc chuẩn mực',
        descEn: 'Respect towards mentors, colleagues, partners, upholding corporate conduct standards',
        rating: 'good' as const,
      },
      {
        stt: 10,
        criteriaVi: 'Tư duy giải quyết vấn đề',
        criteriaEn: 'Problem Solving & Critical Thinking',
        descVi: 'Phân tích nguyên nhân gốc rễ (Root Cause Analysis), đề xuất nhiều phương án xử lý',
        descEn: 'Root cause analysis, proposing multi-angle solutions for cloud infrastructure issues',
        rating: 'fair' as const,
      },
      {
        stt: 11,
        criteriaVi: 'Đóng góp vào dự án / tổ chức',
        criteriaEn: 'Contribution to Program/Projects',
        descVi: 'Hoàn thành bài proposal chất lượng, chia sẻ bài viết lên cộng đồng AWS Study Group',
        descEn: 'High-quality proposal deliverable, actively contributing blogs to AWS Study Group community',
        rating: 'good' as const,
      },
      {
        stt: 12,
        criteriaVi: 'Tổng thể quá trình thực tập',
        criteriaEn: 'Overall Internship Performance',
        descVi: 'Đánh giá chung về toàn bộ năng lực và thái độ trong suốt 12 tuần thực tập',
        descEn: 'Comprehensive evaluation of competence, dedication, and growth over 12 weeks',
        rating: 'good' as const,
      },
    ] as SelfEvaluationItem[],
    improvementsVi: [
      'Nâng cao kỷ luật bản thân hơn nữa trong việc tuân thủ timeline và bàn giao báo cáo sớm hơn hạn chót.',
      'Rèn luyện thêm kỹ năng giao tiếp và thuyết trình kỹ thuật trước đám đông một cách tự tin và cô đọng.',
      'Đào sâu hơn vào kiến thức chuyên sâu về bảo mật mạng nâng cao (Network Security, Transit Gateway, WAF) trên AWS.',
    ],
    improvementsEn: [
      'Further enhance personal discipline regarding milestone timelines and submitting deliverables ahead of deadlines.',
      'Refine public speaking and technical presentation skills to deliver more concise and confident demos.',
      'Deepen expertise in advanced AWS cloud network security (Transit Gateway, Network Firewall, WAF).',
    ],
  },

  feedback: {
    workingEnvVi: 'Môi trường làm việc rất thân thiện, cởi mở và tràn đầy cảm hứng học hỏi. Các thành viên trong FCAJ luôn sẵn sàng hỗ trợ khi gặp khó khăn, kể cả ngoài giờ làm việc. Văn phòng hiện đại, tạo điều kiện tập trung tối đa.',
    workingEnvEn: 'The working environment is exceptionally friendly, open, and inspiring. FCAJ team members are always willing to support whenever challenges arise, even outside office hours. Modern facilities that foster deep focus.',
    mentorSupportVi: 'Mentor hướng dẫn rất tận tâm, giải thích sâu sắc bản chất vấn đề thay vì chỉ đưa ra đáp án, khuyến khích tư duy phản biện và tự giải quyết bài toán kỹ thuật.',
    mentorSupportEn: 'Mentors are highly dedicated, explaining root principles rather than just giving answers, encouraging critical thinking and autonomous problem solving.',
    suitabilityVi: 'Các nhiệm vụ và bài thực hành bám rất sát chuyên ngành Công nghệ thông tin và Cloud Computing, giúp lấp đầy khoảng cách giữa lý thuyết giảng đường và kiến trúc thực tế của doanh nghiệp.',
    suitabilityEn: 'Tasks and hands-on workshops align tightly with Computer Science and Cloud Computing curricula, bridging the gap between university theory and enterprise real-world architecture.',
    skillGrowthVi: 'Được trang bị kiến thức thực chiến toàn diện: từ kiến trúc Cloud AWS, viết tài liệu kỹ thuật chuẩn quốc tế, làm việc nhóm đến tư duy bảo mật Cloud Security.',
    skillGrowthEn: 'Equipped with comprehensive practical skills: AWS cloud architecture, international-standard technical documentation, teamwork, and cloud security mindset.',
    cultureVi: 'Văn hóa công ty tôn trọng sự khác biệt, đề cao tinh thần chia sẻ vì cộng đồng (Customer Obsession, Learn and Be Curious).',
    cultureEn: 'Company culture deeply values diversity and community sharing, firmly embodying Amazon Leadership Principles (Customer Obsession, Learn and Be Curious).',
    benefitsVi: 'Chương trình tài trợ tài khoản AWS thực hành với đầy đủ quyền hạn và hỗ trợ chi phí, được thực tập tại văn phòng hiện đại, tổ chức các buổi hội thảo công nghệ giá trị cao.',
    benefitsEn: 'Generous AWS practice credit subsidies, internship in a modern office environment, comprehensive lab access, and high-value internal technology training workshops.',
    mostSatisfiedVi: 'Được trực tiếp thiết kế kiến trúc thực tế và hoàn thành bài lab VPC Endpoint kết nối Hybrid Cloud an toàn.',
    mostSatisfiedEn: 'Hands-on experience designing real-world architectures and completing the hybrid cloud secure VPC Endpoint lab.',
    needImprovementVi: 'Tư duy kiến trúc hệ thống chuẩn AWS Well-Architected: chú trọng độ tin cậy Multi-AZ, bảo mật nhiều lớp và tối ưu hóa chi phí FinOps thay vì chỉ dừng lại ở việc chạy được ứng dụng.',
    needImprovementEn: 'Embracing the AWS Well-Architected Framework mindset: prioritizing Multi-AZ reliability, multi-layered security, and FinOps cost optimization over simply getting code to run.',
    recommendVi: 'Chắc chắn 100% sẽ giới thiệu cho các bạn khóa dưới vì đây là cơ hội thực tập tuyệt vời nhất để tiếp cận công nghệ đám mây chuẩn AWS.',
    recommendEn: 'Definitely 100% recommend to junior students as this is the best internship program to master enterprise cloud technologies.',
    suggestionsVi: 'Em rất hy vọng chương trình FCAJ sẽ tiếp tục phát huy và nhân rộng mô hình đào tạo bám sát thực chiến dự án như hiện nay. Những bài thực hành chuyên sâu về thiết kế Multi-AZ, phân quyền IAM ít đặc quyền nhất, tự động hóa hạ tầng bằng Terraform và tích hợp Generative AI (Bedrock Guardrails) thực sự mang lại trải nghiệm quý báu mà môi trường đại học khó có được.\n\nĐối với các khóa thực tập sinh kế tiếp, em xin đề xuất chương trình có thể bổ sung thêm các buổi diễn tập sự cố giả lập (Chaos Engineering / Failover drills) và chia sẻ kinh nghiệm xử lý lỗi thực tế (Troubleshooting runbook) giữa các nhóm. Điều này sẽ giúp các bạn sinh viên rèn luyện phản xạ gỡ lỗi, hiểu sâu hơn về tính sẵn sàng cao (High Availability) cũng như tư duy tối ưu chi phí vận hành (FinOps) ngay từ giai đoạn thiết kế.\n\nVề phía bản thân, em mong muốn có cơ hội tiếp tục gắn bó với FCAJ trong vai trò cộng tác viên hoặc hỗ trợ kỹ thuật cho các bạn khóa sau, đồng thời sẽ sớm hiện thực hóa mục tiêu chinh phục chứng chỉ AWS Certified Solutions Architect để đóng góp tích cực hơn cho cộng đồng Cloud Việt Nam.',
    suggestionsEn: 'I genuinely hope the FCAJ program will continue to maintain and scale its practical, project-driven learning model. The hands-on deep-dives into Multi-AZ architecture, least-privilege IAM policies, Terraform infrastructure automation, and Generative AI integration (Bedrock Guardrails) provided invaluable real-world engineering experience that academic settings rarely offer.\n\nFor future intern cohorts, I suggest incorporating guided architectural failure drills (Chaos Engineering and failover drills) alongside practical troubleshooting runbook sessions. This would further sharpen students\' debugging agility, foster a deeper understanding of High Availability in production environments, and instill a disciplined FinOps cost-optimization mindset from day one.\n\nPersonally, I hope to continue contributing to FCAJ as an alumnus mentor or community contributor, while actively pursuing my AWS Certified Solutions Architect certification to share knowledge and foster the growing AWS cloud community in Vietnam.',
  },
}

const mergeEventsPreservingImages = (
  targetEvents: EventItem[],
  existingEvents?: any[]
): EventItem[] => {
  if (!existingEvents || !Array.isArray(existingEvents)) return targetEvents
  const merged = targetEvents.map((tEv, idx) => {
    const existing = existingEvents[idx] || existingEvents.find((e: any) => e?.id === tEv.id)
    const userImages =
      existing?.images && Array.isArray(existing.images) && existing.images.length > 0
        ? existing.images
        : (tEv.images || [])
    return {
      ...tEv,
      images: userImages,
    }
  })
  if (existingEvents.length > targetEvents.length) {
    const extraEvents = existingEvents.slice(targetEvents.length)
    return [...merged, ...extraEvents]
  }
  return merged
}

export const useFcajReportStore = create<FcajReportState>()(
  persist(
    (set) => ({
      ...defaultState,

      updateProposal: (data) =>
        set((state) => ({ proposal: { ...state.proposal, ...data } })),

      updateBlog: (id, data) =>
        set((state) => ({
          blogs: state.blogs.map((b) => (b.id === id ? { ...b, ...data } : b)),
        })),

      addBlog: (blog) =>
        set((state) => ({ blogs: [...state.blogs, blog] })),

      deleteBlog: (id) =>
        set((state) => ({ blogs: state.blogs.filter((b) => b.id !== id) })),

      updateEvent: (id, data) =>
        set((state) => ({
          events: state.events.map((e) => (e.id === id ? { ...e, ...data } : e)),
        })),

      addEvent: (event) =>
        set((state) => ({ events: [...state.events, event] })),

      deleteEvent: (id) =>
        set((state) => ({ events: state.events.filter((e) => e.id !== id) })),

      updateWorkshop: (data) =>
        set((state) => ({ workshop: { ...state.workshop, ...data } })),

      updateWorkshopStep: (stepId, data) =>
        set((state) => ({
          workshop: {
            ...state.workshop,
            steps: state.workshop.steps.map((s) =>
              s.id === stepId ? { ...s, ...data } : s
            ),
          },
        })),

      updateSelfEvaluationCriterion: (stt, rating) =>
        set((state) => ({
          selfEvaluation: {
            ...state.selfEvaluation,
            criteria: state.selfEvaluation.criteria.map((c) =>
              c.stt === stt ? { ...c, rating } : c
            ),
          },
        })),

      updateSelfEvaluationIntro: (introVi, introEn) =>
        set((state) => ({
          selfEvaluation: {
            ...state.selfEvaluation,
            introVi,
            introEn,
          },
        })),

      updateImprovements: (improvementsVi, improvementsEn) =>
        set((state) => ({
          selfEvaluation: {
            ...state.selfEvaluation,
            improvementsVi,
            improvementsEn,
          },
        })),

      updateFeedback: (data) =>
        set((state) => ({ feedback: { ...state.feedback, ...data } })),

      resetToTemplate: () =>
        set((current) => ({
          ...defaultState,
          events: mergeEventsPreservingImages(defaultState.events, current.events),
        })),
    }),
    {
      name: 'fcaj_report_custom_data_v2',
      version: 27,
      migrate: (persistedState: any, version: number) => {
        const state = { ...(persistedState as object) } as any
        if (version < 2 || !state.proposal || state.proposal?.titleVi?.includes('IoT Weather Platform')) {
          state.proposal = { ...defaultState.proposal }
        }
        if (
          version < 15 ||
          !state.workshop ||
          (state.workshop?.steps && state.workshop.steps.length < 8) ||
          !state.workshop?.steps?.[0]?.contentVi?.includes(':::figure') ||
          !state.workshop?.steps?.[0]?.images ||
          state.workshop?.steps?.[0]?.contentVi?.includes('\\`')
        ) {
          state.workshop = { ...defaultState.workshop }
        }
        if (version < 25 || !state.workshop?.liveUrl) {
          if (state.workshop) {
            state.workshop.liveUrl = 'https://ddn09pubqlwme.cloudfront.net/'
            state.workshop.previewImage = '/images/workshop/nutrition-platform-live.jpg'
          }
        }
        if (version < 26 || !state.workshop?.demoVideoUrl) {
          if (state.workshop) {
            state.workshop.demoVideoUrl = 'https://youtu.be/_yt_s3DTMr0'
          }
        }
        if (
          version < 22 ||
          !state.blogs ||
          state.blogs.length < 3 ||
          !state.blogs.some((b: any) => b.titleVi?.includes('SQS')) ||
          !state.blogs[0]?.contentEn?.includes('Typical dashboard pattern') ||
          !state.blogs[1]?.contentEn?.includes('Typical query results from Flow Logs') ||
          !state.blogs[2]?.contentEn?.includes('TargetConnectionErrorCount')
        ) {
          state.blogs = [...defaultState.blogs]
        }
        if (
          version < 14 ||
          !state.events ||
          state.events.length < 2 ||
          !state.events.some((e: any) => e.contentVi?.includes('Phục hưng') || e.contentVi?.includes('Werner') || e.contentEn?.includes('Renaissance'))
        ) {
          state.events = mergeEventsPreservingImages(defaultState.events, state.events)
        }
        if (
          version < 16 ||
          !state.feedback?.benefitsVi?.includes('văn phòng hiện đại')
        ) {
          state.feedback = {
            ...(state.feedback || {}),
            benefitsVi: defaultState.feedback.benefitsVi,
            benefitsEn: defaultState.feedback.benefitsEn,
          }
        }
        if (
          version < 17 ||
          state.feedback?.needImprovementVi?.includes('live code review')
        ) {
          state.feedback = {
            ...(state.feedback || {}),
            needImprovementVi: defaultState.feedback.needImprovementVi,
            needImprovementEn: defaultState.feedback.needImprovementEn,
          }
        }
        if (
          version < 18 ||
          state.feedback?.suggestionsVi?.includes('kết nối cựu thực tập sinh')
        ) {
          state.feedback = {
            ...(state.feedback || {}),
            suggestionsVi: defaultState.feedback.suggestionsVi,
            suggestionsEn: defaultState.feedback.suggestionsEn,
          }
        }
        if (
          version < 27 ||
          !state.selfEvaluation ||
          !Array.isArray(state.selfEvaluation?.criteria) ||
          state.selfEvaluation.criteria.length < 12 ||
          state.selfEvaluation?.introVi?.includes('tôi đã có cơ hội') ||
          state.selfEvaluation?.introVi?.includes('Tôi đã tham gia')
        ) {
          state.selfEvaluation = {
            ...defaultState.selfEvaluation,
            ...(state.selfEvaluation || {}),
            criteria: Array.isArray(state.selfEvaluation?.criteria) && state.selfEvaluation.criteria.length >= 12
              ? state.selfEvaluation.criteria
              : [...defaultState.selfEvaluation.criteria],
            improvementsVi: Array.isArray(state.selfEvaluation?.improvementsVi)
              ? state.selfEvaluation.improvementsVi
              : [...defaultState.selfEvaluation.improvementsVi],
            improvementsEn: Array.isArray(state.selfEvaluation?.improvementsEn)
              ? state.selfEvaluation.improvementsEn
              : [...defaultState.selfEvaluation.improvementsEn],
          }
        }
        return state
      },
      onRehydrateStorage: () => (state) => {
        if (state) {
          if (!state.proposal || state.proposal?.titleVi?.includes('IoT Weather Platform')) {
            state.proposal = { ...defaultState.proposal }
          }
          if (
            !state.workshop ||
            (state.workshop?.steps && state.workshop.steps.length < 8) ||
            !state.workshop?.steps?.[0]?.contentVi?.includes(':::figure') ||
            !state.workshop?.steps?.[0]?.images ||
            state.workshop?.steps?.[0]?.contentVi?.includes('\\`')
          ) {
            state.workshop = { ...defaultState.workshop }
          }
          if (state.workshop && (!state.workshop.liveUrl || !state.workshop.previewImage || !state.workshop.demoVideoUrl)) {
            state.workshop = {
              ...state.workshop,
              liveUrl: state.workshop.liveUrl || 'https://ddn09pubqlwme.cloudfront.net/',
              previewImage: state.workshop.previewImage || '/images/workshop/nutrition-platform-live.jpg',
              demoVideoUrl: state.workshop.demoVideoUrl || 'https://youtu.be/_yt_s3DTMr0',
            }
          }
          if (
            !state.blogs ||
            state.blogs.length < 3 ||
            !state.blogs.some((b: any) => b.titleVi?.includes('SQS'))
          ) {
            state.blogs = [...defaultState.blogs]
          }
          if (
            !state.events ||
            state.events.length < 2 ||
            !state.events.some((e: any) => e.contentVi?.includes('Phục hưng') || e.contentVi?.includes('Werner') || e.contentEn?.includes('Renaissance'))
          ) {
            state.events = mergeEventsPreservingImages(defaultState.events, state.events)
          }
          if (!state.feedback || !state.feedback.benefitsVi?.includes('văn phòng hiện đại')) {
            state.feedback = {
              ...(state.feedback || {}),
              benefitsVi: defaultState.feedback.benefitsVi,
              benefitsEn: defaultState.feedback.benefitsEn,
            }
          }
          if (!state.feedback || state.feedback?.needImprovementVi?.includes('live code review')) {
            state.feedback = {
              ...(state.feedback || {}),
              needImprovementVi: defaultState.feedback.needImprovementVi,
              needImprovementEn: defaultState.feedback.needImprovementEn,
            }
          }
          if (!state.feedback || state.feedback?.suggestionsVi?.includes('kết nối cựu thực tập sinh')) {
            state.feedback = {
              ...(state.feedback || {}),
              suggestionsVi: defaultState.feedback.suggestionsVi,
              suggestionsEn: defaultState.feedback.suggestionsEn,
            }
          }
          if (
            !state.selfEvaluation ||
            !Array.isArray(state.selfEvaluation?.criteria) ||
            state.selfEvaluation.criteria.length < 12 ||
            state.selfEvaluation?.introVi?.includes('tôi đã có cơ hội') ||
            state.selfEvaluation?.introVi?.includes('Tôi đã tham gia')
          ) {
            state.selfEvaluation = {
              ...defaultState.selfEvaluation,
              ...(state.selfEvaluation || {}),
              criteria: Array.isArray(state.selfEvaluation?.criteria) && state.selfEvaluation.criteria.length >= 12
                ? state.selfEvaluation.criteria
                : [...defaultState.selfEvaluation.criteria],
              improvementsVi: Array.isArray(state.selfEvaluation?.improvementsVi)
                ? state.selfEvaluation.improvementsVi
                : [...defaultState.selfEvaluation.improvementsVi],
              improvementsEn: Array.isArray(state.selfEvaluation?.improvementsEn)
                ? state.selfEvaluation.improvementsEn
                : [...defaultState.selfEvaluation.improvementsEn],
            }
          }
          if (
            state.workshop?.steps &&
            state.workshop.steps.some(s => s.titleVi?.includes('(Overview & Multi-AZ Architecture)'))
          ) {
            state.workshop.steps = defaultState.workshop.steps
          }
        }
      },
    }
  )
)
