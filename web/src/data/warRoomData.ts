export type TargetTabId = "overview" | "gallery" | "lab" | "workflows" | "warroom" | "commercial";

export interface RunbookPhase {
  phase: string;
  timeRange: string;
  title: string;
  openingLine: string;
  screenToOpen: string;
  screenTab: TargetTabId;
  closingSignal: string;
}

export interface StakeholderCard {
  id: string;
  role: string;
  concern: string;
  engineerGradeResponse: string;
  liveProofLabel: string;
  jumpTab: TargetTabId;
}

export interface TierOption {
  tier: "M2Basic" | "M2Advanced" | "M2Ultra";
  headline: string;
  computeSpec: string;
  targetUseCases: string;
  matchingDreamKit: string;
  recommendedWorkflow: string;
}

export interface PilotWeekPlan {
  week: string;
  milestone: string;
  owner: string;
  deliverable: string;
}

export interface PilotGateMetric {
  gate: string;
  baseline: string;
  exitTarget: string;
  verificationSource: string;
}

export const THURSDAY_RUNBOOK: RunbookPhase[] = [
  {
    phase: "Chặng 1",
    timeRange: "00 đến 10 phút",
    title: "Mở đầu đúng ngôn ngữ Kỹ sư và mốc CES 2027",
    openingLine:
      "Thưa anh Quân và đội ngũ VinMotion, chỉ còn 6 ngày nữa gian hàng #4901 Together with Qualcomm tại CES 2027 khai mạc. Chúng tôi không mang slide chung chung mà mang thẳng bộ khóa thông số 29 DoF, 330 Nm và bản chạy thử cho 5 ngành thương mại.",
    screenToOpen: "Banner CES 2027 & Thanh kéo Trước/Sau (Tab 2)",
    screenTab: "gallery",
    closingSignal: "Lãnh đạo R&D gật đầu xác nhận đúng nỗi đau AI đại trà vẽ sai cơ khí và sai tải trọng.",
  },
  {
    phase: "Chặng 2",
    timeRange: "10 đến 28 phút",
    title: "Demo sống cổng Tiền kiểm 0 credit và Storyboard 16 giây",
    openingLine:
      "Mời kỹ sư R&D tự gõ một câu brief cố tình ghi sai nâng 80 kg, chip Snapdragon hay chạy 12 giờ vào hộp kiểm tra 0 credit này để thấy hệ thống chặn ngay trước khi tiêu một đồng credit nào.",
    screenToOpen: "Phòng thí nghiệm Tiền kiểm & Storyboard 16s (Tab 3)",
    screenTab: "lab",
    closingSignal: "Kỹ sư trưởng thử nhập lỗi thật, thấy xuất ngay tệp vita-qa-report/v2 sạch và yên tâm cho phép thử nghiệm.",
  },
  {
    phase: "Chặng 3",
    timeRange: "28 đến 44 phút",
    title: "Mở đồ thị 3 Workflow chuẩn pam.workflow v1 & Starter Pack",
    openingLine:
      "Toàn bộ 3 tệp Workflow này tương thích 100% schema trực tiếp trên dream.vita.day. Sáng nay chốt là chiều nhập thẳng cùng tệp brand/assets.json và SKILL.md để chạy luôn bộ ấn phẩm CES 2027.",
    screenToOpen: "Kho Workflow DAG & Starter Pack (Tab 4)",
    screenTab: "workflows",
    closingSignal: "Trưởng Product Marketing xác nhận cấu trúc 4 ngôn ngữ EN/VI/JA/DE và tuyến xuất Zernio/Drive/Canva.",
  },
  {
    phase: "Chặng 4",
    timeRange: "44 đến 60 phút",
    title: "Chốt cấu hình Pilot 30 ngày, 4 cổng nghiệm thu và bản in 1 trang",
    openingLine:
      "Chúng tôi đề xuất Pilot 30 ngày với 4 cổng định lượng rõ ràng: >= 85% duyệt lần đầu từ kỹ sư, <= 2 ngày ra bộ pitch và 0 lỗi thông số phần cứng. Đạt đủ 4 cổng mới kích hoạt gói năm.",
    screenToOpen: "Bộ chọn cấu hình, Hợp đồng Pilot & Bản in 1 trang (Tab 5 & 6)",
    screenTab: "commercial",
    closingSignal: "Xin ngay 4 ảnh studio gốc Motion 2, chỉ định 1 kỹ sư R&D duyệt cổng cuối và ấn định lịch khởi động thứ Hai.",
  },
];

export const STAKEHOLDER_BATTLECARDS: StakeholderCard[] = [
  {
    id: "quan-cso",
    role: "TS. Nguyễn Trung Quân (Chủ tịch kiêm CSO)",
    concern: "Dị ứng quảng cáo sáo rỗng; lo ngại AI làm mất chất khoa học và uy tín CMU/MIT/IEEE của đội ngũ.",
    engineerGradeResponse:
      "Áp dụng triệt để quy tắc Tách 2 lớp Niềm tin: video kiểm định 3S và SAVIOR luôn là quay thật; Vita Dream chỉ nhân bản bối cảnh tiền bán hàng, gắn nhãn AI Concept Visualization 100% và khóa thông số bằng cổng 0 credit.",
    liveProofLabel: "Mở bằng chứng Trước/Sau (Tab 2)",
    jumpTab: "gallery",
  },
  {
    id: "lead-rd",
    role: "Kỹ sư trưởng Robotics R&D",
    concern: "Ảnh AI thường vẽ thừa ngón tay, sai chiều cao 1,63 m, gộp bài test toàn thân 40 kg thành tải tay 40 kg.",
    engineerGradeResponse:
      "Mời anh kiểm thử trực tiếp cổng Tiền kiểm vật lý ngay bây giờ: hệ thống bắt cứng tải >15 kg (tách riêng 40 kg toàn thân), khóa 29 DoF cho Motion 2 và 24 DoF cho MiniMotion, đồng thời yêu cầu chữ ký duyệt của chính kỹ sư ở bước cuối.",
    liveProofLabel: "Chạy thử Cổng Tiền kiểm (Tab 3)",
    jumpTab: "lab",
  },
  {
    id: "head-pmm",
    role: "Trưởng nhóm Product Marketing",
    concern: "Còn 6 ngày tới CES 2027 Booth #4901, làm sao kịp LED 16:9, Social 9:16 và thuyết minh 4 ngôn ngữ?",
    engineerGradeResponse:
      "Đã đóng gói sẵn Workflow 02 chuẩn pam.workflow v1 gồm 10 node xuất song song LED 16:9, Social 9:16, 4 ngôn ngữ EN/VI/JA/DE sạch chỉ dẫn Eleven v4 và luồng bàn giao Drive/Canva/Zernio trong dưới 3 giờ.",
    liveProofLabel: "Mở Workflow CES 2027 (Tab 4)",
    jumpTab: "workflows",
  },
  {
    id: "finance-ops",
    role: "Tài chính và Vận hành",
    concern: "Sợ nhân sự chat AI tự do làm phình chi phí credit và không rõ hiệu quả so với thuê quay ngoài.",
    engineerGradeResponse:
      "Chúng tôi báo giá trung thực 2 lớp: media gốc + 10% điều phối tối ưu (~1.444 cr/bộ pitch), giảm mạnh so với 27,1% điều phối và lỗi TTS đội phí 35,8 lần khi chat tự do. Mọi giả định quy đổi đồng/credit đều kéo chỉnh công khai.",
    liveProofLabel: "Kéo thử Bộ tính ROI 2 lớp (Tab 6)",
    jumpTab: "commercial",
  },
  {
    id: "legal-us-eu",
    role: "Pháp chế Mỹ, EU và Quốc tế",
    concern: "Rủi ro minh bạch AI tại thị trường Mỹ/Châu Âu và quy chuẩn đồng thương hiệu chặt của Qualcomm.",
    engineerGradeResponse:
      "Cổng 0 credit tự động chặn mọi bản thảo thiếu nhãn AI Concept Visualization, chặn từ ngữ tự chủ 100% và bắt buộc ghi chính xác Qualcomm Dragonwing IQ9/IQ10 trước khi sinh bất kỳ pixel nào.",
    liveProofLabel: "Xem Starter Pack Guidelines (Tab 4)",
    jumpTab: "workflows",
  },
  {
    id: "cad-3d-team",
    role: "Đội ngũ 3D / CAD nội bộ",
    concern: "Lo lắng công cụ AI thay thế vai trò đội ngũ 3D hoặc phá vỡ chất lượng render chuẩn xác.",
    engineerGradeResponse:
      "Đội 3D/CAD chính là chủ nhân nguồn sự thật (Anchor CAD gốc trong brand/assets.json). Dream giải phóng đội CAD khỏi hàng chục yêu cầu ghép nền tiền bán hàng gấp để tập trung vào mô hình kỹ thuật cốt lõi.",
    liveProofLabel: "Xem Kho Assets Manifest (Tab 4)",
    jumpTab: "workflows",
  },
];

export const MOTION2_TIER_OPTIONS: Record<"M2Basic" | "M2Advanced" | "M2Ultra", TierOption> = {
  M2Basic: {
    tier: "M2Basic",
    headline: "Motion 2 Basic (Trình diễn thương hiệu, Lễ tân và Dịch vụ)",
    computeSpec: "Qualcomm Dragonwing IQ9 tiêu chuẩn, 29 DoF, đứng liên tục 3 giờ, thay pin nóng < 60 giây",
    targetUseCases: "Sảnh khách sạn 5 sao Vinpearl, trung tâm thương mại Vincom, triển lãm giới thiệu sản phẩm",
    matchingDreamKit: "Gói chào hàng Dịch vụ 5 sao (Ảnh sảnh chuẩn chiều cao 1,63 m + Clip 4s giao tiếp + 4 ngôn ngữ)",
    recommendedWorkflow: "Workflow 01 (Nhánh Khách sạn) + Workflow 02 (Thuyết minh đa ngôn ngữ)",
  },
  M2Advanced: {
    tier: "M2Advanced",
    headline: "Motion 2 Advanced (Sản xuất thông minh và Tuần tra an ninh ca đêm)",
    computeSpec: "Qualcomm Dragonwing IQ9/IQ10 nâng cao, 330 Nm, tải định mức 5 kg / đỉnh 15 kg, SDK tùy biến tác vụ",
    targetUseCases: "Dây chuyền phụ trợ nhà máy VinFast, kho vận thông minh, tuần tra khu đô thị 24/7 tự sạc",
    matchingDreamKit: "Gói chào hàng Công nghiệp 3S (Storyboard 16s nhà máy + Chứng minh thay pin nóng < 60 giây)",
    recommendedWorkflow: "Workflow 01 (Nhánh Nhà máy & Tuần tra đêm có khóa tải 5 kg)",
  },
  M2Ultra: {
    tier: "M2Ultra",
    headline: "Motion 2 Ultra (Teleoperation xuyên biên giới & R&D Physical AI tối đa)",
    computeSpec: "Qualcomm Dragonwing IQ10 hiệu năng đỉnh 500+ TOPS, độ trễ thấp, toàn quyền SDK & Human-in-the-Loop",
    targetUseCases: "Điều khiển toàn thân VN-US giải IEEE Humanoids 2026, thu dữ liệu huấn luyện thuật toán SAVIOR",
    matchingDreamKit: "Gói chào hàng Quốc tế Mỹ-Nhật (Cặp khung hình song song Teleop + Chuỗi Reel khoa học IEEE 2026)",
    recommendedWorkflow: "Workflow 01 (Nhánh Teleop) + Workflow 03 (IEEE Paper-to-Pipeline)",
  },
};

export const PILOT_WEEKS_DAY8: PilotWeekPlan[] = [
  {
    week: "Tuần 1",
    milestone: "Cài đặt Nguồn sự thật & Khởi động CES 2027",
    owner: "GTM + Product Marketing + 1 Kỹ sư R&D",
    deliverable: "Nạp 4 ảnh studio gốc vào brand/assets.json, cài SKILL.md, chạy Workflow 02 xuất trọn bộ CES Booth #4901.",
  },
  {
    week: "Tuần 2",
    milestone: "Sản xuất bộ chào hàng 4 ngành thương mại",
    owner: "Product Marketing (6 người dùng đầu tiên)",
    deliverable: "Chạy Workflow 01 xuất 4 bộ pitch (VinFast, Vinpearl, Teleop, Tuần tra) kèm báo cáo vita-qa-report/v2 sạch 100%.",
  },
  {
    week: "Tuần 3",
    milestone: "Kích hoạt nhịp xuất bản tuần từ 5 bài báo IEEE",
    owner: "Product Marketing + BD Quốc tế",
    deliverable: "Chạy Workflow 03 chuyển thuật toán SAVIOR và log 3S thành 2 reel 9:16 đăng qua Zernio/Drive, đo phản hồi khách B2B.",
  },
  {
    week: "Tuần 4",
    milestone: "Nghiệm thu 4 cổng định lượng & Chốt mở rộng Sóng 2",
    owner: "Lãnh đạo VinMotion + GTM",
    deliverable: "Đối chiếu tỷ lệ duyệt lần đầu của kỹ sư, thời gian hoàn thành và hóa đơn 2 lớp thực tế để ký kế hoạch 12 tháng.",
  },
];

export const PILOT_GATES_DAY8: PilotGateMetric[] = [
  {
    gate: "Cổng 1: Tỷ lệ kỹ sư R&D duyệt ngay lần đầu",
    baseline: "Chưa có quy trình AI chuẩn",
    exitTarget: ">= 85% bộ tài sản đạt ngay lượt 1",
    verificationSource: "Nhật ký hàng đợi Phê duyệt kỹ thuật trên Dream",
  },
  {
    gate: "Cổng 2: Thời gian ra 1 bộ pitch ngành hoàn chỉnh",
    baseline: "10 đến 14 ngày làm việc",
    exitTarget: "<= 2 ngày làm việc (-78% chu kỳ)",
    verificationSource: "Mốc thời gian từ node ask đến chữ ký duyệt cuối",
  },
  {
    gate: "Cổng 3: Số lỗi thông số phần cứng lọt ra ngoài",
    baseline: "Rủi ro cao khi dùng công cụ rời",
    exitTarget: "0 lỗi (29 DoF, 5/15 kg, Dragonwing)",
    verificationSource: "Tệp kiểm toán vita-qa-report/v2 tại tầng 0 credit",
  },
  {
    gate: "Cổng 4: Tổng chi phí 2 lớp mỗi bộ pitch ngành",
    baseline: "15 đến 35 triệu đồng quay thực địa",
    exitTarget: "<= 1.500 cr (~10% lớp điều phối)",
    verificationSource: "Báo cáo tiêu thụ theo mô hình trong workspace",
  },
];

export function recommendMotion2Tier(
  useCase: "hospitality" | "factory" | "teleop",
  sdkNeed: "standard" | "custom" | "full_research",
  connectivity: "local" | "enterprise" | "cross_border"
): "M2Basic" | "M2Advanced" | "M2Ultra" {
  if (useCase === "teleop" || sdkNeed === "full_research" || connectivity === "cross_border") {
    return "M2Ultra";
  }
  if (useCase === "factory" || sdkNeed === "custom" || connectivity === "enterprise") {
    return "M2Advanced";
  }
  return "M2Basic";
}
