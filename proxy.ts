import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { SUPABASE_KEY, SUPABASE_URL } from "./lib/env";

export async function proxy(req: NextRequest) {
  const toLogin = () => { const u = new URL("/login", req.url); u.searchParams.set("next", req.nextUrl.pathname + req.nextUrl.search); return NextResponse.redirect(u); };
  const isApp = req.nextUrl.pathname.startsWith("/app");
  if (!SUPABASE_URL || !SUPABASE_KEY) return isApp ? toLogin() : NextResponse.next();
  let res = NextResponse.next({ request: req });
  const sb = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach((c) => req.cookies.set(c.name, c.value));
        res = NextResponse.next({ request: req });
        list.forEach((c) => res.cookies.set(c.name, c.value, c.options));
      },
    },
  });
  const { data } = await sb.auth.getUser();
  if (isApp && !data.user) return toLogin();
  // A signed-in visitor who picks a plan goes straight to billing.
  if (data.user && req.method === "GET" && ["/login", "/signup"].includes(req.nextUrl.pathname)) {
    const plan = req.nextUrl.searchParams.get("plan");
    return NextResponse.redirect(new URL(plan && /^(starter|plus|pro)$/.test(plan) ? `/app/billing?plan=${plan}` : "/app", req.url));
  }
  return res;
}
export const config = { matcher: ["/app/:path*", "/reset-password", "/login", "/signup"] };
