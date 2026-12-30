import { formatVn } from "../lib/format";

interface RoiComparisonChartProps {
  naiveCostM: number;
  optimizedDreamCostM: number;
  traditionalCostM: number;
}

export function RoiComparisonChart({
  naiveCostM,
  optimizedDreamCostM,
  traditionalCostM,
}: RoiComparisonChartProps) {
  const maxVal = Math.max(naiveCostM, optimizedDreamCostM, traditionalCostM, 1);

  const bars = [
    {
      id: "optimized",
      label: "Workflow Tối ưu Dream",
      sub: "Tiền kiểm 0 cr + 10% điều phối",
      value: optimizedDreamCostM,
      fill: "#05e17a",
    },
    {
      id: "naive",
      label: "Chat tự do Naive Dream",
      sub: "27,1% điều phối + tái sinh lỗi",
      value: naiveCostM,
      fill: "#facc00",
    },
    {
      id: "traditional",
      label: "Quay dựng Truyền thống",
      sub: "Chở robot 63 kg & ê kíp quay",
      value: traditionalCostM,
      fill: "#ff4d50",
    },
  ];

  const chartHeight = 190;
  const baseY = 215;

  return (
    <div className="border-2 border-black bg-[#f8fbff] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-black">
        <span>Biểu đồ so sánh chi phí quy đổi hàng tháng (triệu đồng)</span>
        <span className="text-[#1d63ed]">So sánh trực tiếp 3 phương án</span>
      </div>

      <svg
        viewBox="0 0 600 265"
        className="mt-3 h-auto w-full"
        role="img"
        aria-label="Biểu đồ 3 cột so sánh chi phí Workflow Tối ưu Dream, Chat tự do Naive Dream và Quay dựng Truyền thống"
      >
        <line x1="36" y1={baseY} x2="564" y2={baseY} stroke="#000000" strokeWidth="2.5" />
        <line x1="36" y1="25" x2="36" y2={baseY} stroke="#000000" strokeWidth="2" />

        {bars.map((bar, idx) => {
          const h = Math.max(12, Math.round((bar.value / maxVal) * chartHeight));
          const x = 76 + idx * 170;
          const y = baseY - h;
          return (
            <g key={bar.id}>
              <rect x={x + 4} y={y + 4} width="108" height={h} fill="#000000" />
              <rect x={x} y={y} width="108" height={h} fill={bar.fill} stroke="#000000" strokeWidth="2.2" />
              <text
                x={x + 54}
                y={y - 8}
                textAnchor="middle"
                fontSize="13"
                fontWeight="800"
                fill="#000000"
              >
                {formatVn(bar.value, 1)} tr
              </text>
              <text
                x={x + 54}
                y={baseY + 20}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="800"
                fill="#000000"
              >
                {bar.label}
              </text>
              <text
                x={x + 54}
                y={baseY + 36}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill="#334155"
              >
                {bar.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
