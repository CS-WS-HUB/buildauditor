# BuildAuditor — God Mode Deployment Playbook
**Vercel + Supabase + Clerk | Do It Right The First Time**

**Version:** 1.0  
**Date:** June 4, 2026

---

## MISSION

We are deploying a professional, production-grade application on Vercel with zero technical debt and maximum quality.

---

## PHASE 1: PRE-DEPLOYMENT PREPARATION (DO THIS FIRST)

### Step 1: Add These Critical Files (Recommended)

Before deploying, add the following for production quality:

#### A. Clerk Middleware (Strongly Recommended)

Create the file: `middleware.ts` in the root of your project:

```ts
import { authMiddleware } from "@clerk/nextjs";

export default authMiddleware({
  publicRoutes: [
    "/",
    "/legal/privacy",
    "/legal/terms",
    "/api/create-checkout", // Allow Stripe webhooks if needed later
  ],
});

export const config = {
  matcher: ["/((?!.+\\.[\\w]+$|_next).*)", "/", "/(api|trpc)(.*)"],
};
```

#### B. Update Root Layout for Clerk (if using Clerk)

In `app/layout.tsx`, wrap your app with `<ClerkProvider>`:

```tsx
import { ClerkProvider } from '@clerk/nextjs';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body>{children}</body>
      </html>
    </ClerkProvider>
  );
}
```

### Step 2: Final Pre-Deployment Checklist

- [ ] All environment variables are ready (see list below)
- [ ] `npm run build` runs without errors locally
- [ ] You have tested the core flow (Intake → Stripe test payment → Report → PDF)
- [ ] You have your Grok API key ready (for real AI reports)
- [ ] Supabase schema has been run

---

## PHASE 2: VERCEL DEPLOYMENT

### Step 1: Push to GitHub (Recommended)

1. Create a new GitHub repository
2. Push your project to GitHub
3. Connect it to Vercel (easiest and cleanest method)

### Step 2: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com) and log in
2. Click **"Add New Project"**
3. Import your GitHub repository
4. Vercel will auto-detect Next.js

### Step 3: Add Environment Variables in Vercel

Go to **Project Settings → Environment Variables** and add:

| Variable Name                          | Value                                      | Environment |
|----------------------------------------|--------------------------------------------|-------------|
| `STRIPE_SECRET_KEY`                    | sk_live_... (or test)                      | Production + Preview |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`   | pk_live_... (or test)                      | Production + Preview |
| `STRIPE_PRICE_QUICK`                   | price_xxxxxxxxxxxxxxxx                     | Production + Preview |
| `STRIPE_PRICE_FULL`                    | price_xxxxxxxxxxxxxxxx                     | Production + Preview |
| `SUPABASE_URL`                         | https://your-project.supabase.co           | All |
| `SUPABASE_ANON_KEY`                    | eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...    | All |
| `GROK_API_KEY`                         | xai-...                                    | All |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`    | pk_test_...                                | All |
| `CLERK_SECRET_KEY`                     | sk_test_...                                | All |

### Step 4: Deploy

Click **Deploy**.  
Wait 1–3 minutes. Your app should be live.

---

## PHASE 3: POST-DEPLOYMENT VERIFICATION

Run through this checklist after deployment:

### Core Flow Test
- [ ] Landing page loads fast
- [ ] Intake form submits without errors
- [ ] Stripe test payment completes successfully
- [ ] Report page displays correctly
- [ ] PDF download works
- [ ] Admin page loads

### AI Test
- [ ] Submit an intake with your Grok key set → Report should feel intelligent

### Mobile Test
- [ ] Test on mobile (very important for car guys)

---

## PHASE 4: GOING LIVE (REAL MONEY)

When you're ready to take real payments:

1. Switch Stripe Dashboard to **Live mode**
2. Replace test keys with live keys in Vercel
3. Update Price IDs to live ones
4. Do one full test purchase with a real card
5. Monitor the first few real customers closely

---

## COMMON ISSUES & FIXES

| Problem                        | Likely Cause                     | Fix |
|--------------------------------|----------------------------------|-----|
| Build fails on Vercel          | Missing dependency               | Run `npm install` locally and push |
| AI not working                 | Missing `GROK_API_KEY`           | Add it in Vercel Environment Variables |
| Stripe not redirecting         | Wrong Price ID                   | Double-check Price IDs in Vercel |
| Auth not working               | Middleware not set up            | Add `middleware.ts` |
| Slow loading                   | Cold start (normal on first load)| Subsequent loads will be fast |

---

## FINAL GOD MODE REMINDERS

- Deploy to **Vercel**, not Replit for production.
- Use **Clerk** for authentication (protects your users and your business).
- Test the full flow at least 3 times before going live.
- Monitor your first 10 real customers manually.

You are not just deploying code.  
You are launching a real business.

**Execute with precision.**
