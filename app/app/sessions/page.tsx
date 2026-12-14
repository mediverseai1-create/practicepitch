import { SessionTable, Title } from "@/components/blocks";
import { context } from "@/lib/context";

export default async function Sessions({ searchParams }: { searchParams: Promise<{ q?: string; kind?: string }> }) {
  const { q = "", kind = "" } = await searchParams;
  const { db, planId } = await context();
  let query = db.from("sessions").select("id,title,kind,score,status,created_at").order("created_at", { ascending: false }).limit(200);
  if (q) query = query.ilike("title", `%${q.replace(/[%_\\]/g, "\\$&")}%`);
  if (kind === "roleplay" || kind === "call") query = query.eq("kind", kind);
  const { data } = await query;
  return (<>
    <Title sub="Every roleplay and reviewed call you can access.">Sessions</Title>
    <form className="mb-5 flex flex-wrap gap-2"><input name="q" defaultValue={q} className="input !w-64" placeholder="Search by title" aria-label="Search" /><select name="kind" defaultValue={kind} className="input !w-44" aria-label="Type"><option value="">All types</option><option value="roleplay">Roleplays</option><option value="call">Calls</option></select><button className="btn-line !h-auto">Filter</button>{planId !== "free" && <a href="/app/export" className="btn-line ml-auto !h-auto">Export CSV</a>}</form>
    <SessionTable rows={data ?? []} />
  </>);
}
