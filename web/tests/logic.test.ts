import assert from "node:assert/strict";
import test from "node:test";
import { evaluatePhysicalSpecGuardrail } from "../src/lib/guardrailEngine.ts";
import { GUARDRAIL_PRESETS } from "../src/data/labData.ts";
import { runHonestTwoLayerRoi } from "../src/lib/roiEngine.ts";
import { recommendMotion2Tier } from "../src/data/warRoomData.ts";

test("Applying repairedBrief on all 4 presets passes guardrail 100%", () => {
  for (const preset of GUARDRAIL_PRESETS) {
    const first = evaluatePhysicalSpecGuardrail(preset.brief);
    const afterRepair = evaluatePhysicalSpecGuardrail(first.repairedBrief);
    assert.equal(
      afterRepair.passed,
      true,
      `Preset ${preset.id} still failed after repair: ${JSON.stringify(afterRepair.findings)}`
    );
    assert.equal(afterRepair.gateToken, "PASS");
  }
});

test("Guardrail catches empty brief cleanly", () => {
  const res = evaluatePhysicalSpecGuardrail("   ");
  assert.equal(res.passed, false);
  assert.equal(res.gateToken, "FIX");
  assert.ok(res.findings.some((f) => f.ruleId === "EMPTY_BRIEF_INPUT"));
});

test("Guardrail allows Motion 2 mass 63 kg and separated 40 kg whole-body test", () => {
  const clean =
    "Motion 2 cao 1.632 mm, nặng 63 kg, 29 DoF, tải 5 kg (đỉnh 15 kg; tách riêng bài test chịu lực toàn thân 40 kg), chạy 2 giờ kèm thay pin nóng dưới 60 giây trên Qualcomm Dragonwing IQ9/IQ10. (AI Concept Visualization)";
  const res = evaluatePhysicalSpecGuardrail(clean);
  assert.equal(res.passed, true);
  assert.equal(res.gateToken, "PASS");
  assert.equal(res.findings.length, 0);
  const parsed = JSON.parse(res.qaReportJson) as { schema: string; gateDecision: string };
  assert.equal(parsed.schema, "vita-qa-report/v2");
  assert.equal(parsed.gateDecision, "PASS");
});

test("Guardrail catches unseparated 40 kg payload, Snapdragon, 12h without swap, [...] and missing disclosure", () => {
  const bad =
    "[Giọng hào hứng] Motion 2 nâng 40 kg suốt 12 giờ chạy chip Snapdragon với 40 khớp tự chủ 100%.";
  const res = evaluatePhysicalSpecGuardrail(bad);
  const ids = new Set(res.findings.map((f) => f.ruleId));
  assert.equal(res.passed, false);
  assert.ok(ids.has("SPEC_PAYLOAD_OVER_15KG"));
  assert.ok(ids.has("SPEC_MOTION2_DOF_MISMATCH"));
  assert.ok(ids.has("SPEC_RUNTIME_WITHOUT_HOTSWAP"));
  assert.ok(ids.has("PARTNER_CHIP_BRAND_ERROR"));
  assert.ok(ids.has("CLAIM_ABSOLUTE_AUTONOMY"));
  assert.ok(ids.has("TTS_STAGE_DIRECTION_LEAK"));
  assert.ok(ids.has("MISSING_AI_DISCLOSURE"));
  assert.ok(res.repairedBrief.includes("Qualcomm Dragonwing IQ9/IQ10"));
  assert.ok(res.repairedBrief.includes("AI Concept Visualization"));
  assert.ok(!res.repairedBrief.includes("[Giọng hào hứng]"));
  const recheck = evaluatePhysicalSpecGuardrail(res.repairedBrief);
  assert.equal(recheck.passed, true, `Repaired 40kg brief still failed: ${JSON.stringify(recheck.findings)}`);
});

test("Guardrail catches MiniMotion wrong height (175 cm) and wrong DoF (29 DoF)", () => {
  const badMini = "MiniMotion cao 175 cm, nặng 38 kg, 29 DoF. (AI Concept Visualization)";
  const res = evaluatePhysicalSpecGuardrail(badMini);
  const ids = new Set(res.findings.map((f) => f.ruleId));
  assert.ok(ids.has("SPEC_MINIMOTION_HEIGHT_MISMATCH"));
  assert.ok(ids.has("SPEC_MINIMOTION_DOF_MISMATCH"));
  assert.ok(res.repairedBrief.includes("130 cm"));
  assert.ok(res.repairedBrief.includes("24 DoF"));
});

test("Guardrail catches Zod > 12.000 chars cap and truncates safely", () => {
  const huge = `${"Motion 2 29 DoF. ".repeat(800)} (AI Concept Visualization)`;
  assert.ok(huge.length > 12000);
  const res = evaluatePhysicalSpecGuardrail(huge);
  assert.ok(res.findings.some((f) => f.ruleId === "ZOD_CHAR_LIMIT_RISK"));
  assert.ok(res.repairedBrief.length <= 8050);
});

test("ROI engine preserves 2-layer invariants and model shares sum to 100%", () => {
  const out = runHonestTwoLayerRoi({
    verticalKitsPerMonth: 12,
    languagesPerKit: 4,
    precheckAdoptionPct: 100,
    traditionalCostPerKitM: 22,
    vndPerCreditAssumption: 25,
  });
  assert.equal(out.orchestrationRatePct, 10.0);
  assert.ok(out.naiveCredits > out.optimizedCredits);
  assert.ok(out.traditionalCostM > out.optimizedDreamCostM);
  const shareSum = out.modelBreakdown.reduce((acc, r) => acc + r.sharePct, 0);
  assert.ok(Math.abs(shareSum - 100) < 0.01);
});

test("Motion 2 tier recommender covers Basic, Advanced, Ultra cleanly", () => {
  assert.equal(recommendMotion2Tier("hospitality", "standard", "local"), "M2Basic");
  assert.equal(recommendMotion2Tier("factory", "custom", "enterprise"), "M2Advanced");
  assert.equal(recommendMotion2Tier("teleop", "standard", "local"), "M2Ultra");
  assert.equal(recommendMotion2Tier("hospitality", "full_research", "local"), "M2Ultra");
  assert.equal(recommendMotion2Tier("hospitality", "standard", "cross_border"), "M2Ultra");
});
