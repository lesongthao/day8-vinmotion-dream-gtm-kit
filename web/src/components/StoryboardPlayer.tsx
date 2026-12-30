import { useEffect, useState } from "react";
import { CheckCircle2, Film, Pause, Play, RotateCcw, Volume2 } from "lucide-react";
import { STORYBOARD_CAMPAIGNS } from "../data/labData";
import { assetUrl, formatVn } from "../lib/format";
import { NeoBadge } from "./NeoPrimitives";

export function StoryboardPlayer() {
  const [campaignId, setCampaignId] = useState<string>(STORYBOARD_CAMPAIGNS[0].id);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const campaign = STORYBOARD_CAMPAIGNS.find((c) => c.id === campaignId) ?? STORYBOARD_CAMPAIGNS[0];
  const activeSceneIdx = Math.min(3, Math.floor(elapsedSec / 4));
  const activeScene = campaign.scenes[activeSceneIdx];
  const progressPct = Math.min(100, (elapsedSec / campaign.totalDurationSec) * 100);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 0.25 >= campaign.totalDurationSec) {
          setIsPlaying(false);
          return campaign.totalDurationSec;
        }
        return Number((prev + 0.25).toFixed(2));
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [isPlaying, campaign.totalDurationSec]);

  function handleSelectCampaign(id: string): void {
    setCampaignId(id);
    setElapsedSec(0);
    setIsPlaying(false);
  }

  function handleTogglePlay(): void {
    if (elapsedSec >= campaign.totalDurationSec) {
      setElapsedSec(0);
    }
    setIsPlaying((prev) => !prev);
  }

  function handleReset(): void {
    setIsPlaying(false);
    setElapsedSec(0);
  }

  return (
    <section className="neo-card p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <NeoBadge tone="main">Công cụ B: Phòng dựng Storyboard Video 16 giây (4 x 4 giây Veo 3.1 Lite)</NeoBadge>
          <h3 className="mt-2 text-xl font-extrabold text-black sm:text-2xl">
            Trình phát mô phỏng 16 giây: Đồng bộ máy quay, Eleven v4 sạch chỉ dẫn và Sandbox Auto-Fix 0 credit
          </h3>
        </div>
        <NeoBadge tone="yellow">Tỷ lệ khóa: {campaign.aspectRatio}</NeoBadge>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {STORYBOARD_CAMPAIGNS.map((item) => {
          const active = item.id === campaign.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectCampaign(item.id)}
              className={`neo-btn px-3.5 py-2 text-xs sm:text-sm ${
                active ? "bg-[#5294ff] text-black" : "bg-white text-black"
              }`}
            >
              <Film className="h-4 w-4 shrink-0" />
              {item.title}
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-3 lg:col-span-6">
          <div className="relative overflow-hidden border-2 border-black bg-black">
            <img
              src={assetUrl(activeScene.imagePath)}
              alt={activeScene.title}
              className="aspect-video w-full object-cover"
            />
            <div className="absolute top-3 left-3 flex flex-wrap gap-2">
              <NeoBadge tone="yellow">Cảnh {activeScene.index}/4 ({activeScene.timeRange})</NeoBadge>
              <NeoBadge tone="green">{isPlaying ? "Đang phát mô phỏng" : "Sẵn sàng"}</NeoBadge>
            </div>
            <div className="absolute right-3 bottom-3 border-2 border-black bg-black px-2 py-1 text-xs font-bold text-white">
              AI Concept Visualization (WCAG 19,1:1)
            </div>
          </div>

          <div className="border-2 border-black bg-[#eef5ff] p-3">
            <div className="flex items-center justify-between text-xs font-extrabold text-black">
              <span>Tiến độ 16 giây ({elapsedSec.toFixed(1).replace(".", ",")}s / 16,0s)</span>
              <span>Đang ở phân cảnh {activeScene.index}</span>
            </div>
            <div className="mt-2 h-3.5 w-full overflow-hidden border-2 border-black bg-white">
              <div className="h-full bg-[#05e17a]" style={{ width: `${progressPct}%` }} />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleTogglePlay}
                className="neo-btn bg-[#05e17a] px-4 py-2 text-xs text-black sm:text-sm"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {isPlaying ? "Tạm dừng" : "Phát mô phỏng 16 giây"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="neo-btn bg-white px-3 py-2 text-xs text-black sm:text-sm"
              >
                <RotateCcw className="h-4 w-4" />
                Đặt lại 0s
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {campaign.scenes.map((scene, idx) => {
              const selected = idx === activeSceneIdx;
              return (
                <button
                  key={scene.index}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setElapsedSec(idx * 4);
                  }}
                  className={`border-2 border-black p-2 text-left text-xs font-bold cursor-pointer ${
                    selected ? "bg-[#facc00] text-black" : "bg-white text-black/80"
                  }`}
                >
                  <div>Cảnh {scene.index}</div>
                  <div className="text-[11px] font-medium">{scene.timeRange}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:col-span-6">
          <div className="border-2 border-black bg-white p-4">
            <h4 className="text-base font-extrabold text-black">{activeScene.title}</h4>
            <p className="mt-1 text-xs font-bold text-[#1d63ed]">Trọng tâm hình ảnh: {activeScene.visualFocus}</p>
            <p className="mt-2 text-xs leading-relaxed text-black/85">
              <strong>Lệnh máy quay Veo 3.1 Lite ({campaign.aspectRatio}, 4s):</strong> {activeScene.cameraPrompt}
            </p>
          </div>

          <div className="border-2 border-black bg-[#ecfff5] p-4 text-xs">
            <div className="flex items-center gap-2 font-extrabold text-black">
              <Volume2 className="h-4 w-4 text-[#049c54]" />
              <span>Cấu trúc tách đôi Eleven v4 (Ngăn lỗi lặp 23 lần đến 35,8 lần)</span>
            </div>
            <p className="mt-2 text-black">
              <strong>Trường prompt (Lời đọc sạch, 0 dấu ngoặc vuông):</strong> &ldquo;{activeScene.spokenVoClean}&rdquo;
            </p>
            <p className="mt-1.5 text-black/80">
              <strong>Trường instructions (Chỉ dẫn giọng tách riêng):</strong> {activeScene.voiceInstructions}
            </p>
          </div>

          <div className="border-2 border-black bg-white p-4 text-xs">
            <p className="font-extrabold text-black">Danh sách Tự sửa hậu kỳ 0 credit trong Sandbox (Day 4 Auto-Fix):</p>
            <ul className="mt-2 space-y-1.5 text-black/85">
              {campaign.sandboxAutoFixes.map((fix) => (
                <li key={fix.code} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#049c54]" />
                  <span>
                    <strong>{fix.label}:</strong> {fix.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-2 border-black bg-[#facc00] p-3.5 text-xs text-black">
            <div className="flex flex-wrap items-center justify-between gap-2 font-extrabold">
              <span>Hóa đơn 2 lớp cho trọn clip 16 giây (4 x 4s Veo + ảnh + 4 audio):</span>
              <span className="text-base">{formatVn(campaign.totalCredits)} cr</span>
            </div>
            <p className="mt-1">
              Media gốc {formatVn(campaign.mediaCreditsRaw)} cr + Lớp điều phối 10% ({formatVn(campaign.orchestrationCredits)} cr).
              So với chat tự do không cổng chặn: {campaign.naiveCreditsRange}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
