# PracticePitch
AI sales roleplay, call review and coaching. Next.js 16 (App Router, Webpack), React 19, TypeScript, Tailwind 3, Supabase, Gemini.

## Local setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. In Supabase, open the SQL editor and run `supabase/schema.sql` once (projects created from the first version also run `supabase/002_plans.sql`).
4. `npm run dev`

`npm test` (scoring and row-level security), `npm run typecheck`, `npm run build`, `npm run start`.

## Supabase settings
- Authentication > URL Configuration: Site URL = your domain; add `https://YOUR-DOMAIN/auth/callback` (and `http://localhost:3000/auth/callback`) to Redirect URLs.
- Configure your own SMTP sender before launch so confirmation and reset emails arrive reliably.

## Environment variables
| Name | Where | Purpose |
|---|---|---|
| NEXT_PUBLIC_SITE_URL | public | Canonical URL, used in email links |
| NEXT_PUBLIC_SUPABASE_URL | public | Supabase project URL |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | public | anon / publishable key |
| SUPABASE_SERVICE_ROLE_KEY | secret | server writes, usage limits |
| GEMINI_API_KEY | secret | roleplay, scoring, Scout |
| GEMINI_MODEL | server | defaults to gemini-3.5-flash-lite, falls back to gemini-3.1-flash-lite |
| NEXT_PUBLIC_PAYMENT_LINK_STARTER / _PLUS / _PRO | public | your payment links |
| NEXT_PUBLIC_CONTACT_EMAIL | public | footer contact |
| ADMIN_SECRET | secret | 24+ random characters, for plan activation |

`NEXT_PUBLIC_*` values are built into the app: redeploy after changing them.

## Deploy on Hostinger (Node.js Web App)
1. hPanel > Websites > Add website > Node.js Apps > import from GitHub, choose this repository and `main`.
2. Framework Next.js, Node 22, package manager npm, build `npm run build`, start `npm run start`, output `.next`.
3. Add the environment variables above, then deploy.
4. Domain: attach it to the website in hPanel, point DNS as hPanel shows, enable SSL, then update `NEXT_PUBLIC_SITE_URL` and the Supabase URLs and redeploy.

The build script passes `--webpack` because Turbopack needs native bindings that fail on older glibc. Do not remove it.
If a build still fails on a native package, keep the log; do not switch to static export (server features are required).

## Payments
A redirect back from checkout never activates a plan. After you confirm the payment in your provider's dashboard:

```bash
curl -X POST https://YOUR-DOMAIN/api/admin/activate \
  -H "Authorization: Bearer $ADMIN_SECRET" -H "Content-Type: application/json" \
  -d '{"email":"owner@company.com","plan":"pro","reference":"provider-payment-id","months":1}'
```
Each reference works once. Automating this needs your provider's signed webhook.

## Reading form submissions
Demo and data access requests land in the `leads` table (Supabase table editor). No email is sent.
