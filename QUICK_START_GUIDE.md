# BuildAuditor — One Page Quick Start Guide

**Goal:** Go from ZIP to live on Vercel with Clerk + Supabase.

---

## Step 1: Extract & Prepare

1. Download and extract `BuildAuditor_FULL_MONTY_GOD_MODE_VERCEL.zip`
2. Open the folder in your code editor (Cursor recommended)
3. Run this command in terminal:
   ```bash
   npm install
   npm run build
   ```
   Fix any errors before continuing.

---

## Step 2: Set Up Required Accounts

Create these accounts and get the keys:

| Service     | What You Need                     | Priority    |
|-------------|-----------------------------------|-------------|
| **Vercel**  | Account                           | Critical    |
| **Supabase**| Project + URL + Anon Key          | Critical    |
| **Stripe**  | Account + 2 Price IDs             | Critical    |
| **Grok**    | API Key                           | High        |
| **Clerk**   | Account + Keys                    | Recommended |

---

## Step 3: Add Clerk Middleware (Recommended)

1. Add the `middleware.ts` file (already included in the ZIP)
2. Update `app/layout.tsx` to include `<ClerkProvider>`

---

## Step 4: Deploy to Vercel

### Option A: Best Way (GitHub)

1. Create a new GitHub repository
2. Push your project to GitHub
3. Go to [vercel.com](https://vercel.com) → **Add New Project**
4. Import your GitHub repo
5. Add the environment variables below

### Option B: Quick Upload

1. Go to vercel.com → Add New Project
2. Choose **Upload**
3. Drag and drop your project folder
4. Add environment variables

---

## Step 5: Add Environment Variables in Vercel

Add these in **Vercel → Project Settings → Environment Variables**:

| Variable Name                           | Description                          |
|-----------------------------------------|--------------------------------------|
| `STRIPE_SECRET_KEY`                     | Your Stripe secret key               |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`    | Your Stripe publishable key          |
| `STRIPE_PRICE_QUICK`                    | Price ID for $99 Quick Screen        |
| `STRIPE_PRICE_FULL`                     | Price ID for $149 Full Audit         |
| `SUPABASE_URL`                          | Your Supabase project URL            |
| `SUPABASE_ANON_KEY`                     | Your Supabase anon key               |
| `GROK_API_KEY`                          | Your Grok / xAI API key              |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`     | Your Clerk publishable key           |
| `CLERK_SECRET_KEY`                      | Your Clerk secret key                |

---

## Step 6: Deploy & Test

1. Click **Deploy** on Vercel
2. Wait 1–3 minutes
3. Open your live URL
4. Test the full flow:
   - Submit intake form
   - Complete test payment (`4242 4242 4242 4242`)
   - View report + download PDF

---

## Quick Checklist

- [ ] `npm run build` works locally
- [ ] All accounts created
- [ ] Environment variables added in Vercel
- [ ] Clerk middleware added (recommended)
- [ ] Full flow tested after deployment

---

**You are now live.**

For detailed instructions, refer to:
- `DEPLOYMENT_PLAYBOOK.pdf`
- `PRODUCTION_SETUP_GUIDE.pdf`
- `CODEX_DEPLOYMENT_PROMPT.md`
