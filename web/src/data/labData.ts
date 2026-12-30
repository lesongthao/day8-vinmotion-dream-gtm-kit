export interface GuardrailPreset {
  id: string;
  label: string;
  channel: string;
  brief: string;
}

export interface StoryboardScene {
  index: number;
  timeRange: string;
  title: string;
  visualFocus: string;
  cameraPrompt: string;
  spokenVoClean: string;
  voiceInstructions: string;
  imagePath: string;
}

export interface StoryboardCampaign {
  id: string;
  title: string;
  subtitle: string;
  aspectRatio: "16:9" | "9:16";
  totalDurationSec: number;
  mediaCreditsRaw: number;
  orchestrationCredits: number;
  totalCredits: number;
  naiveCreditsRange: string;
  scenes: StoryboardScene[];
  sandboxAutoFixes: {
    code: string;
    label: string;
    detail: string;
  }[];
}

export const GUARDRAIL_PRESETS: GuardrailPreset[] = [
  {
    id: "vinfast-heavy",
    label: "Mẫu 1: Pitch Nhà máy VinFast (Nhiều lỗi nặng)",
    channel: "B2B Deck 16:9 & Veo 3.1 Lite 4s",
    brief:
      "[Giọng trầm đầy cảm hứng] Motion 2 hoàn toàn tự chủ 100%, dễ dàng nâng kiện hàng 80 kg suốt 12 giờ không cần nghỉ trong nhà máy VinFast với 40 khớp linh hoạt.",
  },
  {
    id: "ces-qualcomm",
    label: "Mẫu 2: Gian hàng CES 2027 x Qualcomm",
    channel: "LED Booth #4901 & LinkedIn 9:16",
    brief:
      "[Đọc nhanh hào hứng] Tại CES 2027 Booth #4901, robot Motion 2 chạy chip Snapdragon đời mới nhất thay thế toàn bộ công nhân trong dây chuyền.",
  },
  {
    id: "minimotion-wrong",
    label: "Mẫu 3: Học liệu MiniMotion STEM sai kích thước",
    channel: "Brochure Đại học & Video YouTube",
    brief:
      "[Nhịp trẻ trung] MiniMotion cao 175 cm sở hữu 29 DoF chạy suốt 8 giờ giúp sinh viên thực hành Robotics trong phòng lab.",
  },
  {
    id: "clean-pass",
    label: "Mẫu 4: Brief chuẩn đạt cổng PASS ngay lập tức",
    channel: "Sẵn sàng chạy Workflow không tốn phí sửa",
    brief:
      "Motion 2 cao 1.632 mm, nặng 63 kg với 29 DoF, mô men 330 Nm, tải định mức 5 kg và đỉnh 15 kg (tách riêng bài test chịu lực toàn thân 40 kg), hỗ trợ thay pin nóng dưới 60 giây trên nền tảng Qualcomm Dragonwing IQ9/IQ10. (AI Concept Visualization)",
  },
];

export const STORYBOARD_CAMPAIGNS: StoryboardCampaign[] = [
  {
    id: "vinfast-3s",
    title: "Chiến dịch 1: Nhà máy VinFast và hệ chỉ số 3S (16 giây)",
    subtitle: "4 phân cảnh x 4 giây Veo 3.1 Lite (16:9 -> 16:9), thuyết minh Eleven v4 tách sạch chỉ dẫn",
    aspectRatio: "16:9",
    totalDurationSec: 16,
    mediaCreditsRaw: 4351,
    orchestrationCredits: 435,
    totalCredits: 4786,
    naiveCreditsRange: "6.450 đến 8.920 cr",
    scenes: [
      {
        index: 1,
        timeRange: "00 đến 04 giây",
        title: "Cảnh 1: Mở toàn cảnh dây chuyền xe điện VinFast",
        visualFocus: "Khóa chiều cao 1.632 mm của Motion 2 cạnh dây chuyền lắp ráp thực tế",
        cameraPrompt: "Máy quay trượt ngang chậm 16:9 ở tầm ngực, ánh sáng nhà xưởng công nghiệp thực, khóa hình dáng Motion 2 từ product_lock.",
        spokenVoClean: "Tại dây chuyền xe điện hiện đại, độ chính xác lặp lại quyết định năng suất từng ca sản xuất.",
        voiceInstructions: "Giọng nam kỹ thuật trầm ấm, nhịp đều 140 từ/phút, phát âm rõ ràng.",
        imagePath: "demos/vinmotion_factory.jpg",
      },
      {
        index: 2,
        timeRange: "04 đến 08 giây",
        title: "Cảnh 2: Cận cảnh bàn tay 5 ngón thao tác tải 5 kg",
        visualFocus: "Giữ nguyên 5 ngón tay cơ khí, nâng linh kiện đúng tải định mức 5 kg (đỉnh 15 kg)",
        cameraPrompt: "Cận cảnh trung bình 16:9 tập trung cổ tay và bàn tay 5 ngón gắp khay linh kiện 5 kg mượt mà, không biến dạng khớp.",
        spokenVoClean: "Motion 2 sở hữu 29 bậc tự do, mô men khớp gối 330 Nm, thao tác chính xác tải định mức 5 kg và đỉnh 15 kg.",
        voiceInstructions: "Nhấn nhẹ các con số 29 bậc tự do, 330 Nm và 5 kg, giữ tông khoa học không cường điệu.",
        imagePath: "demos/vinmotion_factory.jpg",
      },
      {
        index: 3,
        timeRange: "08 đến 12 giây",
        title: "Cảnh 3: Tuần tra ca đêm và thay pin nóng dưới 60 giây",
        visualFocus: "Chứng minh khả năng vận hành liên tục theo ca nhờ cơ chế đổi pin nóng và tự sạc",
        cameraPrompt: "Góc máy ổn định 16:9 ghi lại Motion 2 di chuyển về trạm pin và thay mô đun năng lượng gọn gàng trong xưởng đêm.",
        spokenVoClean: "Cơ chế thay pin nóng dưới 60 giây cùng khả năng tự sạc giúp duy trì nhịp vận hành liên tục qua nhiều ca.",
        voiceInstructions: "Nhịp vừa phải, nhấn rõ mốc thời gian dưới 60 giây.",
        imagePath: "demos/vinmotion_patrol.jpg",
      },
      {
        index: 4,
        timeRange: "12 đến 16 giây",
        title: "Cảnh 4: Kêu gọi Pilot 30 ngày cùng bảng thông số 3S",
        visualFocus: "Hiển thị nhãn AI Concept Visualization độ tương phản 19,1:1 và lời mời gặp tại CES 2027 Booth #4901",
        cameraPrompt: "Khung kết 16:9 cân bằng với vùng trống bên trái chèn thông số 3S và thông tin Booth #4901 Together with Qualcomm.",
        spokenVoClean: "Minh họa mô phỏng AI Concept Visualization. Trải nghiệm trực tiếp Motion 2 cùng nền tảng Qualcomm Dragonwing tại gian hàng 4901 CES 2027.",
        voiceInstructions: "Kết chắc gọn, phát âm chuẩn tiếng Anh hai cụm AI Concept Visualization và Qualcomm Dragonwing.",
        imagePath: "demos/vinmotion_ces2027_live.png",
      },
    ],
    sandboxAutoFixes: [
      {
        code: "VEO_LETTERBOX_GUARD",
        label: "Khóa tỷ lệ 16:9 -> 16:9 (0 cr)",
        detail: "Cắt sạch lỗi viền đen ~29% của Veo 3.1 Lite bằng kiểm tra kích thước khung hình đầu vào trong Sandbox.",
      },
      {
        code: "WCAG_19_1_BADGE",
        label: "Nhãn AI Concept Visualization chuẩn 19,1:1",
        detail: "Chèn lớp phủ nền đen chữ trắng tại góc an toàn, đạt độ tương phản 19,1:1 vượt chuẩn WCAG AAA.",
      },
      {
        code: "WAV_SOFT_LIMITER",
        label: "Chuẩn hóa đỉnh WAV -1,8 dBFS",
        detail: "Chạy soft-limiter trên bản đọc Eleven v4 để phát loa gian hàng CES không vỡ tiếng và đồng đều 4 phân cảnh.",
      },
    ],
  },
  {
    id: "ieee-teleop",
    title: "Chiến dịch 2: Giải IEEE Humanoids 2026 Teleop VN-US (16 giây)",
    subtitle: "Biến thành tựu điều khiển toàn thân xuyên lục địa và 5 bài báo IEEE thành phễu B2B quốc tế",
    aspectRatio: "16:9",
    totalDurationSec: 16,
    mediaCreditsRaw: 4351,
    orchestrationCredits: 435,
    totalCredits: 4786,
    naiveCreditsRange: "6.450 đến 9.100 cr",
    scenes: [
      {
        index: 1,
        timeRange: "00 đến 04 giây",
        title: "Cảnh 1: Cầu nối kỹ sư Hà Nội và robot tại Mỹ",
        visualFocus: "Khung song song kỹ sư đeo bộ điều khiển VR đồng bộ cử chỉ tay với Motion 2",
        cameraPrompt: "Khung hình chia đôi 16:9 sắc nét: bên trái kỹ sư tại phòng lab Hà Nội, bên phải Motion 2 phản hồi khớp vai tức thời.",
        spokenVoClean: "Khoảng cách nửa vòng trái đất không còn là rào cản với hệ thống điều khiển toàn thân xuyên lục địa của VinMotion.",
        voiceInstructions: "Giọng chuyên gia công nghệ tự tin, mạch lạc, rõ ràng.",
        imagePath: "demos/vinmotion_teleop.jpg",
      },
      {
        index: 2,
        timeRange: "04 đến 08 giây",
        title: "Cảnh 2: Thuật toán SAVIOR và tốc độ khớp 12 rad/s",
        visualFocus: "Minh họa cân bằng động ổn định khi thao tác các tác vụ yêu cầu độ chính xác cao",
        cameraPrompt: "Quay chậm ổn định 16:9 thể hiện chuyển động cổ tay và cân bằng thân trên mượt mà theo thuật toán SAVIOR.",
        spokenVoClean: "Đạt giải Best in Class Teleoperation tại IEEE Humanoids 2026 cùng 5 công trình khoa học tiêu biểu như SAVIOR.",
        voiceInstructions: "Phát âm chuẩn IEEE Humanoids 2026 và SAVIOR, không cường điệu.",
        imagePath: "demos/vinmotion_teleop.jpg",
      },
      {
        index: 3,
        timeRange: "08 đến 12 giây",
        title: "Cảnh 3: Triển khai thực tế từ dịch vụ tới công nghiệp",
        visualFocus: "Mở rộng kịch bản Human-in-the-Loop sang sảnh khách sạn và cơ sở đối tác quốc tế",
        cameraPrompt: "Chuyển cảnh mượt 16:9 sang Motion 2 thực hiện cử chỉ hướng dẫn khách hàng trong sảnh dịch vụ 5 sao.",
        spokenVoClean: "Con người trong vòng lặp vừa hỗ trợ nhân lực từ xa an toàn, vừa tích lũy dữ liệu huấn luyện Physical AI thực địa.",
        voiceInstructions: "Nhịp chắc, rõ cụm từ Human-in-the-Loop và Physical AI.",
        imagePath: "demos/vinmotion_hospitality.jpg",
      },
      {
        index: 4,
        timeRange: "12 đến 16 giây",
        title: "Cảnh 4: Gặp đội ngũ R&D tại CES 2027 Booth #4901",
        visualFocus: "Chốt cấu hình M2Ultra tích hợp Qualcomm Dragonwing IQ10 và nhãn AI Concept Visualization",
        cameraPrompt: "Khung hình kết 16:9 sạch, đặt logo đồng trưng bày Together with Qualcomm đúng vùng an toàn.",
        spokenVoClean: "Đặt lịch trải nghiệm trực tiếp Motion 2 Ultra tại gian hàng 4901 CES 2027. Minh họa AI Concept Visualization.",
        voiceInstructions: "Giọng trang trọng, kết dứt khoát.",
        imagePath: "demos/vinmotion_ces2027_live.png",
      },
    ],
    sandboxAutoFixes: [
      {
        code: "VEO_LETTERBOX_GUARD",
        label: "Đồng nhất khung 16:9 -> 16:9 (0 cr)",
        detail: "Ngăn viền đen hai bên trên màn hình LED cỡ lớn tại gian hàng LVCC.",
      },
      {
        code: "SCIENTIFIC_FACT_LOCK",
        label: "Khóa tên 5 bài báo IEEE 2026 & SAVIOR",
        detail: "Không tự sinh thêm chỉ số độ trễ giả định ngoài số liệu R&D đã ký duyệt.",
      },
      {
        code: "WAV_SOFT_LIMITER",
        label: "Chuẩn hóa đỉnh WAV -1,8 dBFS",
        detail: "Cân bằng âm lượng giữa giọng đọc tiếng Anh và tiếng Việt khi phát luân phiên.",
      },
    ],
  },
  {
    id: "minimotion-stem",
    title: "Chiến dịch 3: MiniMotion 130 cm cho Đại học & STEM (16 giây)",
    subtitle: "Video dọc 9:16 -> 9:16 phục vụ LinkedIn, YouTube Shorts và thư chào hàng trưởng khoa Robotics",
    aspectRatio: "9:16",
    totalDurationSec: 16,
    mediaCreditsRaw: 4351,
    orchestrationCredits: 435,
    totalCredits: 4786,
    naiveCreditsRange: "6.450 đến 8.700 cr",
    scenes: [
      {
        index: 1,
        timeRange: "00 đến 04 giây",
        title: "Cảnh 1: Xuất hiện trong phòng lab đại học",
        visualFocus: "Khóa đúng chiều cao 130 cm và trọng lượng 38 kg bên cạnh sinh viên nghiên cứu",
        cameraPrompt: "Khung dọc 9:16 giữ tỷ lệ chuẩn 130 cm, ánh sáng phòng lab đại học chân thực, chất liệu cơ khí trắng mờ và titan.",
        spokenVoClean: "Đưa nền tảng robot hình người thực thụ vào giảng đường với chiều cao gọn 130 cm và trọng lượng 38 kg.",
        voiceInstructions: "Giọng rõ ràng, thân thiện học thuật, nhấn đúng 130 cm và 38 kg.",
        imagePath: "demos/vinmotion_minimotion.jpg",
      },
      {
        index: 2,
        timeRange: "04 đến 08 giây",
        title: "Cảnh 2: Chuyển động 24 DoF an toàn tương tác gần",
        visualFocus: "Di chuyển 3 đến 4 km/h, leo bậc và giữ thăng bằng động gần bàn thí nghiệm",
        cameraPrompt: "Máy quay dọc 9:16 theo sát bước đi ổn định của MiniMotion 24 DoF trong không gian phòng thí nghiệm.",
        spokenVoClean: "Sở hữu 24 bậc tự do, tốc độ di chuyển 3 đến 4 km/h cùng khả năng tự đứng dậy an toàn khi tương tác gần.",
        voiceInstructions: "Nhấn chính xác 24 bậc tự do, tránh nhầm với 29 bậc tự do của Motion 2.",
        imagePath: "demos/vinmotion_minimotion.jpg",
      },
      {
        index: 3,
        timeRange: "08 đến 12 giây",
        title: "Cảnh 3: Thu dữ liệu Human-in-the-Loop trong tiết thực hành 2 giờ",
        visualFocus: "Pin khoảng 2 giờ khớp trọn vẹn một buổi thực hành thuật toán tại đại học",
        cameraPrompt: "Góc máy dọc 9:16 hiển thị sinh viên kiểm tra dữ liệu huấn luyện trên màn hình cạnh MiniMotion.",
        spokenVoClean: "Thời lượng pin khoảng 2 giờ đáp ứng trọn một buổi thực hành nghiên cứu và thu dữ liệu Human-in-the-Loop.",
        voiceInstructions: "Giọng truyền cảm hứng học thuật, rõ ràng, không dùng từ quảng cáo phô trương.",
        imagePath: "demos/vinmotion_teleop.jpg",
      },
      {
        index: 4,
        timeRange: "12 đến 16 giây",
        title: "Cảnh 4: Gói học liệu trường đại học và nhãn minh bạch",
        visualFocus: "Chừa Safe-Zone 15% trên, 35% dưới cho phụ đề LinkedIn / Shorts",
        cameraPrompt: "Khung kết dọc 9:16 bố cục thoáng cho nút đăng ký gói tài trợ phòng lab đại học.",
        spokenVoClean: "Liên hệ đội ngũ VinMotion Education để nhận bộ tài liệu kỹ thuật MiniMotion. Minh họa AI Concept Visualization.",
        voiceInstructions: "Kết gọn, tốc độ vừa phải.",
        imagePath: "demos/vinmotion_minimotion.jpg",
      },
    ],
    sandboxAutoFixes: [
      {
        code: "VERTICAL_9X16_LOCK",
        label: "Khóa khung dọc 9:16 -> 9:16 (0 cr)",
        detail: "Tránh hoàn toàn lỗi ép khung ngang gây mất 29% diện tích hiển thị trên di động.",
      },
      {
        code: "SAFE_ZONE_OVERLAY",
        label: "Kiểm tra Safe-Zone 15% trên / 35% dưới",
        detail: "Bảo đảm chữ thông số 130 cm và 24 DoF không bị che bởi nút tương tác YouTube Shorts.",
      },
      {
        code: "WAV_SOFT_LIMITER",
        label: "Chuẩn hóa đỉnh WAV -1,8 dBFS",
        detail: "Đảm bảo âm thanh sạch, không méo tiếng khi nghe trên loa điện thoại.",
      },
    ],
  },
];
