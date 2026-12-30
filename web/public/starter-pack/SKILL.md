---
name: vinmotion-physical-ai-playbook
version: 2.0.0
owner: Product Marketing & Robotics R&D (VinMotion - Vingroup)
target_platform: Vita Dream (dream.vita.day)
purpose: Giải quyết nút thắt bộ nhớ cá nhân (Ghi nhớ 3/30, không chia sẻ theo thương hiệu) bằng Playbook nạp lũy tiến (Lazy-Loaded SKILL.md) dùng chung cho toàn đội ngũ.
---

# VinMotion Physical AI Creative Playbook (SKILL.md)

## 1. Nguyên tắc vàng "Tách 2 lớp Niềm tin" (Two-Layer Trust Split)
- **Lớp 1 (Chứng nhận kỹ thuật R&D):** Luôn dùng video quay thật và telemetry thực nghiệm (bài test 3S, IEEE Humanoids 2026, kiểm định an toàn). Tuyệt đối không dùng AI giả lập bằng chứng đo đạc.
- **Lớp 2 (Tiền bán hàng đa ngành & Hội chợ trên Vita Dream):** Dùng Dream để chuyển 1 bộ ảnh studio/CAD gốc của Motion 2 hoặc MiniMotion thành bộ chào hàng 4 ngành (Nhà máy, Khách sạn, Teleop VN-US, Tuần tra) và bộ ấn phẩm CES 2027 Booth #4901 đa ngôn ngữ.
- **Nhãn minh bạch bắt buộc:** Mọi ảnh và video sinh từ Dream phải mang nhãn `AI Concept Visualization` ở góc an toàn.

## 2. Cơ chế nạp lũy tiến (Lazy-Loading) chống tràn ngữ cảnh & tiết kiệm 60% credit điều phối
Chỉ đọc tệp tham chiếu cần thiết trước khi sinh media:
1. Làm nội dung về **Motion 2** (`M2Basic` / `M2Advanced` / `M2Ultra`) -> Đọc `starter-pack/motion2_truth_sheet.md`.
2. Làm nội dung về **MiniMotion** (STEM / Đại học / Nghiên cứu) -> Đọc `starter-pack/minimotion_truth_sheet.md`.
3. Chuẩn bị sự kiện **CES 2027 Booth #4901** hoặc đồng thương hiệu Qualcomm -> Đọc `starter-pack/vinmotion_brand_guidelines.md`.
4. Khóa hình dáng sản phẩm trong Sandbox -> Nạp `starter-pack/vinmotion_assets_manifest.json` thay cho tệp `brand/assets.json` rỗng `{}`.

## 3. 6 Cổng bảo vệ bất biến (0-Credit Pre-Flight)
1. **Khóa tải trọng tay:** Motion 2 định mức `5 kg`, đỉnh `15 kg`. Không gộp bài test chịu lực khung toàn thân `40 kg` thành tải nâng tay.
2. **Khóa bậc tự do & chiều cao:** Motion 2 = `29 DoF`, `1.632 mm`, `63 ± 1 kg`. MiniMotion = `24 DoF`, `130 cm`, `38 kg`.
3. **Khóa pin & vận hành ca:** Motion 2 chạy `2 giờ` đi bộ / `3 giờ` đứng; mọi kịch bản `> 3 giờ` bắt buộc nêu cơ chế **thay pin nóng dưới 60 giây** hoặc tự sạc.
4. **Khóa tên chip đối tác:** Bắt buộc ghi **Qualcomm Dragonwing IQ9/IQ10** (cấm ghi `Snapdragon`).
5. **Khóa giọng đọc Eleven v4:** Trường `prompt` chỉ chứa lời thoại sạch, **0 dấu ngoặc vuông `[...]`**; mọi chỉ dẫn nhịp điệu đưa sang trường `instructions` để tránh lỗi thử lại 23 lần đến 35,8 lần.
6. **Khóa tỷ lệ khung hình & trần Zod:** Khóa cứng `16:9 -> 16:9` hoặc `9:16 -> 9:16` (`Veo 3.1 Lite`, `4s`, `count: 1`) để tránh lỗi letterbox ~29%; mọi node `text` giới hạn `<= 8.000 ký tự`.

## 4. Luồng xuất kênh thực tế (CES 2027 & B2B LinkedIn)
- **Canva:** Chỉnh nhanh bố cục chữ, mã QR Booth #4901 và Safe-Zone.
- **Google Drive:** Bàn giao tệp LED 16:9 và 4 bản audio EN/VI/JA/DE cho đội thi công gian hàng.
- **Zernio (hoặc tải thủ công):** Dùng cho LinkedIn và YouTube vì Vita Dream hiện chưa hỗ trợ kết nối LinkedIn gốc.
