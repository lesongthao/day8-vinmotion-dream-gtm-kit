"""Bộ sinh và kiểm định workflow pam.workflow v1 chuẩn lược đồ thật cho Day 8."""

from __future__ import annotations

from collections import deque
import re
from typing import Any

VALID_NODE_TYPES: frozenset[str] = frozenset(
    {"ask", "media", "text", "image", "video", "speech", "music", "transcribe", "agent", "if", "foreach"}
)
STEP_REF_RE = re.compile(r"(?:@step:|\(step:)([A-Za-z0-9_-]+)")


def _ref(step_id: str, caption: str) -> dict[str, str]:
    """Tạo đối tượng refs tường minh tuân thủ bất biến H07."""
    return {"ref": f"step:{step_id}", "role": "Reference", "caption": caption}


def _node(nid: str, ntype: str, label: str, x: int, y: int, config: dict[str, Any]) -> dict[str, Any]:
    """Tạo một node pam.workflow v1."""
    return {"id": nid, "type": ntype, "label": label, "config": config, "position": {"x": x, "y": y}}


def _intake_nodes() -> list[dict[str, Any]]:
    """4 node đầu: đề bài, cổng vật lý 0 cr, rẽ nhánh và sửa lỗi R&D."""
    return [
        _node("ask-d8-pitch", "ask", "1. Nhập đề bài ngành B2B VinMotion", 40, 220, {
            "fields": [
                {"key": "vertical", "question": "Ngành ứng dụng (Sản xuất, Khách sạn, Giáo dục, Kho vận, Bán lẻ)", "required": True},
                {"key": "script_draft", "question": "Bản nháp thông điệp và thông số robot cần kiểm tra", "required": True},
            ]
        }),
        _node("text-d8-physics-gate", "text", "2. Tiền kiểm vật lý và nhãn AI 0 credit", 360, 220, {
            "refs": [_ref("ask-d8-pitch", "Đề bài ngành B2B")],
            "prompt": (
                "Kiểm tra @[1. Nhập đề bài ngành B2B VinMotion](step:ask-d8-pitch): Motion 2 đúng 29 DoF, "
                "tải định mức 5 kg, đỉnh 15 kg, chip Qualcomm Dragonwing IQ9/IQ10, thay pin nóng dưới 60 giây; "
                "MiniMotion cao 130 cm; không dùng Snapdragon, không có thẻ chỉ dẫn ngoặc vuông, có nhãn minh họa ý tưởng AI. "
                "Đạt hết thì trả về DUY NHẤT 4 ký tự PASS; có lỗi trả về FAIL kèm lý do."
            ),
        }),
        _node("if-d8-physics-pass", "if", "3. Đạt cổng vật lý trước khi render", 680, 220, {
            "op": "equals", "ref": "@step:text-d8-physics-gate", "value": "PASS"
        }),
        _node("agent-d8-fix-brief", "agent", "4B. Gợi ý sửa thông số và lưu vết R&D", 680, 460, {
            "refs": [_ref("ask-d8-pitch", "Đề bài gốc"), _ref("text-d8-physics-gate", "Danh sách lỗi vật lý")],
            "prompt": (
                "Từ @[1. Nhập đề bài ngành B2B VinMotion](step:ask-d8-pitch) và "
                "@[2. Tiền kiểm vật lý và nhãn AI 0 credit](step:text-d8-physics-gate), "
                "viết lại bản brief đạt chuẩn R&D dưới 80 từ và gắn nhãn AI Concept Visualization. Không render media."
            ),
        }),
    ]


def _production_nodes() -> list[dict[str, Any]]:
    """5 node sau: soạn pitch, sinh ảnh/giọng, hậu kiểm guidelines và đóng gói 1 trang."""
    return [
        _node("text-d8-pitch-copy", "text", "4A. Soạn kịch bản pitch song ngữ", 1000, 140, {
            "refs": [_ref("ask-d8-pitch", "Đề bài đã đạt chuẩn")],
            "prompt": (
                "Soạn bản pitch ngắn (tiêu đề, 3 lợi ích, lời thoại 16 giây sạch thẻ chỉ dẫn) "
                "từ @[1. Nhập đề bài ngành B2B VinMotion](step:ask-d8-pitch)."
            ),
        }),
        _node("image-d8-keyvisual", "image", "5A. Sinh ảnh phối cảnh thương mại 9:16", 1340, 40, {
            "count": 1,
            "aspectRatio": "9:16",
            "prompt": (
                "Ảnh dọc 9:16 minh họa robot humanoid theo @[4A. Soạn kịch bản pitch song ngữ](step:text-d8-pitch-copy), "
                "bối cảnh thương mại hiện đại, ánh sáng tự nhiên, chừa vùng an toàn đáy 26% và cạnh phải 18%."
            ),
        }),
        _node("speech-d8-vo-vi", "speech", "5B. Giọng đọc thuyết minh tiếng Việt", 1340, 240, {
            "prompt": "Đọc rõ ràng, nhịp độ điềm đạm lời thoại sạch từ @[4A. Soạn kịch bản pitch song ngữ](step:text-d8-pitch-copy).",
            "instructions": "Giọng thuyết minh doanh nghiệp, không đọc chú thích ngoài lời thoại.",
        }),
        _node("agent-d8-final-audit", "agent", "6. Hậu kiểm guidelines trước khi trình", 1680, 140, {
            "refs": [_ref("text-d8-pitch-copy", "Nội dung pitch song ngữ")],
            "prompt": (
                "Đọc /resources/brand/guidelines.md và hậu kiểm @[4A. Soạn kịch bản pitch song ngữ](step:text-d8-pitch-copy). "
                "Cảnh báo rõ nếu workspace đang lệch khỏi VinMotion và chốt danh mục 4 cổng Pilot."
            ),
        }),
        _node("text-d8-leave-behind", "text", "7. Đóng gói tóm tắt 1 trang in PDF", 2000, 140, {
            "refs": [_ref("text-d8-pitch-copy", "Nội dung pitch"), _ref("agent-d8-final-audit", "Kết quả hậu kiểm")],
            "prompt": (
                "Đóng gói @[4A. Soạn kịch bản pitch song ngữ](step:text-d8-pitch-copy) và "
                "@[6. Hậu kiểm guidelines trước khi trình](step:agent-d8-final-audit) thành bản tóm tắt 1 trang."
            ),
        }),
    ]


def build_gtm_workflow() -> dict[str, Any]:
    """Sinh đồ thị 9 bước tác chiến GTM VinMotion (không có ngoặc vuông trong label)."""
    edges = [
        {"id": "d8e-01", "source": "ask-d8-pitch", "target": "text-d8-physics-gate"},
        {"id": "d8e-02", "source": "text-d8-physics-gate", "target": "if-d8-physics-pass"},
        {"id": "d8e-03", "source": "if-d8-physics-pass", "target": "text-d8-pitch-copy", "port": "then"},
        {"id": "d8e-04", "source": "if-d8-physics-pass", "target": "agent-d8-fix-brief", "port": "else"},
        {"id": "d8e-05", "source": "text-d8-pitch-copy", "target": "image-d8-keyvisual"},
        {"id": "d8e-06", "source": "text-d8-pitch-copy", "target": "speech-d8-vo-vi"},
        {"id": "d8e-07", "source": "text-d8-pitch-copy", "target": "agent-d8-final-audit"},
        {"id": "d8e-08", "source": "agent-d8-final-audit", "target": "text-d8-leave-behind"},
    ]
    return {
        "kind": "pam.workflow",
        "version": 1,
        "exportedAt": "2026-12-30T10:15:00.000Z",
        "workflow": {
            "name": "Day 8 - VinMotion Bộ Tác Chiến GTM và Cổng Vật Lý (9 bước)",
            "description": "Quy trình sản xuất bộ pitch B2B VinMotion có cổng tiền kiểm vật lý 0 credit, tách nhánh sửa lỗi và hậu kiểm guidelines trước khi đóng gói.",
            "graph": {"nodes": [*_intake_nodes(), *_production_nodes()], "edges": edges},
        },
    }


def _is_acyclic(node_ids: list[str], edges: list[dict[str, Any]]) -> bool:
    """Kiểm tra đồ thị không chứa chu trình."""
    indeg = {nid: 0 for nid in node_ids}
    adj: dict[str, list[str]] = {nid: [] for nid in node_ids}
    for e in edges:
        src, dst = e.get("source"), e.get("target")
        if src in adj and dst in indeg:
            adj[src].append(dst)
            indeg[dst] += 1
    q = deque([nid for nid, d in indeg.items() if d == 0])
    seen = 0
    while q:
        cur = q.popleft()
        seen += 1
        for nxt in adj[cur]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                q.append(nxt)
    return seen == len(node_ids)


def validate_gtm_workflow(doc: dict[str, Any]) -> list[str]:
    """Kiểm định tệp pam.workflow v1 Day 8 theo toàn bộ ràng buộc thực nghiệm."""
    if doc.get("kind") != "pam.workflow" or doc.get("version") != 1:
        return ["Sai kind/version pam.workflow v1."]
    errors: list[str] = []
    if "\u2014" in str(doc.get("workflow", {}).get("name", "")):
        errors.append("Tên workflow chứa dấu em-dash.")
    graph = doc.get("workflow", {}).get("graph", {})
    nodes, edges = graph.get("nodes", []), graph.get("edges", [])
    node_map: dict[str, dict[str, Any]] = {}
    for n in nodes:
        nid, ntype = n.get("id"), n.get("type")
        if not nid or nid in node_map:
            errors.append(f"Thiếu hoặc trùng id: {nid!r}")
        if ntype not in VALID_NODE_TYPES:
            errors.append(f"Loại node sai: {ntype!r}")
        label = str(n.get("label", ""))
        if "[" in label or "]" in label:
            errors.append(f"Node {nid} chứa ngoặc vuông trong label.")
        if "\u2014" in label:
            errors.append(f"Node {nid} chứa em-dash trong label.")
        node_map[str(nid)] = n
    if_nodes = {nid for nid, n in node_map.items() if n.get("type") == "if"}
    for e in edges:
        if e.get("source") not in node_map or e.get("target") not in node_map:
            errors.append(f"Cạnh {e.get('id')} trỏ tới node không tồn tại.")
    for nid, n in node_map.items():
        cfg = n.get("config", {})
        if n.get("type") == "if" and not {"then", "else"}.issubset({e.get("port") for e in edges if e.get("source") == nid}):
            errors.append(f"Node if {nid} thiếu đủ 2 cổng then/else.")
        for r in cfg.get("refs", []):
            rv = str(r.get("ref", "")).replace("step:", "")
            if rv not in node_map or rv in if_nodes:
                errors.append(f"Node {nid} có refs không hợp lệ: {rv}.")
        for rid in STEP_REF_RE.findall(str(cfg.get("prompt", ""))):
            if rid not in node_map:
                errors.append(f"Node {nid} tham chiếu prompt không tồn tại: {rid}.")
    if not _is_acyclic(list(node_map.keys()), edges):
        errors.append("Đồ thị chứa chu trình.")
    return errors
