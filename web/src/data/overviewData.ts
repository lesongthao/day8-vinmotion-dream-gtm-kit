import type { TargetTabId } from "./warRoomData";

export interface ClusterCompany {
  name: string;
  founded: string;
  capital: string;
  focus: string;
  milestone: string;
  implication: string;
  tone: "white" | "main" | "yellow";
}

export interface LockedSpecRow {
  label: string;
  motion2: string;
  miniMotion: string;
}

export interface IeeePaperItem {
  index: string;
  title: string;
  relevance: string;
  highlight?: boolean;
}

export interface AuditHighlightItem {
  id: string;
  badge: string;
  severity: "red" | "yellow" | "main";
  sourceLabel: string;
  title: string;
  imagePath: string;
  imageAlt: string;
  finding: string;
  actionTaken: string;
}

export interface DreamRealityPoint {
  metric: string;
  value: string;
  tone: "red" | "yellow" | "green" | "main";
  note: string;
}

export interface ValueGapStep {
  stage: string;
  creditsLabel: string;
  widthPct: number;
  barColor: string;
  detail: string;
}

export interface WedgeOpportunity {
  rank: string;
  title: string;
  monthlyCredits: string;
  whyNow: string;
  impactMetric: string;
  jumpLabel: string;
  jumpTab: TargetTabId;
}

export const DAY7_COMPANION_URL = "https://lesongthao.github.io/day7-vinmotion-dream-discovery/";

export const VINGROUP_ROBOTICS_CLUSTER: ClusterCompany[] = [
  {
    name: "VinRobotics",
    founded: "11/2024",
    capital: "1.000 tỷ đồng",
    focus: "Tự động hóa công nghiệp và giải pháp AI nhà máy",
    milestone: "Đã ký hợp đồng thương mại 52 tỷ đồng (~2 triệu USD) với VinFast",
    implication: "Tạo áp lực chứng minh doanh thu B2B nhanh cho toàn cụm robotics Vingroup.",
    tone: "white",
  },
  {
    name: "VinMotion (Khách hàng D1)",
    founded: "01/2025",
    capital: "1.000 tỷ đồng + 12,75 triệu USD (US)",
    focus: "Robot hình người đa năng và Physical AI (Motion 1, Motion 2, MiniMotion)",
    milestone: "CES 2026/2027 cùng Qualcomm, giải Best in Class Teleop IEEE Humanoids 2026",
    implication: "Cần khác biệt hóa bằng năng lực hình người đa ngành và niềm tin khoa học chuẩn mực.",
    tone: "main",
  },
  {
    name: "VinDynamics",
    founded: "09/2025",
    capital: "500 tỷ đồng (51% Vingroup)",
    focus: "Robot đa chức năng và chuyển giao công nghệ quốc tế",
    milestone: "Hợp tác hộp số Schaeffler (Đức) và nền tảng trí tuệ Skild AI (Mỹ)",
    implication: "Khiến Product Marketing VinMotion phải tăng tốc chốt pipeline B2B trước khi đối thủ nội bộ mở rộng.",
    tone: "yellow",
  },
];

export const LOCKED_SPECS_SUMMARY: LockedSpecRow[] = [
  {
    label: "Kích thước và trọng lượng",
    motion2: "Đứng 1.632 x 489 x 253 mm, gập 85 x 49 x 47 cm, nặng 63 ± 1 kg",
    miniMotion: "Cao 130 cm, nặng 38 kg, khung nhỏ gọn an toàn tương tác gần",
  },
  {
    label: "Cơ cấu khớp và động học",
    motion2: "29 bậc tự do (DoF), bàn tay 5 ngón, mô men gối 330 Nm, 12 rad/s",
    miniMotion: "24 bậc tự do (DoF), tốc độ 3 đến 4 km/h, tự đứng dậy sau ngã",
  },
  {
    label: "Tải trọng khóa cứng",
    motion2: "Tải tay định mức 5 kg, đỉnh 15 kg (tách riêng bài test toàn thân 40 kg)",
    miniMotion: "Chuyên nghiên cứu, giáo dục STEM, giải trí và đồng hành",
  },
  {
    label: "Năng lượng và vận hành 3S",
    motion2: "2 pin thay nóng 2,7 kg/viên, chạy 2 đến 3 giờ, đổi pin < 60 giây",
    miniMotion: "Thời lượng pin ~2 giờ, phục vụ phòng lab và trình diễn",
  },
  {
    label: "AI biên và phân tầng SDK",
    motion2: "Qualcomm Dragonwing IQ9/IQ10 (100 đến 500+ TOPS), Basic / Advanced / Ultra",
    miniMotion: "Nền tảng lập trình mở phục vụ đại học và viện nghiên cứu",
  },
];

export const IEEE_2026_PAPERS: IeeePaperItem[] = [
  {
    index: "01",
    title: "Robust and Optimized Aggressive Standing-Up Maneuvers for Humanoid Robots across Diverse Terrains",
    relevance: "Bảo chứng năng lực Self-standing (chuẩn 3S) khi trình bày với khách hàng công nghiệp.",
  },
  {
    index: "02",
    title: "HumanoidVLN: A Physics-Grounded Simulator and Benchmark for Vision-Language Navigation",
    relevance: "Đặt chuẩn kiểm thử điều hướng có nền tảng vật lý cho đội ngũ kỹ sư.",
  },
  {
    index: "03",
    title: "Whole-Body Planning for Humanoids Navigating Confined Spaces via Self-Collision Avoidance",
    relevance: "Điểm bán hàng cốt lõi khi robot đi lại an toàn giữa hành lang hẹp nhà máy, khách sạn.",
  },
  {
    index: "04",
    title: "SAVIOR: State-Guided Augmented Verification for Long-Horizon Video Generation in Robotic Manipulation",
    relevance: "Cơ sở khoa học khớp trực tiếp với cổng Tiền kiểm vật lý 0 credit của Vita Dream trước khi render video.",
    highlight: true,
  },
  {
    index: "05",
    title: "OpenBelief-Nav: Evidence-Preserving Object Memory for Open-Vocabulary Language-Guided Navigation",
    relevance: "Phù hợp câu chuyện bộ nhớ thương hiệu và nhất quán ngữ cảnh dài hạn.",
  },
];

export const AUDIT_HIGHLIGHTS: AuditHighlightItem[] = [
  {
    id: "minimotion-empty",
    badge: "Lỗ hổng 1",
    severity: "red",
    sourceLabel: "vinmotion.net (30/12/2026)",
    title: "Trang MiniMotion trắng thông số và chỉ có 3 clip đấm bốc",
    imagePath: "audit_highlights/minimotion_empty_page.png",
    imageAlt: "Ảnh chụp trang MiniMotion trên vinmotion.net chỉ có tiêu đề và clip đấm bốc, không có thông số",
    finding: "Không có bảng thông số 130 cm / 38 kg / 24 DoF, không có nội dung cho trường đại học hay nút kêu gọi hành động.",
    actionTaken: "Đã xây ảnh STEM chuẩn phòng lab (Tab 2) và Truth Sheet MiniMotion trong Starter Pack (Tab 4).",
  },
  {
    id: "vi-broken",
    badge: "Lỗ hổng 2",
    severity: "red",
    sourceLabel: "vinmotion.net/vi/ (30/12/2026)",
    title: "Toàn bộ nhánh tiếng Việt /vi/ hiển thị nguyên văn tiếng Anh",
    imagePath: "audit_highlights/vi_broken_locale.png",
    imageAlt: "Ảnh chụp nhánh /vi/ trên vinmotion.net trả về HTTP 200 nhưng vẫn nguyên văn tiếng Anh",
    finding: "Trả HTTP 200 nhưng chưa dịch, gây hụt cơ hội thuyết phục khách hàng Vingroup và doanh nghiệp Việt Nam.",
    actionTaken: "Workflow 02 xuất song ngữ Anh, Việt, Nhật, Đức sạch chỉ dẫn Eleven v4 trong dưới 3 giờ (Tab 4).",
  },
  {
    id: "zero-forms",
    badge: "Lỗ hổng 3",
    severity: "yellow",
    sourceLabel: "vinmotion.net/#contact (30/12/2026)",
    title: "0 biểu mẫu thu lead B2B và 0 nút đặt lịch demo trên trang sản phẩm",
    imagePath: "audit_highlights/contact_zero_forms.png",
    imageAlt: "Ảnh chụp mục liên hệ trên vinmotion.net không có biểu mẫu thu lead B2B",
    finding: "Mục liên hệ chỉ để email và số điện thoại tĩnh; chưa có gói tải datasheet PDF hay bộ chọn gói M2.",
    actionTaken: "Đóng gói sẵn Bộ gợi ý cấu hình Motion 2 và Bản tóm tắt 1 trang Leave-Behind in PDF (Tab 5).",
  },
  {
    id: "raas-hidden",
    badge: "Lỗ hổng 4",
    severity: "yellow",
    sourceLabel: "vinmotion.net/en/careers/ (30/12/2026)",
    title: "Mô hình RaaP / RaaS và hợp tác VinFast bị ẩn trong tin tuyển dụng",
    imagePath: "audit_highlights/careers_raas_clue.png",
    imageAlt: "Ảnh chụp trang tuyển dụng VinMotion lặp câu mẫu và ẩn thông tin RaaP/RaaS",
    finding: "Tin Giám đốc Giải pháp lộ rõ chiến lược RaaP/RaaS và VinFast nhưng trang chủ lại thiếu case study thương mại.",
    actionTaken: "Xây trọn bộ minh họa nhà máy VinFast kèm đối chứng Trước/Sau khóa thông số tải 5 kg (Tab 2).",
  },
  {
    id: "dream-zero-robotics",
    badge: "Lỗ hổng 5",
    severity: "main",
    sourceLabel: "dream.vita.day (30/12/2026)",
    title: "Kho mẫu R&D của chính Vita Dream có 0 mẫu cho Robotics",
    imagePath: "audit_highlights/dream_rd_zero_robotics.png",
    imageAlt: "Ảnh chụp danh mục R&D & minh họa kỹ thuật trên dream.vita.day chỉ có 3 mẫu đại trà, 0 mẫu Robotics",
    finding: "Danh mục R&D & minh họa kỹ thuật chỉ có 3 mẫu ảnh phổ thông, khiến khách Deep-Tech không thấy lý do sử dụng.",
    actionTaken: "Đã dựng và nạp sống thành công 2 Workflow Robotics 12 bước và 10 bước lên canvas (Tab 4).",
  },
];

export const DREAM_REALITY_POINTS: DreamRealityPoint[] = [
  {
    metric: "Mức độ dùng Dream hiện tại",
    value: "~0 workspace riêng",
    tone: "red",
    note: "Trong trình chuyển thương hiệu dream.vita.day ngày 30/12/2026 chưa có không gian làm việc VinMotion.",
  },
  {
    metric: "Kết nối tích hợp thật (19)",
    value: "Thiếu LinkedIn / YouTube",
    tone: "yellow",
    note: "Kênh B2B chủ lực chưa có connector gốc; đi vòng qua Zernio, Google Drive, Canva và đề xuất P1.",
  },
  {
    metric: "Rủi ro phụ phí khi chat rời",
    value: "27,1% điều phối / 35,8x TTS",
    tone: "red",
    note: "Đo kiểm Day 2 và Challenge 0: lỗi lọt chỉ dẫn [...] làm Eleven v4 lặp 4 vòng, đội phí 23x đến 35,8x.",
  },
  {
    metric: "Lợi thế kỹ thuật sẵn có",
    value: "Sandbox OpenCV / Remotion",
    tone: "green",
    note: "Hạ tầng sẵn sàng chạy tiền kiểm 0 credit, tự cắt viền đen Veo ~29% và xuất báo cáo vita-qa-report/v2.",
  },
];

export const VALUE_GAP_STEPS: ValueGapStep[] = [
  {
    stage: "Hiện tại (30/12/2026)",
    creditsLabel: "~0 cr/tháng",
    widthPct: 6,
    barColor: "bg-[#ff4d50]",
    detail: "Chưa có workspace riêng, 0 mẫu Robotics trong kho R&D Dream, sợ AI vẽ sai phần cứng.",
  },
  {
    stage: "Sóng 1: Pilot 30 ngày",
    creditsLabel: "28.000 cr/tháng",
    widthPct: 28,
    barColor: "bg-[#facc00]",
    detail: "Chốt đội Product Marketing (6 ghế) chạy bộ chào hàng 4 ngành Motion 2 và CES 2027.",
  },
  {
    stage: "Sóng 2: Quốc tế và IEEE",
    creditsLabel: "55.000 cr/tháng",
    widthPct: 50,
    barColor: "bg-[#5294ff]",
    detail: "Mở rộng 14 ghế cho đội sự kiện Mỹ/Việt, thuyết minh 4 ngôn ngữ và chuỗi reel 5 bài báo IEEE.",
  },
  {
    stage: "Sóng 3 đến 4: Hệ sinh thái",
    creditsLabel: "115.000 cr/tháng",
    widthPct: 100,
    barColor: "bg-[#05e17a]",
    detail: "Nhân bản Playbook sạch sang VinFast, Vinpearl, Vincom, Vinmec và học liệu MiniMotion (42+ ghế).",
  },
];

export const TOP_THREE_WEDGES: WedgeOpportunity[] = [
  {
    rank: "Mũi nhọn 1",
    title: "Trực quan hóa 5 ngành B2B không cần chở robot 63 kg",
    monthlyCredits: "28.000 cr/tháng",
    whyNow: "VinMotion chuyển từ trình diễn nguyên mẫu sang bán RaaP/RaaS tại nhà máy, khách sạn, an ninh và Mỹ.",
    impactMetric: "Rút chu kỳ bộ pitch từ 14 ngày xuống 2 ngày (-78%)",
    jumpLabel: "Xem 5 ngành & Trước/Sau (Tab 2)",
    jumpTab: "gallery",
  },
  {
    rank: "Mũi nhọn 2",
    title: "Nhà máy ấn phẩm CES 2027 Booth #4901 đa ngôn ngữ",
    monthlyCredits: "22.000 cr/tháng",
    whyNow: "Chỉ còn 6 ngày nữa triển lãm khai mạc cùng Qualcomm; nhánh /vi/ và trang MiniMotion vẫn còn hổng.",
    impactMetric: "Xuất LED 16:9, Social 9:16 và 4 ngôn ngữ trong < 3 giờ",
    jumpLabel: "Xem Workflow CES 10 bước (Tab 4)",
    jumpTab: "workflows",
  },
  {
    rank: "Mũi nhọn 3",
    title: "Nhịp xuất bản tuần từ 5 bài báo IEEE Humanoids 2026",
    monthlyCredits: "20.000 cr/tháng",
    whyNow: "Khai thác giải Best in Class Teleop và bài SAVIOR thành phễu khách hàng quốc tế đều đặn hàng tuần.",
    impactMetric: "Khóa vòng giữ chân D30 thay vì chỉ dùng theo mùa sự kiện",
    jumpLabel: "Thử Lab 0 credit & Video 16s (Tab 3)",
    jumpTab: "lab",
  },
];
