import { uploadCall } from "@/app/actions/app";
import { ActionForm } from "@/components/app";
import { SessionTable, Title, Upgrade } from "@/components/blocks";
import { context, scorecardList } from "@/lib/context";
import { LANGUAGES } from "@/lib/defaults";

export default async function Calls() {
  const { db, plan } = await context();
  if (!plan.perform) return <><Title>Real calls</Title><Upgrade plan="Plus and Pro" /></>;
  const [{ data }, { data: deals }] = await Promise.all([db.from("sessions").select("id,title,kind,score,status,created_at").eq("kind", "call").order("created_at", { ascending: false }).limit(100), db.from("deals").select("id,name").limit(100)]);
  return (<>
    <Title sub="Upload a transcript or short recording. Make sure everyone on the call consented to recording.">Real calls</Title>
    <ActionForm action={uploadCall} submit="Score this call" pendingText="Reviewing…" className="card mb-8 max-w-2xl space-y-4" fields={[
      { name: "title", label: "Title", required: true, placeholder: "Acme discovery" }, { name: "file", label: "File (.txt .vtt .srt .mp3 .wav .m4a, up to 4 MB)", type: "file", accept: ".txt,.vtt,.srt,.mp3,.wav,.m4a" },
      { name: "transcript", label: "Or paste the transcript (Name: words)", type: "textarea" }, { name: "scorecard", label: "Scorecard", type: "select", options: (await scorecardList()).map((c) => [c.key, c.name]), value: "discovery" },
      { name: "deal", label: "Deal", type: "select", options: [["", "None"], ...(deals ?? []).map((d) => [d.id, d.name] as [string, string])] }, { name: "language", label: "Language", type: "select", options: LANGUAGES },
    ]} />
    <SessionTable rows={data ?? []} />
  </>);
}
