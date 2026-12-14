import { NextResponse } from "next/server";
import { safePath } from "@/lib/safe";
import { userClient } from "@/lib/supabase";

export async function GET(req: Request) {
  const url = new URL(req.url), code = url.searchParams.get("code");
  const base = process.env.NEXT_PUBLIC_SITE_URL || url.origin;
  if (code) {
    const { error } = await (await userClient()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(safePath(url.searchParams.get("next")), base));
  }
  return NextResponse.redirect(new URL("/login", base));
}
