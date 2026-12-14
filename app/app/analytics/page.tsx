import { Bar, Stat, Title, Trend, skillAverages } from "@/components/blocks";
import { context } from "@/lib/context";
import { average } from "@/lib/score.mjs";

const periods = [7, 30, 90, 365];

export default async function Analytics({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const asked = Number((await searchParams).days), days = periods.includes(asked) ? asked : 30;
  const { db, manager } = await context();
  const [{ data }, { data: p }] = await Promise.all([db.from("sessions").select("user_id,kind,score,created_at,review").eq("status", "scored").gte("created_at", new Date(Date.now() - days * 864e5).toISOString()).order("created_at").limit(1000), db.from("profiles").select("id,full_name")]);
  const s = data ?? [], avg = (k: string) => { const a = average(s.filter((x) => x.kind === k).map((x) => x.score)); return a === null ? "–" : `${a}%`; };
  return (<><Title sub={manager ? "Team performance." : "Your performance."}>Analytics</Title>
    <form className="mb-5 flex gap-2"><select name="days" defaultValue={days} className="input !w-44" aria-label="Period">{periods.map((d) => <option key={d} value={d}>Last {d} days</option>)}</select><button className="btn-line !h-auto">Apply</button></form>
    <div className="grid gap-3 sm:grid-cols-3"><Stat label="Scored sessions" value={s.length} /><Stat label="Roleplay average" value={avg("roleplay")} /><Stat label="Call average" value={avg("call")} /></div>
    <div className="card my-4"><p className="kicker mb-4">Scores over time</p><Trend points={s.slice(-60).map((x) => x.score!)} /></div>
    <div className="grid gap-4 xl:grid-cols-2"><div className="card space-y-3"><p className="kicker">By skill, weakest first</p>{skillAverages(s).map((k) => <Bar key={k.name} label={`${k.name} (${k.n})`} value={k.value} />)}</div>
      {manager && <div className="card space-y-3"><p className="kicker">By member</p>{p?.map((m) => { const a = average(s.filter((x) => x.user_id === m.id).map((x) => x.score)); return a === null ? null : <Bar key={m.id} label={m.full_name || "Member"} value={a} />; })}</div>}</div></>);
}
