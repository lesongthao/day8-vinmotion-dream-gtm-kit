import { type RefObject, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import type { AuditHighlightItem } from "../data/overviewData";
import { assetUrl } from "../lib/format";
import { NeoBadge } from "./NeoPrimitives";

const FOCUSABLE = 'a[href], button:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])';

function trapModalTab(ev: KeyboardEvent, panel: HTMLElement | null): void {
  if (ev.key !== "Tab" || !panel) return;
  const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
  if (items.length === 0) return;
  const first = items[0];
  const last = items[items.length - 1];
  const active = document.activeElement as HTMLElement | null;
  if (ev.shiftKey && (!active || active === first || !panel.contains(active))) {
    ev.preventDefault();
    last.focus();
  } else if (!ev.shiftKey && (!active || active === last || !panel.contains(active))) {
    ev.preventDefault();
    first.focus();
  }
}

function useAuditLightboxEffects(
  panelRef: RefObject<HTMLDivElement | null>,
  closeBtnRef: RefObject<HTMLButtonElement | null>,
  prevIdx: number,
  nextIdx: number,
  onChangeIndex: (idx: number) => void,
  onClose: () => void
): void {
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [closeBtnRef]);

  useEffect(() => {
    function onKey(ev: KeyboardEvent): void {
      if (ev.key === "Escape") onClose();
      else if (ev.key === "ArrowLeft") onChangeIndex(prevIdx);
      else if (ev.key === "ArrowRight") onChangeIndex(nextIdx);
      else trapModalTab(ev, panelRef.current);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [nextIdx, onChangeIndex, onClose, panelRef, prevIdx]);
}

interface AuditLightboxProps {
  items: AuditHighlightItem[];
  activeIndex: number;
  onChangeIndex: (idx: number) => void;
  onClose: () => void;
}

export function AuditLightbox({ items, activeIndex, onChangeIndex, onClose }: AuditLightboxProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const current = items[activeIndex];
  const prevIdx = (activeIndex - 1 + items.length) % items.length;
  const nextIdx = (activeIndex + 1) % items.length;

  useEffect(() => {
    setIsZoomed(false);
  }, [activeIndex]);

  useAuditLightboxEffects(panelRef, closeBtnRef, prevIdx, nextIdx, onChangeIndex, onClose);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
    >
      <button
        type="button"
        tabIndex={-1}
        onClick={onClose}
        aria-label="Đóng cửa sổ phóng to ảnh kiểm toán"
        className="absolute inset-0 cursor-default bg-black/80"
      />
      <div
        ref={panelRef}
        className="neo-card relative z-10 flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden bg-white"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-black bg-[#facc00] px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <NeoBadge tone={current.severity}>{current.badge}</NeoBadge>
            <h4 className="text-sm font-extrabold text-black sm:text-base">{current.title}</h4>
          </div>
          <button ref={closeBtnRef} type="button" onClick={onClose} className="neo-btn bg-white px-2.5 py-1.5 text-xs">
            <X className="h-4 w-4" />
            Đóng (Esc)
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-auto bg-[#0f172a] p-3">
          <button
            type="button"
            onClick={() => setIsZoomed((z) => !z)}
            aria-label={isZoomed ? "Thu ảnh vừa khung" : "Phóng ảnh 1:1"}
            className="mx-auto block border-0 bg-transparent p-0"
          >
            <img
              src={assetUrl(current.imagePath)}
              alt={current.imageAlt}
              className={
                isZoomed
                  ? "w-[1024px] max-w-none cursor-zoom-out border-2 border-black bg-white"
                  : "max-h-[65vh] w-auto max-w-full cursor-zoom-in border-2 border-black bg-white object-contain"
              }
            />
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-black bg-white px-4 py-2.5 text-xs">
          <p className="max-w-xl text-black/85">
            <strong>Nguồn:</strong> {current.sourceLabel}. {current.finding}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setIsZoomed((z) => !z)} className="neo-btn bg-[#facc00] px-2.5 py-1.5 text-xs">
              {isZoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
              {isZoomed ? "Thu vừa khung" : "Phóng 1:1"}
            </button>
            <button type="button" onClick={() => onChangeIndex(prevIdx)} className="neo-btn bg-white px-2.5 py-1.5 text-xs">
              <ChevronLeft className="h-4 w-4" />
              Trước
            </button>
            <button type="button" onClick={() => onChangeIndex(nextIdx)} className="neo-btn bg-white px-2.5 py-1.5 text-xs">
              Sau
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
