/** Bộ quy tắc tiền kiểm vật lý 0 credit và công thức ROI đồng bộ 100% với Python. */

import type { GuardrailFinding, GuardrailReport } from "@/types";

const MAX_ZOD_CHARS = 12000;

function foldAscii(text: string): string {
  return text
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/** Chạy 8 cổng tiền kiểm vật lý/pháp lý tất định trên trình duyệt (0 credit). */
export function auditVinMotionBrief(rawText: string): GuardrailReport {
  const ascii = foldAscii(rawText);
  const findings: GuardrailFinding[] = [];

  if (rawText.length > MAX_ZOD_CHARS) {
    findings.push({
      rule_id: "VM-ZOD-LEN",
      severity: "BLOCK",
      matched: `${rawText.length} ký tự`,
      fix: `Rút gọn bản brief dưới giới hạn ${MAX_ZOD_CHARS} ký tự của biểu mẫu Vita Dream.`,
    });
  }

  for (const m of ascii.matchAll(/(?:tai(?:\s+trong)?|nang|mang|xach)[^.;\n]{0,20}?(\d{1,3})\s*kg/g)) {
    const kg = Number(m[1]);
    if (kg > 15) {
      findings.push({
        rule_id: "VM-PHY-LOAD",
        severity: "BLOCK",
        matched: m[0],
        fix: "Sửa về tải định mức 5 kg liên tục hoặc tải đỉnh 15 kg theo bảng sự thật Motion 2.",
      });
      break;
    }
    if (kg > 5 && m[0].includes("lien tuc")) {
      findings.push({
        rule_id: "VM-PHY-LOAD",
        severity: "BLOCK",
        matched: m[0],
        fix: "Phân biệt rõ 5 kg tải liên tục và 15 kg tải đỉnh.",
      });
      break;
    }
  }

  if (ascii.includes("motion 2")) {
    for (const m of ascii.matchAll(/\b(\d{1,2})\s*dof\b/g)) {
      const idx = m.index ?? 0;
      const before = ascii.slice(Math.max(0, idx - 25), idx);
      if (Number(m[1]) !== 29 && !before.includes("minimotion")) {
        findings.push({
          rule_id: "VM-PHY-DOF",
          severity: "BLOCK",
          matched: m[0],
          fix: "Motion 2 có đúng 29 DoF (MiniMotion có 24 DoF).",
        });
      }
    }
  }

  if (ascii.includes("minimotion")) {
    for (const m of ascii.matchAll(/minimotion[^.;\n]{0,30}?(\d{2,3})\s*cm/g)) {
      if (Number(m[1]) !== 130) {
        findings.push({
          rule_id: "VM-PHY-MINI",
          severity: "BLOCK",
          matched: m[0],
          fix: "Sửa chiều cao MiniMotion về đúng 130 cm.",
        });
      }
    }
  }

  for (const m of ascii.matchAll(/lien tuc[^.;\n]{0,20}?(\d{1,2})\s*(?:gio|h\b)/g)) {
    const hasSwap =
      ascii.includes("thay pin nong") ||
      ascii.includes("pin nong") ||
      ascii.includes("60 giay") ||
      ascii.includes("60s");
    if (Number(m[1]) > 3 && !hasSwap) {
      findings.push({
        rule_id: "VM-PHY-BATT",
        severity: "BLOCK",
        matched: m[0],
        fix: "Nêu rõ cơ chế thay pin nóng dưới 60 giây khi mô tả vận hành dài hơn 3 giờ.",
      });
    }
  }

  const snapMatch = ascii.match(/\bsnapdragon\b/);
  if (snapMatch) {
    findings.push({
      rule_id: "VM-PHY-CHIP",
      severity: "BLOCK",
      matched: snapMatch[0],
      fix: "Thay 'Snapdragon' bằng 'Qualcomm Dragonwing IQ9/IQ10'.",
    });
  }

  const bracketMatch = rawText.match(/\[[^\]\n]{1,60}\]/);
  if (bracketMatch) {
    findings.push({
      rule_id: "VM-TTS-BRACKET",
      severity: "BLOCK",
      matched: bracketMatch[0],
      fix: "Xóa thẻ chỉ dẫn [...] trước khi gửi kịch bản sang Eleven v4.",
    });
  }

  if (!ascii.includes("ai concept visualization") && !ascii.includes("minh hoa y tuong ai")) {
    findings.push({
      rule_id: "VM-AI-LABEL",
      severity: "WARN",
      matched: "Thiếu nhãn minh họa AI",
      fix: "Bổ sung 'AI Concept Visualization' hoặc 'Minh họa ý tưởng AI' cho cảnh thương mại.",
    });
  }

  const blockCount = findings.filter((f) => f.severity === "BLOCK").length;
  const warnCount = findings.filter((f) => f.severity === "WARN").length;
  return {
    schema: "vita-qa-report/v2",
    credits_spent: 0,
    char_count: rawText.length,
    verdict: blockCount > 0 ? "BLOCK" : warnCount > 0 ? "WARN" : "PASS",
    block_count: blockCount,
    warn_count: warnCount,
    findings,
  };
}

/** Tính toán ROI 12 tháng đồng nhất công thức với `vinmotion_gtm/gtm_model.py`. */
export function computeRoiProjection(
  kitsPerMonth: number,
  videoRatioPct: number,
  tier0CatchPct: number,
  vndPerCredit: number,
  agencyCostPerKitVnd = 12_000_000,
) {
  const baseKitCr = 311 + (videoRatioPct / 100) * 1000 + 119;
  const avoidedReworkCr = (tier0CatchPct / 100) * 0.4 * (baseKitCr * 0.85);
  const effectiveCrPerKit = Math.max(120, baseKitCr - avoidedReworkCr * 0.35);
  const monthlyCredits = Math.round(kitsPerMonth * effectiveCrPerKit * 10) / 10;
  const dreamAnnualVnd = Math.round(monthlyCredits * vndPerCredit * 12);
  const agencyAnnualVnd = Math.round(kitsPerMonth * agencyCostPerKitVnd * 12);
  const savingsAnnualVnd = agencyAnnualVnd - dreamAnnualVnd;
  const savingsPct =
    agencyAnnualVnd > 0 ? Math.round((savingsAnnualVnd / agencyAnnualVnd) * 10000) / 100 : 0;

  return {
    effectiveCrPerKit: Math.round(effectiveCrPerKit * 10) / 10,
    monthlyCredits,
    dreamAnnualVnd,
    agencyAnnualVnd,
    savingsAnnualVnd,
    savingsPct,
  };
}
