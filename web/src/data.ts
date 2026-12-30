/** Nạp trực tiếp dữ liệu gốc Day 8 và các hàm định dạng số vi-VN. */

import rawReport from "../../data/day8/day8_gtm_report.json";
import rawWorkflow from "../../assets/day8/vinmotion-day8-gtm-workflow.json";
import type { Day8Report, WorkflowDoc } from "./types";

export const DAY8_REPORT = rawReport as unknown as Day8Report;
export const DAY8_WORKFLOW = rawWorkflow as unknown as WorkflowDoc;

/** Ghép đường dẫn tài sản tĩnh tương thích base tương đối "./". */
export function assetUrl(relPath: string): string {
  return `${import.meta.env.BASE_URL}${relPath.replace(/^\/+/, "")}`;
}

export function formatVnInt(value: number): string {
  return new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 0 }).format(value);
}

export function formatVnDecimal(value: number, digits = 2): string {
  return new Intl.NumberFormat("vi-VN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatVndCompact(value: number): string {
  if (Math.abs(value) >= 1_000_000_000) {
    return `${formatVnDecimal(value / 1_000_000_000, 2)} tỷ đ`;
  }
  return `${formatVnInt(Math.round(value / 1_000_000))} tr đ`;
}

export function sourceModeLabel(mode: string): string {
  return mode === "LIVE_DAY1_TO_DAY7_CONTRACTS"
    ? "Hợp đồng liên thông Day 1 đến Day 7"
    : "Bản chụp chuẩn đồng nhất";
}
