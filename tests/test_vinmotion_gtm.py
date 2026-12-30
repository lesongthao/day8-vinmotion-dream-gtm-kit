"""Bộ kiểm thử tự động cho Day 8 (VinMotion GTM Kit & Tiền kiểm vật lý)."""

from __future__ import annotations

import importlib.util
from pathlib import Path

from vinmotion_gtm.build_artifacts import build_all_artifacts
from vinmotion_gtm.gtm_model import compute_roi_projection
from vinmotion_gtm.physics_guardrail import MAX_ZOD_CHARS, audit_vinmotion_brief
from vinmotion_gtm.upstream_bridge import EMBEDDED_SNAPSHOT, load_upstream_context
from vinmotion_gtm.workflow_builder import build_gtm_workflow, validate_gtm_workflow


def test_embedded_snapshot_matches_live_day7() -> None:
    """Bản chụp độc lập phải khớp hợp đồng sống Day 7 khi có mặt."""
    mode, live = load_upstream_context()
    if mode == "EMBEDDED_SNAPSHOT":
        assert live == EMBEDDED_SNAPSHOT
        return
    assert live["day7"]["scale_12m_monthly_credits"] == EMBEDDED_SNAPSHOT["day7"]["scale_12m_monthly_credits"]
    assert live["day7"]["hardware_lock"] == EMBEDDED_SNAPSHOT["day7"]["hardware_lock"]
    assert live["upstream_metrics"]["day4_repair_saving_pct"] == EMBEDDED_SNAPSHOT["upstream_metrics"]["day4_repair_saving_pct"]


def test_standalone_fallback(tmp_path: Path) -> None:
    """Trả đúng EMBEDDED_SNAPSHOT khi chạy CI tách rời."""
    mode, snap = load_upstream_context(root=tmp_path)
    assert mode == "EMBEDDED_SNAPSHOT"
    assert snap["day7"]["entry_monthly_credits"] == 24000


def test_physics_guardrail_clean_brief_passes() -> None:
    """Kịch bản hợp chuẩn đầy đủ nhãn AI phải đạt PASS 0 credit."""
    text = (
        "Motion 2 (29 DoF, tải định mức 5 kg, đỉnh 15 kg, chip Qualcomm Dragonwing IQ9/IQ10) "
        "thay pin nóng dưới 60 giây. Minh họa ý tưởng AI."
    )
    res = audit_vinmotion_brief(text)
    assert res["verdict"] == "PASS"
    assert res["credits_spent"] == 0
    assert res["findings"] == []


def test_physics_guardrail_catches_all_critical_violations() -> None:
    """Bắt đầy đủ tải >15 kg, DoF sai, MiniMotion sai, pin >3h thiếu swap, Snapdragon, [...], >12000 ký tự."""
    bad = (
        "[đọc chậm] Motion 2 có 32 DoF, dùng Snapdragon, nâng 25 kg liên tục 8 giờ. "
        "MiniMotion cao 155 cm."
    )
    ids = {f["rule_id"] for f in audit_vinmotion_brief(bad)["findings"]}
    assert {"VM-PHY-LOAD", "VM-PHY-DOF", "VM-PHY-MINI", "VM-PHY-BATT", "VM-PHY-CHIP", "VM-TTS-BRACKET", "VM-AI-LABEL"}.issubset(ids)

    over_len = "a" * (MAX_ZOD_CHARS + 10)
    ids_len = {f["rule_id"] for f in audit_vinmotion_brief(over_len)["findings"]}
    assert "VM-ZOD-LEN" in ids_len


def test_gtm_workflow_passes_local_and_day2_validators() -> None:
    """Workflow Day 8 vượt qua cả kiểm định cục bộ lẫn validator gốc của Day 2."""
    wf = build_gtm_workflow()
    assert validate_gtm_workflow(wf) == []
    d2_val = Path(__file__).resolve().parents[2] / "day2-inside-the-agent/harness/probe_validator.py"
    if d2_val.is_file():
        spec = importlib.util.spec_from_file_location("day2_probe_validator", d2_val)
        assert spec and spec.loader
        mod = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(mod)
        assert mod.validate_probe_workflow(wf) == []


def test_roi_projection_consistency() -> None:
    """Đảm bảo công thức ROI trả về tiết kiệm dương và tỷ lệ hợp lệ."""
    roi = compute_roi_projection(kits_per_month=16, video_ratio_pct=100, tier0_catch_pct=85, vnd_per_credit=120)
    assert roi["savings_annual_vnd"] > 0
    assert 90.0 < roi["savings_pct"] < 100.0


def test_build_artifacts_in_temp_dir(tmp_path: Path) -> None:
    """Xuất đủ tệp báo cáo, mẫu QA và workflow JSON trong thư mục tạm."""
    report = build_all_artifacts(output_root=tmp_path)
    assert (tmp_path / "data/day8/day8_gtm_report.json").is_file()
    assert (tmp_path / "assets/day8/vinmotion-day8-gtm-workflow.json").is_file()
    assert (tmp_path / "assets/day8/sample-qa-report-v2.json").is_file()
    assert len(report["verticals"]) == 5
