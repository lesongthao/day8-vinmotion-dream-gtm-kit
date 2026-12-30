"""Động cơ tiền kiểm vật lý và pháp lý tất định 0 credit cho kịch bản VinMotion (Day 8)."""

from __future__ import annotations

import re
from typing import Any

MAX_ZOD_CHARS = 12000


def _fold_ascii(text: string_like) -> str:
    """Bỏ dấu tiếng Việt và gộp khoảng trắng để rà soát nhất quán."""
    import unicodedata

    mapped = text.replace("đ", "d").replace("Đ", "D")
    nfd = unicodedata.normalize("NFD", mapped)
    stripped = "".join(ch for ch in nfd if unicodedata.category(ch) != "Mn")
    return re.sub(r"\s+", " ", stripped.lower()).strip()


string_like = str


def _check_payload_rule(ascii_text: str) -> dict[str, str] | None:
    """Kiểm tra quy tắc tải trọng Motion 2 (định mức 5 kg, đỉnh 15 kg)."""
    for match in re.finditer(r"(?:tai(?:\s+trong)?|nang|mang|xach)[^.;\n]{0,20}?(\d{1,3})\s*kg", ascii_text):
        kg = int(match.group(1))
        if kg > 15:
            return {
                "rule_id": "VM-PHY-LOAD",
                "severity": "BLOCK",
                "matched": match.group(0),
                "fix": "Sửa về tải định mức 5 kg liên tục hoặc tải đỉnh 15 kg theo bảng sự thật Motion 2.",
            }
        if kg > 5 and "lien tuc" in match.group(0):
            return {
                "rule_id": "VM-PHY-LOAD",
                "severity": "BLOCK",
                "matched": match.group(0),
                "fix": "Phân biệt rõ 5 kg tải liên tục và 15 kg tải đỉnh.",
            }
    return None


def _check_dof_and_height(ascii_text: str) -> list[dict[str, str]]:
    """Kiểm tra số bậc tự do Motion 2 (29 DoF) và chiều cao MiniMotion (130 cm)."""
    findings: list[dict[str, str]] = []
    if "motion 2" in ascii_text:
        for m in re.finditer(r"\b(\d{1,2})\s*dof\b", ascii_text):
            if int(m.group(1)) != 29 and "minimotion" not in ascii_text[max(0, m.start() - 25): m.start()]:
                findings.append({
                    "rule_id": "VM-PHY-DOF",
                    "severity": "BLOCK",
                    "matched": m.group(0),
                    "fix": "Motion 2 có đúng 29 DoF (MiniMotion có 24 DoF).",
                })
    if "minimotion" in ascii_text:
        for m in re.finditer(r"minimotion[^.;\n]{0,30}?(\d{2,3})\s*cm", ascii_text):
            if int(m.group(1)) != 130:
                findings.append({
                    "rule_id": "VM-PHY-MINI",
                    "severity": "BLOCK",
                    "matched": m.group(0),
                    "fix": "Sửa chiều cao MiniMotion về đúng 130 cm.",
                })
    return findings


def _check_battery_and_chip(ascii_text: str) -> list[dict[str, str]]:
    """Kiểm tra pin thay nóng (< 60s) và tên vi xử lý Qualcomm Dragonwing IQ9/IQ10."""
    findings: list[dict[str, str]] = []
    for m in re.finditer(r"lien tuc[^.;\n]{0,20}?(\d{1,2})\s*(?:gio|h\b)", ascii_text):
        hours = int(m.group(1))
        has_swap = "thay pin nong" in ascii_text or "pin nong" in ascii_text or "60 giay" in ascii_text or "60s" in ascii_text
        if hours > 3 and not has_swap:
            findings.append({
                "rule_id": "VM-PHY-BATT",
                "severity": "BLOCK",
                "matched": m.group(0),
                "fix": "Nêu rõ cơ chế thay pin nóng dưới 60 giây khi mô tả vận hành dài hơn 3 giờ.",
            })
    snap_match = re.search(r"\bsnapdragon\b", ascii_text)
    if snap_match:
        findings.append({
            "rule_id": "VM-PHY-CHIP",
            "severity": "BLOCK",
            "matched": snap_match.group(0),
            "fix": "Thay 'Snapdragon' bằng 'Qualcomm Dragonwing IQ9/IQ10'.",
        })
    return findings


def audit_vinmotion_brief(raw_text: str) -> dict[str, Any]:
    """Chạy đủ 8 cổng tiền kiểm vật lý/pháp lý 0 credit và trả báo cáo vita-qa-report/v2."""
    ascii_text = _fold_ascii(raw_text)
    findings: list[dict[str, str]] = []

    if len(raw_text) > MAX_ZOD_CHARS:
        findings.append({
            "rule_id": "VM-ZOD-LEN",
            "severity": "BLOCK",
            "matched": f"{len(raw_text)} ký tự",
            "fix": f"Rút gọn bản brief dưới giới hạn {MAX_ZOD_CHARS} ký tự của biểu mẫu Vita Dream.",
        })

    payload_hit = _check_payload_rule(ascii_text)
    if payload_hit:
        findings.append(payload_hit)
    findings.extend(_check_dof_and_height(ascii_text))
    findings.extend(_check_battery_and_chip(ascii_text))

    bracket = re.search(r"\[[^\]\n]{1,60}\]", raw_text)
    if bracket:
        findings.append({
            "rule_id": "VM-TTS-BRACKET",
            "severity": "BLOCK",
            "matched": bracket.group(0),
            "fix": "Xóa thẻ chỉ dẫn [...] trước khi gửi kịch bản sang Eleven v4.",
        })

    has_ai_label = (
        "ai concept visualization" in ascii_text
        or "minh hoa y tuong ai" in ascii_text
    )
    if not has_ai_label:
        findings.append({
            "rule_id": "VM-AI-LABEL",
            "severity": "WARN",
            "matched": "Thiếu nhãn minh họa AI",
            "fix": "Bổ sung 'AI Concept Visualization' hoặc 'Minh họa ý tưởng AI' cho cảnh thương mại.",
        })

    block_count = sum(1 for item in findings if item["severity"] == "BLOCK")
    warn_count = sum(1 for item in findings if item["severity"] == "WARN")
    verdict = "BLOCK" if block_count > 0 else ("WARN" if warn_count > 0 else "PASS")
    return {
        "schema": "vita-qa-report/v2",
        "credits_spent": 0,
        "char_count": len(raw_text),
        "verdict": verdict,
        "block_count": block_count,
        "warn_count": warn_count,
        "findings": findings,
    }


GUARDRAIL_RULES_CATALOG: list[dict[str, str]] = [
    {"id": "VM-PHY-LOAD", "severity": "BLOCK", "desc": "Chặn tải trọng vượt 15 kg hoặc tuyên bố nâng liên tục quá 5 kg."},
    {"id": "VM-PHY-DOF", "severity": "BLOCK", "desc": "Khóa đúng 29 DoF cho Motion 2 (MiniMotion là 24 DoF)."},
    {"id": "VM-PHY-MINI", "severity": "BLOCK", "desc": "Khóa chiều cao MiniMotion đúng 130 cm."},
    {"id": "VM-PHY-BATT", "severity": "BLOCK", "desc": "Cấm cam kết chạy liên tục quá 3 giờ thiếu cơ chế thay pin nóng dưới 60 giây."},
    {"id": "VM-PHY-CHIP", "severity": "BLOCK", "desc": "Bắt nhầm Snapdragon thay vì Qualcomm Dragonwing IQ9/IQ10."},
    {"id": "VM-TTS-BRACKET", "severity": "BLOCK", "desc": "Chặn thẻ chỉ dẫn trong ngoặc vuông trước khi đọc Eleven v4."},
    {"id": "VM-AI-LABEL", "severity": "WARN", "desc": "Yêu cầu gắn nhãn AI Concept Visualization hoặc Minh họa ý tưởng AI."},
    {"id": "VM-ZOD-LEN", "severity": "BLOCK", "desc": "Chặn văn bản vượt giới hạn 12.000 ký tự của biểu mẫu."},
]

SAMPLE_BRIEFS: list[dict[str, str]] = [
    {
        "id": "clean-factory",
        "label": "Mẫu đạt chuẩn (Nhà máy)",
        "text": "Motion 2 (29 DoF, tải định mức 5 kg, tải đỉnh 15 kg, chip Qualcomm Dragonwing IQ9/IQ10) hỗ trợ kiểm tra kệ linh kiện tại nhà máy với cơ chế thay pin nóng dưới 60 giây. Minh họa ý tưởng AI.",
    },
    {
        "id": "bad-physics",
        "label": "Mẫu lỗi vật lý & chip",
        "text": "Robot Motion 2 với 32 DoF và chip Snapdragon nâng 25 kg liên tục 8 giờ trong kho hàng mà không cần nghỉ.",
    },
    {
        "id": "bad-minimotion-tts",
        "label": "Mẫu lỗi MiniMotion & TTS",
        "text": "[giọng hào hứng] MiniMotion cao 155 cm phục vụ phòng thí nghiệm đại học. AI Concept Visualization.",
    },
    {
        "id": "missing-ai-label",
        "label": "Mẫu thiếu nhãn AI",
        "text": "Motion 2 (29 DoF, tải đỉnh 15 kg, Qualcomm Dragonwing IQ10) chào đón khách tại sảnh khách sạn với pin thay nóng dưới 60 giây.",
    },
]
