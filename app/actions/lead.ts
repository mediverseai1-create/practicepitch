"use server";
import { z } from "zod";
import { configured } from "@/lib/env";
import { adminClient } from "@/lib/supabase";

const schema = z.object({ kind: z.enum(["demo", "dsar"]), name: z.string().trim().min(1).max(100), email: z.email().max(200), company: z.string().max(120).default(""), topic: z.string().max(60).default(""), message: z.string().max(2000).default("") });

export async function submitLead(_: unknown, form: FormData): Promise<{ ok?: boolean; error?: string }> {
  if (form.get("website")) return { ok: true };
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { error: "Please check your name and email address." };
  if (!configured()) return { error: "This form is not connected yet. Please try again later." };
  const { error } = await adminClient().from("leads").insert(parsed.data);
  return error ? { error: "We could not save your request. Please try again." } : { ok: true };
}
