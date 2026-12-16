"use client";
import Link from "next/link";
import { useActionState } from "react";
import { forgot, reset, signIn, signUp } from "@/app/actions/auth";

const modes = {
  login: { action: signIn, title: "Log in", button: "Log in", fields: ["email", "password"] },
  signup: { action: signUp, title: "Create your account", button: "Create account", fields: ["full_name", "company", "email", "password"] },
  forgot: { action: forgot, title: "Reset password", button: "Send reset link", fields: ["email"] },
  reset: { action: reset, title: "Choose a new password", button: "Save password", fields: ["password"] },
} as const;
const meta = { full_name: ["Full name", "text", "name"], company: ["Company", "text", "organization"], email: ["Work email", "email", "email"], password: ["Password", "password", "current-password"] } as const;

export default function AuthForm({ mode, next, info }: { mode: keyof typeof modes; next?: string; info?: string }) {
  const m = modes[mode];
  const [state, action, pending] = useActionState(m.action, null);
  return (<form action={action} className="space-y-4">
    <h1 className="h2">{m.title}</h1>
    {info && <p role="status" className="text-sm text-good">{info}</p>}
    {next && <input type="hidden" name="next" value={next} />}
    {m.fields.map((f) => <label key={f} className="block"><span className="label">{meta[f][0]}</span><input name={f} type={meta[f][1]} autoComplete={f === "password" && mode !== "login" ? "new-password" : meta[f][2]} required={f !== "company"} className="input" /></label>)}
    {state?.error && <p role="alert" className="text-sm text-bad">{state.error}</p>}
    {state?.notice && <p role="status" className="text-sm text-good">{state.notice}</p>}
    <button className="btn-solid w-full" disabled={pending}>{pending ? "Working..." : m.button}</button>
    <p className="flex justify-between text-xs text-muted">
      {mode === "login" ? <><Link href="/signup">Create an account</Link><Link href="/forgot-password">Forgot password?</Link></> : <Link href="/login">Back to log in</Link>}
    </p>
  </form>);
}
