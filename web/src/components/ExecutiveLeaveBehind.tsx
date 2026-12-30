import { Printer } from "lucide-react";
import { PILOT_GATES_DAY8, PILOT_WEEKS_DAY8 } from "../data/warRoomData";
import { NeoBadge } from "./NeoPrimitives";

export function ExecutiveLeaveBehind() {
  return (
    <section className="neo-card print-only-sheet p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-black pb-4">
        <div>
          <NeoBadge tone="yellow">Bản tóm tắt 1 trang gửi lãnh đạo VinMotion (Executive Leave-Behind)</NeoBadge>
          <h3 className="mt-2 text-xl font-extrabold text-black">
            Đề xuất Pilot 30 ngày Vita Dream cho VinMotion: Sẵn sàng CES 2027 Booth #4901 & 5 ngành B2B
          </h3>
          <p className="mt-1 text-xs font-semibold text-black/75">
            Đơn vị đề xuất: Đội GTM Vita Dream (Lê Sông Thao, Mã HV 2A202603534) | Khách hàng: D1 VinMotion Product Marketing
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print neo-btn bg-[#05e17a] px-4 py-2 text-xs text-black sm:text-sm"
        >
          <Printer className="h-4 w-4" />
          In / Xuất PDF 1 trang
        </button>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-3">
        <div className="border-2 border-black bg-[#eef5ff] p-3.5 text-xs">
          <p className="font-extrabold text-[#1d63ed]">1. Nguyên tắc Tách 2 lớp Niềm tin</p>
          <p className="mt-1 text-black/85">
            Quay thật giữ nguyên cho kiểm định kỹ thuật 3S và SAVIOR. Vita Dream chỉ đảm nhận bối cảnh tiền bán hàng đa
            ngành và hội chợ, bắt buộc gắn nhãn AI Concept Visualization và khóa thông số 29 DoF / 330 Nm / 5 kg / 15 kg.
          </p>
        </div>
        <div className="border-2 border-black bg-[#ecfff5] p-3.5 text-xs">
          <p className="font-extrabold text-[#049c54]">2. Tác động tức thời trước CES 2027</p>
          <p className="mt-1 text-black/85">
            Sẵn 3 tệp pam.workflow v1 và 5 tệp Starter Pack nạp thẳng trong 48 giờ: xuất trọn bộ LED 16:9, Social 9:16, 4
            ngôn ngữ EN/VI/JA/DE cho Booth #4901 Together with Qualcomm và 4 bộ pitch ngành trong 2 ngày.
          </p>
        </div>
        <div className="border-2 border-black bg-[#fffbe6] p-3.5 text-xs">
          <p className="font-extrabold text-black">3. Kinh tế học 2 lớp minh bạch</p>
          <p className="mt-1 text-black/85">
            Hóa đơn 2 lớp khoảng 1.444 cr/bộ pitch (Media gốc 1.313 cr + điều phối tối ưu 10%), cắt giảm tới 58,4% lãng
            phí tái sinh lỗi so với chat tự do và tiết kiệm 78% thời gian so với quay hiện trường.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div>
          <h4 className="text-sm font-extrabold text-black">Lộ trình thực thi Pilot 4 tuần (Bắt đầu thứ Hai)</h4>
          <table className="mt-2 w-full border-collapse border-2 border-black text-left text-xs">
            <thead>
              <tr className="bg-[#facc00]">
                <th className="border-2 border-black p-2">Giai đoạn</th>
                <th className="border-2 border-black p-2">Trọng tâm</th>
                <th className="border-2 border-black p-2">Đầu ra nghiệm thu</th>
              </tr>
            </thead>
            <tbody>
              {PILOT_WEEKS_DAY8.map((w) => (
                <tr key={w.week} className="bg-white">
                  <td className="border-2 border-black p-2 font-extrabold whitespace-nowrap">{w.week}</td>
                  <td className="border-2 border-black p-2 font-bold">{w.milestone}</td>
                  <td className="border-2 border-black p-2 text-black/85">{w.deliverable}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div>
          <h4 className="text-sm font-extrabold text-black">4 Cổng nghiệm thu định lượng (Đạt đủ mới ký mở rộng)</h4>
          <table className="mt-2 w-full border-collapse border-2 border-black text-left text-xs">
            <thead>
              <tr className="bg-[#5294ff]">
                <th className="border-2 border-black p-2">Tiêu chí</th>
                <th className="border-2 border-black p-2">Mục tiêu chốt</th>
                <th className="border-2 border-black p-2">Nguồn đo</th>
              </tr>
            </thead>
            <tbody>
              {PILOT_GATES_DAY8.map((g) => (
                <tr key={g.gate} className="bg-white">
                  <td className="border-2 border-black p-2 font-bold">{g.gate}</td>
                  <td className="border-2 border-black p-2 font-extrabold text-[#049c54]">{g.exitTarget}</td>
                  <td className="border-2 border-black p-2 text-black/85">{g.verificationSource}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-black pt-3 text-xs font-bold text-black">
        <span>Hành động ngay sau buổi họp: Cung cấp 4 ảnh studio gốc Motion 2 + chỉ định 1 Kỹ sư R&D duyệt cổng cuối.</span>
        <span>Chốt mở rộng 12 tháng: 28.000 lên 115.000 cr/tháng (6 lên 42+ người dùng).</span>
      </div>
    </section>
  );
}
