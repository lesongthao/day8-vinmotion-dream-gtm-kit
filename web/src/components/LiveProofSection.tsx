import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, ChevronLeft, ChevronRight, ExternalLink, Maximize2, ShieldCheck, X } from "lucide-react";
import { EXPECTED_SETUP_NOTES, LIVE_PROOF_ITEMS, type LiveProofItem } from "../data/workflowData";
import { assetUrl } from "../lib/format";
import { NeoBadge } from "./NeoPrimitives";

interface ProofCardProps {
  item: LiveProofItem;
  onZoom: () => void;
}

function LiveProofCard({ item, onZoom }: ProofCardProps) {
  return (
    <article className="neo-card flex flex-col overflow-hidden bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black bg-[#eef5ff] px-3.5 py-2.5">
        <NeoBadge tone="main">{item.badge}</NeoBadge>
        <NeoBadge tone="green">{item.stepCountLabel}</NeoBadge>
      </div>

      <button
        type="button"
        onClick={onZoom}
        className="group relative block w-full overflow-hidden border-b-2 border-black bg-[#f8fafc] text-left cursor-pointer"
        aria-label={`Phóng to ảnh chụp ${item.title}`}
      >
        <img
          src={assetUrl(item.imagePath)}
          alt={item.imageAlt}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
        />
        <span className="neo-badge absolute right-2.5 bottom-2.5 bg-[#facc00] text-black">
          <Maximize2 className="h-3.5 w-3.5" />
          Phóng to ảnh thật
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <NeoBadge tone="white">{item.statusLabel}</NeoBadge>
        </div>
        <h4 className="text-base font-extrabold leading-snug text-black">{item.title}</h4>
        <p className="border-2 border-black bg-[#f8fafc] px-2.5 py-1.5 text-[11px] font-bold text-black/80 break-all">
          ID: {item.workflowId}
        </p>
        <p className="text-xs leading-relaxed text-black/85">{item.summary}</p>
        <ul className="mt-auto space-y-1 border-t-2 border-black/15 pt-2.5 text-xs text-black/85">
          {item.highlights.map((line) => (
            <li key={line} className="flex items-start gap-1.5">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#049c54]" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

interface LightboxFooterProps {
  current: LiveProofItem;
  onPrev: () => void;
  onNext: () => void;
}

function LightboxFooter({ current, onPrev, onNext }: LightboxFooterProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-black bg-white px-4 py-3">
      <div className="max-w-2xl text-xs text-black/85">
        <p className="font-extrabold text-black">
          ID: {current.workflowId} ({current.statusLabel})
        </p>
        <p className="mt-0.5">{current.summary}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={onPrev} className="neo-btn bg-white px-3 py-1.5 text-xs text-black">
          <ChevronLeft className="h-4 w-4" />
          Ảnh trước
        </button>
        <button type="button" onClick={onNext} className="neo-btn bg-white px-3 py-1.5 text-xs text-black">
          Ảnh sau
          <ChevronRight className="h-4 w-4" />
        </button>
        <a
          href={assetUrl(current.imagePath)}
          target="_blank"
          rel="noreferrer"
          className="neo-btn bg-[#5294ff] px-3 py-1.5 text-xs text-black"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Mở ảnh gốc
        </a>
      </div>
    </div>
  );
}

interface LightboxProps {
  items: LiveProofItem[];
  activeIndex: number;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

function LightboxHeader({ current, onClose }: { current: LiveProofItem; onClose: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black bg-[#facc00] px-4 py-3">
      <div className="flex flex-wrap items-center gap-2">
        <NeoBadge tone="main">{current.badge}</NeoBadge>
        <NeoBadge tone="green">{current.stepCountLabel}</NeoBadge>
        <h4 className="text-sm font-extrabold text-black sm:text-base">{current.title}</h4>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="neo-btn bg-white px-2.5 py-1.5 text-xs text-black"
        aria-label="Đóng Lightbox"
      >
        <X className="h-4 w-4" />
        Đóng (Esc)
      </button>
    </div>
  );
}

function LiveProofLightbox({ items, activeIndex, onChangeIndex, onClose }: LightboxProps) {
  const current = items[activeIndex];
  const prevIdx = (activeIndex - 1 + items.length) % items.length;
  const nextIdx = (activeIndex + 1) % items.length;

  useEffect(() => {
    function onKeyDown(ev: KeyboardEvent): void {
      if (ev.key === "Escape") onClose();
      if (ev.key === "ArrowLeft") onChangeIndex(prevIdx);
      if (ev.key === "ArrowRight") onChangeIndex(nextIdx);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [nextIdx, onChangeIndex, onClose, prevIdx]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Đóng cửa sổ phóng to ảnh bằng chứng"
        className="absolute inset-0 bg-black/80 cursor-default"
      />
      <div className="neo-card relative z-10 flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden bg-white">
        <LightboxHeader current={current} onClose={onClose} />
        <div className="flex-1 overflow-auto bg-[#0f172a] p-3 sm:p-4">
          <img
            src={assetUrl(current.imagePath)}
            alt={current.imageAlt}
            className="mx-auto max-h-[65vh] w-auto border-2 border-black bg-white object-contain"
          />
        </div>
        <LightboxFooter
          current={current}
          onPrev={() => onChangeIndex(prevIdx)}
          onNext={() => onChangeIndex(nextIdx)}
        />
      </div>
    </div>
  );
}

function LiveProofKpiStrip() {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <div className="neo-card-soft p-3.5">
        <p className="text-xs font-bold text-black/70">Tổng bước đã dựng sống trên Canvas</p>
        <p className="mt-1 text-lg font-extrabold text-black">12 bước + 10 bước</p>
        <p className="mt-0.5 text-xs text-black/80">Đủ toàn bộ nút Hỏi, Media, Văn bản, Quyết định, Lặp, Agent</p>
      </div>
      <div className="neo-card-soft p-3.5">
        <p className="text-xs font-bold text-black/70">Kết quả kiểm tra cấu trúc nhập JSON</p>
        <p className="mt-1 text-lg font-extrabold text-[#049c54]">0 lỗi schema / 0 cạnh hỏng</p>
        <p className="mt-0.5 text-xs text-black/80">Trạng thái Đã lưu mọi thay đổi trên cả 2 workflow</p>
      </div>
      <div className="neo-card-soft p-3.5">
        <p className="text-xs font-bold text-black/70">Chi phí kiểm chứng nạp sống</p>
        <p className="mt-1 text-lg font-extrabold text-[#1d63ed]">0 credit</p>
        <p className="mt-0.5 text-xs text-black/80">Xác thực 100% tương thích mà chưa tốn credit sản xuất</p>
      </div>
    </div>
  );
}

function SetupExplanationBox() {
  return (
    <div className="border-2 border-black bg-[#fffbeb] p-4">
      <div className="flex flex-wrap items-center gap-2">
        <AlertTriangle className="h-4 w-4 shrink-0 text-black" />
        <h4 className="text-sm font-extrabold text-black">
          Giải thích kỹ thuật về thông báo cam &ldquo;2 bước cần thiết lập&rdquo; trên ảnh chụp Canvas (Đúng thiết kế, không phải lỗi schema)
        </h4>
      </div>
      <p className="mt-1.5 text-xs leading-relaxed text-black/85">
        Khi nhập bất kỳ tệp pam.workflow v1 hợp lệ nào từ bên ngoài vào dream.vita.day, hệ thống giữ an toàn tài nguyên
        cá nhân bằng cách yêu cầu người vận hành gắn thủ công đúng 2 đầu vào gắn với workspace đích:
      </p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {EXPECTED_SETUP_NOTES.map((note) => (
          <div key={note.step} className="border-2 border-black bg-white p-3 text-xs">
            <div className="flex items-center gap-2">
              <NeoBadge tone="yellow">{note.step}</NeoBadge>
              <span className="font-extrabold text-black">{note.title}</span>
            </div>
            <p className="mt-1.5 leading-relaxed text-black/85">{note.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LiveProofSection() {
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);

  return (
    <section className="neo-card flex flex-col gap-5 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b-2 border-black/15 pb-4">
        <div className="flex max-w-3xl flex-col gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <NeoBadge tone="green">
              <ShieldCheck className="h-3.5 w-3.5" />
              Kiểm chứng thực chiến 30/12/2026
            </NeoBadge>
            <NeoBadge tone="yellow">0 credit tiêu thụ</NeoBadge>
            <NeoBadge tone="white">0 lỗi schema / 0 cạnh hỏng</NeoBadge>
          </div>
          <h3 className="text-xl font-extrabold tracking-tight text-black sm:text-2xl">
            Bằng chứng Nạp Sống 0 lỗi trực tiếp trên Canvas dream.vita.day (30/12/2026)
          </h3>
          <p className="text-sm leading-relaxed text-black/80">
            Cả hai tệp JSON trọng điểm (12 bước cho Bộ chào hàng 4 ngành B2B và 10 bước cho CES 2027 Booth #4901) đã
            được nạp trực tiếp vào tài khoản dream.vita.day thật qua thao tác + Tạo mới -&gt; Nhập JSON. Bấm vào từng
            ảnh chụp canvas bên dưới để phóng to đối chiếu từng nút và cạnh nối.
          </p>
        </div>
      </div>

      <LiveProofKpiStrip />

      <div className="grid gap-4 lg:grid-cols-3">
        {LIVE_PROOF_ITEMS.map((item, idx) => (
          <LiveProofCard key={item.id} item={item} onZoom={() => setZoomIndex(idx)} />
        ))}
      </div>

      <SetupExplanationBox />

      {zoomIndex !== null && (
        <LiveProofLightbox
          items={LIVE_PROOF_ITEMS}
          activeIndex={zoomIndex}
          onChangeIndex={setZoomIndex}
          onClose={() => setZoomIndex(null)}
        />
      )}
    </section>
  );
}
