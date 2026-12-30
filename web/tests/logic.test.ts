import assert from "node:assert/strict";
import test from "node:test";
import { evaluatePhysicalSpecGuardrail } from "../src/lib/guardrailEngine.ts";
import { GUARDRAIL_PRESETS } from "../src/data/labData.ts";
import { runHonestTwoLayerRoi } from "../src/lib/roiEngine.ts";
import { recommendMotion2Tier } from "../src/data/warRoomData.ts";
import { EXPECTED_SETUP_NOTES, LIVE_PROOF_ITEMS } from "../src/data/workflowData.ts";
import fs from "node:fs";
import path from "node:path";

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

test("Guardrail repairs standalone 100%, tu chu hoan toan, khong can con nguoi, and zero human to PASS", () => {
  const badClaims =
    "Motion 2 đạt 100% độ chính xác, tự chủ hoàn toàn, không cần con người và zero human supervision. (AI Concept Visualization)";
  const first = evaluatePhysicalSpecGuardrail(badClaims);
  assert.equal(first.passed, false);
  assert.ok(first.findings.some((f) => f.ruleId === "CLAIM_ABSOLUTE_AUTONOMY"));
  const second = evaluatePhysicalSpecGuardrail(first.repairedBrief);
  assert.equal(second.passed, true, `Repaired claims still failed: ${JSON.stringify(second.findings)}`);
});

test("Guardrail catches MiniMotion wrong height (175 cm) and wrong DoF (29 DoF)", () => {
  const badMini = "MiniMotion cao 175 cm, nặng 38 kg, 29 DoF. (AI Concept Visualization)";
  const res = evaluatePhysicalSpecGuardrail(badMini);
  const ids = new Set(res.findings.map((f) => f.ruleId));
  assert.ok(ids.has("SPEC_MINIMOTION_HEIGHT_MISMATCH"));
  assert.ok(ids.has("SPEC_MINIMOTION_DOF_MISMATCH"));
  assert.ok(res.repairedBrief.includes("130 cm"));
  assert.ok(res.repairedBrief.includes("24 DoF"));
  const recheck = evaluatePhysicalSpecGuardrail(res.repairedBrief);
  assert.equal(recheck.passed, true, `Repaired MiniMotion still failed: ${JSON.stringify(recheck.findings)}`);
});

test("Guardrail handles mixed Motion 2 folded dimensions (85 x 49 x 47 cm) and MiniMotion cleanly", () => {
  const validMixed =
    "Motion 2 gập gọn 85 x 49 x 47 cm, 29 DoF, và MiniMotion cao 130 cm, 24 DoF. (AI Concept Visualization)";
  const cleanRes = evaluatePhysicalSpecGuardrail(validMixed);
  assert.equal(cleanRes.passed, true, `False positive on folded dims: ${JSON.stringify(cleanRes.findings)}`);

  const badMixed =
    "Motion 2 gập gọn 85 x 49 x 47 cm, 29 DoF, và MiniMotion cao 175 cm, 24 DoF. (AI Concept Visualization)";
  const badRes = evaluatePhysicalSpecGuardrail(badMixed);
  assert.equal(badRes.passed, false);
  assert.ok(badRes.findings.some((f) => f.ruleId === "SPEC_MINIMOTION_HEIGHT_MISMATCH"));
  assert.ok(badRes.repairedBrief.includes("85 x 49 x 47 cm"));
  assert.ok(badRes.repairedBrief.includes("130 cm"));
  const recheck = evaluatePhysicalSpecGuardrail(badRes.repairedBrief);
  assert.equal(recheck.passed, true, `Repaired mixed brief failed: ${JSON.stringify(recheck.findings)}`);
});

test("Guardrail truncates > 12.000 chars BEFORE appending disclosure/hot-swap so repaired output passes", () => {
  const huge = `${"Motion 2 29 DoF chạy 10 giờ. ".repeat(500)}`;
  assert.ok(huge.length > 12000);
  const res = evaluatePhysicalSpecGuardrail(huge);
  assert.ok(res.findings.some((f) => f.ruleId === "ZOD_CHAR_LIMIT_RISK"));
  assert.ok(res.repairedBrief.length <= 8000);
  assert.ok(res.repairedBrief.includes("AI Concept Visualization"));
  const recheck = evaluatePhysicalSpecGuardrail(res.repairedBrief);
  assert.equal(recheck.passed, true, `Repaired huge brief still failed: ${JSON.stringify(recheck.findings)}`);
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

test("Live proof dataset maps 1:1 to real PNG screenshots and 2 expected setup steps", () => {
  assert.equal(LIVE_PROOF_ITEMS.length, 3);
  const publicDir = path.resolve(import.meta.dirname, "..", "public");
  const stepLabels = new Set(LIVE_PROOF_ITEMS.map((item) => item.stepCountLabel));
  assert.ok(stepLabels.has("12 bước"));
  assert.ok(stepLabels.has("10 bước"));
  for (const item of LIVE_PROOF_ITEMS) {
    assert.ok(item.imagePath.startsWith("live_proof/"));
    const absPath = path.join(publicDir, item.imagePath);
    assert.ok(fs.existsSync(absPath), `Missing live proof PNG: ${absPath}`);
    assert.ok(fs.statSync(absPath).size > 10000, `Suspiciously small PNG: ${absPath}`);
  }
  assert.equal(EXPECTED_SETUP_NOTES.length, 2);
});
