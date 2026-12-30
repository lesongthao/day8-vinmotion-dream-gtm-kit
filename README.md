# Day 8: Bộ tác chiến GTM và tiền kiểm vật lý VinMotion

Sản phẩm xây mới độc lập kế thừa trực tiếp hợp đồng `day7-vinmotion-discovery-contract/v1` và dữ liệu thực nghiệm **Day 1 đến Day 6**.

- **Trang trực tuyến (GitHub Pages):** `https://lesongthao.github.io/day8-vinmotion-dream-gtm-kit/`
- **Tệp Workflow mẫu:** `assets/day8/vinmotion-day8-gtm-workflow.json` (`9 bước / 8 cạnh`, đạt kiểm định chéo lược đồ `pam.workflow v1` Day 2)

## 5 phân khu chính
1. **5 ngành B2B:** Sản xuất, Khách sạn, Giáo dục, Kho vận và Bán lẻ kèm hóa đơn credit 2 lớp.
2. **Tiền kiểm vật lý 0 credit:** 8 quy tắc tất định khóa tải trọng, `29 DoF`, `MiniMotion 130 cm`, thay pin nóng `< 60 giây`, chip `Qualcomm Dragonwing IQ9/IQ10`, thẻ `[...]`, nhãn AI và giới hạn `12.000` ký tự; xuất JSON `vita-qa-report/v2`.
3. **Workflow 9 bước:** Sơ đồ SVG tương tác, soi chi tiết từng bước và tải tệp JSON chuẩn `pam.workflow v1`.
4. **Phòng họp và Pilot:** Agenda 60 phút, 6 thẻ đối đáp phản biện theo vai trò, 4 cổng nghiệm thu Pilot 30 ngày và in tóm tắt 1 trang.
5. **Mô phỏng ROI:** 4 thanh trượt tương tác, biểu đồ cột so sánh Agency vs Vita Dream và thang mở rộng 4 sóng (`24.000` đến `112.000 cr/tháng`).

## Chạy cục bộ và kiểm thử

```powershell
python -X utf8 -B -m vinmotion_gtm.build_artifacts
python -X utf8 -B -m pytest -v

cd web
npm ci
npm run build
```
