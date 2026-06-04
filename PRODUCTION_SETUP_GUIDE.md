# BuildAuditor — Production Setup Guide (Do It Right The First Time)

**Version:** 1.0 — Optimized for Vercel + Supabase  
**Date:** June 4, 2026  
**Standard:** 1% Operator / God Mode

---

## PHILOSOPHY

We are not building a prototype.  
We are building a real, professional, revenue-generating business from day one.

This guide assumes you want to do it **right the first time** on the proper production stack:
- **Hosting**: Vercel
- **Database**: Supabase
- **Auth**: Clerk (recommended)
- **Payments**: Stripe
- **AI**: Grok (xAI)

---

## PHASE 0: PRE-WORK (DO BEFORE ANYTHING)

### 1. Create Accounts & Get Keys

| Service     | What You Need                          | Link                  | Priority |
|-------------|----------------------------------------|-----------------------|----------|
| **Vercel**  | Account                                | vercel.com            | Critical |
| **Supabase**| Project + URL + anon key               | supabase.com          | Critical |
| **Stripe**  | Account + 2 Price IDs + API keys       | stripe.com            | Critical |
| **Grok**    | API Key                                | x.ai                  | High     |
| **Clerk**   | Account + Publishable + Secret key     | clerk.com             | High     |
| **Resend**  | API Key (for emails)                   | resend.com            | Medium   |
| **PostHog** | Project API Key (optional but recommended) | posthog.com        | Medium   |

**Action:** Create all accounts and save the keys in a secure note before proceeding.

---

## PHASE 1: PROJECT SETUP (VERCEL)

### Step 1: Import Your Project

1. Go to [vercel.com](https://vercel.com)
2. Click **"Add New Project"**
3. Import your GitHub repo (recommended) **or** upload the ZIP
4. Vercel will auto-detect it's a Next.js project

### Step 2: Add Environment Variables

In your Vercel project → **Settings → Environment Variables**, add:

```
STRIPE_SECRET_KEY
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
STRIPE_PRICE_QUICK
STRIPE_PRICE_FULL
SUPABASE_URL
SUPABASE_ANON_KEY
GROK_API_KEY
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
CLERK_SECRET_KEY
RESEND_API_KEY (if using Resend)
```

### Step 3: Deploy

Click **Deploy**.  
Your app should be live on a `.vercel.app` domain within 1-2 minutes.

---

## PHASE 2: SUPABASE SETUP

1. Go to your Supabase project
2. Open **SQL Editor**
3. Run the schema from `docs/supabase-schema.sql`
4. Enable Row Level Security on the `audits` table

---

## PHASE 3: CLERK AUTHENTICATION (RECOMMENDED)

Follow the detailed guide in `docs/clerk-auth-setup.md`.

Key actions:
- Install `@clerk/nextjs`
- Add Clerk middleware
- Protect `/intake`, `/report`, and `/admin` routes
- Create sign-in and sign-up pages

---

## PHASE 4: STRIPE SETUP

1. In Stripe Dashboard, create two products:
   - Quick Screen → $99
   - Full Build Audit → $149
2. Copy the Price IDs into your environment variables
3. Use the existing `/api/create-checkout` route

---

## PHASE 5: TESTING CHECKLIST

Run through this in order:

- [ ] Landing page loads fast
- [ ] Intake form works and submits
- [ ] Stripe test payment succeeds
- [ ] Report page shows (with real AI if Grok key is set)
- [ ] PDF download works
- [ ] Admin page loads
- [ ] Mobile experience feels good

---

## PHASE 6: GOING LIVE

Before taking real money:

1. Switch Stripe to **Live mode**
2. Replace all test keys with live keys
3. Test one full paid flow with a real card
4. Set up custom domain on Vercel (optional but recommended)
5. Add proper error monitoring (Sentry is good)

---

## FINAL NOTES

This setup gives you:
- Professional hosting and performance (Vercel)
- Proper database with security (Supabase)
- Real authentication (Clerk)
- Clean payments (Stripe)
- Real AI (Grok)
- PDF generation
- Email templates ready

You are building a real business. Build it on a real foundation.

**No shortcuts. No excuses. Execute.**
