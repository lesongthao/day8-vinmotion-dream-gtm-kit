---
name: vinmotion-physical-ai-playbook
version: 2.0.0
owner: Product Marketing & Robotics R&D (VinMotion - Vingroup)
target_platform: Vita Dream (dream.vita.day)
purpose: Giai quyet nut that bo nho ca nhan (Ghi nho 3/30, khong chia se theo brand) bang Playbook nap luy tien (Lazy-Loaded SKILL.md) dung chung cho toan doi ngu.
---

# VinMotion Physical AI Creative Playbook (SKILL.md)

## 1. Nguyen tac vang "Tach 2 lop Niem tin" (Two-Layer Trust Split)
- **Lop 1 (Chung nhan ky thuat R&D):** Luon dung video quay that va telemetry thuc nghiem (bai test 3S, IEEE Humanoids 2026, kiem dinh an toan). Tuyet doi khong dung AI gia lap bang chung do dac.
- **Lop 2 (Tien ban hang da nganh & Hoi cho - Vita Dream):** Dung Dream de chuyen 1 bo anh studio/CAD goc cua Motion 2 hoac MiniMotion thanh bo chao hang 4 nganh (Nha may, Khach san, Teleop VN-US, Tuan tra) va bo an pham CES 2027 Booth #4901 da ngon ngu.
- **Nhan minh bach bat buoc:** Moi anh va video sinh tu Dream phai mang nhan `AI Concept Visualization` o goc an toan.

## 2. Co che nap luy tien (Lazy-Loading) chong tran ngu canh & tiet kiem 60% credit dieu phoi
Chi doc tep tham chieu can thiet truoc khi sinh media:
1. Lam noi dung ve **Motion 2** (`M2Basic` / `M2Advanced` / `M2Ultra`) -> Doc `starter-pack/motion2_truth_sheet.md`.
2. Lam noi dung ve **MiniMotion** (STEM / Dai hoc / Nghien cuu) -> Doc `starter-pack/minimotion_truth_sheet.md`.
3. Chuan bi su kien **CES 2027 Booth #4901** hoac dong thuong hieu Qualcomm -> Doc `starter-pack/vinmotion_brand_guidelines.md`.
4. Khoa hinh dang san pham trong Sandbox -> Nap `starter-pack/vinmotion_assets_manifest.json` thay cho tep `brand/assets.json` rong `{}`.

## 3. 6 Cong bao ve bat bien (0-Credit Pre-Flight)
1. **Khoa tai trong tay:** Motion 2 dinh muc `5 kg`, dinh `15 kg`. Khong gop bai test chiu luc khung toan than `40 kg` thanh tai nang tay.
2. **Khoa bac tu do & chieu cao:** Motion 2 = `29 DoF`, `1.632 mm`, `63 +- 1 kg`. MiniMotion = `24 DoF`, `130 cm`, `38 kg`.
3. **Khoa pin & van hanh ca:** Motion 2 chay `2 gio` di bo / `3 gio` dung; moi kich ban `> 3 gio` bat buoc neu co che **thay pin nong duoi 60 giay** hoac tu sac.
4. **Khoa ten chip doi tac:** Bat buoc ghi **Qualcomm Dragonwing IQ9/IQ10** (cam ghi `Snapdragon`).
5. **Khoa giong doc Eleven v4:** Truong `prompt` chi chua loi thoai sach, **0 dau ngoac vuong `[...]`**; moi chi dan nhip dieu dua sang truong `instructions` de tranh loi thu lai 23x-35,8x.
6. **Khoa ty le khung hinh & Zod cap:** Khoa cung `16:9 -> 16:9` hoac `9:16 -> 9:16` (`Veo 3.1 Lite`, `4s`, `count: 1`) de tranh loi letterbox ~29%; moi node `text` gioi han `<= 8.000 ky tu`.

## 4. Luong xuat kenh thuc te (CES 2027 & B2B LinkedIn)
- **Canva:** Chinh nhanh bo cuc chu, ma QR Booth #4901 va Safe-Zone.
- **Google Drive:** Ban giao file LED 16:9 va 4 ban audio EN/VI/JA/DE cho doi thi cong gian hang.
- **Zernio (hoac tai thu cong):** Dung cho LinkedIn va YouTube vi Vita Dream hien chua ho tro ket noi LinkedIn goc.
