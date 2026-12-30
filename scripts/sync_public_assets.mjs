/** Đồng bộ dữ liệu gốc (SSOT) từ `data/day8/` và `assets/day8/` vào `web/public/`. */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

for (const { from, to } of [
  { from: "data/day8", to: "web/public/data/day8" },
  { from: "assets/day8", to: "web/public/assets/day8" },
]) {
  const src = path.join(rootDir, from);
  const dst = path.join(rootDir, to);
  if (!fs.existsSync(src)) throw new Error(`Thiếu thư mục nguồn: ${from}`);
  fs.rmSync(dst, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.cpSync(src, dst, { recursive: true });
  console.log(`[sync] ${from} -> ${to}`);
}
