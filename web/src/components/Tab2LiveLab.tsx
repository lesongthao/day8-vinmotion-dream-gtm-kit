import { useMemo, useState } from "react";
import { AlertOctagon, CheckCircle2, Download, ShieldCheck, Wrench } from "lucide-react";
import { GUARDRAIL_PRESETS } from "../data/labData";
import { downloadTextFile, formatVn } from "../lib/format";
import { evaluatePhysicalSpecGuardrail } from "../lib/guardrailEngine";
import { NeoBadge, SectionHeader } from "./NeoPrimitives";
import { StoryboardPlayer } from "./StoryboardPlayer";

export function Tab2LiveLab() {
  const [selectedPresetId, setSelectedPresetId] = useState<string>(GUARDRAIL_PRESETS[0].id);
  const [briefText, setBriefText] = useState<string>(GUARDRAIL_PRESETS[0].brief);

  const evaluation = useMemo(() => evaluatePhysicalSpecGuardrail(briefText), [briefText]);

  function handlePresetClick(presetId: string, text: string): void {
    setSelectedPresetId(presetId);
    setBriefText(text);
  }

  function handleApplyRepaired(): void {
    setBriefText(evaluation.repairedBrief);
  }

  function handleDownloadReport(): void {
    downloadTextFile("vinmotion_vita_qa_report_v2.json", evaluation.qaReportJson);
  }

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        kicker="Tab 3: Phòng thí nghiệm sống (Tiền kiểm 0 credit & Storyboard 16 giây)"
        title="Thử nghiệm trực tiếp tại bàn họp sáng thứ Năm: Gõ bất kỳ brief nào để kiểm tra động cơ 0 credit"
        description="Kỹ sư R&D và ban giám khảo có thể chọn 4 kịch bản mẫu hoặc gõ thẳng brief tiếng Việt/Anh tùy ý để kiểm chứng bộ luật khóa thông số vật lý (29 DoF, 5/15 kg, 130 cm, Dragonwing IQ9/IQ10, sạch [...], trần Zod 12.000 ký tự)."
      />

      <section className="neo-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <NeoBadge tone="green">Công cụ A: Động cơ Tiền kiểm vật lý tất định (0 credit, chạy tức thì)</NeoBadge>
            <h3 className="mt-2 text-xl font-extrabold text-black sm:text-2xl">
              Nhập tự do brief chiến dịch để kiểm tra cổng PASS / FIX và xuất tệp vita-qa-report/v2
            </h3>
          </div>
          <NeoBadge tone={evaluation.passed ? "green" : "red"}>
            Kết quả cổng if (op=equals): {evaluation.gateToken}
          </NeoBadge>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {GUARDRAIL_PRESETS.map((preset) => {
            const active = selectedPresetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetClick(preset.id, preset.brief)}
                className={`neo-btn px-3 py-2 text-xs ${active ? "bg-[#facc00] text-black" : "bg-white text-black"}`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-6">
            <label htmlFor="custom-brief-input" className="text-sm font-extrabold text-black">
              Ô nhập brief tự do (thử gõ: 80 kg, 40 khớp, Snapdragon, 12 giờ, [Giọng hào hứng], 100%):
            </label>
            <textarea
              id="custom-brief-input"
              rows={6}
              value={briefText}
              onChange={(e) => {
                setSelectedPresetId("custom");
                setBriefText(e.target.value);
              }}
              className="w-full border-2 border-black bg-[#eef5ff] p-3.5 text-sm leading-relaxed text-black"
              placeholder="Nhập brief quảng cáo hoặc kịch bản thuyết minh cho Motion 2 / MiniMotion..."
            />

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-black/80">
              <span>Độ dài hiện tại: {formatVn(evaluation.charCount)} / 12.000 ký tự an toàn Zod</span>
              <span>Tiết kiệm ước tính nhờ chặn sớm: {formatVn(evaluation.totalCreditsSaved)} cr</span>
            </div>

            <div className="border-2 border-black bg-[#ecfff5] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-black">Bản đề xuất tự sửa sạch lỗi (Sẵn sàng render):</span>
                <button
                  type="button"
                  onClick={handleApplyRepaired}
                  className="neo-btn bg-[#05e17a] px-3 py-1.5 text-xs text-black"
                >
                  <Wrench className="h-3.5 w-3.5" />
                  Áp dụng bản đã sửa vào ô trên
                </button>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-black">{evaluation.repairedBrief}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-extrabold text-black">
                Chẩn đoán quy tắc vật lý & chi phí ({evaluation.findings.length} phát hiện)
              </span>
              <button
                type="button"
                onClick={handleDownloadReport}
                className="neo-btn bg-[#5294ff] px-3.5 py-2 text-xs text-black"
              >
                <Download className="h-3.5 w-3.5" />
                Tải vita-qa-report/v2 (JSON)
              </button>
            </div>

            {evaluation.passed ? (
              <div className="border-2 border-black bg-[#05e17a] p-4 text-black">
                <div className="flex items-center gap-2 text-base font-extrabold">
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Đạt chuẩn 100%: Cổng trả về đúng 4 ký tự PASS</span>
                </div>
                <p className="mt-1.5 text-sm">
                  Brief đã tuân thủ đủ thông số phần cứng Motion 2 / MiniMotion, sạch chỉ dẫn Eleven v4 và có nhãn minh
                  bạch AI Concept Visualization. An toàn cấp phép chạy nhánh then sang Seedream 5.5 và Veo 3.1 Lite.
                </p>
              </div>
            ) : (
              <div className="flex max-h-[340px] flex-col gap-2.5 overflow-y-auto pr-1">
                {evaluation.findings.map((hit) => (
                  <div
                    key={hit.ruleId}
                    className={`border-2 border-black p-3.5 text-xs ${
                      hit.severity === "BLOCK" ? "bg-[#fff2f2]" : "bg-[#fffbe6]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-extrabold text-black">
                        {hit.severity === "BLOCK" ? (
                          <AlertOctagon className="h-4 w-4 text-[#ff4d50]" />
                        ) : (
                          <ShieldCheck className="h-4 w-4 text-[#d97706]" />
                        )}
                        {hit.title}
                      </span>
                      <NeoBadge tone={hit.severity === "BLOCK" ? "red" : "yellow"}>
                        {hit.severity === "BLOCK" ? "Chặn cứng" : "Rủi ro chi phí"}
                      </NeoBadge>
                    </div>
                    <p className="mt-1.5 text-black/85">{hit.detail}</p>
                    <p className="mt-1 font-bold text-black">
                      Hướng sửa: {hit.fixAction} (Tiết kiệm ~{formatVn(hit.estimatedCreditSaved)} cr)
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <StoryboardPlayer />
    </div>
  );
}
