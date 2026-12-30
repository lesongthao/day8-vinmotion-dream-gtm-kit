# Day 8 (Bản Hoàn Thiện Cuối): Phòng Tác Chiến GTM & Bộ Demo Thực Chiến Vita Dream cho VinMotion (D1)

- **Trang tương tác trực tiếp (Day 8):** https://lesongthao.github.io/day8-vinmotion-dream-gtm-kit/
- **Báo cáo khảo sát đồng hành (Day 7):** https://lesongthao.github.io/day7-vinmotion-dream-discovery/
- **Học viên thực hiện:** Lê Sông Thao (Mã HV: `2A202603534`, AI Thực chiến VinUni & Vingroup Khóa 5 Level 3)
- **Khách hàng mục tiêu:** D1 VinMotion, Product Marketing (Trình diễn năng lực robot hình người và ứng dụng thương mại, chuẩn bị 6 ngày trước CES 2027 Booth #4901 Together with Qualcomm)

## 1. Cấu trúc 6 phân khu tương tác chính (tự đứng vững đủ 4/4 tiêu chí chấm điểm)

1. **Tab 1 (Hồ sơ khách hàng & Top 3 cơ hội cốt lõi):** Chân dung VinMotion và cụm 3 công ty Robotics Vingroup (`2.500 tỷ đồng`), bảng thông số khóa cứng `Motion 2` / `MiniMotion`, 5 bài báo IEEE Humanoids 2026 (nổi bật `SAVIOR`), 5 ảnh chụp bằng chứng khảo sát trực tiếp ngày 30/12/2026 (`vinmotion.net` và kho mẫu R&D `dream.vita.day` có 0 mẫu Robotics) kèm Lightbox phóng 1:1, khoảng trống giá trị `0 -> 115.000 cr/tháng` và Top 3 cơ hội mũi nhọn.
2. **Tab 2 (Triển lãm 5 ngành thương mại & Thanh kéo Trước/Sau):** Banner khẩn cấp CES 2027 Booth #4901 (ảnh chụp thật từ `vinmotion.net`), rèm kéo so sánh trực tiếp giữa ảnh AI tự do bị R&D bác bỏ và ảnh Vita Dream khóa `product_lock`, cùng 5 ngành B2B kèm hóa đơn 2 lớp (`~1.444 cr/bộ pitch`).
3. **Tab 3 (Phòng thí nghiệm sống):** Động cơ Tiền kiểm vật lý tất định `0 credit` cho phép nhập tự do bất kỳ brief tiếng Việt/Anh nào, bắt lỗi tải trọng (`>15 kg`), `DoF` (`29` vs `24`), chiều cao MiniMotion (`130 cm`), pin `>3h` thiếu thay pin nóng `<60s`, chip `Snapdragon` vs `Qualcomm Dragonwing IQ9/IQ10`, `[...]` TTS, thiếu `AI Concept Visualization` và giới hạn Zod `12.000` ký tự, xuất tệp `vita-qa-report/v2` JSON; đi kèm trình phát Storyboard 16 giây (`4 x 4s Veo 3.1 Lite`).
4. **Tab 4 (Kho Workflow `pam.workflow` v1, Bằng chứng nạp sống & Starter Pack):** Sơ đồ DAG SVG tương tác kèm bộ soi chi tiết nút cho 3 tệp Workflow tương thích 100% schema trực tiếp (`12`, `10`, `9` nodes), khu vực **Bằng chứng Nạp Sống 0 lỗi trên Canvas `dream.vita.day` (30/12/2026)** gồm 3 ảnh chụp thực tế có Lightbox phóng to 1:1 và giải thích `2 bước cần thiết lập`, cùng 5 tệp Starter Pack tải hoặc xem trước trực tiếp.
5. **Tab 5 (Phòng tác chiến sáng thứ Năm):** Kịch bản điều hành 60 phút, bộ gợi ý cấu hình `M2Basic / M2Advanced / M2Ultra`, 6 thẻ đối đáp phản biện theo vai trò có nút nhảy thẳng sang bằng chứng, hợp đồng Pilot 30 ngày (4 tuần x 4 cổng định lượng) và bản tóm tắt 1 trang in PDF (`window.print()`).
6. **Tab 6 (Thương mại hóa 12 tháng & ROI 2 lớp):** Bộ mô phỏng 5 thanh trượt (công khai giả định `đồng/cr`), biểu đồ SVG 3 cột so sánh, thang mở rộng 4 sóng (`28.000 -> 115.000 cr/tháng`, `6 -> 42+` người dùng) và 6 đề xuất sản phẩm `P0 / P1 / P2` gửi đội ngũ Vita Dream.

## 2. Tài nguyên tải xuống đi kèm (`web/public/`)

- **Workflow `pam.workflow` v1 (3 tệp):**
  - `workflows/vinmotion_vertical_pitch_workflow.json` (12 nodes)
  - `workflows/vinmotion_ces2027_rapid_workflow.json` (10 nodes)
  - `workflows/vinmotion_ieee_paper_to_social_workflow.json` (9 nodes)
- **Starter Pack (5 tệp):** `SKILL.md`, `motion2_truth_sheet.md`, `minimotion_truth_sheet.md`, `vinmotion_brand_guidelines.md`, `vinmotion_assets_manifest.json`
- **Bằng chứng nạp sống trên `dream.vita.day` (3 tệp PNG, 1024x640):** `live_proof/dream_canvas_vertical_12steps.png` (Workflow ID `7373b750-98e6-4940-a6aa-97ba55e66c03`), `live_proof/dream_canvas_ces2027_10steps.png` (Workflow ID `6ad64f2c-bc94-4ce9-9f28-0e8fad827055`), `live_proof/dream_workflows_list_live.png`
- **Bằng chứng khảo sát thực địa 30/12/2026 (5 tệp PNG):** `audit_highlights/minimotion_empty_page.png`, `audit_highlights/vi_broken_locale.png`, `audit_highlights/contact_zero_forms.png`, `audit_highlights/careers_raas_clue.png`, `audit_highlights/dream_rd_zero_robotics.png`
- **Tài sản thị giác (7 tệp):** `demos/vinmotion_factory.jpg`, `demos/vinmotion_hospitality.jpg`, `demos/vinmotion_teleop.jpg`, `demos/vinmotion_patrol.jpg`, `demos/vinmotion_minimotion.jpg`, `demos/vinmotion_naive_ai_fail.jpg`, `demos/vinmotion_ces2027_live.png`

## 3. Kiểm chứng cục bộ

```powershell
python -X utf8 -B scripts/validate_day8.py
cd web
node --experimental-strip-types --test tests/logic.test.ts
npm run build
```
