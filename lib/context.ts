import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { configured } from "./env";
import { PLANS, type PlanId } from "./plans";
import { adminClient, userClient } from "./supabase";
import { BUILTIN_BUYERS, BUILTIN_SCORECARDS, type BuyerSpec, type Criterion } from "./defaults";

/** The signed-in user, their organization and effective plan. */
export const context = cache(async () => {
  if (!configured()) redirect("/login");
  const db = await userClient();
  const { data: auth } = await db.auth.getUser();
  if (!auth.user) redirect("/login");
  const { data: me } = await db.from("profiles").select("*").eq("id", auth.user.id).single();
  if (!me) redirect("/login");
  const { data: org } = await db.from("organizations").select("id,name,plan,plan_expires_at").eq("id", me.org_id).single();
  if (!org) redirect("/login");
  const expired = org.plan_expires_at && new Date(org.plan_expires_at) < new Date();
  const planId: PlanId = expired ? "free" : (org.plan as PlanId);
  return { db, admin: adminClient(), me, org, planId, plan: PLANS[planId], manager: me.role !== "rep" };
});

export async function buyerList(): Promise<BuyerSpec[]> {
  const { db } = await context();
  const { data } = await db.from("buyers").select("*").order("created_at", { ascending: false });
  return [...(data ?? []).map((b) => ({ ...b, key: b.id })), ...BUILTIN_BUYERS];
}
export async function scorecardList(): Promise<{ key: string; name: string; criteria: Criterion[]; custom?: boolean }[]> {
  const { db } = await context();
  const { data } = await db.from("scorecards").select("*").order("created_at", { ascending: false });
  return [...(data ?? []).map((s) => ({ key: s.id, name: s.name, criteria: s.criteria, custom: true })), ...BUILTIN_SCORECARDS];
}
