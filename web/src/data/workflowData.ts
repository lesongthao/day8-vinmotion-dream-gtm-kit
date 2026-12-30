export interface WorkflowCatalogItem {
  id: string;
  badge: string;
  title: string;
  filename: string;
  publicPath: string;
  nodeCount: number;
  edgeCount: number;
  estimatedCredits: string;
  purpose: string;
  keySafeguards: string[];
}

export interface StarterPackItem {
  id: string;
  filename: string;
  publicPath: string;
  category: string;
  solvesGap: string;
  summary: string;
  formatLabel: string;
}

export interface LiveProofItem {
  id: string;
  badge: string;
  stepCountLabel: string;
  title: string;
  workflowId: string;
  statusLabel: string;
  imagePath: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export const WORKFLOW_CATALOG: WorkflowCatalogItem[] = [
  {
    id: "vertical-pitch",
    badge: "Workflow 01 (12 nodes)",
    title: "Bộ chào hàng 4 ngành B2B cho Motion 2 (Kèm cổng Tiền kiểm 0 cr)",
    filename: "vinmotion_vertical_pitch_workflow.json",
    publicPath: "workflows/vinmotion_vertical_pitch_workflow.json",
    nodeCount: 12,
    edgeCount: 10,
    estimatedCredits: "~5.777 cr / trọn bộ 4 ngành (~1.444 cr/ngành)",
    purpose:
      "Chuyển 1 bộ ảnh studio khóa cứng thành 4 bộ tài sản thương mại (Nhà máy, Khách sạn, Teleop VN-US, Tuần tra đêm) với nhánh else tự sửa lỗi thông số và hàng đợi Kỹ sư R&D ký duyệt.",
    keySafeguards: [
      "Cổng if dùng op=equals, value=PASS, tách rõ port=then và port=else",
      "Vòng lặp foreach 4 ngành dùng parentId và @step:item",
      "Khóa đồng nhất 16:9 -> 16:9 cho Veo 3.1 Lite 4s (count=1)",
      "Node speech tách sạch prompt thoại và instructions điều giọng",
    ],
  },
  {
    id: "ces-2027-rapid",
    badge: "Workflow 02 (10 nodes)",
    title: "Tác chiến nhanh CES 2027 Booth #4901 x Qualcomm (LED + Social + 4 ngôn ngữ)",
    filename: "vinmotion_ces2027_rapid_workflow.json",
    publicPath: "workflows/vinmotion_ces2027_rapid_workflow.json",
    nodeCount: 10,
    edgeCount: 11,
    estimatedCredits: "~716 cr / trọn bộ LED 16:9 + Social 9:16 + 4 audio",
    purpose:
      "Đóng gói khẩn cấp trước ngày khai mạc CES 2027 (6 đến 9/01/2027): kiểm duyệt tên chip Qualcomm Dragonwing IQ9/IQ10, xuất LED 16:9, Social 9:16, thuyết minh EN/VI/JA/DE và tuyến xuất Zernio, Drive, Canva.",
    keySafeguards: [
      "Cổng kiểm toán đồng thương hiệu Qualcomm chặn lỗi viết nhầm Snapdragon",
      "Vòng lặp foreach 4 ngôn ngữ EN, VI, JA, DE trên Eleven v4 không lặp lỗi",
      "Ghi rõ tuyến xuất thực tế Zernio / Drive / Canva (do Dream chưa có LinkedIn gốc)",
    ],
  },
  {
    id: "ieee-paper-social",
    badge: "Workflow 03 (9 nodes)",
    title: "Paper-to-Pipeline: 5 bài báo IEEE Humanoids 2026 & log 3S sang Reel tuần",
    filename: "vinmotion_ieee_paper_to_social_workflow.json",
    publicPath: "workflows/vinmotion_ieee_paper_to_social_workflow.json",
    nodeCount: 9,
    edgeCount: 8,
    estimatedCredits: "~1.444 cr / reel hàng tuần (Retention Engine)",
    purpose:
      "Động cơ giữ chân người dùng hàng tuần sau Pilot: biến 5 bài báo IEEE Humanoids 2026 (gồm thuật toán SAVIOR) và telemetry 3S thành chuỗi video 9:16 cho lãnh đạo doanh nghiệp.",
    keySafeguards: [
      "Cổng kiểm chứng khoa học 0 cr chặn mọi con số % ngoài log 3S thật",
      "Khóa đồng nhất khung dọc 9:16 -> 9:16 chống lỗi letterbox Veo 3.1 Lite",
      "Giới hạn node text <= 8.000 ký tự tránh sự cố tràn 50.000 ký tự Zod",
    ],
  },
];

export const STARTER_PACK_ITEMS: StarterPackItem[] = [
  {
    id: "skill-md",
    filename: "SKILL.md",
    publicPath: "starter-pack/SKILL.md",
    category: "Playbook nạp lũy tiến",
    solvesGap: "Giải quyết nút thắt Ghi nhớ cá nhân 3/30 không chia sẻ theo thương hiệu",
    summary: "Bản điều hướng thông minh cho agent Vita Dream: chỉ đọc đúng Truth Sheet cần dùng, cài 6 cổng bảo vệ 0 credit và tuyến xuất kênh thực tế.",
    formatLabel: "Markdown",
  },
  {
    id: "motion2-truth",
    filename: "motion2_truth_sheet.md",
    publicPath: "starter-pack/motion2_truth_sheet.md",
    category: "Bảng thông số khóa cứng (25 dòng)",
    solvesGap: "Triệt tiêu tình trạng AI bịa tải trọng, nhầm bậc tự do và sai tên chip",
    summary: "Đầy đủ 25 thông số xác thực của Motion 2: 1.632 x 489 x 253 mm, gập 85 x 49 x 47 cm, 63 kg, 29 DoF, 330 Nm, 12 rad/s, 5/15 kg, thay pin <60s, Dragonwing IQ9/IQ10.",
    formatLabel: "Markdown",
  },
  {
    id: "minimotion-truth",
    filename: "minimotion_truth_sheet.md",
    publicPath: "starter-pack/minimotion_truth_sheet.md",
    category: "Bảng thông số MiniMotion",
    solvesGap: "Tách bạch hoàn toàn MiniMotion khỏi Motion 2 và tránh vẽ như đồ chơi",
    summary: "Khóa thông số MiniMotion: cao 130 cm, nặng 38 kg, 24 DoF, tốc độ 3 đến 4 km/h, pin ~2 giờ phục vụ STEM và phòng lab đại học.",
    formatLabel: "Markdown",
  },
  {
    id: "brand-guidelines",
    filename: "vinmotion_brand_guidelines.md",
    publicPath: "starter-pack/vinmotion_brand_guidelines.md",
    category: "Quy chuẩn truyền thông Physical AI",
    solvesGap: "Đáp ứng yêu cầu kiểm duyệt gắt gao của R&D, Pháp chế và Qualcomm",
    summary: "Quy tắc Tách 2 lớp Niềm tin, bắt buộc nhãn AI Concept Visualization, danh sách cụm từ cấm và quy chuẩn đồng thương hiệu Booth #4901.",
    formatLabel: "Markdown",
  },
  {
    id: "assets-manifest",
    filename: "vinmotion_assets_manifest.json",
    publicPath: "starter-pack/vinmotion_assets_manifest.json",
    category: "Kho tài sản nạp sẵn (brand/assets.json)",
    solvesGap: "Khắc phục lỗi Sandbox khởi tạo rỗng {} và lỗi 13/15 UUID logo không khớp",
    summary: "Tệp JSON định danh sẵn toàn bộ ảnh khóa hình dáng Motion 2, MiniMotion, CES 2027 cùng bảng mã màu vật liệu để nạp ngay vào workspace.",
    formatLabel: "JSON",
  },
];

export const LIVE_PROOF_ITEMS: LiveProofItem[] = [
  {
    id: "live-vertical-12",
    badge: "Canvas sống #01",
    stepCountLabel: "12 bước",
    title: "VinMotion Motion 2: Bộ chào hàng 4 ngành B2B",
    workflowId: "7373b750-98e6-4940-a6aa-97ba55e66c03",
    statusLabel: "Đã lưu mọi thay đổi | 0 lỗi schema",
    imagePath: "live_proof/dream_canvas_vertical_12steps.png",
    imageAlt: "Ảnh chụp thực tế canvas dream.vita.day hiển thị 12 bước của workflow VinMotion Motion 2 bộ chào hàng 4 ngành B2B",
    summary:
      "Nạp trực tiếp tệp vinmotion_vertical_pitch_workflow.json qua nút + Tạo mới -> Nhập JSON. Toàn bộ 12 bước, cổng rẽ nhánh Quyết định, nhánh Sửa tự động và vòng lặp 3 bước con hiển thị đầy đủ với 0 cạnh hỏng.",
    highlights: [
      "Đủ 12 bước và toàn bộ cạnh nối nét đứt chuẩn xác",
      "Vòng lặp 4 ngành gom đúng 3 bước con (Ảnh, Video, Giọng nói)",
      "Trạng thái trên thanh tiêu đề: Đã lưu mọi thay đổi",
    ],
  },
  {
    id: "live-ces2027-10",
    badge: "Canvas sống #02",
    stepCountLabel: "10 bước",
    title: "VinMotion CES 2027 Booth #4901 x Qualcomm",
    workflowId: "6ad64f2c-bc94-4ce9-9f28-0e8fad827055",
    statusLabel: "Đã lưu mọi thay đổi | 0 lỗi schema",
    imagePath: "live_proof/dream_canvas_ces2027_10steps.png",
    imageAlt: "Ảnh chụp thực tế canvas dream.vita.day hiển thị 10 bước của workflow VinMotion CES 2027 Booth 4901 hợp tác Qualcomm",
    summary:
      "Nạp trực tiếp tệp vinmotion_ces2027_rapid_workflow.json trên tài khoản đã đăng nhập. Cổng kiểm toán đồng thương hiệu Qualcomm, nhánh Hiệu chỉnh tên chip, cặp LED 16:9 + Social 9:16 và vòng lặp 4 ngôn ngữ đều khớp tuyệt đối.",
    highlights: [
      "Đủ 10 bước, cổng Quyết định tách rõ 2 nhánh Có / Không",
      "Song song 3 đầu ra LED 16:9, Social 9:16 và Eleven v4 4 ngôn ngữ",
      "Đóng gói xuất Zernio nối mạch sạch về cuối đồ thị",
    ],
  },
  {
    id: "live-workflows-list",
    badge: "Kho Workflow #03",
    stepCountLabel: "Workflow 7",
    title: "Danh sách Workflow trên workspace Vinsmart Future",
    workflowId: "dream.vita.day / Vinsmart Future",
    statusLabel: "2/2 Workflow VinMotion live | 0 credit tiêu thụ",
    imagePath: "live_proof/dream_workflows_list_live.png",
    imageAlt: "Ảnh chụp danh sách Workflow trên dream.vita.day hiển thị đồng thời cả 2 workflow VinMotion 10 bước và 12 bước",
    summary:
      "Xác nhận cả 2 bản nhập JSON đều được lưu bền vững trong kho workspace Vinsmart Future (mục Workflow 7) cùng ngày 30/12/2026 mà không tiêu tốn 1 credit chạy thử nào.",
    highlights: [
      "Hiển thị song song bản nháp 10 bước (CES 2027) và 12 bước (4 ngành B2B)",
      "Mỗi thẻ hiển thị đúng chuỗi biểu tượng nút Hỏi, Media, Văn bản, Rẽ nhánh",
      "Kiểm chứng nạp sống 0 credit trước khi bàn giao đội Marketing & R&D",
    ],
  },
];

export const EXPECTED_SETUP_NOTES: { step: string; title: string; detail: string }[] = [
  {
    step: "Bước 1",
    title: "Nút Tệp media (Anchor ảnh khóa hình dáng)",
    detail:
      "Tệp JSON xuất nhập chỉ giữ khung khóa 3 tệp tham chiếu (chế độ Giữ nguyên) để tránh nhúng nhị phân nặng. Người vận hành tải 3 ảnh Motion 2 / CES 2027 từ Starter Pack lên nút này trước lần chạy đầu.",
  },
  {
    step: "Bước 2",
    title: "Nút Giọng nói (Eleven v4 trong vòng lặp)",
    detail:
      "Vita Dream yêu cầu người dùng tự chọn bộ giọng đọc cụ thể thuộc tài khoản đang đăng nhập thay vì khóa cứng mã giọng của workspace khác. Chọn xong giọng đọc là cảnh báo cam biến mất ngay.",
  },
];
