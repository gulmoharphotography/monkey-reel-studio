# Monkey Reel Studio — Phase 1 Starter

A Next.js website starter for Monkey Reel Studio. Phase 1 includes:
- Public course landing page
- Admission enquiry form
- Supabase phone OTP login scaffold
- Student dashboard shell
- Admin dashboard shell and enquiry list
- Supabase schema with role-based access policies

## Important scope boundaries
This is a Phase 1 codebase, not a fully launched production service. Payment gateway is intentionally not selected because the requested option was "Other". No payment is collected and an enquiry is not a confirmed seat. Course videos, batch allocation, payment confirmation, WhatsApp messages and AI script generation are Phase 2/3 integrations.

## Requirements
- Node.js 20.9+
- Supabase project
- Supabase Phone Auth enabled and an SMS provider configured

## Local setup
1. Copy `.env.example` to `.env.local`.
2. Fill in `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
3. In Supabase SQL Editor, run `supabase/schema.sql`.
4. In Supabase Authentication settings, enable Phone provider and configure an SMS provider.
5. Install and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Create an admin
1. Sign in once using the admin mobile number.
2. Find that user's UUID in Supabase Authentication > Users.
3. Confirm the `profiles` row exists.
4. Run in SQL Editor, replacing the phone number:

```sql
update public.profiles
set role = 'admin'
where phone = '+91XXXXXXXXXX';
```

Never assign admin role based only on a form submission. Protect admin account and SMS provider.

## Deployment
Deploy the repository to Vercel or another Next.js host. Add the same public Supabase variables to the deployment environment. A temporary hosting URL can be used during testing; connect a custom domain later.

## Before production
- Add CAPTCHA / abuse protection to public admission form.
- Configure Supabase Auth rate limits and SMS provider.
- Add audit logging and admin management.
- Add server-side payment order creation, webhook verification, idempotency and seat reservation transactions after selecting a payment provider.
- Add signed/private video playback and access control.
- Add WhatsApp Cloud API templates and consent handling.
- Add automated tests, backups, monitoring and privacy/legal pages.
