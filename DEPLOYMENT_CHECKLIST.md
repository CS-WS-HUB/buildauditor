# BuildAuditor — One-Page Deployment Checklist (Vercel)

**Goal:** Deploy cleanly to Vercel with Clerk + Supabase + Stripe.

---

## PRE-DEPLOYMENT (Do These First)

### 1. Add These Files
- [ ] Add `middleware.ts` (Clerk protection)
- [ ] Update `app/layout.tsx` to include `<ClerkProvider>`
- [ ] Run `npm run build` locally and fix any errors

### 2. Required Accounts & Keys
- [ ] Vercel account
- [ ] Supabase project + keys
- [ ] Stripe account + 2 Price IDs
- [ ] Grok API key
- [ ] Clerk account + keys (recommended)

### 3. Supabase Setup
- [ ] Run `docs/supabase-schema.sql` in Supabase SQL Editor
- [ ] Enable Row Level Security on `audits` table

---

## VERCEL DEPLOYMENT

### Step-by-Step

1. **Push to GitHub** (Recommended)
   - Create repo → Push code

2. **Import to Vercel**
   - Go to vercel.com → Add New Project → Import GitHub repo

3. **Add Environment Variables** (in Vercel)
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
   ```

4. **Deploy**
   - Click Deploy and wait 1-3 minutes

---

## POST-DEPLOYMENT CHECKLIST

- [ ] Landing page loads
- [ ] Intake form works
- [ ] Stripe test payment succeeds (`4242 4242 4242 4242`)
- [ ] Report page shows AI-generated content
- [ ] PDF download works
- [ ] Test on mobile
- [ ] Admin page loads

---

## GOING LIVE

- [ ] Switch Stripe to Live mode
- [ ] Replace test keys with live keys in Vercel
- [ ] Do one real paid test
- [ ] Monitor first 5-10 customers manually

**Execute. No excuses.**
