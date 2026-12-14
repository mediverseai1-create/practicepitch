import { startRoleplay } from "@/app/actions/app";
import { ActionForm } from "@/components/app";
import BuyerBuilder from "@/components/BuyerBuilder";
import { Delete, Title, Upgrade } from "@/components/blocks";
import { buyerList, context, scorecardList } from "@/lib/context";
import { LANGUAGES } from "@/lib/defaults";

const cardFor: Record<string, string> = { Discovery: "discovery", "Objection handling": "objection" };

export default async function Buyers({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const { planId, manager } = await context();
  const cards = await scorecardList();
  const buyers = (await buyerList()).filter((b) => `${b.name} ${b.title} ${b.call_type} ${b.company}`.toLowerCase().includes(q.toLowerCase()));
  return (<>
    <Title sub="Pick a buyer, choose how you want to be scored and start talking.">AI buyers</Title>
    <form className="mb-5 max-w-sm"><input name="q" defaultValue={q} className="input" placeholder="Search buyers" aria-label="Search buyers" /></form>
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{buyers.map((b) => (
      <div key={b.key} className="card">
        <div className="mb-3 flex justify-between"><span className="flex h-10 w-10 items-center justify-center bg-bone font-mono text-ink">{b.name[0]}</span><span className="tag h-fit">{b.difficulty}</span></div>
        <p className="h4">{b.name}</p><p className="copy mb-3">{b.title}, {b.company}</p><span className="tag">{b.call_type}</span>
        <details className="mt-4"><summary className="btn-line cursor-pointer list-none">Practise</summary>
          <ActionForm action={startRoleplay} submit="Start call" pendingText="Dialling…" className="mt-4 space-y-3" fields={[{ name: "buyer", label: "", type: "hidden", value: b.key }, { name: "scorecard", label: "Scorecard", type: "select", options: cards.map((c) => [c.key, c.name]), value: cardFor[b.call_type] ?? "cold" }, { name: "language", label: "Language", type: "select", options: LANGUAGES }]} />
        </details>
        {manager && b.key.length > 20 && <div className="mt-3"><Delete table="buyers" id={b.key} /></div>}
      </div>))}</div>
    <h2 className="h3 mb-4 mt-12 !text-xl">Build a buyer</h2>
    {planId === "free" ? <Upgrade plan="Practice and Perform" /> : <BuyerBuilder />}
  </>);
}
