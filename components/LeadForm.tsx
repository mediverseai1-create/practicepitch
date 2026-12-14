"use client";
import { useActionState } from "react";
import { submitLead } from "@/app/actions/lead";

export default function LeadForm({ kind }: { kind: "demo" | "dsar" }) {
  const [state, action, pending] = useActionState(submitLead, null);
  if (state?.ok) return <p className="card lead">Thank you. Your {kind === "demo" ? "request" : "data request"} has been received.</p>;
  return (<form action={action} className="card space-y-4">
    <input type="hidden" name="kind" value={kind} />
    <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
    <label className="block"><span className="label">Full name</span><input name="name" required maxLength={100} className="input" /></label>
    <label className="block"><span className="label">Email</span><input name="email" type="email" required className="input" /></label>
    <label className="block"><span className="label">Company</span><input name="company" maxLength={120} className="input" /></label>
    {kind === "dsar" && <label className="block"><span className="label">Request type</span><select name="topic" className="input"><option>Copy of my data</option><option>Correction</option><option>Deletion</option><option>Do not sell or share</option></select></label>}
    <label className="block"><span className="label">{kind === "demo" ? "What would you like to see?" : "Details"}</span><textarea name="message" rows={4} maxLength={2000} className="input" /></label>
    {state?.error && <p role="alert" className="text-sm text-bad">{state.error}</p>}
    <button className="btn-solid w-full" disabled={pending}>{pending ? "Sending…" : "Send request"}</button>
  </form>);
}
