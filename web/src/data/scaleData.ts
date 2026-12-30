export interface ExpansionWaveDetail {
  wave: string;
  timeline: string;
  creditsMonthly: string;
  creditsNumber: number;
  seats: string;
  scope: string;
  synergyBridge: string;
}

export interface DreamProductRec {
  id: string;
  priority: "P0" | "P1" | "P2";
  title: string;
  evidenceFromAudit: string;
  vinMotionImpact: string;
  concreteSpec: string;
}

export const EXPANSION_WAVES_12M: ExpansionWaveDetail[] = [
  {
    wave: "Sóng 1: Đột phá Product Marketing",
    timeline: "Tháng 1 đến Tháng 2",
    creditsMonthly: "28.000 cr/tháng",
    creditsNumber: 28000,
    seats: "6 nhân sự",
    scope: "Vận hành Workflow 01 (4 ngành thương mại) và Workflow 02 (CES 2027 Booth #4901) cho Motion 2.",
    synergyBridge: "Khóa chuẩn SKILL.md và brand/assets.json làm khuôn mẫu gốc cho toàn tập đoàn.",
  },
  {
    wave: "Sóng 2: Mở rộng Sự kiện & BD Quốc tế",
    timeline: "Tháng 3 đến Tháng 5",
    creditsMonthly: "55.000 cr/tháng",
    creditsNumber: 55000,
    seats: "14 nhân sự",
    scope: "Kích hoạt Workflow 03 (IEEE Paper-to-Pipeline hàng tuần) và sản xuất bộ tài liệu đa ngôn ngữ Mỹ, Nhật, Đức.",
    synergyBridge: "Tạo nhịp sử dụng cố định hàng tuần (Retention Engine) thay vì chỉ chạy theo mùa hội chợ.",
  },
  {
    wave: "Sóng 3: Cầu nối VinFast x VinMotion & Vingroup",
    timeline: "Tháng 6 đến Tháng 9",
    creditsMonthly: "88.000 cr/tháng",
    creditsNumber: 88000,
    seats: "28 nhân sự",
    scope: "Đồng truyền thông triển khai robot thực địa tại nhà máy VinFast, khu nghỉ dưỡng Vinpearl, Vincom và Vinmec.",
    synergyBridge:
      "Kết nối trực tiếp bài học Cầu nối VinFast x VinMotion (Day 5) và cơ chế Duyệt sống cộng Tự động làm sạch khi Remix Playbook liên công ty (Day 6).",
  },
  {
    wave: "Sóng 4: Thương mại hóa MiniMotion & Hệ sinh thái Edu",
    timeline: "Tháng 10 đến Tháng 12",
    creditsMonthly: "115.000 cr/tháng",
    creditsNumber: 115000,
    seats: "42+ nhân sự",
    scope: "Mở rộng sang bộ học liệu MiniMotion 130 cm / 24 DoF cho đại học toàn cầu, cộng đồng phát triển và tuyển dụng kỹ sư Robotics.",
    synergyBridge: "Biến mỗi trường đại học và đối tác kênh thành điểm nhân bản bộ nội dung chuẩn hóa trên Dream.",
  },
];

export const DREAM_PRODUCT_RECOMMENDATIONS: DreamProductRec[] = [
  {
    id: "REC-01",
    priority: "P0",
    title: "Bộ nhớ chia sẻ cấp Thương hiệu (Brand-Level Shared Memory)",
    evidenceFromAudit: "Kiểm toán thực tế cho thấy mục Ghi nhớ hiện bị khóa theo từng cá nhân (3/30 mục), không dùng chung trong cùng workspace.",
    vinMotionImpact: "Khi kỹ sư R&D cập nhật một thông số mới của Motion 2, toàn bộ 6 đến 42 nhân sự Marketing và BD phải tự động kế thừa ngay lập tức.",
    concreteSpec: "Bổ sung lớp Brand Memory có phân quyền biên tập (Admin/R&D) và nạp tự động cùng SKILL.md.",
  },
  {
    id: "REC-02",
    priority: "P0",
    title: "Nhãn C2PA tự động và Liên kết an toàn chiều ngược (Reverse Safety Links)",
    evidenceFromAudit: "Tài sản AI xuất khẩu sang Mỹ và châu Âu bắt buộc truy xuất được nguồn tạo sinh và phiên bản thông số tại thời điểm duyệt.",
    vinMotionImpact: "Đáp ứng ngay yêu cầu khắt khe của Pháp chế quốc tế, Qualcomm và bảo vệ uy tín khoa học của TS. Nguyễn Trung Quân.",
    concreteSpec: "Tự động nhúng siêu dữ liệu C2PA và mã định danh kiểm toán liên kết ngược về bản ghi Phê duyệt kỹ sư.",
  },
  {
    id: "REC-03",
    priority: "P0",
    title: "Cầu dao ngắt mạch (Circuit Breaker) & Báo giá trọn gói 2 lớp trước khi chạy",
    evidenceFromAudit: "Kiểm toán Day 2 ghi nhận ca lỗi đọc ngoặc vuông [...] làm Eleven v4 thử lại đội phí tới 35,8 lần và 27,1% phí ẩn ở lớp điều phối.",
    vinMotionImpact: "Khối Tài chính VinMotion cần thấy trước tổng dự toán (Media + Điều phối) và biết chắc workflow tự ngắt sau tối đa 2 lần sửa.",
    concreteSpec: "Hiển thị bảng dự toán 2 lớp trước nút Run và cung cấp tham số cứng max_auto_retries=2 trên mọi node agent/speech.",
  },
  {
    id: "REC-04",
    priority: "P1",
    title: "Kết nối gốc LinkedIn và YouTube cho khối Công nghệ sâu B2B",
    evidenceFromAudit: "Vita Dream hiện có Drive, Canva, Zernio nhưng chưa có cổng đăng gốc LinkedIn và YouTube (2 kênh quan trọng nhất của Robotics B2B).",
    vinMotionImpact: "Giúp Workflow 02 (CES 2027) và Workflow 03 (IEEE Reel hàng tuần) xuất bản khép kín mà không phải tải file thủ công qua trung gian.",
    concreteSpec: "Bổ sung OAuth LinkedIn Company Page và YouTube Shorts/Video kèm kiểm tra Safe-Zone tự động trước khi đăng.",
  },
  {
    id: "REC-05",
    priority: "P1",
    title: "Tự động nạp sẵn brand/assets.json vào Sandbox",
    evidenceFromAudit: "Kiểm toán thực địa phát hiện brand/assets.json trong Sandbox thường khởi tạo rỗng {} và phát sinh 13/15 UUID logo không khớp.",
    vinMotionImpact: "Loại bỏ bước cấu hình thủ công rườm rà trong Tuần 1 Pilot, đảm bảo node media khóa ảnh Motion 2 chạy mượt ngay lần đầu.",
    concreteSpec: "Tự động đồng bộ kho Brand Kit sang brand/assets.json với khóa định danh ngữ nghĩa (semantic key) thay vì UUID thô.",
  },
  {
    id: "REC-06",
    priority: "P2",
    title: "Nút Gửi cho Dream trên tệp Audio & vá lỗi API /share-settings 404, /credits/spent 406",
    evidenceFromAudit: "Các bản thu Eleven v4 thiếu thao tác chuyển nhanh lại vào khung dựng; log mạng còn phát sinh mã lỗi 404 ở /share-settings và 406 ở /credits/spent.",
    vinMotionImpact: "Hoàn thiện trải nghiệm duyệt sống đa ngôn ngữ cho sự kiện CES 2027 và giúp bảng đối soát chi phí Pilot hoạt động ổn định 100%.",
    concreteSpec: "Bổ sung thao tác Gửi cho Dream trên thẻ audio, chuẩn hóa header Accept của /credits/spent và khắc phục tuyến /share-settings.",
  },
];
