import { useState } from "react";
import { ArrowUpRight, Clock, Cpu, ShieldQuestion } from "lucide-react";
import {
  MOTION2_TIER_OPTIONS,
  STAKEHOLDER_BATTLECARDS,
  THURSDAY_RUNBOOK,
  recommendMotion2Tier,
  type TargetTabId,
} from "../data/warRoomData";
import { ExecutiveLeaveBehind } from "./ExecutiveLeaveBehind";
import { NeoBadge, SectionHeader } from "./NeoPrimitives";

interface Tab4WarRoomProps {
  onJumpTab: (tab: TargetTabId) => void;
}

export function Tab4WarRoom({ onJumpTab }: Tab4WarRoomProps) {
  const [useCase, setUseCase] = useState<"hospitality" | "factory" | "teleop">("factory");
  const [sdkNeed, setSdkNeed] = useState<"standard" | "custom" | "full_research">("custom");
  const [connectivity, setConnectivity] = useState<"local" | "enterprise" | "cross_border">("enterprise");

  const recommendedKey = recommendMotion2Tier(useCase, sdkNeed, connectivity);
  const recommendedTier = MOTION2_TIER_OPTIONS[recommendedKey];

  return (
    <div className="flex flex-col gap-6">
      <div className="no-print">
        <SectionHeader
          kicker="Tab 4: Phòng tác chiến sáng thứ Năm (6 ngày trước CES 2027)"
          title="Mở link là trình bày sống, hóa giải 6 nhóm phản biện và chốt Pilot 30 ngày ngay tại bàn họp"
          description="Kịch bản 60 phút có câu mở lời chuẩn kỹ sư, 6 thẻ đối đáp gắn nút nhảy thẳng sang bằng chứng sống, bộ chọn cấu hình Motion 2 (lấp lỗ hổng chưa có bộ chọn gói trên vinmotion.net) và bản in 1 trang."
        />
      </div>

      <section className="no-print neo-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-extrabold text-black">Kịch bản điều hành 60 phút buổi gặp sáng thứ Năm</h3>
          <NeoBadge tone="yellow">4 chặng tác chiến trực tiếp</NeoBadge>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {THURSDAY_RUNBOOK.map((step) => (
            <article key={step.phase} className="flex flex-col gap-2.5 border-2 border-black bg-[#eef5ff] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <NeoBadge tone="main">{step.phase}</NeoBadge>
                <span className="inline-flex items-center gap-1 text-xs font-extrabold text-black">
                  <Clock className="h-3.5 w-3.5" />
                  {step.timeRange}
                </span>
              </div>
              <h4 className="text-base font-extrabold text-black">{step.title}</h4>
              <p className="border-2 border-black bg-white p-2.5 text-xs italic leading-relaxed text-black">
                &ldquo;{step.openingLine}&rdquo;
              </p>
              <p className="text-xs text-black/85">
                <strong>Tín hiệu chốt chặng:</strong> {step.closingSignal}
              </p>
              <div className="mt-auto pt-1">
                <button
                  type="button"
                  onClick={() => onJumpTab(step.screenTab)}
                  className="neo-btn bg-[#facc00] px-3 py-1.5 text-xs text-black"
                >
                  Mở màn hình: {step.screenToOpen}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="no-print neo-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <NeoBadge tone="green">Tiện ích bổ trợ thực chiến: Giải quyết thiếu bộ chọn gói trên vinmotion.net</NeoBadge>
            <h3 className="mt-2 text-xl font-extrabold text-black">
              Bộ gợi ý cấu hình Motion 2 (M2Basic / M2Advanced / M2Ultra) kèm gói Pitch Dream tương ứng
            </h3>
          </div>
          <Cpu className="h-6 w-6 text-black" />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-7">
            <div>
              <p className="text-xs font-extrabold text-black">1. Bối cảnh triển khai thương mại chính:</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setUseCase("hospitality")}
                  className={`neo-btn px-3 py-1.5 text-xs ${useCase === "hospitality" ? "bg-[#5294ff]" : "bg-white"}`}
                >
                  Lễ tân & Khách sạn 5 sao
                </button>
                <button
                  type="button"
                  onClick={() => setUseCase("factory")}
                  className={`neo-btn px-3 py-1.5 text-xs ${useCase === "factory" ? "bg-[#5294ff]" : "bg-white"}`}
                >
                  Nhà máy & Tuần tra an ninh
                </button>
                <button
                  type="button"
                  onClick={() => setUseCase("teleop")}
                  className={`neo-btn px-3 py-1.5 text-xs ${useCase === "teleop" ? "bg-[#5294ff]" : "bg-white"}`}
                >
                  Teleoperation VN-US & Lab AI
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold text-black">2. Mức độ tùy biến phần mềm & SDK:</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSdkNeed("standard")}
                  className={`neo-btn px-3 py-1.5 text-xs ${sdkNeed === "standard" ? "bg-[#facc00]" : "bg-white"}`}
                >
                  Kịch bản cài sẵn tiêu chuẩn
                </button>
                <button
                  type="button"
                  onClick={() => setSdkNeed("custom")}
                  className={`neo-btn px-3 py-1.5 text-xs ${sdkNeed === "custom" ? "bg-[#facc00]" : "bg-white"}`}
                >
                  SDK tùy biến quy trình nhà máy
                </button>
                <button
                  type="button"
                  onClick={() => setSdkNeed("full_research")}
                  className={`neo-btn px-3 py-1.5 text-xs ${sdkNeed === "full_research" ? "bg-[#facc00]" : "bg-white"}`}
                >
                  Toàn quyền SDK & Human-in-the-Loop
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold text-black">3. Yêu cầu kết nối và độ trễ điều khiển:</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setConnectivity("local")}
                  className={`neo-btn px-3 py-1.5 text-xs ${connectivity === "local" ? "bg-[#05e17a]" : "bg-white"}`}
                >
                  Nội bộ tại sảnh / triển lãm
                </button>
                <button
                  type="button"
                  onClick={() => setConnectivity("enterprise")}
                  className={`neo-btn px-3 py-1.5 text-xs ${connectivity === "enterprise" ? "bg-[#05e17a]" : "bg-white"}`}
                >
                  Mạng công nghiệp toàn nhà máy
                </button>
                <button
                  type="button"
                  onClick={() => setConnectivity("cross_border")}
                  className={`neo-btn px-3 py-1.5 text-xs ${connectivity === "cross_border" ? "bg-[#05e17a]" : "bg-white"}`}
                >
                  Xuyên biên giới độ trễ thấp (VN-US)
                </button>
              </div>
            </div>
          </div>

          <div className="border-2 border-black bg-[#ecfff5] p-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-black/70">Gợi ý cấu hình tối ưu</span>
              <NeoBadge tone="main">{recommendedTier.tier}</NeoBadge>
            </div>
            <h4 className="mt-2 text-base font-extrabold text-black">{recommendedTier.headline}</h4>
            <ul className="mt-2.5 space-y-1.5 text-xs text-black/85">
              <li>
                <strong>Nền tảng xử lý:</strong> {recommendedTier.computeSpec}
              </li>
              <li>
                <strong>Ứng dụng phù hợp:</strong> {recommendedTier.targetUseCases}
              </li>
              <li>
                <strong>Bộ Pitch Vita Dream khớp sẵn:</strong> {recommendedTier.matchingDreamKit}
              </li>
              <li>
                <strong>Workflow khuyên dùng:</strong> {recommendedTier.recommendedWorkflow}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="no-print flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-extrabold text-black">6 Thẻ đối đáp phản biện theo từng vai trò (Bấm nhảy thẳng tới bằng chứng)</h3>
          <NeoBadge tone="red">Chuẩn tư duy kỹ thuật R&D</NeoBadge>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STAKEHOLDER_BATTLECARDS.map((card) => (
            <article key={card.id} className="neo-card flex flex-col gap-2.5 p-4">
              <div className="flex items-center gap-2 text-sm font-extrabold text-black">
                <ShieldQuestion className="h-4 w-4 shrink-0 text-[#ff4d50]" />
                <span>{card.role}</span>
              </div>
              <p className="border-2 border-black bg-[#fff2f2] p-2.5 text-xs font-semibold text-black">
                Nỗi lo chính: {card.concern}
              </p>
              <p className="text-xs leading-relaxed text-black/85">
                <strong>Phản hồi trực diện:</strong> {card.engineerGradeResponse}
              </p>
              <div className="mt-auto pt-1">
                <button
                  type="button"
                  onClick={() => onJumpTab(card.jumpTab)}
                  className="neo-btn bg-white px-3 py-1.5 text-xs text-black"
                >
                  {card.liveProofLabel}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ExecutiveLeaveBehind />
    </div>
  );
}
