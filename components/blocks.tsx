import Link from "next/link";
import { deleteRecord } from "@/app/actions/app";

export const Title = ({ children, sub }: { children: React.ReactNode; sub?: string }) => <div className="mb-7"><h1 className="h2">{children}</h1>{sub && <p className="copy mt-2 max-w-2xl">{sub}</p>}</div>;
export const Empty = ({ children }: { children: React.ReactNode }) => <p className="card copy">{children}</p>;
export const Upgrade = ({ plan }: { plan: string }) => <div className="card max-w-xl"><p className="h4 mb-3">Available on {plan}</p><p className="copy mb-5">Your current plan does not include this feature.</p><Link href="/app/billing" className="underline">Compare plans in Billing</Link></div>;
export const Stat = ({ label, value }: { label: string; value: React.ReactNode }) => <div className="card"><p className="kicker">{label}</p><p className="mt-3 font-mono text-3xl">{value}</p></div>;
export const Delete = ({ table, id, label = "Delete" }: { table: string; id: string; label?: string }) => <form action={deleteRecord}><input type="hidden" name="table" value={table} /><input type="hidden" name="id" value={id} /><button className="font-mono text-[10px] uppercase text-bad hover:underline">{label}</button></form>;
export const Bar = ({ label, value }: { label: string; value: number }) => <div><p className="mb-1 flex justify-between text-xs text-muted"><span className="capitalize">{label}</span><span>{value}%</span></p><div className="h-2 bg-panel"><div className="h-2 bg-bone" style={{ width: `${value}%` }} /></div></div>;
export function Trend({ points }: { points: number[] }) {
  if (points.length < 2) return <p className="copy">Two or more scored sessions will draw a trend here.</p>;
  const xy = points.map((p, i) => `${(i / (points.length - 1)) * 600},${150 - p * 1.4}`).join(" ");
  return <svg viewBox="0 -5 600 165" className="w-full" role="img" aria-label={`Scores over time: ${points.join(", ")}`}>{[0, 50, 100].map((g) => <line key={g} x1="0" x2="600" y1={150 - g * 1.4} y2={150 - g * 1.4} stroke="#50504c" />)}<polyline points={xy} fill="none" stroke="#deded5" strokeWidth="2" /></svg>;
}
type Row = { id: string; title: string; kind: string; score: number | null; status: string; created_at: string };
export function SessionTable({ rows }: { rows: Row[] }) {
  if (!rows.length) return <Empty>No sessions yet. <Link href="/app/buyers" className="underline">Start a roleplay</Link>.</Empty>;
  return <div className="overflow-x-auto"><table className="table min-w-[520px]"><thead><tr><th>Title</th><th>Type</th><th>Date</th><th>Score</th></tr></thead><tbody>{rows.map((r) => <tr key={r.id}><td><Link href={`/app/sessions/${r.id}`} className="text-paper hover:underline">{r.title}</Link></td><td>{r.kind}</td><td>{r.created_at.slice(0, 10)}</td><td>{r.status === "active" ? "In progress" : `${r.score}%`}</td></tr>)}</tbody></table></div>;
}
export function skillAverages(rows: { review: { results?: { name: string; points: number }[] } | null }[]) {
  const map = new Map<string, number[]>();
  rows.forEach((r) => r.review?.results?.forEach((c) => map.set(c.name, [...(map.get(c.name) ?? []), c.points * 50])));
  return [...map].map(([name, v]) => ({ name, value: Math.round(v.reduce((a, b) => a + b, 0) / v.length), n: v.length })).sort((a, b) => a.value - b.value);
}
