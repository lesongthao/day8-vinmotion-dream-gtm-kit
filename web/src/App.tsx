import { useState } from "react";
import {
  Briefcase,
  Compass,
  ExternalLink,
  FlaskConical,
  GitBranch,
  Images,
  TrendingUp,
} from "lucide-react";
import { DAY8_HERO_KPIS } from "./data/galleryData";
import type { TargetTabId } from "./data/warRoomData";
import { NeoBadge } from "./components/NeoPrimitives";
import { Tab0Overview } from "./components/Tab0Overview";
import { Tab1Gallery } from "./components/Tab1Gallery";
import { Tab2LiveLab } from "./components/Tab2LiveLab";
import { Tab3Workflows } from "./components/Tab3Workflows";
import { Tab4WarRoom } from "./components/Tab4WarRoom";
import { Tab5Commercial } from "./components/Tab5Commercial";

const DAY7_REPORT_URL = "https://lesongthao.github.io/day7-vinmotion-dream-discovery/";

const TABS: { id: TargetTabId; label: string; shortLabel: string; icon: typeof Images }[] = [
  { id: "overview", label: "1. Hồ sơ & Cơ hội", shortLabel: "1. Hồ sơ", icon: Compass },
  { id: "gallery", label: "2. Triển lãm & Trước/Sau", shortLabel: "2. Triển lãm", icon: Images },
  { id: "lab", label: "3. Lab 0cr & Video 16s", shortLabel: "3. Lab sống", icon: FlaskConical },
  { id: "workflows", label: "4. Workflow & Chứng cứ", shortLabel: "4. Workflow", icon: GitBranch },
  { id: "warroom", label: "5. Tác chiến thứ Năm", shortLabel: "5. Tác chiến", icon: Briefcase },
  { id: "commercial", label: "6. Thương mại hóa & ROI", shortLabel: "6. ROI & 12T", icon: TrendingUp },
];

const KPI_BG: Record<"main" | "green" | "yellow" | "white", string> = {
  main: "bg-[#5294ff]",
  green: "bg-[#05e17a]",
  yellow: "bg-[#facc00]",
  white: "bg-white",
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TargetTabId>("overview");

  function handleJumpTab(tab: TargetTabId): void {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen text-black">
      <header className="no-print border-b-2 border-black bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <NeoBadge tone="main">Day 8 (Bản hoàn thiện cuối)</NeoBadge>
              <NeoBadge tone="yellow">D1: VinMotion Product Marketing</NeoBadge>
              <NeoBadge tone="green">Sẵn sàng 6 ngày trước CES 2027 Booth #4901</NeoBadge>
            </div>
            <a
              href={DAY7_REPORT_URL}
              target="_blank"
              rel="noreferrer"
              className="neo-btn bg-[#eef5ff] px-3.5 py-1.5 text-xs text-black"
            >
              Mở báo cáo khảo sát sâu Day 7
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <h1 className="text-2xl font-extrabold tracking-tight text-black sm:text-4xl">
              Phòng Tác Chiến GTM & Bộ Demo Thực Chiến Vita Dream cho VinMotion
            </h1>
            <p className="max-w-4xl text-sm leading-relaxed text-black/80 sm:text-base">
              Trọn bộ 4/4 tiêu chí ngay trên 1 đường dẫn: hồ sơ khách hàng và bằng chứng khảo sát ngày 30/12,
              5 ngành thương mại kèm thanh kéo Trước/Sau, kiểm thử 0 credit trực tiếp, 3 Workflow nạp sống lên
              dream.vita.day và kịch bản chốt Pilot 30 ngày hướng tới CES 2027.
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DAY8_HERO_KPIS.map((kpi) => (
              <div key={kpi.label} className={`neo-card p-3.5 ${KPI_BG[kpi.tone]}`}>
                <p className="text-xs font-extrabold text-black/80">{kpi.label}</p>
                <p className="mt-1 text-xl font-extrabold text-black">{kpi.value}</p>
                <p className="mt-1 text-xs leading-snug text-black/85">{kpi.hint}</p>
              </div>
            ))}
          </div>

          <nav
            role="tablist"
            aria-label="Điều hướng 6 phân khu Day 8"
            className="mt-5 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-x-visible lg:pb-0"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`neo-btn shrink-0 whitespace-nowrap px-3 py-2 text-xs xl:text-sm ${
                    isActive ? "bg-[#facc00] text-black" : "bg-white text-black"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="hidden xl:inline">{tab.label}</span>
                  <span className="xl:hidden">{tab.shortLabel}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === "overview" && <Tab0Overview onJumpTab={handleJumpTab} />}
        {activeTab === "gallery" && <Tab1Gallery />}
        {activeTab === "lab" && <Tab2LiveLab />}
        {activeTab === "workflows" && <Tab3Workflows />}
        {activeTab === "warroom" && <Tab4WarRoom onJumpTab={handleJumpTab} />}
        {activeTab === "commercial" && <Tab5Commercial />}
      </main>

      <footer className="no-print border-t-2 border-black bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs font-semibold text-black sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            Thực hiện: Lê Sông Thao (Mã HV: 2A202603534), AI Thực chiến VinUni & Vingroup Khóa 5 Level 3. Khách hàng D1: VinMotion.
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={DAY7_REPORT_URL}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-2 underline-offset-2 hover:text-[#1d63ed]"
            >
              Xem hồ sơ khảo sát đầy đủ Day 7 (18 ảnh)
            </a>
            <span>Day 8 (6 Tab + 5 Audit Highlights + 3 Workflows + 3 Live Canvas Proofs + 5 Starter Pack + 7 Visual Demos)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
