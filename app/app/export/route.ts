import { NextResponse } from "next/server";
import { context } from "@/lib/context";
import { toCsv } from "@/lib/score.mjs";

export async function GET() {
  const { db, planId } = await context();
  if (planId === "free") return NextResponse.json({ error: "CSV export needs a paid plan." }, { status: 403 });
  const { data } = await db.from("sessions").select("created_at,kind,title,score,status,language").order("created_at", { ascending: false }).limit(5000);
  const csv = toCsv([["date", "type", "title", "score", "status", "language"], ...(data ?? []).map((s) => [s.created_at, s.kind, s.title, s.score, s.status, s.language])]);
  return new NextResponse(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="practicepitch-sessions.csv"' } });
}
