"""Trình sinh toàn bộ báo cáo, mẫu JSON tiền kiểm và tệp workflow cho Day 8."""

from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from .gtm_model import (
    EXPANSION_WAVES,
    MEETING_AGENDA_60M,
    OBJECTION_CARDS,
    PILOT_GATES_30D,
    VERTICAL_SHOWCASE,
    compute_roi_projection,
)
from .physics_guardrail import (
    GUARDRAIL_RULES_CATALOG,
    SAMPLE_BRIEFS,
    audit_vinmotion_brief,
)
from .upstream_bridge import load_upstream_context
from .workflow_builder import build_gtm_workflow, validate_gtm_workflow

REPO_ROOT = Path(__file__).resolve().parents[1]


def _write_json(path: Path, payload: dict[str, Any]) -> None:
    """Ghi JSON chuẩn UTF-8 với LF."""
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")


def build_all_artifacts(output_root: Path | None = None) -> dict[str, Any]:
    """Tổng hợp dữ liệu sống Day 7 + Day 1..6 và xuất tệp Day 8."""
    root = output_root if output_root is not None else REPO_ROOT
    source_mode, upstream = load_upstream_context()
    workflow = build_gtm_workflow()
    wf_errors = validate_gtm_workflow(workflow)
    if wf_errors:
        raise ValueError(f"Workflow Day 8 không hợp lệ: {'; '.join(wf_errors)}")

    roi_baseline = compute_roi_projection(
        kits_per_month=16,
        video_ratio_pct=100,
        tier0_catch_pct=85,
        vnd_per_credit=120,
    )
    sample_audits = {b["id"]: audit_vinmotion_brief(b["text"]) for b in SAMPLE_BRIEFS}

    report: dict[str, Any] = {
        "schema": "day8-vinmotion-gtm-report/v1",
        "day": 8,
        "ui_style_code": "kit-06-hyperui-slate-indigo",
        "upstream_source_mode": source_mode,
        "upstream": upstream,
        "kpis": {
            "vertical_count": len(VERTICAL_SHOWCASE),
            "guardrail_rule_count": len(GUARDRAIL_RULES_CATALOG),
            "objection_count": len(OBJECTION_CARDS),
            "workflow_nodes": len(workflow["workflow"]["graph"]["nodes"]),
            "workflow_edges": len(workflow["workflow"]["graph"]["edges"]),
            "savings_pct_baseline": roi_baseline["savings_pct"],
        },
        "verticals": VERTICAL_SHOWCASE,
        "guardrail_rules": GUARDRAIL_RULES_CATALOG,
        "sample_briefs": SAMPLE_BRIEFS,
        "sample_audits": sample_audits,
        "meeting_agenda": MEETING_AGENDA_60M,
        "objections": OBJECTION_CARDS,
        "pilot_gates": PILOT_GATES_30D,
        "expansion_waves": EXPANSION_WAVES,
        "roi_baseline": roi_baseline,
        "workflow_file": "assets/day8/vinmotion-day8-gtm-workflow.json",
    }

    _write_json(root / "data/day8/day8_gtm_report.json", report)
    _write_json(root / "assets/day8/vinmotion-day8-gtm-workflow.json", workflow)
    _write_json(root / "assets/day8/sample-qa-report-v2.json", sample_audits["clean-factory"])
    return report


def main() -> None:
    """Điểm vào dòng lệnh sinh dữ liệu Day 8."""
    report = build_all_artifacts()
    k = report["kpis"]
    print(
        f"[day8] Built GTM report ({report['upstream_source_mode']}): "
        f"verticals={k['vertical_count']}, rules={k['guardrail_rule_count']}, "
        f"wf={k['workflow_nodes']} nodes/{k['workflow_edges']} edges, "
        f"roi_saving={k['savings_pct_baseline']}%"
    )


if __name__ == "__main__":
    main()
