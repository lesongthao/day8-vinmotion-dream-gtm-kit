export interface HeroKpi {
  label: string;
  value: string;
  hint: string;
  tone: "main" | "green" | "yellow" | "white";
}

export interface VerticalDemoCase {
  id: string;
  code: string;
  vertical: string;
  model: string;
  headline: string;
  imagePath: string;
  downloadName: string;
  buyerPersona: string;
  lockedSpecs: string[];
  sliceGates: string[];
  mediaCreditsRaw: number;
  orchestrationOptimized: number;
  totalOptimized: number;
  naiveChatRange: string;
  naiveRisk: string;
  dreamFix: string;
}

export const DAY8_HERO_KPIS: HeroKpi[] = [
  {
    label: "Hạn chót sự kiện trọng tâm",
    value: "6 ngày tới CES 2027",
    hint: "Gian hàng #4901 Together with Qualcomm (6 đến 9/01/2027, LVCC)",
    tone: "yellow",
  },
  {
    label: "Hóa đơn 2 lớp cho 1 bộ pitch",
    value: "~1.444 cr",
    hint: "Media gốc 1.313 cr + điều phối 10% (~131 cr), tiết kiệm so với 1.853 đến 2.564 cr chat tự do",
    tone: "main",
  },
  {
    label: "Tốc độ ra bộ chào hàng ngành",
    value: "2 ngày (-78,0%)",
    hint: "Thay vì 2 đến 4 tuần chở robot 63 kg đi quay ở từng hiện trường B2B",
    tone: "green",
  },
  {
    label: "Mục tiêu quy mô 12 tháng",
    value: "115.000 cr/tháng",
    hint: "Mở rộng 4 sóng từ 6 lên 42+ nhân sự, kết nối hệ sinh thái Vingroup",
    tone: "white",
  },
];

export const CES_URGENT_BANNER = {
  badge: "Sáng thứ Năm: Còn đúng 6 ngày mở màn CES 2027",
  title: "Gian hàng #4901 Together with Qualcomm (Las Vegas Convention Center, 6 đến 9/01/2027)",
  summary:
    "Ảnh chụp trực tiếp từ vinmotion.net xác nhận lịch trình CES 2027. Đội Product Marketing cần ngay màn hình LED 16:9, clip social 9:16 và thuyết minh 4 ngôn ngữ (Anh, Việt, Nhật, Đức) mà không để lọt lỗi tên chip Dragonwing IQ9/IQ10 hay sai thông số 29 DoF.",
  imagePath: "demos/vinmotion_ces2027_live.png",
  facts: [
    "Địa điểm: Las Vegas Convention Center, Booth #4901",
    "Đồng trưng bày: Qualcomm Dragonwing IQ9 / IQ10",
    "Đích xuất kênh: Google Drive (LED), Canva (QR), Zernio (LinkedIn / YouTube)",
  ],
};

export const BEFORE_AFTER_DATA = {
  leftImage: "demos/vinmotion_naive_ai_fail.jpg",
  rightImage: "demos/vinmotion_factory.jpg",
  leftLabel: "AI tự do không khóa (R&D phủ quyết ngay)",
  rightLabel: "Vita Dream khóa product_lock (Kỹ sư duyệt)",
  leftFaults: [
    "Vẽ robot thành cyborg viễn tưởng đen tím, sai hoàn toàn vỏ trắng mờ Motion 2",
    "Tự bịa cảnh nâng khối thép khung xe hàng trăm kg (thực tế định mức 5 kg, đỉnh 15 kg)",
    "Biến dạng bàn tay và khớp vai, phá hỏng uy tín khoa học trước mặt khách hàng nhà máy",
  ],
  rightWins: [
    "Khóa chuẩn tỷ lệ cao 1.632 mm, nặng 63 kg, 29 DoF và bàn tay 5 ngón qua product_lock",
    "Thao tác đúng tải trọng thực tế 5 kg cạnh dây chuyền xe điện VinFast",
    "Tích hợp nhãn minh bạch AI Concept Visualization và hóa đơn 2 lớp ~1.444 cr",
  ],
};

export const FIVE_VERTICAL_CASES: VerticalDemoCase[] = [
  {
    id: "factory",
    code: "NGÀNH 01",
    vertical: "Sản xuất thông minh (Nhà máy xe điện VinFast)",
    model: "Motion 2 Advanced",
    headline: "Thao tác lắp ráp linh kiện chính xác 5 kg cạnh dây chuyền xe điện",
    imagePath: "demos/vinmotion_factory.jpg",
    downloadName: "vinmotion_01_factory_16x9.jpg",
    buyerPersona: "Giám đốc nhà máy và Trưởng bộ phận tự động hóa",
    lockedSpecs: ["Cao 1.632 mm", "29 DoF", "Tải định mức 5 kg / đỉnh 15 kg", "Mô men gối 330 Nm"],
    sliceGates: ["Khóa tỷ lệ 16:9 không viền đen", "Bàn tay 5 ngón không biến dạng", "Nhãn AI Concept Visualization"],
    mediaCreditsRaw: 1313,
    orchestrationOptimized: 131,
    totalOptimized: 1444,
    naiveChatRange: "1.853 đến 2.564 cr",
    naiveRisk: "Chat AI tự do dễ vẽ robot nâng khung xe 80 kg và đốt thêm 27,1% điều phối cộng chi phí render lại.",
    dreamFix: "Khóa ảnh studio gốc bằng product_lock, chặn vật nặng vượt 15 kg tại tầng 0 credit trước khi gọi Veo 3.1 Lite.",
  },
  {
    id: "hospitality",
    code: "NGÀNH 02",
    vertical: "Khách sạn và nghỉ dưỡng 5 sao (Vinpearl)",
    model: "Motion 2 Basic",
    headline: "Đón tiếp, chỉ dẫn và giao tiếp đa ngôn ngữ tại sảnh nghỉ dưỡng cao cấp",
    imagePath: "demos/vinmotion_hospitality.jpg",
    downloadName: "vinmotion_02_hospitality_16x9.jpg",
    buyerPersona: "Giám đốc vận hành khách sạn và Khối trải nghiệm khách hàng",
    lockedSpecs: ["Đứng liên tục 3 giờ", "Thay pin nóng < 60 giây", "Cao 1.632 mm thân thiện", "Nặng 63 kg cân bằng động"],
    sliceGates: ["Tỷ lệ người và robot chuẩn 1,63 m", "Ánh sáng kiến trúc thật", "Âm thanh sạch 4 ngôn ngữ"],
    mediaCreditsRaw: 1313,
    orchestrationOptimized: 131,
    totalOptimized: 1444,
    naiveChatRange: "1.853 đến 2.564 cr",
    naiveRisk: "Không khóa chiều cao khiến robot bị phóng to quá mức, gây cảm giác thiếu an toàn trong sảnh đón khách.",
    dreamFix: "Khóa mốc chiều cao 1.632 mm so với người trưởng thành và đồng bộ cử chỉ giao tiếp ôn hòa.",
  },
  {
    id: "teleop",
    code: "NGÀNH 03",
    vertical: "Điều khiển xuyên biên giới VN-US (Giải IEEE Humanoids 2026)",
    model: "Motion 2 Ultra",
    headline: "Kỹ sư tại Hà Nội điều khiển toàn thân robot tại Mỹ theo thời gian thực",
    imagePath: "demos/vinmotion_teleop.jpg",
    downloadName: "vinmotion_03_teleop_vn_us_16x9.jpg",
    buyerPersona: "Đối tác doanh nghiệp Mỹ, Nhật cần giải pháp nhân lực kỹ thuật từ xa",
    lockedSpecs: ["Best in Class Teleoperation IEEE 2026", "Qualcomm Dragonwing IQ10", "Tốc độ khớp 12 rad/s", "Human-in-the-Loop"],
    sliceGates: ["Khung hình song song VN và Mỹ rõ mạch", "Không tuyên bố thay thế 100% con người", "Đúng tên chip Dragonwing"],
    mediaCreditsRaw: 1313,
    orchestrationOptimized: 131,
    totalOptimized: 1444,
    naiveChatRange: "1.950 đến 2.680 cr",
    naiveRisk: "Viết nhầm chip Snapdragon hoặc phóng đại robot tự chủ 100% khiến đối tác Mỹ và Qualcomm từ chối duyệt.",
    dreamFix: "Dựng bố cục đối chiếu đồng bộ giữa người điều khiển VR và Motion 2, khóa cứng định vị Human-in-the-Loop.",
  },
  {
    id: "patrol",
    code: "NGÀNH 04",
    vertical: "Tuần tra an ninh ca đêm 24/7 và thay pin nóng dưới 60 giây",
    model: "Motion 2 Advanced",
    headline: "Tuần tra khu đô thị, nhà máy ban đêm và tự quay về trạm thay pin nóng",
    imagePath: "demos/vinmotion_patrol.jpg",
    downloadName: "vinmotion_04_night_patrol_16x9.jpg",
    buyerPersona: "Ban quản lý khu công nghiệp, khu đô thị Vinhomes và kho vận",
    lockedSpecs: ["Thay pin nóng < 60 giây", "Hỗ trợ tự sạc", "Đi bộ 2 giờ / Đứng 3 giờ", "Gập gọn 85 x 49 x 47 cm"],
    sliceGates: ["Chú thích rõ cơ chế đổi pin cho ca 24/7", "Ánh sáng đêm rõ chi tiết khớp", "WAV sau chuẩn hóa -1,8 dBFS"],
    mediaCreditsRaw: 1313,
    orchestrationOptimized: 131,
    totalOptimized: 1444,
    naiveChatRange: "1.853 đến 2.564 cr",
    naiveRisk: "Quảng cáo sai sự thật là pin chạy một mạch 24 giờ không nghỉ, bị Kỹ sư trưởng bác bỏ ngay tại bàn họp.",
    dreamFix: "Chuyển hóa bài toán ca đêm thành điểm mạnh công nghệ: pin chạy 2 đến 3 giờ cộng thay pin nóng dưới 60 giây.",
  },
  {
    id: "minimotion",
    code: "NGÀNH 05",
    vertical: "Giáo dục STEM và phòng lab đại học (MiniMotion 130 cm)",
    model: "MiniMotion",
    headline: "Nền tảng hình người 130 cm, 24 DoF an toàn cho nghiên cứu và đào tạo",
    imagePath: "demos/vinmotion_minimotion.jpg",
    downloadName: "vinmotion_05_minimotion_stem_16x9.jpg",
    buyerPersona: "Trưởng khoa Robotics, viện nghiên cứu và đối tác giáo dục quốc tế",
    lockedSpecs: ["Cao 130 cm", "Nặng 38 kg", "24 DoF", "Tốc độ 3 đến 4 km/h, pin ~2 giờ"],
    sliceGates: ["Không vẽ giống đồ chơi nhựa", "Khóa đúng 24 DoF (tách bạch Motion 2)", "Bối cảnh phòng lab đại học"],
    mediaCreditsRaw: 1313,
    orchestrationOptimized: 131,
    totalOptimized: 1444,
    naiveChatRange: "1.853 đến 2.564 cr",
    naiveRisk: "AI tự do hay nhầm MiniMotion thành đồ chơi trẻ em hoặc ghi nhầm 29 DoF của đàn anh Motion 2.",
    dreamFix: "Giữ vật liệu cơ khí trắng mờ kết hợp titan xước, khóa cứng thông số 130 cm / 38 kg / 24 DoF từ Truth Sheet.",
  },
];
