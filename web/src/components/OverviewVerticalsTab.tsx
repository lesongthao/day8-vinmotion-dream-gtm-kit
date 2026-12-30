/** Tab 1: Tổng quan bằng chứng liên thông và 5 ngành thương mại B2B kèm hóa đơn 2 lớp. */

import { useState } from "react";
import { DAY8_REPORT, formatVnDecimal, formatVnInt } from "@/data";

export function OverviewVerticalsTab() {
  const [filter, setFilter] = useState<"all" | "wave1" | "wave2">("all");
  const { upstream, verticals } = DAY8_REPORT;

  const visible = verticals.filter((v) => {
    if (filter === "wave1") return v.priority === "Mũi nhọn 1";
    if (filter === "wave2") return v.priority !== "Mũi nhọn 1";
    return true;
  });

  const lineage = [
    `Day 1: ${formatVnInt(upstream.upstream_metrics.day1_smoke_credits)} cr chạy sống`,
    `Day 2: ${formatVnInt(upstream.upstream_metrics.day2_probe_credits)} cr qua 4 Probe`,
    `Day 3: Kappa ${formatVnDecimal(upstream.upstream_metrics.day3_judge_v2_kappa, 3)}`,
    `Day 4: tiết kiệm ${formatVnDecimal(upstream.upstream_metrics.day4_repair_saving_pct, 2)}% sửa lỗi`,
    `Day 6: LTV/CAC ${formatVnDecimal(upstream.upstream_metrics.day6_ltv_cac_ratio, 2)}x`,
  ];

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <p className="m-0 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              Liên thông trực tiếp Day 1 đến Day 7
            </p>
            <h2 className="m-0 text-lg font-bold text-slate-900 dark:text-slate-100">
              Triển khai GTM thực chiến cho {upstream.day7.customer_name}
            </h2>
            <p className="m-0 text-xs text-slate-600 dark:text-slate-400">
              Quy mô khởi điểm {formatVnInt(upstream.day7.entry_monthly_credits)} cr/tháng, mở rộng
              lên {formatVnInt(upstream.day7.scale_12m_monthly_credits)} cr/tháng sau 12 tháng.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {lineage.map((tag) => (
              <span
                key={tag}
                className="num-tabular rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="m-0 text-lg font-bold text-slate-900 dark:text-slate-100">
              5 ngành thương mại B2B và hóa đơn 2 lớp
            </h2>
            <p className="m-0 mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Lớp 1 gồm tạo ảnh, video/giọng đọc; Lớp 2 gồm tiền kiểm Tầng 0, kiểm định và duyệt tay.
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
            {(
              [
                { id: "all", label: "Tất cả (5)" },
                { id: "wave1", label: "Mũi nhọn 1 (2)" },
                { id: "wave2", label: "Đợt sau (3)" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFilter(btn.id)}
                className={`whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  filter === btn.id
                    ? "bg-indigo-600 text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-200 dark:hover:text-white"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <article
              key={item.id}
              className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded bg-indigo-50 px-2 py-0.5 text-[11px] font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                  {item.robot}
                </span>
                <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {item.priority}
                </span>
              </div>
              <div className="space-y-1">
                <h3 className="m-0 text-sm font-bold text-slate-900 dark:text-slate-100">
                  {item.name}
                </h3>
                <p className="m-0 text-xs leading-relaxed text-slate-600 dark:text-slate-200">
                  {item.headline}
                </p>
              </div>
              <p className="m-0 text-[11px] text-slate-500 dark:text-slate-400">
                Bàn giao: {item.deliverable}
              </p>

              <dl className="num-tabular mt-auto grid grid-cols-3 gap-2 rounded-md border border-slate-100 bg-slate-50 p-2.5 text-center text-[11px] dark:border-slate-800 dark:bg-slate-800/60">
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Lớp 1</dt>
                  <dd className="m-0 font-bold text-slate-900 dark:text-slate-100">
                    {formatVnInt(item.layer1_gen_credits)}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Lớp 2</dt>
                  <dd className="m-0 font-bold text-slate-900 dark:text-slate-100">
                    {formatVnInt(item.layer2_qc_credits)}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500 dark:text-slate-400">Tổng cr</dt>
                  <dd className="m-0 font-bold text-indigo-700 dark:text-indigo-400">
                    {formatVnInt(item.total_credits)}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
