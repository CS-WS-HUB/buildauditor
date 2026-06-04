# Clerk Authentication Setup (Recommended for Production)

## Why Clerk?
- Excellent developer experience
- Built-in user management, sessions, and protected routes
- Easy to add later without major rewrites

## Step-by-Step Setup

1. Go to [clerk.com](https://clerk.com) and create a new application.

2. Copy your keys:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - `CLERK_SECRET_KEY`

3. Install the package:
   ```bash
   npm install @clerk/nextjs
   ```

4. Add to your `.env.local`:
   ```
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
   CLERK_SECRET_KEY=sk_test_...
   ```

5. Wrap your app with ClerkProvider (in `app/layout.tsx`).

6. Protect routes using `auth()` or middleware.

## Quick Protected Route Example (intake)

Create `app/intake/page.tsx` with:

```tsx
import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';

export default async function Intake() {
  const { userId } = await auth();
  
  if (!userId) {
    redirect('/sign-in');
  }

  // ... rest of your intake form
}
```

## Recommended Flow
- Public: Landing page
- Protected: Intake, Report, Admin
- Use Clerk's `<SignedIn>` / `<SignedOut>` components for UI

This gives you production-grade auth with minimal effort.
