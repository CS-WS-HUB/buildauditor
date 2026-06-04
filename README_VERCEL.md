# BuildAuditor — Vercel Production Optimized

**Do It Right The First Time | 1% Operator Standard**

This is the production-optimized version of BuildAuditor, built for deployment on **Vercel** with **Supabase**, **Stripe**, **Clerk**, and **Grok AI**.

## Quick Deploy to Vercel

1. Push this project to GitHub (recommended)
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your repository
4. Add all required Environment Variables (see below)
5. Click **Deploy**

Vercel will automatically detect Next.js and deploy it.

## Required Environment Variables (Vercel)

Add these in **Project Settings → Environment Variables**:

| Variable                              | Description                          | Required     |
|---------------------------------------|--------------------------------------|--------------|
| `STRIPE_SECRET_KEY`                   | Stripe secret key                    | Yes          |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`  | Stripe publishable key               | Yes          |
| `STRIPE_PRICE_QUICK`                  | Price ID for $99 Quick Screen        | Yes          |
| `STRIPE_PRICE_FULL`                   | Price ID for $149 Full Audit         | Yes          |
| `SUPABASE_URL`                        | Your Supabase project URL            | Yes          |
| `SUPABASE_ANON_KEY`                   | Supabase anon key                    | Yes          |
| `GROK_API_KEY`                        | Grok / xAI API key                   | Strongly Recommended |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`   | Clerk publishable key                | Recommended  |
| `CLERK_SECRET_KEY`                    | Clerk secret key                     | Recommended  |

## Key Features Included

- Premium dark automotive UI
- Real Grok AI report generation
- Stripe checkout integration
- PDF report export (jsPDF)
- Admin dashboard starter
- Email templates ready
- Production security headers (via vercel.json)
- Clerk authentication ready to implement

## Next Steps After Deploy

1. Set up Supabase and run the schema
2. Add Clerk authentication (see `docs/clerk-auth-setup.md`)
3. Test the full flow (Landing → Intake → Payment → Report → PDF)
4. Switch to live Stripe keys when ready

## Philosophy

This project is built to be **professional from day one**.  
No Replit shortcuts. No technical debt. Clean foundation.

Build it right. Execute with precision.
