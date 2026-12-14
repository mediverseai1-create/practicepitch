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
  return isApp && !data.user ? toLogin() : res;
}
export const config = { matcher: ["/app/:path*", "/reset-password"] };
