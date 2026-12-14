"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActionState, useState } from "react";
import Logo from "./Logo";
import { signOut } from "@/app/actions/auth";
import type { State } from "@/app/actions/app";

const nav = [["Dashboard", "/app"], ["AI buyers", "/app/buyers"], ["Scorecards", "/app/scorecards"], ["Sessions", "/app/sessions"], ["Assignments", "/app/assignments"], ["Real calls", "/app/calls"], ["Deals", "/app/deals"], ["Ask Scout", "/app/scout"], ["Analytics", "/app/analytics"], ["Leaderboard", "/app/leaderboard"], ["Team", "/app/team"], ["Billing", "/app/billing"], ["Settings", "/app/settings"]];

export function Shell({ children, user, org, plan, unread }: { children: React.ReactNode; user: string; org: string; plan: string; unread: number }) {
  const path = usePathname(), [open, setOpen] = useState(false);
  return (<div className="min-h-screen lg:grid lg:grid-cols-[220px_1fr]">
    <aside className="border-b border-rule lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between p-4"><Link href="/app"><Logo size={17} /></Link><button className="btn-line !h-8 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>Menu</button></div>
      <nav className={`${open ? "block" : "hidden"} lg:block`}>{nav.map(([l, h]) => {
        const on = h === "/app" ? path === h : path.startsWith(h);
        return <Link key={h} href={h} onClick={() => setOpen(false)} className={`block border-l-2 px-4 py-2 font-mono text-[11px] uppercase ${on ? "border-bone bg-panel" : "border-transparent text-muted hover:text-paper"}`}>{l}</Link>;
      })}</nav>
    </aside>
    <div className="min-w-0">
      <header className="flex flex-wrap items-center justify-end gap-3 border-b border-rule px-5 py-3 text-xs text-muted">
        <span className="mr-auto">{org} <span className="tag ml-2">{plan}</span></span>
        <Link href="/app/notifications">Notifications{unread ? ` (${unread})` : ""}</Link><Link href="/app/settings">{user}</Link>
        <form action={signOut}><button className="btn-line !h-8">Log out</button></form>
      </header>
      <main className="p-5 md:p-8">{children}</main>
    </div>
  </div>);
}

export type Field = { name: string; label: string; type?: "text" | "textarea" | "select" | "number" | "date" | "file" | "hidden"; options?: (string | [string, string])[]; value?: string | number; placeholder?: string; required?: boolean; accept?: string };

export function ActionForm({ action, fields, submit, pendingText = "Working…", className = "card space-y-4" }: { action: (s: State, f: FormData) => Promise<State>; fields: Field[]; submit: string; pendingText?: string; className?: string }) {
  const [state, run, pending] = useActionState(action, null);
  return (<form action={run} className={className}>
    {fields.map((f) => f.type === "hidden" ? <input key={f.name} type="hidden" name={f.name} value={f.value} /> : (
      <label key={f.name} className="block"><span className="label">{f.label}</span>
        {f.type === "textarea" ? <textarea name={f.name} rows={5} className="input" defaultValue={f.value} placeholder={f.placeholder} required={f.required} />
          : f.type === "select" ? <select name={f.name} className="input" defaultValue={f.value}>{f.options?.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{l}</option>; })}</select>
          : <input name={f.name} type={f.type ?? "text"} className="input" defaultValue={f.value} placeholder={f.placeholder} required={f.required} accept={f.accept} step={f.type === "number" ? "0.01" : undefined} />}
      </label>))}
    {state?.error && <p role="alert" className="text-sm text-bad">{state.error}</p>}
    {state?.ok && <p role="status" className="text-sm text-good">{state.ok}</p>}
    {state?.data?.answer && <div className="border border-rule bg-panel p-4"><p className="kicker mb-2">{state.data.question}</p><p className="copy whitespace-pre-wrap">{state.data.answer}</p></div>}
    <button className="btn-solid" disabled={pending}>{pending ? pendingText : submit}</button>
  </form>);
}
