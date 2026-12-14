"use client";
import { useState } from "react";

const cats: Record<string, string[]> = {
  CRM: ["Salesforce", "HubSpot", "Microsoft Dynamics", "Pipedrive"],
  Diallers: ["Aircall", "Dialpad", "RingCentral", "Zoom Phone", "Orum", "Outreach", "Salesloft"],
  "Meeting recorders": ["Zoom", "Google Meet", "Microsoft Teams", "Gong", "Chorus", "Fireflies"],
  LMS: ["WorkRamp", "Seismic", "Highspot", "Mindtickle", "Showpad"],
  "Team communication": ["Slack", "Teams Chat"],
};
const how: Record<string, string> = { CRM: "CSV export", Diallers: "File import", "Meeting recorders": "File import", LMS: "CSV export", "Team communication": "Share a link" };

export default function Grid() {
  const [cat, setCat] = useState("All"), [q, setQ] = useState("");
  const list = Object.entries(cats).flatMap(([c, n]) => n.map((name) => ({ c, name }))).filter((i) => (cat === "All" || i.c === cat) && i.name.toLowerCase().includes(q.toLowerCase()));
  return (<div className="border-t border-rule pt-6">
    <div className="flex flex-wrap gap-2">{["All", ...Object.keys(cats)].map((c) => <button key={c} onClick={() => setCat(c)} className={cat === c ? "btn-solid !h-8" : "btn-line !h-8"}>{c}</button>)}</div>
    <label className="my-5 flex max-w-sm items-center gap-3"><span className="kicker">Search</span><input className="input" value={q} onChange={(e) => setQ(e.target.value)} /></label>
    <div className="grid border-l border-t border-rule sm:grid-cols-2 lg:grid-cols-3">{list.map((i) => <div key={i.name} className="flex items-center gap-4 border-b border-r border-rule p-4"><span className="flex h-10 w-10 items-center justify-center bg-bone font-mono text-ink">{i.name[0]}</span><div><p className="font-mono text-xs uppercase">{i.name}</p><p className="text-xs text-muted">{i.c} · {how[i.c]}</p></div></div>)}</div>
    {!list.length && <p className="copy py-8">No tools match that search.</p>}
  </div>);
}
