"""Cầu nối đọc trực tiếp hợp đồng sống Day 7 và Day 1 đến Day 6 cho Day 8 (VinMotion GTM)."""

from __future__ import annotations

import copy
import json
from pathlib import Path
from typing import Any

WORKSPACE_ROOT = Path(__file__).resolve().parents[2]

EMBEDDED_SNAPSHOT: dict[str, Any] = {
    "day7": {
        "customer_id": "D1-VINMOTION",
        "customer_name": "VinMotion (Product Marketing)",
        "entry_monthly_credits": 24000,
        "scale_12m_monthly_credits": 112000,
        "top3_count": 3,
        "hardware_lock": {
            "motion2_dof": 29,
            "motion2_weight_kg": 63,
            "motion2_payload_rated_kg": 5,
            "motion2_payload_peak_kg": 15,
            "motion2_knee_torque_nm": 330,
            "motion2_battery_swap_sec": 60,
            "motion2_chip": "Qualcomm Dragonwing IQ9/IQ10",
            "minimotion_height_cm": 130,
        },
    },
    "unit_credits": {
        "text_gate": 1.0,
        "tts_eleven_v4": 11.0,
        "agent_repair": 17.0,
        "text_baseline": 30.0,
        "agent_audit": 88.0,
        "image_seedream_55": 300.0,
        "video_veo_lite_4s": 1000.0,
    },
    "upstream_metrics": {
        "day1_smoke_credits": 314,
        "day2_probe_credits": 167.0,
        "day2_confirmed_hypotheses": 10,
        "day3_judge_v2_kappa": 1.0,
        "day3_eval_saving_pct": 77.46,
        "day4_repair_saving_pct": 95.82,
        "day5_pilot_monthly_credits": 11085.2,
        "day6_ltv_cac_ratio": 57.46,
        "day6_k_effective": 0.824,
    },
}


def _read_json(path: Path) -> dict[str, Any]:
    """Đọc tệp JSON UTF-8 an toàn."""
    with path.open("r", encoding="utf-8") as fh:
        return json.load(fh)


def load_upstream_context(root: Path | None = None) -> tuple[str, dict[str, Any]]:
    """Nạp hợp đồng Day 7 và các chỉ số liên thông Day 1..6; rơi về EMBEDDED_SNAPSHOT nếu thiếu."""
    base = root if root is not None else WORKSPACE_ROOT
    snap = copy.deepcopy(EMBEDDED_SNAPSHOT)
    d7_path = base / "day7-vinmotion-dream-discovery/data/day7/day7_discovery_contract.json"
    d7_rep_path = base / "day7-vinmotion-dream-discovery/data/day7/day7_discovery_report.json"
    if not (d7_path.is_file() and d7_rep_path.is_file()):
        return "EMBEDDED_SNAPSHOT", snap
    try:
        d7c = _read_json(d7_path)
        d7r = _read_json(d7_rep_path)
        up = d7r["upstream"]
        snap["day7"].update({
            "customer_id": str(d7c["customer_id"]),
            "customer_name": str(d7c["customer_name"]),
            "entry_monthly_credits": int(d7c["monthly_credit_target"]["entry"]),
            "scale_12m_monthly_credits": int(d7c["monthly_credit_target"]["scale_12m"]),
            "top3_count": len(d7c["top3_opportunities"]),
            "hardware_lock": dict(d7c["hardware_lock"]),
        })
        snap["upstream_metrics"].update({
            "day1_smoke_credits": int(up["day1"]["net_credit_spent"]),
            "day2_probe_credits": float(up["day2"]["probe_credits_spent"]),
            "day2_confirmed_hypotheses": int(up["day2"]["confirmed_count"]),
            "day3_judge_v2_kappa": float(up["day3"]["judge_v2_kappa"]),
            "day3_eval_saving_pct": float(up["day3"]["credit_saving_pct"]),
            "day4_repair_saving_pct": float(up["day4"]["credit_saving_pct"]),
            "day5_pilot_monthly_credits": float(up["day5"]["pilot_monthly_credits"]),
            "day6_ltv_cac_ratio": float(up["day6"]["ltv_cac_ratio"]),
            "day6_k_effective": float(up["day6"]["k_effective"]),
        })
    except (OSError, KeyError, ValueError, json.JSONDecodeError):
        return "EMBEDDED_SNAPSHOT", copy.deepcopy(EMBEDDED_SNAPSHOT)
    return "LIVE_DAY1_TO_DAY7_CONTRACTS", snap
