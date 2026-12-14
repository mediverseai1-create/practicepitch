import { notFound } from "next/navigation";
import Roleplay from "@/components/Roleplay";
import { Delete, Title } from "@/components/blocks";
import { context } from "@/lib/context";
import type { Line, Review } from "@/lib/review";

export default async function Session({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { db, me, admin, manager } = await context();
  const { data: s } = await db.from("sessions").select("*").eq("id", id).maybeSingle();
  if (!s) notFound();
  const lines = s.transcript as Line[], r = s.review as Review | null;
  const audio = s.audio_path ? (await admin.storage.from("calls").createSignedUrl(s.audio_path, 3600)).data?.signedUrl : null;
  return (<>
    <Title sub={`${s.kind === "call" ? "Real call" : "Roleplay"} · ${s.scorecard.name} · ${s.language} · ${s.created_at.slice(0, 10)}`}>{s.title}</Title>
    {s.status === "active" ? (s.user_id === me.id ? <Roleplay id={s.id} initial={lines} language={s.language} /> : <p className="card copy">This roleplay is still in progress.</p>) : r && (
      <div className="grid gap-4 xl:grid-cols-[2fr_3fr]">
        <div className="card space-y-3 self-start"><p className="kicker">Transcript</p>{audio && <audio controls src={audio} className="w-full" />}{lines.map((l, i) => <div key={i} className="border border-rule bg-panel p-3"><p className="kicker mb-1">{l.who}</p><p className="text-sm">{l.text}</p></div>)}</div>
        <div className="space-y-4">
          <div className="card"><p className="flex items-end justify-between"><span className="kicker">Overall score</span><span className="font-mono text-4xl">{s.score}%</span></p><p className="copy mt-3">{r.summary}</p></div>
          {r.results.map((c) => <details key={c.name} className="card" open={c.points < 2}><summary className="flex cursor-pointer justify-between text-sm"><span><span className={c.points === 2 ? "text-good" : c.points ? "" : "text-bad"}>{c.points === 2 ? "✓" : c.points ? "−" : "✕"}</span> {c.name}</span><span>{c.points}/2</span></summary><p className="copy mt-3">{c.reason}</p>{c.quote && <p className="mt-2 border-l border-edge pl-3 text-sm">“{c.quote}”</p>}</details>)}
          <div className="grid gap-4 md:grid-cols-2">{([["Strengths", r.strengths], ["Gaps", r.gaps]] as const).map(([h, list]) => <div key={h} className="card"><p className="kicker mb-3">{h}</p><ul className="copy list-disc pl-4">{list.map((x, i) => <li key={i}>{x}</li>)}</ul></div>)}</div>
          <div className="card"><p className="kicker mb-2">Try next</p><p className="copy">{r.next_exercise}</p></div>
          {r.follow_up && <div className="card"><p className="kicker mb-2">Follow-up draft</p><textarea className="input" rows={10} defaultValue={r.follow_up} aria-label="Follow-up draft" /></div>}
        </div>
      </div>)}
    {(s.user_id === me.id || manager) && <div className="mt-6"><Delete table="sessions" id={s.id} label="Delete this session" /></div>}
  </>);
}
