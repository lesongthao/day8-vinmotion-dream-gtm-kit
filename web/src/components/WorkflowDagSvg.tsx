export interface PamWorkflowNode {
  id: string;
  type: string;
  label: string;
  parentId?: string;
  config: Record<string, unknown>;
  position: { x: number; y: number };
}

export interface PamWorkflowEdge {
  id: string;
  source: string;
  target: string;
  port?: "then" | "else";
}

export interface PamWorkflowDoc {
  kind: string;
  version: number;
  exportedAt: string;
  workflow: {
    name: string;
    description: string;
    graph: {
      nodes: PamWorkflowNode[];
      edges: PamWorkflowEdge[];
    };
  };
}

interface PositionedNode {
  node: PamWorkflowNode;
  x: number;
  y: number;
  w: number;
  h: number;
}

const TYPE_BG: Record<string, string> = {
  ask: "#ffffff",
  media: "#eef5ff",
  text: "#dbeafe",
  if: "#facc00",
  foreach: "#e0e7ff",
  image: "#dcfce7",
  video: "#bbf7d0",
  speech: "#fef3c7",
  agent: "#fed7aa",
};

function computeLayout(nodes: PamWorkflowNode[]): { items: PositionedNode[]; width: number; height: number } {
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const raw = nodes.map((n) => {
    const parent = n.parentId ? byId.get(n.parentId) : undefined;
    const rx = parent ? parent.position.x + 28 : n.position.x;
    const ry = parent ? parent.position.y + n.position.y * 0.52 + 48 : n.position.y;
    return { node: n, rx, ry };
  });

  const minX = Math.min(...raw.map((r) => r.rx));
  const minY = Math.min(...raw.map((r) => r.ry));

  const scaleX = 0.42;
  const scaleY = 0.45;
  const w = 152;
  const h = 64;

  const items: PositionedNode[] = raw.map((r) => ({
    node: r.node,
    x: Math.round((r.rx - minX) * scaleX) + 20,
    y: Math.round((r.ry - minY) * scaleY) + 20,
    w,
    h,
  }));

  const maxRight = Math.max(...items.map((i) => i.x + i.w)) + 28;
  const maxBottom = Math.max(...items.map((i) => i.y + i.h)) + 28;
  return { items, width: Math.max(820, maxRight), height: Math.max(380, maxBottom) };
}

interface WorkflowDagSvgProps {
  nodes: PamWorkflowNode[];
  edges: PamWorkflowEdge[];
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
}

export function WorkflowDagSvg({ nodes, edges, selectedNodeId, onSelectNode }: WorkflowDagSvgProps) {
  const { items, width, height } = computeLayout(nodes);
  const posMap = new Map(items.map((i) => [i.node.id, i]));

  return (
    <div className="overflow-x-auto border-2 border-black bg-[#f8fbff]">
      <div className="relative" style={{ width: `${width}px`, height: `${height}px` }}>
        <svg
          width={width}
          height={height}
          className="pointer-events-none absolute inset-0"
          role="img"
          aria-label="Sơ đồ luồng nút kết nối workflow pam.workflow v1"
        >
          <defs>
            <marker id="neo-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#000000" />
            </marker>
          </defs>
          {edges.map((edge) => {
            const src = posMap.get(edge.source);
            const tgt = posMap.get(edge.target);
            if (!src || !tgt) return null;
            const x1 = src.x + src.w;
            const y1 = src.y + src.h / 2;
            const x2 = tgt.x;
            const y2 = tgt.y + tgt.h / 2;
            const midX = (x1 + x2) / 2;
            const strokeColor = edge.port === "else" ? "#ff4d50" : edge.port === "then" ? "#049c54" : "#000000";
            return (
              <g key={edge.id}>
                <path
                  d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={2.2}
                  strokeDasharray={edge.port === "else" ? "5 4" : undefined}
                  markerEnd="url(#neo-arrow)"
                />
                {edge.port && (
                  <text
                    x={midX}
                    y={(y1 + y2) / 2 - 6}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="800"
                    fill={strokeColor}
                  >
                    {edge.port}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {items.map(({ node, x, y, w, h }) => {
          const isSelected = node.id === selectedNodeId;
          const bg = TYPE_BG[node.type] ?? "#ffffff";
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectNode(node.id)}
              style={{
                left: `${x}px`,
                top: `${y}px`,
                width: `${w}px`,
                height: `${h}px`,
                backgroundColor: isSelected ? "#5294ff" : bg,
                boxShadow: isSelected ? "4px 4px 0px 0px #000000" : "2px 2px 0px 0px #000000",
              }}
              className="absolute flex flex-col justify-between border-2 border-black p-1.5 text-left text-black cursor-pointer"
            >
              <div className="flex items-center justify-between gap-1 text-[10px] font-extrabold">
                <span className="border border-black bg-white px-1 py-0.2">{node.type}</span>
                {node.parentId && <span className="text-[9px] text-black/75">in loop</span>}
              </div>
              <span className="line-clamp-2 text-[11px] leading-tight font-bold">{node.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
