/** Tab 5: Mô phỏng ROI 12 tháng bằng 4 thanh trượt, biểu đồ cột SVG và thang 4 sóng mở rộng. */

import { useMemo, useState } from "react";
import { DAY8_REPORT, formatVnDecimal, formatVnInt, formatVndCompact } from "@/data";
import { computeRoiProjection } from "@/lib/physicsGuardrail";

export function RoiSimulatorTab() {
  const [kits, setKits] = useState(16);
  const [videoRatio, setVideoRatio] = useState(100);
  const [tier0Catch, setTier0Catch] = useState(85);
  const [vndPerCredit, setVndPerCredit] = useState(120);

  const roi = useMemo(
    () => computeRoiProjection(kits, videoRatio, tier0Catch, vndPerCredit),
    [kits, videoRatio, tier0Catch, vndPerCredit],
  );

  const maxVnd = Math.max(roi.agencyAnnualVnd, roi.dreamAnnualVnd, 1);
  const agencyBarPct = Math.round((roi.agencyAnnualVnd / maxVnd) * 100);
  const dreamBarPct = Math.max(3, Math.round((roi.dreamAnnualVnd / maxVnd) * 100));

  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-[1.05fr_1.15fr]">
        <section className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div>
            <h2 className="m-0 text-lg font-bold text-slate-900 dark:text-slate-100">
              Tham số mô phỏng ROI 12 tháng
            </h2>
            <p className="m-0 mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Đơn giá tham chiếu (đ/cr) và chi phí agency (12 tr đ/bộ) là giả định lập kế hoạch.
            </p>
          </div>

          <div className="space-y-4 text-xs">
            <label className="block space-y-1.5">
              <div className="flex justify-between font-medium">
                <span>Số bộ pitch B2B mỗi tháng</span>
                <span className="num-tabular font-bold text-indigo-700 dark:text-indigo-400">
                  {kits} bộ
                </span>
              </div>
              <input
                type="range"
                min={4}
                max={80}
                value={kits}
                onChange={(e) => setKits(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex justify-between font-medium">
                <span>Tỷ lệ bộ có video 4 giây (Veo 3.1 Lite)</span>
                <span className="num-tabular font-bold text-indigo-700 dark:text-indigo-400">
                  {videoRatio}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={10}
                value={videoRatio}
                onChange={(e) => setVideoRatio(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex justify-between font-medium">
                <span>Tỷ lệ lỗi chặn sớm ở Tầng 0 (0 cr)</span>
                <span className="num-tabular font-bold text-indigo-700 dark:text-indigo-400">
                  {tier0Catch}%
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={95}
                step={5}
                value={tier0Catch}
                onChange={(e) => setTier0Catch(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>

            <label className="block space-y-1.5">
              <div className="flex justify-between font-medium">
                <span>Đơn giá quy đổi giả định</span>
                <span className="num-tabular font-bold text-indigo-700 dark:text-indigo-400">
                  {formatVnInt(vndPerCredit)} đ/cr
                </span>
              </div>
              <input
                type="range"
                min={60}
                max={300}
                step={10}
                value={vndPerCredit}
                onChange={(e) => setVndPerCredit(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
          </div>
        </section>

        <section className="flex flex-col justify-between gap-4 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Credit mỗi tháng</div>
              <div className="num-tabular mt-1 text-lg font-bold text-slate-900 dark:text-slate-100">
                {formatVnInt(Math.round(roi.monthlyCredits))}
              </div>
            </div>
            <div className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
              <div className="text-[11px] text-slate-500 dark:text-slate-400">Tiết kiệm / năm</div>
              <div className="num-tabular mt-1 text-lg font-bold text-emerald-700 dark:text-emerald-400">
                {formatVndCompact(roi.savingsAnnualVnd)}
              </div>
            </div>
            <div className="col-span-2 rounded-md border border-indigo-200 bg-indigo-50 p-3 sm:col-span-1 dark:border-indigo-900 dark:bg-indigo-950/40">
              <div className="text-[11px] text-indigo-700 dark:text-indigo-300">Tỷ lệ tiết kiệm</div>
              <div className="num-tabular mt-1 text-lg font-bold text-indigo-700 dark:text-indigo-300">
                {formatVnDecimal(roi.savingsPct, 2)}%
              </div>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  Thuê agency truyền thống / năm
                </span>
                <span className="num-tabular font-bold">{formatVndCompact(roi.agencyAnnualVnd)}</span>
              </div>
              <div className="h-6 w-full overflow-hidden rounded bg-slate-100 dark:bg-slate-800">
                <div className="h-full rounded bg-slate-400 dark:bg-slate-500" style={{ width: `${agencyBarPct}%` }} />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  Vita Dream + Cổng Tầng 0 / năm
                </span>
                <span className="num-tabular font-bold text-indigo-700 dark:text-indigo-400">
                  {formatVndCompact(roi.dreamAnnualVnd)}
                </span>
              </div>
              <div className="h-6 w-full overflow-hidden rounded bg-slate-100 dark:bg-slate-800">
                <div className="h-full rounded bg-indigo-600 dark:bg-indigo-500" style={{ width: `${dreamBarPct}%` }} />
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="m-0 mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
          Thang mở rộng 4 sóng trong 12 tháng
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-[600px] w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-200">
              <tr>
                <th className="px-4 py-2.5 font-semibold">Giai đoạn</th>
                <th className="px-4 py-2.5 font-semibold">Nhóm sử dụng</th>
                <th className="px-4 py-2.5 text-right font-semibold">Số bộ / tháng</th>
                <th className="px-4 py-2.5 text-right font-semibold">Credit / tháng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {DAY8_REPORT.expansion_waves.map((wave) => (
                <tr key={wave.wave}>
                  <td className="whitespace-nowrap px-4 py-2.5 font-semibold text-slate-900 dark:text-slate-100">
                    {wave.wave}
                  </td>
                  <td className="px-4 py-2.5 text-slate-600 dark:text-slate-200">{wave.teams}</td>
                  <td className="num-tabular px-4 py-2.5 text-right">{wave.kits}</td>
                  <td className="num-tabular px-4 py-2.5 text-right font-bold text-indigo-700 dark:text-indigo-400">
                    {formatVnInt(wave.monthly_credits)} cr
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
