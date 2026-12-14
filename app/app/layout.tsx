import { Shell } from "@/components/app";
import { context } from "@/lib/context";
export const dynamic = "force-dynamic";
export const metadata = { title: "App", robots: { index: false } };
export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { db, me, org, plan } = await context();
  const { count } = await db.from("notifications").select("id", { count: "exact", head: true }).eq("read", false);
  return <Shell user={me.full_name || me.email} org={org.name} plan={plan.name} unread={count ?? 0}>{children}</Shell>;
}
