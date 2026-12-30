export type GuardrailSeverity = "BLOCK" | "COST_RISK";

export interface GuardrailFinding {
  ruleId: string;
  severity: GuardrailSeverity;
  title: string;
  detail: string;
  fixAction: string;
  estimatedCreditSaved: number;
}

export interface GuardrailEvaluation {
  passed: boolean;
  gateToken: "PASS" | "FIX";
  charCount: number;
  findings: GuardrailFinding[];
  repairedBrief: string;
  totalCreditsSaved: number;
  qaReportJson: string;
}

const MAX_ZOD_SAFE_CHARS = 12000;
const STAGE_BRACKET_RE = /\[[^\]\n]{1,160}\]/;
const STAGE_BRACKET_GLOBAL_RE = /\[[^\]\n]{1,160}\]\s*/g;
const FOLDED_BOX_RE = /\d+(?:[.,]\d+)?\s*[x×]\s*\d+(?:[.,]\d+)?\s*[x×]\s*\d+(?:[.,]\d+)?\s*cm\b/gi;

function checkPayloadRule(text: string): GuardrailFinding | null {
  const matches = [...text.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:kg|kilogram)/gi)];
  const separatesWholeBody = /toàn thân|whole[-\s]?body|structural|chịu lực khung/i.test(text);
  for (const m of matches) {
    const val = Number(m[1].replace(",", "."));
    if (Number.isNaN(val)) continue;
    const isRobotMass = val === 63 || val === 38;
    const isValidWholeBody = val === 40 && separatesWholeBody;
    if (val > 15 && !isRobotMass && !isValidWholeBody) {
      return {
        ruleId: "SPEC_PAYLOAD_OVER_15KG",
        severity: "BLOCK",
        title: "Sai tải trọng thao tác tay (> 15 kg)",
        detail: `Phát hiện mức tải ${m[1]} kg. Motion 2 có tải định mức 5 kg, đỉnh 15 kg (bài test chịu lực toàn thân 40 kg phải tách riêng, không gộp vào tải nâng tay).`,
        fixAction: "Đưa về tải định mức 5 kg, đỉnh 15 kg (hoặc chú thích rõ bài test toàn thân 40 kg).",
        estimatedCreditSaved: 1300,
      };
    }
  }
  return null;
}

function checkDofAndHeightRules(text: string): GuardrailFinding[] {
  const out: GuardrailFinding[] = [];
  const mentionsMini = /minimotion/i.test(text);
  const mentionsMotion2 = /motion\s*2|m2basic|m2advanced|m2ultra/i.test(text) || !mentionsMini;

  const dofMatches = [...text.matchAll(/(\d+)\s*(?:dof|bậc tự do|khớp|degrees of freedom)/gi)];
  for (const m of dofMatches) {
    const val = Number(m[1]);
    if (mentionsMini && !/motion\s*2/i.test(text) && val !== 24) {
      out.push({
        ruleId: "SPEC_MINIMOTION_DOF_MISMATCH",
        severity: "BLOCK",
        title: "Sai số bậc tự do MiniMotion",
        detail: `Phát hiện ${val} DoF trong brief MiniMotion. Datasheet xác thực MiniMotion là 24 DoF.`,
        fixAction: "Khóa lại đúng 24 DoF cho MiniMotion.",
        estimatedCreditSaved: 1000,
      });
      break;
    }
    if (mentionsMotion2 && val !== 29 && !(mentionsMini && val === 24)) {
      out.push({
        ruleId: "SPEC_MOTION2_DOF_MISMATCH",
        severity: "BLOCK",
        title: "Sai số bậc tự do Motion 2",
        detail: `Phát hiện ${val} DoF/khớp. Datasheet chính thức của Motion 2 là 29 DoF.`,
        fixAction: "Đổi về đúng 29 DoF theo tài liệu Motion 2 Truth Sheet.",
        estimatedCreditSaved: 1000,
      });
      break;
    }
  }

  if (mentionsMini) {
    const withoutFolded = text.replace(FOLDED_BOX_RE, "");
    const cmMatches = [...withoutFolded.matchAll(/(\d+(?:[.,]\d+)?)\s*cm\b/gi)];
    const mMatches = [...withoutFolded.matchAll(/(\d+[.,]\d+)\s*m\b/gi)];
    const wrongCm = cmMatches.find((m) => Math.round(Number(m[1].replace(",", "."))) !== 130);
    const wrongM = mMatches.find((m) => {
      const val = Number(m[1].replace(",", "."));
      return Math.abs(val - 1.3) > 0.05 && Math.abs(val - 1.63) > 0.05;
    });
    if (wrongCm || wrongM) {
      const badVal = wrongCm ? `${wrongCm[1]} cm` : `${wrongM?.[1]} m`;
      out.push({
        ruleId: "SPEC_MINIMOTION_HEIGHT_MISMATCH",
        severity: "BLOCK",
        title: "Sai chiều cao MiniMotion",
        detail: `Phát hiện chiều cao ${badVal} cho MiniMotion. Chiều cao xác thực của MiniMotion là 130 cm (1,3 m).`,
        fixAction: "Khóa chính xác chiều cao MiniMotion là 130 cm.",
        estimatedCreditSaved: 300,
      });
    }
  }
  return out;
}

function checkRuntimeChipAndClaims(text: string): GuardrailFinding[] {
  const out: GuardrailFinding[] = [];
  const hasHotSwap = /thay pin|hot[-\s]?swap|<\s*60\s*s|dưới 60 giây|tự sạc/i.test(text);
  const hourMatches = [...text.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:giờ|h\b|hours?|tiếng)/gi)];
  const overThreeHours = hourMatches.find((m) => Number(m[1].replace(",", ".")) > 3);
  if (overThreeHours && !hasHotSwap) {
    out.push({
      ruleId: "SPEC_RUNTIME_WITHOUT_HOTSWAP",
      severity: "BLOCK",
      title: "Thời lượng pin > 3 giờ thiếu cơ chế thay pin nóng",
      detail: `Ghi chạy ${overThreeHours[1]} giờ nhưng không nêu thay pin nóng dưới 60 giây (pin gốc chạy 2 giờ đi bộ, 3 giờ đứng).`,
      fixAction: "Bổ sung cơ chế thay pin nóng dưới 60 giây hoặc tự sạc theo ca.",
      estimatedCreditSaved: 1000,
    });
  }

  if (/snapdragon/i.test(text)) {
    out.push({
      ruleId: "PARTNER_CHIP_BRAND_ERROR",
      severity: "BLOCK",
      title: "Sai tên nền tảng chip Qualcomm",
      detail: "Ghi 'Snapdragon' là sai quy chuẩn đồng thương hiệu CES 2027. Motion 2 sử dụng Qualcomm Dragonwing IQ9/IQ10.",
      fixAction: "Đổi 'Snapdragon' thành 'Qualcomm Dragonwing IQ9/IQ10'.",
      estimatedCreditSaved: 1600,
    });
  }

  if (/100\s*%|tự chủ hoàn toàn|thay thế toàn bộ công nhân|không cần con người|zero human/i.test(text)) {
    out.push({
      ruleId: "CLAIM_ABSOLUTE_AUTONOMY",
      severity: "BLOCK",
      title: "Tuyên bố tự chủ tuyệt đối hoặc thổi phồng thay thế nhân lực",
      detail: "Vi phạm văn hóa khoa học của VinMotion và định vị Human-in-the-Loop đạt giải IEEE Humanoids 2026.",
      fixAction: "Chuyển sang ngôn ngữ hỗ trợ vận hành an toàn có con người giám sát trong vòng lặp.",
      estimatedCreditSaved: 1000,
    });
  }

  if (STAGE_BRACKET_RE.test(text)) {
    out.push({
      ruleId: "TTS_STAGE_DIRECTION_LEAK",
      severity: "COST_RISK",
      title: "Rò chỉ dẫn diễn xuất [...] vào lời đọc Eleven v4",
      detail: "Dấu ngoặc vuông [...] trong prompt dễ bị mô hình TTS đọc thành tiếng, kích hoạt vòng lặp thử lại đội phí 23 lần đến 35,8 lần.",
      fixAction: "Tách sạch [...] sang trường instructions riêng của node speech.",
      estimatedCreditSaved: 458,
    });
  }

  if (!/ai concept visualization/i.test(text)) {
    out.push({
      ruleId: "MISSING_AI_DISCLOSURE",
      severity: "BLOCK",
      title: "Thiếu nhãn minh bạch AI Concept Visualization",
      detail: "Quy chuẩn Two-Layer Trust Split yêu cầu 100% tài sản mô phỏng từ Dream gắn rõ nhãn 'AI Concept Visualization'.",
      fixAction: "Tự động gắn nhãn 'AI Concept Visualization' ở cuối thông điệp và góc an toàn khung hình.",
      estimatedCreditSaved: 300,
    });
  }

  if (text.length > MAX_ZOD_SAFE_CHARS) {
    out.push({
      ruleId: "ZOD_CHAR_LIMIT_RISK",
      severity: "COST_RISK",
      title: "Vượt trần an toàn 12.000 ký tự của node text",
      detail: `Độ dài hiện tại ${text.length} ký tự, dễ chạm giới hạn 50.000 ký tự gây lỗi Zod ở bước nối tiếp (sự cố thực tế Day 1 Lượt 3).`,
      fixAction: "Cắt gọn bản tóm tắt xuống <= 8.000 ký tự trước khi truyền sang bước sau.",
      estimatedCreditSaved: 350,
    });
  }
  return out;
}

function repairMiniMotionHeight(text: string): string {
  const placeholders: string[] = [];
  const protectedText = text.replace(FOLDED_BOX_RE, (match) => {
    placeholders.push(match);
    return `__FOLDED_DIM_${placeholders.length - 1}__`;
  });

  const fixed = protectedText
    .replace(/(\d+(?:[.,]\d+)?)\s*cm\b/gi, (match, numStr: string) => {
      return Math.round(Number(numStr.replace(",", "."))) !== 130 ? "130 cm" : match;
    })
    .replace(/(\d+[.,]\d+)\s*m\b/gi, (match, numStr: string) => {
      const val = Number(numStr.replace(",", "."));
      if (Math.abs(val - 1.3) <= 0.05 || Math.abs(val - 1.63) <= 0.05) return match;
      return "1,3 m (130 cm)";
    });

  return fixed.replace(/__FOLDED_DIM_(\d+)__/g, (_, idx: string) => placeholders[Number(idx)] ?? "");
}

function buildRepairedBrief(raw: string, findings: GuardrailFinding[]): string {
  let fixed = raw.trim();
  if (!fixed) {
    return "Chưa có nội dung đầu vào để kiểm tra.";
  }

  fixed = fixed.replace(STAGE_BRACKET_GLOBAL_RE, "");
  fixed = fixed.replace(/snapdragon(?:\s+[a-z0-9-]+)?/gi, "Qualcomm Dragonwing IQ9/IQ10");
  const separatesWholeBody = /toàn thân|whole[-\s]?body|structural|chịu lực khung/i.test(fixed);
  fixed = fixed.replace(/(\d+(?:[.,]\d+)?)\s*(?:kg|kilogram)/gi, (match, numStr: string) => {
    const val = Number(numStr.replace(",", "."));
    const isValidWholeBody = val === 40 && separatesWholeBody;
    if (val > 15 && val !== 63 && val !== 38 && !isValidWholeBody) {
      return "5 kg định mức (đỉnh 15 kg)";
    }
    return match;
  });

  const mentionsMiniOnly = /minimotion/i.test(fixed) && !/motion\s*2/i.test(fixed);
  fixed = fixed.replace(/(\d+)\s*(dof|bậc tự do|khớp|degrees of freedom)/gi, (match, numStr: string, unit: string) => {
    const val = Number(numStr);
    if (mentionsMiniOnly && val !== 24) return `24 ${unit}`;
    if (!mentionsMiniOnly && val !== 29 && val !== 24) return `29 ${unit}`;
    return match;
  });

  if (findings.some((f) => f.ruleId === "SPEC_MINIMOTION_HEIGHT_MISMATCH")) {
    fixed = repairMiniMotionHeight(fixed);
  }

  fixed = fixed.replace(
    /hoàn toàn tự chủ\s*100\s*%|tự chủ\s*100\s*%|100\s*%\s*tự chủ|tự chủ hoàn toàn/gi,
    "hỗ trợ vận hành an toàn có giám sát Human-in-the-Loop"
  );
  fixed = fixed.replace(
    /thay thế toàn bộ công nhân|không cần con người giám sát|không cần con người|zero human(?:\s+supervision)?/gi,
    "bổ sung nhân lực kỹ thuật và phối hợp an toàn cùng con người"
  );
  fixed = fixed.replace(/100\s*%/g, "mức tin cậy cao theo kiểm định thực địa");

  // Nén dưới ngưỡng an toàn Zod trước khi gắn hậu tố thay pin & nhãn AI để không bị cắt mất
  if (fixed.length > MAX_ZOD_SAFE_CHARS) {
    fixed = `${fixed.slice(0, 7700).trimEnd()}... (đã nén dưới ngưỡng 8.000 ký tự)`;
  }

  if (findings.some((f) => f.ruleId === "SPEC_RUNTIME_WITHOUT_HOTSWAP")) {
    fixed = `${fixed.replace(/[.\s]+$/, "")} (pin 2 đến 3 giờ kèm thay pin nóng dưới 60 giây).`;
  }

  if (!/ai concept visualization/i.test(fixed)) {
    fixed = `${fixed.replace(/[.\s]+$/, "")}. (AI Concept Visualization)`;
  }

  return fixed.replace(/\s{2,}/g, " ").trim();
}

export function evaluatePhysicalSpecGuardrail(rawInput: string): GuardrailEvaluation {
  const trimmed = rawInput.trim();
  const findings: GuardrailFinding[] = [];

  if (!trimmed) {
    findings.push({
      ruleId: "EMPTY_BRIEF_INPUT",
      severity: "BLOCK",
      title: "Chưa nhập nội dung brief cần kiểm tra",
      detail: "Hãy chọn một kịch bản mẫu hoặc nhập trực tiếp brief tiếng Việt/Anh về Motion 2 hoặc MiniMotion.",
      fixAction: "Nhập ít nhất 1 câu mô tả bối cảnh và thông số robot.",
      estimatedCreditSaved: 0,
    });
  } else {
    const payloadHit = checkPayloadRule(trimmed);
    if (payloadHit) findings.push(payloadHit);
    findings.push(...checkDofAndHeightRules(trimmed));
    findings.push(...checkRuntimeChipAndClaims(trimmed));
  }

  const passed = findings.length === 0;
  const repairedBrief = buildRepairedBrief(trimmed, findings);
  const totalCreditsSaved = findings.reduce((sum, item) => sum + item.estimatedCreditSaved, 0);

  const reportObj = {
    schema: "vita-qa-report/v2",
    generatedAt: new Date().toISOString(),
    brand: "VinMotion",
    layer: "Tier-0 Deterministic Physical-Spec Gate (0 credits)",
    gateDecision: passed ? "PASS" : "FIX",
    inputLengthChars: trimmed.length,
    zodSafeLimitChars: MAX_ZOD_SAFE_CHARS,
    violationsCount: findings.length,
    estimatedCreditsSaved: totalCreditsSaved,
    findings,
    repairedOutput: repairedBrief,
  };

  return {
    passed,
    gateToken: passed ? "PASS" : "FIX",
    charCount: trimmed.length,
    findings,
    repairedBrief,
    totalCreditsSaved,
    qaReportJson: JSON.stringify(reportObj, null, 2),
  };
}
