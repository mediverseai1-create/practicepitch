import { NextResponse } from "next/server";
import { safePath } from "@/lib/safe";
import { userClient } from "@/lib/supabase";

export async function GET(req: Request) {
  const url = new URL(req.url), code = url.searchParams.get("code");
  const env = process.env.NEXT_PUBLIC_SITE_URL, host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? url.host;
  const base = env && !env.includes("localhost") ? env : `${req.headers.get("x-forwarded-proto") ?? url.protocol.replace(":", "")}://${host}`;
  if (code) {
    const { error } = await (await userClient()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(safePath(url.searchParams.get("next")), base));
  }
  return NextResponse.redirect(new URL("/login?confirmed=1", base));
}
