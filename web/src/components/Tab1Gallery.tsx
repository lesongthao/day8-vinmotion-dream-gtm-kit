import { CalendarClock, CheckSquare, Download, ShieldAlert, ShieldCheck } from "lucide-react";
import { CES_URGENT_BANNER, FIVE_VERTICAL_CASES } from "../data/galleryData";
import { assetUrl, formatVn } from "../lib/format";
import { BeforeAfterCurtain } from "./BeforeAfterCurtain";
import { NeoBadge, SectionHeader, SpecChipRow } from "./NeoPrimitives";

export function Tab1Gallery() {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeader
        kicker="Tab 2: Triển lãm 5 ngành thương mại & Bằng chứng thị giác"
        title="Bằng chứng thật cho buổi sáng thứ Năm: 5 ngành B2B và sức ép 6 ngày trước CES 2027"
        description="Mọi hình ảnh dưới đây đều đối chiếu thẳng với thông số đã khóa cứng của Motion 2 và MiniMotion, kèm hóa đơn credit 2 lớp minh bạch (Media gốc + 10% điều phối tối ưu) và nút tải ảnh trực tiếp."
      />

      <section className="neo-card-yellow p-5 sm:p-6">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-3 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <NeoBadge tone="red">
                <CalendarClock className="h-3.5 w-3.5" />
                {CES_URGENT_BANNER.badge}
              </NeoBadge>
              <NeoBadge tone="white">Ảnh chụp thật từ vinmotion.net</NeoBadge>
            </div>
            <h3 className="text-xl font-extrabold text-black sm:text-2xl">{CES_URGENT_BANNER.title}</h3>
            <p className="text-sm leading-relaxed text-black/90">{CES_URGENT_BANNER.summary}</p>
            <ul className="space-y-1 text-sm font-bold text-black">
              {CES_URGENT_BANNER.facts.map((fact) => (
                <li key={fact}>- {fact}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden border-2 border-black bg-white">
              <img
                src={assetUrl(CES_URGENT_BANNER.imagePath)}
                alt="Thông báo trực tiếp CES 2027 Booth #4901 cùng Qualcomm trên vinmotion.net"
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <BeforeAfterCurtain />

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-extrabold text-black sm:text-2xl">
            Bộ triển lãm 5 ngành thương mại thực chiến (Sẵn sàng trình chiếu B2B)
          </h3>
          <NeoBadge tone="main">Mỗi bộ: Ảnh 16:9 + Clip 4s Veo 3.1 Lite + Audio Eleven v4</NeoBadge>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {FIVE_VERTICAL_CASES.map((item) => (
            <article key={item.id} className="neo-card flex flex-col overflow-hidden">
              <div className="relative border-b-2 border-black bg-black">
                <img
                  src={assetUrl(item.imagePath)}
                  alt={`${item.vertical} - ${item.headline}`}
                  className="aspect-video w-full object-cover"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-2">
                  <NeoBadge tone="yellow">{item.code}</NeoBadge>
                  <NeoBadge tone="white">{item.model}</NeoBadge>
                </div>
                <div className="absolute right-3 bottom-3">
                  <span className="inline-block border-2 border-black bg-black px-2 py-1 text-xs font-bold text-white">
                    AI Concept Visualization
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-5">
                <div>
                  <p className="text-xs font-extrabold text-[#1d63ed]">{item.vertical}</p>
                  <h4 className="mt-1 text-lg font-extrabold text-black">{item.headline}</h4>
                  <p className="mt-1 text-xs font-semibold text-black/75">Khách hàng mục tiêu: {item.buyerPersona}</p>
                </div>

                <SpecChipRow items={item.lockedSpecs} tone="white" />

                <div className="border-2 border-black bg-[#eef5ff] p-3 text-xs text-black">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-extrabold">
                    <span>Hóa đơn 2 lớp trung thực (Dream Tối ưu)</span>
                    <span className="text-sm text-[#1d63ed]">~{formatVn(item.totalOptimized)} cr / bộ</span>
                  </div>
                  <p className="mt-1 text-black/80">
                    Media gốc: {formatVn(item.mediaCreditsRaw)} cr + Lớp điều phối 10%: ~{formatVn(item.orchestrationOptimized)} cr.
                    So với chat tự do: {item.naiveChatRange}.
                  </p>
                </div>

                <div className="space-y-1.5 text-xs text-black/85">
                  <p className="flex items-start gap-1.5">
                    <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#ff4d50]" />
                    <span>
                      <strong>Rủi ro nếu dùng chat tự do:</strong> {item.naiveRisk}
                    </span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#049c54]" />
                    <span>
                      <strong>Cách Dream khóa chuẩn:</strong> {item.dreamFix}
                    </span>
                  </p>
                </div>

                <div className="border-t-2 border-black/15 pt-2.5 text-xs">
                  <p className="font-extrabold text-black">Cổng kiểm duyệt khung hình (Day 3 Video Slice Gates):</p>
                  <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-black/80">
                    {item.sliceGates.map((gate) => (
                      <span key={gate} className="inline-flex items-center gap-1">
                        <CheckSquare className="h-3.5 w-3.5 text-[#049c54]" />
                        {gate}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                  <span className="text-xs font-bold text-black/70">Định dạng tải xuống: JPG 16:9</span>
                  <a
                    href={assetUrl(item.imagePath)}
                    download={item.downloadName}
                    className="neo-btn bg-[#facc00] px-3.5 py-2 text-xs text-black"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Tải ảnh demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
