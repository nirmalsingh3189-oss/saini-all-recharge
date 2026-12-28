# SAINI ALL RECHARGE

Next.js 15 application foundation for the SAINI ALL RECHARGE website, protected admin workspace, backend API routes and installable Android PWA.

## Included
- Responsive public website with Hindi/English copy and green branding.
- Supabase email/password admin sign-in and server-side allowlist check.
- Admin overview page.
- Validated recharge-request endpoint that fails closed when provider credentials are absent.
- Supabase SQL schema with row-level security for customer-owned recharge requests.
- Web app manifest and SVG icon for installation from Android Chrome.

## Run locally
1. Install Node.js 20.9 or later.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill the Supabase project URL and anon key.
4. Review and run `supabase/schema.sql` in the Supabase SQL Editor.
5. Create admin accounts in Supabase Auth. Add their exact email addresses to `ADMIN_EMAILS`.
6. Run `npm run dev` and open `http://localhost:3000`.

## Vercel
Import this repository into Vercel with the Next.js preset. Add the variables from `.env.example` in Project Settings → Environment Variables, then deploy. Register `sainiallrecharge.in` separately and connect it under Vercel Domains after DNS is configured.

## Before production
This repository is an application starter, not a live recharge, payment, AEPS, BBPS or banking service. No API provider has been selected or onboarded. The recharge route intentionally does not send a transaction to a provider. Provider-specific authentication, transaction submission, signed webhook verification, idempotency, status reconciliation, refund handling, audit logging, rate limits, monitoring, backup, privacy/terms/refund policies and a security review are still required.

Do not collect customer payments or claim live recharge capability until an authorized provider agreement and tested integration are in place. Never commit credentials. Keep service-role and provider secrets in encrypted server-side Vercel environment variables.
