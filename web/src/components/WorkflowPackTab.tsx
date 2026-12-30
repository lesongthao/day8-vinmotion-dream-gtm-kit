/** Tab 3: Sơ đồ SVG tương tác 9 bước GTM và danh mục tệp Starter Pack tải xuống. */

import { useState } from "react";
import { Download } from "lucide-react";
import { DAY8_WORKFLOW, assetUrl } from "@/data";

const NODE_W = 220;
const NODE_H = 74;

const TYPE_LABEL: Record<string, string> = {
  ask: "Hỏi đầu vào",
  text: "Node Viết",
  if: "Cổng quyết định",
  agent: "Node Agent",
  image: "Sinh ảnh",
  speech: "Giọng đọc",
};

export function WorkflowPackTab() {
  const { nodes, edges } = DAY8_WORKFLOW.workflow.graph;
  const [selectedId, setSelectedId] = useState(nodes[1]?.id ?? nodes[0].id);

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const selected = nodeMap.get(selectedId) ?? nodes[0];
  const maxX = Math.max(...nodes.map((n) => n.position.x)) + NODE_W + 60;
  const maxY = Math.max(...nodes.map((n) => n.position.y)) + NODE_H + 60;

  return (
    <div className="space-y-6">
      <section className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="m-0 text-lg font-bold text-slate-900 dark:text-slate-100">
              {DAY8_WORKFLOW.workflow.name}
            </h2>
            <p className="m-0 mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              {DAY8_WORKFLOW.workflow.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={assetUrl("assets/day8/vinmotion-day8-gtm-workflow.json")}
              download="vinmotion-day8-gtm-workflow.json"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-indigo-600 px-3 py-2 text-xs font-medium text-white hover:bg-indigo-700"
            >
              <Download className="size-3.5" />
              <span>Tải Workflow JSON</span>
            </a>
            <a
              href={assetUrl("assets/day8/sample-qa-report-v2.json")}
              download="sample-qa-report-v2.json"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <span>Mẫu QA v2</span>
            </a>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="min-w-0 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
            <svg
              viewBox={`0 0 ${maxX} ${maxY}`}
              className="min-w-[820px] w-full text-slate-700 dark:text-slate-200"
              role="img"
              aria-label="Sơ đồ 9 bước tác chiến GTM VinMotion"
            >
              <defs>
                <marker
                  id="d8-arrow"
                  viewBox="0 0 10 10"
                  refX="9"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
                </marker>
              </defs>

              {edges.map((edge) => {
                const src = nodeMap.get(edge.source);
                const dst = nodeMap.get(edge.target);
                if (!src || !dst) return null;
                const down = src.position.x === dst.position.x && dst.position.y > src.position.y;
                const x1 = down ? src.position.x + NODE_W / 2 : src.position.x + NODE_W;
                const y1 = down ? src.position.y + NODE_H : src.position.y + NODE_H / 2;
                const x2 = down ? dst.position.x + NODE_W / 2 : dst.position.x;
                const y2 = down ? dst.position.y : dst.position.y + NODE_H / 2;
                const stroke =
                  edge.port === "then"
                    ? "#059669"
                    : edge.port === "else"
                      ? "#e11d48"
                      : "currentColor";
                return (
                  <g key={edge.id} style={{ color: stroke }}>
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={stroke}
                      strokeWidth={edge.port ? 2.2 : 1.5}
                      strokeDasharray={edge.port === "else" ? "6 4" : undefined}
                      markerEnd="url(#d8-arrow)"
                    />
                  </g>
                );
              })}

              {nodes.map((node) => {
                const active = node.id === selectedId;
                const stroke = active
                  ? "#4f46e5"
                  : node.type === "if"
                    ? "#d97706"
                    : node.type === "agent"
                      ? "#059669"
                      : "currentColor";
                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.position.x}, ${node.position.y})`}
                    onClick={() => setSelectedId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-label={node.label}
                    className="cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
                  >
                    <rect
                      width={NODE_W}
                      height={NODE_H}
                      rx={8}
                      fill={active ? "#eef2ff" : "var(--node-bg, #ffffff)"}
                      stroke={stroke}
                      strokeWidth={active ? 2.6 : 1.4}
                    />
                    <text
                      x={12}
                      y={22}
                      fontSize={10.5}
                      fontWeight={600}
                      fill={active ? "#4338ca" : "#64748b"}
                    >
                      {TYPE_LABEL[node.type] ?? node.type}
                    </text>
                    <foreignObject x={12} y={28} width={NODE_W - 24} height={40}>
                      <div
                        className={`line-clamp-2 text-[11.5px] font-semibold leading-tight ${
                          active ? "text-slate-900" : "text-slate-800"
                        }`}
                      >
                        {node.label}
                      </div>
                    </foreignObject>
                  </g>
                );
              })}
            </svg>
          </div>

          <aside className="min-w-0 space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/60">
            <span className="inline-block rounded bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
              {TYPE_LABEL[selected.type] ?? selected.type}
            </span>
            <h3 className="m-0 text-sm font-bold text-slate-900 dark:text-slate-100">
              {selected.label}
            </h3>
            <code className="block break-words text-[11px] text-slate-500 dark:text-slate-400">
              {selected.id}
            </code>
            <pre className="m-0 max-h-56 overflow-auto whitespace-pre-wrap break-words rounded-md bg-slate-900 p-2.5 text-[11px] leading-relaxed text-slate-100">
              {typeof selected.config?.prompt === "string"
                ? selected.config.prompt
                : JSON.stringify(selected.config ?? {}, null, 2)}
            </pre>
          </aside>
        </div>
      </section>
    </div>
  );
}
