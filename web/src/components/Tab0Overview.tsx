import { useRef, useState } from "react";
import { ArrowUpRight, Cpu, ExternalLink, Maximize2 } from "lucide-react";
import {
  AUDIT_HIGHLIGHTS,
  DAY7_COMPANION_URL,
  DREAM_REALITY_POINTS,
  IEEE_2026_PAPERS,
  LOCKED_SPECS_SUMMARY,
  TOP_THREE_WEDGES,
  VALUE_GAP_STEPS,
  VINGROUP_ROBOTICS_CLUSTER,
} from "../data/overviewData";
import type { TargetTabId } from "../data/warRoomData";
import { assetUrl } from "../lib/format";
import { AuditLightbox } from "./AuditLightbox";
import { NeoBadge, SectionHeader } from "./NeoPrimitives";

function ClusterAndSpecsSection() {
  return (
    <section className="grid gap-5 lg:grid-cols-12">
      <div className="neo-card flex flex-col gap-3 p-5 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <NeoBadge tone="main">Cụm 3 công ty Robotics Vingroup (2.500 tỷ đồng)</NeoBadge>
          <span className="text-xs font-extrabold text-black/75">Áp lực thương mại nội bộ</span>
        </div>
        <h3 className="text-lg font-extrabold text-black">
          Vì sao Product Marketing VinMotion chịu sức ép chốt pipeline B2B ngay quý tới?
        </h3>
        <div className="flex flex-col gap-2.5">
          {VINGROUP_ROBOTICS_CLUSTER.map((c) => (
            <article
              key={c.name}
              className={`border-2 border-black p-3 text-xs ${
                c.tone === "main" ? "bg-[#eef5ff]" : c.tone === "yellow" ? "bg-[#fffbe6]" : "bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <strong className="text-sm text-black">{c.name}</strong>
                <NeoBadge tone={c.tone}>{c.capital}</NeoBadge>
              </div>
              <p className="mt-1 text-black/85">Thành lập {c.founded}: {c.focus}.</p>
              <p className="mt-1 font-semibold text-black">{c.milestone}</p>
              <p className="mt-1 text-black/75">{c.implication}</p>
            </article>
          ))}
        </div>
        <p className="mt-auto border-2 border-black bg-[#ecfff5] p-2.5 text-xs font-bold text-black">
          Lãnh đạo TS. Nguyễn Trung Quân (CMU, MIT, ex-USC) cùng triết lý 3S (Self-standing, Self-charging, Stable) cực kỳ trọng bằng chứng khoa học và từ chối mọi ảnh AI bóp méo cơ khí.
        </p>
      </div>

      <div className="neo-card flex flex-col gap-3 p-5 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <NeoBadge tone="yellow">Bảng sự thật phần cứng đã khóa cứng</NeoBadge>
          <Cpu className="h-4 w-4 text-black" />
        </div>
        <h3 className="text-lg font-extrabold text-black">
          Thông số đối chiếu trực tiếp từ vinmotion.net và IEEE Humanoids 2026
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[440px] border-collapse border-2 border-black text-left text-xs">
            <thead>
              <tr className="bg-[#facc00]">
                <th className="border-2 border-black p-2">Hạng mục</th>
                <th className="border-2 border-black p-2">Motion 2</th>
                <th className="border-2 border-black p-2">MiniMotion</th>
              </tr>
            </thead>
            <tbody>
              {LOCKED_SPECS_SUMMARY.map((row) => (
                <tr key={row.label} className="bg-white">
                  <td className="border-2 border-black p-2 font-extrabold">{row.label}</td>
                  <td className="border-2 border-black p-2 text-black/85">{row.motion2}</td>
                  <td className="border-2 border-black p-2 text-black/85">{row.miniMotion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-auto border-2 border-black bg-[#eef5ff] p-3 text-xs">
          <p className="font-extrabold text-black">5 bài báo IEEE Humanoids 2026 (Santa Clara, CA):</p>
          <ul className="mt-1.5 space-y-1 text-black/85">
            {IEEE_2026_PAPERS.map((paper) => (
              <li key={paper.index} className={paper.highlight ? "font-bold text-[#1d63ed]" : ""}>
                {paper.index}. {paper.title} ({paper.relevance})
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function AuditEvidenceSection({ onOpenLightbox }: { onOpenLightbox: (idx: number, el: HTMLButtonElement | null) => void }) {
  return (
    <section className="neo-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <NeoBadge tone="red">Bằng chứng khảo sát trực tiếp ngày 30/12/2026</NeoBadge>
          <h3 className="mt-2 text-xl font-extrabold text-black">
            5 lỗ hổng thật trên vinmotion.net và dream.vita.day (Bấm ảnh để phóng to 1:1)
          </h3>
        </div>
        <a
          href={DAY7_COMPANION_URL}
          target="_blank"
          rel="noreferrer"
          className="neo-btn bg-[#eef5ff] px-3 py-1.5 text-xs text-black"
        >
          Xem đủ 18 ảnh kiểm toán ở Day 7
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {AUDIT_HIGHLIGHTS.map((item, idx) => (
          <article key={item.id} className="flex flex-col overflow-hidden border-2 border-black bg-white">
            <div className="flex items-center justify-between gap-2 border-b-2 border-black bg-[#f8fafc] px-3 py-2">
              <NeoBadge tone={item.severity}>{item.badge}</NeoBadge>
              <span className="text-[11px] font-bold text-black/70">{item.sourceLabel}</span>
            </div>
            <button
              type="button"
              onClick={(ev) => onOpenLightbox(idx, ev.currentTarget)}
              className="group relative block w-full cursor-pointer overflow-hidden border-b-2 border-black bg-black/5 text-left"
              aria-label={`Phóng to ảnh ${item.title}`}
            >
              <img
                src={assetUrl(item.imagePath)}
                alt={item.imageAlt}
                decoding="async"
                className="aspect-video w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <span className="neo-badge absolute right-2 bottom-2 bg-[#facc00] text-black">
                <Maximize2 className="h-3 w-3" />
                Phóng to
              </span>
            </button>
            <div className="flex flex-1 flex-col gap-1.5 p-3 text-xs">
              <h4 className="text-sm font-extrabold leading-snug text-black">{item.title}</h4>
              <p className="text-black/80">{item.finding}</p>
              <p className="mt-auto border-t-2 border-black/15 pt-2 font-bold text-[#049c54]">
                Xử lý ngay trong bộ này: {item.actionTaken}
              </p>
            </div>
          </article>
        ))}

        <article className="flex flex-col justify-between gap-3 border-2 border-black bg-[#fffbe6] p-4 text-xs">
          <div>
            <NeoBadge tone="yellow">Thực trạng Vita Dream (Đo C0 đến Day 6)</NeoBadge>
            <h4 className="mt-2 text-base font-extrabold text-black">4 dữ kiện sống chi phối toàn bộ giải pháp</h4>
          </div>
          <div className="flex flex-col gap-2">
            {DREAM_REALITY_POINTS.map((pt) => (
              <div key={pt.metric} className="border-2 border-black bg-white p-2.5">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="font-bold text-black/80">{pt.metric}</span>
                  <NeoBadge tone={pt.tone}>{pt.value}</NeoBadge>
                </div>
                <p className="mt-1 text-black/75">{pt.note}</p>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function ValueGapAndWedgesSection({ onJumpTab }: { onJumpTab: (tab: TargetTabId) => void }) {
  return (
    <section className="flex flex-col gap-5">
      <div className="neo-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-extrabold text-black">
            Khoảng trống giá trị chưa khai thác: Từ ~0 lên 115.000 credit/tháng trong 12 tháng
          </h3>
          <NeoBadge tone="green">Tăng trưởng 4 sóng</NeoBadge>
        </div>
        <div className="mt-4 flex flex-col gap-3">
          {VALUE_GAP_STEPS.map((step) => (
            <div key={step.stage} className="grid gap-2 md:grid-cols-12 md:items-center">
              <div className="text-xs font-extrabold text-black md:col-span-3">{step.stage}</div>
              <div className="md:col-span-5">
                <div className="h-7 w-full overflow-hidden border-2 border-black bg-[#eef5ff]">
                  <div
                    className={`flex h-full items-center px-2 text-xs font-extrabold whitespace-nowrap text-black ${step.barColor}`}
                    style={{ width: `${step.widthPct}%`, minWidth: "104px" }}
                  >
                    {step.creditsLabel}
                  </div>
                </div>
              </div>
              <p className="text-xs text-black/80 md:col-span-4">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {TOP_THREE_WEDGES.map((wedge) => (
          <article key={wedge.rank} className="neo-card flex flex-col gap-2.5 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <NeoBadge tone="main">{wedge.rank}</NeoBadge>
              <span className="text-xs font-extrabold text-[#1d63ed]">{wedge.monthlyCredits}</span>
            </div>
            <h4 className="text-base font-extrabold leading-snug text-black">{wedge.title}</h4>
            <p className="text-xs leading-relaxed text-black/85">
              <strong>Vì sao ngay bây giờ:</strong> {wedge.whyNow}
            </p>
            <p className="border-2 border-black bg-[#ecfff5] p-2.5 text-xs font-bold text-black">
              Tác động: {wedge.impactMetric}
            </p>
            <div className="mt-auto pt-1">
              <button
                type="button"
                onClick={() => onJumpTab(wedge.jumpTab)}
                className="neo-btn bg-[#facc00] px-3 py-1.5 text-xs text-black"
              >
                {wedge.jumpLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Tab0Overview({ onJumpTab }: { onJumpTab: (tab: TargetTabId) => void }) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function handleOpen(idx: number, el: HTMLButtonElement | null): void {
    triggerRef.current = el;
    setLightboxIdx(idx);
  }

  function handleClose(): void {
    setLightboxIdx(null);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        kicker="Tab 1: Hồ sơ khách hàng, Bằng chứng khảo sát & Top 3 cơ hội cốt lõi"
        title="Đủ 4/4 tiêu chí chấm điểm ngay trên 1 đường dẫn: Hiểu sâu VinMotion, thấy rõ khoảng trống, sẵn demo chốt Pilot"
        description="Khảo sát trực tiếp vinmotion.net và dream.vita.day ngày 30/12/2026: chỉ còn 6 ngày trước CES 2027 Booth #4901 cùng Qualcomm, trong khi kho mẫu R&D của Vita Dream đang có 0 mẫu Robotics."
      />

      <ClusterAndSpecsSection />
      <AuditEvidenceSection onOpenLightbox={handleOpen} />
      <ValueGapAndWedgesSection onJumpTab={onJumpTab} />

      {lightboxIdx !== null && (
        <AuditLightbox
          items={AUDIT_HIGHLIGHTS}
          activeIndex={lightboxIdx}
          onChangeIndex={setLightboxIdx}
          onClose={handleClose}
        />
      )}
    </div>
  );
}
