"use client";
import { useActionState } from "react";
import { draftBuyer, saveBuyer } from "@/app/actions/app";
import { ActionForm } from "./app";

export default function BuyerBuilder() {
  const [draft, run, pending] = useActionState(draftBuyer, null);
  const d = draft?.data ?? {};
  return (<div className="grid gap-4 lg:grid-cols-2">
    <form action={run} className="card space-y-4"><p className="h4">1. Draft from notes</p>
      <textarea name="notes" rows={8} className="input" required aria-label="Prospect notes" placeholder="Role, company, what you know, likely objections…" />
      {draft?.error && <p role="alert" className="text-sm text-bad">{draft.error}</p>}{draft?.ok && <p className="text-sm text-good">{draft.ok}</p>}
      <button className="btn-line" disabled={pending}>{pending ? "Drafting…" : "Draft with AI"}</button></form>
    <ActionForm key={JSON.stringify(d)} action={saveBuyer} submit="Save buyer" fields={[
      { name: "name", label: "2. Name", value: d.name, required: true }, { name: "title", label: "Job title", value: d.title, required: true }, { name: "company", label: "Company", value: d.company, required: true },
      { name: "call_type", label: "Call type", value: d.call_type ?? "Discovery", required: true }, { name: "difficulty", label: "Difficulty", type: "select", options: ["Easy", "Medium", "Hard"], value: d.difficulty ?? "Medium" },
      { name: "brief", label: "Behaviour and hidden concerns", type: "textarea", value: d.brief, required: true }, { name: "opening", label: "First line they say", value: d.opening ?? "Hello?", required: true },
    ]} />
  </div>);
}
