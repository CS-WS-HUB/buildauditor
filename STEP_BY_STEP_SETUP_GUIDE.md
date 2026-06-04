# BuildAuditor — Complete Step-by-Step Setup & Launch Guide
**God Mode / 1% Operator Standard**

**Version:** Final Real Deal  
**Date:** June 4, 2026

---

## PHASE 0: PREPARATION (DO THIS BEFORE IMPORTING THE ZIP)

### 1. Create All Required Accounts (Do This First)

**A. Stripe (Payments)**
- Go to https://stripe.com
- Create account → Get to Dashboard
- Go to **Developers → API keys**
- Copy `Publishable key` and `Secret key`
- Go to **Products → Create product**
  - Create two products:
    1. "Quick Screen Audit" → $99
    2. "Full Build Audit" → $149
  - Copy the **Price IDs** (starts with `price_`)

**B. Supabase (Database)**
- Go to https://supabase.com
- Create new project
- Wait for it to be ready
- Go to **Project Settings → API**
- Copy `Project URL` and `anon public` key
- Go to **SQL Editor** (we will run schema later)

**C. Grok / xAI (Real AI Reports)**
- Go to https://x.ai (or console.grok.com)
- Get your API key (starts with `xai-` or similar)
- Keep it safe

**D. Clerk (Authentication) — Recommended**
- Go to https://clerk.com
- Create new application
- Copy `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY`

**E. Optional but Recommended**
- PostHog (analytics): https://posthog.com
- Resend (emails): https://resend.com

---

## PHASE 1: IMPORT & INITIAL SETUP IN REPLIT

### Step 1: Import the ZIP
1. Create a **new Node.js Replit**
2. Click the **Upload** button or drag & drop the ZIP file
3. Wait for it to extract

### Step 2: Install Dependencies
Run this command:
```bash
npm install
```

Then install jsPDF for PDF export:
```bash
npm install jspdf
```

### Step 3: Add All Secrets in Replit
Go to **Tools → Secrets** and add these:

| Secret Name                        | Value                                      | Required?     |
|------------------------------------|--------------------------------------------|---------------|
| `STRIPE_SECRET_KEY`                | sk_test_... or sk_live_...                 | Yes           |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | pk_test_... or pk_live_...               | Yes           |
| `STRIPE_PRICE_QUICK`               | price_xxxxxxxxxxxxxxxxxx                   | Yes           |
| `STRIPE_PRICE_FULL`                | price_xxxxxxxxxxxxxxxxxx                   | Yes           |
| `SUPABASE_URL`                     | https://xxxxx.supabase.co                  | Yes           |
| `SUPABASE_ANON_KEY`                | eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...    | Yes           |
| `GROK_API_KEY`                     | xai-...                                    | Strongly Recommended |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`| pk_test_...                                | Recommended   |
| `CLERK_SECRET_KEY`                 | sk_test_...                                | Recommended   |

---

## PHASE 2: DATABASE SETUP (SUPABASE)

### Step 1: Run the Schema
1. Go to your Supabase project → **SQL Editor**
2. Open the file `docs/supabase-schema.sql` from the project
3. Copy and paste the entire content
4. Click **Run**

### Step 2: Enable Row Level Security (Important)
After running the schema, make sure RLS is enabled on the `audits` table.

---

## PHASE 3: TESTING THE FULL FLOW

### Test Order (Do in Sequence)

1. **Landing Page**
   - Open the app
   - Verify it looks good and loads fast

2. **Intake Form**
   - Fill out the form with realistic data
   - Submit → Should redirect to Stripe Checkout

3. **Stripe Checkout**
   - Use test card: `4242 4242 4242 4242`
   - Any future date, any CVC
   - Complete payment

4. **Success + Report**
   - After payment, you should land on Success or Report page
   - Test the **"Download PDF Report"** button

5. **Admin Dashboard**
   - Visit `/admin`
   - Verify it loads (currently shows mock data)

6. **Real AI Report**
   - Make sure your `GROK_API_KEY` is set
   - Submit a new audit
   - The report should feel more dynamic

---

## PHASE 4: ADDING CLERK AUTHENTICATION (RECOMMENDED)

Follow the guide in `docs/clerk-auth-setup.md`

Key steps:
1. Install Clerk: `npm install @clerk/nextjs`
2. Add Clerk keys to Secrets
3. Protect the `/intake` and `/report` routes
4. Add sign-in / sign-up pages (Clerk makes this easy)

---

## PHASE 5: ANALYTICS (POSTHOG)

1. Create account at posthog.com
2. Get your Project API Key
3. Add the PostHog script in `app/layout.tsx` (example code is in `lib/analytics.ts`)
4. Track important events:
   - `intake_submitted`
   - `checkout_initiated`
   - `report_viewed`
   - `pdf_downloaded`

---

## PHASE 6: EMAIL SETUP (RESEND RECOMMENDED)

1. Create account at resend.com
2. Get your API key
3. Use the templates from `docs/email-templates.md`
4. Send "Welcome" email after first audit purchase
5. Send "Audit Delivered" email when report is ready

---

## PHASE 7: FINAL PRODUCTION CHECKLIST

Before going live with real customers:

- [ ] All secrets are **live** keys (not test)
- [ ] Stripe is in **Live mode**
- [ ] Supabase RLS is properly configured
- [ ] Clerk authentication is protecting sensitive routes
- [ ] PDF download works cleanly
- [ ] Real AI reports are generating (not just mock)
- [ ] Analytics events are firing
- [ ] Email templates are connected and tested
- [ ] Legal pages are live and accurate
- [ ] Admin dashboard is secured (only you can access it)
- [ ] You have tested the **entire flow** from landing to PDF download at least 5 times

---

## FINAL NOTES

- Do **Phase 0 (Account Creation)** before importing the ZIP. This saves massive time.
- Do **Stripe + Supabase + Grok** setup immediately after import.
- Add **Clerk Auth** before taking real customer data.
- Add **Analytics + Email** before public launch.

This guide + the ZIP gives you everything needed to go from zero to a real, professional, revenue-generating product.

**Execute with precision. No shortcuts.**

You now have the full blueprint.
