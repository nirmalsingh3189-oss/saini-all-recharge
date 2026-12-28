# SAINI ALL RECHARGE

Next.js 15 application foundation for the SAINI ALL RECHARGE website, protected admin workspace, backend API routes and installable Android PWA.

## Included
- Responsive public website with Hindi/English copy and green branding.
- Supabase email/password sign-in with server-side admin email allowlist.
- Admin overview backed by a server-only Supabase service-role client.
- Validated recharge request input that fails closed; it does not initiate or queue transactions.
- Supabase schema with customer-owned row-level security, constraints and indexes.
- Web app manifest and SVG icon for installation from Android Chrome.
- Baseline HTTP security headers.

## Local setup
1. Use Node.js 20.9 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`; configure the Supabase project URL and anon key.
4. Review and run `supabase/schema.sql` in the Supabase SQL Editor.
5. Create the admin user in Supabase Auth. Require email verification and use a strong unique password.
6. Set `ADMIN_EMAILS` to the exact authorized admin email address(es).
7. Run `npm run typecheck`, `npm run build`, then `npm run dev`.

## Vercel deployment
1. Import this GitHub repository into Vercel using the Next.js preset.
2. Add environment variables from `.env.example` in Vercel Project Settings. Set `ADMIN_EMAILS` to the authorized admin email. Keep `SUPABASE_SERVICE_ROLE_KEY` server-only; never prefix it with `NEXT_PUBLIC_`.
3. Deploy a Preview first, run the acceptance checks below, then promote to Production.
4. Register `sainiallrecharge.in` separately and connect it in Vercel Domains after configuring the exact DNS records Vercel displays.
5. Configure Supabase Auth Site URL and allowed redirect URLs for the deployed domain.

## Production acceptance checks
- [ ] Supabase schema applied successfully; RLS enabled and policies reviewed.
- [ ] Admin login works; non-admin users cannot open /admin.
- [ ] Admin data is unavailable when unauthenticated; service-role key is never exposed to browser bundles.
- [ ] Sign-in, sign-out, password reset and email verification flows tested.
- [ ] HTTPS, custom domain, DNS and Supabase redirect URLs verified.
- [ ] `npm run typecheck` and `npm run build` pass in CI.
- [ ] Backups, monitoring, alerting, incident response and restore test configured.
- [ ] Privacy policy, terms, refund/cancellation policy and customer support process published.
- [ ] Independent security review completed before handling customer funds or personal data at scale.

## Important service limitation
This repository is not a live recharge, payment, AEPS, BBPS or banking service. No API provider has been selected or onboarded. The recharge endpoint intentionally returns HTTP 503 and does not create a pending transaction. An authorized provider agreement and a provider-specific adapter are required, including authentication, signed webhook verification, idempotency, transaction status reconciliation, refunds and failure handling. Do not collect customer payments or advertise live recharge until those controls are implemented and tested.

Never commit credentials. Configure service-role and provider secrets only in encrypted server-side hosting environment variables. Never paste secrets into chat or GitHub issues.
