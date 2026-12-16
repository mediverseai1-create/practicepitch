import Link from "next/link";
import { Bar, Title } from "@/components/blocks";
import { context } from "@/lib/context";
import { paymentLink, planBullets, PLANS, type PlanId } from "@/lib/plans";

export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const chosen = (await searchParams).plan;
  const { db, org, plan, planId, me, manager } = await context();
  const [{ data: usage }, { data: payments }] = await Promise.all([db.from("usage").select("kind,used").eq("month", new Date().toISOString().slice(0, 7)), db.from("payments").select("*").order("created_at", { ascending: false })]);
  return (<><Title sub={`Current plan: ${plan.name}${org.plan_expires_at && planId !== "free" ? `, paid until ${org.plan_expires_at.slice(0, 10)}` : ""}.`}>Billing</Title>
    <div className="card mb-6 max-w-xl space-y-3"><p className="kicker">This month</p>{(["roleplays", "calls", "scout"] as const).filter((k) => plan[k]).map((k) => { const u = usage?.find((x) => x.kind === k)?.used ?? 0; return <Bar key={k} label={`${k}: ${u} of ${plan[k]}`} value={Math.min(100, Math.round((u / plan[k]) * 100))} />; })}</div>
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{(Object.keys(PLANS) as PlanId[]).map((id) => { const link = paymentLink(id); return (
      <div key={id} className={`card flex flex-col ${id === (chosen ?? planId) ? "!border-bone" : ""}`}><p className="h4 mb-2">{PLANS[id].name}</p><p className="mb-4 font-mono text-2xl">${PLANS[id].price}<span className="text-xs text-muted"> / month</span></p><ul className="copy mb-6">{planBullets[id].map((b) => <li key={b}>✓ {b}</li>)}</ul>
        <div className="mt-auto">{id === planId ? <span className="tag">Current plan</span> : id === "free" ? null : !manager ? <p className="copy">Ask your owner to upgrade.</p> : link ? <a href={`${link}?client_reference_id=${org.id}`} target="_blank" rel="noreferrer" className="btn-solid w-full">Subscribe to {PLANS[id].name}</a> : <p className="copy">Checkout is temporarily unavailable.</p>}</div></div>); })}</div>
    <p className="copy mt-4 max-w-2xl">Use {me.email} when paying. Returning from the payment page does not activate a plan; access is enabled after the payment is verified.</p>
    {!!payments?.length && <table className="table mt-8 max-w-2xl"><thead><tr><th>Date</th><th>Plan</th><th>Reference</th></tr></thead><tbody>{payments.map((p) => <tr key={p.id}><td>{p.created_at.slice(0, 10)}</td><td>{p.plan}</td><td>{p.reference}</td></tr>)}</tbody></table>}</>);
}
