import { useEffect, useState } from "react";
import { Check, Copy, Download, Eye, FileCode2, GitBranch, X } from "lucide-react";
import { STARTER_PACK_ITEMS, WORKFLOW_CATALOG } from "../data/workflowData";
import { assetUrl, downloadTextFile } from "../lib/format";
import { LiveProofSection } from "./LiveProofSection";
import { NeoBadge, SectionHeader } from "./NeoPrimitives";
import { WorkflowDagSvg, type PamWorkflowDoc } from "./WorkflowDagSvg";

const NODE_COST_HINT: Record<string, { model: string; cost: string }> = {
  ask: { model: "Biểu mẫu nhập liệu", cost: "0 cr" },
  media: { model: "Brand Assets Lock", cost: "0 cr" },
  text: { model: "Claude Sonnet 5.5 (<= 8.000 ký tự)", cost: "~25 đến 45 cr" },
  if: { model: "Bộ rẽ nhánh tất định (op=equals)", cost: "0 cr" },
  foreach: { model: "Vòng lặp đa ngành / đa ngôn ngữ", cost: "0 cr (điều phối)" },
  image: { model: "Seedream 5.5 (product_lock)", cost: "300 cr / ảnh" },
  video: { model: "Veo 3.1 Lite (4 giây khóa tỷ lệ)", cost: "1.000 cr / clip" },
  speech: { model: "Eleven v4 (tách prompt & instructions)", cost: "12,8 cr / bản" },
  agent: { model: "Claude Sonnet 5.5 Agent (max_auto_retries=2)", cost: "~35 đến 60 cr" },
};

export function Tab3Workflows() {
  const [activeWfId, setActiveWfId] = useState<string>(WORKFLOW_CATALOG[0].id);
  const [loadedDocs, setLoadedDocs] = useState<Record<string, PamWorkflowDoc>>({});
  const [selectedNodeId, setSelectedNodeId] = useState<string>("");
  const [copiedWf, setCopiedWf] = useState<boolean>(false);
  const [previewPack, setPreviewPack] = useState<{ title: string; filename: string; content: string } | null>(null);

  const activeMeta = WORKFLOW_CATALOG.find((w) => w.id === activeWfId) ?? WORKFLOW_CATALOG[0];
  const activeDoc = loadedDocs[activeMeta.id];

  useEffect(() => {
    if (!previewPack) return;
    function onKeyDown(ev: KeyboardEvent): void {
      if (ev.key === "Escape") setPreviewPack(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewPack]);

  useEffect(() => {
    let cancelled = false;
    async function loadWorkflow(): Promise<void> {
      if (loadedDocs[activeMeta.id]) {
        const firstId = loadedDocs[activeMeta.id].workflow.graph.nodes[0]?.id ?? "";
        setSelectedNodeId(firstId);
        return;
      }
      try {
        const res = await fetch(assetUrl(activeMeta.publicPath));
        const data = (await res.json()) as PamWorkflowDoc;
        if (!cancelled) {
          setLoadedDocs((prev) => ({ ...prev, [activeMeta.id]: data }));
          setSelectedNodeId(data.workflow.graph.nodes[0]?.id ?? "");
        }
      } catch {
        // Bỏ qua nếu đang xem offline không có máy chủ tĩnh
      }
    }
    void loadWorkflow();
    return () => {
      cancelled = true;
    };
  }, [activeMeta.id, activeMeta.publicPath, loadedDocs]);

  const activeNodes = activeDoc?.workflow.graph.nodes ?? [];
  const activeEdges = activeDoc?.workflow.graph.edges ?? [];
  const selectedNode = activeNodes.find((n) => n.id === selectedNodeId) ?? activeNodes[0];
  const nodeMeta = selectedNode ? NODE_COST_HINT[selectedNode.type] ?? { model: "Hệ thống", cost: "0 cr" } : null;

  async function handleCopyJson(): Promise<void> {
    if (!activeDoc) return;
    await navigator.clipboard.writeText(JSON.stringify(activeDoc, null, 2));
    setCopiedWf(true);
    window.setTimeout(() => setCopiedWf(false), 1800);
  }

  function handleDownloadJson(): void {
    if (!activeDoc) return;
    downloadTextFile(activeMeta.filename, JSON.stringify(activeDoc, null, 2));
  }

  async function handlePreviewStarterFile(filename: string, publicPath: string, title: string): Promise<void> {
    try {
      const res = await fetch(assetUrl(publicPath));
      const text = await res.text();
      setPreviewPack({ title, filename, content: text });
    } catch {
      setPreviewPack({ title, filename, content: "Không thể tải xem trước tệp." });
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        kicker="Tab 4: Kho Workflow pam.workflow v1 & Starter Pack nhập thẳng vào Dream"
        title="3 luồng tự động hóa tương thích 100% schema trực tiếp và 5 tệp khởi động nhanh cho workspace VinMotion"
        description="Bấm vào bất kỳ nút nào trên sơ đồ để soi cấu hình gốc, mô hình xử lý, dự toán credit và JSON thực tế. Cả 2 luồng trọng điểm (12 bước và 10 bước) đã được nạp sống 0 lỗi trực tiếp lên canvas dream.vita.day ngày 30/12/2026 (ảnh chụp đối chứng ngay bên dưới)."
      />

      <section className="neo-card p-5 sm:p-6">
        <div className="flex flex-wrap gap-2">
          {WORKFLOW_CATALOG.map((wf) => {
            const active = wf.id === activeMeta.id;
            return (
              <button
                key={wf.id}
                type="button"
                onClick={() => setActiveWfId(wf.id)}
                className={`neo-btn px-3.5 py-2 text-xs sm:text-sm ${
                  active ? "bg-[#5294ff] text-black" : "bg-white text-black"
                }`}
              >
                <GitBranch className="h-4 w-4 shrink-0" />
                {wf.badge}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4 border-b-2 border-black/15 pb-4">
          <div className="max-w-3xl">
            <h3 className="text-lg font-extrabold text-black sm:text-xl">{activeMeta.title}</h3>
            <p className="mt-1 text-sm text-black/80">{activeMeta.purpose}</p>
            <p className="mt-1.5 text-xs font-extrabold text-[#1d63ed]">Dự toán: {activeMeta.estimatedCredits}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleDownloadJson}
              className="neo-btn bg-[#05e17a] px-3.5 py-2 text-xs text-black"
            >
              <Download className="h-4 w-4" />
              Tải JSON ({activeMeta.nodeCount} nodes)
            </button>
            <button
              type="button"
              onClick={() => void handleCopyJson()}
              className="neo-btn bg-[#facc00] px-3.5 py-2 text-xs text-black"
            >
              {copiedWf ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copiedWf ? "Đã sao chép JSON" : "Sao chép JSON"}
            </button>
          </div>
        </div>

        <div className="mt-4 grid gap-5 lg:grid-cols-12">
          <div className="flex flex-col gap-3 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-black/80">
              <span>Sơ đồ DAG tương tác (Bấm từng nút để kiểm tra cấu hình):</span>
              <NeoBadge tone="white">Schema: pam.workflow v1</NeoBadge>
            </div>
            {activeNodes.length > 0 ? (
              <WorkflowDagSvg
                nodes={activeNodes}
                edges={activeEdges}
                selectedNodeId={selectedNode?.id ?? ""}
                onSelectNode={setSelectedNodeId}
              />
            ) : (
              <div className="border-2 border-black bg-[#eef5ff] p-6 text-sm font-bold">
                Đang tải đồ thị workflow...
              </div>
            )}

            <div className="border-2 border-black bg-[#eef5ff] p-3.5 text-xs">
              <p className="font-extrabold text-black">Cam kết kỹ thuật đã khóa cứng trong tệp JSON này:</p>
              <ul className="mt-1.5 space-y-1 text-black/85">
                {activeMeta.keySafeguards.map((sg) => (
                  <li key={sg}>- {sg}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold text-black">Bộ soi chi tiết nút (Live Node Inspector)</span>
              {selectedNode && <NeoBadge tone="yellow">type: {selectedNode.type}</NeoBadge>}
            </div>

            {selectedNode && nodeMeta ? (
              <div className="flex flex-1 flex-col gap-3 border-2 border-black bg-white p-4">
                <div>
                  <p className="text-xs font-bold text-black/65">Mã nút: {selectedNode.id}</p>
                  <h4 className="mt-0.5 text-base font-extrabold text-black">{selectedNode.label}</h4>
                </div>
                <div className="grid grid-cols-2 gap-2 border-y-2 border-black/15 py-2.5 text-xs">
                  <div>
                    <span className="block font-bold text-black/65">Mô hình / Động cơ</span>
                    <span className="font-extrabold text-black">{nodeMeta.model}</span>
                  </div>
                  <div>
                    <span className="block font-bold text-black/65">Định mức chi phí</span>
                    <span className="font-extrabold text-[#1d63ed]">{nodeMeta.cost}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <span className="text-xs font-extrabold text-black">Trích đoạn cấu hình JSON thực tế:</span>
                  <pre className="mt-1.5 max-h-[260px] overflow-auto border-2 border-black bg-[#0f172a] p-3 text-[11px] leading-relaxed text-[#e2e8f0]">
                    {JSON.stringify(selectedNode, null, 2)}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="border-2 border-black bg-white p-4 text-xs">Chọn 1 nút để xem cấu hình.</div>
            )}
          </div>
        </div>
      </section>

      <LiveProofSection />

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-extrabold text-black sm:text-2xl">
            Bộ Starter Pack 5 tệp giải quyết triệt để lỗ hổng Ghi nhớ & Sandbox rỗng
          </h3>
          <NeoBadge tone="green">Tải từng tệp hoặc xem nội dung trực tiếp</NeoBadge>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {STARTER_PACK_ITEMS.map((item) => (
            <article key={item.id} className="neo-card flex flex-col gap-2.5 p-4">
              <div className="flex items-center justify-between gap-2">
                <NeoBadge tone="yellow">{item.formatLabel}</NeoBadge>
                <span className="text-xs font-extrabold text-[#1d63ed]">{item.category}</span>
              </div>
              <h4 className="flex items-center gap-1.5 text-base font-extrabold text-black">
                <FileCode2 className="h-4 w-4 shrink-0" />
                {item.filename}
              </h4>
              <p className="text-xs font-bold text-[#049c54]">Giải quyết: {item.solvesGap}</p>
              <p className="text-xs leading-relaxed text-black/80">{item.summary}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => void handlePreviewStarterFile(item.filename, item.publicPath, item.category)}
                  className="neo-btn bg-white px-3 py-1.5 text-xs text-black"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Xem nhanh
                </button>
                <a
                  href={assetUrl(item.publicPath)}
                  download={item.filename}
                  className="neo-btn bg-[#5294ff] px-3 py-1.5 text-xs text-black"
                >
                  <Download className="h-3.5 w-3.5" />
                  Tải tệp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {previewPack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="neo-card flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden bg-white">
            <div className="flex items-center justify-between border-b-2 border-black bg-[#facc00] px-4 py-3">
              <div>
                <p className="text-xs font-bold text-black/80">{previewPack.title}</p>
                <h4 className="text-base font-extrabold text-black">{previewPack.filename}</h4>
              </div>
              <button
                type="button"
                onClick={() => setPreviewPack(null)}
                className="neo-btn bg-white p-1.5 text-black"
                aria-label="Đóng cửa sổ xem trước"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <pre className="flex-1 overflow-auto bg-[#0f172a] p-4 text-xs leading-relaxed text-[#f8fafc]">
              {previewPack.content}
            </pre>
            <div className="flex items-center justify-end gap-2 border-t-2 border-black bg-white px-4 py-3">
              <button
                type="button"
                onClick={() => downloadTextFile(previewPack.filename, previewPack.content, "text/plain;charset=utf-8")}
                className="neo-btn bg-[#05e17a] px-3.5 py-2 text-xs text-black"
              >
                <Download className="h-4 w-4" />
                Tải {previewPack.filename}
              </button>
              <button
                type="button"
                onClick={() => setPreviewPack(null)}
                className="neo-btn bg-white px-3.5 py-2 text-xs text-black"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
