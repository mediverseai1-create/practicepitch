import { joinOrg, updateMember } from "@/app/actions/app";
import { ActionForm } from "@/components/app";
import { Title } from "@/components/blocks";
import { context } from "@/lib/context";

export default async function Team() {
  const { db, admin, me, org, manager } = await context();
  const { data } = await db.from("profiles").select("*").order("created_at");
  const code = manager ? (await admin.from("organizations").select("join_code").eq("id", org.id).single()).data?.join_code : null;
  return (<><Title sub="Members of your organisation.">Team</Title>
    {code && <div className="card mb-5 max-w-xl"><p className="kicker mb-2">Join code</p><p className="select-all font-mono text-lg">{code}</p><p className="copy mt-2">Share it only with colleagues. They create an account, then enter it on this page.</p></div>}
    <div className="overflow-x-auto"><table className="table"><thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead><tbody>{data?.map((m) => <tr key={m.id}><td>{m.full_name}</td><td>{m.email}</td><td>{me.role === "owner" && m.id !== me.id ? <form action={updateMember} className="flex gap-2"><input type="hidden" name="id" value={m.id} /><select name="role" defaultValue={m.role} className="input !w-32 !py-1" aria-label="Role"><option value="rep">rep</option><option value="manager">manager</option></select><button className="btn-line !h-8">Save</button></form> : m.role}</td></tr>)}</tbody></table></div>
    <h2 className="h3 mb-4 mt-10 !text-xl">Join another team</h2><ActionForm action={joinOrg} submit="Join team" className="card max-w-xl space-y-4" fields={[{ name: "code", label: "Join code", required: true }]} /></>);
}
