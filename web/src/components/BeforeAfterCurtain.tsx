import { useState } from "react";
import { AlertTriangle, CheckCircle2, MoveHorizontal } from "lucide-react";
import { BEFORE_AFTER_DATA } from "../data/galleryData";
import { assetUrl } from "../lib/format";
import { NeoBadge } from "./NeoPrimitives";

export function BeforeAfterCurtain() {
  const [splitPct, setSplitPct] = useState<number>(50);

  return (
    <section className="neo-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <NeoBadge tone="red">So sánh trực tiếp Trước và Sau (Kéo thanh trượt)</NeoBadge>
          <h3 className="mt-2 text-xl font-extrabold text-black sm:text-2xl">
            Tại sao kỹ sư R&D bác bỏ AI tự do, nhưng duyệt ngay sản phẩm từ Vita Dream?
          </h3>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-black">
          <MoveHorizontal className="h-4 w-4" />
          <span>Vị trí rèm đối chiếu: {splitPct}%</span>
        </div>
      </div>

      <div className="relative mt-4 aspect-video w-full overflow-hidden border-2 border-black bg-black">
        <img
          src={assetUrl(BEFORE_AFTER_DATA.rightImage)}
          alt={BEFORE_AFTER_DATA.rightLabel}
          className="h-full w-full object-cover select-none"
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          <img
            src={assetUrl(BEFORE_AFTER_DATA.leftImage)}
            alt={BEFORE_AFTER_DATA.leftLabel}
            className="h-full w-full object-cover select-none"
          />
        </div>

        <div
          className="pointer-events-none absolute top-0 bottom-0 w-1 bg-[#facc00] border-x border-black"
          style={{ left: `calc(${splitPct}% - 2px)` }}
        />

        <div className="pointer-events-none absolute top-3 left-3">
          <NeoBadge tone="red">{BEFORE_AFTER_DATA.leftLabel}</NeoBadge>
        </div>
        <div className="pointer-events-none absolute top-3 right-3">
          <NeoBadge tone="green">{BEFORE_AFTER_DATA.rightLabel}</NeoBadge>
        </div>

        <label htmlFor="curtain-slider" className="sr-only">
          Kéo thanh trượt so sánh ảnh AI tự do và ảnh Vita Dream khóa sản phẩm
        </label>
        <input
          id="curtain-slider"
          type="range"
          min={5}
          max={95}
          value={splitPct}
          onChange={(e) => setSplitPct(Number(e.target.value))}
          className="curtain-range absolute inset-x-0 bottom-3 mx-auto w-[92%]"
          aria-label="Thanh trượt so sánh ảnh trước và sau"
        />
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="bg-[#fff2f2] border-2 border-black p-4">
          <div className="flex items-center gap-2 font-extrabold text-black">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#ff4d50]" />
            <span>Bên trái: AI đại trà không khóa phần cứng</span>
          </div>
          <ul className="mt-2 space-y-1.5 text-sm text-black/85">
            {BEFORE_AFTER_DATA.leftFaults.map((fault) => (
              <li key={fault}>- {fault}</li>
            ))}
          </ul>
        </div>

        <div className="bg-[#ecfff5] border-2 border-black p-4">
          <div className="flex items-center gap-2 font-extrabold text-black">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#049c54]" />
            <span>Bên phải: Vita Dream khóa product_lock & Cổng 0 cr</span>
          </div>
          <ul className="mt-2 space-y-1.5 text-sm text-black/85">
            {BEFORE_AFTER_DATA.rightWins.map((win) => (
              <li key={win}>- {win}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
