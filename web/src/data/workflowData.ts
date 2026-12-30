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
    summary: "Quy tắc Tach 2 lớp Niềm tin, bắt buộc nhãn AI Concept Visualization, danh sách cụm từ cấm và quy chuẩn đồng thương hiệu Booth #4901.",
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
