/** Khung ứng dụng chính Day 8: 5 tab gọn trên 1 hàng, chế độ Sáng/Tối và in PDF 1 trang. */

import { useState } from "react";
import { Briefcase, Calculator, Layers, Moon, ShieldCheck, Sun, Workflow } from "lucide-react";
import { DAY8_REPORT, formatVnDecimal, sourceModeLabel } from "./data";
import { OverviewVerticalsTab } from "./components/OverviewVerticalsTab";
import { PhysicsLabTab } from "./components/PhysicsLabTab";
import { WorkflowPackTab } from "./components/WorkflowPackTab";
import { WarRoomTab } from "./components/WarRoomTab";
import { RoiSimulatorTab } from "./components/RoiSimulatorTab";

type TabId = "overview" | "physics" | "workflow" | "warroom" | "roi";

const TABS: Array<{ id: TabId; label: string; icon: typeof Layers }> = [
  { id: "overview", label: "5 ngành B2B", icon: Layers },
  { id: "physics", label: "Tiền kiểm vật lý", icon: ShieldCheck },
  { id: "workflow", label: "Workflow 9 bước", icon: Workflow },
  { id: "warroom", label: "Phòng họp và Pilot", icon: Briefcase },
  { id: "roi", label: "Mô phỏng ROI", icon: Calculator },
];

export function App() {
  const [dark, setDark] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
  };

  const kpis = [
    { label: "Ngành thương mại B2B", value: `${DAY8_REPORT.kpis.vertical_count} ngành` },
    { label: "Cổng vật lý 0 credit", value: `${DAY8_REPORT.kpis.guardrail_rule_count} quy tắc` },
    { label: "Đồ thị chuẩn hóa", value: `${DAY8_REPORT.kpis.workflow_nodes} bước / ${DAY8_REPORT.kpis.workflow_edges} cạnh` },
    { label: "Tiết kiệm ước tính", value: `${formatVnDecimal(DAY8_REPORT.kpis.savings_pct_baseline, 2)}%` },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-xs dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex h-14 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600 text-xs font-bold text-white">
                D8
              </span>
              <div className="min-w-0">
                <div className="truncate text-sm font-bold">Bộ tác chiến GTM VinMotion</div>
                <div className="hidden text-[11px] text-slate-500 sm:block dark:text-slate-400">
                  Demo thực chiến, cổng vật lý 0 credit và mô phỏng ROI
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={dark ? "Chuyển giao diện sáng" : "Chuyển giao diện tối"}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          </div>

          <nav
            role="tablist"
            aria-label="Điều hướng 5 phân khu Day 8"
            className="-mb-px flex gap-1 overflow-x-auto"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b-2 px-3 py-2.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-indigo-600 font-semibold text-indigo-700 dark:border-indigo-400 dark:text-indigo-400"
                      : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                  }`}
                >
                  <Icon className="size-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6">
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kpis.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="text-xs text-slate-500 dark:text-slate-400">{item.label}</div>
              <div className="num-tabular mt-1 text-xl font-bold text-slate-900 dark:text-slate-100">
                {item.value}
              </div>
            </div>
          ))}
        </section>

        {activeTab === "overview" && <OverviewVerticalsTab />}
        {activeTab === "physics" && <PhysicsLabTab />}
        {activeTab === "workflow" && <WorkflowPackTab />}
        {activeTab === "warroom" && <WarRoomTab />}
        {activeTab === "roi" && <RoiSimulatorTab />}
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>Day 8: Lê Sông Thao (AI Thực chiến VinUni và Vingroup Khóa 5)</span>
          <span>Nguồn: {sourceModeLabel(DAY8_REPORT.upstream_source_mode)}</span>
        </div>
      </footer>
    </div>
  );
}
