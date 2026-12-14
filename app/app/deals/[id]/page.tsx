import { notFound } from "next/navigation";
import { coachDeal, saveDeal } from "@/app/actions/app";
import { ActionForm } from "@/components/app";
import { dealFields } from "@/components/deal-fields";
import { Delete, SessionTable, Title, Upgrade } from "@/components/blocks";
import { context } from "@/lib/context";

export default async function Deal({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { db, plan } = await context();
  if (!plan.perform) return <Upgrade plan="Perform" />;
  const { data: d } = await db.from("deals").select("*").eq("id", id).maybeSingle();
  if (!d) notFound();
  const { data: calls } = await db.from("sessions").select("id,title,kind,score,status,created_at").eq("deal_id", id);
  const c = d.coaching as { health: string; risks: string[]; unknowns: string[]; next_steps: string[] } | null;
  return (<>
    <Title sub={`${d.account} · ${d.stage}`}>{d.name}</Title>
    <div className="grid gap-4 xl:grid-cols-2">
      <ActionForm action={saveDeal} submit="Update deal" fields={dealFields(d)} />
      <div className="space-y-4">
        <ActionForm action={coachDeal} submit="Coach this deal" fields={[{ name: "id", label: "", type: "hidden", value: d.id }]} />
        {c && <div className="card"><p className="copy">{c.health}</p>{([["Risks", c.risks], ["Unknowns", c.unknowns], ["Next steps", c.next_steps]] as const).map(([h, l]) => <div key={h}><p className="kicker mb-2 mt-4">{h}</p><ul className="copy list-disc pl-4">{l?.map((x, i) => <li key={i}>{x}</li>)}</ul></div>)}</div>}
      </div>
    </div>
    <p className="h4 mb-3 mt-8">Calls on this deal</p><SessionTable rows={calls ?? []} />
    <div className="mt-6"><Delete table="deals" id={d.id} label="Delete deal" /></div>
  </>);
}
