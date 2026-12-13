export function escapeCsv(value: string | number | null | undefined): string {
  if (value == null) return "";
  const s = String(value);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function buildCsv(rows: (string | number | null | undefined)[][]): string {
  return rows.map((r) => r.map(escapeCsv).join(",")).join("\r\n");
}

/** Descarga CSV con BOM para Excel (solo cliente). */
export function downloadCsvFile(filename: string, csvBody: string): void {
  const blob = new Blob(["\uFEFF" + csvBody], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}