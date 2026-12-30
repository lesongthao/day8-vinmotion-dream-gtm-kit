export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}

export function formatVn(value: number, digits = 0): string {
  return new Intl.NumberFormat("vi-VN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function downloadTextFile(filename: string, content: string, mimeType = "application/json;charset=utf-8"): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
