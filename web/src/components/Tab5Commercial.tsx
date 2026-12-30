import { useMemo, useState } from "react";
import { Layers, SlidersHorizontal, TrendingUp, Wrench } from "lucide-react";
import { DREAM_PRODUCT_RECOMMENDATIONS, EXPANSION_WAVES_12M } from "../data/scaleData";
import { formatVn } from "../lib/format";
import { runHonestTwoLayerRoi } from "../lib/roiEngine";
import { NeoBadge, SectionHeader } from "./NeoPrimitives";
import { RoiComparisonChart } from "./RoiComparisonChart";

export function Tab5Commercial() {
  const [kitsPerMonth, setKitsPerMonth] = useState<number>(12);
  const [languages, setLanguages] = useState<number>(4);
  const [precheckPct, setPrecheckPct] = useState<number>(95);
  const [traditionalCostM, setTraditionalCostM] = useState<number>(22);
  const [vndPerCredit, setVndPerCredit] = useState<number>(25);

  const roi = useMemo(
    () =>
      runHonestTwoLayerRoi({
        verticalKitsPerMonth: kitsPerMonth,
        languagesPerKit: languages,
        precheckAdoptionPct: precheckPct,
        traditionalCostPerKitM: traditionalCostM,
        vndPerCreditAssumption: vndPerCredit,
      }),
    [kitsPerMonth, languages, precheckPct, traditionalCostM, vndPerCredit]
  );

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        kicker="Tab 5: Động cơ thương mại hóa 12 tháng, Bộ kéo ROI 2 lớp & Đề xuất cho Vita Dream"
        title="Tính toán trung thực 2 lớp (Media + Điều phối), lộ trình 115.000 cr/tháng và 6 nâng cấp P0/P1/P2 cho sản phẩm Dream"
        description="Toàn bộ giả định chi phí đều công khai để khối Tài chính VinMotion tự kéo kiểm tra. Lộ trình mở rộng 4 sóng kết nối trực tiếp cầu nối VinFast x VinMotion (Day 5) và cơ chế Remix Playbook toàn Vingroup (Day 6)."
      />

      <section className="neo-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <NeoBadge tone="main">Bộ mô phỏng ROI 5 thanh trượt (Trung thực 2 lớp chi phí)</NeoBadge>
            <h3 className="mt-2 text-xl font-extrabold text-black sm:text-2xl">
              So sánh Chat tự do Naive Dream, Workflow Tối ưu Dream và Quay dựng Truyền thống
            </h3>
          </div>
          <div className="flex items-center gap-2 text-xs font-extrabold text-black">
            <SlidersHorizontal className="h-4 w-4" />
            <span>Tổng ấn phẩm/tháng: {formatVn(roi.totalDeliverables)} tài sản</span>
          </div>
        </div>

        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="border-2 border-black bg-[#eef5ff] p-4 space-y-4">
              <div>
                <div className="flex justify-between text-xs font-extrabold text-black">
                  <label htmlFor="slider-kits">1. Số bộ pitch ngành / tháng</label>
                  <span>{kitsPerMonth} bộ</span>
                </div>
                <input
                  id="slider-kits"
                  type="range"
                  min={2}
                  max={30}
                  step={1}
                  value={kitsPerMonth}
                  onChange={(e) => setKitsPerMonth(Number(e.target.value))}
                  className="neo-range mt-1.5"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-extrabold text-black">
                  <label htmlFor="slider-langs">2. Số ngôn ngữ thuyết minh (EN/VI/JA/DE)</label>
                  <span>{languages} ngôn ngữ</span>
                </div>
                <input
                  id="slider-langs"
                  type="range"
                  min={1}
                  max={6}
                  step={1}
                  value={languages}
                  onChange={(e) => setLanguages(Number(e.target.value))}
                  className="neo-range mt-1.5"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-extrabold text-black">
                  <label htmlFor="slider-precheck">3. Tỷ lệ áp dụng cổng Tiền kiểm 0 cr</label>
                  <span>{precheckPct}%</span>
                </div>
                <input
                  id="slider-precheck"
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={precheckPct}
                  onChange={(e) => setPrecheckPct(Number(e.target.value))}
                  className="neo-range mt-1.5"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs font-extrabold text-black">
                  <label htmlFor="slider-trad">4. Chi phí quay dựng truyền thống / bộ</label>
                  <span>{formatVn(traditionalCostM)} triệu đồng</span>
                </div>
                <input
                  id="slider-trad"
                  type="range"
                  min={10}
                  max={50}
                  step={2}
                  value={traditionalCostM}
                  onChange={(e) => setTraditionalCostM(Number(e.target.value))}
                  className="neo-range mt-1.5"
                />
              </div>

              <div className="border-t-2 border-black/15 pt-3">
                <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-extrabold text-black">
                  <label htmlFor="slider-vnd">5. Đơn giá quy đổi (Giả định lập kế hoạch)</label>
                  <span className="text-[#1d63ed]">{formatVn(vndPerCredit)} đồng/cr</span>
                </div>
                <input
                  id="slider-vnd"
                  type="range"
                  min={10}
                  max={60}
                  step={5}
                  value={vndPerCredit}
                  onChange={(e) => setVndPerCredit(Number(e.target.value))}
                  className="neo-range mt-1.5"
                />
                <p className="mt-1 text-[11px] font-semibold text-black/75">
                  Lưu ý minh bạch: Mức {formatVn(vndPerCredit)} đồng/cr là Giả định lập kế hoạch để đối chiếu ngân sách,
                  sẽ thay bằng đơn giá hợp đồng doanh nghiệp khi chốt ký.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="border-2 border-black bg-[#05e17a] p-3">
                <p className="font-bold text-black/80">Tiết kiệm so với quay truyền thống</p>
                <p className="mt-1 text-xl font-extrabold text-black">{formatVn(roi.netSavingsVsTraditionalM, 1)} tr/tháng</p>
                <p className="mt-0.5 font-bold text-black">Hệ số ROI: {formatVn(roi.roiMultiple, 1)}x</p>
              </div>
              <div className="border-2 border-black bg-[#facc00] p-3">
                <p className="font-bold text-black/80">Cắt lãng phí so với Chat tự do</p>
                <p className="mt-1 text-xl font-extrabold text-black">-{formatVn(roi.savingsPctVsNaive, 1)}%</p>
                <p className="mt-0.5 font-bold text-black">Giảm {formatVn(roi.savedCreditsVsNaive)} cr/tháng</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-7">
            <RoiComparisonChart
              naiveCostM={roi.naiveCostM}
              optimizedDreamCostM={roi.optimizedDreamCostM}
              traditionalCostM={roi.traditionalCostM}
            />

            <div className="border-2 border-black bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-black">
                <span>Phân rã chi phí 2 lớp theo từng mô hình (Tổng: {formatVn(roi.optimizedCredits)} cr/tháng)</span>
                <span className="text-[#049c54]">Điều phối hiện tại: {formatVn(roi.orchestrationRatePct, 1)}%</span>
              </div>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse border-2 border-black text-left text-xs">
                  <thead>
                    <tr className="bg-[#eef5ff]">
                      <th className="border-2 border-black p-2">Mô hình</th>
                      <th className="border-2 border-black p-2">Vai trò</th>
                      <th className="border-2 border-black p-2">Định mức</th>
                      <th className="border-2 border-black p-2 text-right">Credit/tháng</th>
                      <th className="border-2 border-black p-2 text-right">Tỷ trọng</th>
                    </tr>
                  </thead>
                  <tbody>
                    {roi.modelBreakdown.map((row) => (
                      <tr key={row.modelName}>
                        <td className="border-2 border-black p-2 font-extrabold whitespace-nowrap">{row.modelName}</td>
                        <td className="border-2 border-black p-2 text-black/85">{row.role}</td>
                        <td className="border-2 border-black p-2 whitespace-nowrap font-semibold">{row.unitCredits}</td>
                        <td className="border-2 border-black p-2 text-right font-extrabold">{formatVn(row.monthlyCredits)} cr</td>
                        <td className="border-2 border-black p-2 text-right font-bold">{formatVn(row.sharePct, 1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="neo-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-black" />
            <h3 className="text-xl font-extrabold text-black">
              Thang mở rộng 4 sóng trong 12 tháng (28.000 lên 115.000 cr/tháng, 6 lên 42+ nhân sự)
            </h3>
          </div>
          <NeoBadge tone="yellow">Cầu nối Day 5 & Remix Playbook Day 6</NeoBadge>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {EXPANSION_WAVES_12M.map((wave) => {
            const pct = Math.round((wave.creditsNumber / 115000) * 100);
            return (
              <article key={wave.wave} className="flex flex-col gap-2.5 border-2 border-black bg-[#eef5ff] p-4">
                <div className="flex items-center justify-between gap-2">
                  <NeoBadge tone="main">{wave.timeline}</NeoBadge>
                  <span className="text-xs font-extrabold text-black">{wave.seats}</span>
                </div>
                <h4 className="text-base font-extrabold text-black">{wave.wave}</h4>
                <p className="text-lg font-extrabold text-[#1d63ed]">{wave.creditsMonthly}</p>
                <div className="h-3 w-full border-2 border-black bg-white">
                  <div className="h-full bg-[#05e17a]" style={{ width: `${pct}%` }} />
                </div>
                <p className="text-xs leading-relaxed text-black/85">{wave.scope}</p>
                <p className="mt-auto border-t-2 border-black/15 pt-2 text-xs font-semibold text-black">
                  <Layers className="mr-1 inline h-3.5 w-3.5 text-[#049c54]" />
                  {wave.synergyBridge}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-black" />
            <h3 className="text-xl font-extrabold text-black">
              6 Đề xuất sản phẩm cụ thể gửi đội ngũ kỹ thuật Vita Dream (P0 / P1 / P2)
            </h3>
          </div>
          <NeoBadge tone="red">Đúc kết trực tiếp từ kiểm toán Day 1 đến Day 7</NeoBadge>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DREAM_PRODUCT_RECOMMENDATIONS.map((rec) => {
            const badgeTone = rec.priority === "P0" ? "red" : rec.priority === "P1" ? "yellow" : "white";
            return (
              <article key={rec.id} className="neo-card flex flex-col gap-2.5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <NeoBadge tone={badgeTone}>{rec.priority}</NeoBadge>
                  <span className="text-xs font-extrabold text-black/65">{rec.id}</span>
                </div>
                <h4 className="text-base font-extrabold text-black">{rec.title}</h4>
                <p className="text-xs text-black/80">
                  <strong>Bằng chứng kiểm toán:</strong> {rec.evidenceFromAudit}
                </p>
                <p className="text-xs text-black/85">
                  <strong>Giá trị cho VinMotion:</strong> {rec.vinMotionImpact}
                </p>
                <p className="mt-auto border-t-2 border-black/15 pt-2 text-xs font-bold text-[#1d63ed]">
                  Đặc tả đề xuất: {rec.concreteSpec}
                </p>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
