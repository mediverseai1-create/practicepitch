import { Empty, Title } from "@/components/blocks";
import { context } from "@/lib/context";
import { average } from "@/lib/score.mjs";

export default async function Leaderboard() {
  const { admin, org } = await context();
  const since = new Date(Date.now() - 30 * 864e5).toISOString();
  // Only names and aggregates are shown; reps cannot see each other's transcripts.
  const [{ data: s }, { data: p }] = await Promise.all([admin.from("sessions").select("user_id,score").eq("org_id", org.id).eq("status", "scored").eq("kind", "roleplay").gte("created_at", since), admin.from("profiles").select("id,full_name").eq("org_id", org.id)]);
  const rows = (p ?? []).map((m) => { const mine = (s ?? []).filter((x) => x.user_id === m.id); return { id: m.id, name: m.full_name || "Member", n: mine.length, avg: average(mine.map((x) => x.score)) ?? 0 }; }).filter((r) => r.n).sort((a, b) => b.avg - a.avg || b.n - a.n);
  return (<><Title sub="Average roleplay score over the last 30 days.">Leaderboard</Title>
    {rows.length ? <table className="table max-w-2xl"><thead><tr><th>Rank</th><th>Member</th><th>Attempts</th><th>Average</th></tr></thead><tbody>{rows.map((r, i) => <tr key={r.id}><td>{i + 1}</td><td>{r.name}</td><td>{r.n}</td><td>{r.avg}%</td></tr>)}</tbody></table> : <Empty>No scored roleplays in the last 30 days.</Empty>}</>);
}
