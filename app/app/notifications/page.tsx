import Link from "next/link";
import { markRead } from "@/app/actions/app";
import { Empty, Title } from "@/components/blocks";
import { context } from "@/lib/context";

export default async function Notifications() {
  const { db } = await context();
  const { data } = await db.from("notifications").select("*").order("created_at", { ascending: false }).limit(50);
  return (<><Title>Notifications</Title><form action={markRead} className="mb-4"><button className="btn-line">Mark all read</button></form>
    <div className="max-w-2xl space-y-2">{data?.map((n) => <Link key={n.id} href={n.href ?? "/app"} className={`card block text-sm ${n.read ? "text-muted" : "!border-bone"}`}>{n.body}<span className="kicker ml-3">{n.created_at.slice(0, 10)}</span></Link>)}{!data?.length && <Empty>Nothing new.</Empty>}</div></>);
}
