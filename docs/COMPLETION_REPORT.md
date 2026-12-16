# Completion report (16 Dec 2026)

## Built
- Public: home, 3 product, 5 use case, 5 industry, pricing, enterprise, integrations, blog + 6 articles, 3 labelled scenarios,
  about, careers, partners, wall of love, demos, change log, competitions, security, help, book a demo, data request, 4 legal templates, 404.
- Auth: sign up, sign in, sign out, password recovery and reset, protected /app routes.
- App: dashboard, AI buyers (built-in and custom), voice/text roleplay, scorecards, scored reviews, sessions search and CSV export,
  real call upload (text or audio), follow-up drafts, deals and deal coaching, assignments, leaderboard, Scout, analytics, team roles,
  billing and usage, settings, notifications.
- Backend: Supabase schema with row-level security, private recording storage, atomic plan limits, verified manual activation.

## Versions
Next.js 16.5.1, React 19.3, TypeScript 5.9, built with Node 24.19 (target Node 22, not tested on 22). Build: `npm run build` (`next build --webpack`).

## Tests run
- Production build: passed. Type check: passed.
- `npm test`: scoring, CSV, transcript parsing, schema and row-level security (in-memory Postgres with Supabase stand-ins).
- HTTP check of 35 routes: expected statuses; /app redirects to sign in; 47 internal links, none broken.
- Visual: homepage section by section against the reference at 1366x650; pricing at the same size.

## Tested against the live Supabase and Gemini (temporary account, deleted afterwards)
- Sign in, sign out, protected routes, activation endpoint (Pro).
- Roleplay with AI replies and scoring; custom scorecard; AI buyer draft and save.
- Audio call upload: transcription, private storage, scoring, follow-up draft, deal link.
- Deal creation and coaching, assignment through to completion, Scout, dashboard, analytics, leaderboard, team, settings, CSV export.
- As that user, the database API refused a plan change, reading the join code and calling the usage function; a score edit changed nothing.
- Demo request form saved a lead. Dashboard at 375px has no sideways scrolling.

## Plans
Free $0, Starter $47, Plus $57, Pro $97 a month. What each includes is in `lib/plans.ts`. Payment links are Stripe test links.

## Not verified
- Sign-up and password-reset emails (the test account was created already confirmed).
- A real Stripe payment. Text transcript upload against the live services. A second team member joining, and separation
  between two organisations on the live database (covered by the in-memory schema test).
- Voice input and playback (needs a microphone and a supporting browser).
- Hostinger build and runtime, and Node 22. Visual comparison of every page, and tablet sizes.

## Differences from the reference
- Original brand, logo, wording and artwork. Layout, palette, fonts and section order follow the reference; it is not pixel identical,
  and inner pages share templates.
- No customer logos, testimonials, ratings, performance figures or certifications; these would be false for a new company.
- A small article library instead of about 1,270 blog and listing pages. No events, webinars or awards pages.
- Integrations are file import and CSV export. No direct CRM, dialler, LMS or SSO connections, live call coaching,
  call recording, screen-share or multi-party roleplay, browser extension, or automations.
- No automatic payment webhook. No rate limiting or CAPTCHA on public forms (only a hidden trap field).
- Custom buyers and scorecards can be added and deleted, not edited.

## Revision (16 Dec 2026): B2B positioning and clean-up
This replaces the page list above. Removed: demo and data request forms, customer scenarios, demos, change log, careers,
partners, wall of love and competitions. Marketing buttons are now Sign up and Log in only.
Before launch:
- Set `NEXT_PUBLIC_SITE_URL` to the live domain and `NEXT_PUBLIC_CONTACT_EMAIL` to a monitored address.
- Supabase, Authentication, URL Configuration: set Site URL to the live domain and add `https://YOUR-DOMAIN/auth/callback**` to Redirect URLs.
- Paste `supabase/email-templates/` into Authentication, Email Templates, and configure your own SMTP sender.
- Have the legal pages reviewed and add the legal entity name and address.
