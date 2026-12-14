import Link from "next/link";
import { saveDeal } from "@/app/actions/app";
import { ActionForm } from "@/components/app";
import { dealFields } from "@/components/deal-fields";
import { Empty, Stat, Title, Upgrade } from "@/components/blocks";
import { context } from "@/lib/context";
import { STAGES } from "@/lib/defaults";

const money = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });

export default async function Deals({ searchParams }: { searchParams: Promise<{ stage?: string }> }) {
  const { stage } = await searchParams;
  const { db, plan } = await context();
  if (!plan.perform) return <><Title>Deals</Title><Upgrade plan="Perform" /></>;
  const { data } = await db.from("deals").select("*").order("created_at", { ascending: false });
  const all = data ?? [], rows = all.filter((d) => !stage || d.stage === stage);
  const sum = (s: typeof all) => s.reduce((t, d) => t + Math.round(Number(d.value) * 100), 0) / 100;
  const open = all.filter((d) => d.stage !== "Won" && d.stage !== "Lost");
  return (<>
    <Title sub="Keep deals beside the calls that move them.">Deals</Title>
    <div className="mb-5 grid gap-3 sm:grid-cols-3"><Stat label="Open pipeline" value={money(sum(open))} /><Stat label="Open deals" value={open.length} /><Stat label="Won" value={money(sum(all.filter((d) => d.stage === "Won")))} /></div>
    <div className="mb-4 flex flex-wrap gap-2">{["", ...STAGES].map((s) => <Link key={s} href={s ? `/app/deals?stage=${s}` : "/app/deals"} className={(stage ?? "") === s ? "btn-solid !h-8" : "btn-line !h-8"}>{s || "All"}</Link>)}</div>
    {rows.length ? <div className="overflow-x-auto"><table className="table"><thead><tr><th>Deal</th><th>Account</th><th>Stage</th><th>Value</th></tr></thead><tbody>{rows.map((d) => <tr key={d.id}><td><Link href={`/app/deals/${d.id}`} className="text-paper hover:underline">{d.name}</Link></td><td>{d.account}</td><td>{d.stage}</td><td>{money(Number(d.value))}</td></tr>)}</tbody></table></div> : <Empty>No deals here yet.</Empty>}
    <h2 className="h3 mb-4 mt-10 !text-xl">Add a deal</h2><ActionForm action={saveDeal} submit="Save deal" fields={dealFields()} className="card max-w-2xl space-y-4" />
  </>);
}
