"""Mô hình dữ liệu GTM, hóa đơn 2 lớp, phòng họp 60 phút và ROI 12 tháng cho Day 8."""

from __future__ import annotations

from typing import Any

VERTICAL_SHOWCASE: list[dict[str, Any]] = [
    {
        "id": "V-MFG",
        "name": "Sản xuất ô tô và linh kiện",
        "priority": "Mũi nhọn 1",
        "robot": "Motion 2",
        "deliverable": "Bộ pitch 1 trang, 3 ảnh bối cảnh nhà máy, kịch bản thoại 16 giây",
        "headline": "Hỗ trợ cấp phôi nhẹ dưới 5 kg và kiểm tra ngoại quan cùng dây chuyền.",
        "layer1_gen_credits": 1311.0,
        "layer2_qc_credits": 119.0,
        "total_credits": 1430.0,
    },
    {
        "id": "V-HOSP",
        "name": "Khách sạn và khu nghỉ dưỡng",
        "priority": "Mũi nhọn 1",
        "robot": "Motion 2",
        "deliverable": "Bộ poster 9:16, ảnh sảnh lễ tân và giọng đọc song ngữ Việt/Anh",
        "headline": "Hướng dẫn khách, giới thiệu tiện ích sảnh với thay pin nóng dưới 60 giây.",
        "layer1_gen_credits": 1322.0,
        "layer2_qc_credits": 119.0,
        "total_credits": 1441.0,
    },
    {
        "id": "V-EDU",
        "name": "Nghiên cứu và giáo dục đại học",
        "priority": "Mũi nhọn 2",
        "robot": "MiniMotion",
        "deliverable": "Tài liệu giới thiệu phòng lab 130 cm và sơ đồ API mẫu",
        "headline": "Nền tảng humanoid 24 DoF gọn nhẹ cho giảng dạy AI và điều khiển chuyển động.",
        "layer1_gen_credits": 1311.0,
        "layer2_qc_credits": 119.0,
        "total_credits": 1430.0,
    },
    {
        "id": "V-LOGI",
        "name": "Kho vận nội bộ nhẹ",
        "priority": "Giai đoạn 2",
        "robot": "Motion 2",
        "deliverable": "Video storyboard 4 cảnh và thẻ kiểm tra an toàn tải trọng",
        "headline": "Bốc xếp kiện nhỏ theo chuẩn tải định mức 5 kg, đỉnh 15 kg.",
        "layer1_gen_credits": 1311.0,
        "layer2_qc_credits": 119.0,
        "total_credits": 1430.0,
    },
    {
        "id": "V-RETAIL",
        "name": "Bán lẻ và sự kiện triển lãm",
        "priority": "Mũi nhọn 2",
        "robot": "Motion 2",
        "deliverable": "Màn LED 16:9 gian hàng và kịch bản tương tác trực tiếp",
        "headline": "Thu hút khách tham quan với nhãn minh họa ý tưởng AI minh bạch.",
        "layer1_gen_credits": 1322.0,
        "layer2_qc_credits": 119.0,
        "total_credits": 1441.0,
    },
]

MEETING_AGENDA_60M: list[dict[str, str]] = [
    {"slot": "00 - 08 phút", "owner": "Product Marketing", "goal": "Chốt 2 ngành B2B ưu tiên và hạn chót triển lãm gần nhất."},
    {"slot": "08 - 20 phút", "owner": "Chuyên gia triển khai", "goal": "Chạy trực tiếp Phòng thử tiền kiểm vật lý 0 credit với 1 bản brief lỗi của khách."},
    {"slot": "20 - 35 phút", "owner": "R&D Robotics", "goal": "Đối chiếu bảng khóa cứng Motion 2 (29 DoF, 15 kg) và MiniMotion (130 cm)."},
    {"slot": "35 - 48 phút", "owner": "Pháp chế & SHTT", "goal": "Xác nhận nhãn minh họa ý tưởng AI và phương án tách workspace riêng."},
    {"slot": "48 - 60 phút", "owner": "Lãnh đạo thương mại", "goal": "Chốt phạm vi Pilot 30 ngày, 4 cổng nghiệm thu và hạn mức credit."},
]

OBJECTION_CARDS: list[dict[str, str]] = [
    {
        "role": "R&D Robotics",
        "objection": "AI sinh ảnh robot hay bị sai số khớp tay và thông số cơ khí.",
        "response": "Cổng Tầng 0 chạy 0 credit chặn sai DoF/tải trọng/chip trước khi gọi render; ảnh thương mại bắt buộc đính ảnh neo thật (rút kinh nghiệm Day 1).",
    },
    {
        "role": "Pháp chế & SHTT",
        "objection": "Sợ lẫn bộ nhận diện giữa VinMotion và các công ty khác trong tập đoàn.",
        "response": "Thực nghiệm Day 2 Probe 4 chứng minh Node Agent tự đọc /resources/brand/guidelines.md và chủ động giữ lại khi phát hiện lệch thương hiệu.",
    },
    {
        "role": "Lãnh đạo thương mại",
        "objection": "Chi phí credit có bị đội khi nhân viên sửa đi sửa lại câu chữ không?",
        "response": "Chỉ chạy Node Viết (30 cr) ở luồng chính, giữ Agent (88 cr) cho kiểm toán sâu; sửa cục bộ 1 bước ở Day 4 giúp tiết kiệm 95,82% credit.",
    },
    {
        "role": "Product Marketing",
        "objection": "Đội hiện quen làm slide thủ công, chuyển quy trình mất nhiều thời gian.",
        "response": "Bàn giao sẵn tệp pam.workflow v1 nạp 1 lần vào canvas ở 0 lỗi schema; tuần đầu đội chỉ cần nhập brief vào form hỏi.",
    },
    {
        "role": "Đối tác B2B",
        "objection": "Khách hỏi thêm giọng đọc tiếng Anh hoặc chỉnh sửa nhỏ ngay trước giờ họp.",
        "response": "Bộ lọc TTS chặn thẻ [...] trước khi gọi Eleven v4 (11 cr cho 7 giây thực đo Day 1), cho phép sinh lại riêng node âm thanh trong dưới 1 phút.",
    },
    {
        "role": "Quản trị rủi ro",
        "objection": "Làm sao đo chất lượng đồng đều giữa nhiều người dùng?",
        "response": "Áp dụng bộ tiêu chí hiệu chuẩn kiểu Day 3 (Judge V2 đạt Kappa 1,000, p = 0,001) kết hợp hộp duyệt HITL mặc định H04.",
    },
]

PILOT_GATES_30D: list[dict[str, str]] = [
    {"week": "Tuần 1", "gate": "G1: Khóa hồ sơ", "criteria": "Tách workspace VinMotion, nạp 100% ảnh neo thật và duyệt 8 cổng vật lý."},
    {"week": "Tuần 2", "gate": "G2: 2 ngành đầu", "criteria": "Hoàn tất 2 bộ pitch B2B đầu tiên (Sản xuất, Khách sạn), 0 lỗi DoF/tải trọng/chip."},
    {"week": "Tuần 3", "gate": "G3: Duyệt chéo", "criteria": "R&D và Pháp chế duyệt trực tiếp qua cổng HITL, thời gian xử lý dưới 48 giờ."},
    {"week": "Tuần 4", "gate": "G4: Chốt ROI", "criteria": "Đối chiếu tổng credit ví thực đo, tiết kiệm >= 45% so với làm lại toàn bộ."},
]

EXPANSION_WAVES: list[dict[str, Any]] = [
    {"wave": "Sóng 1 (Tháng 1 - 2)", "teams": "Product Marketing (6 người)", "kits": 16, "monthly_credits": 24000},
    {"wave": "Sóng 2 (Tháng 3 - 5)", "teams": "Marketing + R&D + Pháp chế (14 người)", "kits": 32, "monthly_credits": 48000},
    {"wave": "Sóng 3 (Tháng 6 - 8)", "teams": "Thêm đội triển lãm quốc tế (26 người)", "kits": 52, "monthly_credits": 78000},
    {"wave": "Sóng 4 (Tháng 9 - 12)", "teams": "Toàn khối B2B & đại học (40+ người)", "kits": 76, "monthly_credits": 112000},
]


def compute_roi_projection(
    kits_per_month: int,
    video_ratio_pct: int,
    tier0_catch_pct: int,
    vnd_per_credit: int,
    agency_cost_per_kit_vnd: int = 12000000,
) -> dict[str, float]:
    """Tính toán ROI 12 tháng đồng nhất giữa Python và TypeScript."""
    base_kit_cr = 311.0 + (video_ratio_pct / 100.0) * 1000.0 + 119.0
    avoided_rework_cr = (tier0_catch_pct / 100.0) * 0.4 * (base_kit_cr * 0.85)
    effective_cr_per_kit = max(120.0, base_kit_cr - avoided_rework_cr * 0.35)
    monthly_credits = round(kits_per_month * effective_cr_per_kit, 1)
    dream_annual_vnd = round(monthly_credits * vnd_per_credit * 12)
    agency_annual_vnd = round(kits_per_month * agency_cost_per_kit_vnd * 12)
    savings_annual_vnd = agency_annual_vnd - dream_annual_vnd
    savings_pct = round((savings_annual_vnd / agency_annual_vnd) * 100.0, 2) if agency_annual_vnd else 0.0
    return {
        "effective_cr_per_kit": round(effective_cr_per_kit, 1),
        "monthly_credits": monthly_credits,
        "dream_annual_vnd": float(dream_annual_vnd),
        "agency_annual_vnd": float(agency_annual_vnd),
        "savings_annual_vnd": float(savings_annual_vnd),
        "savings_pct": savings_pct,
    }
