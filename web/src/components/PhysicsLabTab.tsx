/** Tab 2: Phòng thử tiền kiểm vật lý và pháp lý 0 credit cho kịch bản VinMotion. */

import { useMemo, useState } from "react";
import { Download } from "lucide-react";
import { DAY8_REPORT } from "@/data";
import { auditVinMotionBrief } from "@/lib/physicsGuardrail";

export function PhysicsLabTab() {
  const defaultSample = DAY8_REPORT.sample_briefs[1] ?? DAY8_REPORT.sample_briefs[0];
  const [text, setText] = useState(defaultSample.text);
  const report = useMemo(() => auditVinMotionBrief(text), [text]);

  const downloadReport = () => {
    const blob = new Blob([JSON.stringify(report, null, 2) + "\n"], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "vita-qa-report-v2.json";
    document.body.append(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const verdictStyle =
    report.verdict === "PASS"
      ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
      : report.verdict === "WARN"
        ? "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/50 dark:text-amber-300"
        : "border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/50 dark:text-rose-300";

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="m-0 text-lg font-bold text-slate-900 dark:text-slate-100">
              Phòng thử tiền kiểm vật lý 0 credit
            </h2>
            <p className="m-0 mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Chạy đủ 8 cổng khóa cứng thông số Motion 2, MiniMotion, thẻ TTS và nhãn AI.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded-md border px-2.5 py-1 text-xs font-bold ${verdictStyle}`}>
              {report.verdict === "PASS"
                ? "Đạt (PASS)"
                : report.verdict === "WARN"
                  ? "Cảnh báo (WARN)"
                  : "Chặn (BLOCK)"}
            </span>
            <button
              type="button"
              onClick={downloadReport}
              className="inline-flex items-center gap-1.5 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700"
            >
              <Download className="size-3.5" />
              <span>Xuất JSON v2</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {DAY8_REPORT.sample_briefs.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => setText(sample.text)}
              className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              {sample.label}
            </button>
          ))}
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label htmlFor="vm-brief-input" className="font-semibold text-slate-800 dark:text-slate-200">
                Nhập brief tiếng Việt hoặc tiếng Anh
              </label>
              <span className="num-tabular text-slate-500 dark:text-slate-400">
                {report.char_count} / 12.000 ký tự
              </span>
            </div>
            <textarea
              id="vm-brief-input"
              rows={6}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white p-3 text-sm leading-relaxed text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                Kết quả đối chiếu ({report.block_count} chặn, {report.warn_count} cảnh báo)
              </span>
              <span className="num-tabular font-semibold text-emerald-700 dark:text-emerald-400">
                0 credit tiêu thụ
              </span>
            </div>
            {report.findings.length === 0 ? (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
                Kịch bản tuân thủ đủ 8 quy tắc vật lý, thẻ giọng đọc và nhãn minh họa ý tưởng AI.
              </div>
            ) : (
              <div className="max-h-60 space-y-2 overflow-y-auto pr-1">
                {report.findings.map((f, idx) => (
                  <article
                    key={`${f.rule_id}-${idx}`}
                    className={`rounded-lg border p-3 text-xs ${
                      f.severity === "BLOCK"
                        ? "border-rose-200 bg-rose-50/70 dark:border-rose-900 dark:bg-rose-950/30"
                        : "border-amber-200 bg-amber-50/70 dark:border-amber-900 dark:bg-amber-950/30"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 font-bold">
                      <span>{f.rule_id}</span>
                      <span>{f.severity === "BLOCK" ? "Chặn cứng" : "Cảnh báo"}</span>
                    </div>
                    <p className="m-0 mt-1 text-slate-700 dark:text-slate-200">
                      Cụm khớp: “{f.matched}”
                    </p>
                    <p className="m-0 mt-1 text-slate-600 dark:text-slate-200">{f.fix}</p>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="m-0 mb-3 text-sm font-bold text-slate-900 dark:text-slate-100">
          Danh mục 8 quy tắc kiểm tra
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-[600px] w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
            <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800 dark:text-slate-200">
              <tr>
                <th className="px-3 py-2 font-semibold">Mã cổng</th>
                <th className="px-3 py-2 font-semibold">Mức độ</th>
                <th className="px-3 py-2 font-semibold">Nội dung chặn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {DAY8_REPORT.guardrail_rules.map((r) => (
                <tr key={r.id}>
                  <td className="whitespace-nowrap px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                    {r.id}
                  </td>
                  <td className="whitespace-nowrap px-3 py-2">
                    <span
                      className={
                        r.severity === "BLOCK"
                          ? "font-semibold text-rose-700 dark:text-rose-400"
                          : "font-semibold text-amber-700 dark:text-amber-400"
                      }
                    >
                      {r.severity === "BLOCK" ? "Chặn cứng" : "Cảnh báo"}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-200">{r.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
