"""Kiểm định tự động toàn bộ hợp đồng kỹ thuật của bộ Day 8 VinMotion GTM Kit.

Kiểm tra:
1. Hợp đồng schema `pam.workflow` v1 trực tiếp của 3 tệp workflow JSON.
2. Toàn vẹn 7 tài sản thị giác, 5 tệp Starter Pack, 3 ảnh bằng chứng nạp sống live_proof và tham chiếu `brand/assets.json#<key>`.
3. Ràng buộc độ dài tệp logic `<= 400` dòng trên `web/src/`.
"""

from __future__ import annotations

import json
import re
import struct
import sys
from pathlib import Path
from typing import Any

EXPECTED_WORKFLOWS: dict[str, int] = {
    "vinmotion_vertical_pitch_workflow.json": 12,
    "vinmotion_ces2027_rapid_workflow.json": 10,
    "vinmotion_ieee_paper_to_social_workflow.json": 9,
}

EXPECTED_DEMOS: tuple[str, ...] = (
    "vinmotion_factory.jpg",
    "vinmotion_hospitality.jpg",
    "vinmotion_teleop.jpg",
    "vinmotion_patrol.jpg",
    "vinmotion_minimotion.jpg",
    "vinmotion_naive_ai_fail.jpg",
    "vinmotion_ces2027_live.png",
)

EXPECTED_STARTER_PACK: tuple[str, ...] = (
    "SKILL.md",
    "motion2_truth_sheet.md",
    "minimotion_truth_sheet.md",
    "vinmotion_brand_guidelines.md",
    "vinmotion_assets_manifest.json",
)

EXPECTED_LIVE_PROOFS: tuple[str, ...] = (
    "dream_canvas_vertical_12steps.png",
    "dream_canvas_ces2027_10steps.png",
    "dream_workflows_list_live.png",
)

EXPECTED_AUDIT_HIGHLIGHTS: tuple[str, ...] = (
    "minimotion_empty_page.png",
    "vi_broken_locale.png",
    "contact_zero_forms.png",
    "careers_raas_clue.png",
    "dream_rd_zero_robotics.png",
)

PNG_MAGIC = b"\x89PNG\r\n\x1a\n"

ASSET_REF_RE = re.compile(r"brand/assets\.json#([a-zA-Z0-9_-]+)")
SPOKEN_PREFIX_RE = re.compile(r"^(?:English|Tieng Viet|Tiếng Việt|Japanese|German)\s*\([A-Z]{2}\)\s*:")


def configure_stdio() -> None:
    """Đảm bảo xuất UTF-8 an toàn trên Windows PowerShell."""
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8", errors="replace")


def validate_node_contract(
    wf_name: str,
    node: dict[str, Any],
    nodes: list[dict[str, Any]],
    nodes_by_id: dict[str, dict[str, Any]],
    manifest_keys: set[str],
) -> list[str]:
    """Kiểm định ràng buộc schema và chống lỗi chi phí cho một nút trong workflow."""
    errors: list[str] = []
    nid = str(node.get("id", ""))
    ntype = str(node.get("type", ""))
    cfg: dict[str, Any] = node.get("config", {})

    if ntype == "if":
        if cfg.get("op") != "equals" or cfg.get("value") != "PASS":
            errors.append(f"{wf_name}#{nid}: nút if bắt buộc op='equals' và value='PASS'")
        if not str(cfg.get("ref", "")).startswith("@step:"):
            errors.append(f"{wf_name}#{nid}: nút if thiếu ref dạng '@step:<id>'")

    elif ntype == "foreach":
        over = cfg.get("over")
        if not isinstance(over, list) or len(over) == 0:
            errors.append(f"{wf_name}#{nid}: foreach phải có danh sách over không rỗng")
        children = [c for c in nodes if c.get("parentId") == nid]
        if not children:
            errors.append(f"{wf_name}#{nid}: foreach chưa có nút con gắn parentId")
        has_speech_child = any(c.get("type") == "speech" for c in children)
        for child in children:
            if "@step:item" not in json.dumps(child.get("config", {}), ensure_ascii=False):
                errors.append(f"{wf_name}#{child.get('id')}: nút con trong foreach thiếu @step:item")
        if has_speech_child and isinstance(over, list):
            for entry in over:
                if SPOKEN_PREFIX_RE.match(str(entry)):
                    errors.append(f"{wf_name}#{nid}: phần tử over chứa tiền tố siêu dữ liệu bị TTS đọc: {entry!r}")

    elif ntype == "speech":
        if not str(cfg.get("instructions", "")).strip():
            errors.append(f"{wf_name}#{nid}: nút speech thiếu trường instructions tách riêng")
        if re.search(r"\[[^\]]+\]", str(cfg.get("prompt", ""))):
            errors.append(f"{wf_name}#{nid}: prompt speech còn chứa chỉ dẫn [...]")

    elif ntype == "video":
        if cfg.get("durationSeconds") != 4 or cfg.get("count") != 1:
            errors.append(f"{wf_name}#{nid}: video phải khóa durationSeconds=4 và count=1")
        vid_ratio = cfg.get("aspectRatio")
        for ref in cfg.get("refs", []):
            ref_node = nodes_by_id.get(str(ref.get("ref", "")).replace("step:", ""))
            if ref_node and ref_node.get("type") == "image":
                img_ratio = ref_node.get("config", {}).get("aspectRatio")
                if img_ratio != vid_ratio:
                    errors.append(f"{wf_name}#{nid}: lệch tỷ lệ ảnh ({img_ratio}) và video ({vid_ratio})")

    elif ntype == "media" and manifest_keys:
        for src in cfg.get("sources", []):
            for key in ASSET_REF_RE.findall(str(src)):
                if key not in manifest_keys:
                    errors.append(f"{wf_name}#{nid}: khóa brand/assets.json#{key} không có trong manifest")

    return errors


def validate_edges_contract(
    wf_name: str,
    nodes: list[dict[str, Any]],
    edges: list[dict[str, Any]],
    nodes_by_id: dict[str, dict[str, Any]],
) -> list[str]:
    """Kiểm định danh sách cạnh và đủ hai cổng then/else cho mọi nút if."""
    errors: list[str] = []
    if_ids = {str(n["id"]) for n in nodes if n.get("type") == "if"}
    seen_ports: dict[str, set[str]] = {iid: set() for iid in if_ids}

    for edge in edges:
        eid = edge.get("id")
        if not eid or "source" not in edge or "target" not in edge:
            errors.append(f"{wf_name}: cạnh thiếu id/source/target ({edge})")
        if "from" in edge or "to" in edge or "label" in edge:
            errors.append(f"{wf_name}#{eid}: cạnh cấm dùng khóa from/to/label")
        src, tgt = str(edge.get("source", "")), str(edge.get("target", ""))
        if src not in nodes_by_id or tgt not in nodes_by_id:
            errors.append(f"{wf_name}#{eid}: source/target không tồn tại ({src} -> {tgt})")
        if src in if_ids:
            port = edge.get("port")
            if port not in ("then", "else"):
                errors.append(f"{wf_name}#{eid}: cạnh rời nút if bắt buộc port='then' hoặc 'else'")
            else:
                seen_ports[src].add(str(port))

    for iid, ports in seen_ports.items():
        if ports != {"then", "else"}:
            errors.append(f"{wf_name}#{iid}: nút if phải đủ cả then và else (hiện có {sorted(ports)})")
    return errors


def validate_single_workflow(path: Path, expected_nodes: int, manifest_keys: set[str]) -> list[str]:
    """Kiểm định một tệp `pam.workflow` v1 theo đúng hợp đồng live của Vita Dream."""
    if not path.is_file():
        return [f"Thiếu tệp workflow: {path.name}"]
    try:
        doc: dict[str, Any] = json.loads(path.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        return [f"{path.name}: lỗi đọc JSON ({exc})"]

    errors: list[str] = []
    if doc.get("kind") != "pam.workflow":
        errors.append(f"{path.name}: kind phải là 'pam.workflow', nhận {doc.get('kind')!r}")
    if doc.get("version") != 1:
        errors.append(f"{path.name}: version phải là 1, nhận {doc.get('version')!r}")

    graph = doc.get("workflow", {}).get("graph", {})
    nodes: list[dict[str, Any]] = graph.get("nodes", [])
    edges: list[dict[str, Any]] = graph.get("edges", [])
    if len(nodes) != expected_nodes:
        errors.append(f"{path.name}: kỳ vọng {expected_nodes} nodes, thực tế {len(nodes)}")

    nodes_by_id = {str(n.get("id")): n for n in nodes}
    if len(nodes_by_id) != len(nodes):
        errors.append(f"{path.name}: trùng lặp node id")

    for node in nodes:
        errors.extend(validate_node_contract(path.name, node, nodes, nodes_by_id, manifest_keys))
    errors.extend(validate_edges_contract(path.name, nodes, edges, nodes_by_id))
    return errors


def validate_assets_and_manifest(public_dir: Path) -> tuple[list[str], set[str]]:
    """Kiểm tra 7 ảnh demo, 5 tệp starter-pack và trả về tập khóa tài sản trong manifest."""
    errors: list[str] = []
    manifest_keys: set[str] = set()

    for fname in EXPECTED_DEMOS:
        fpath = public_dir / "demos" / fname
        if not fpath.is_file() or fpath.stat().st_size == 0:
            errors.append(f"Thiếu hoặc rỗng ảnh demo: {fname}")

    pack_dir = public_dir / "starter-pack"
    for fname in EXPECTED_STARTER_PACK:
        fpath = pack_dir / fname
        if not fpath.is_file() or fpath.stat().st_size == 0:
            errors.append(f"Thiếu hoặc rỗng tệp Starter Pack: {fname}")

    manifest_path = pack_dir / "vinmotion_assets_manifest.json"
    if manifest_path.is_file():
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
            assets = manifest.get("assets", [])
            if len(assets) < 6:
                errors.append(f"vinmotion_assets_manifest.json chỉ có {len(assets)} mục tài sản")
            for asset in assets:
                key = str(asset.get("assetKey", "")).strip()
                if key:
                    manifest_keys.add(key)
                rel = str(asset.get("relativePath", ""))
                if not (public_dir / rel).is_file():
                    errors.append(f"Manifest trỏ tới tệp không tồn tại: {rel}")
        except (OSError, json.JSONDecodeError) as exc:
            errors.append(f"Lỗi JSON vinmotion_assets_manifest.json: {exc}")

    return errors, manifest_keys


def validate_png_folder(public_dir: Path, folder_name: str, expected_files: tuple[str, ...]) -> list[str]:
    """Kiểm tra thư mục ảnh PNG bằng chứng tồn tại, đúng chữ ký IHDR và đủ độ phân giải."""
    errors: list[str] = []
    target_dir = public_dir / folder_name
    for fname in expected_files:
        fpath = target_dir / fname
        if not fpath.is_file() or fpath.stat().st_size == 0:
            errors.append(f"Thiếu hoặc rỗng ảnh bằng chứng: {folder_name}/{fname}")
            continue
        try:
            head = fpath.read_bytes()[:24]
        except OSError as exc:
            errors.append(f"Không đọc được ảnh {folder_name}/{fname}: {exc}")
            continue
        if len(head) < 24 or head[:8] != PNG_MAGIC or head[12:16] != b"IHDR":
            errors.append(f"Ảnh {folder_name}/{fname} không đúng định dạng PNG/IHDR")
            continue
        width, height = struct.unpack(">II", head[16:24])
        if width < 640 or height < 360:
            errors.append(f"Ảnh {folder_name}/{fname} độ phân giải quá nhỏ ({width}x{height})")
    return errors


def validate_line_budgets(src_dir: Path) -> list[str]:
    """Kiểm tra giới hạn <= 400 dòng cho các tệp logic trong `web/src/`."""
    errors: list[str] = []
    for fpath in sorted(src_dir.rglob("*.ts*")):
        line_count = len(fpath.read_text(encoding="utf-8").splitlines())
        if line_count > 400:
            errors.append(f"Tệp vượt ngưỡng khuyến nghị 400 dòng: {fpath.relative_to(src_dir)} ({line_count} dòng)")
    return errors


def main() -> int:
    """Chạy toàn bộ kiểm định Day 8 và trả về mã thoát chuẩn."""
    configure_stdio()
    root = Path(__file__).resolve().parent.parent
    public_dir = root / "web" / "public"
    wf_dir = public_dir / "workflows"

    all_errors, manifest_keys = validate_assets_and_manifest(public_dir)
    all_errors.extend(validate_png_folder(public_dir, "live_proof", EXPECTED_LIVE_PROOFS))
    all_errors.extend(validate_png_folder(public_dir, "audit_highlights", EXPECTED_AUDIT_HIGHLIGHTS))
    for wf_name, expected_nodes in EXPECTED_WORKFLOWS.items():
        all_errors.extend(validate_single_workflow(wf_dir / wf_name, expected_nodes, manifest_keys))
    all_errors.extend(validate_line_budgets(root / "web" / "src"))

    if all_errors:
        print(f"KIỂM ĐỊNH THẤT BẠI ({len(all_errors)} lỗi):")
        for err in all_errors:
            print(f"  - {err}")
        return 1

    print("KIỂM ĐỊNH DAY 8 ĐẠT 100%:")
    print(f"  - 3 tệp pam.workflow v1 hợp lệ tuyệt đối ({sum(EXPECTED_WORKFLOWS.values())} nodes tổng cộng)")
    print(
        f"  - {len(EXPECTED_DEMOS)} ảnh demo, {len(EXPECTED_STARTER_PACK)} tệp Starter Pack, "
        f"{len(EXPECTED_LIVE_PROOFS)} ảnh live_proof, {len(EXPECTED_AUDIT_HIGHLIGHTS)} ảnh audit_highlights "
        f"và {len(manifest_keys)} khóa manifest khớp 100%"
    )
    print("  - 100% tệp logic trong web/src/ đều <= 400 dòng")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
