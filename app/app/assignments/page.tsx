import { assign, startRoleplay } from "@/app/actions/app";
import { ActionForm } from "@/components/app";
import { Delete, Empty, Title, Upgrade } from "@/components/blocks";
import { buyerList, context, scorecardList } from "@/lib/context";
import { LANGUAGES } from "@/lib/defaults";

export default async function Assignments() {
  const { db, me, manager, planId } = await context();
  const [{ data }, { data: people }] = await Promise.all([db.from("assignments").select("*").order("created_at", { ascending: false }), db.from("profiles").select("id,full_name,email")]);
  const name = new Map(people?.map((p) => [p.id, p.full_name || p.email]));
  return (<>
    <Title sub="Practice set for you or your team.">Assignments</Title>
    <div className="space-y-2">{(data ?? []).map((a) => (
      <div key={a.id} className="card flex flex-wrap items-start justify-between gap-4">
        <div><p className="text-sm">{a.title}</p><p className="copy">{name.get(a.user_id)}{a.due_date ? ` · due ${a.due_date}` : ""} · {a.completed_at ? "Completed" : "Open"}</p></div>
        <div className="flex items-start gap-4">{a.user_id === me.id && !a.completed_at && <ActionForm action={startRoleplay} submit="Start" className="flex items-end gap-2" fields={[{ name: "buyer", label: "", type: "hidden", value: a.buyer_key }, { name: "scorecard", label: "", type: "hidden", value: a.scorecard_key }, { name: "assignment", label: "", type: "hidden", value: a.id }, { name: "language", label: "Language", type: "select", options: LANGUAGES }]} />}{manager && <Delete table="assignments" id={a.id} />}</div>
      </div>))}{!data?.length && <Empty>No assignments yet.</Empty>}</div>
    {manager && <><h2 className="h3 mb-4 mt-10 !text-xl">Assign practice</h2>{planId === "free" ? <Upgrade plan="Practice and Perform" /> :
      <ActionForm action={assign} submit="Assign" className="card max-w-xl space-y-4" fields={[{ name: "user", label: "Member", type: "select", options: (people ?? []).map((p) => [p.id, name.get(p.id)!]) }, { name: "buyer", label: "Buyer", type: "select", options: (await buyerList()).map((b) => [b.key, `${b.name} · ${b.call_type}`]) }, { name: "scorecard", label: "Scorecard", type: "select", options: (await scorecardList()).map((c) => [c.key, c.name]) }, { name: "due", label: "Due date", type: "date" }]} />}</>}
  </>);
}
