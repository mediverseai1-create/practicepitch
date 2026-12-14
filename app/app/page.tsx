import Link from "next/link";
import { Bar, SessionTable, Stat, Title, Trend, skillAverages } from "@/components/blocks";
import { context } from "@/lib/context";
import { average } from "@/lib/score.mjs";

export default async function Dashboard() {
  const { db, me, plan, org } = await context();
  const [{ data: rows }, { data: usage }, { data: todo }] = await Promise.all([
    db.from("sessions").select("id,title,kind,score,status,created_at,review").eq("user_id", me.id).order("created_at", { ascending: false }).limit(50),
    db.from("usage").select("kind,used").eq("org_id", org.id).eq("month", new Date().toISOString().slice(0, 7)),
    db.from("assignments").select("id,title,due_date").eq("user_id", me.id).is("completed_at", null),
  ]);
  const scored = (rows ?? []).filter((r) => r.status === "scored");
  const used = usage?.find((u) => u.kind === "roleplays")?.used ?? 0;
  return (<>
    <Title sub="Your practice and call reviews at a glance.">Welcome, {me.full_name.split(" ")[0] || "there"}</Title>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <Stat label="Average score" value={scored.length ? `${average(scored.map((r) => r.score))}%` : "–"} />
      <Stat label="Scored sessions" value={scored.length} />
      <Stat label="Roleplays this month" value={`${used}/${plan.roleplays}`} />
      <Stat label="Open assignments" value={todo?.length ?? 0} />
    </div>
    <div className="my-6 grid gap-3 xl:grid-cols-2">
      <div className="card"><p className="kicker mb-4">Score trend</p><Trend points={scored.slice(0, 20).reverse().map((r) => r.score!)} /></div>
      <div className="card space-y-3"><p className="kicker">Skills to work on</p>{skillAverages(scored).slice(0, 4).map((s) => <Bar key={s.name} label={s.name} value={s.value} />)}{!scored.length && <p className="copy">Finish a roleplay to see your skills.</p>}</div>
    </div>
    {!!todo?.length && <div className="card mb-6"><p className="kicker mb-3">Due</p>{todo.map((t) => <Link key={t.id} href="/app/assignments" className="block py-1 text-sm hover:underline">{t.title}{t.due_date ? ` · due ${t.due_date}` : ""}</Link>)}</div>}
    <div className="mb-3 flex items-center justify-between"><p className="h4">Recent sessions</p><Link href="/app/buyers" className="btn-solid">Start a roleplay</Link></div>
    <SessionTable rows={(rows ?? []).slice(0, 6)} />
  </>);
}
