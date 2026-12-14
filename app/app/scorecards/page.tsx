import { saveScorecard } from "@/app/actions/app";
import { ActionForm } from "@/components/app";
import { Delete, Title, Upgrade } from "@/components/blocks";
import { context, scorecardList } from "@/lib/context";

export default async function Scorecards() {
  const { planId, manager } = await context();
  return (<>
    <Title sub="The standard every roleplay and call is judged against.">Scorecards</Title>
    <div className="grid gap-3 lg:grid-cols-2">{(await scorecardList()).map((s) => (
      <div key={s.key} className="card"><div className="mb-3 flex justify-between"><p className="h4">{s.name}</p><span className="tag">{s.custom ? "Custom" : "Example"}</span></div>
        <table className="table"><tbody>{s.criteria.map((c) => <tr key={c.name}><td><span className="text-paper">{c.name}</span><br />{c.description}</td><td>×{c.weight}</td></tr>)}</tbody></table>
        {s.custom && manager && <div className="mt-3"><Delete table="scorecards" id={s.key} /></div>}</div>))}</div>
    <h2 className="h3 mb-4 mt-12 !text-xl">New scorecard</h2>
    {planId === "free" ? <Upgrade plan="Practice and Perform" /> : manager ? <ActionForm action={saveScorecard} submit="Save scorecard" className="card max-w-2xl space-y-4" fields={[{ name: "name", label: "Name", required: true }, { name: "criteria", label: "One criterion per line: name | what good looks like | weight 1-5", type: "textarea", required: true, placeholder: "Named the next step | Agreed a date and time | 3" }]} /> : <p className="copy">Ask a manager to create scorecards.</p>}
  </>);
}
