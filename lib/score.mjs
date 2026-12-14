/** Deterministic weighted score. The model judges each criterion 0-2; code does the arithmetic. */
export function weightedScore(criteria, results) {
  let got = 0, max = 0;
  criteria.forEach((c, i) => {
    const points = Math.min(2, Math.max(0, Math.round(Number(results?.[i]?.points) || 0)));
    got += points * c.weight; max += 2 * c.weight;
  });
  return max ? Math.round((got / max) * 100) : 0;
}
export const average = (xs) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null);
export function toCsv(rows) {
  const cell = (v) => { let s = String(v ?? ""); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return `"${s.replaceAll('"', '""')}"`; };
  return rows.map((r) => r.map(cell).join(",")).join("\r\n");
}
export function parseTranscript(text) {
  return text.replace(/\r/g, "").split("\n")
    .map((l) => l.trim()).filter((l) => l && l !== "WEBVTT" && !/^\d+$/.test(l) && !l.includes("-->"))
    .map((l) => { const m = l.match(/^([^:]{1,40}):\s*(.+)$/); return m ? { who: m[1].trim(), text: m[2] } : { who: "Speaker", text: l.replace(/<[^>]+>/g, "") }; });
}
