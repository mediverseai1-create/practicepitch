import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { configured } from "@/lib/env";
import { adminClient } from "@/lib/supabase";

/** Trusted activation after an administrator has verified payment with the provider. */
export async function POST(req: Request) {
  const secret = process.env.ADMIN_SECRET ?? "";
  const given = Buffer.from(req.headers.get("authorization") ?? ""), want = Buffer.from(`Bearer ${secret}`);
  if (secret.length < 24 || !configured() || given.length !== want.length || !timingSafeEqual(given, want)) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  const body = z.object({ email: z.email(), plan: z.enum(["free", "starter", "plus", "pro"]), reference: z.string().min(4).max(200), months: z.number().int().min(1).max(36).default(1) }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: "Send email, plan, reference and optional months." }, { status: 400 });
  const db = adminClient(), { email, plan, reference, months } = body.data;
  const { data: who } = await db.from("profiles").select("org_id").eq("email", email.toLowerCase()).maybeSingle();
  if (!who) return NextResponse.json({ error: "No account with that email." }, { status: 404 });
  const expires = new Date(); expires.setMonth(expires.getMonth() + months);
  const expires_at = plan === "free" ? null : expires.toISOString();
  const paid = await db.from("payments").insert({ org_id: who.org_id, plan, reference, expires_at });
  if (paid.error) return NextResponse.json({ error: paid.error.code === "23505" ? "That payment reference was already used." : "Could not record payment." }, { status: 409 });
  const { error } = await db.from("organizations").update({ plan, plan_expires_at: expires_at }).eq("id", who.org_id);
  return error ? NextResponse.json({ error: "Could not update plan." }, { status: 500 }) : NextResponse.json({ ok: true, plan, expires_at });
}
