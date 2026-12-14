"use server";
import { redirect } from "next/navigation";
import { z } from "zod";
import { configured } from "@/lib/env";
import { safePath } from "@/lib/safe";
import { userClient } from "@/lib/supabase";

export type AuthState = { error?: string; notice?: string } | null;
const off = { error: "Sign-in is not configured yet. Add the Supabase environment variables." };
const site = () => process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const creds = z.object({ email: z.email(), password: z.string().min(8).max(72) });

export async function signIn(_: AuthState, f: FormData): Promise<AuthState> {
  if (!configured()) return off;
  const p = creds.safeParse(Object.fromEntries(f));
  if (!p.success) return { error: "Enter a valid email and a password of at least 8 characters." };
  const { error } = await (await userClient()).auth.signInWithPassword(p.data);
  if (error) return { error: error.message };
  redirect(safePath(f.get("next")));
}
export async function signUp(_: AuthState, f: FormData): Promise<AuthState> {
  if (!configured()) return off;
  const p = creds.extend({ full_name: z.string().trim().min(1).max(100), company: z.string().max(80) }).safeParse(Object.fromEntries(f));
  if (!p.success) return { error: "Please complete every field. Passwords need at least 8 characters." };
  const { email, password, ...data } = p.data;
  const { data: res, error } = await (await userClient()).auth.signUp({ email, password, options: { data, emailRedirectTo: `${site()}/auth/callback` } });
  if (error) return { error: error.message };
  if (!res.session) return { notice: "Check your email to confirm your address, then sign in." };
  redirect("/app");
}
export async function forgot(_: AuthState, f: FormData): Promise<AuthState> {
  if (!configured()) return off;
  const email = z.email().safeParse(f.get("email"));
  if (!email.success) return { error: "Enter a valid email." };
  await (await userClient()).auth.resetPasswordForEmail(email.data, { redirectTo: `${site()}/auth/callback?next=/reset-password` });
  return { notice: "If that address has an account, a reset link is on its way." };
}
export async function reset(_: AuthState, f: FormData): Promise<AuthState> {
  if (!configured()) return off;
  const password = z.string().min(8).max(72).safeParse(f.get("password"));
  if (!password.success) return { error: "Use at least 8 characters." };
  const { error } = await (await userClient()).auth.updateUser({ password: password.data });
  if (error) return { error: "Open the reset link from your email first." };
  redirect("/app");
}
export async function signOut() {
  if (configured()) await (await userClient()).auth.signOut();
  redirect("/");
}
