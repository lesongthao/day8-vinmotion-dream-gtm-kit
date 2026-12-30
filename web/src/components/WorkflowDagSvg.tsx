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

interface LoopBox {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface EdgePathSpec {
  d: string;
  labelX: number;
  labelY: number;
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

const NODE_W = 164;
const NODE_H = 66;
const COL_STEP = 232;
const CHILD_GAP_Y = 24;
const SIBLING_GAP_Y = 30;

function computeLayout(nodes: PamWorkflowNode[]): {
  items: PositionedNode[];
  loopBoxes: LoopBox[];
  width: number;
  height: number;
} {
  const topNodes = nodes.filter((n) => !n.parentId);
  const childrenByParent = new Map<string, PamWorkflowNode[]>();
  for (const n of nodes) {
    if (!n.parentId) continue;
    const list = childrenByParent.get(n.parentId) ?? [];
    list.push(n);
    childrenByParent.set(n.parentId, list);
  }
  for (const list of childrenByParent.values()) {
    list.sort((a, b) => a.position.y - b.position.y);
  }

  const distinctXs = Array.from(new Set(topNodes.map((n) => n.position.x))).sort((a, b) => a - b);
  const colIndexByX = new Map(distinctXs.map((x, idx) => [x, idx]));
  const minRawY = Math.min(...topNodes.map((n) => n.position.y));

  const items: PositionedNode[] = [];
  const loopBoxes: LoopBox[] = [];

  for (const colRawX of distinctXs) {
    const colIdx = colIndexByX.get(colRawX) ?? 0;
    const colX = 24 + colIdx * COL_STEP;
    const colNodes = topNodes
      .filter((n) => n.position.x === colRawX)
      .sort((a, b) => a.position.y - b.position.y);

    let cursorBottom = 16;
    for (const node of colNodes) {
      const idealY = Math.round((node.position.y - minRawY) * 0.42) + 28;
      const y = Math.max(idealY, cursorBottom + SIBLING_GAP_Y);
      items.push({ node, x: colX, y, w: NODE_W, h: NODE_H });

      const children = childrenByParent.get(node.id) ?? [];
      if (children.length > 0) {
        let childY = y + NODE_H + CHILD_GAP_Y;
        for (const child of children) {
          items.push({ node: child, x: colX + 12, y: childY, w: NODE_W, h: NODE_H });
          childY += NODE_H + CHILD_GAP_Y;
        }
        const boxBottom = childY - CHILD_GAP_Y + 12;
        loopBoxes.push({
          id: `box-${node.id}`,
          x: colX - 10,
          y: y - 10,
          w: NODE_W + 32,
          h: boxBottom - (y - 10),
        });
        cursorBottom = boxBottom;
      } else {
        cursorBottom = y + NODE_H;
      }
    }
  }

  const maxRight = Math.max(...items.map((i) => i.x + i.w), ...loopBoxes.map((b) => b.x + b.w)) + 32;
  const maxBottom = Math.max(...items.map((i) => i.y + i.h), ...loopBoxes.map((b) => b.y + b.h)) + 32;
  return { items, loopBoxes, width: Math.max(820, maxRight), height: Math.max(380, maxBottom) };
}

function buildEdgeGeometry(src: PositionedNode, tgt: PositionedNode): EdgePathSpec {
  const sameColumn = Math.abs(src.x - tgt.x) < 40;
  if (sameColumn && tgt.y < src.y) {
    const x = src.x + src.w / 2;
    const y1 = src.y;
    const y2 = tgt.y + tgt.h;
    return {
      d: `M ${x} ${y1} L ${x} ${y2}`,
      labelX: x + 28,
      labelY: (y1 + y2) / 2,
    };
  }
  if (sameColumn && tgt.y > src.y) {
    const x = src.x + src.w / 2;
    const y1 = src.y + src.h;
    const y2 = tgt.y;
    return {
      d: `M ${x} ${y1} L ${x} ${y2}`,
      labelX: x + 28,
      labelY: (y1 + y2) / 2,
    };
  }
  const x1 = src.x + src.w;
  const y1 = src.y + src.h / 2;
  const x2 = tgt.x;
  const y2 = tgt.y + tgt.h / 2;
  const midX = (x1 + x2) / 2;
  return {
    d: `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`,
    labelX: midX,
    labelY: (y1 + y2) / 2,
  };
}

interface WorkflowDagSvgProps {
  nodes: PamWorkflowNode[];
  edges: PamWorkflowEdge[];
  selectedNodeId: string;
  onSelectNode: (nodeId: string) => void;
}

export function WorkflowDagSvg({ nodes, edges, selectedNodeId, onSelectNode }: WorkflowDagSvgProps) {
  const { items, loopBoxes, width, height } = computeLayout(nodes);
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
            <marker id="neo-arrow-dark" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#000000" />
            </marker>
            <marker id="neo-arrow-then" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#049c54" />
            </marker>
            <marker id="neo-arrow-else" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#ff4d50" />
            </marker>
          </defs>

          {loopBoxes.map((box) => (
            <rect
              key={box.id}
              x={box.x}
              y={box.y}
              width={box.w}
              height={box.h}
              rx={5}
              fill="#eef2ff"
              fillOpacity={0.7}
              stroke="#1d63ed"
              strokeWidth={2}
              strokeDasharray="6 4"
            />
          ))}

          {edges.map((edge) => {
            const src = posMap.get(edge.source);
            const tgt = posMap.get(edge.target);
            if (!src || !tgt) return null;
            const geom = buildEdgeGeometry(src, tgt);
            const strokeColor = edge.port === "else" ? "#ff4d50" : edge.port === "then" ? "#049c54" : "#000000";
            const markerUrl =
              edge.port === "else"
                ? "url(#neo-arrow-else)"
                : edge.port === "then"
                  ? "url(#neo-arrow-then)"
                  : "url(#neo-arrow-dark)";

            return (
              <g key={edge.id}>
                <path
                  d={geom.d}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={2.2}
                  strokeDasharray={edge.port === "else" ? "5 4" : undefined}
                  markerEnd={markerUrl}
                />
                {edge.port && (
                  <g>
                    <rect
                      x={geom.labelX - 18}
                      y={geom.labelY - 10}
                      width={36}
                      height={18}
                      rx={3}
                      fill="#ffffff"
                      stroke={strokeColor}
                      strokeWidth={1.5}
                    />
                    <text
                      x={geom.labelX}
                      y={geom.labelY + 3}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="800"
                      fill={strokeColor}
                    >
                      {edge.port}
                    </text>
                  </g>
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
