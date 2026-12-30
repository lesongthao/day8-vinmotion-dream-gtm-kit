/** Tab 4: Kịch bản phòng họp 60 phút, 6 thẻ đối đáp phản biện và hợp đồng Pilot 30 ngày. */

import { Printer } from "lucide-react";
import { DAY8_REPORT } from "@/data";

export function WarRoomTab() {
  return (
    <div className="space-y-6">
      <div className="grid gap-5 lg:grid-cols-2">
        <section className="min-w-0 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="m-0 text-lg font-bold text-slate-900 dark:text-slate-100">
              Kịch bản họp 60 phút
            </h2>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <Printer className="size-3.5" />
              <span>In 1 trang</span>
            </button>
          </div>
          <ol className="m-0 list-none divide-y divide-slate-100 p-0 text-xs dark:divide-slate-800">
            {DAY8_REPORT.meeting_agenda.map((row) => (
              <li key={row.slot} className="space-y-1 py-3 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="num-tabular font-bold text-indigo-700 dark:text-indigo-400">
                    {row.slot}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {row.owner}
                  </span>
                </div>
                <p className="m-0 leading-relaxed text-slate-700 dark:text-slate-200">{row.goal}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="min-w-0 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="m-0 mb-3 text-lg font-bold text-slate-900 dark:text-slate-100">
            Pilot 30 ngày và 4 cổng nghiệm thu
          </h2>
          <div className="space-y-3">
            {DAY8_REPORT.pilot_gates.map((item) => (
              <div
                key={item.gate}
                className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-800/60"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 dark:text-slate-100">{item.gate}</span>
                  <span className="text-[11px] font-semibold text-indigo-700 dark:text-indigo-400">
                    {item.week}
                  </span>
                </div>
                <p className="m-0 mt-1 leading-relaxed text-slate-600 dark:text-slate-200">
                  {item.criteria}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="space-y-3">
        <h2 className="m-0 text-lg font-bold text-slate-900 dark:text-slate-100">
          6 thẻ đối đáp phản biện theo vai trò
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DAY8_REPORT.objections.map((card) => (
            <article
              key={card.role}
              className="flex flex-col gap-2 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="w-fit rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                {card.role}
              </span>
              <p className="m-0 font-semibold text-slate-900 dark:text-slate-100">
                “{card.objection}”
              </p>
              <p className="m-0 leading-relaxed text-slate-600 dark:text-slate-200">
                {card.response}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
